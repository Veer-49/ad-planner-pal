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

/** Only accept keys the planner already has, with the same value shape. */
export function mergePlan<T extends Record<string, unknown>>(base: T, incoming: Record<string, unknown>): T {
  const next: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(incoming)) {
    if (!(k in base)) continue;
    const cur = base[k];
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

/** Restores selections from ?plan= on first load and keeps the address bar in sync. */
export function useShareablePlan<T extends Record<string, unknown>>(
  formData: T,
  setFormData: (updater: (prev: T) => T) => void,
  onHydrated?: () => void,
) {
  const didInit = useRef(false);
  // Holds the pre-hydration formData reference while a ?plan= restore is pending,
  // so the writer cannot run against stale state and strip the param.
  const pendingHydration = useRef<T | null>(null);
  const onHydratedRef = useRef(onHydrated);

  // Keep the latest callback so hydration can call the version that closes
  // over the merged form state (fresh memos, fresh calculations).
  useEffect(() => {
    onHydratedRef.current = onHydrated;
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
      // Runs during the post-merge render, so the callback sees hydrated state.
      onHydratedRef.current?.();
    }
    const next = buildShareUrl(formData);
    if (next !== window.location.href) window.history.replaceState(window.history.state, "", next);
  }, [formData]);
}
