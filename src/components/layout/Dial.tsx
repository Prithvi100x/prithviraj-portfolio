"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { nav } from "@/content/site";
import {
  UserRound,
  FlaskConical,
  Layers3,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";
export const glyphs = [
  UserRound,
  FlaskConical,
  BriefcaseBusiness,
  Layers3,
  Mail,
];
const sectionIds = Object.keys(nav);
export function Dial({ onSection }: { onSection: (section: string) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, select] = useState("");
  const path = usePathname();
  useEffect(() => {
    const bar = rail.current!;
    const header = bar.closest("header")!;
    const sync = () => {
      const max = Math.max(
          document.documentElement.scrollHeight - innerHeight,
          1,
        ),
        progress = Math.min(1, Math.max(0, scrollY / max));
      // The header survives route changes. Look up the current sections before
      // writing styles so a late home render cannot leave stale measurements.
      let section = path.startsWith("/work/") ? "lab" : "";
      if (path === "/") {
        const line = innerHeight * 0.41;
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const part = document.getElementById(sectionIds[i]);
          if (
            part &&
            (progress > 0.997 || part.getBoundingClientRect().top < line)
          ) {
            section = part.id;
            break;
          }
        }
      }
      header.style.setProperty("--read", progress * 100 + "%");
      header.classList.toggle("compact", scrollY > 55);
      select(section);
      onSection(section);
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [path, onSection]);
  function wave(x: number) {
    const ticks = rail.current!.querySelectorAll<HTMLElement>(".scale i");
    ticks.forEach((node, i) => {
      const v = Math.max(0, 1 - Math.abs(i - x) / 7);
      node.style.setProperty("--peak", String(v * v));
    });
  }
  return (
    <div
      className="dial"
      ref={rail}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          wave(((e.clientX - r.left) * 60) / r.width);
        }
      }}
      onPointerLeave={() => wave(-10)}
    >
      <nav className="row">
        {Object.entries(nav).map(([id, label], i) => {
          const Icon = glyphs[i];
          return (
            <Link
              key={id}
              href={"/#" + id}
              aria-label={label}
              aria-current={active === id ? "location" : undefined}
              onFocus={() => wave(6 + i * 12)}
              onBlur={() => wave(-10)}
            >
              <Icon size={15} />
              <span aria-hidden="true">
                {Array.from(label).map((c, j) => (
                  <i
                    key={j}
                    data-char={c}
                    style={{ transitionDelay: j * 18 + "ms" }}
                  >
                    {c}
                  </i>
                ))}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="scale" aria-hidden="true">
        {Array.from({ length: 61 }, (_, i) => (
          <i key={i} />
        ))}
        <b />
      </div>
    </div>
  );
}
