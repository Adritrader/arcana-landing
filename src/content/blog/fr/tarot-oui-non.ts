import type { Post } from "../types";

const post: Post = {
  slug: "tarot-oui-non",
  lang: "fr",
  title: "Tarot oui ou non : ce que répond chacune des 78 cartes",
  metaTitle: "Tarot oui ou non : ce que répond chaque carte",
  description:
    "Quelles cartes du tarot disent oui, non ou peut-être, ce qui change quand la carte sort renversée et comment bien poser la question. Avec les 78.",
  excerpt:
    "Une carte, une question et une réponse nuancée. Ce que dit chacun des 78 arcanes, ce qui change s'il sort renversé et comment demander pour que la réponse vous serve.",
  keywords: ["tarot oui non", "tarot oui ou non", "cartes du tarot qui disent oui", "carte renversée oui ou non"],
  cover: "m11",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "Le tirage oui ou non est le plus simple du tarot : une question, une carte et une réponse. C'est pourquoi on l'aime tant quand on hésite entre deux chemins et qu'on a besoin de quelque chose de plus clair qu'une intuition.",
    "Mais aucune carte n'est un « oui » ou un « non » tout sec. Chacune apporte une nuance qui compte autant que la réponse. Voici ce que répond chacun des 78 arcanes, comment la réponse change quand la carte sort renversée et comment formuler la question pour qu'elle vous serve vraiment.",
    {
      note: [
        "Sur les 78 cartes, **{si} penchent vers le oui**, **{quizas} vers le peut-être** et **{no} vers le non**.",
        "Renversée, la réponse descend d'une marche : le oui devient peut-être et le peut-être devient non.",
        "La réponse oriente ; c'est la nuance de la carte qui vous dit quoi en faire.",
      ],
    },
  ],
  sections: [
    {
      h: "Comment fonctionne un tirage oui ou non",
      blocks: [
        "Vous pensez à une question à laquelle on peut répondre par oui ou par non, vous mélangez et vous tirez une seule carte. La carte se lit en deux temps : d'abord de quel côté elle penche (oui, non ou peut-être), puis ce qu'elle vous dit de la situation.",
        "Les cartes d'avancée, d'union ou de réussite, comme [Le Soleil](card:m19) ou [L'Étoile](card:m17), penchent vers le oui. Celles de perte, de conflit ou de blocage, comme [La Maison Dieu](card:m16) ou le [Dix d'Épées](card:espadas-10), vers le non. Et celles qui parlent d'attente, de mystère ou d'équilibre, comme [La Lune](card:m18) ou [Le Pendu](card:m12), laissent la réponse en suspens : c'est un peut-être.",
        { h3: "Si la carte sort renversée" },
        "Une carte renversée ne retourne pas la réponse : elle l'affaiblit. C'est la règle que nous suivons dans Mistique : le **oui** devient **peut-être**, le **peut-être** devient **non** et le **non** reste **non**. C'est logique : la carte renversée parle en général de la même énergie, mais bloquée, retardée ou vécue de l'intérieur. Nous l'expliquons avec des exemples dans [le guide des cartes renversées](blog:cartes-inversees-tarot).",
      ],
    },
    {
      h: "Comment formuler la question",
      blocks: [
        "La réponse n'est jamais plus claire que la question. Quelques règles changent tout :",
        {
          list: [
            "**Une seule chose à la fois.** « Je change de travail et de ville ? », ce sont deux questions.",
            "**Sur vous et ce que vous pouvez faire.** « Est-ce une bonne idée de lui écrire ? » fonctionne mieux que « Cette personne va-t-elle m'écrire ? ».",
            "**Avec un délai.** « Ce mois-ci, est-ce le bon moment pour… ? » donne une réponse plus utile qu'une question sans horizon.",
            "**Une seule fois.** Reposer la question jusqu'à obtenir la carte souhaitée annule la réponse. Si vous obtenez un peut-être, attendez ou passez à un tirage plus large.",
          ],
        },
        {
          table: [
            ["Au lieu de…", "Plutôt"],
            ["Va-t-on se remettre ensemble ?", "Est-ce une bonne idée de faire le premier pas et de parler ?"],
            ["Est-ce que tout ira bien ?", "Ce mois-ci, est-ce le bon moment pour présenter mon projet ?"],
            ["Dois-je tout quitter ?", "Prendre quelques jours m'aiderait-il à décider sereinement ?"],
          ],
        },
        "Et une remarque importante : le tarot est un outil de réflexion, il ne remplace pas l'avis d'un professionnel. Pour les décisions de santé, d'argent ou les questions juridiques, la carte peut vous aider à mettre de l'ordre dans ce que vous ressentez, pas à décider à votre place.",
      ],
    },
    {
      h: "Arcanes majeurs : oui, non ou peut-être",
      blocks: [
        "Les 22 arcanes majeurs parlent des grands thèmes, leur réponse pèse donc davantage. Les oui les plus francs sont [Le Soleil](card:m19), [L'Étoile](card:m17) et [Le Monde](card:m21). Les non, [L'Arcane sans nom](card:m13), [Le Diable](card:m15) et [La Maison Dieu](card:m16) : ils n'annoncent pas toujours quelque chose de mauvais, mais disent que ce que vous demandez ne se passera pas comme vous l'imaginez. [La Papesse](card:m02), [L'Ermite](card:m09) ou [La Lune](card:m18) demandent de la patience avant de répondre.",
        { yesNo: "majors" },
        "Vous voulez comprendre chacun en profondeur ? Un résumé des 22 vous attend dans [les arcanes majeurs et leur signification](blog:arcanes-majeurs-signification).",
      ],
    },
    {
      h: "Bâtons : action, passion et projets",
      blocks: [
        "Les Bâtons sont la couleur du feu : initiative, désir et mouvement. C'est pourquoi presque tous disent oui. Les exceptions sont le [Cinq de Bâtons](card:bastos-05) et le [Neuf de Bâtons](card:bastos-09), qui parlent de rivalité et d'une dernière épreuve (peut-être), et le [Dix de Bâtons](card:bastos-10), qui prévient d'une charge trop lourde (non).",
        { yesNo: "bastos" },
      ],
    },
    {
      h: "Coupes : émotions, liens et intuition",
      blocks: [
        "Les Coupes répondent aux questions du cœur. Elles sont généreuses en oui, mais le [Cinq de Coupes](card:copas-05) (perte, deuil) et le [Huit de Coupes](card:copas-08) (partir chercher autre chose) disent non. Le [Quatre](card:copas-04) et le [Sept de Coupes](card:copas-07) laissent un peut-être : apathie dans un cas, trop de possibilités dans l'autre.",
        { yesNo: "copas" },
      ],
    },
    {
      h: "Épées : pensée, vérité et conflit",
      blocks: [
        "Les Épées sont la couleur la plus exigeante : c'est là que se concentrent les non. Du Trois au Dix, presque toutes parlent de douleur, de blocage ou d'inquiétude. Pourtant, l'[As d'Épées](card:espadas-01) (clarté) et le [Six d'Épées](card:espadas-06) (tourner la page) disent oui, tout comme le Cavalier et le Roi.",
        { yesNo: "espadas" },
      ],
    },
    {
      h: "Deniers : argent, corps et matériel",
      blocks: [
        "Les Deniers répondent les pieds sur terre. La plupart disent oui, car ils parlent d'un travail qui porte ses fruits. Le seul non est le [Cinq de Deniers](card:oros-05) (manque) ; le [Deux](card:oros-02), le [Quatre](card:oros-04) et le [Sept de Deniers](card:oros-07) demandent de jongler, de ne pas s'accrocher au contrôle ou d'attendre la récolte.",
        { yesNo: "oros" },
      ],
    },
    {
      h: "Quand la réponse est « peut-être »",
      blocks: [
        "Un peut-être n'est pas une carte ratée : c'est une réponse en soi. Il dit souvent qu'il manque encore des informations, que cela dépend de vous ou que ce n'est pas le moment. Avant de reposer la question :",
        {
          steps: [
            "Lisez la nuance de la carte : vous demande-t-elle d'attendre, de regarder en vous, d'équilibrer quelque chose ?",
            "Relisez la question : portait-elle sur une seule chose, sur vous, avec un délai ?",
            "Si vous avez besoin de contexte, faites un [tirage en 3 cartes](blog:tirage-3-cartes) : passé, présent et futur racontent l'histoire qu'une seule carte ne peut pas raconter.",
          ],
        },
        {
          cta: {
            title: "Interrogez les cartes dans Mistique",
            text: "Le tirage oui ou non est gratuit : une carte, sa réponse et la nuance pour la comprendre. Avec l'offre gratuite, vous avez une question par jour.",
            button: "Poser ma question",
          },
        },
      ],
    },
  ],
  related: ["questions-a-poser-au-tarot", "cartes-inversees-tarot", "tirage-3-cartes"],
};

export default post;
