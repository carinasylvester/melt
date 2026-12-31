import { shops } from "./model";
const cream = "#fff9ea",
  sea = "#71c5ee",
  leaf = "#b1d985";
function Trees({ points }: { points: number[][] }) {
  return points.map(([x, y], j) => (
    <g key={j} transform={`translate(${x} ${y})`}>
      <circle r="7" cx="2" cy="3" fill="#639a63" />
      <circle r="7" fill="#78b760" />
      <circle r="3" cx="-2" cy="-2" fill="#96cb64" />
    </g>
  ));
}
function Waves({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M-18 0q6 6 12 0q6 6 12 0q6 6 12 0"
      stroke="#d2f4ff"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  );
}
function Palm({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0q6 -15 0 -29" stroke="#845231" strokeWidth="4" fill="none" />
      <path
        fill="#297551"
        d="M0 -27Q-14 -35 -19 -17Q-9 -25 -2 -25Q-12 -21 -8 -11L1 -25L16 -13Q18 -24 5 -27Q14 -30 20 -26Q14 -39 3 -30Q10 -37 6 -42L0 -32Q-7 -44 -15 -37Z"
      />
    </g>
  );
}
const places = [
  {
    pin: [281, 163],
    angle: 15,
    main: "M-10 80L530 234M215 -20Q205 54 188 111T200 280M435 -15L360 280",
    name: "Silver Lake Blvd",
    label: [17, 94, 16],
  },
  {
    pin: [213, 129],
    angle: -13,
    main: "M-15 182L510 59M127 -10L194 280M343 -15L410 280",
    name: "Figueroa St",
    label: [268, 122, -13],
  },
  {
    pin: [281, 147],
    angle: -27,
    main: "M123 -25L285 285M211 -20L366 280M145 217L520 25",
    name: "Pacific Ave",
    label: [147, 33, 62],
  },
];
export function Neighborhood({ i }: { i: number }) {
  const {
    angle,
    pin: [x, y],
    main,
    name,
    label: [a, b, r],
  } = places[i];
  return (
    <svg
      className="neighborhood"
      viewBox="0 0 500 260"
      role="img"
      aria-label={
        shops[i].name +
        " illustrated map. Fictional MELT shop at " +
        shops[i].address
      }
    >
      <defs>
        <pattern
          id="blocks"
          patternUnits="userSpaceOnUse"
          width="96"
          height="58"
          patternTransform={"rotate(" + angle + ")"}
        >
          <rect width="96" height="58" fill={cream} />
          <rect width="89" height="51" rx="5" fill="#f6d9b4" />
          <path
            fill="#eec298"
            d="M6 7h21v12H6zM34 6h14v19H34zM54 6h28v12H54zM8 29h14v15H8zM29 32h31v12H29zM68 24h14v19H68z"
          />
        </pattern>
      </defs>
      <rect width="500" height="260" fill="url(#blocks)" />
      {i === 0 && (
        <>
          <path fill={leaf} d="M0 0H199L162 107Q145 152 173 210L114 260H0Z" />
          <path
            fill={sea}
            stroke={cream}
            strokeWidth="5"
            d="M-5 -10H178Q150 54 128 88T115 169Q80 210 -5 186Z"
          />
          <Waves x={74} y={15} />
          <Waves x={47} y={152} />
          <g textAnchor="middle" fill="#175276">
            <text x="68" y="42">
              Silver Lake
            </text>
            <text x="68" y="62">
              Reservoir
            </text>
          </g>
          <Trees
            points={[
              [148, 87],
              [160, 70],
              [137, 146],
              [117, 191],
              [41, 211],
              [57, 225],
              [120, 228],
            ]}
          />
          <path d="M389 0H500V70L449 56L433 86L380 69Z" fill={leaf} />
          <Trees
            points={[
              [412, 36],
              [454, 17],
              [465, 39],
              [487, 21],
            ]}
          />
        </>
      )}
      {i === 1 && (
        <>
          <path
            fill={leaf}
            d="M0 0H132L150 78L0 112Z M310 280Q339 223 424 194L513 165V280Z"
          />
          <Trees
            points={[
              [19, 20],
              [36, 32],
              [102, 21],
              [119, 63],
              [26, 80],
              [394, 232],
              [411, 221],
              [453, 205],
            ]}
          />
          <text x="22" y="65" transform="rotate(-13 22 65)">
            York Park
          </text>
          <path d="M-5 130L520 8" stroke="#8a7473" strokeWidth="6" />
          <path
            d="M-5 130L520 8"
            stroke={cream}
            strokeDasharray="5 5"
            strokeWidth="2"
          />
          <path
            fill="none"
            d="M312 294Q364 235 513 197"
            stroke={sea}
            strokeWidth="24"
          />
          <text x="238" y="239" transform="rotate(-13 238 239)">
            Arroyo Seco
          </text>
        </>
      )}
      <path d={main} fill="none" stroke={cream} strokeWidth="23" />
      {i === 2 && (
        <>
          <path fill="#fdda83" d="M0 0H98L235 260H0Z" />
          <path
            fill={sea}
            stroke="#fff2bf"
            strokeWidth="6"
            d="M-10 -10H43Q74 44 80 77T128 170T163 270H-10"
          />
          <Waves x={36} y={128} />
          <Waves x={86} y={212} />
          <Waves x={42} y={177} />
          <path
            d="M70 -10L217 270"
            stroke="#bf8550"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <Palm x={97} y={62} />
          <Palm x={135} y={136} />
          <Palm x={186} y={236} />
          <text x="65" y="102" transform="rotate(63 65 102)" fill="#175276">
            Pacific Ocean
          </text>
          <path
            d="M372 274L312 157L506 58M425 266L355 135M476 242L397 114"
            stroke={sea}
            strokeWidth="10"
            fill="none"
          />
          <text x="392" y="185" transform="rotate(-27 392 185)">
            Canals
          </text>
        </>
      )}
      <text x={a} y={b} transform={`rotate(${r} ${a} ${b})`}>
        {name}
      </text>
      <g transform={`translate(${x} ${y})`}>
        <ellipse rx="12" ry="4" fill="#48242050" />
        <path
          fill="#cc1733"
          stroke={cream}
          strokeWidth="3"
          d="M0 1C-5 -6 -29 -27 -29 -44A29 29 0 1 1 29 -44C29 -27 5 -6 0 1Z"
        />
        <circle cy="-44" r="21" fill={cream} />
        <image href="./m.svg" x="-14" y="-57" width="28" height="26" />
        <rect x="-84" y="7" width="168" height="32" rx="16" fill="#462420" />
        <text fill={cream} y="29" textAnchor="middle">
          {shops[i].address}
        </text>
      </g>
    </svg>
  );
}
