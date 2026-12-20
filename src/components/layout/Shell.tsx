"use client";
import dynamic from "next/dynamic";
import { useCallback, useRef } from "react";
import { tools } from "@/content/site";
import { BuildDrawer } from "../ui/BuildDrawer";
import { Recruiter } from "../ui/Recruiter";
import { useHotkeys } from "@/hooks/useHotkeys";
import Link from "next/link";
import {
  Menu,
  Command,
  Timer,
  ArrowUp,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { nav, ui, site } from "@/content/site";
import { Dial, glyphs } from "./Dial";
import { Grid } from "./Grid";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Overlay } from "../ui/Overlay";
const Palette = dynamic(() => import("../ui/Palette"), { ssr: false });
export type Panel = "menu" | "build" | "commands" | "recruiter" | null;
export function Shell({ children }: { children: React.ReactNode }) {
  const [panel, show] = useState<Panel>(null);
  const [section, setSection] = useState("");
  const [inspect, grid] = useState(false);
  const close = () => show(null);
  const [toast, notify] = useState("");
  const hud = useRef<HTMLOutputElement>(null);
  const timer = useRef<number>(0);
  const debug = useCallback(() => {
    document.documentElement.dataset.debug = "on";
    window.dispatchEvent(new Event("debug"));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      delete document.documentElement.dataset.debug;
      window.dispatchEvent(new Event("debug"));
    }, 8000);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => notify(""), 3200);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useHotkeys(show, grid, debug);
  const links = Object.entries(nav).map(([id, title], i) => {
    const Glyph = glyphs[i];
    return (
      <motion.span
        key={id}
        initial={panel === "menu" ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.05 }}
      >
        <Link
          onClick={close}
          href={"/#" + id}
          aria-current={section === id ? "location" : undefined}
        >
          <Glyph size={19} aria-hidden="true" />
          {title}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </motion.span>
    );
  });
  return (
    <>
      <a className="skip" href="#main">
        {ui.skip}
      </a>
      <Grid inspect={inspect} />
      <header className="row wrap">
        <Link
          className="availability"
          href="/#home"
          aria-label={ui.home + " · " + site.available}
        >
          <span aria-hidden="true" />
          {site.available}
        </Link>
        <Dial onSection={setSection} />
        <div className="row tools">
          <motion.button
            layoutId="quick"
            transition={{ layout: { type: "tween", duration: 0.18 } }}
            className="quick row"
            onClick={() => show("recruiter")}
          >
            <Timer size={17} />
            {ui.quick}
          </motion.button>
          <button
            className="command row"
            aria-label={ui.command}
            onClick={() => show("commands")}
          >
            <Command size={15} />
            <kbd>K</kbd>
          </button>
          <ThemeToggle />
          <button
            className="icon hamburger"
            aria-label={ui.menu}
            aria-haspopup="dialog"
            aria-expanded={panel === "menu"}
            onClick={() => show("menu")}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="row wrap">
        <span className="mono">
          <span className="buildSignal">{site.passing}</span> · {ui.stamp}
          {process.env.NEXT_PUBLIC_SHA &&
            " · " + process.env.NEXT_PUBLIC_SHA} ·{" "}
          {process.env.NEXT_PUBLIC_DATE}
        </span>
        <button onClick={() => show("build")}>{ui.build}</button>
        <Link href="/#home" className="toTop">
          <ArrowUp size={17} />
          {ui.top}
        </Link>
      </footer>
      <output id="meter" className="mono" ref={hud}>
        {tools.fallback}
      </output>
      {toast && (
        <output className="toast" role="status">
          {toast}
        </output>
      )}
      <AnimatePresence mode="wait">
        {panel === "commands" && (
          <Overlay
            key="commands"
            close={close}
            kind="palette"
            title={ui.command}
          >
            <Palette
              show={show}
              notify={notify}
              grid={() => grid((v) => !v)}
              debug={debug}
            />
          </Overlay>
        )}
        {panel === "recruiter" && (
          <Overlay
            key="recruiter"
            kind="recruiter"
            close={close}
            title={ui.quick}
          >
            <Recruiter close={close} />
          </Overlay>
        )}
        {panel === "build" && (
          <Overlay key="build" kind="drawer" close={close} title={ui.build}>
            <BuildDrawer />
          </Overlay>
        )}
        {panel === "menu" && (
          <Overlay key="menu" kind="menu" title={ui.menu} close={close}>
            <h2 className="label">{ui.menu}</h2>
            <nav aria-label={ui.menu}>
              {links}
              <button onClick={() => show("commands")}>
                <Search size={19} /> {ui.command}
              </button>
            </nav>
          </Overlay>
        )}
      </AnimatePresence>
    </>
  );
}
