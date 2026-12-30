const G = "#b98a35", GD = "#8f6720", SL = "#a9b0b3", SLD = "#7d8589";

const arc = (n, rx, ry, cy, from = 8, to = 172) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
    return [100 + rx * Math.cos(a), cy + ry * Math.sin(a), a];
  });

const Bead = ({ x, y, r, fill, line }) => (
  <circle cx={x} cy={y} r={r} fill={fill} stroke={line} strokeWidth="1" />
);

const Flower = ({ x, y, r, petal, core, line, n = 8 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n;
      return <Bead key={i} x={x + r * Math.cos(a)} y={y + r * Math.sin(a)} r={r * 0.42} fill={petal} line={line} />;
    })}
    <Bead x={x} y={y} r={r * 0.62} fill={core} line={line} />
  </g>
);

const Drop = ({ x, y, s = 1, fill, line }) => (
  <path
    d={`M${x} ${y} c${5 * s} ${7 * s} ${8 * s} ${11 * s} ${8 * s} ${16 * s} a${8 * s} ${8 * s} 0 0 1 ${-16 * s} 0 c0 ${-5 * s} ${3 * s} ${-9 * s} ${8 * s} ${-16 * s}z`}
    fill={fill} stroke={line} strokeWidth="1"
  />
);

const Strand = ({ rx, ry, cy, n, r, fill, line, from, to }) =>
  arc(n, rx, ry, cy, from, to).map(([x, y], i) => <Bead key={i} x={x} y={y} r={r} fill={fill} line={line} />);

