import type { Post } from "../types";

const post: Post = {
  slug: "three-card-tarot-spread",
  lang: "en",
  title: "Three-card tarot spread: past, present and future (and how to read it)",
  metaTitle: "Three-card tarot spread: past, present, future",
  description:
    "How to lay out and read the three-card tarot spread: what each position means, how to join the cards into one story, an example and variations for love.",
  excerpt:
    "The classic spread to understand the arc of a situation. What each position tells you, how to weave three cards into one story and the mistakes worth avoiding.",
  keywords: ["three card tarot spread", "past present future tarot", "3 card tarot spread", "how to read tarot"],
  cover: "m10",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "If one card gives you an answer, three tell you a story. The past, present and future spread is the most used in tarot because it fits into a minute and still shows you where a situation comes from, where it stands and where it is heading.",
    "It is also the best way to learn to read: it makes you look at each card in its position and connect them, which is exactly what a real reading does.",
  ],
  sections: [
    {
      h: "The three positions",
      blocks: [
        "Each card is read according to its place. The same card doesn't say the same thing in the past as in the future:",
        {
          table: [
            ["Position", "What it tells you", "Ask yourself"],
            ["1 · Past", "What brought you here", "Which decision, person or event explains how this began?"],
            ["2 · Present", "What is happening now", "What is at stake today? What depends on you?"],
            ["3 · Future", "Where it is heading", "If nothing changes, where does this path lead?"],
          ],
        },
        "A word of caution about the third card: in tarot, the future is a trend, not a sentence. It shows where the energy is going if you carry on as you are, which is why it leaves you room to change it.",
      ],
    },
    {
      h: "How to do it, step by step",
      blocks: [
        {
          steps: [
            "**Think of a specific situation.** “My relationship with my sister” or “changing jobs” works better than “my life”.",
            "**Shuffle with the question in mind** and draw three cards. Lay them out from left to right: past, present and future.",
            "**Read each card in its position**, one at a time first: its keywords and what the image suggests.",
            "**Join them in one sentence**: “I come from…, now I am in…, and this is heading towards…”. If the sentence makes sense, you have your reading.",
            "**Write it down.** Rereading your spreads a few weeks later is the fastest way to learn.",
          ],
        },
      ],
    },
    {
      h: "How to weave the cards into a story",
      blocks: [
        "What separates a good reading from a list of meanings is looking at all three cards at once. Watch for these clues:",
        {
          list: [
            "**How many major arcana appear.** With two or three, the situation touches a deep theme, not a passing matter. All 22 are explained in [the major arcana and their meanings](blog:major-arcana-meanings).",
            "**Which suit dominates.** Wands speak of action and projects; Cups of emotions; Swords of the mind and conflict; Pentacles of money and material things.",
            "**How many are reversed.** Several upside-down cards usually point to something blocked or lived inwardly.",
            "**How the energy shifts from card to card.** If the past is hard and the future bright, it is a story of recovery. If it is the other way round, the spread is warning you in time.",
          ],
        },
        "In Mistique, the reading as a whole does this work with you: it looks at the major arcana, the dominant suit, reversed cards, court cards and aces, and closes with the outcome card.",
      ],
    },
    {
      h: "An example",
      blocks: [
        "Imagine you ask about a project that stalled months ago and these three cards come up:",
        {
          table: [
            ["Position", "Card", "Reading"],
            ["Past", "[Five of Cups](card:copas-05)", "A disappointment: you looked at what was lost and stopped seeing what was still standing."],
            ["Present", "[The Star](card:m17)", "Calm after the storm. Hope returns, and with it, motivation."],
            ["Future", "[Six of Wands](card:bastos-06)", "Victory and recognition. If you pick the project up again, it can succeed and be seen."],
          ],
        },
        "Together, they tell a story of recovery: “A disappointment held me back, now I have hope again and, if I keep going, the project can work out”. A major arcana card in the middle (The Star) says the important change is happening now, inside you.",
      ],
    },
    {
      h: "Other three-card spreads",
      blocks: [
        "The three-card format allows other positions depending on what you want to know:",
        {
          list: [
            "**Mind, body, spirit**: your thoughts, your physical energy and your inner connection. A quick check-in on how you are.",
            "**Situation, obstacle, advice**: what is happening, what complicates it and what you can do.",
            "**You, the other person, the relationship**: for questions about a partner or a friendship. If you want to go further, the five-card heart spread adds the obstacle and the potential of the bond.",
          ],
        },
        "And if your question can be answered with yes or no, a single card may be enough: we explain it in [yes or no tarot](blog:yes-or-no-tarot). To phrase your question well, with examples by topic, see [what to ask the tarot](blog:questions-to-ask-tarot).",
      ],
    },
    {
      h: "Mistakes worth avoiding",
      blocks: [
        {
          list: [
            "**Repeating the spread until you like it.** The first one is the one that counts; repeating it only adds noise.",
            "**Reading the future as inevitable.** It is the current direction, not a sealed fate.",
            "**Asking in general terms.** The more specific the situation, the clearer the story.",
            "**Keeping one card and forgetting the other two.** The meaning lies in how they relate.",
          ],
        },
        {
          cta: {
            title: "Do your three-card spread",
            text: "In Mistique, the past, present and future spread is free, as are mind, body, spirit and the heart spread. The app shuffles for you and helps you read the whole.",
            button: "Do the spread",
          },
        },
      ],
    },
  ],
  related: ["questions-to-ask-tarot", "tarot-for-beginners", "yes-or-no-tarot"],
};

export default post;
