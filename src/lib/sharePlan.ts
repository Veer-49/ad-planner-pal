import { useEffect, useRef } from "react";

/** Contact details never go into a shared link. */
export const PRIVATE_PLAN_KEYS = [
  "fullName", "name", "email", "phone", "mobile", "company", "companyName",
  "contactName", "contactEmail", "contactPhone", "message",
];

const PARAM = "plan";

export function stripPrivate(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (PRIVATE_PLAN_KEYS.includes(k)) continue;
    if (v === "" || v === null || v === undefined) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out;
}

export function encodePlan(data: Record<string, unknown>): string {
  const json = JSON.stringify(stripPrivate(data));
  return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodePlan(raw: string): Record<string, unknown> | null {
  try {
    const b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
    const parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? stripPrivate(parsed) : null;
  } catch {
    return null;
  }
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Recursively merge nested plain objects so partial nested payloads never drop sibling keys. */
function deepMerge(base: Record<string, unknown>, incoming: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(incoming)) {
    const cur = base[k];
    out[k] = isPlainObject(cur) && isPlainObject(v) ? deepMerge(cur, v) : v;
  }
  return out;
}

/** Only accept keys the planner already has, with the same value shape. */
export function mergePlan<T extends Record<string, unknown>>(base: T, incoming: Record<string, unknown>): T {
  const next: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(incoming)) {
    if (!(k in base)) continue;
    const cur = base[k];
    if (isPlainObject(cur)) {
      if (!isPlainObject(v)) continue;
      next[k] = deepMerge(cur, v);
      continue;
    }
    if (Array.isArray(cur) !== Array.isArray(v)) continue;
    if (!Array.isArray(cur) && cur !== null && typeof cur !== typeof v) continue;
    next[k] = v;
  }
  return next as T;
}

export function buildShareUrl(data: Record<string, unknown>): string {
  const url = new URL(window.location.href);
  // Keep the hash — it is the app's route (e.g. #ctv-planner). Clearing it
  // would drop the recipient on the homepage instead of the planner.
  const encoded = encodePlan(data);
  if (encoded && encoded !== encodePlan({})) url.searchParams.set(PARAM, encoded);
  else url.searchParams.delete(PARAM);
  return url.toString();
}

/** State that lives outside formData (e.g. wizard step) but must round-trip through the link. */
export interface ShareableExtra {
  key: string;
  value: unknown;
  apply: (value: unknown) => void;
}

/**
 * Restores selections from ?plan= on first load and keeps the address bar in sync.
 * URL writes are locked until the hydrated state has been applied and verified.
 */
export function useShareablePlan<T extends Record<string, unknown>>(
  formData: T,
  setFormData: (updater: (prev: T) => T) => void,
  onHydrated?: () => void,
  extras: ShareableExtra[] = [],
) {
  const didInit = useRef(false);
  // Strict hydration lock: stays false until a pending ?plan= merge has been
  // applied to state (verified by the formData reference changing). While a
  // merge is pending, no URL write may run — it would serialize stale defaults
  // and strip the param before the recipient's state is ready.
  const isHydratedRef = useRef(false);
  const pendingHydration = useRef<T | null>(null);
  const onHydratedRef = useRef(onHydrated);
  const extrasRef = useRef(extras);
  // Re-run the writer when an extra's value changes (e.g. wizard step) even
  // though formData itself did not.
  const extrasSignature = extras.map((e) => `${e.key}:${String(e.value)}`).join("|");

  // Keep the latest callback/extras so hydration can call the versions that
  // close over the merged form state (fresh memos, fresh calculations).
  useEffect(() => {
    onHydratedRef.current = onHydrated;
    extrasRef.current = extras;
  });

  // 1. First mount: read URL and populate all form fields
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    const raw = new URLSearchParams(window.location.search).get(PARAM);
    const data = raw ? decodePlan(raw) : null;
    if (data) {
      pendingHydration.current = formData;
      setFormData((prev) => mergePlan(prev, data));
      for (const extra of extrasRef.current) {
        if (extra.key in data) extra.apply(data[extra.key]);
      }
    } else {
      // Nothing to restore — hydration is trivially complete.
      isHydratedRef.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setFormData]);

  // 2. Only write to URL after hydration is completely finished
  useEffect(() => {
    if (pendingHydration.current) {
      // mergePlan always returns a new object, so a changed reference means
      // the hydrated state has been applied and is safe to serialize.
      if (formData === pendingHydration.current) return;
      pendingHydration.current = null;
      isHydratedRef.current = true;
      // Runs during the post-merge render, so the callback sees hydrated state.
      onHydratedRef.current?.();
    }
    if (!isHydratedRef.current) return;
    const payload: Record<string, unknown> = { ...formData };
    for (const extra of extrasRef.current) payload[extra.key] = extra.value;
    const next = buildShareUrl(payload);
    if (next !== window.location.href) window.history.replaceState(window.history.state, "", next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData, extrasSignature]);
}
