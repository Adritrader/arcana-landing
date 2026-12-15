import { spreads, type SpreadId } from "@/config/content";
import { fill, type Dictionary } from "@/i18n";
import { Carousel } from "./Carousel";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

/** Posición de cada carta en el mini-diagrama: [x, y, giro] en una rejilla de 120×80. */
const layouts: Record<SpreadId, [number, number, number?][]> = {
  yesNo: [[60, 40]],
  ppf: [[30, 40], [60, 40], [90, 40]],
  mbs: [[60, 22], [38, 58], [82, 58]],
  path: [[24, 54], [48, 42], [72, 30], [96, 18]],
  heart: [[60, 40], [32, 22], [88, 22], [36, 60], [84, 60]],
  lunar: [[60, 14], [90, 40], [60, 66], [30, 40]],
  crossroads: [[60, 40], [30, 20], [30, 60], [90, 20], [90, 60]],
  horseshoe: [[14, 22], [28, 44], [44, 62], [60, 68], [76, 62], [92, 44], [106, 22]],
  celtic: [[34, 40], [34, 40, 90], [34, 14], [34, 66], [12, 40], [56, 40], [100, 70], [100, 50], [100, 30], [100, 10]],
  year: Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return [60 + Math.cos(a) * 40, 40 + Math.sin(a) * 30] as [number, number];
  }),
};

export function Diagram({ id }: { id: SpreadId }) {
  const pts = layouts[id];
  const small = pts.length >= 7;
  const w = small ? 11 : 16;
  const h = small ? 17 : 26;
  return (
    <svg viewBox="0 0 120 80" className="spread__diagram" aria-hidden="true">
      {pts.map(([x, y, rot = 0], i) => (
        <rect
          key={i}
          x={x - w / 2}
          y={y - h / 2}
          width={w}
          height={h}
          rx={1.6}
          transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </svg>
  );
}

export function Spreads({ t }: { t: Dictionary }) {
  const s = t.spreads;
  return (
    <section id="tiradas" className="section" data-section="spreads" aria-labelledby="spreads-title">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__title">
            <Chapter n="II">{t.nav.spreads}</Chapter>
            <h2 id="spreads-title" className="h2">{s.title}</h2>
          </div>
          <p className="lead">{s.lead}</p>
        </div>
      </div>
      <Carousel prevLabel={s.prev} nextLabel={s.next} note={s.micro}>
        {spreads.map((sp) => (
          <li key={sp.id} className={`spread${sp.tier === "plus" ? " spread--plus" : ""}`}>
            <Diagram id={sp.id} />
            <div className="spread__body">
              <h3 className="spread__name">{s.names[sp.id]}</h3>
              <p className="spread__meta">{sp.cards === 1 ? s.cardOne : fill(s.cardMany, { n: sp.cards })}</p>
            </div>
            <div className="spread__tags">
              <span className={`tag ${sp.tier === "plus" ? "tag--plus" : "tag--free"}`}>
                {sp.tier === "plus" && <Icon name="sparkle" size={12} />}
                {sp.tier === "plus" ? s.plus : s.free}
              </span>
              {"lunarOnly" in sp && sp.lunarOnly && (
                <span className="tag tag--moon">
                  <Icon name="moon" size={12} /> {s.lunarOnly}
                </span>
              )}
            </div>
          </li>
        ))}
      </Carousel>
    </section>
  );
}
