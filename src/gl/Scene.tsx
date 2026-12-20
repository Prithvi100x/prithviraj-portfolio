"use client";
import { Gyroscope } from "./Gyroscope";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Field } from "./Field";

// Cap the backing store in physical pixels, independently of the particle
// count. Fine silhouettes still need anti-aliasing on slower phones.
function pixelLimit() {
  const ratio = Math.sqrt(3000000 / Math.max(1, innerWidth * innerHeight));
  return Math.min(2, Math.max(1, Math.floor(ratio * 4) / 4));
}
function detail() {
  if (innerWidth < 768 || matchMedia("(pointer: coarse)").matches) return 60;
  return navigator.hardwareConcurrency < 8 ? 100 : 160;
}

// In demand mode, active frames request their successor. At rest a single
// timer wakes the renderer. Idle intervals are excluded from quality sampling.
function Cadence({ small, lower }: { small: boolean; lower: () => void }) {
  const invalidate = useThree((s) => s.invalidate);
  const path = usePathname();
  const { resolvedTheme } = useTheme();
  const schedule = useRef({
    until: 0,
    timer: 0,
    paused: false,
    frames: 0,
    elapsed: 0,
  });
  useEffect(() => {
    const s = schedule.current;
    const wake = (e?: Event) => {
      window.clearTimeout(s.timer);
      const delay =
        e?.type === "spin" || e?.type === "pulse" ? 1700 : e ? 450 : 1100;
      s.until = Math.max(s.until, performance.now() + delay);
      if (!s.paused) invalidate();
    };
    const sync = () => {
      s.paused = document.hidden || !!document.querySelector("dialog[open]");
      window.clearTimeout(s.timer);
      if (!s.paused) wake();
    };
    const events = [
      "pointermove",
      "pointerdown",
      "scroll",
      "spin",
      "pulse",
      "debug",
      "resize",
    ];
    for (const key of events)
      window.addEventListener(key, wake, { passive: true });
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("overlaychange", sync);
    sync();
    return () => {
      window.clearTimeout(s.timer);
      for (const key of events) window.removeEventListener(key, wake);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("overlaychange", sync);
    };
  }, [invalidate, path, resolvedTheme]);
  useFrame((state, dt) => {
    const s = schedule.current;
    window.clearTimeout(s.timer);
    if (s.paused) return;
    if (performance.now() < s.until) {
      if (dt < 0.12 && dt > 0) {
        s.frames++;
        s.elapsed += dt;
        if (s.frames >= 30) {
          if (s.elapsed > 0.85) {
            if (!small) lower();
            state.performance.regress();
          }
          s.frames = s.elapsed = 0;
        }
      }
      state.invalidate();
    } else {
      s.frames = s.elapsed = 0;
      s.timer = window.setTimeout(() => state.invalidate(), small ? 48 : 30);
    }
  });
  return null;
}

// Use the current viewport budget when restoring resolution after slow frames.
// The initial DPR can belong to a different screen or orientation.
function Resolution({ limit }: { limit: number }) {
  const setDpr = useThree((s) => s.setDpr);
  const performance = useThree((s) => s.performance.current);
  useEffect(() => {
    setDpr([1, Math.max(1, limit * performance)]);
  }, [limit, performance, setDpr]);
  return null;
}
export default function Scene() {
  const [budget, setBudget] = useState(detail);
  const [pixelRatio, setPixelRatio] = useState(pixelLimit);
  const [ceiling, setCeiling] = useState(160);
  const count = Math.min(budget, ceiling);
  useEffect(() => {
    const media = matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => {
      setBudget(detail());
      setPixelRatio(pixelLimit());
    };
    window.addEventListener("resize", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, pixelRatio]}
      performance={{ min: 0.8, debounce: 1800 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <Cadence
        small={count === 60}
        lower={() => setCeiling(count > 100 ? 100 : 60)}
      />
      <Resolution limit={pixelRatio} />
      <Field count={count} />
      <Gyroscope />
    </Canvas>
  );
}
