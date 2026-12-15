import type { DeckStyle } from "@/config/content";

/**
 * Carta XVII (La Estrella) ilustrada en SVG con la paleta de cada baraja.
 * Es un marcador de posición ligero y original: cuando existan las cartas exportadas
 * con `npm run cards`, `DeckCard` usa la imagen real (campo `image` de `config/content.ts`).
 */
type Palette = {
  bg: [string, string];
  frame: string;
  ink: string;
  star: string;
  small: string;
  water: string;
  banner: string;
  bannerInk: string;
  frameWidth: number;
  serif: boolean;
};

const palettes: Record<DeckStyle, Palette> = {
  celeste: { bg: ["#1F2345", "#11132A"], frame: "#E8CF9A", ink: "#E8CF9A", star: "#F7E9C6", small: "#B9A7FF", water: "#B9A7FF", banner: "transparent", bannerInk: "#F2EFFA", frameWidth: 1.2, serif: true },
  parchment: { bg: ["#F2E6C9", "#E1CC9E"], frame: "#B88A3B", ink: "#5A4630", star: "#C9993A", small: "#8C6A35", water: "#7A8FA0", banner: "transparent", bannerInk: "#5A4630", frameWidth: 2, serif: true },
  rws: { bg: ["#F3EBD3", "#E9DDBA"], frame: "#1E1A16", ink: "#1E1A16", star: "#E9BE3E", small: "#E9BE3E", water: "#5C88B4", banner: "#F3EBD3", bannerInk: "#1E1A16", frameWidth: 2.4, serif: false },
  marseille: { bg: ["#F1E4C2", "#E6D3A6"], frame: "#1E1A16", ink: "#1E1A16", star: "#D9A93A", small: "#B8402F", water: "#2F5A8A", banner: "#F1E4C2", bannerInk: "#1E1A16", frameWidth: 3, serif: false },
  piedmont: { bg: ["#EEE2C6", "#DCC9A0"], frame: "#3A2A20", ink: "#3A2A20", star: "#C7943A", small: "#9C3B2E", water: "#3E6E7E", banner: "#E7D6B0", bannerInk: "#3A2A20", frameWidth: 2.4, serif: true },
  paris: { bg: ["#E8DDC3", "#D2C29E"], frame: "#2A231C", ink: "#2A231C", star: "#B98C3C", small: "#7E5A3A", water: "#5D6C64", banner: "#E8DDC3", bannerInk: "#2A231C", frameWidth: 2.8, serif: false },
};

function starPath(cx: number, cy: number, outer: number, inner: number, points = 8) {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    d += `${i === 0 ? "M" : "L"}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  }
  return d + "Z";
}

const smallStars = [
  [26, 44], [94, 40], [20, 78], [100, 80], [36, 112], [86, 108], [60, 30],
];

export function CardArt({ style, label, id }: { style: DeckStyle; label: string; id: string }) {
  const p = palettes[style];
  const gid = `g-${id}`;
  // Variables de `globals.css` (las define `next/font`): el nombre real de la familia lleva un hash.
  const font = { fontFamily: p.serif ? "var(--serif)" : "var(--sans)" };
  return (
    <svg viewBox="0 0 120 200" className="card-art" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.bg[0]} />
          <stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
        <radialGradient id={`${gid}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.star} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.star} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="120" height="200" fill={`url(#${gid})`} />
      <rect x="6" y="6" width="108" height="188" rx="4" fill="none" stroke={p.frame} strokeWidth={p.frameWidth} />
      {style === "celeste" && <rect x="9.5" y="9.5" width="101" height="181" rx="3" fill="none" stroke={p.frame} strokeOpacity="0.4" strokeWidth="0.6" />}
      <text x="60" y="22" textAnchor="middle" style={font} fontSize="10" fill={p.ink} letterSpacing="1.5">XVII</text>
      <circle cx="60" cy="74" r="34" fill={`url(#${gid}-halo)`} />
      <path d={starPath(60, 74, 24, 8)} fill={p.star} stroke={p.ink} strokeWidth={style === "celeste" ? 0 : 0.8} />
      <path d={starPath(60, 74, 12, 4)} fill="none" stroke={p.ink} strokeOpacity="0.55" strokeWidth="0.6" />
      {smallStars.map(([x, y], i) => (
        <path key={i} d={starPath(x, y, 5, 1.8)} fill={p.small} />
      ))}
      {/* horizonte y agua */}
      <path d="M8 138 Q34 128 60 134 T112 130" fill="none" stroke={p.ink} strokeWidth="0.9" />
      {[146, 154, 162].map((y, i) => (
        <path key={y} d={`M${14 + i * 4} ${y} q8 -4 16 0 t16 0 t16 0 t16 0 t16 0`} fill="none" stroke={p.water} strokeWidth="1.1" strokeLinecap="round" />
      ))}
      {/* cántaro vertiendo */}
      <path d="M44 120 q-6 6 -2 12 h10 q4 -6 -2 -12 z" fill="none" stroke={p.ink} strokeWidth="0.9" />
      <path d="M50 132 q4 10 2 18" fill="none" stroke={p.water} strokeWidth="1.2" strokeLinecap="round" />
      <rect x="14" y="172" width="92" height="15" rx="2" fill={p.banner} stroke={p.banner === "transparent" ? "none" : p.ink} strokeWidth="0.8" />
      <text x="60" y="183" textAnchor="middle" style={font} fontSize={p.serif ? 10.5 : 8} fill={p.bannerInk} letterSpacing={p.serif ? 0.4 : 1.2}>
        {p.serif ? label : label.toUpperCase()}
      </text>
    </svg>
  );
}

/** Reverso de las cartas. `id` distinto en cada copia cuando hay varias en la página (el degradado va por id). */
export function CardBack({ id = "back-g" }: { id?: string } = {}) {
  return (
    <svg viewBox="0 0 120 200" className="card-art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1F2345" />
          <stop offset="1" stopColor="#0D0F1F" />
        </linearGradient>
      </defs>
      <rect width="120" height="200" fill={`url(#${id})`} />
      <rect x="6" y="6" width="108" height="188" rx="4" fill="none" stroke="#E8CF9A" strokeWidth="1.2" />
      <rect x="10" y="10" width="100" height="180" rx="3" fill="none" stroke="#E8CF9A" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="1 2.5" />
      <circle cx="60" cy="100" r="34" fill="none" stroke="#E8CF9A" strokeOpacity="0.55" strokeWidth="0.7" />
      <circle cx="60" cy="100" r="26" fill="none" stroke="#B9A7FF" strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="0.5 3" />
      <path d="M68 86a16 16 0 1 0 0 28 13 13 0 1 1 0-28z" fill="#E8CF9A" />
      <path d={starPath(60, 40, 7, 2.2, 4)} fill="#E8CF9A" />
      <path d={starPath(60, 160, 7, 2.2, 4)} fill="#E8CF9A" />
      <path d={starPath(28, 100, 4, 1.4, 4)} fill="#B9A7FF" />
      <path d={starPath(92, 100, 4, 1.4, 4)} fill="#B9A7FF" />
    </svg>
  );
}
