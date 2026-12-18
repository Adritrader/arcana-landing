import type { Post } from "../types";

const post: Post = {
  slug: "tirada-tres-cartas",
  lang: "es",
  title: "Tirada de tres cartas: pasado, presente y futuro (y cómo leerla)",
  metaTitle: "Tirada de tres cartas: pasado, presente y futuro",
  description:
    "Cómo hacer y leer la tirada de tres cartas del tarot: qué significa cada posición, cómo unir las cartas en una historia, un ejemplo y variantes para el amor.",
  excerpt:
    "La tirada clásica para entender el arco de una situación. Qué cuenta cada posición, cómo unir tres cartas en una sola historia y los errores que conviene evitar.",
  keywords: ["tirada de tres cartas", "tarot pasado presente futuro", "tirada de tarot de 3 cartas", "cómo leer el tarot"],
  cover: "m10",
  published: "2026-12-16",
  updated: "2026-12-18",
  intro: [
    "Si una carta te da una respuesta, tres te cuentan una historia. La tirada de pasado, presente y futuro es la más usada del tarot porque cabe en un minuto y, aun así, te enseña de dónde viene una situación, en qué punto está y hacia dónde se mueve.",
    "Es también la mejor manera de aprender a leer: obliga a mirar cada carta en su posición y a unirlas entre sí, que es justo lo que hace una lectura de verdad.",
  ],
  sections: [
    {
      h: "Las tres posiciones",
      blocks: [
        "Cada carta se lee según el lugar que ocupa. La misma carta no dice lo mismo en el pasado que en el futuro:",
        {
          table: [
            ["Posición", "Qué cuenta", "Pregúntate"],
            ["1 · Pasado", "Lo que te ha traído hasta aquí", "¿Qué decisión, persona o hecho explica cómo empezó esto?"],
            ["2 · Presente", "Lo que ocurre ahora", "¿Qué está en juego hoy? ¿Qué depende de ti?"],
            ["3 · Futuro", "Hacia dónde se mueve", "Si nada cambia, ¿adónde lleva este camino?"],
          ],
        },
        "Ojo con la tercera: el futuro del tarot es una tendencia, no una sentencia. Te muestra hacia dónde va la energía si sigues igual, y por eso te deja margen para cambiarla.",
      ],
    },
    {
      h: "Cómo hacerla, paso a paso",
      blocks: [
        {
          steps: [
            "**Piensa en una situación concreta.** «Mi relación con mi hermana» o «el cambio de trabajo» funcionan mejor que «mi vida».",
            "**Baraja con la pregunta en mente** y saca tres cartas. Colócalas de izquierda a derecha: pasado, presente y futuro.",
            "**Lee cada carta en su posición**, primero por separado: sus palabras clave y lo que te sugiere la imagen.",
            "**Únelas en una frase**: «Vengo de…, ahora estoy en…, y esto va hacia…». Si la frase tiene sentido, ya tienes tu lectura.",
            "**Anótala.** Releer tus tiradas al cabo de unas semanas es la forma más rápida de aprender.",
          ],
        },
      ],
    },
    {
      h: "Cómo unir las cartas en una historia",
      blocks: [
        "Lo que diferencia una buena lectura de una lista de significados es mirar las tres cartas a la vez. Fíjate en estas pistas:",
        {
          list: [
            "**Cuántos arcanos mayores salen.** Si hay dos o tres, la situación toca un tema de fondo, no un asunto pasajero. Tienes los 22 explicados en [los arcanos mayores y su significado](blog:arcanos-mayores-significado).",
            "**Qué palo domina.** Bastos habla de acción y proyectos; copas, de emociones; espadas, de la mente y los conflictos; oros, de dinero y de lo material.",
            "**Cuántas salen invertidas.** Varias cartas del revés suelen indicar algo bloqueado o que se vive por dentro.",
            "**Cómo cambia la energía de una carta a otra.** Si el pasado es duro y el futuro luminoso, la historia es de recuperación. Si ocurre al revés, la tirada te avisa a tiempo.",
          ],
        },
        "En Mistique, la lectura de conjunto hace este trabajo contigo: se fija en los arcanos mayores, el palo dominante, las cartas invertidas, las figuras y los ases, y cierra con la carta del resultado.",
      ],
    },
    {
      h: "Un ejemplo",
      blocks: [
        "Imagina que preguntas por un proyecto que se te atascó hace meses y salen estas tres cartas:",
        {
          table: [
            ["Posición", "Carta", "Lectura"],
            ["Pasado", "[Cinco de Copas](card:copas-05)", "Una decepción: miraste lo que se perdió y dejaste de ver lo que quedaba en pie."],
            ["Presente", "[La Estrella](card:m17)", "La calma después de la tormenta. Vuelve la esperanza y, con ella, las ganas."],
            ["Futuro", "[Seis de Bastos](card:bastos-06)", "Victoria y reconocimiento. Si retomas el proyecto, puede salir adelante y verse."],
          ],
        },
        "Unidas, cuentan una historia de recuperación: «Me frenó una decepción, ahora vuelvo a tener esperanza y, si sigo, el proyecto puede salir bien». Un arcano mayor en el centro (La Estrella) dice que el cambio importante está ocurriendo ahora, dentro de ti.",
      ],
    },
    {
      h: "Variantes con tres cartas",
      blocks: [
        "El formato de tres cartas admite otras posiciones según lo que quieras saber:",
        {
          list: [
            "**Mente, cuerpo, espíritu**: tus pensamientos, tu energía física y tu conexión interior. Un chequeo rápido de cómo estás.",
            "**Situación, obstáculo, consejo**: qué pasa, qué lo complica y qué puedes hacer.",
            "**Tú, la otra persona, la relación**: para preguntas de pareja o de amistad. Si quieres ir más allá, la tirada del corazón de cinco cartas añade el obstáculo y el potencial del vínculo.",
          ],
        },
        "Y si tu pregunta se responde con un sí o un no, quizá te baste una sola carta: lo explicamos en [tarot sí o no](blog:tarot-si-o-no). Para formular bien la pregunta, con ejemplos por temas, mira [qué preguntar al tarot](blog:preguntas-al-tarot).",
      ],
    },
    {
      h: "Errores que conviene evitar",
      blocks: [
        {
          list: [
            "**Repetir la tirada hasta que te guste.** La primera es la que cuenta; repetirla solo añade ruido.",
            "**Leer el futuro como algo inevitable.** Es la dirección actual, no un destino cerrado.",
            "**Preguntar en general.** Cuanto más concreta es la situación, más clara es la historia.",
            "**Quedarte con una carta y olvidar las otras dos.** El sentido está en cómo se relacionan.",
          ],
        },
        {
          cta: {
            title: "Haz tu tirada de tres cartas",
            text: "En Mistique, la tirada de pasado, presente y futuro es gratuita, igual que la de mente, cuerpo y espíritu y la del corazón. La app baraja por ti y te ayuda a leer el conjunto.",
            button: "Hacer la tirada",
          },
        },
      ],
    },
  ],
  related: ["preguntas-al-tarot", "tarot-para-principiantes", "tarot-si-o-no"],
};

export default post;
