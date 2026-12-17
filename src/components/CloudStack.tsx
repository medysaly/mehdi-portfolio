import styles from "./Hero.module.css";

// Each deck shares the same projection. The origin is the centre of its top face.
const deck = "M-167 -11 -22 -87 Q0 -98 22 -87 L167 -11 Q188 0 167 11 L22 87 Q0 98 -22 87 L-167 11 Q-188 0 -167 -11Z";
const edge = "M-177.5 0 V25 Q-177.5 30.5 -167 36 L-22 112 Q0 123 22 112 L167 36 Q177.5 30.5 177.5 25 V0Z";
const rim = "M-177.5 0 Q-177.5 5.5 -167 11 L-22 87 Q0 98 22 87 L167 11 Q177.5 5.5 177.5 0";

function Deck({ y, layer }: { y: number; layer: "ai" | "app" | "infra" }) {
  const blue = layer === "ai";
  return (
    <g transform={`translate(330 ${y})`} data-layer={layer}>
      <path d={deck} transform="translate(0 42)" fill="#1855be" opacity=".24" filter="url(#stack-soft)" pointerEvents="none" />
      <path d={edge} fill={blue ? "url(#stack-blue-edge)" : "url(#stack-edge)"} stroke={blue ? "#2970e5" : "#95b9ec"} />
      <path d={rim} transform="translate(0 23)" fill="none" stroke="white" strokeOpacity=".65" strokeWidth="1.5" />
      <path d={deck} fill={blue ? "url(#stack-blue)" : "url(#stack-ice)"} stroke="white" strokeWidth="2" />
      <path d={deck} transform="scale(.94)" fill="none" stroke={blue ? "#b1faff" : "#75adf9"} strokeOpacity=".55" />
      {layer === "infra" && (
        <path d={deck} transform="scale(.9)" fill="url(#stack-grid)" />
      )}
      {layer === "app" && (
        <g stroke="#81b5ff" strokeWidth="1.25" fill="none" opacity=".75">
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              <path d="M45 35h20l35-18h23l15-8M27 42h14l12 6h18l38-20h12M92 5h16l17-9" />
              <circle cx="138" cy="9" r="3" fill="white" />
              <circle cx="121" cy="28" r="2" fill="#4696ff" />
              <circle cx="125" cy="-4" r="2" />
            </g>
          ))}
        </g>
      )}
      <path d={rim} transform="translate(0 2)" fill="none" stroke="#fff" strokeOpacity=".48" />
      <path className={styles.outline} d={deck} fill="none" stroke={blue ? "#91f8ff" : "#2278ff"} strokeWidth="3" />
      <g transform="translate(-151 32) skewY(27.65)">
        {[0, 11, 22].map((x) => (
          <circle key={x} cx={x} r="2.7" fill={blue ? "#b0ffff" : "#2978f4"} stroke={blue ? "#0a58ec" : "#fff"} strokeWidth=".7" />
        ))}
      </g>
      <g transform="translate(92 57) skewY(-27.65)">
        {Array.from({ length: 13 }, (_, i) => (
          <rect key={i} x={i * 4.5} y="-4.5" width="2" height="9" rx="1" fill={blue ? "#072eac" : "#537fc4"} opacity=".65" />
        ))}
      </g>
    </g>
  );
}

const cloud = "M-76 0 C-125 0 -131 -67 -86 -79 C-80 -123 -26 -142 7 -109 C46 -124 79 -99 79 -65 C127 -57 118 0 81 0Z";

function Cloud() {
  return (
    <g transform="translate(330 202)" data-layer="ai">
      <ellipse cx="0" cy="11" rx="104" ry="24" fill="#002baf" opacity=".62" filter="url(#stack-soft)" />
      <g className={styles.float}>
        <path d={cloud} transform="translate(10 -8)" fill="url(#stack-depth)" stroke="#fff" />
        <path d={cloud} transform="translate(5 -4)" fill="url(#stack-depth)" />
        <path d={cloud} fill="url(#stack-cloud)" stroke="#fff" strokeWidth="2" />
        <path d="M-78 -4H78" stroke="#fff" strokeWidth="2" opacity=".48" />
        <g fill="url(#stack-spark)">
          <path d="M-5 -86Q-1 -55 27 -51Q-1 -47 -5 -16Q-9 -47 -37 -51Q-9 -55 -5 -86Z" />
          <path d="M26 -91Q28 -77 40 -75Q28 -73 26 -59Q24 -73 12 -75Q24 -77 26 -91Z" />
        </g>
      </g>
    </g>
  );
}

const traces = [
  "M234 440 144 487H68L-42 545",
  "M209 427 134 466H53L-60 407",
  "M182 414 117 448H67L-26 399",
  "M407 449 511 504H588L717 436",
  "M428 436 522 485H581L710 417",
  "M487 404 540 432H597L719 368",
  "M175 380 84 332H-28",
  "M172 365 89 322H40L-24 288",
  "M471 351 555 307H606L722 246",
  "M453 340 542 293H598L701 239",
];

function CircuitBoard() {
  return (
    <g fill="none" stroke="#639df3" strokeWidth="1.25" mask="url(#trace-fade)">
      {traces.map((d, i) => (
        <g key={d} className={styles.trace}>
          <path d={d} stroke="transparent" strokeWidth="14" />
          <path d={d} className={styles.wire} opacity=".48" />
          {i % 2 === 0 && (
            <path d={d} pathLength="100" stroke="#2278ff" strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray="4 96" className={styles.signal} style={{ animationDelay: `-${i * 1.3}s` }} />
          )}
        </g>
      ))}
      {[[68,487],[134,466],[67,448],[511,504],[581,485],[540,432],[84,332],[555,307],[598,293]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <ellipse rx="6" ry="3.5" fill="#f3faff" />
          <ellipse rx="2.5" ry="1.5" fill="#4587ed" stroke="none" />
        </g>
      ))}
    </g>
  );
}

