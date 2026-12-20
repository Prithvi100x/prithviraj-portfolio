"use client";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Terminal,
  Layers3,
  Bot,
  Box,
  ClipboardCheck,
  Activity,
  TestTube2,
  Wrench,
  ShieldCheck,
  GitBranch,
  ChartNoAxesColumn,
  Database,
  Network,
  Sparkles,
  FileCheck2,
  ScanText,
  Scan,
  Focus,
  Braces,
  ListChecks,
  Files,
  Binary,
  GitCompare,
  Search,
  FileText,
} from "lucide-react";
import { Exhibit, Destinations } from "./Work";
import { ToolLinks } from "../ui/ToolLink";
import { Mark } from "../ui/Mark";
import { projects, labProjects, copy, type Project } from "@/content/site";

const icons: Record<string, (typeof Terminal)[]> = {
  pablo: [Terminal, Layers3, Bot, Box, ClipboardCheck],
  "agents-doc": [Activity, TestTube2, Wrench, ShieldCheck, GitBranch],
  chemaxis: [ChartNoAxesColumn, Database, Network, Sparkles, FileCheck2],
  "pan-card-extractor": [Scan, Focus, Search, ScanText, Braces],
  "gap-coach": [Files, Binary, GitCompare, ListChecks, FileText],
};

function Process({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.18 });
  return (
    <section
      ref={ref}
      className="process"
      data-visible={seen}
      aria-labelledby="process-title"
    >
      <h2 id="process-title" className="label">
        {copy.architecture}
      </h2>
      <ol role="list">
        {p.flow.map((step, i) => {
          const Icon = icons[p.slug]?.[i] ?? Layers3;
          return (
            <li key={step}>
              <span aria-hidden="true" className="node">
                <Icon size={21} strokeWidth={1.6} />
              </span>
              <span aria-hidden="true" className="stepNum mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function Study({ index }: { index: number }) {
  const p = projects[index];
  const featured = index < labProjects.length;
  const next = featured
    ? labProjects[(index + 1) % labProjects.length]
    : projects[(index + 1) % projects.length];
  return (
    <motion.article
      className="study wrap"
      data-study={p.slug}
      initial={{ opacity: 0.82 }}
      animate={{ opacity: 1 }}
      key={p.slug}
    >
      <div className="caseRail">
        <Link
          href={featured ? "/#" + p.slug : "/#stack"}
          className="label accent"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          {featured ? copy.back : copy.backStack}
        </Link>
        <span className="label">
          <Mark name={p.slug} size={20} />
          {p.year}
        </span>
      </div>
      <motion.h1 layoutId={p.slug}>{p.name}</motion.h1>
      <p>{p.summary}</p>
      {p.links.length > 0 && <Destinations p={p} study />}
      <div className="block two">
        <div>
          {featured ? (
            <Exhibit key={p.slug} index={index} />
          ) : (
            <Process p={p} />
          )}
        </div>
        <div>
          {[
            [copy.problem, p.problem],
            [copy.approach, p.approach],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="label accent">{title}</h2>
              <p>{text}</p>
            </div>
          ))}
          <h2 className="label accent">{copy.result}</h2>
          <p className="outcome">
            {p.result[0]}
            <mark>{p.result[1]}</mark>
            {p.result[2]}
          </p>
          <h2 className="label">{copy.tools}</h2>
          <ToolLinks names={p.stack} />
        </div>
      </div>
      {featured && <Process p={p} />}
      <Link className="block next" href={"/work/" + next.slug + "/"}>
        <span className="label">
          <Mark name={next.slug} size={19} /> {copy.next}
        </span>
        <span className="display">{next.name}</span>
        <span aria-hidden="true" className="nextArrow">
          <ArrowRight strokeWidth={1.3} />
        </span>
      </Link>
    </motion.article>
  );
}
