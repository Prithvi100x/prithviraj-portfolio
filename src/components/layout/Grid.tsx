"use client";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/site";

const clamp = (n: number, max: number) => Math.min(Math.max(n, 0), max);

// Each flare travels along one line at a time. At a junction both beams
// light up. Only three small layers move, even on a very long page.
function useGridLights() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const [sun, sky, pointer] =
      root.querySelectorAll<HTMLElement>(".gridLight");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let cols = 0,
      dx = 0,
      dy = 0,
      top = 0,
      left = 0,
      frame = 0,
      timer = 0;
    let cursor: { x: number; y: number } | null = null;
    function place(light: HTMLElement, x: number, y: number) {
      light.style.transform =
        "translate3d(" +
        Math.round(x * dx) +
        "px," +
        Math.round(top + y * dy) +
        "px,0)";
      light.style.setProperty(
        "--across",
        String(1 - Math.min(1, Math.abs(y - Math.round(y)) * 3.7)),
      );
      light.style.setProperty(
        "--down",
        String(1 - Math.min(1, Math.abs(x - Math.round(x)) * 3.7)),
      );
    }
    function draw() {
      frame = 0;
      const travel = reduce.matches
        ? 0
        : Math.max(scrollY, 0) / Math.max(dy, 72);
      // A closed route prevents a discontinuity when scrolling in reverse.
      const a = cols === 4 ? cols : Math.ceil(cols * 0.75);
      const b = cols - a;
      const run = (el: HTMLElement, t: number, flip: boolean) => {
        const d = a - b,
          span = d + 4,
          p = t % (2 * span);
        const x = p <= span ? b + clamp(p, d) : a - clamp(p - span, d);
        const y = p <= span ? 1 + clamp(p - d, 4) : 5 - clamp(p - span - d, 4);
        place(el, flip ? cols - x : x, flip ? 6 - y : y);
      };
      run(sun, travel * 0.73, false);
      run(sky, travel * 0.47, true);
      if (cursor && !reduce.matches) {
        const x = clamp((cursor.x - left) / dx, cols);
        const y = clamp((cursor.y - top) / dy, 6);
        const rx = Math.round(x),
          ry = Math.round(y);
        if (Math.abs(x - rx) * dx < Math.abs(y - ry) * dy)
          place(pointer, rx, y);
        else place(pointer, x, ry);
      }
    }
    function schedule() {
      if (!frame && !reduce.matches) frame = requestAnimationFrame(draw);
    }
    function clear() {
      cursor = null;
      pointer.classList.remove("tracking");
    }
    function measure() {
      const rect = root.getBoundingClientRect();
      const style = getComputedStyle(root);
      cols = Number(style.getPropertyValue("--cols"));
      top = parseFloat(style.paddingTop);
      left = rect.left;
      dx = root.clientWidth / cols;
      dy = (rect.height - top - 78) / 6;
      clear();
      schedule();
      if (reduce.matches) draw();
    }
    function track(e: PointerEvent) {
      if (
        reduce.matches ||
        (e.type === "pointermove" && e.pointerType === "touch")
      )
        return;
      cursor = { x: e.clientX, y: e.clientY };
      pointer.classList.add("tracking");
      window.clearTimeout(timer);
      timer = window.setTimeout(clear, e.pointerType === "touch" ? 650 : 1600);
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", track, { passive: true });
    document.addEventListener("pointerleave", clear);
    reduce.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
      document.removeEventListener("pointerleave", clear);
      reduce.removeEventListener("change", measure);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

export function Grid({ inspect }: { inspect: boolean }) {
  const ref = useGridLights();
  const [info, setInfo] = useState("");
  useEffect(() => {
    if (!inspect) return;
    const update = () => {
      const style = getComputedStyle(document.documentElement);
      setInfo(
        [
          innerWidth + " × " + innerHeight,
          style.getPropertyValue("--cols") + " " + ui.col,
          style.getPropertyValue("--gap") + " " + ui.gutter,
        ].join(" · "),
      );
    };
    update();
    addEventListener("resize", update);
    return () => removeEventListener("resize", update);
  }, [inspect]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={"grid " + (inspect ? "inspect" : "")}
    >
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} />
      ))}
      {["sunlight", "skylight", "cursorLight"].map((kind) => (
        <span className={"gridLight " + kind} key={kind}>
          <b />
          <b />
          <em />
        </span>
      ))}
      {inspect && <output className="mono">{info}</output>}
    </div>
  );
}
