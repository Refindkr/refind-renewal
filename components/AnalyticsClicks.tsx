"use client";

import { useEffect } from "react";
import { classifyAnalyticsClick } from "@/lib/analyticsClicks";

export default function AnalyticsClicks() {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const result = classifyAnalyticsClick({
        href: link.href,
        pageUrl: window.location.href,
        download: link.hasAttribute("download"),
        area: link.closest("footer") ? "footer" : link.closest("header, nav") ? "header"
          : link.closest("[data-analytics-article-body]") ? "article_body" : "content",
        contentType: document.querySelector<HTMLElement>("main [data-analytics-content-type]")?.dataset.analyticsContentType,
      });
      if (!result) return;
      const analytics = window as Window & {
        gtag?: (command: string, name: string, params: Record<string, string>) => void;
      };
      // The existing Google tag owns initialization, consent and delivery.
      // Do not block navigation or create another analytics instance.
      analytics.gtag?.("event", result.name, result.params);
    }
    document.addEventListener("click", track, true);
    document.addEventListener("auxclick", track, true);
    return () => {
      document.removeEventListener("click", track, true);
      document.removeEventListener("auxclick", track, true);
    };
  }, []);
  return null;
}
