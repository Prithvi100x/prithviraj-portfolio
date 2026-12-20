"use client";
import { useEffect, useRef } from "react";
import { site, ui } from "@/content/site";

// Storage can be blocked in local previews. Never hide the heading while
// deciding whether to run the first-visit accent.
let seen = false;
export function Loader() {
  const screen = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = screen.current!;
    const hero = el.closest("#home")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 940px), (pointer: coarse)");
    if (
      seen ||
      reduce.matches ||
      location.hash ||
      scrollY > 0 ||
      document.hidden
    )
      return;
    try {
      if (sessionStorage.getItem("booted")) return;
    } catch {
      // Keep the per-page flag when sessionStorage is unavailable.
    }

    const controller = new AbortController();
    const { signal } = controller;
    let start = 0,
      previous = -Infinity,
      frame = 0,
      timer = 0;
    function finish() {
      if (signal.aborted) return;
      controller.abort();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      hero.removeAttribute("data-intro");
      el.hidden = true;
    }
    // Limit the snapshot to 24 updates per second on high-refresh-rate
    // screens. Stop scheduling frames as soon as the final value is shown.
    function count(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / 540));
      if (now - previous >= 1000 / 24 || progress === 1) {
        const value = Math.round(site.tests * (1 - (1 - progress) ** 3));
        el.textContent = ui.snapshot + " · " + value + " " + ui.passed;
        previous = now;
      }
      if (progress < 1) frame = requestAnimationFrame(count);
    }
    frame = requestAnimationFrame((now) => {
      if (location.hash || scrollY > 0 || document.hidden) return finish();
      seen = true;
      try {
        sessionStorage.setItem("booted", "1");
      } catch {
        // The in-memory flag is already set.
      }
      hero.setAttribute("data-intro", "");
      if (!compact.matches) {
        start = now;
        el.hidden = false;
        count(now);
      }
      timer = window.setTimeout(finish, compact.matches ? 1140 : 1450);
    });
    for (const key of [
      "keydown",
      "pointerdown",
      "scroll",
      "pagehide",
      "hashchange",
    ])
      window.addEventListener(key, finish, { signal, passive: true });
    document.addEventListener("visibilitychange", finish, { signal });
    reduce.addEventListener("change", finish, { signal });
    compact.addEventListener("change", finish, { signal });
    return finish;
  }, []);
  return <span hidden ref={screen} aria-hidden="true" className="boot" />;
}
