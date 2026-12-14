/**
 * Cielo nocturno sin imágenes ni JS: tres capas de estrellas con `box-shadow`
 * generadas de forma determinista en build (mismo HTML en cada render), bruma que
 * se desplaza, tres constelaciones y el «farol» que sigue al ratón (lo mueve `Effects`).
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

/** Constelaciones simplificadas en una caja de 160×130: estrellas y trazos (índices). */
type Sky = { id: string; stars: [number, number][]; lines: [number, number][] };

const constellations: Sky[] = [
  {
    id: "dipper", // Osa Mayor
    stars: [[8, 34], [38, 28], [64, 38], [88, 52], [94, 86], [134, 92], [140, 58]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
  },
  {
    id: "cassiopeia",
    stars: [[8, 40], [40, 74], [72, 50], [104, 84], [140, 44]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    id: "orion",
    stars: [[44, 12], [112, 18], [66, 64], [80, 67], [94, 70], [48, 120], [116, 116], [78, 30]],
    lines: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 7], [7, 1]],
  },
];

function Constellation({ id, stars, lines }: Sky) {
  const at = (i: number) => stars[i]!;
  return (
    <svg className={`constellation constellation--${id}`} viewBox="0 0 160 130">
      {lines.map(([a, b], i) => (
        <line key={i} x1={at(a)[0]} y1={at(a)[1]} x2={at(b)[0]} y2={at(b)[1]} style={{ animationDelay: `${0.4 + i * 0.25}s` }} />
      ))}
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.2} style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
    </svg>
  );
}

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {layers.map((l) => (
        <span key={l.cls} className={l.cls} style={{ boxShadow: l.shadow }} />
      ))}
      {[0, 1, 2].map((i) => (
        <span key={i} className={`shooting shooting--${i}`} />
      ))}
      {constellations.map((c) => (
        <Constellation key={c.id} {...c} />
      ))}
      {[0, 1, 2].map((i) => (
        <span key={`m${i}`} className={`mist mist--${i}`} />
      ))}
      <span className="lantern" />
    </div>
  );
}
