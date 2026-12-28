"use client";

import { useEffect } from "react";

/**
 * Marks the element targeted by `location.hash` with `data-active`. Browsers only update
 * `:target` on a real fragment navigation, so after a client-side route change (e.g. a
 * `<Term>` link from a post) the landing entry would otherwise not be highlighted.
 */
export function HashHighlight({ selector }: { selector: string }) {
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll(`${selector}[data-active]`).forEach((el) => el.removeAttribute("data-active"));
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target?.matches(selector)) target.setAttribute("data-active", "");
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [selector]);

  return null;
}
