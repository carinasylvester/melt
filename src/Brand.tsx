import { flavors } from "./model";
const m =
  "M1 249V61Q1 1 63 1H82Q131 1 145 54L165 132L186 54Q200 1 247 1H266Q328 1 328 61V249Q328 299 279 299Q230 299 230 249L233 159L206 263Q198 299 165 299Q131 299 123 263L96 159L99 249Q99 299 50 299Q1 299 1 249Z";
export function Logo() {
  return (
    <svg
      role="img"
      aria-label="MELT"
      viewBox="0 0 1000 340"
      preserveAspectRatio="none"
      fill="currentColor"
    >
      <path d={m} />
      <path d="M336 61Q336 1 397 1H526Q570 1 570 43Q570 85 526 85H445V112H510Q550 112 550 150Q550 188 510 188H445V215H528Q572 215 572 257Q572 299 528 299H435C408 299 424 339 399 339C373 339 396 304 371 295Q336 285 336 242Z" />
      <path d="M578 58Q578 1 636 1Q694 1 694 58V199H737Q786 199 786 249Q786 299 737 299H639Q578 299 578 238Z" />
      <path d="M754 1H950Q999 1 999 52Q999 103 950 103H916V242Q916 299 858 299Q800 299 800 242V103H754Q705 103 705 52Q705 1 754 1Z" />
    </svg>
  );
}
export function Seal() {
  return (
    <svg
      className="seal"
      viewBox="0 0 160 160"
      aria-label="Small batch, Los Angeles"
      role="img"
    >
      <path
        fill="#fff5df"
        d={
          Array.from({ length: 360 }, (_, i) => {
            let a = (i * Math.PI) / 180,
              r = 76 + 2.7 * Math.cos(18 * a);
            return (
              (i ? "L" : "M") +
              (80 + r * Math.cos(a)) +
              " " +
              (80 + r * Math.sin(a))
            );
          }).join("") + "Z"
        }
      />
      <defs>
        <path id="arc" d="M26 80a54 54 0 0 1 108 0" />
        <path id="arc2" d="M15 80a65 65 0 0 0 130 0" />
      </defs>
      {["SMALL BATCH", "LOS ANGELES"].map((s, i) => (
        <text
          key={s}
          fill="currentColor"
          fontSize="16"
          fontWeight="1000"
          letterSpacing="2.3"
        >
          <textPath
            href={i ? "#arc2" : "#arc"}
            startOffset="50%"
            textAnchor="middle"
          >
            {s}
          </textPath>
        </text>
      ))}
      <g fill="currentColor">
        <circle cx="20" cy="80" r="4" />
        <circle cx="140" cy="80" r="4" />
        <ellipse cx="68" cy="68" rx="5" ry="12" />
        <ellipse cx="92" cy="68" rx="5" ry="12" />
      </g>
      <path
        d="M48 85Q80 137 112 85M43 89l10-8m54 0 10 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
export const theme = (i: number) => ({
  backgroundColor: flavors[i].color,
  color: flavors[i].ink,
});
export function Pint({
  i,
  lid = false,
  open = false,
}: {
  i: number;
  lid?: boolean;
  open?: boolean;
}) {
  const f = flavors[i],
    url = "url(./pint" + (lid ? 1 : open ? 2 : 0) + ".webp)";
  return (
    <span
      className={"pint " + (lid ? "lid" : open ? "open" : "")}
      aria-hidden="true"
    >
      <span
        className="paper"
        style={{
          backgroundImage: url,
          maskImage: url,
          backgroundColor: f.color,
        }}
      />
      <span className="label" style={{ color: f.ink }}>
        <Logo />
        {f.name}
        <small>{f.sorbet ? "FRUIT SORBET" : "SMALL BATCH ICE CREAM"}</small>
      </span>
    </span>
  );
}
