"use client";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
export function Magnetic({
  children,
  href,
  download = false,
}: {
  children: React.ReactNode;
  href: string;
  download?: boolean;
}) {
  const dx = useMotionValue(0),
    dy = useMotionValue(0),
    x = useSpring(dx, { stiffness: 270, damping: 22 }),
    y = useSpring(dy, { stiffness: 270, damping: 22 }),
    reduce = useReducedMotion();
  return (
    <motion.a
      className={"btn " + (download ? "secondary" : "")}
      download={download ? "Prithviraj-Resume.pdf" : undefined}
      href={href}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        dx.set((e.clientX - b.x - b.width / 2) * 0.09);
        dy.set((e.clientY - b.y - b.height / 2) * 0.14);
      }}
      onPointerLeave={() => {
        dx.set(0);
        dy.set(0);
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
