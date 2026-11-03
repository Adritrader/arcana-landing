/**
 * Cielo nocturno sin imágenes ni JS: tres capas de estrellas con `box-shadow`
 * generadas de forma determinista en build (mismo HTML en cada render).
 */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function layer(count: number, seed: number, alpha: number) {
  const r = rng(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(r() * 2000);
    const y = Math.round(r() * 2000);
    const a = (alpha * (0.4 + r() * 0.6)).toFixed(2);
    const tint = r() > 0.85 ? `rgba(232,207,154,${a})` : r() > 0.7 ? `rgba(185,167,255,${a})` : `rgba(242,239,250,${a})`;
    out.push(`${x}px ${y}px ${tint}`);
  }
  return out.join(",");
}

const layers = [
  { cls: "stars stars--s", shadow: layer(260, 7, 0.55) },
  { cls: "stars stars--m", shadow: layer(90, 19, 0.7) },
  { cls: "stars stars--l", shadow: layer(28, 43, 0.9) },
];

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {layers.map((l) => (
        <span key={l.cls} className={l.cls} style={{ boxShadow: l.shadow }} />
      ))}
      {[0, 1, 2].map((i) => (
        <span key={i} className={`shooting shooting--${i}`} />
      ))}
    </div>
  );
}
