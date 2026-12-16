/**
 * Astrolabio decorativo del hero: anillos con marcas de grado, los doce signos del zodiaco,
 * un hexagrama y dos órbitas. Son dos <svg> apilados que giran en sentidos opuestos desde CSS:
 * girar el <svg> entero lo hace la GPU; girar un <g> por dentro repintaba el dibujo en cada fotograma.
 * Los signos llevan U+FE0E para que se dibujen como texto y no como emoji.
 */
const C = 300;
const zodiac = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((g) => `${g}\uFE0E`);

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(C + r * Math.cos(a)).toFixed(2), +(C + r * Math.sin(a)).toFixed(2)];
};

/** Triángulo equilátero inscrito en un círculo de radio r, girado `deg` grados. */
const triangle = (r: number, deg: number) =>
  [0, 120, 240].map((a) => polar(r, a + deg).join(",")).join(" ");

const ticks = Array.from({ length: 120 }, (_, i) => {
  const deg = i * 3;
  const long = i % 10 === 0;
  const [x1, y1] = polar(long ? 262 : 270, deg);
  const [x2, y2] = polar(280, deg);
  return { x1, y1, x2, y2, long };
});

export function Astrolabe() {
  return (
    <div className="astrolabe" aria-hidden="true">
      <svg className="astrolabe__layer astrolabe__outer" viewBox="0 0 600 600">
        <defs>
          <radialGradient id="astro-fade" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.55" stopColor="#E8CF9A" stopOpacity="0" />
            <stop offset="1" stopColor="#E8CF9A" stopOpacity="0.07" />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r="296" fill="url(#astro-fade)" />
        <g>
          <circle cx={C} cy={C} r="290" className="astrolabe__line" />
          <circle cx={C} cy={C} r="256" className="astrolabe__line astrolabe__line--soft" />
          {ticks.map((t, i) => (
            <line key={i} {...t} className={t.long ? "astrolabe__tick astrolabe__tick--long" : "astrolabe__tick"} />
          ))}
          {zodiac.map((g, i) => {
            const [x, y] = polar(236, i * 30 + 15);
            return (
              <text key={i} x={x} y={y} className="astrolabe__sign" transform={`rotate(${i * 30 + 15} ${x} ${y})`}>
                {g}
              </text>
            );
          })}
          {Array.from({ length: 12 }, (_, i) => {
            const [x1, y1] = polar(222, i * 30);
            const [x2, y2] = polar(252, i * 30);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="astrolabe__tick" />;
          })}
        </g>
      </svg>
      <svg className="astrolabe__layer astrolabe__inner" viewBox="0 0 600 600">
        <g>
          <circle cx={C} cy={C} r="212" className="astrolabe__line astrolabe__line--dash" />
          <ellipse cx={C} cy={C} rx="212" ry="78" className="astrolabe__line astrolabe__line--soft" transform={`rotate(-24 ${C} ${C})`} />
          <ellipse cx={C} cy={C} rx="212" ry="78" className="astrolabe__line astrolabe__line--soft" transform={`rotate(36 ${C} ${C})`} />
          <polygon points={triangle(212, 0)} className="astrolabe__geo" />
          <polygon points={triangle(212, 180)} className="astrolabe__geo" />
          <circle cx={C} cy={C} r="106" className="astrolabe__line astrolabe__line--soft" />
          <circle cx={polar(212, 40)[0]} cy={polar(212, 40)[1]} r="4" className="astrolabe__planet" />
          <circle cx={polar(212, 220)[0]} cy={polar(212, 220)[1]} r="2.5" className="astrolabe__planet astrolabe__planet--lilac" />
        </g>
      </svg>
    </div>
  );
}
