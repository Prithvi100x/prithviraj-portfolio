"use client";
import { useRef, useState } from "react";
import { RotateCcw, Check, X, CornerDownRight } from "lucide-react";
import { copy } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

export function Run() {
  const box = useRef<HTMLDivElement>(null);
  const [iteration, replay] = useState(0);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = box.current!.querySelectorAll(".runLine");
        gsap.fromTo(
          lines,
          { opacity: 0.18, x: -5 },
          {
            opacity: 1,
            x: 0,
            duration: 0.42,
            stagger: 0.56,
            ease: "power2.out",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [iteration], scope: box, revertOnUpdate: true },
  );
  return (
    <div className="runDisplay" ref={box}>
      {copy.runSteps.map(([action, what], i) => {
        const Icon = i === 2 ? X : i === 4 ? Check : CornerDownRight;
        return (
          <div className="runLine" key={action}>
            <Icon size={16} />
            <div>
              <strong>{action}</strong> {what}
            </div>
          </div>
        );
      })}
      <button className="projectLink" onClick={() => replay((n) => n + 1)}>
        <RotateCcw size={16} />
        {copy.runAgain}
      </button>
    </div>
  );
}

export function Score() {
  const box = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = box.current!.querySelectorAll(".scoreRow");
        rows.forEach((row) => {
          const cells = row.querySelectorAll("i");
          gsap.from(cells, {
            opacity: 0.1,
            scaleY: 0.11,
            stagger: 0.045,
            duration: 0.38,
            ease: "power2.out",
            scrollTrigger: {
              trigger: box.current,
              start: "top 90%",
              once: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: box },
  );
  return (
    <div ref={box} className="bars">
      <p>{copy.scoreNote}</p>
      {copy.bars.map((b, i) => (
        <div key={b} className="scoreRow">
          <div className="row mono">
            {b}
            <strong>{copy.score[i]}%</strong>
          </div>
          <div className="samples" aria-hidden="true">
            {Array.from({ length: copy.tasks[1] }, (_, j) => (
              <i key={j} data-missed={j >= copy.tasks[i]} />
            ))}
          </div>
          <span className="mono">
            {copy.tasks[i]} / {copy.tasks[1]} {copy.solved}
          </span>
        </div>
      ))}
      <div className="mono">{copy.proof.slice(1).join(" · ")}</div>
    </div>
  );
}
