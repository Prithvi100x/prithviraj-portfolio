"use client";
import { useEffect, useRef } from "react";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { ui } from "@/content/site";
export function Overlay({
  close,
  title,
  children,
  kind,
}: {
  close: () => void;
  title: string;
  children: React.ReactNode;
  kind: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const present = useIsPresent();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (present) return;
    const dialog = ref.current;
    // Ensure a delayed exit animation cannot keep the focus trap active.
    if (reduce) {
      dialog?.close();
      return;
    }
    const timer = window.setTimeout(() => dialog?.close(), 190);
    return () => window.clearTimeout(timer);
  }, [present, reduce]);
  useEffect(() => {
    const previous = document.activeElement;
    const d = ref.current!;
    d.showModal();
    window.dispatchEvent(new Event("overlaychange"));
    d.querySelector<HTMLInputElement>("[cmdk-input]")?.focus({
      preventScroll: true,
    });
    return () => {
      d.close();
      window.dispatchEvent(new Event("overlaychange"));
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-label={title}
      className={kind}
      data-lenis-prevent
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", duration: 0.18, ease: "easeOut" }}
        exit={{
          opacity: 0,
          y: 6,
          transition: {
            type: "tween",
            duration: reduce ? 0 : 0.11,
            ease: "easeIn",
          },
        }}
        onAnimationComplete={() => {
          // Release the modal focus trap even if a shared layout is still moving.
          if (!present) ref.current?.close();
        }}
      >
        <button className="icon close" onClick={close} aria-label={ui.close}>
          <X />
        </button>
        {children}
      </motion.div>
    </dialog>
  );
}