function Materials() {
  return (
    <defs>
      <pattern id="stack-grid" width="52" height="27.25" patternUnits="userSpaceOnUse">
        <path d="M0 0 52 27.25M52 0 0 27.25" fill="none" stroke="#86b2f1" strokeOpacity=".4" />
      </pattern>
      <linearGradient id="trace-opacity">
        <stop stopColor="white" stopOpacity="0" /><stop offset=".22" stopColor="white" />
        <stop offset=".8" stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <mask id="trace-fade" maskUnits="userSpaceOnUse" x="-55" y="0" width="800" height="580">
        <rect x="-55" width="800" height="580" fill="url(#trace-opacity)" />
      </mask>
      <linearGradient id="stack-edge">
        <stop stopColor="#90bdf8" /><stop offset=".05" stopColor="#d3e6ff" />
        <stop offset=".39" stopColor="#eaf6ff" /><stop offset=".49" stopColor="#fff" />
        <stop offset=".55" stopColor="#84b3f8" /><stop offset=".92" stopColor="#b4d6ff" />
        <stop offset="1" stopColor="#75a9ee" />
      </linearGradient>
      <linearGradient id="stack-blue-edge">
        <stop stopColor="#0953d9" /><stop offset=".07" stopColor="#127fff" />
        <stop offset=".45" stopColor="#145eff" /><stop offset=".5" stopColor="#429bff" />
        <stop offset=".56" stopColor="#084ae9" /><stop offset=".92" stopColor="#0238cc" />
        <stop offset="1" stopColor="#2d73fc" />
      </linearGradient>
      <linearGradient id="stack-ice" x2=".4" y2="1">
        <stop stopColor="#bdd9ff" /><stop offset=".7" stopColor="#ebf7ff" /><stop offset="1" stopColor="#fff" />
      </linearGradient>
      <linearGradient id="stack-blue" x1=".2" y1="0" x2=".8" y2="1">
        <stop stopColor="#a6eeff" /><stop offset=".36" stopColor="#52afff" />
        <stop offset=".75" stopColor="#256dff" /><stop offset="1" stopColor="#66c5ff" />
      </linearGradient>
      <linearGradient id="stack-depth" x2=".2" y2="1">
        <stop stopColor="#fff" /><stop offset=".45" stopColor="#b4d8ff" /><stop offset="1" stopColor="#578eef" />
      </linearGradient>
      <radialGradient id="stack-cloud" cx=".36" cy=".2" r=".86">
        <stop stopColor="white" /><stop offset=".56" stopColor="#f8fcff" />
        <stop offset=".88" stopColor="#daebff" /><stop offset="1" stopColor="#b1d3ff" />
      </radialGradient>
      <linearGradient id="stack-spark" x2=".65" y2="1">
        <stop stopColor="#4accff" /><stop offset="1" stopColor="#154aff" />
      </linearGradient>
      <filter id="stack-soft" x="-60%" y="-100%" width="220%" height="320%">
        <feGaussianBlur stdDeviation="13" />
      </filter>
    </defs>
  );
}

const labels = [
  { layer: "ai", label: "AI agents", x: 473, y: 58, width: 132, line: "M473 80H445L405 120", point: [405,120],
    icon: "M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6" },
  { layer: "app", label: "Applications", x: 0, y: 229, width: 155, line: "M80 273V284L170 331", point: [170,331],
    icon: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" },
  { layer: "infra", label: "Infrastructure", x: 477, y: 349, width: 177, line: "M556 393V417L459 462", point: [459,462],
    icon: "M4 3h16q2 0 2 2v4q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm0 10h16q2 0 2 2v4q0 2-2 2H4q-2 0-2-2v-4q0-2 2-2ZM6 7h1m-1 10h1" },
];

export default function CloudStack() {
  return (
    <svg className={styles.stack} viewBox="0 0 660 580" role="group" aria-label="AI agents and applications running on cloud infrastructure">
      <Materials />
      <CircuitBoard />
      <g stroke="#4989e3" strokeDasharray="3 6" fill="none">
        <path d="M153 190V408M507 190V408M330 102V343" />
        <path d={deck} transform="translate(330 420) scale(1.17)" opacity=".55" />
      </g>
      <Deck y={409} layer="infra" />
      <Deck y={302} layer="app" />
      <Deck y={195} layer="ai" />
      <Cloud />
      {labels.map(({ layer, label, x, y, width, line, point, icon }) => (
        <g key={label} data-layer={layer} className={styles.annotation} tabIndex={0} role="group" aria-label={label}>
          <path d={line} fill="none" stroke="transparent" strokeWidth="22" />
          <path d={line} fill="none" stroke="#4e92f7" strokeWidth="1.5" />
          <path className={styles.connection} d={line} pathLength="1" fill="none" stroke="#1259dc" strokeWidth="3" strokeLinecap="round" />
          <circle className={styles.halo} cx={point[0]} cy={point[1]} r="12" fill="#2278ff" />
          <circle cx={point[0]} cy={point[1]} r="5" fill="#186cff" stroke="white" strokeWidth="2" />
          <g transform={`translate(${x} ${y})`}>
            <g className={styles.label} style={{ transformOrigin: x < 330 ? "left center" : "right center" }}>
              <rect width={width} height="44" rx="13" fill="#fff" fillOpacity=".94" stroke="#cfe2ff" />
              <path transform="translate(14 11) scale(.92)" d={icon} stroke="#1466fa" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <text x="44" y="28" fontSize="17" fontWeight="550" fill="#102544">{label}</text>
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
