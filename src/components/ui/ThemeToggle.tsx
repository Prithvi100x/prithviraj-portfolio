"use client";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { ui } from "@/content/site";

const subscribe = () => () => {};
const ease = "cubic-bezier(.37,.04,.18,1)";

// A separate transition layer keeps the diffraction rings aligned to the
// live edge of the new page, even when the switch is close to a corner.
function Corona() {
  return (
    <svg className="solarCorona" viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <radialGradient id="solar-bloom">
          <stop offset=".72" stopColor="currentColor" stopOpacity="0" />
          <stop offset=".82" stopColor="currentColor" stopOpacity=".22" />
          <stop offset=".86" stopColor="#fff5cc" stopOpacity=".92" />
          <stop offset=".88" stopColor="currentColor" stopOpacity=".42" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <path
          id="flare-ray"
          d="M0 -90 Q1 -2 30 0 Q1 2 0 90 Q-1 2 -30 0 Q-1 -2 0 -90"
          fill="#fff8db"
        />
      </defs>
      <circle cx="256" cy="256" r="256" fill="url(#solar-bloom)" />
      <g fill="none" stroke="currentColor">
        <circle cx="256" cy="256" r="231" opacity=".6" strokeWidth=".6" />
        <circle cx="256" cy="256" r="204" opacity=".55" strokeWidth=".6" />
        <circle cx="256" cy="256" r="219" stroke="#fff9d0" strokeWidth="1.1" />
        <circle
          cx="256"
          cy="256"
          r="225"
          strokeWidth="4"
          strokeDasharray=".35 4.55"
          opacity=".75"
        />
      </g>
      <use
        href="#flare-ray"
        transform="translate(76 380) rotate(-36) scale(.43)"
      />
      <use
        href="#flare-ray"
        transform="translate(150 448) rotate(-56) scale(.23)"
      />
    </svg>
  );
}
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const dark = !ready || resolvedTheme === "dark";
  const pending = useRef(false);
  async function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    if (pending.current) return;
    const root = document.documentElement;
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2,
      y = box.top + box.height / 2;
    const change = () => flushSync(() => setTheme(dark ? "light" : "dark"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      change();
      return;
    }
    if (!document.startViewTransition) {
      root.classList.add("crossfade");
      change();
      setTimeout(() => root.classList.remove("crossfade"), 320);
      return;
    }
    pending.current = true;
    const radius =
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) +
      10;
    const width = Math.min(innerWidth * 0.8, innerHeight * 0.8, 512);
    root.style.setProperty("--corona-size", width + "px");
    const layers: Animation[] = [];
    const animate = (
      frames: Keyframe[] | PropertyIndexedKeyframes,
      options: KeyframeAnimationOptions,
    ) => layers.push(root.animate(frames, options));
    let applied = false;
    try {
      const transition = document.startViewTransition(() => {
        root.dataset.sweep = dark ? "dawn" : "dusk";
        change();
        applied = true;
      });
      await transition.ready;
      const duration = dark ? 880 : 970;
      const clip = (radius: number) =>
        "circle(" + radius + "px at " + x + "px " + y + "px)";
      const wave = (radius: number, deg: number) =>
        "translate(" +
        (x - width / 2) +
        "px," +
        (y - width / 2) +
        "px) rotate(" +
        deg +
        "deg) scale(" +
        (radius * 512) / (width * 220) +
        ")";
      animate(
        { clipPath: [clip(9), clip(radius)] },
        {
          pseudoElement: "::view-transition-new(root)",
          duration,
          easing: ease,
          fill: "both",
        },
      );
      animate(
        {
          transform: [wave(9, dark ? -22 : 28), wave(radius, dark ? 18 : -19)],
        },
        {
          pseudoElement: "::view-transition-new(flare)",
          duration,
          easing: ease,
          fill: "both",
        },
      );
      animate(
        [
          { opacity: 0 },
          { opacity: 1, offset: 0.13 },
          { opacity: 0.94, offset: 0.56 },
          { opacity: 0 },
        ],
        {
          pseudoElement: "::view-transition-new(flare)",
          duration,
          fill: "both",
        },
      );
      await transition.finished;
    } catch {
      if (!applied) change();
    } finally {
      layers.forEach((layer) => layer.cancel());
      delete root.dataset.sweep;
      root.style.removeProperty("--corona-size");
      pending.current = false;
    }
  }
  const label = dark ? ui.day : ui.night;
  return (
    <>
      <button
        className="icon theme"
        aria-label={label}
        title={label}
        onClick={toggle}
      >
        <span className="horizonSwitch">
          <motion.svg
            viewBox="0 0 48 48"
            width="40"
            height="40"
            aria-hidden="true"
            animate={{ rotate: dark ? 0 : -38 }}
            transition={{ duration: 0.65 }}
          >
            <defs>
              <mask id="phase-cut">
                <rect width="48" height="48" fill="white" />
                <motion.circle
                  initial={false}
                  animate={{ cx: dark ? 46 : 29, cy: dark ? 4 : 20 }}
                  r="10.2"
                  fill="black"
                  transition={{ duration: 0.58 }}
                />
              </mask>
            </defs>
            <motion.circle
              initial={false}
              cx="24"
              cy="24"
              animate={{ r: dark ? 7.4 : 11 }}
              fill="currentColor"
              mask="url(#phase-cut)"
            />
            <motion.g
              initial={false}
              animate={{
                opacity: dark ? 1 : 0,
                rotate: dark ? 0 : 60,
                scale: dark ? 1 : 0.65,
              }}
              style={{ transformOrigin: "24px 24px" }}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d={i % 2 ? "M24 11v2" : "M24 8v5"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={"rotate(" + i * 30 + " 24 24)"}
                />
              ))}
            </motion.g>
            <motion.path
              initial={false}
              animate={{ opacity: dark ? 0 : 1 }}
              d="M31 14l1.3 4 4 1.3-4 1.3-1.3 4-1.3-4-4-1.3 4-1.3Z"
              fill="currentColor"
            />
          </motion.svg>
        </span>
      </button>
      <Corona />
    </>
  );
}