const shapes = {
  necklace: ({ a, b, g, l }) => (
    <>
      <path d="M28 18 C28 80 60 118 100 118 S172 80 172 18" fill="none" stroke={g} strokeWidth="5" />
      {arc(11, 74, 92, 28, 18, 162).map(([x, y], i) => (
        <g key={i}>
          <Flower x={x} y={y} r={8} petal={b} core={a} line={l} n={6} />
          <Drop x={x} y={y + 10} s={0.55} fill={a} line={l} />
        </g>
      ))}
      <Flower x={100} y={134} r={15} petal={b} core={a} line={l} />
      <Drop x={100} y={154} s={1.1} fill={a} line={l} />
    </>
  ),
  layers: ({ a, b, g, l }) => (
    <>
      <Strand rx={52} ry={52} cy={22} n={21} r={3.4} fill={b} line={l} />
      <Strand rx={64} ry={78} cy={22} n={27} r={3.4} fill={b} line={l} />
      <Strand rx={76} ry={104} cy={22} n={33} r={3.4} fill={g} line={l} />
      <Flower x={100} y={74} r={9} petal={b} core={a} line={l} n={6} />
      <Flower x={100} y={128} r={17} petal={a} core={b} line={l} />
      {[-20, 0, 20].map((d) => <Drop key={d} x={100 + d} y={d ? 144 : 150} s={0.85} fill={a} line={l} />)}
    </>
  ),
  choker: ({ a, b, g, l }) => (
    <>
      <path d="M24 52 Q100 128 176 52 L176 82 Q100 158 24 82z" fill={g} fillOpacity=".28" stroke={l} strokeWidth="1.5" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = i / 8, x = 30 + 140 * t, y = 68 + 38 * 4 * t * (1 - t) - 1;
        return (
          <g key={i}>
            <Flower x={x} y={y} r={8} petal={b} core={a} line={l} n={6} />
            <Drop x={x} y={y + 15} s={0.6} fill={a} line={l} />
          </g>
        );
      })}
    </>
  ),
  haar: ({ a, b, g, l }) => (
    <>
      <Strand rx={56} ry={116} cy={14} n={39} r={3.2} fill={g} line={l} />
      <Strand rx={46} ry={102} cy={14} n={33} r={3.2} fill={a} line={l} />
      {arc(7, 56, 116, 14, 30, 150).map(([x, y], i) => i !== 3 && <Flower key={i} x={x} y={y} r={7} petal={g} core={b} line={l} n={6} />)}
      <Flower x={100} y={140} r={20} petal={b} core={a} line={l} n={10} />
      {[-18, -6, 6, 18].map((d) => <Drop key={d} x={100 + d} y={166 - Math.abs(d) / 3} s={0.55} fill={b} line={l} />)}
    </>
  ),
  mangalsutra: ({ a, b, g, l }) => (
    <>
      <Strand rx={58} ry={112} cy={14} n={47} r={2.8} fill={a} line="none" />
      <Strand rx={49} ry={100} cy={14} n={41} r={2.8} fill={a} line="none" />
      {arc(5, 54, 106, 14, 30, 150).map(([x, y], i) => i !== 2 && <Bead key={i} x={x} y={y} r={6} fill={g} line={l} />)}
      <circle cx="88" cy="134" r="13" fill={g} stroke={l} strokeWidth="1.5" /><circle cx="88" cy="134" r="6" fill={b} stroke={l} />
      <circle cx="112" cy="134" r="13" fill={g} stroke={l} strokeWidth="1.5" /><circle cx="112" cy="134" r="6" fill={b} stroke={l} />
      {[84, 100, 116].map((x) => <Drop key={x} x={x} y={150} s={0.6} fill={b} line={l} />)}
    </>
  ),
  jhumka: ({ a, b, g, l }) => (
    <>
      {[62, 138].map((x) => (
        <g key={x}>
          <Flower x={x} y={48} r={15} petal={b} core={a} line={l} />
          <path d={`M${x} 68v12`} stroke={l} strokeWidth="2" />
          <path d={`M${x - 28} 122c0-24 12-40 28-40s28 16 28 40z`} fill={g} stroke={l} strokeWidth="1.5" />
          {[-16, 0, 16].map((d) => <Bead key={d} x={x + d} y={110} r={4.5} fill={a} line={l} />)}
          <path d={`M${x - 14} 98h28`} stroke={l} strokeWidth="1.2" strokeDasharray="2 3" />
          {[-24, -12, 0, 12, 24].map((d) => <Drop key={d} x={x + d} y={124} s={0.6} fill={b} line={l} />)}
        </g>
      ))}
    </>
  ),
  studs: ({ a, b, l }) => (
    <>
      <Flower x={64} y={96} r={24} petal={a} core={b} line={l} n={9} />
      <Flower x={136} y={96} r={24} petal={a} core={b} line={l} n={9} />
    </>
  ),
  bangle: ({ a, b, g, l }) => (
    <>
      {[[80, 88], [120, 108]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="50" fill="none" stroke={l} strokeWidth="13" />
          <circle cx={x} cy={y} r="50" fill="none" stroke={g} strokeWidth="10.5" />
          {Array.from({ length: 22 }, (_, i) => {
            const t = (i * 2 * Math.PI) / 22;
            return <Bead key={i} x={x + 50 * Math.cos(t)} y={y + 50 * Math.sin(t)} r={i % 2 ? 2.8 : 4.4} fill={i % 2 ? b : a} line={l} />;
          })}
        </g>
      ))}
    </>
  ),
  ring: ({ a, b, g, l }) => (
    <>
      <circle cx="100" cy="122" r="42" fill="none" stroke={l} strokeWidth="9" />
      <circle cx="100" cy="122" r="42" fill="none" stroke={g} strokeWidth="6.5" />
      <Flower x={100} y={66} r={27} petal={b} core={a} line={l} n={12} />
    </>
  ),
  kalira: ({ a, b, g, l }) => (
    <>
      <circle cx="100" cy="30" r="13" fill="none" stroke={g} strokeWidth="5" />
      {[[100, 46, 26], [100, 82, 38], [100, 120, 50]].map(([x, y, w], k) => (
        <g key={k}>
          <path d={`M${x - w} ${y + 24}c4-16 ${w * 0.5}-24 ${w}-24s${w - 4} 8 ${w} 24z`} fill={k % 2 ? b : a} stroke={l} strokeWidth="1.5" />
          {Array.from({ length: 5 + k * 2 }, (_, i) => (
            <Bead key={i} x={x - w + 4 + (i * (2 * w - 8)) / (4 + k * 2)} y={y + 30} r={4} fill={k % 2 ? a : b} line={l} />
          ))}
        </g>
      ))}
    </>
  ),
  mala: ({ a, l }) => (
    <>
      <Strand rx={44} ry={76} cy={24} n={17} r={5} fill={a} line={l} />
      <Strand rx={58} ry={100} cy={24} n={23} r={5} fill={a} line={l} />
      <Strand rx={72} ry={124} cy={24} n={29} r={5} fill={a} line={l} />
    </>
  ),
  chain: ({ g, l }) => (
    <>
      {arc(19, 62, 118, 26, 4, 176).map(([x, y, t], i) => (
        <g key={i} transform={`rotate(${(Math.atan2(118 * Math.cos(t), -62 * Math.sin(t)) * 180) / Math.PI} ${x} ${y})`}>
          <rect x={x - 9} y={y - 5} width="18" height="10" rx="3" fill={i % 3 ? "none" : g} stroke={i % 3 ? g : l} strokeWidth={i % 3 ? 3.4 : 1.5} />
        </g>
      ))}
    </>
  ),
  bracelet: ({ a, b, g, l }) => (
    <>
      <ellipse cx="100" cy="100" rx="70" ry="44" fill="none" stroke={l} strokeWidth="13" />
      <ellipse cx="100" cy="100" rx="70" ry="44" fill="none" stroke={g} strokeWidth="10" strokeDasharray="11 3" />
      <rect x="74" y="133" width="52" height="22" rx="5" fill={a} stroke={l} strokeWidth="1.5" />
      <path d="M82 144h36" stroke={b} strokeWidth="2.5" />
    </>
  ),
  watch: ({ a, b, g, l }) => (
    <>
      {[-12, 0, 12].map((d) => [20, 34, 48, 152, 166, 180].map((y) => <Bead key={`${d}${y}`} x={100 + d} y={y} r={6} fill={a} line={l} />))}
      <circle cx="100" cy="100" r="44" fill={g} stroke={l} strokeWidth="1.5" />
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i * Math.PI) / 8;
        return <Bead key={i} x={100 + 37 * Math.cos(t)} y={100 + 37 * Math.sin(t)} r={4.4} fill={i % 2 ? a : b} line={l} />;
      })}
      <circle cx="100" cy="100" r="28" fill="#fffcf6" stroke={l} />
      <path d="M100 82v18l12 8" fill="none" stroke={l} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};

export default function Motif({ kind, stones, silver, className }) {
  const Shape = shapes[kind];
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <Shape a={stones[0]} b={stones[1]} g={silver ? SL : G} l={silver ? SLD : GD} />
    </svg>
  );
}
