/** Field bunds seen from above, drawn in as the section scrolls up. Each seed gives a different hillside. */
export default function Bunds({ seed, className = "" }: { seed: number; className?: string }) {
  const y = (x: number, n: number) => {
    const k = x / 60;
    return 40 + n * 42 + Math.sin(k * 0.62 + seed * 1.7 + n * 0.19) * (26 + n * 2.4) + Math.sin(k * 1.31 + seed + n * 0.33) * 12;
  };
  const lines = Array.from({ length: 11 }, (_, n) => Array.from({ length: 25 }, (_, i) => `${i ? "L" : "M"}${i * 30} ${y(i * 30, n).toFixed(1)}`).join(""));
  const ties = Array.from({ length: 20 }, (_, i) => {
    const x = (i * 137 + seed * 61) % 700, n = i % 10;
    return `M${x} ${y(x, n).toFixed(1)}L${x + 6} ${y(x + 6, n + 1).toFixed(1)}`;
  });
  return (
    <svg className={`bunds ${className}`} viewBox="0 0 720 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {[...lines, ...ties].map((d, i) => <path key={i} d={d} pathLength={1} />)}
    </svg>
  );
}
