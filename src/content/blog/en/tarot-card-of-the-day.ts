import type { Post } from "../types";

const post: Post = {
  slug: "tarot-card-of-the-day",
  lang: "en",
  title: "Tarot card of the day: how to read it in five minutes",
  metaTitle: "Tarot card of the day: how to read it in 5 minutes",
  description:
    "What the tarot card of the day is and how to draw and read it in five minutes: questions to reflect on, reversed cards and how to keep a tarot journal.",
  excerpt:
    "One minute in the morning, one card and one idea for the day. How to draw it, how to read it in five minutes with five questions and why a journal changes everything.",
  keywords: ["tarot card of the day", "daily tarot", "daily tarot card", "today's tarot card"],
  cover: "m17",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "Drawing one card every morning is the simplest tarot practice and, for many people, the most useful. You don't need a question or a spread: just a minute, one card and the intention to notice what it tells you during the day.",
    "Here is how to do it, how to read the card in five minutes even if you don't know tarot, and how to turn it into a habit that, over time, teaches you all 78 cards almost without noticing.",
  ],
  sections: [
    {
      h: "What the card of the day is",
      blocks: [
        "It is a single card you draw for the day ahead. It isn't a prediction of what will happen but a focus: a theme, an attitude or a question that stays with you until the evening.",
        "It works for two reasons. First, one card is quick to read and never overwhelming. Second, repetition teaches: within a few months you will have seen every card several times, on different days, and you will start to recognize how each one shows up in your life.",
      ],
    },
    {
      h: "How to draw it: a one-minute ritual",
      blocks: [
        {
          steps: [
            "**Breathe.** Before you look at your phone or your email, pause for a moment and think about the day ahead.",
            "**Reveal the card.** With a physical deck, shuffle and draw one. In Mistique, tap the card to turn it over.",
            "**Read its message.** Its keywords and one sentence of meaning are enough to start.",
            "**Keep one idea.** A word or a sentence to carry with you.",
          ],
        },
        "One golden rule: **one card a day**. If you draw another because you don't like the first, you lose exactly what the practice can teach you. In Mistique the card is chosen on the server and stays the same all day, even if you close the app and open it again.",
      ],
    },
    {
      h: "How to read it in five minutes",
      blocks: [
        "You don't need to memorize meanings. These five questions work with any card:",
        {
          steps: [
            "**What do you notice first?** A color, a gesture, an object. The first impression is usually the most honest one.",
            "**What do its keywords say?** For example, [The Star](card:m17): hope, healing, inspiration.",
            "**Where does this show up today?** A meeting, a conversation you have been putting off, something that worries you.",
            "**What advice does it give?** Every card suggests an attitude: wait, act, let go, speak clearly.",
            "**What small step can you take?** A phone call, some time for yourself, saying no to something. The card makes sense when you put it into practice.",
          ],
        },
        "If you want to go deeper, every card has its full meaning in love, at work and as a yes or no answer. Start with [the 22 major arcana](blog:major-arcana-meanings), which carry the most weight, and continue with [the 56 minor arcana](blog:minor-arcana-meanings). If you are starting from zero, there is a four-week plan in [tarot for beginners](blog:tarot-for-beginners).",
      ],
    },
    {
      h: "If the card comes up reversed",
      blocks: [
        "An upside-down card is not bad news. It usually speaks of the same energy, but blocked, excessive or turned inward. [The Sun](card:m19) reversed, for example, isn't sadness: it is joy that is slow to arrive, or optimism worth keeping in check.",
        "In Mistique, a little more than one card in four comes up reversed, and the app shows you its reversed meaning together with the card's advice.",
      ],
    },
    {
      h: "Come back to it in the evening",
      blocks: [
        "Half of the learning happens at the end of the day. Before bed, take a minute to look back:",
        {
          list: [
            "Where did the card show up today? In a person, a situation, a mood?",
            "Did you follow its advice? What happened?",
            "Would you change anything about how you read it in the morning?",
          ],
        },
      ],
    },
    {
      h: "Keep a tarot journal",
      blocks: [
        "Writing two or three lines a day multiplies what you learn. After a few weeks you will see patterns: cards that keep coming back, themes that repeat and how your way of reading changes.",
        "A template that works:",
        {
          table: [
            ["Field", "Example"],
            ["Date and card", "Monday · [The Hermit](card:m09)"],
            ["How I felt", "Tired"],
            ["What it suggested", "I need to slow down and listen to myself."],
            ["What happened", "I canceled a plan and by the afternoon my head was much clearer."],
          ],
        },
        "In Mistique, the journal is built into the app: each note is linked to your card of the day and to how you felt, and you can read it again whenever you like.",
      ],
    },
    {
      h: "Your streak: why come back every day",
      blocks: [
        "What turns the card of the day into a habit is consistency. That is why Mistique counts your streak: the days in a row you have revealed your card. If you miss a day the streak starts again, but your best run stays saved.",
        "It isn't about never missing a day, but about keeping one minute a day for yourself. The card is the excuse.",
        {
          cta: {
            title: "Today's card is waiting for you",
            text: "Draw it in Mistique: one card a day, its upright and reversed meaning, your streak and your journal. Free, in your browser, with nothing to download.",
            button: "Reveal my card",
          },
        },
      ],
    },
  ],
  related: ["tarot-for-beginners", "major-arcana-meanings", "three-card-tarot-spread"],
};

export default post;
