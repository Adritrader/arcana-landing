import type { Post } from "../types";

const post: Post = {
  slug: "questions-a-poser-au-tarot",
  lang: "fr",
  title: "Quelles questions poser au tarot : comment les formuler (avec exemples)",
  metaTitle: "Questions à poser au tarot : exemples et conseils",
  description:
    "Comment formuler vos questions au tarot : cinq règles, des exemples sur l'amour, le travail, l'argent et le bien-être, et les questions à éviter.",
  excerpt:
    "Une lecture n'est jamais plus claire que sa question. Cinq règles pour la formuler, des exemples par thème (amour, travail, argent, bien-être) et les questions à éviter.",
  keywords: ["questions à poser au tarot", "question tarot", "comment poser une question au tarot", "questions amour tarot"],
  cover: "m02",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "La meilleure question pour le tarot est ouverte, parle de vous et comporte un délai. « Que puis-je faire ce mois-ci pour prendre soin de ma relation ? » fonctionne bien mieux que « Cette personne m'aime-t-elle ? ».",
    "Une lecture n'est jamais plus claire que sa question. Voici cinq règles pour la formuler, des exemples par thème prêts à l'emploi et les questions à éviter.",
    {
      note: [
        "Demandez **ce que vous pouvez faire**, pas seulement ce qui va arriver.",
        "**Un thème et un délai :** les prochaines semaines, ce mois-ci, les 3 prochains mois ou cette année.",
        "**Une seule fois :** reposer la question jusqu'à obtenir une autre carte annule la réponse.",
      ],
    },
  ],
  sections: [
    {
      h: "Cinq règles pour une bonne question",
      blocks: [
        {
          steps: [
            "**Choisissez le type de question.** Les questions ouvertes (« que… ? », « comment… ? ») donnent plus d'informations et servent à comprendre une situation. Les questions oui ou non servent à trancher vite entre deux chemins : voyez comment elles fonctionnent dans [le tarot oui ou non](blog:tarot-oui-non).",
            "**Parlez de vous.** Le tarot parle de votre part de l'histoire. « Que dois-je comprendre de cette relation ? » fonctionne mieux que « Que pense cette personne de moi ? ».",
            "**Donnez-lui un délai.** « Que puis-je faire ce trimestre pour faire avancer mon projet ? » donne une lecture plus utile qu'une question sans horizon.",
            "**Un thème à la fois.** « Je change de travail et de ville ? », ce sont deux questions. Posez-les séparément.",
            "**Demandez une seule fois.** Si la réponse ne vous plaît pas, ne refaites pas le tirage : relisez-le calmement, ou attendez quelques jours et posez une autre question.",
          ],
        },
        {
          table: [
            ["Au lieu de…", "Plutôt"],
            ["Cette personne m'aime-t-elle ?", "Que puis-je apporter à cette relation maintenant ?"],
            ["Est-ce que tout ira bien ?", "Qu'est-ce qui m'aiderait à avancer dans mon travail ce mois-ci ?"],
            ["Cette personne va-t-elle revenir ?", "Que dois-je comprendre de ce qui s'est passé pour aller de l'avant ?"],
            ["Aurai-je de l'argent ?", "Quelle attitude adopter avec l'argent cette année ?"],
          ],
        },
      ],
    },
    {
      h: "Exemples de questions par thème",
      blocks: [
        "Utilisez-les telles quelles ou adaptez-les à votre situation. Elles parlent toutes de vous et peuvent être précisées avec un délai.",
        { h3: "Amour" },
        {
          list: [
            "Que puis-je apporter à cette relation en ce moment ?",
            "Qu'est-ce qui m'empêche de m'ouvrir à une nouvelle personne ?",
            "Que dois-je comprendre de ma dernière relation pour ne pas la répéter ?",
            "Comment prendre soin du lien avec mon ou ma partenaire ce mois-ci ?",
          ],
        },
        { h3: "Travail" },
        {
          list: [
            "Qu'est-ce qui me freine pour demander le changement que je veux ?",
            "Que puis-je faire dans les 3 prochains mois pour faire avancer mon projet ?",
            "Que dois-je prendre en compte avant d'accepter cette offre ?",
            "Où est ma force dans cette équipe ?",
          ],
        },
        { h3: "Argent" },
        {
          list: [
            "Quelle habitude m'aiderait à mettre de l'ordre dans mes finances cette année ?",
            "Quelle attitude adopter avec l'argent ce mois-ci ?",
            "Que ne vois-je pas dans cette décision financière ?",
          ],
        },
        { h3: "Bien-être" },
        {
          list: [
            "Qu'est-ce qui me prend mon énergie ces derniers temps ?",
            "Quel petit changement m'aiderait à me sentir mieux ce mois-ci ?",
            "Que dois-je lâcher pour vivre plus sereinement ?",
          ],
        },
        { h3: "Pour vous, sans thème précis" },
        {
          list: [
            "Que dois-je savoir aujourd'hui ?",
            "Quelle énergie m'accompagne cette semaine ?",
            "Quelle leçon m'apporte cette période ?",
          ],
        },
      ],
    },
    {
      h: "Comment se passe une consultation dans Mistique",
      blocks: [
        "Dans Mistique, une consultation commence comme ce guide : vous choisissez le thème (amour, travail, argent, bien-être, « mon avenir » ou oui ou non), vous écrivez votre question et vous choisissez un délai (les prochaines semaines, ce mois-ci, les 3 prochains mois ou cette année). L'application choisit le tirage le plus adapté au thème :",
        {
          table: [
            ["Thème", "Tirage", "Cartes"],
            ["Amour", "Tirage du cœur : vous, l'autre, le lien, l'obstacle et le potentiel", "5"],
            ["Travail et argent", "Le chemin : où vous en êtes, ce qui vous freine, ce qui vous aide et ce qui vient", "4"],
            ["Bien-être", "Esprit, corps, âme", "3"],
            ["Mon avenir", "Passé, présent, futur", "3"],
            ["Oui ou non", "Une carte, une réponse", "1"],
          ],
        },
        "En révélant les cartes, vous recevez la lecture de chacune selon le thème (en amour, sa signification en amour ; pour le travail et l'argent, au travail) et la tendance du tirage : favorable, défavorable ou réponse encore ouverte. L'offre gratuite comprend une consultation par jour ; avec Mistique+, elles sont illimitées.",
      ],
    },
    {
      h: "Les questions à éviter",
      blocks: [
        {
          list: [
            "**Sur la vie privée des autres.** « Cette personne me trompe-t-elle ? » ou « Que fait cette personne en ce moment ? » placent l'attention là où vous ne pouvez pas agir. Reformulez : « De quoi ai-je besoin pour avoir confiance dans cette relation ? ».",
            "**Celles qui cherchent une date précise.** Le tarot parle de tendances et de rythmes, pas de jours du calendrier.",
            "**Celles qui attendent que la carte décide à votre place** pour la santé, l'argent ou les questions juridiques. Le tarot vous aide à mettre de l'ordre dans ce que vous ressentez ; pour décider, consultez un professionnel.",
            "**La même question, encore et encore.** Si vous cherchez une autre réponse, c'est souvent d'une autre question que vous avez besoin.",
            "**Deux questions en une.** Séparez les thèmes et faites une consultation pour chacun.",
          ],
        },
      ],
    },
    {
      h: "Avant de demander : une minute",
      blocks: [
        {
          steps: [
            "**Respirez** et pensez à la situation, pas à la réponse que vous voulez entendre.",
            "**Écrivez la question.** Si elle ne tient pas sur une ligne, il y en a sans doute deux.",
            "**Relisez-la :** parle-t-elle de vous ? A-t-elle un délai ? Porte-t-elle sur un seul thème ?",
            "**Mélangez ou touchez l'écran** et acceptez la première réponse.",
          ],
        },
        "Et si vous voulez vous exercer avec quelque chose de plus simple, commencez par [la carte du jour](blog:carte-du-jour-tarot) : pas besoin de question, juste d'une minute le matin.",
        {
          cta: {
            title: "Faites votre consultation du jour",
            text: "Choisissez un thème et un délai, écrivez votre question et découvrez ce que les cartes vous disent. Une question par jour est gratuite.",
            button: "Poser ma question",
          },
        },
      ],
    },
  ],
  related: ["tarot-oui-non", "tirage-3-cartes", "tarot-debutant"],
};

export default post;
