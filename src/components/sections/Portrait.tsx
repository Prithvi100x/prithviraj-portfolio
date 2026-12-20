"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ScanFace } from "lucide-react";
import { ui } from "@/content/site";
import { StarChart } from "../ui/Starlight";
import { FaceMesh } from "./FaceMesh";
import s from "@/styles/hero.module.css";

export function Portrait() {
  const [locked, pin] = useState(false);
  const [over, hover] = useState(false);
  const plane = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const active = locked || over;
  const mx = useMotionValue(770),
    my = useMotionValue(435);
  const x = useSpring(mx, { stiffness: 260, damping: 26 }),
    y = useSpring(my, { stiffness: 260, damping: 26 });
  function move(e: React.PointerEvent<HTMLButtonElement>) {
    if (reduce || !plane.current || (e.pointerType === "touch" && !locked))
      return;
    const b = plane.current.getBoundingClientRect();
    mx.set(
      Math.max(560, Math.min(980, (1536 * (e.clientX - b.left)) / b.width)),
    );
    my.set(
      Math.max(260, Math.min(690, (1024 * (e.clientY - b.top)) / b.height)),
    );
  }
  return (
    <button
      type="button"
      className={s.art}
      data-scan={active}
      aria-pressed={locked}
      aria-label={ui.scanToggle}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") {
          hover(true);
          move(e);
        }
      }}
      onPointerDown={move}
      onPointerMove={move}
      onPointerLeave={() => {
        hover(false);
        mx.set(770);
        my.set(435);
      }}
      onClick={() => {
        if (locked) hover(false);
        pin(!locked);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          pin(false);
          hover(false);
        }
      }}
    >
      <span className={s.sun} aria-hidden="true" />
      <StarChart />
      <span className={s.dial} aria-hidden="true">
        <i />
        <i />
      </span>
      <span className={s.orbit} aria-hidden="true">
        <i />
      </span>
      <motion.span
        className={s.plane}
        ref={plane}
        animate={{ scale: active && !reduce ? 1.036 : 1 }}
        transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <picture>
          <source
            type="image/avif"
            media="(min-resolution: 1.5dppx), (min-width: 1200px)"
            srcSet="/prithviraj-hd.avif"
          />
          <source type="image/avif" srcSet="/prithviraj.avif" />
          <Image
            loading="eager"
            fetchPriority="high"
            src="/prithviraj.webp"
            alt={ui.portrait}
            width={1280}
            height={853}
            sizes="(max-width:767px) 112vw, 67vw"
          />
        </picture>
        <span className={s.mesh}>
          <FaceMesh x={x} y={y} />
        </span>
        <span className={s.sweep} aria-hidden="true" />
      </motion.span>
      <span className={s.foreground} aria-hidden="true">
        <i />
      </span>
      <span className={s.hint} aria-hidden="true">
        <ScanFace size={17} />
        {locked ? (
          ui.meshOff
        ) : over ? (
          ui.meshActive
        ) : (
          <>
            <span className={s.mouse}>{ui.hoverScan}</span>
            <span className={s.touch}>{ui.tapScan}</span>
            <span className={s.key}>{ui.focusScan}</span>
          </>
        )}
      </span>
    </button>
  );
}
