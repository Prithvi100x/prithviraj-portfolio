import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Highlight a word without wrapping text nodes or changing line breaks.
export function useWordHover() {
  const path = usePathname();
  useEffect(() => {
    if (
      !("highlights" in CSS) ||
      typeof Highlight === "undefined" ||
      !document.caretPositionFromPoint
    )
      return;
    const key = "reading",
      word = new Highlight();
    const fine = matchMedia("(any-hover:hover) and (any-pointer:fine)");
    let frame = 0,
      last: Range | undefined;
    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = undefined;
      word.clear();
    }
    function draw({ clientX: x, clientY: y, target }: PointerEvent) {
      frame = 0;
      if (
        !(target instanceof Element) ||
        target.closest("a,button,input,[cmdk-item],[data-name],svg") ||
        !target.closest(
          "p,li,span,strong,time,h1,h2,h3,code,output,.mono,.label",
        )
      )
        return clear();
      const caret = document.caretPositionFromPoint(x, y);
      if (
        !caret ||
        !(caret.offsetNode instanceof Text) ||
        !target.contains(caret.offsetNode)
      )
        return clear();
      const text = caret.offsetNode.data;
      let a = caret.offset,
        b = a;
      while (a > 0 && !/\s/.test(text[a - 1])) a--;
      while (b < text.length && !/\s/.test(text[b])) b++;
      if (a === b) return clear();
      if (
        last?.startContainer === caret.offsetNode &&
        last.startOffset === a &&
        last.endOffset === b
      )
        return;
      const selection = new Range();
      selection.setStart(caret.offsetNode, a);
      selection.setEnd(caret.offsetNode, b);
      const rect = selection.getBoundingClientRect();
      if (
        x < rect.left - 2 ||
        x > rect.right + 2 ||
        y < rect.top ||
        y > rect.bottom
      )
        return clear();
      word.clear();
      word.add(selection);
      last = selection;
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "touch" || !fine.matches || e.buttons)
        return clear();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(e));
    }
    CSS.highlights.set(key, word);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("blur", clear);
    return () => {
      clear();
      CSS.highlights.delete(key);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      window.removeEventListener("scroll", clear);
      window.removeEventListener("blur", clear);
    };
  }, [path]);
}
