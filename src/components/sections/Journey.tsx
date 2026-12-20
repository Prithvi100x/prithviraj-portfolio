"use client";
import { useRef, useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  GitCommitHorizontal,
  BookOpen,
} from "lucide-react";
import { copy, timeline, projects } from "@/content/site";
import Link from "next/link";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

function Processor({
  selected,
  onJump,
}: {
  selected: number;
  onJump: (index: number) => void;
}) {
  return (
    <div className="processor">
      <svg viewBox="0 0 520 510" aria-hidden="true" className="chipArt">
        <defs>
          <linearGradient id="plate" x1="0" y1="0" x2=".95" y2=".65">
            <stop stopColor="var(--wafer)" />
            <stop offset=".42" stopColor="var(--surface)" />
            <stop offset="1" stopColor="var(--wafer)" />
          </linearGradient>
          <linearGradient id="lit" x1=".18" y1="0" x2=".68" y2="1">
            <stop stopColor="#fff3bc" />
            <stop offset=".35" stopColor="#ffae6b" />
            <stop offset="1" stopColor="#dd5634" />
          </linearGradient>
          <pattern id="pins" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle r="1.35" cx="4" cy="4" fill="currentColor" />
          </pattern>
          <g id="traces" stroke="currentColor" fill="none">
            <path d="M-95 -88H-58L-42 -72H35L50 -87H95 M-74 -94L-58 -79H-12 M-105 -67H-76L-50 -42V-29 M-97 -59H-79L-58 -38V-31 M-74 -61H-57L-44 -48V-35 M-43 -62H12L27 -47H49L64 -62H96 M16 -64H38L50 -76H83" />
            {[-92, -72, -52, 72, 92].map((x) => (
              <rect
                key={x}
                x={x - 3}
                y="-106"
                width="6"
                height="7"
                rx="1"
                fill="currentColor"
              />
            ))}
            {[-30, -20, -10, 0, 10, 20, 30].map((x) => (
              <path key={x} d={"M" + x + " -35v-16m0 -49v-8"} />
            ))}
            <circle cx="-12" cy="-79" r="2" />
            <circle cx="83" cy="-76" r="2.4" />
            <circle cx="95" cy="-87" r="2" />
          </g>
          <g id="board-lines">
            <rect
              x="-100"
              y="-100"
              width="200"
              height="200"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeWidth=".6"
            />
            {[0, 90, 180, 270].map((a) => (
              <use key={a} href="#traces" transform={"rotate(" + a + ")"} />
            ))}
            <rect
              x="-35"
              y="-35"
              width="70"
              height="70"
              rx="6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect x="-30" y="-30" width="60" height="60" fill="url(#pins)" />
            <path
              d="M-96 0h49M96 0H47M0 -96V-47M0 96V47"
              stroke="currentColor"
              strokeWidth="3"
            />
          </g>
        </defs>
        <g stroke="var(--line)" fill="none">
          {[119, 172, 218].map((r) => (
            <circle
              key={r}
              cx="260"
              cy="254"
              r={r}
              strokeDasharray={r === 218 ? "2 5" : undefined}
            />
          ))}
          <path
            d="M22 254H498M260 0V506M74 83V426M446 83V426"
            strokeDasharray="3 6"
          />
          <path
            d="M39 240V226H53M481 240V226H467M39 270V284H53M481 270V284H467"
            stroke="var(--pass)"
          />
        </g>
        <g className="chipAssembly">
          {timeline.map(([, role], j) => {
            const i = timeline.length - 1 - j;
            const lit = selected === i;
            return (
              <g key={role} transform={"translate(260 " + (120 + i * 66) + ")"}>
                <g
                  className={"wafer" + (lit ? " lit" : "")}
                  style={{
                    transform:
                      "translateY(" +
                      (i < selected ? -17 : i > selected ? 17 : 0) +
                      "px)",
                  }}
                >
                  <path
                    d="M-184 0v9L0 99 184 9V0L0 89Z"
                    fill={lit ? "#ff6a36" : "var(--rim)"}
                    stroke="currentColor"
                  />
                  <g transform="matrix(.84 .41 -.84 .41 0 0)">
                    <rect
                      x="-110"
                      y="-110"
                      width="220"
                      height="220"
                      rx="9"
                      fill={lit ? "url(#lit)" : "url(#plate)"}
                      strokeWidth="1.7"
                      stroke="currentColor"
                    />
                    <use href="#board-lines" />
                  </g>
                  {[-1, 1].map((sign) => (
                    <g
                      key={sign}
                      transform={"scale(" + sign + " 1) skewY(-26)"}
                    >
                      <path
                        d="M4 90H180"
                        stroke={lit ? "#fff7ce" : "currentColor"}
                        strokeWidth="1.4"
                      />
                      <path
                        d="M30 94H155"
                        strokeDasharray="2 4"
                        stroke={lit ? "#fff7ce" : "currentColor"}
                        strokeWidth="4"
                      />
                    </g>
                  ))}
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      <nav aria-label={copy.careerMap}>
        <span className="miniChip" aria-hidden="true">
          {timeline.map(([, role], i) => (
            <i
              key={role}
              data-on={i === selected}
              style={{ top: 5 + i * 5, zIndex: 5 - i }}
            />
          ))}
        </span>
        {timeline.map(([, role, org], i) => (
          <a
            key={org}
            aria-label={org + " · " + role}
            title={org}
            className="mono"
            aria-current={selected === i ? "step" : undefined}
            href={"#chapter-" + (i + 1)}
            onClick={() => onJump(i)}
          >
            0{i + 1}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function Journey({ hashes }: { hashes: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, choose] = useState(0);
  const [hover, preview] = useState<number | null>(null);
  const selected = hover ?? step;
  useGSAP(() => {
    const rows = [...ref.current!.querySelectorAll("article")];
    const sync = () => {
      // Track the leading edge so a short entry stays selected after a jump.
      const line = Math.min(innerHeight * 0.43, 275);
      let active = 0;
      rows.forEach((row, i) => {
        if (row.getBoundingClientRect().top <= line) active = i;
      });
      preview(null);
      choose(active);
    };
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: sync,
      onRefresh: sync,
    });
    sync();
  }, []);
  return (
    <section className="block chapter" id="experience">
      <div className="chapterLabel label">{copy.career}</div>
      <h2>
        {copy.experience}
        <em>.</em>
      </h2>
      <div className="pathGrid">
        <Processor
          selected={selected}
          onJump={(index) => {
            preview(null);
            choose(index);
          }}
        />
        <div className="history" ref={ref} onPointerLeave={() => preview(null)}>
          <i />
          {timeline.map(([date, role, org, what], i) => {
            const Icon = i < 3 ? BriefcaseBusiness : GraduationCap;
            const project =
              i === 1 ? projects[4] : i === 2 ? projects[3] : null;
            return (
              <article
                id={"chapter-" + (i + 1)}
                key={org}
                data-current={selected === i}
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse") preview(i);
                }}
                onFocus={() => preview(i)}
                onBlur={() => preview(null)}
              >
                <div className="period mono">
                  <Icon size={17} />
                  {date}
                  <span title={org}>
                    <GitCommitHorizontal size={16} />
                    {hashes[i]}
                  </span>
                </div>
                <h3>{role}</h3>
                <strong>{org}</strong>
                <p>{what}</p>
                {project && (
                  <Link
                    href={"/work/" + project.slug + "/"}
                    className="projectLink"
                  >
                    <BookOpen size={16} />
                    {project.name}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
