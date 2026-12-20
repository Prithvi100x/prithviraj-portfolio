import { Starlight } from "../ui/Starlight";

// Every ridge is generated once, with finer detail toward the shore.
function ridge(layer: number) {
  const points: string[] = [];
  for (let x = -12; x <= 1452; x += 3) {
    const angle = x / 110 + layer * 2.13;
    const side = Math.abs(x - 720) / 720;
    const h = (34 + side * 119) * (1 - layer * 0.085) + 15 * Math.sin(angle);
    const detail =
      18 * Math.sin(x / 53 + layer * 3) +
      9 * Math.sin(x / 21 + layer * 2.4) +
      5 * Math.cos(x / 8) +
      3 * Math.sin(x * 4.39 + layer);
    const y = 286 + layer * 15 - (h + detail) * (side * 0.75 + 0.27);
    points.push(x + " " + Math.round(y));
  }
  return "M-12 337 L" + points.join(" ") + " L1452 337 Z";
}
const mountains = [0, 1, 2].map(ridge);
const ripples = Array.from({ length: 145 }, (_, i) => {
  const y = (i * 1.713) % 108;
  const center =
    720 + (Math.sin(i * 6.022) + Math.cos(i * 17.7)) * (42 - y * 0.21);
  const half = 1 + Math.cos(i * 4.2) ** 2 * (38 - y * 0.23);
  return (
    "M" +
    Math.round(center - half) +
    " " +
    (280 + y).toFixed(1) +
    "h" +
    Math.round(half * 2)
  );
}).join(" ");
const water = Array.from(
  { length: 176 },
  (_, i) =>
    "M" +
    Math.round(720 + Math.sin(i * 11.56) * 700) +
    " " +
    (281 + ((i * 1.139) % 106)).toFixed(1) +
    "h" +
    (12 + ((i * 13) % 85)),
).join(" ");
export function Horizon() {
  return (
    <div className="panorama" aria-hidden="true">
      <svg viewBox="0 0 1440 386" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky-tones" x2="0" y2="1">
            <stop stopColor="var(--bg)" stopOpacity="0" />
            <stop offset=".47" stopColor="var(--twilight)" />
            <stop offset="1" stopColor="var(--afterglow)" />
          </linearGradient>
          <radialGradient id="glow">
            <stop stopColor="var(--halo)" />
            <stop offset="1" stopColor="var(--halo)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sea" x2="0" y2="1">
            <stop stopColor="var(--water)" />
            <stop offset=".9" stopColor="var(--coast)" />
          </linearGradient>
          <linearGradient id="disc" x2="0" y2="1">
            <stop stopColor="var(--disc-top)" />
            <stop offset="1" stopColor="var(--disc-base)" />
          </linearGradient>
          <mask id="eclipse-sky">
            <circle cx="720" cy="212" r="109" fill="white" />
            <circle
              className="lunarShade"
              cx="758"
              cy="182"
              r="98"
              fill="black"
            />
          </mask>
          <pattern
            id="scan-lines"
            width="1"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0H1" stroke="#883721" strokeWidth=".75" />
          </pattern>
          <g id="pine">
            <path d="M0 0L-3 10H-2L-5 17H-3L-7 26H7L3 17H5L2 10H3ZM-1 24h2v6h-2z" />
          </g>
        </defs>
        <path fill="url(#sky-tones)" d="M0 0H1440V282H0Z" />
        <ellipse
          cx="720"
          cy="237"
          rx="443"
          ry="231"
          fill="url(#glow)"
          opacity=".68"
        />
        <g className="twinkles">
          {[0, 500, 1000].map((x) => (
            <g key={x} transform={"translate(" + x + " -22)"}>
              <Starlight count={80} />
            </g>
          ))}
        </g>
        <g className="rising">
          <g fill="none" stroke="var(--ink)" opacity=".4">
            <circle
              cx="720"
              cy="212"
              r="138"
              strokeDasharray="1 4"
              strokeWidth="6"
            />
            <circle cx="720" cy="212" r="153" strokeWidth=".6" />
            <ellipse
              cx="720"
              cy="212"
              rx="327"
              ry="103"
              strokeWidth=".7"
              transform="rotate(-17 720 212)"
            />
            <ellipse
              cx="720"
              cy="212"
              rx="490"
              ry="133"
              strokeWidth=".7"
              transform="rotate(9 720 212)"
            />
          </g>
          <circle cx="720" cy="212" r="109" fill="var(--moon)" opacity=".55" />
          <g mask="url(#eclipse-sky)">
            <circle cx="720" cy="212" r="109" fill="url(#disc)" />
            <circle
              cx="720"
              cy="212"
              r="109"
              fill="url(#scan-lines)"
              opacity=".4"
            />
          </g>
          <g className="skyOrbit">
            <circle cx="720" cy="59" r="5" fill="var(--pass)" />
            <circle
              cx="720"
              cy="59"
              r="11"
              fill="none"
              stroke="var(--pass)"
              strokeOpacity=".75"
            />
          </g>
        </g>
        <g
          className="birds"
          stroke="var(--ridge-3)"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M494 146q10 -1 14 7q3 -9 14 -11M536 120q7 0 10 5q2 -6 10 -8M544 166q8 0 11 6q4 -6 11 -7" />
        </g>
        <g className="peaks">
          {mountains.map((d, i) => (
            <path d={d} key={i} fill={"var(--ridge-" + (i + 1) + ")"} />
          ))}
        </g>
        <path fill="url(#sea)" d="M0 280H1440V386H0Z" />
        <path d={water} fill="none" stroke="var(--halo)" opacity=".3" />
        <path
          className="reflection"
          d={ripples}
          stroke="var(--disc-top)"
          opacity=".75"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          className="reflection"
          d={ripples}
          stroke="var(--disc-base)"
          opacity=".8"
          transform="translate(0 5)"
        />
        <g className="shore" fill="var(--coast)">
          <path d="M0 166L90 198 152 208 179 229 269 238 299 252 380 264 451 282 482 297 544 311 338 315 405 333 485 344 580 353 642 378 725 386H0ZM1440 171L1273 201 1180 257 1062 266 1004 251 957 253 923 267 901 270 865 281 830 301 978 301 951 309 1106 325 1021 354 803 386H1440Z" />
          {Array.from({ length: 66 }, (_, i) => {
            const d = (i % 33) * 11,
              x = i < 33 ? d : 1440 - d;
            const y = i < 33 ? 188 + d * 0.27 : 191 + d * 0.29;
            const scale = 0.6 + Math.sin(i * 7.6) ** 2 * (1.65 - d / 265);
            return (
              <use
                key={i}
                href="#pine"
                transform={
                  "translate(" +
                  x +
                  " " +
                  (y - 23 * scale).toFixed(1) +
                  ") scale(" +
                  scale.toFixed(2) +
                  ")"
                }
              />
            );
          })}
          <g transform="translate(952 256)">
            <path d="M-10 0L-6 -45H6L10 0ZM-8 -48H8V-44H-8ZM-7 -58L0 -64 7 -58ZM-19 -11H-7V0H-19ZM-22 -11L-13 -18 -5 -11Z" />
            <path
              d="M-5 -57H5V-48H-5Z"
              fill="#ffce83"
              stroke="var(--coast)"
              strokeWidth="2"
            />
            <circle
              cx="0"
              cy="-53"
              r="14"
              fill="url(#glow)"
              className="beacon"
            />
            <path
              d="M-3 -54L-175 -85V-47L-3 -51Z"
              fill="#ffe4a0"
              opacity=".18"
              className="beacon"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
