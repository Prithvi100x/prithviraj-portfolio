"use client";
import { ToolLink, ToolLinks } from "../ui/ToolLink";
import { Mark } from "../ui/Mark";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { groups, additional, projects, copy } from "@/content/site";
import { Starlight } from "../ui/Starlight";

const points = [
  [250, 58],
  [420, 189],
  [364, 393],
  [136, 393],
  [80, 189],
];
function Constellation({ skill }: { skill: string }) {
  const related = projects.filter((p) => p.stack.includes(skill));
  return (
    <div className="constellation">
      <svg className="plot" viewBox="0 0 500 500" aria-hidden="true">
        <Starlight count={91} />
        <g fill="none" stroke="var(--line)">
          <circle
            cx="250"
            cy="250"
            r="210"
            strokeDasharray="1 7"
            strokeWidth="8"
          />
          <circle cx="250" cy="250" r="182" />
          <circle cx="250" cy="250" r="166" strokeDasharray="3 6" />
          <circle cx="250" cy="250" r="118" />
          <ellipse
            cx="250"
            cy="250"
            rx="245"
            ry="113"
            transform="rotate(-32 250 250)"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="228"
            ry="88"
            transform="rotate(38 250 250)"
            strokeDasharray="4 6"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              transform={"rotate(" + i * 45 + " 250 250)"}
              d="M250 31V49M242 40H258"
              stroke="var(--muted)"
            />
          ))}
        </g>
        <g className="satellite">
          <path
            d="M250 40A210 210 0 0 1 460 250"
            stroke="var(--sky)"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="460" cy="250" r="3" fill="var(--sky)" />
          <circle cx="40" cy="250" r="4.5" fill="var(--aqua)" />
        </g>
        {projects.map((p, i) => {
          const [x, y] = points[i],
            match = p.stack.includes(skill);
          const d =
            "M250 250 Q" +
            ((x + 250) / 2 + (y - 250) * 0.25) +
            " " +
            ((y + 250) / 2 - (x - 250) * 0.25) +
            " " +
            x +
            " " +
            y;
          return (
            <g key={p.slug} fill="none">
              <path d={d} stroke="var(--line)" strokeDasharray="2 5" />
              {match && (
                <>
                  <motion.path
                    d={d}
                    key={skill + i}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.48 }}
                    stroke="var(--pass)"
                    strokeWidth="2"
                  />
                  <path
                    className="pulseLink"
                    pathLength="100"
                    d={d}
                    stroke="var(--ink)"
                    strokeLinecap="round"
                    strokeDasharray="2 98"
                    strokeWidth="3"
                  />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="hub">
        <motion.div
          key={skill}
          initial={{ scale: 0.84, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Mark name={skill} size={32} />
          <strong>{skill}</strong>
        </motion.div>
      </div>
      {projects.map((p, i) => (
        <Link
          key={p.slug}
          className="planet"
          data-linked={p.stack.includes(skill)}
          style={{ left: points[i][0] / 5 + "%", top: points[i][1] / 5 + "%" }}
          href={"/work/" + p.slug + "/"}
        >
          <span>
            <Mark name={p.slug} size={21} />
          </span>
          <strong>{p.name}</strong>
        </Link>
      ))}
      <span className="sr" aria-live="polite">
        {skill} · {copy.related} {related.map((p) => p.name).join(", ")}
      </span>
    </div>
  );
}
export function SystemMap() {
  const [selected, select] = useState("LLM agents");
  const [preview, view] = useState<string | null>(null);
  const [category, change] = useState(0);
  const current = preview ?? selected;
  const related = projects.filter((p) => p.stack.includes(current));
  return (
    <section id="stack" className="block chapter">
      <div className="chapterLabel label">{copy.skills}</div>
      <h2>
        {copy.stack}
        <em>.</em>
      </h2>
      <div className="starMap">
        <div
          className="selectors"
          onPointerLeave={() => view(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) view(null);
          }}
        >
          <p>{copy.stackTip}</p>
          <div className="disciplines" role="group" aria-label={copy.skills}>
            {groups.map(([name, first], i) => (
              <button
                key={name}
                aria-pressed={category === i}
                onClick={() => {
                  change(i);
                  select(first);
                  view(null);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="chips">
            {groups[category].slice(1).map((name) => (
              <button
                key={name}
                aria-pressed={selected === name}
                data-preview={current === name}
                onClick={() => {
                  select(name);
                  view(null);
                }}
                onFocus={() => view(name)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") view(name);
                }}
              >
                <Mark name={name} size={18} />
                {name}
              </button>
            ))}
          </div>
          <div className="connections">
            <ToolLink name={current} />
            <div className="mono">
              {copy.usedIn} {related.length}{" "}
              {copy.projectsCount[related.length === 1 ? 0 : 1]}
            </div>
          </div>
          <div className="shortList">
            {related.map((p) => (
              <Link href={"/work/" + p.slug + "/"} key={p.slug}>
                {p.name}
              </Link>
            ))}
          </div>
        </div>
        <Constellation skill={current} />
      </div>
      <div className="extra">
        <h3 className="label">{copy.other}</h3>
        <ToolLinks names={additional} />
      </div>
    </section>
  );
}
