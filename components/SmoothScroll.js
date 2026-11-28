"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis;
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      // if something moved the page natively (find-in-page, a script, the scrollbar) since Lenis
      // last placed it, start the next wheel gesture from where the page really is
      virtualScroll: () => {
        if (lenis && Math.abs(window.scrollY - lenis.animatedScroll) > 4) lenis.reset();
        return true;
      },
    });
    // a jump made by anything other than Lenis (a script, find-in-page) cancels the glide in progress
    const onScroll = () => {
      if (lenis.isScrolling === "smooth" && Math.abs(window.scrollY - lenis.animatedScroll) > 60) lenis.reset();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // in-page anchors glide instead of jumping
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: 0, duration: 1.4 });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
