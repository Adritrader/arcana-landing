import type { Post } from "../types";

const post: Post = {
  slug: "tarot-birth-cards",
  lang: "en",
  title: "Tarot birth cards: how to work out yours and your year card",
  metaTitle: "Tarot birth cards: how to calculate yours",
  description:
    "Work out your tarot birth cards from your date of birth: your personality and soul cards, every possible pair and how to find your year card.",
  excerpt:
    "Add up your date of birth and find the major arcana that stay with you for life. The calculation step by step, every possible pair and your year card.",
  keywords: ["tarot birth card", "birth card tarot calculator", "tarot birth cards", "tarot year card", "soul card tarot"],
  cover: "m19",
  published: "2026-12-22",
  updated: "2026-12-22",
  intro: [
    "Tarot birth cards are the major arcana you get by adding up your date of birth: day, month and year. There are usually two, your personality card and your soul card, and they never change. The method became popular through Mary K. Greer's books, and it is the one Mistique uses.",
    "Here is the calculation step by step, with examples, every possible combination and how the same sum gives you your year card.",
  ],
  sections: [
    {
      h: "How to work out your birth cards",
      blocks: [
        {
          steps: [
            "**Add your birth day, month and year** as whole numbers. If you were born on 13 August 1997: 13 + 8 + 1997 = 2018.",
            "**Add up the digits of the result**: 2 + 0 + 1 + 8 = 11.",
            "**If it is above 22, add its digits again** until you get 22 or less.",
            "**That number is your personality card**, the major arcanum that bears it. 11 is [Justice](card:m11).",
            "**If it has two digits, add them** to get your soul card: 1 + 1 = 2, [the High Priestess](card:m02).",
          ],
        },
        "If the number already has one digit, from 1 to 9, your personality card and your soul card are the same: a single card that counts twice.",
        {
          note: [
            "**In short:** day + month + year → add the digits until you reach 22 or less → personality card → add its digits → soul card.",
          ],
        },
      ],
    },
    {
      h: "The special cases: 19 and 22",
      blocks: [
        {
          list: [
            "**If you get 19, you have three cards**: [the Sun](card:m19) (19), [the Wheel of Fortune](card:m10) (1 + 9 = 10) and [the Magician](card:m01) (1 + 0 = 1). That happens, for example, to someone born on 1 November 1960: 1 + 11 + 1960 = 1972, and 1 + 9 + 7 + 2 = 19.",
            "**If you get 22, the card is [the Fool](card:m00)**, which is number 0 in tarot, and its partner is [the Emperor](card:m04) (2 + 2 = 4). For example, 1 January 1991: 1 + 1 + 1991 = 1993, and 1 + 9 + 9 + 3 = 22.",
          ],
        },
        "**Add whole numbers, not digit by digit.** Some websites add the date one digit at a time. The soul card comes out the same, but the personality card can change: for 5 May 2005, the whole-number sum gives 8 and the digit sum gives 17. Mistique follows Greer's method, with the whole day, month and year.",
      ],
    },
    {
      h: "Every possible pair",
      blocks: [
        {
          table: [
            ["Number", "Personality", "Soul"],
            ["1 to 9", "The same card", "The same card"],
            ["10", "[Wheel of Fortune](card:m10)", "[The Magician](card:m01)"],
            ["11", "[Justice](card:m11)", "[The High Priestess](card:m02)"],
            ["12", "[The Hanged Man](card:m12)", "[The Empress](card:m03)"],
            ["13", "[Death](card:m13)", "[The Emperor](card:m04)"],
            ["14", "[Temperance](card:m14)", "[The Hierophant](card:m05)"],
            ["15", "[The Devil](card:m15)", "[The Lovers](card:m06)"],
            ["16", "[The Tower](card:m16)", "[The Chariot](card:m07)"],
            ["17", "[The Star](card:m17)", "[Strength](card:m08)"],
            ["18", "[The Moon](card:m18)", "[The Hermit](card:m09)"],
            ["19", "[The Sun](card:m19) and [Wheel of Fortune](card:m10)", "[The Magician](card:m01)"],
            ["20", "[Judgement](card:m20)", "[The High Priestess](card:m02)"],
            ["21", "[The World](card:m21)", "[The Empress](card:m03)"],
            ["22", "[The Fool](card:m00)", "[The Emperor](card:m04)"],
          ],
        },
        "The soul card is always between 1 and 9, so the pairs form families: 1, 10 and 19 share the drive of the Magician; 2, 11 and 20, the intuition of the High Priestess.",
        "Mistique uses the Rider-Waite-Smith numbering, with Strength at 8 and Justice at 11. In Marseille decks they are the other way round: we explain it in [Rider-Waite vs Marseille tarot](blog:rider-waite-vs-marseille-tarot).",
      ],
    },
    {
      h: "What your soul card says",
      blocks: [
        "Your soul card stays with you in the background; your personality card is the way you live it outwardly. Read them as a mirror to think about yourself, not as a fate written in stone. These are the nine soul cards, with their keywords in Mistique:",
        {
          cards: [
            ["m01", "You make things happen. Your challenge is to put your talent behind a clear intention and not scatter it."],
            ["m02", "You know more than you say. Your strength is intuition and listening to yourself before you act."],
            ["m03", "You create and you nurture. Whatever you touch grows, starting with you."],
            ["m04", "You need order to feel free, and you build structures that hold others up."],
            ["m05", "You learn and you teach. You look for meaning and for a place to belong."],
            ["m06", "Your life moves through choices and bonds. Choosing by your values is your lesson."],
            ["m07", "You move forward with determination. Your challenge is to hold the reins without forcing the road."],
            ["m08", "Yours is a quiet strength: courage with compassion, and composure in the face of fear."],
            ["m09", "You need silence to find your answers, and then you share them."],
          ],
        },
        "If your number has two digits, your personality card colours your soul card. A 17 lives Strength through the hope of [the Star](card:m17); an 11 lives the High Priestess through the truth of [Justice](card:m11).",
      ],
    },
    {
      h: "Your year card",
      blocks: [
        "With the same sum, using the current year instead of your birth year, you get your year card: the theme that comes with you that year. Only the first card counts.",
        "For someone born on 13 August, in 2027: 13 + 8 + 2027 = 2048, and 2 + 0 + 4 + 8 = 14, [Temperance](card:m14). A year to look for balance and practise patience.",
        "It is a good exercise for January: write your year card in your journal and come back to it every few months. If you want to know how to read a single card, see [the tarot card of the day](blog:tarot-card-of-the-day): the method is the same.",
      ],
    },
    {
      h: "Not the same as your zodiac card",
      blocks: [
        "Your zodiac sign also has a major arcanum, but it comes from astrology, not from numbers. According to the Golden Dawn, Aries is [the Emperor](card:m04), Leo is [Strength](card:m08) and Libra is [Justice](card:m11). You can be a 17 by birth and an Aries: they are two different views that complement each other.",
        "In Mistique, “Your sky” works out your birth cards and your year card when you add your date of birth. The date is saved to your account and you can delete it at any time.",
        {
          cta: {
            title: "Discover your birth cards",
            text: "With Mistique+, “Your sky” works out your birth cards and your year card. The yearly plan starts with a 7-day free trial if it's your first subscription.",
            button: "See my cards",
          },
        },
      ],
    },
  ],
  related: ["major-arcana-meanings", "tarot-card-of-the-day", "rider-waite-vs-marseille-tarot"],
};

export default post;
