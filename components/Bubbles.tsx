// Decorative floating bubbles. Pure CSS animation; hidden from screen readers;
// stops under prefers-reduced-motion (see globals.css).
const bubbles = [
  { l: 4, s: 26, d: 11, dl: 0 }, { l: 11, s: 14, d: 9, dl: 2 }, { l: 19, s: 38, d: 14, dl: 1 }, { l: 27, s: 18, d: 10, dl: 4 },
  { l: 35, s: 30, d: 13, dl: 0.5 }, { l: 44, s: 12, d: 8, dl: 3 }, { l: 52, s: 44, d: 16, dl: 2.5 }, { l: 60, s: 20, d: 10, dl: 1.5 },
  { l: 68, s: 16, d: 9, dl: 5 }, { l: 76, s: 34, d: 12, dl: 0.8 }, { l: 84, s: 22, d: 11, dl: 3.5 }, { l: 92, s: 28, d: 13, dl: 2.2 },
  { l: 15, s: 10, d: 7, dl: 6 }, { l: 48, s: 24, d: 12, dl: 7 }, { l: 88, s: 12, d: 8, dl: 4.5 },
];

export default function Bubbles({ tone = "light" }: { tone?: "light" | "pink" }) {
  return (
    <div className={`bubbles ${tone}`} aria-hidden>
      {bubbles.map((b, i) => (
        <span key={i} style={{ left: `${b.l}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `-${b.dl}s` }} />
      ))}
    </div>
  );
}

// Bumpy wave edge, white on aqua, with a thin ink outline riding just above it.
export function Wave() {
  const d = "M0,70 C80,20 160,20 240,60 S400,110 480,70 S640,10 720,40 S880,110 960,80 S1120,10 1200,50 S1360,100 1440,60 L1440,120 L0,120 Z";
  return (
    <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
      <path d={d} fill="#fff" />
      <path d={d.replace(/ L1440,120 L0,120 Z$/, "")} fill="none" stroke="#1e293b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
