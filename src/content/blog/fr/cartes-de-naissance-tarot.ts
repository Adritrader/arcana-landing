import type { Post } from "../types";

const post: Post = {
  slug: "cartes-de-naissance-tarot",
  lang: "fr",
  title: "Cartes de naissance au tarot : calculer les vôtres et votre carte de l'année",
  metaTitle: "Cartes de naissance au tarot : le calcul",
  description:
    "Calculez vos cartes de naissance au tarot : la carte de personnalité et celle de l'âme, toutes les paires possibles et votre carte de l'année.",
  excerpt:
    "Additionnez votre date de naissance et découvrez les arcanes majeurs qui vous accompagnent toute la vie. Le calcul pas à pas, les paires possibles et votre carte de l'année.",
  keywords: ["carte de naissance tarot", "arcane de naissance", "calcul arcane de naissance", "carte de l'année tarot", "tarot date de naissance"],
  cover: "m19",
  published: "2026-12-22",
  updated: "2026-12-22",
  intro: [
    "Les cartes de naissance du tarot sont les arcanes majeurs que l'on obtient en additionnant sa date de naissance : le jour, le mois et l'année. Il y en a presque toujours deux, la carte de votre personnalité et celle de votre âme, et elles ne changent jamais. La méthode s'est répandue grâce aux livres de Mary K. Greer, et c'est celle qu'utilise Mistique.",
    "Voici le calcul pas à pas, avec des exemples, toutes les combinaisons possibles et la façon d'obtenir, avec la même addition, votre carte de l'année.",
  ],
  sections: [
    {
      h: "Comment calculer vos cartes de naissance",
      blocks: [
        {
          steps: [
            "**Additionnez le jour, le mois et l'année de votre naissance** comme des nombres entiers. Pour une naissance le 13 août 1997 : 13 + 8 + 1997 = 2018.",
            "**Additionnez les chiffres du résultat** : 2 + 0 + 1 + 8 = 11.",
            "**Si vous dépassez 22, additionnez de nouveau les chiffres** jusqu'à obtenir 22 ou moins.",
            "**Ce nombre est votre carte de personnalité**, l'arcane majeur qui le porte. Le 11, c'est [la Justice](card:m11).",
            "**S'il a deux chiffres, additionnez-les** pour obtenir votre carte de l'âme : 1 + 1 = 2, [la Papesse](card:m02).",
          ],
        },
        "Si le nombre n'a déjà qu'un chiffre, de 1 à 9, votre carte de personnalité et celle de votre âme sont la même : une seule carte, qui compte double.",
        {
          note: [
            "**En résumé :** jour + mois + année → somme des chiffres jusqu'à 22 ou moins → carte de personnalité → somme de ses chiffres → carte de l'âme.",
          ],
        },
      ],
    },
    {
      h: "Les cas particuliers : le 19 et le 22",
      blocks: [
        {
          list: [
            "**Avec 19, vous avez trois cartes** : [le Soleil](card:m19) (19), [la Roue de Fortune](card:m10) (1 + 9 = 10) et [le Bateleur](card:m01) (1 + 0 = 1). C'est le cas, par exemple, d'une personne née le 1er novembre 1960 : 1 + 11 + 1960 = 1972, et 1 + 9 + 7 + 2 = 19.",
            "**Avec 22, la carte est [le Mat](card:m00)**, qui vaut 0 dans Mistique, et sa paire est [l'Empereur](card:m04) (2 + 2 = 4). Par exemple, le 1er janvier 1991 : 1 + 1 + 1991 = 1993, et 1 + 9 + 9 + 3 = 22.",
          ],
        },
        "**Additionnez des nombres entiers, pas chiffre par chiffre.** Certains sites additionnent la date chiffre par chiffre. La carte de l'âme reste la même, mais celle de personnalité peut changer : pour le 5 mai 2005, la somme des nombres entiers donne 8 et celle des chiffres, 17. Mistique suit la méthode de Greer, avec le jour, le mois et l'année entiers.",
      ],
    },
    {
      h: "Toutes les paires possibles",
      blocks: [
        {
          table: [
            ["Nombre", "Personnalité", "Âme"],
            ["1 à 9", "La même carte", "La même carte"],
            ["10", "[La Roue de Fortune](card:m10)", "[Le Bateleur](card:m01)"],
            ["11", "[La Justice](card:m11)", "[La Papesse](card:m02)"],
            ["12", "[Le Pendu](card:m12)", "[L'Impératrice](card:m03)"],
            ["13", "[L'Arcane sans nom](card:m13)", "[L'Empereur](card:m04)"],
            ["14", "[Tempérance](card:m14)", "[Le Pape](card:m05)"],
            ["15", "[Le Diable](card:m15)", "[L'Amoureux](card:m06)"],
            ["16", "[La Maison Dieu](card:m16)", "[Le Chariot](card:m07)"],
            ["17", "[L'Étoile](card:m17)", "[La Force](card:m08)"],
            ["18", "[La Lune](card:m18)", "[L'Ermite](card:m09)"],
            ["19", "[Le Soleil](card:m19) et [la Roue de Fortune](card:m10)", "[Le Bateleur](card:m01)"],
            ["20", "[Le Jugement](card:m20)", "[La Papesse](card:m02)"],
            ["21", "[Le Monde](card:m21)", "[L'Impératrice](card:m03)"],
            ["22", "[Le Mat](card:m00)", "[L'Empereur](card:m04)"],
          ],
        },
        "La carte de l'âme est toujours entre 1 et 9, si bien que les paires forment des familles : le 1, le 10 et le 19 partagent l'élan du Bateleur ; le 2, le 11 et le 20, l'intuition de la Papesse.",
        "**Attention si vous lisez avec le tarot de Marseille.** Mistique suit la numérotation du Rider-Waite-Smith, avec la Force au 8 et la Justice au 11. Dans le tarot de Marseille, elles sont inversées : nous l'expliquons dans [tarot de Marseille ou Rider-Waite](blog:tarot-de-marseille-rider-waite).",
      ],
    },
    {
      h: "Ce que dit votre carte de l'âme",
      blocks: [
        "La carte de l'âme vous accompagne en profondeur ; celle de personnalité, c'est la façon dont vous la vivez vers l'extérieur. Lisez-les comme un miroir pour réfléchir à vous, pas comme un destin écrit. Voici les neuf cartes de l'âme, avec leurs mots-clés dans Mistique :",
        {
          cards: [
            ["m01", "Vous faites bouger les choses. Votre défi : mettre votre talent au service d'une intention, sans vous disperser."],
            ["m02", "Vous en savez plus que vous n'en dites. Votre force, c'est l'intuition et l'écoute de vous-même avant d'agir."],
            ["m03", "Vous créez et vous prenez soin. Ce que vous touchez grandit, à commencer par vous."],
            ["m04", "Vous avez besoin d'ordre pour vous sentir libre, et vous bâtissez des structures qui soutiennent les autres."],
            ["m05", "Vous apprenez et vous transmettez. Vous cherchez un sens et un lieu auquel appartenir."],
            ["m06", "Votre vie avance par des choix et des liens. Choisir selon vos valeurs, c'est votre apprentissage."],
            ["m07", "Vous avancez avec détermination. Votre défi : tenir les rênes sans forcer le chemin."],
            ["m08", "Votre force est tranquille : du courage avec de la compassion, et la maîtrise de soi face à ce qui fait peur."],
            ["m09", "Vous avez besoin de silence pour trouver vos réponses, puis vous les partagez."],
          ],
        },
        "Si votre nombre a deux chiffres, la carte de personnalité colore celle de l'âme. Un 17 vit la Force à travers l'espoir de [l'Étoile](card:m17) ; un 11 vit la Papesse à travers la vérité de [la Justice](card:m11).",
      ],
    },
    {
      h: "Votre carte de l'année",
      blocks: [
        "Avec la même addition, en remplaçant votre année de naissance par l'année en cours, vous obtenez votre carte de l'année : le thème qui vous accompagne pendant cette année. Seule la première carte compte.",
        "Pour une personne née un 13 août, en 2027 : 13 + 8 + 2027 = 2048, et 2 + 0 + 4 + 8 = 14, [Tempérance](card:m14). Une année pour chercher l'équilibre et cultiver la patience.",
        "C'est un bon exercice pour janvier : notez votre carte de l'année dans votre journal et revenez-y tous les deux ou trois mois. Pour savoir lire une carte seule, voyez [la carte du jour](blog:carte-du-jour-tarot) : la méthode est la même.",
      ],
    },
    {
      h: "Ce n'est pas la carte de votre signe",
      blocks: [
        "Votre signe du zodiaque a aussi un arcane majeur, mais il vient de l'astrologie, pas des nombres. Selon la Golden Dawn, le Bélier est [l'Empereur](card:m04), le Lion [la Force](card:m08) et la Balance [la Justice](card:m11). Vous pouvez être un 17 de naissance et Bélier : ce sont deux regards différents qui se complètent.",
        "Dans Mistique, « Votre ciel » calcule vos cartes de naissance et votre carte de l'année quand vous ajoutez votre date de naissance. Elle est enregistrée dans votre compte et vous pouvez la supprimer à tout moment.",
        {
          cta: {
            title: "Découvrez vos cartes de naissance",
            text: "Avec Mistique+, « Votre ciel » calcule vos cartes de naissance et votre carte de l'année. L'abonnement annuel commence par 7 jours gratuits s'il s'agit de votre premier abonnement.",
            button: "Voir mes cartes",
          },
        },
      ],
    },
  ],
  related: ["arcanes-majeurs-signification", "carte-du-jour-tarot", "tarot-de-marseille-rider-waite"],
};

export default post;
