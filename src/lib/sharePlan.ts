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
  url.hash = "";
  const encoded = encodePlan(data);
  if (encoded && encoded !== encodePlan({})) url.searchParams.set(PARAM, encoded);
  else url.searchParams.delete(PARAM);
  return url.toString();
}

/** Restores selections from ?plan= on first load and keeps the address bar in sync. */
export function useShareablePlan<T extends Record<string, unknown>>(
  formData: T,
  setFormData: (updater: (prev: T) => T) => void,
) {
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    const raw = new URLSearchParams(window.location.search).get(PARAM);
    const data = raw ? decodePlan(raw) : null;
    if (data) setFormData((prev) => mergePlan(prev, data));
  }, [setFormData]);

  useEffect(() => {
    if (!restored.current) return;
    const next = buildShareUrl(formData);
    if (next !== window.location.href) window.history.replaceState(window.history.state, "", next);
  }, [formData]);
}
