import { useEffect } from "react";
export function useLenis() {
  useEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 940px), (pointer: coarse)",
    );
    let destroy: (() => void) | undefined;
    let active = true;
    function sync() {
      destroy?.();
      if (!media.matches)
        import("@/lib/lenis").then((m) => {
          if (active && !media.matches) destroy = m.smooth();
        });
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      active = false;
      media.removeEventListener("change", sync);
      destroy?.();
    };
  }, []);
}
