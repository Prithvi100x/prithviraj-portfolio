"use client";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
export default function Animation() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      SplitText.create(".bioLead", {
        type: "words",
        autoSplit: true,
        aria: "auto",
        onSplit: (s) =>
          gsap.from(s.words, {
            opacity: 0.8,
            yPercent: 13,
            stagger: 0.14,
            scrollTrigger: {
              trigger: ".bio",
              start: "top 85%",
              end: "bottom 70%",
              scrub: true,
            },
          }),
      });
      gsap.fromTo(
        ".inkLine path",
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          stagger: 0.27,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".bio",
            start: "top 90%",
            end: "bottom 64%",
            scrub: 0.28,
          },
        },
      );
      // The highlights follow reading order and unwind on reverse scroll.
      // No text is hidden before hydration or in reduced motion mode.
      gsap.fromTo(
        ".bioDetail strong",
        { "--ink-width": "0%" },
        {
          "--ink-width": "100%",
          duration: 1,
          stagger: 0.56,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".bioDetail",
            start: "top 84%",
            end: "bottom 57%",
            scrub: 0.2,
          },
        },
      );
      gsap.fromTo(
        ".bioNote",
        { "--note-line": 0 },
        {
          "--note-line": 1,
          scrollTrigger: {
            trigger: ".bioNote",
            start: "top 82%",
            end: "bottom 62%",
            scrub: 0.2,
          },
        },
      );
      gsap.utils
        .toArray<HTMLElement>(".bioProjects a,.rightNow .now")
        .forEach((row) => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              end: "bottom 38%",
              scrub: 0.25,
            },
          });
          timeline
            .fromTo(
              row,
              { "--sweep-x": "-32%" },
              { "--sweep-x": "112%", duration: 1, ease: "none" },
              0,
            )
            .fromTo(
              row,
              { "--illumination": 0 },
              { "--illumination": 1, duration: 0.45, ease: "power1.inOut" },
              0,
            )
            .to(
              row,
              { "--illumination": 0, duration: 0.55, ease: "power1.inOut" },
              0.45,
            );
        });
      gsap.fromTo(
        ".spinner .bearing",
        { rotation: -75 },
        {
          rotation: 46,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        },
      );
      gsap.from(".history>i", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: ".history",
          start: "top 75%",
          end: "bottom 65%",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>(".history article").forEach((node) =>
        gsap.from(node, {
          y: 18,
          opacity: 0.67,
          scrollTrigger: { trigger: node, start: "top 90%" },
        }),
      );
      const portrait = document.querySelector("[data-scan]");
      const chart = portrait?.querySelector(".starChart");
      if (portrait && chart)
        gsap.to(chart, {
          rotation: 17,
          yPercent: 12,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: portrait,
            start: "center 45%",
            end: "bottom top",
            scrub: true,
          },
        });
      gsap.utils.toArray<HTMLElement>(".skyRotor").forEach((rotor) => {
        const trigger = rotor.closest(".orbitStop")!;
        gsap.fromTo(
          rotor,
          { rotationZ: -56, rotationY: -25 },
          {
            rotationZ: 92,
            rotationY: 32,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.35,
            },
          },
        );
      });
      const horizon = gsap.timeline({
        scrollTrigger: {
          trigger: ".panorama",
          start: "top bottom",
          end: "clamp(bottom bottom)",
          scrub: 0.32,
        },
      });
      horizon
        .from(".rising", { y: 108, ease: "none" }, 0)
        .from(".peaks", { y: 22, ease: "none" }, 0)
        .from(".shore", { y: 8, ease: "none" }, 0);
      gsap.from(".constellation", {
        rotation: -6,
        scale: 0.91,
        opacity: 0.8,
        scrollTrigger: {
          trigger: ".starMap",
          start: "top bottom",
          end: "center 65%",
          scrub: 0.35,
        },
      });
      gsap.from(".chipAssembly", {
        y: 30,
        scale: 0.78,
        rotation: 13,
        transformOrigin: "50% 50%",
        scrollTrigger: {
          trigger: ".pathGrid",
          start: "top 95%",
          end: "top 30%",
          scrub: 0.45,
        },
      });
      gsap.utils.toArray<HTMLElement>(".chapter>h2").forEach((title) =>
        gsap.from(title, {
          y: 24,
          opacity: 0.65,
          scrollTrigger: {
            trigger: title,
            start: "top 93%",
            end: "top 64%",
            scrub: true,
          },
        }),
      );
      gsap.utils.toArray<HTMLElement>(".feature").forEach((trigger, i) => {
        const panel = trigger.querySelector(".exhibit");
        const small = window.matchMedia("(max-width:899px)");
        gsap.fromTo(
          panel,
          {
            rotationY: () => (i % 2 ? 1 : -1) * (small.matches ? 9 : 21),
            rotationX: () => (small.matches ? 7 : 12),
            scale: () => (small.matches ? 0.95 : 0.88),
            y: () => (small.matches ? 22 : 54),
          },
          {
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            y: 0,
            ease: "power1.out",
            scrollTrigger: {
              trigger: panel,
              invalidateOnRefresh: true,
              start: "top 97%",
              end: "center 60%",
              scrub: 0.55,
            },
          },
        );
      });
    });
    // A demo can grow or shrink without a window resize. Refresh the
    // following scenes after layout settles, outside ResizeObserver.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    document
      .querySelectorAll(".exhibit,.starMap")
      .forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      mm.revert();
    };
  }, []);
  return null;
}
