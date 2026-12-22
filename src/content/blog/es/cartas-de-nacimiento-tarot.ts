import type { Post } from "../types";

const post: Post = {
  slug: "cartas-de-nacimiento-tarot",
  lang: "es",
  title: "Cartas de nacimiento del tarot: cómo calcular las tuyas y tu carta del año",
  metaTitle: "Cartas de nacimiento del tarot: cómo calcularlas",
  description:
    "Calcula tus cartas de nacimiento del tarot con tu fecha: la de personalidad y la del alma, todas las parejas posibles y cómo sacar tu carta del año.",
  excerpt:
    "Suma tu fecha de nacimiento y descubre los arcanos mayores que te acompañan toda la vida. El cálculo paso a paso, las parejas posibles y tu carta del año.",
  keywords: ["cartas de nacimiento tarot", "carta de nacimiento tarot", "arcano de nacimiento", "carta del año tarot", "tarot fecha de nacimiento"],
  cover: "m19",
  published: "2026-12-22",
  updated: "2026-12-22",
  intro: [
    "Las cartas de nacimiento del tarot son los arcanos mayores que salen de sumar tu fecha de nacimiento: día, mes y año. Casi siempre son dos, la carta de tu personalidad y la de tu alma, y no cambian en toda tu vida. El método se hizo popular con los libros de Mary K. Greer y es el que usa Mistique.",
    "Aquí tienes el cálculo paso a paso, con ejemplos, todas las combinaciones posibles y cómo sacar, con la misma cuenta, tu carta del año.",
  ],
  sections: [
    {
      h: "Cómo calcular tus cartas de nacimiento",
      blocks: [
        {
          steps: [
            "**Suma tu día, mes y año de nacimiento** como números enteros. Si naciste el 13 de agosto de 1997: 13 + 8 + 1997 = 2018.",
            "**Suma las cifras del resultado**: 2 + 0 + 1 + 8 = 11.",
            "**Si pasa de 22, vuelve a sumar sus cifras** hasta que quede en 22 o menos.",
            "**Ese número es tu carta de personalidad**, el arcano mayor que lo lleva. El 11 es [la Justicia](card:m11).",
            "**Si tiene dos cifras, súmalas** y sale tu carta del alma: 1 + 1 = 2, [la Sacerdotisa](card:m02).",
          ],
        },
        "Si el número ya es de una cifra, del 1 al 9, tu carta de personalidad y la de tu alma son la misma: una sola carta, que pesa el doble.",
        {
          note: [
            "**En resumen:** día + mes + año → suma de cifras hasta 22 o menos → carta de personalidad → suma de sus cifras → carta del alma.",
          ],
        },
      ],
    },
    {
      h: "Los casos especiales: el 19 y el 22",
      blocks: [
        {
          list: [
            "**Si sale 19, tienes tres cartas**: [el Sol](card:m19) (19), [la Rueda de la Fortuna](card:m10) (1 + 9 = 10) y [el Mago](card:m01) (1 + 0 = 1). Le pasa, por ejemplo, a quien nació el 1 de noviembre de 1960: 1 + 11 + 1960 = 1972, y 1 + 9 + 7 + 2 = 19.",
            "**Si sale 22, la carta es [el Loco](card:m00)**, que en el tarot es el 0, y su pareja es [el Emperador](card:m04) (2 + 2 = 4). Por ejemplo, el 1 de enero de 1991: 1 + 1 + 1991 = 1993, y 1 + 9 + 9 + 3 = 22.",
          ],
        },
        "**Suma los números enteros, no cifra a cifra.** Algunas webs suman la fecha cifra por cifra. La carta del alma sale igual, pero la de personalidad puede cambiar: para el 5 de mayo de 2005, la suma entera da 8 y la de cifras, 17. Mistique sigue el método de Greer, con el día, el mes y el año enteros.",
      ],
    },
    {
      h: "Todas las parejas posibles",
      blocks: [
        {
          table: [
            ["Número", "Personalidad", "Alma"],
            ["1 a 9", "La misma carta", "La misma carta"],
            ["10", "[La Rueda de la Fortuna](card:m10)", "[El Mago](card:m01)"],
            ["11", "[La Justicia](card:m11)", "[La Sacerdotisa](card:m02)"],
            ["12", "[El Colgado](card:m12)", "[La Emperatriz](card:m03)"],
            ["13", "[La Muerte](card:m13)", "[El Emperador](card:m04)"],
            ["14", "[La Templanza](card:m14)", "[El Hierofante](card:m05)"],
            ["15", "[El Diablo](card:m15)", "[Los Enamorados](card:m06)"],
            ["16", "[La Torre](card:m16)", "[El Carro](card:m07)"],
            ["17", "[La Estrella](card:m17)", "[La Fuerza](card:m08)"],
            ["18", "[La Luna](card:m18)", "[El Ermitaño](card:m09)"],
            ["19", "[El Sol](card:m19) y [la Rueda de la Fortuna](card:m10)", "[El Mago](card:m01)"],
            ["20", "[El Juicio](card:m20)", "[La Sacerdotisa](card:m02)"],
            ["21", "[El Mundo](card:m21)", "[La Emperatriz](card:m03)"],
            ["22", "[El Loco](card:m00)", "[El Emperador](card:m04)"],
          ],
        },
        "La carta del alma siempre está entre el 1 y el 9, así que las parejas forman familias: el 1, el 10 y el 19 comparten el impulso del Mago; el 2, el 11 y el 20, la intuición de la Sacerdotisa.",
        "Mistique usa la numeración de la Rider-Waite-Smith, con la Fuerza en el 8 y la Justicia en el 11. En las barajas de Marsella están al revés: lo explicamos en [tarot de Marsella o Rider-Waite](blog:tarot-marsella-rider-waite).",
      ],
    },
    {
      h: "Qué dice tu carta del alma",
      blocks: [
        "La carta del alma es la que te acompaña de fondo; la de personalidad, la forma en que la vives hacia fuera. Léelas como un espejo para pensar en ti, no como un destino escrito. Estas son las nueve cartas del alma, con sus palabras clave en Mistique:",
        {
          cards: [
            ["m01", "Haces que las cosas pasen. Tu reto es poner tu talento al servicio de una intención y no dispersarte."],
            ["m02", "Sabes más de lo que dices. Tu fuerza está en la intuición y en escucharte antes de actuar."],
            ["m03", "Creas y cuidas. Haces crecer lo que tocas, empezando por ti."],
            ["m04", "Necesitas orden para sentirte libre, y construyes estructuras que sostienen a otros."],
            ["m05", "Aprendes y enseñas. Buscas un sentido y un lugar al que pertenecer."],
            ["m06", "Tu vida se mueve por elecciones y vínculos. Elegir según tus valores es tu aprendizaje."],
            ["m07", "Avanzas con determinación. Tu reto es llevar las riendas sin forzar el camino."],
            ["m08", "Tu fuerza es tranquila: coraje con compasión y temple ante lo que asusta."],
            ["m09", "Necesitas silencio para encontrar tus respuestas, y después las compartes."],
          ],
        },
        "Si tu número tiene dos cifras, la carta de personalidad colorea la del alma. Un 17 vive la Fuerza desde la esperanza de [la Estrella](card:m17); un 11 vive la Sacerdotisa desde la verdad de [la Justicia](card:m11).",
      ],
    },
    {
      h: "Tu carta del año",
      blocks: [
        "Con la misma cuenta, cambiando tu año de nacimiento por el año en curso, sale tu carta del año: el tema que te acompaña durante ese año. Se toma solo la primera carta.",
        "Para alguien nacido un 13 de agosto, en 2027: 13 + 8 + 2027 = 2048, y 2 + 0 + 4 + 8 = 14, [la Templanza](card:m14). Un año para buscar el equilibrio y tener paciencia.",
        "Es un buen ejercicio para enero: anota tu carta del año en tu diario y vuelve a ella cada pocos meses. Si quieres saber cómo leer una carta suelta, mira [la carta del día](blog:carta-del-dia-tarot): el método es el mismo.",
      ],
    },
    {
      h: "No es lo mismo que la carta de tu signo",
      blocks: [
        "Tu signo del zodiaco también tiene un arcano mayor, pero sale de la astrología, no de los números. Según la Golden Dawn, Aries es [el Emperador](card:m04), Leo es [la Fuerza](card:m08) y Libra, [la Justicia](card:m11). Puedes tener un 17 de nacimiento y ser de Aries: son dos miradas distintas que se complementan.",
        "En Mistique, «Tu cielo» calcula tus cartas de nacimiento y tu carta del año cuando añades tu fecha de nacimiento. La fecha se guarda en tu cuenta y puedes borrarla cuando quieras.",
        {
          cta: {
            title: "Descubre tus cartas de nacimiento",
            text: "Con Mistique+, «Tu cielo» calcula tus cartas de nacimiento y tu carta del año. El plan anual empieza con 7 días gratis si es tu primera suscripción.",
            button: "Ver mis cartas",
          },
        },
      ],
    },
  ],
  related: ["arcanos-mayores-significado", "carta-del-dia-tarot", "tarot-marsella-rider-waite"],
};

export default post;
