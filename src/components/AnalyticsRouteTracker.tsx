"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Fires a virtual `page_view` into the GTM dataLayer on initial load and on
 * every client-side route change. Needed because this is a statically-exported
 * App Router site with `next/link` navigation, where GTM's built-in History
 * trigger is unreliable.
 *
 * GTM setup note: this is the single source of page views. In the GA4
 * configuration tag, turn OFF "send a page view when this configuration loads"
 * and instead fire a GA4 `page_view` event tag on a Custom Event trigger
 * matching `page_view` — otherwise the initial load double-counts.
 *
 * The query string is included so UTM parameters reach GA4 (spec 3.6).
 */
export function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    const page_path = query ? `${pathname}?${query}` : pathname;
    // Internal-traffic flag (cg_internal cookie, set by ?internal=1). Carried on
    // every page_view so GTM can exclude Keith's own visits from GA4 (t088).
    const internal = /(?:^|; )cg_internal=1/.test(document.cookie);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "page_view",
      page_path,
      page_location: window.location.href,
      page_title: document.title,
      ...(internal ? { internal: true } : {}),
    });
  }, [pathname, searchParams]);

  return null;
}
