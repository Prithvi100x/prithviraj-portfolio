import { useId } from "react";
import { motion, type MotionValue } from "motion/react";

// Points are in the portrait's 1536 × 1024 coordinate system. Each row
// follows a facial contour. Separate pairs trace the eyes and lips.
type Point = readonly [number, number];
const contours: Point[][] = [
  [
    [605, 314],
    [659, 284],
    [708, 272],
    [767, 287],
    [816, 263],
    [884, 287],
    [938, 321],
  ],
  [
    [589, 369],
    [633, 338],
    [681, 326],
    [729, 333],
    [770, 349],
    [812, 329],
    [860, 325],
    [911, 339],
    [949, 360],
  ],
  [
    [585, 405],
    [618, 382],
    [665, 368],
    [711, 375],
    [746, 388],
    [772, 378],
    [797, 387],
    [834, 369],
    [878, 365],
    [924, 381],
    [951, 401],
  ],
  [
    [584, 440],
    [618, 409],
    [642, 395],
    [668, 387],
    [698, 391],
    [724, 405],
    [749, 413],
    [773, 403],
    [799, 412],
    [820, 400],
    [849, 389],
    [877, 384],
    [903, 392],
    [924, 403],
    [951, 435],
  ],
  [
    [596, 476],
    [630, 453],
    [661, 413],
    [695, 414],
    [737, 438],
    [773, 440],
    [807, 438],
    [847, 410],
    [875, 410],
    [909, 451],
    [944, 478],
  ],
  [
    [602, 521],
    [654, 494],
    [708, 469],
    [741, 479],
    [772, 471],
    [802, 480],
    [834, 465],
    [891, 492],
    [933, 526],
  ],
  [
    [620, 559],
    [678, 536],
    [714, 511],
    [739, 504],
    [770, 507],
    [802, 503],
    [824, 508],
    [866, 536],
    [916, 567],
  ],
  [
    [638, 595],
    [680, 575],
    [710, 549],
    [744, 528],
    [772, 523],
    [799, 530],
    [836, 547],
    [862, 576],
    [899, 599],
  ],
  [
    [663, 624],
    [695, 598],
    [713, 574],
    [741, 560],
    [759, 553],
    [772, 558],
    [785, 553],
    [808, 560],
    [832, 573],
    [852, 600],
    [873, 625],
  ],
  [
    [688, 649],
    [720, 616],
    [747, 589],
    [772, 592],
    [799, 587],
    [827, 614],
    [850, 647],
  ],
  [
    [714, 667],
    [744, 635],
    [771, 620],
    [802, 636],
    [825, 667],
  ],
  [
    [745, 682],
    [771, 687],
    [798, 681],
  ],
];
const edges: string[] = [];
const connect = ([x, y]: Point, [a, b]: Point) =>
  edges.push("M" + x + " " + y + "L" + a + " " + b);
for (const [i, row] of contours.entries()) {
  row.slice(1).forEach((p, j) => connect(row[j], p));
  const next = contours[i + 1];
  if (!next) continue;
  let a = 0,
    b = 0;
  connect(row[a], next[b]);
  // Walk the two contours in x order so diagonals never cross.
  while (a < row.length - 1 || b < next.length - 1) {
    if (
      b === next.length - 1 ||
      (a < row.length - 1 &&
        row[a + 1][0] - next[b][0] < next[b + 1][0] - row[a][0])
    )
      a++;
    else b++;
    connect(row[a], next[b]);
  }
}
const paths = edges.join("");
const nodes = contours
  .flat()
  .map(([x, y]) => "M" + x + " " + y + "h.01")
  .join("");
export function FaceMesh({
  x,
  y,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 1536 1024" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <motion.radialGradient
          id={key}
          gradientUnits="userSpaceOnUse"
          cx={x}
          cy={y}
          r="220"
        >
          <stop stopColor="#fff9d8" />
          <stop offset=".48" stopColor="#ffcb85" />
          <stop offset="1" stopColor="#ff8653" stopOpacity=".56" />
        </motion.radialGradient>
      </defs>
      <path
        d={paths}
        fill="none"
        stroke={"url(#" + key + ")"}
        strokeWidth="1.65"
      />
      <path
        d={nodes}
        stroke="#fff1ca"
        strokeLinecap="round"
        strokeWidth="4.7"
      />
      <g fill="none" stroke="#ffd09b" strokeWidth="1.4">
        <circle cx="672" cy="400" r="24" />
        <circle cx="871" cy="396" r="24" />
      </g>
    </svg>
  );
}
