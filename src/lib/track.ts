// Lightweight GTM dataLayer event helper. GTM/GA4 triggers for these event
// names are configured container-side (Analytics); this just fires them.
export function track(event: string, params: Record<string, unknown> = {}) {
  try {
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, ...params });
  } catch {
    /* no-op */
  }
}
