import { useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Panel } from "@/components/layout/Shell";
import { site, tools } from "@/content/site";
const sequence = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];
let greeted = false;
export function useHotkeys(
  show: Dispatch<SetStateAction<Panel>>,
  grid: Dispatch<SetStateAction<boolean>>,
  debug: () => void,
) {
  useEffect(() => {
    if (!greeted) {
      console.log(
        "%c" + tools.hello + " " + site.links.GitHub,
        "color:#a13a1b;font-weight:bold",
      );
      greeted = true;
    }
    let i = 0;
    function hot(e: KeyboardEvent) {
      if (
        e.repeat ||
        document.querySelector("dialog.imageZoom[open]") ||
        e.defaultPrevented ||
        e.altKey ||
        e.shiftKey ||
        e.isComposing ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest("input,textarea,select,[role=textbox]")))
      )
        return;
      const k = e.key.toLowerCase();
      if (e.ctrlKey || e.metaKey) {
        if (k === "k") {
          e.preventDefault();
          show("commands");
        }
        return;
      }
      i = k === sequence[i] ? i + 1 : k === sequence[0] ? 1 : 0;
      if (i === sequence.length) {
        i = 0;
        debug();
        return;
      }
      if (i > 0) return;
      if (k === "g") grid((v) => !v);
      if (k === "b" || k === "r") {
        const next = k === "b" ? "build" : "recruiter";
        show((p) => (p === next ? null : next));
      }
    }
    window.addEventListener("keydown", hot);
    return () => window.removeEventListener("keydown", hot);
  }, [show, grid, debug]);
}
