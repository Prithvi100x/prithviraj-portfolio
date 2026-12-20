// Repeatable points keep server and client output identical.
export function Starlight({ count = 76 }: { count?: number }) {
  return (
    <g className="starlight" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const x = (i * 271.176 + Math.sin(i * 24) * 120 + 500) % 500;
        const y = (i * 93.689 + Math.sin(i * 17) * 45 + 500) % 500;
        const a = ((i * 19) % 11) / 16 + 0.29;
        return i % 13 === 0 ? (
          <path
            key={i}
            d="M0 -6Q.4 -.6 4.3 0Q.4 .6 0 6Q-.4 .6 -4.3 0Q-.4 -.6 0 -6"
            transform={"translate(" + x.toFixed(2) + " " + y.toFixed(2) + ")"}
            style={{ animationDelay: -i * 0.27 + "s" }}
          />
        ) : (
          <circle
            key={i}
            cx={x.toFixed(2)}
            cy={y.toFixed(2)}
            r={i % 3 === 0 ? 1.05 : 0.58}
            opacity={a}
          />
        );
      })}
    </g>
  );
}
export function StarChart() {
  return (
    <svg className="starChart" viewBox="0 0 500 500" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth=".55"
        opacity=".65"
        d="M98 116 136 151 111 186 62 177 17 201 M393 112 405 55 449 70 480 47 M455 323 404 357 388 394 339 413"
      />
      {[
        [98, 116],
        [136, 151],
        [111, 186],
        [62, 177],
        [17, 201],
        [393, 112],
        [405, 55],
        [449, 70],
        [480, 47],
        [455, 323],
        [404, 357],
        [388, 394],
        [339, 413],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={x % 2 ? 2.25 : 1.6}
          fill="currentColor"
        />
      ))}
      <Starlight count={106} />
    </svg>
  );
}
