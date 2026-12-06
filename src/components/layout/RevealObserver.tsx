"use client";

import { useEffect } from "react";

/**
 * Marks [data-reveal] elements with data-in once they scroll into view (once per element).
 * One observer serves the whole site, so sections stay Server Components.
 */
export function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();

    const io =
      reduce || !("IntersectionObserver" in window)
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.setAttribute("data-in", "");
                io?.unobserve(entry.target);
              }
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
          );

    const scan = () => {
      for (const element of document.querySelectorAll("[data-reveal]:not([data-in])")) {
        if (seen.has(element)) continue;
        seen.add(element);
        if (io) io.observe(element);
        else element.setAttribute("data-in", "");
      }
    };

    // A fast jump (End key, anchor link, fling) can carry an element past the viewport between
    // observer samples, so it would never reveal. Catch anything already scrolled past.
    let frame = 0;
    const catchUp = () => {
      frame = 0;
      for (const element of document.querySelectorAll("[data-reveal]:not([data-in])")) {
        if (element.getBoundingClientRect().bottom < 0) {
          element.setAttribute("data-in", "");
          io?.unobserve(element);
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.setTimeout(catchUp, 120);
    };
    if (io) window.addEventListener("scroll", onScroll, { passive: true });

    scan();
    // Pick up content rendered after navigation.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(frame);
    };
  }, []);

  return null;
}
