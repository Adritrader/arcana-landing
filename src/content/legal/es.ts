import type { LegalContent } from "./types";

const es: LegalContent = {
  terms: {
    title: "Términos y condiciones",
    description: "Condiciones de uso de Mistique Tarot y de la suscripción Mistique+: cuenta, pagos, renovación, cancelación y desistimiento.",
    intro: [
      "Estos términos regulan el uso de {site} y de la app web {app} (juntos, «Mistique»), que ofrece {company}. Al usar Mistique aceptas estos términos. Léelos con calma: los hemos escrito para que se entiendan.",
    ],
    sections: [
      {
        h: "Qué es Mistique",
        blocks: [
          "Mistique es una app de tarot para el día a día: carta del día, consultas y tiradas, diario, significados de las 78 cartas y barajas históricas. Funciona en el navegador, sin descargar nada.",
          "En la app, las cartas se barajan en nuestro servidor con aleatoriedad criptográfica; en las tiradas gratis de {site}, en tu navegador, también con aleatoriedad criptográfica. Los significados están escritos a mano; no usamos inteligencia artificial para generar las lecturas.",
        ],
      },
      {
        h: "Entretenimiento, no consejo profesional",
        blocks: [
          "Mistique es **entretenimiento y una herramienta de reflexión personal**. Las lecturas no predicen el futuro ni sustituyen el consejo de un profesional médico, psicológico, legal o financiero. No tomes decisiones importantes basándote solo en ellas.",
          "Si estás pasando por un mal momento, habla con alguien de confianza o con un profesional.",
        ],
      },
      {
        h: "Edad mínima",
        blocks: [
          "Para usar Mistique debes tener al menos 16 años. Para contratar Mistique+ debes ser mayor de edad o contar con el permiso de tu madre, padre o tutor legal.",
        ],
      },
      {
        h: "Tu cuenta",
        blocks: [
          "Puedes entrar con Google o con email y contraseña. Cuida tus datos de acceso: lo que se haga desde tu cuenta se entiende hecho por ti. Si crees que alguien ha entrado en ella, [escríbenos](@contact).",
          "Puedes borrar tu cuenta cuando quieras desde la app. Al borrarla eliminamos tus datos (consulta la [política de privacidad](@privacy)) y, si tienes Mistique+, cancelamos también la suscripción.",
        ],
      },
      {
        h: "Plan gratuito y Mistique+",
        blocks: [
          "Mistique es gratis, con algunos límites. **Mistique+** es una suscripción de pago, mensual o anual, que quita esos límites y añade funciones como todas las tiradas, la lectura detallada o las barajas históricas. Lo que incluye cada plan se explica en la app antes de pagar.",
          {
            list: [
              "**Precio.** Verás el precio final, con los impuestos aplicables, antes de confirmar el pago.",
              "**Pago.** Los pagos los procesa Stripe. Nosotros nunca vemos ni guardamos los datos de tu tarjeta.",
              "**Prueba gratuita.** El plan anual puede incluir unos días de prueba gratis para quien no ha tenido antes una suscripción. Si no cancelas antes de que acabe, empieza la suscripción y se cobra el primer periodo. Te lo indicamos al contratar.",
              "**Renovación automática.** La suscripción se renueva al final de cada periodo y se cobra el mismo importe hasta que la canceles.",
              "**Cancelación.** Puedes cancelar cuando quieras desde Tú → Mistique+. Mantienes Mistique+ hasta el final del periodo ya pagado y no se te vuelve a cobrar.",
              "**Cambios de precio.** Si cambiamos el precio, te avisaremos con antelación y el nuevo precio solo se aplicará desde la siguiente renovación. Podrás cancelar antes si no te conviene.",
            ],
          },
        ],
      },
      {
        h: "Derecho de desistimiento",
        blocks: [
          "Si vives en la Unión Europea, tienes **14 días naturales** desde la contratación para desistir de Mistique+ sin dar explicaciones.",
          "Al contratar nos pides que el servicio empiece de inmediato. Por eso, si desistes dentro de ese plazo, te devolvemos lo pagado descontando la parte proporcional al tiempo que ya has disfrutado de Mistique+. Durante la prueba gratuita no se cobra nada.",
          "Para desistir, escríbenos a [{email}](mailto:{email}) desde el email de tu cuenta diciendo que quieres desistir. Te devolveremos el importe en un máximo de 14 días, por el mismo medio de pago.",
        ],
      },
      {
        h: "Uso aceptable",
        blocks: [
          "Te pedimos que uses Mistique con sentido común. En concreto, no puedes:",
          {
            list: [
              "usarlo para fines ilegales o para molestar o suplantar a otras personas;",
              "intentar acceder a cuentas o datos que no son tuyos, o saltarte los límites del plan gratuito;",
              "copiar el contenido de forma masiva, automatizada o para otro servicio;",
              "sobrecargar, atacar o intentar desmontar el servicio o su código.",
            ],
          },
          "Si alguien incumple estas normas de forma grave, podemos suspender o cerrar su cuenta. Si es tu caso, te lo explicaremos y podrás responder.",
        ],
      },
      {
        h: "Propiedad intelectual",
        blocks: [
          "Los textos, el diseño, el código, las barajas originales (Celeste y Clásica), la marca y el logotipo de Mistique son de {company} o se usan con licencia. Puedes usarlos dentro de la app y compartir tus cartas con las herramientas que ofrece, pero no copiarlos ni distribuirlos para otros fines.",
          "Las barajas históricas son reproducciones de obras de dominio público procedentes de la Bibliothèque nationale de France (Gallica) y Wikimedia Commons, recopiladas por Tarotarium.",
          "Lo que escribes en tu diario es tuyo. Solo lo guardamos para enseñártelo a ti.",
        ],
      },
      {
        h: "Disponibilidad y cambios en el servicio",
        blocks: [
          "Trabajamos para que Mistique funcione siempre, pero puede haber interrupciones por mantenimiento, fallos o causas ajenas a nosotros. Iremos mejorando la app y a veces cambiaremos o retiraremos funciones. Si un cambio empeora de forma importante lo que pagas con Mistique+, te avisaremos y podrás cancelar sin coste.",
        ],
      },
      {
        h: "Responsabilidad",
        blocks: [
          "Respondemos de Mistique en los términos que establece la ley. No somos responsables de las decisiones que tomes a partir de las lecturas ni de daños indirectos. Nada de lo que dicen estos términos limita los derechos que te da la ley como consumidor ni nuestra responsabilidad en caso de dolo o culpa grave.",
        ],
      },
      {
        h: "Cambios en estos términos",
        blocks: [
          "Si cambiamos estos términos de forma relevante, te avisaremos en la app o por email antes de que se apliquen. Si no estás de acuerdo, puedes cancelar Mistique+ y borrar tu cuenta.",
        ],
      },
      {
        h: "Ley aplicable y reclamaciones",
        blocks: [
          "Estos términos se rigen por la ley española. Si eres consumidor, conservas la protección de las normas obligatorias de tu país de residencia y puedes acudir a los tribunales de tu domicilio.",
          "Si tienes cualquier problema, escríbenos primero a [{email}](mailto:{email}): casi todo se arregla hablando. También puedes acudir a las autoridades de consumo de tu país.",
        ],
      },
    ],
  },

  privacy: {
    title: "Política de privacidad",
    description: "Qué datos trata Mistique Tarot, para qué, con quién los comparte, cuánto tiempo los guarda y cómo ejercer tus derechos.",
    intro: [
      {
        note: [
          "Solo pedimos lo necesario para que Mistique funcione.",
          "No vendemos tus datos ni los usamos para publicidad.",
          "Tu fecha de nacimiento se queda en tu dispositivo: no la recibimos.",
          "Puedes borrar tu cuenta y tus datos cuando quieras desde la app.",
          "Las cookies de analítica solo se activan si las aceptas.",
        ],
      },
      "Esta política explica cómo tratamos tus datos cuando visitas {site} y cuando usas la app web {app}.",
    ],
    sections: [
      {
        h: "Responsable",
        blocks: [{ owner: true }, "Para cualquier cuestión sobre tus datos, escríbenos a [{email}](mailto:{email})."],
      },
      {
        h: "Qué datos tratamos",
        blocks: [
          {
            list: [
              "**Al visitar la web:** datos técnicos de la conexión (dirección IP, navegador, páginas visitadas). Si aceptas las cookies analíticas, también estadísticas de uso de Google Analytics.",
              "**Al usar la app:** tu email, el nombre que elijas (o el de tu cuenta de Google) y un identificador de usuario; tus preferencias (idioma, zona horaria, baraja); tus tiradas y las preguntas que escribes, las notas del diario y tu estado de ánimo; y tu actividad (racha y estadísticas).",
              "**Tu fecha de nacimiento** se guarda solo en tu dispositivo para calcular tu signo y tus cartas de nacimiento. No llega a nuestros servidores.",
              "**Si contratas Mistique+:** Stripe trata tus datos de pago. Nosotros solo recibimos el identificador de cliente, el plan, su estado y sus fechas, nunca tu tarjeta.",
              "**Si te apuntas a la newsletter:** tu email, el idioma, la fecha y la prueba de tu consentimiento.",
              "**Si nos escribes:** tu email, tu nombre y lo que nos cuentes, también las opiniones que envías desde la app.",
            ],
          },
        ],
      },
      {
        h: "Para qué los usamos y con qué base legal",
        blocks: [
          {
            table: [
              ["Finalidad", "Base legal"],
              ["Darte el servicio y gestionar tu cuenta", "Ejecución del contrato (art. 6.1.b RGPD)"],
              ["Cobrar Mistique+ y cumplir las obligaciones fiscales y contables", "Contrato y obligación legal (art. 6.1.b y c)"],
              ["Medir el uso de la web con cookies analíticas", "Tu consentimiento (art. 6.1.a)"],
              ["Estadísticas agregadas de uso de la app, seguridad y prevención de abusos", "Interés legítimo en mejorar y proteger el servicio (art. 6.1.f)"],
              ["Enviarte la newsletter", "Tu consentimiento (art. 6.1.a)"],
              ["Responder a tus mensajes", "Tu solicitud y nuestro interés legítimo en atenderte (art. 6.1.f)"],
            ],
          },
          "No tomamos decisiones automatizadas que te afecten de forma significativa ni elaboramos perfiles con fines publicitarios. Tu carta del día sale al azar; no depende de tus datos.",
        ],
      },
      {
        h: "Con quién los compartimos",
        blocks: [
          "Para que Mistique funcione nos apoyamos en estos proveedores, que tratan los datos por encargo nuestro y con contratos que los protegen:",
          {
            list: [
              "**Google** (Firebase: inicio de sesión, base de datos y servidores; Google Analytics y Google Tag Manager).",
              "**Stripe** (pagos de Mistique+).",
              "**Vercel** (alojamiento de la web y de la app).",
              "**PostHog** (estadísticas de uso de la app, con servidores en la Unión Europea).",
            ],
          },
          "Además, comunicaremos datos a las autoridades cuando una ley nos obligue. Nunca vendemos tus datos.",
        ],
      },
      {
        h: "Transferencias internacionales",
        blocks: [
          "Algunos de estos proveedores tienen sede en Estados Unidos o pueden acceder a los datos desde allí. En esos casos, la transferencia está amparada por el Marco de Privacidad de Datos UE-EE. UU. o por las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
        ],
      },
      {
        h: "Cuánto tiempo los guardamos",
        blocks: [
          {
            list: [
              "**Cuenta y contenido:** mientras tengas la cuenta. Al borrarla, eliminamos tus datos; las copias de seguridad se renuevan periódicamente.",
              "**Datos de facturación:** el tiempo que exige la ley (en España, hasta seis años).",
              "**Newsletter:** hasta que te des de baja.",
              "**Mensajes:** el tiempo necesario para atenderte y, después, mientras puedan derivarse responsabilidades.",
              "**Cookies:** lo que indica la [política de cookies](@cookies).",
            ],
          },
        ],
      },
      {
        h: "Tus derechos",
        blocks: [
          "Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, llevártelos a otro servicio (portabilidad), limitar su uso u oponerte a él, y retirar cuando quieras el consentimiento que nos hayas dado, sin que eso afecte a lo anterior.",
          "Escríbenos a [{email}](mailto:{email}) desde el email de tu cuenta o indicando cómo identificarte. Te responderemos en el plazo máximo de un mes. Muchas cosas puedes hacerlas tú desde la app, como corregir tu nombre o borrar tu cuenta.",
          "Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos ([aepd.es](https://www.aepd.es)) o ante la autoridad de tu país.",
        ],
      },
      {
        h: "Menores",
        blocks: [
          "Mistique no está dirigido a menores de 16 años. Si descubrimos que hemos recibido datos de alguien menor de esa edad sin el permiso de sus padres, los borraremos.",
        ],
      },
      {
        h: "Seguridad",
        blocks: [
          "Todas las conexiones van cifradas (HTTPS). Las reglas de nuestra base de datos impiden que otras personas vean tus tiradas o tu diario, y los pagos los procesa Stripe, que cumple el estándar PCI-DSS.",
        ],
      },
      {
        h: "Cambios en esta política",
        blocks: [
          "Si la cambiamos de forma relevante, te avisaremos en la app o por email. La fecha de la última actualización está al principio de esta página.",
        ],
      },
    ],
  },

  cookies: {
    title: "Política de cookies",
    description: "Qué cookies y almacenamiento local usan la web y la app de Mistique Tarot, para qué sirven y cómo cambiar tus preferencias.",
    intro: [
      "Las cookies son pequeños archivos que una web guarda en tu navegador. Hay tecnologías parecidas, como el almacenamiento local, que sirven para lo mismo. Aquí te contamos cuáles usamos y cómo decidir sobre ellas.",
    ],
    sections: [
      {
        h: "Las que usamos en esta web",
        blocks: [
          {
            table: [
              ["Nombre", "Quién", "Para qué", "Duración", "Tipo"],
              ["mistique_consent", "Mistique", "Guardar lo que eliges sobre las cookies", "12 meses", "Necesaria"],
              ["mistique_lang (almacenamiento local)", "Mistique", "Recordar tu idioma", "Hasta que lo borres", "Necesaria"],
              ["mistique_daily (almacenamiento local)", "Mistique", "Recordar tu carta del día de las tiradas gratis", "Hasta el día siguiente o hasta que lo borres", "Necesaria"],
              ["_ga", "Google Analytics", "Distinguir visitantes de forma anónima", "2 años", "Analítica"],
              ["_ga_<ID>", "Google Analytics", "Mantener el estado de la visita", "2 años", "Analítica"],
            ],
          },
          "Las analíticas solo se instalan si las aceptas. Mientras no lo hagas, Google Tag Manager funciona sin cookies de analítica (modo de consentimiento de Google).",
        ],
      },
      {
        h: "Las que usamos en la app",
        blocks: [
          {
            table: [
              ["Nombre", "Quién", "Para qué", "Duración", "Tipo"],
              ["Sesión de Firebase (almacenamiento local)", "Google Firebase", "Mantener tu sesión iniciada", "Hasta que cierres sesión", "Necesaria"],
              ["Preferencias (almacenamiento local)", "Mistique", "Idioma, ajustes y fecha de nacimiento, solo en tu dispositivo", "Hasta que lo borres", "Necesaria"],
              ["_ga, _ga_<ID>", "Google Analytics", "Estadísticas de uso", "2 años", "Analítica"],
              ["ph_*", "PostHog", "Estadísticas de uso", "1 año", "Analítica"],
            ],
          },
          "Cuando pagas Mistique+ te llevamos a la página segura de Stripe, que usa sus propias cookies para procesar el pago y prevenir el fraude.",
        ],
      },
      {
        h: "Cookies de terceros",
        blocks: [
          "Google, Stripe y PostHog explican sus cookies en sus propias políticas: [Google](https://policies.google.com/technologies/cookies), [Stripe](https://stripe.com/cookies-policy/legal) y [PostHog](https://posthog.com/privacy).",
        ],
      },
      {
        h: "Cómo cambiar tus preferencias",
        blocks: [
          "Puedes aceptar, rechazar o configurar las cookies cuando quieras con el botón de esta página o con «Configurar cookies», al pie de cada página. Retirar el consentimiento no afecta a lo que ya se hubiera tratado antes.",
          { cookieButton: true },
          "También puedes borrar o bloquear las cookies desde tu navegador: [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) y [Edge](https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09). Si bloqueas las necesarias, puede que algunas partes no funcionen.",
        ],
      },
      {
        h: "Cuánto dura tu elección",
        blocks: [
          "Guardamos tu elección durante 12 meses. Pasado ese tiempo, o si cambiamos las cookies que usamos, te volveremos a preguntar.",
        ],
      },
    ],
  },

  legal: {
    title: "Aviso legal",
    description: "Datos del titular de Mistique Tarot y condiciones de uso de este sitio web.",
    intro: [
      "En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de {site}.",
    ],
    sections: [
      {
        h: "Titular",
        blocks: [{ owner: true }],
      },
      {
        h: "Objeto",
        blocks: [
          "Este sitio web presenta {brand} y da acceso a su app web, {app}. El uso de la app y de la suscripción Mistique+ se rige por los [términos y condiciones](@terms).",
        ],
      },
      {
        h: "Uso del sitio",
        blocks: [
          "Al navegar por este sitio te comprometes a usarlo de forma lícita y respetuosa, sin dañar su funcionamiento ni los derechos de terceros.",
        ],
      },
      {
        h: "Propiedad intelectual e industrial",
        blocks: [
          "Los textos, el diseño, el código, la marca y el logotipo de este sitio son de {company} o se usan con licencia. Queda prohibida su reproducción o distribución sin permiso, salvo para uso personal. Las barajas históricas que se muestran son reproducciones de obras de dominio público (Bibliothèque nationale de France, Wikimedia Commons, Tarotarium).",
        ],
      },
      {
        h: "Enlaces",
        blocks: [
          "Este sitio puede incluir enlaces a webs de terceros. No controlamos su contenido ni respondemos de él.",
        ],
      },
      {
        h: "Responsabilidad",
        blocks: [
          "El contenido de este sitio es informativo y de entretenimiento. Ponemos cuidado en que sea correcto y esté disponible, pero no podemos garantizar que no haya errores o interrupciones.",
        ],
      },
      {
        h: "Datos personales y cookies",
        blocks: [
          "Cómo tratamos tus datos se explica en la [política de privacidad](@privacy), y las cookies, en la [política de cookies](@cookies).",
        ],
      },
      {
        h: "Ley aplicable",
        blocks: [
          "Este aviso legal se rige por la ley española. Para cualquier duda, escríbenos a [{email}](mailto:{email}).",
        ],
      },
    ],
  },
};

export default es;
