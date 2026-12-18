import type { Post } from "../types";

const post: Post = {
  slug: "tarot-si-o-no",
  lang: "es",
  title: "Tarot sí o no: qué responde cada una de las 78 cartas",
  metaTitle: "Tarot sí o no: qué responde cada carta",
  description:
    "Qué cartas del tarot dicen sí, no o quizás, cómo cambia la respuesta si la carta sale invertida y cómo formular bien la pregunta. Con la tabla de las 78.",
  excerpt:
    "Una carta, una pregunta y una respuesta con matices. Qué dice cada uno de los 78 arcanos, qué pasa si sale invertido y cómo preguntar para que la respuesta te sirva.",
  keywords: ["tarot sí o no", "cartas del tarot que dicen sí", "tarot sí o no significado", "carta invertida sí o no"],
  cover: "m11",
  published: "2026-12-16",
  updated: "2026-12-18",
  intro: [
    "La tirada de sí o no es la más sencilla del tarot: una pregunta, una carta y una respuesta. Por eso es la favorita cuando dudas entre dos caminos y necesitas algo más claro que una corazonada.",
    "Pero ninguna carta es un «sí» o un «no» a secas. Cada una trae un matiz que importa tanto como la respuesta. Aquí tienes qué responde cada uno de los 78 arcanos, cómo cambia la respuesta cuando la carta sale invertida y cómo formular la pregunta para que te sirva de verdad.",
    {
      note: [
        "De las 78 cartas, **{si} se inclinan por el sí**, **{quizas} por el quizás** y **{no} por el no**.",
        "Invertida, la respuesta baja un escalón: el sí pasa a quizás y el quizás pasa a no.",
        "La respuesta orienta; el matiz de la carta es el que te dice qué hacer con ella.",
      ],
    },
  ],
  sections: [
    {
      h: "Cómo funciona una tirada de sí o no",
      blocks: [
        "Piensas en una pregunta que se pueda responder con sí o con no, barajas y sacas una sola carta. La carta se lee en dos capas: primero hacia dónde se inclina (sí, no o quizás) y después qué te cuenta sobre la situación.",
        "Las cartas de avance, unión o logro, como [El Sol](card:m19) o [La Estrella](card:m17), se inclinan por el sí. Las de pérdida, conflicto o bloqueo, como [La Torre](card:m16) o el [Diez de Espadas](card:espadas-10), por el no. Y las que hablan de espera, misterio o equilibrio, como [La Luna](card:m18) o [El Colgado](card:m12), dejan la respuesta en el aire: es un quizás.",
        { h3: "Si la carta sale invertida" },
        "Una carta invertida no da la vuelta a la respuesta: la debilita. Es el criterio que usamos en Mistique: el **sí** pasa a **quizás**, el **quizás** pasa a **no** y el **no** se queda en **no**. Tiene sentido: la invertida suele hablar de la misma energía, pero bloqueada, retrasada o vivida hacia dentro. Lo explicamos con ejemplos en [la guía de las cartas invertidas](blog:cartas-invertidas-tarot).",
      ],
    },
    {
      h: "Cómo formular la pregunta",
      blocks: [
        "La respuesta solo es tan clara como la pregunta. Unas pocas reglas lo cambian todo:",
        {
          list: [
            "**Una sola cosa cada vez.** «¿Me cambio de trabajo y de ciudad?» son dos preguntas.",
            "**Sobre ti y lo que puedes hacer.** «¿Me conviene escribirle?» funciona mejor que «¿Me va a escribir?».",
            "**Con un plazo.** «¿Es buen momento este mes para…?» da una respuesta más útil que una pregunta sin tiempo.",
            "**Una vez.** Repetir la pregunta hasta que salga la carta que quieres anula la respuesta. Si sale un quizás, espera o usa una tirada más amplia.",
          ],
        },
        {
          table: [
            ["En lugar de…", "Mejor así"],
            ["¿Volverá conmigo?", "¿Me conviene dar el primer paso y hablar?"],
            ["¿Me irá bien?", "¿Es buen momento este mes para presentar mi proyecto?"],
            ["¿Debería dejarlo todo?", "¿Me ayuda tomarme unos días para decidir con calma?"],
          ],
        },
        "Y una nota importante: el tarot es una herramienta para reflexionar, no un sustituto del consejo de un profesional. Para decisiones de salud, dinero o temas legales, la carta puede ayudarte a ordenar lo que sientes, no a decidir por ti.",
      ],
    },
    {
      h: "Arcanos mayores: sí, no o quizás",
      blocks: [
        "Los 22 arcanos mayores hablan de los grandes temas, así que su respuesta pesa más. Los síes más rotundos son [El Sol](card:m19), [La Estrella](card:m17) y [El Mundo](card:m21). Los noes, [La Muerte](card:m13), [El Diablo](card:m15) y [La Torre](card:m16): no siempre anuncian algo malo, pero sí que lo que preguntas no va a salir tal como lo imaginas. [La Sacerdotisa](card:m02), [El Ermitaño](card:m09) o [La Luna](card:m18) piden paciencia antes de responder.",
        { yesNo: "majors" },
        "¿Quieres entender cada uno a fondo? Tienes un resumen de los 22 en [los arcanos mayores y su significado](blog:arcanos-mayores-significado).",
      ],
    },
    {
      h: "Bastos: acción, pasión y proyectos",
      blocks: [
        "Los bastos son el palo del fuego: iniciativa, deseo y movimiento. Por eso casi todos dicen sí. Las excepciones son el [Cinco de Bastos](card:bastos-05) y el [Nueve de Bastos](card:bastos-09), que hablan de competencia y de una última prueba (quizás), y el [Diez de Bastos](card:bastos-10), que avisa de una carga excesiva (no).",
        { yesNo: "bastos" },
      ],
    },
    {
      h: "Copas: emociones, vínculos e intuición",
      blocks: [
        "Las copas responden a las preguntas del corazón. Son generosas con el sí, pero el [Cinco de Copas](card:copas-05) (pérdida, duelo) y el [Ocho de Copas](card:copas-08) (marcharse en busca de otra cosa) dicen no. El [Cuatro](card:copas-04) y el [Siete de Copas](card:copas-07) dejan un quizás: apatía en un caso, demasiadas opciones en el otro.",
        { yesNo: "copas" },
      ],
    },
    {
      h: "Espadas: mente, verdad y conflicto",
      blocks: [
        "Las espadas son el palo más exigente: es donde se concentran los noes. Del Tres al Diez casi todas hablan de dolor, bloqueo o preocupación. Aun así, el [As de Espadas](card:espadas-01) (claridad) y el [Seis de Espadas](card:espadas-06) (pasar página) dicen sí, igual que el Caballero y el Rey.",
        { yesNo: "espadas" },
      ],
    },
    {
      h: "Oros: dinero, cuerpo y lo material",
      blocks: [
        "Los oros responden con los pies en la tierra. La mayoría dicen sí, porque hablan de trabajo que da fruto. El único no es el [Cinco de Oros](card:oros-05) (escasez); el [Dos](card:oros-02), el [Cuatro](card:oros-04) y el [Siete de Oros](card:oros-07) piden hacer malabares, no aferrarse al control o esperar a la cosecha.",
        { yesNo: "oros" },
      ],
    },
    {
      h: "Cuando la respuesta es «quizás»",
      blocks: [
        "Un quizás no es una carta fallida: es una respuesta en sí misma. Suele decir que todavía falta información, que depende de ti o que no es el momento. Antes de volver a preguntar:",
        {
          steps: [
            "Lee el matiz de la carta: ¿te pide esperar, mirar dentro, equilibrar algo?",
            "Revisa la pregunta: ¿era una sola cosa, sobre ti, con un plazo?",
            "Si necesitas contexto, haz una [tirada de tres cartas](blog:tirada-tres-cartas): pasado, presente y futuro te dan la historia que una sola carta no alcanza a contar.",
          ],
        },
        {
          cta: {
            title: "Pregunta a las cartas en Mistique",
            text: "La tirada de sí o no es gratuita: una carta, su respuesta y el matiz para entenderla. Con el plan gratuito tienes una consulta al día.",
            button: "Hacer mi pregunta",
          },
        },
      ],
    },
  ],
  related: ["preguntas-al-tarot", "cartas-invertidas-tarot", "tirada-tres-cartas"],
};

export default post;
