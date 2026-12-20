// Small optical models for the chapter titles. Their individual parts
// are animated by the same scroll timeline as each exhibit.
function Terminal() {
  return (
    <>
      <g className="lower">
        <path
          d="M9 65 60 42 111 65V74L60 100 9 74Z"
          fill="url(#copper)"
          stroke="#f49856"
        />
        <path d="M9 65 60 40 111 65 60 90Z" fill="#482136" stroke="#ffcb87" />
        <path
          d="M67 91 105 72"
          stroke="#fff3d9"
          strokeDasharray="2 4"
          strokeWidth="2"
        />
        <path d="M17 72 49 88" stroke="#80352a" strokeWidth="2" />
      </g>
      <g>
        <path
          d="M9 53 60 28 111 53 60 78Z"
          fill="#f5834a"
          fillOpacity=".65"
          stroke="#ffdfa0"
          strokeWidth="1.5"
        />
        <path
          d="M9 56 60 81 111 56"
          stroke="#ffa669"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
      <g className="upper">
        <path
          d="M9 39 60 13 111 39V46L60 72 9 46Z"
          fill="url(#copper)"
          stroke="#fe9861"
        />
        <path
          d="M9 39 60 13 111 39 60 65Z"
          fill="url(#amberGlass)"
          stroke="#ffe4ad"
        />
        <path
          d="M14 39 60 16 106 39 60 62Z"
          fill="none"
          stroke="#ffe4ad"
          opacity=".65"
        />
        <path
          d="M46 29 61 39 39 42 M53 50 73 46"
          stroke="#341d28"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
          fill="none"
        />
      </g>
    </>
  );
}

function Heart() {
  return (
    <>
      <g className="lower">
        <path
          d="M60 102 19 65 10 47 15 32 30 17 46 17 60 27 74 17 90 17 105 32 110 47 101 65Z"
          fill="#722039"
          stroke="#ff8279"
        />
        <path
          d="M10 47 35 53 60 102 85 53 110 47"
          fill="#b83756"
          stroke="#f2665e"
        />
      </g>
      <g className="upper">
        <path
          d="M60 95 16 56 10 39 17 25 30 16 46 16 60 27 74 16 90 16 104 25 110 39 104 56Z"
          fill="url(#ruby)"
          stroke="#ffb5a6"
          strokeWidth="1.2"
        />
        <path
          d="M10 39 30 16 46 16 36 43Z M60 27 90 16 81 42Z"
          fill="#ffe0aa"
          fillOpacity=".46"
        />
        <path d="M36 43 60 95 81 42 60 27Z" fill="#d92352" fillOpacity=".46" />
        <path
          d="M10 39 36 43 60 27 81 42 110 39 M30 16 36 43 60 95 81 42 90 16"
          stroke="#ffd1ac"
          strokeOpacity=".6"
          strokeWidth=".9"
          fill="none"
        />
        <path
          d="M16 56 36 43 60 95Z M104 56 81 42 60 95Z"
          fill="#6f1d43"
          fillOpacity=".56"
        />
      </g>
      <path
        d="M5 54H36L45 42 56 71 67 33 77 54H115"
        stroke="#fff6cc"
        fill="none"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="vital"
      />
    </>
  );
}
function Molecule() {
  return (
    <>
      <g className="lower" fill="url(#teal)">
        <path
          d="M24 29 59 54 28 85 M59 54 93 83 106 52 M59 54 83 21"
          stroke="#246460"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M24 27 59 52 28 83 M59 52 93 81 106 50 M59 52 83 19"
          stroke="#afead5"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="83" cy="21" r="14" />
        <circle cx="92" cy="83" r="13" />
        <circle cx="106" cy="52" r="8" />
        <circle cx="24" cy="29" r="11" fill="url(#gold)" />
        <circle cx="28" cy="85" r="15" />
      </g>
      <g className="upper">
        <circle cx="59" cy="54" r="25" fill="url(#teal)" />
        <path d="M58 57 74 74" stroke="#246460" strokeWidth="6" />
        <path d="M58 55 74 72" stroke="#afead5" strokeWidth="2" />
        <circle cx="74" cy="74" r="9" fill="url(#gold)" />
      </g>
    </>
  );
}
export function ProjectObject({ index }: { index: number }) {
  return (
    <span className="model" aria-hidden="true">
      <svg viewBox="0 0 120 112" fill="none">
        {index === 0 ? (
          <>
            <defs>
              <linearGradient id="copper">
                <stop stopColor="#883d36" />
                <stop offset=".15" stopColor="#ffc07c" />
                <stop offset=".49" stopColor="#cd582a" />
                <stop offset=".5" stopColor="#713233" />
                <stop offset=".93" stopColor="#c45125" />
                <stop offset="1" stopColor="#faae6d" />
              </linearGradient>
              <linearGradient id="amberGlass" x2=".7" y2="1">
                <stop stopColor="#ffedb0" />
                <stop offset=".46" stopColor="#ffb559" />
                <stop offset="1" stopColor="#ed6530" />
              </linearGradient>
            </defs>
            <Terminal />
          </>
        ) : index === 1 ? (
          <>
            <defs>
              <linearGradient id="ruby" x2=".25" y2="1">
                <stop stopColor="#ffb49e" />
                <stop offset=".48" stopColor="#ff5355" />
                <stop offset="1" stopColor="#bc2240" />
              </linearGradient>
            </defs>
            <Heart />
          </>
        ) : (
          <>
            <defs>
              <radialGradient id="teal" cx=".28" cy=".21" r=".88">
                <stop stopColor="#fffff0" />
                <stop offset=".25" stopColor="#89ebd4" />
                <stop offset=".52" stopColor="#1eaa9e" />
                <stop offset=".9" stopColor="#164353" />
                <stop offset="1" stopColor="#79daa4" />
              </radialGradient>
              <radialGradient id="gold" cx=".27" cy=".24" r=".87">
                <stop stopColor="#fff5d0" />
                <stop offset=".4" stopColor="#ffb87e" />
                <stop offset=".91" stopColor="#a35323" />
                <stop offset="1" stopColor="#f0b782" />
              </radialGradient>
            </defs>
            <Molecule />
          </>
        )}
      </svg>
    </span>
  );
}
