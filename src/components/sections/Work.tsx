"use client";
import { Run, Score } from "./Run";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Orbit } from "../ui/Spin";
import { ProjectImage } from "./ProjectImage";
import { ProjectObject } from "./ProjectObject";
import { useProjectLight } from "@/hooks/useProjectLight";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  Globe,
  Activity,
  ShieldCheck,
  Languages,
  Database,
  FileCheck2,
  ChartNoAxesColumn,
} from "lucide-react";
import { ToolLinks } from "../ui/ToolLink";
import { labProjects, copy, featuredTech, type Project } from "@/content/site";
import { Mark } from "../ui/Mark";
const Animation = dynamic(() => import("./Animation"), { ssr: false });

export function Destinations({
  p,
  study = false,
}: {
  p: Project;
  study?: boolean;
}) {
  return (
    <div className="actionSet">
      {!study && (
        <Link className="btn" href={"/work/" + p.slug + "/"}>
          <BookOpen size={17} />
          {copy.study}
        </Link>
      )}
      {p.links.map(([name, url]) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noreferrer"
          className="projectLink"
        >
          {name === copy.code ? (
            <Mark name="GitHub" size={18} />
          ) : name === copy.docs ? (
            <ChartNoAxesColumn size={18} />
          ) : (
            <Globe size={17} />
          )}
          {name === copy.code ? copy.repo : name}
        </a>
      ))}
    </div>
  );
}
function Replay() {
  const [stage, choose] = useState(0);
  const [, metric, unit, description] = copy.incident[stage];
  return (
    <div className="replay">
      <div className="deviceTitle">
        <Activity size={18} />
        {copy.replay}
      </div>
      <div className="traceDisplay" aria-live="polite">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <strong>{metric}</strong> <span>{unit}</span>
        </motion.div>
        <svg viewBox="0 0 230 100" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <motion.path
              key={i}
              fill="none"
              stroke="currentColor"
              opacity={1 - i * 0.095}
              d={
                "M 0 50 L 28 50 36 46 43 54 51 50 70 50 82 37 93 67 108 5 122 90 135 43 145 50 164 50 176 42 187 50 230 50"
              }
              animate={{ y: i * 3 - 12, scaleY: 1 - stage * 0.16, x: i * 1.8 }}
              transition={{ duration: 0.55, delay: 0.023 * i }}
            />
          ))}
        </svg>
        <p>{description}</p>
      </div>
      <div className="stages">
        {copy.incident.map(([title], i) => (
          <button
            key={title}
            aria-pressed={i === stage}
            onClick={() => choose(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <a
        href={copy.reportUrl}
        target="_blank"
        rel="noreferrer"
        className="projectLink"
      >
        <Mark name="GitHub" />
        {copy.trace}
      </a>
    </div>
  );
}
function Viewer({ chem }: { chem: boolean }) {
  const [panel, change] = useState(0);
  const labels = chem
    ? [copy.website, copy.report]
    : [copy.terminal, copy.benchmark, copy.codeRun];
  return (
    <div className="viewer">
      <div className="deviceTitle">
        <Mark name={chem ? "chemaxis" : "pablo"} />
        {labels.map((label, i) => (
          <button
            key={label}
            aria-pressed={panel === i}
            onClick={() => change(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <motion.div
        className="readout"
        key={panel}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
      >
        {panel === 2 ? (
          <Run />
        ) : panel === 1 ? (
          chem ? (
            <div className="pipeline">
              {copy.chemPipeline.map(([step, title, text], i) => {
                const Icon = [Database, Languages, FileCheck2][i];
                return (
                  <div key={step}>
                    <Icon size={20} />
                    <div>
                      <strong>{title}</strong>
                      <p>{text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <Score />
          )
        ) : (
          <ProjectImage chem={chem} />
        )}
      </motion.div>
    </div>
  );
}
export function Exhibit({ index }: { index: number }) {
  const panel = useProjectLight();
  return (
    <div ref={panel} className={"exhibit " + labProjects[index].slug}>
      <span aria-hidden="true" className="foilStrip" />
      <span aria-hidden="true" className="rimLight" />
      {index === 1 ? <Replay /> : <Viewer chem={index === 2} />}
    </div>
  );
}
function ProjectNav() {
  const [current, select] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current!;
    const features = Array.from(
      nav.closest("#lab")!.querySelectorAll("article"),
    );
    let frame = 0;
    function sync() {
      frame = 0;
      const line = Math.min(innerHeight * 0.42, 330);
      let next = 0;
      features.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) next = i;
      });
      select(next);
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav ref={ref} className="projectNav" aria-label={copy.labJump}>
      {labProjects.map((p, i) => (
        <a
          key={p.slug}
          href={"#" + p.slug}
          aria-current={current === i ? "location" : undefined}
        >
          <Mark name={p.slug} />
          {p.name}
          {current === i && (
            <motion.span
              className="projectIndex"
              layoutId="lab-index"
              transition={{ type: "tween", duration: 0.25 }}
            />
          )}
        </a>
      ))}
    </nav>
  );
}
export function Work() {
  return (
    <section id="lab" className="block">
      <Animation />
      <div className="labTitle" id="work">
        <div>
          <div className="label chapterLabel">{copy.labCaption}</div>
          <h2>
            {copy.lab}
            <em>.</em>
          </h2>
        </div>
        <div className="orbitStop" aria-hidden="true">
          <Orbit />
        </div>
        <ProjectNav />
      </div>
      {labProjects.map((p, i) => (
        <article className="feature" data-project key={p.slug} id={p.slug}>
          <div className="featureCopy">
            <div className="label featureInfo">
              <Mark name={p.slug} size={18} />0{i + 1} / {copy.features[i][0]}
            </div>
            <div className="projectHeading">
              <h3 className="display">
                <Link href={"/work/" + p.slug + "/"}>{p.name}</Link>
              </h3>
              <ProjectObject index={i} />
            </div>
            <p>{copy.features[i][1]}</p>
            <div className="fact">
              {i === 2 ? (
                <Languages size={18} />
              ) : i === 1 ? (
                <Activity size={18} />
              ) : (
                <ShieldCheck size={18} />
              )}
              {copy.features[i][2]}
            </div>
            <ToolLinks names={featuredTech[i]} />
            <Destinations p={p} />
          </div>
          <Exhibit index={i} />
        </article>
      ))}
    </section>
  );
}
