"use client";
import { ThemeProvider } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { useLenis } from "@/hooks/useLenis";
import { useWordHover } from "@/hooks/useWordHover";
export function Provider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useLenis();
  useWordHover();
  useEffect(() => {
    // Let the browser suspend decorative loops outside the visible chapter.
    const motionNodes = document.querySelectorAll(
      "#home,.panorama,.constellation,.processor",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          target.toggleAttribute("data-rest", !isIntersecting);
      },
      { rootMargin: "96px" },
    );
    motionNodes.forEach((node) => observer.observe(node));
    let ok = true;
    Promise.all([import("@/lib/gsap"), document.fonts.ready]).then(([g]) => {
      if (ok) g.ScrollTrigger.refresh();
    });
    return () => {
      ok = false;
      observer.disconnect();
      motionNodes.forEach((node) => node.removeAttribute("data-rest"));
    };
  }, [path]);
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
