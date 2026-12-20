import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Scroll illuminates each exhibit even on touchscreens. Pointer tilt lives
// on the inner device so it never overwrites the outer scroll transform.
export function useProjectLight() {
  const panel = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const card = panel.current!;
      const feature = card.closest<HTMLElement>(".feature") ?? card;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const flare = card.querySelector(".foilStrip")!;
        gsap.fromTo(
          flare,
          { xPercent: -125 },
          {
            xPercent: 280,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "bottom 14%",
              scrub: 0.34,
            },
          },
        );
        const art = feature.querySelector(".model svg");
        if (art) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: art.parentElement,
              start: "top 100%",
              end: "bottom 6%",
              scrub: 0.4,
            },
            defaults: { ease: "none", duration: 1 },
          });
          tl.fromTo(
            art,
            { rotate: -14, y: 12 },
            { rotate: 11, y: -9, transformOrigin: "50% 50%" },
            0,
          )
            .fromTo(art.querySelector(".upper"), { y: -9 }, { y: 4 }, 0)
            .fromTo(art.querySelector(".lower"), { y: 8 }, { y: -3 }, 0);
        }
        let frame = 0,
          timer = 0;
        function clear() {
          cancelAnimationFrame(frame);
          feature.classList.remove("litProject");
          card.style.removeProperty("--pitch");
          card.style.removeProperty("--yaw");
        }
        function light(e: PointerEvent) {
          if (e.pointerType === "touch" && e.type !== "pointerdown") return;
          window.clearTimeout(timer);
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = Math.min(
              1,
              Math.max(0, (e.clientX - rect.left) / rect.width),
            );
            const y = Math.min(
              1,
              Math.max(0, (e.clientY - rect.top) / rect.height),
            );
            card.style.setProperty("--shine-x", x * 100 + "%");
            card.style.setProperty("--shine-y", y * 100 + "%");
            if (e.pointerType !== "touch") {
              card.style.setProperty("--pitch", (0.5 - y) * 5 + "deg");
              card.style.setProperty("--yaw", (x - 0.5) * 7 + "deg");
            }
            feature.classList.add("litProject");
            // Start the hold time once the highlight appears.
            if (e.pointerType === "touch")
              timer = window.setTimeout(clear, 720);
          });
        }
        function leave(e: PointerEvent) {
          if (e.pointerType !== "touch") clear();
        }
        feature.addEventListener("pointermove", light, { passive: true });
        feature.addEventListener("pointerdown", light, { passive: true });
        feature.addEventListener("pointerleave", leave);
        window.addEventListener("blur", clear);
        return () => {
          window.clearTimeout(timer);
          clear();
          feature.removeEventListener("pointermove", light);
          feature.removeEventListener("pointerdown", light);
          feature.removeEventListener("pointerleave", leave);
          window.removeEventListener("blur", clear);
        };
      });
      return () => mm.revert();
    },
    { scope: panel },
  );
  return panel;
}
