import type { Post } from "../types";

const post: Post = {
  slug: "tarot-debutant",
  lang: "fr",
  title: "Tarot pour débutants : comment commencer à lire les cartes",
  metaTitle: "Tarot pour débutants : par où commencer",
  description:
    "Débuter au tarot en partant de zéro : ce que contient le jeu, un plan sur quatre semaines pour apprendre les cartes, votre premier tirage et les erreurs.",
  excerpt:
    "En partant de zéro et sans apprendre par cœur : ce que contient un jeu, un plan sur quatre semaines pour apprendre les 78 cartes, votre premier tirage et les erreurs à éviter.",
  keywords: ["tarot débutant", "apprendre le tarot", "comment lire le tarot", "débuter au tarot"],
  cover: "m05",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "Pour commencer le tarot, vous n'avez besoin ni d'un don ni d'apprendre 78 significations par cœur. Il suffit de comprendre comment le jeu est organisé, de tirer une carte par jour et de vous exercer avec de petits tirages.",
    "Ce guide part de zéro : ce qu'il vous faut, ce que contient un jeu, un plan sur quatre semaines pour découvrir les cartes, comment faire votre premier tirage et les erreurs typiques des débuts.",
    {
      note: [
        "Un jeu compte **78 cartes** : 22 arcanes majeurs et 56 mineurs répartis en quatre couleurs.",
        "Commencez par **une carte par jour** : c'est la façon la plus rapide et la plus douce d'apprendre.",
        "Votre premier tirage : **trois cartes**, passé, présent et futur.",
      ],
    },
  ],
  sections: [
    {
      h: "Ce qu'il vous faut pour commencer",
      blocks: [
        "Un jeu, un endroit où noter ce que les cartes vous suggèrent et quelques minutes par jour. Rien de plus.",
        {
          list: [
            "**Un jeu.** Si vous en achetez un, le Rider-Waite-Smith est le plus utilisé pour apprendre : ses 78 cartes ont des scènes illustrées, arcanes mineurs compris, et la plupart des livres et des sites s'appuient sur lui. Le Tarot de Marseille, très répandu en France, est magnifique mais plus exigeant au début, car ses arcanes mineurs numérotés n'ont pas de scènes. Si vous préférez commencer sur votre téléphone, Mistique vous offre gratuitement la carte du jour et une question par jour avec les 5 tirages de base, et chaque carte vous explique sa signification et son conseil.",
            "**Un journal.** Un carnet ou le journal de Mistique (jusqu'à 15 notes avec l'offre gratuite). Noter quelle carte est sortie et ce qui s'est passé ce jour-là, c'est ce qui transforme la pratique en apprentissage.",
            "**De la régularité.** Mieux vaut cinq minutes chaque jour que deux heures le dimanche.",
          ],
        },
        { h3: "Faut-il avoir un don ?" },
        "Non. Le tarot se lit avec des symboles qui s'apprennent et avec votre intuition, qui s'affine avec la pratique. Au début, vous vous appuierez sur les mots-clés de chaque carte ; avec le temps, les images vous parleront d'elles-mêmes.",
      ],
    },
    {
      h: "Comment le jeu est organisé",
      blocks: [
        "Les 78 cartes se divisent en deux groupes, et comprendre cette division, c'est la moitié de l'apprentissage :",
        {
          list: [
            "**Les 22 arcanes majeurs**, numérotés de 0 (Le Mat) à XXI (Le Monde). Ils parlent des grands thèmes : débuts, crises, amour, changements, fins. Quand ils apparaissent, la lecture prend du poids. Vous les trouverez tous dans [le guide des arcanes majeurs](blog:arcanes-majeurs-signification).",
            "**Les 56 arcanes mineurs**, en quatre couleurs de 14 cartes. Ils parlent du quotidien et se comprennent avec une clé très simple : la couleur donne le terrain et le nombre donne le moment. Nous l'expliquons dans [le guide des arcanes mineurs](blog:arcanes-mineurs).",
          ],
        },
        {
          table: [
            ["Couleur", "Élément", "De quoi elle parle"],
            ["Bâtons", "Feu", "Action, passion et projets"],
            ["Coupes", "Eau", "Émotions, amour et intuition"],
            ["Épées", "Air", "Pensée, décisions et conflit"],
            ["Deniers", "Terre", "Argent, travail et matériel"],
          ],
        },
      ],
    },
    {
      h: "Un plan sur quatre semaines pour apprendre les cartes",
      blocks: [
        "N'essayez pas de tout apprendre d'un coup. Ce plan répartit le travail sur quatre semaines, à raison de quelques minutes par jour :",
        {
          table: [
            ["Semaine", "Quoi faire", "Comment"],
            ["1", "La carte du jour", "Tirez une carte chaque matin, lisez ses mots-clés et notez une idée pour la journée."],
            ["2", "Les arcanes majeurs", "Revoyez-en trois ou quatre par jour, dans l'ordre, du Mat au Monde. En une semaine, vous les aurez tous vus."],
            ["3", "Les quatre couleurs", "Une couleur tous les jours ou tous les deux jours : d'abord les nombres, de l'As au Dix, puis les figures."],
            ["4", "Votre premier tirage", "Trois cartes : passé, présent et futur. Une fois par jour, avec des questions simples."],
          ],
        },
        "La carte du jour ne s'arrête pas après la première semaine : c'est la pratique de fond. En quelques mois, vous aurez croisé la plupart des cartes à des jours différents et vous commencerez à reconnaître comment chacune se manifeste dans votre vie. Dans [le guide de la carte du jour](blog:carte-du-jour-tarot), vous trouverez cinq questions pour la lire en cinq minutes.",
      ],
    },
    {
      h: "Comment lire une carte étape par étape",
      blocks: [
        {
          steps: [
            "**Regardez l'image avant tout.** Une couleur, un geste, un objet. La première impression est souvent la plus honnête.",
            "**Lisez ses mots-clés.** Trois mots suffisent pour commencer ; la signification complète, pour approfondir.",
            "**Voyez si elle est à l'endroit ou renversée.** Renversée ne veut pas dire contraire : c'est la même énergie, freinée ou tournée vers l'intérieur. Nous l'expliquons dans [le guide des cartes renversées](blog:cartes-inversees-tarot).",
            "**Rapportez-la à votre question ou à votre journée.** Où cela apparaît-il en ce moment ?",
            "**Notez une idée.** Une phrase dans votre journal. Avec le temps, ces notes deviennent votre meilleur manuel.",
          ],
        },
      ],
    },
    {
      h: "Votre premier tirage : trois cartes",
      blocks: [
        "Quand une carte ne vous pose plus de difficulté, passez à trois. Le tirage passé, présent, futur est le classique pour débuter : chaque carte a un rôle clair et, ensemble, elles racontent une histoire.",
        "L'important n'est pas de lire trois cartes séparément, mais de les relier : ce qui a mené jusqu'ici, ce qui se passe maintenant et vers où cela va. Nous vous l'expliquons pas à pas, avec un exemple, dans [le guide du tirage en 3 cartes](blog:tirage-3-cartes).",
        "Et avant de mélanger, réfléchissez bien à la question : une question claire donne une lecture claire. Vous trouverez des exemples par thème dans [quelles questions poser au tarot](blog:questions-a-poser-au-tarot).",
      ],
    },
    {
      h: "Les erreurs typiques des débuts",
      blocks: [
        {
          list: [
            "**Apprendre par cœur sans regarder les cartes.** Les listes de significations s'oublient ; les images croisées dans votre quotidien, non.",
            "**Commencer par la Croix celtique.** Dix cartes, c'est trop au début. D'abord une, puis trois.",
            "**Refaire le tirage jusqu'à obtenir ce que vous voulez.** La première réponse est celle qui compte.",
            "**Prendre les cartes difficiles pour de mauvaises nouvelles.** L'Arcane sans nom parle rarement d'une mort au sens propre, et La Maison Dieu abat ce qui n'avait pas de bonnes fondations.",
            "**Lire chaque carte séparément.** Dans un tirage, les cartes se répondent.",
            "**Demander au tarot de décider à votre place.** C'est un outil de réflexion, il ne remplace pas l'avis d'un professionnel. Pour la santé, l'argent ou les questions juridiques, il vous aide à mettre de l'ordre dans ce que vous ressentez, pas à décider.",
          ],
        },
        {
          cta: {
            title: "Commencez aujourd'hui avec votre carte du jour",
            text: "Mistique vous réserve une carte chaque jour, avec sa signification et son conseil. Révélez-la d'un geste et notez dans votre journal ce qu'elle vous inspire : c'est ainsi qu'on apprend le tarot.",
            button: "Tirer ma carte du jour",
          },
        },
      ],
    },
  ],
  related: ["carte-du-jour-tarot", "arcanes-majeurs-signification", "tirage-3-cartes"],
};

export default post;
