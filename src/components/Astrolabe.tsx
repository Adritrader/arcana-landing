/**
 * Astrolabio decorativo del hero (dirección "Observatorio"): anillos con marcas de grado,
 * numerales romanos y dos órbitas. Los grupos giran en sentidos opuestos desde CSS.
 */
const C = 300;
const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(C + r * Math.cos(a)).toFixed(2), +(C + r * Math.sin(a)).toFixed(2)];
};

const ticks = Array.from({ length: 120 }, (_, i) => {
  const deg = i * 3;
  const long = i % 10 === 0;
  const [x1, y1] = polar(long ? 262 : 270, deg);
  const [x2, y2] = polar(280, deg);
  return { x1, y1, x2, y2, long };
});

export function Astrolabe() {
  return (
    <svg className="astrolabe" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="astro-fade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#E8CF9A" stopOpacity="0" />
          <stop offset="1" stopColor="#E8CF9A" stopOpacity="0.07" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r="296" fill="url(#astro-fade)" />
      <g className="astrolabe__outer">
        <circle cx={C} cy={C} r="290" className="astrolabe__line" />
        <circle cx={C} cy={C} r="256" className="astrolabe__line astrolabe__line--soft" />
        {ticks.map((t, i) => (
          <line key={i} {...t} className={t.long ? "astrolabe__tick astrolabe__tick--long" : "astrolabe__tick"} />
        ))}
        {roman.map((r, i) => {
          const [x, y] = polar(238, i * 30 + 15);
          return (
            <text key={r} x={x} y={y} className="astrolabe__num" transform={`rotate(${i * 30 + 15} ${x} ${y})`}>
              {r}
            </text>
          );
        })}
      </g>
      <g className="astrolabe__inner">
        <circle cx={C} cy={C} r="212" className="astrolabe__line astrolabe__line--dash" />
        <ellipse cx={C} cy={C} rx="212" ry="78" className="astrolabe__line astrolabe__line--soft" transform={`rotate(-24 ${C} ${C})`} />
        <ellipse cx={C} cy={C} rx="212" ry="78" className="astrolabe__line astrolabe__line--soft" transform={`rotate(36 ${C} ${C})`} />
        <circle cx={polar(212, 40)[0]} cy={polar(212, 40)[1]} r="4" className="astrolabe__planet" />
        <circle cx={polar(212, 220)[0]} cy={polar(212, 220)[1]} r="2.5" className="astrolabe__planet astrolabe__planet--lilac" />
      </g>
    </svg>
  );
}
