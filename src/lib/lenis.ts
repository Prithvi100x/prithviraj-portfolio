import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
export function smooth() {
  const lenis = new Lenis({
    anchors: { offset: -85 },
    syncTouch: false,
    smoothWheel: true,
    prevent: (node) => node.tagName === "DIALOG",
  });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
