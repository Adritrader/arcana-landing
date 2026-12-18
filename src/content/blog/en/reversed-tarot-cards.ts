import type { Post } from "../types";

const post: Post = {
  slug: "reversed-tarot-cards",
  lang: "en",
  title: "Reversed tarot cards: what they mean and how to read them",
  metaTitle: "Reversed tarot cards: how to read them",
  description:
    "What it means when a tarot card comes up reversed, five ways to read it, how it changes a yes or no answer and examples with real cards.",
  excerpt:
    "An upside-down card isn't bad news. What it means when a card is reversed, five ways to read it, how it changes yes or no and what to do when several appear.",
  keywords: ["reversed tarot cards", "reversed tarot meaning", "upside down tarot card", "how to read reversed tarot cards"],
  cover: "m12",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "A reversed card is one that appears upside down when you turn it over. It doesn't mean the opposite of the card, nor is it a bad sign: it speaks of the same energy, but blocked, delayed, excessive or turned inward.",
    "It is one of the most common questions when you start with tarot. Here is how to read reversed cards without stress, with examples from real cards, how they change a yes or no answer and what to do when several show up in the same spread.",
    {
      note: [
        "**Reversed isn't the opposite:** it is the same card, with its energy held back or turned inward.",
        "In Mistique, **a little more than one card in four** comes up reversed: 28%.",
        "In a yes or no reading, a reversed card **drops one step**: yes becomes maybe, and maybe becomes no.",
      ],
    },
  ],
  sections: [
    {
      h: "What a reversed card is",
      blocks: [
        "When you shuffle, some cards end up turned around, and when you reveal them the image appears upside down. Many readers give those cards a nuance of their own; others always read them upright. Both schools exist and neither is “the right one”, but reading reversals adds information: it tells you how that energy is flowing, not just what it is.",
        "In Mistique, every card has a 28% chance of coming up reversed, both in the card of the day and in spreads. And each of the 78 has its own reversed meaning written separately, thought out for that card: it isn't an automatic rule.",
        "[The Hanged Man](card:m12), the card that illustrates this guide, is a good reminder: it hangs upside down even when upright, and its message is exactly that, to look at things from another angle.",
      ],
    },
    {
      h: "Five ways to read a reversed card",
      blocks: [
        "You don't have to pick just one. Try all five and keep the one that best fits your question and the cards around it:",
        {
          list: [
            "**Blocked energy.** What the card promises is there, but something is holding it back. [The Chariot](card:m07) reversed speaks of losing control, opposing forces and stagnation: you want to move forward and can't quite get going.",
            "**Delay.** It will come, but later or with more effort. The [Eight of Wands](card:bastos-08) is speed and news; reversed, delays, haste and frustration.",
            "**Too much or too little.** The energy overshoots or falls short. [The Sun](card:m19) reversed isn't sadness: it is excessive optimism, or a shine that dims a little. The [Four of Pentacles](card:oros-04), which upright is saving and security, reversed becomes greed or the fear of losing.",
            "**Turned inward.** What the card lives outwardly is lived inside. [The Tower](card:m16) reversed speaks of a crisis avoided or an inner change: the upheaval happens within you, not around you.",
            "**Release.** With difficult cards, the reversal is often a relief. [The Devil](card:m15) reversed is breaking chains, and the [Ten of Swords](card:espadas-10) reversed says the worst is over.",
          ],
        },
      ],
    },
    {
      h: "Examples: the same card upright and reversed",
      blocks: [
        "This is how some cards change when they come up reversed. The keywords are Mistique's; each link takes you to the full meaning.",
        {
          cards: [
            ["m06", "Upright, a choice based on your values. Reversed, doubt, or the feeling that something doesn't fit in the relationship."],
            ["m18", "One of the cards that improves when reversed: fears dissolve and what was hidden comes to light."],
            ["copas-05", "Grief gives way to acceptance. Reversed, it is time to forgive and move on."],
            ["espadas-08", "The prison was mostly in the mind. Reversed, you find the way out and see yourself with new eyes."],
            ["m09", "Fruitful solitude turns into isolation or escape. Withdrawing is fine; cutting yourself off completely, less so."],
          ],
        },
      ],
    },
    {
      h: "Reversed cards in a yes or no reading",
      blocks: [
        "When you ask something that can be answered with yes or no, a reversed card doesn't flip the answer: it weakens it.",
        {
          table: [
            ["Upright", "Reversed"],
            ["Yes", "Maybe"],
            ["Maybe", "No"],
            ["No", "No"],
          ],
        },
        "This is the rule Mistique uses, and it also applies to readings: a reversed card counts for less in the spread's overall trend. In [yes or no tarot](blog:yes-or-no-tarot) you have the answer of all 78 cards, upright and reversed.",
      ],
    },
    {
      h: "What if many come up reversed?",
      blocks: [
        "With 28% reversals, in a three-card spread the most likely outcome is one reversed card or none: it happens in about 8 out of 10 spreads. That is why, when many come up reversed, it is worth paying attention.",
        "If more than half of the spread is reversed, Mistique's reading as a whole flags it: there is energy that is blocked or turned inward, and it is better not to force things and to review before moving on. And if every card is upright, it tells you that too: the energy is flowing and the path is fairly clear.",
      ],
    },
    {
      h: "Common mistakes with reversed cards",
      blocks: [
        {
          list: [
            "**Reading them as the opposite.** The Sun reversed isn't “sadness” and The Star reversed isn't “no hope”: it is the same energy, with nuance.",
            "**Getting scared.** Many hard cards improve when reversed. Always check the reversed meaning before drawing conclusions.",
            "**Turning them around to “fix” them.** If a card comes up reversed, that nuance is part of the answer.",
            "**Reading them in isolation.** A reversed card surrounded by bright cards is a small brake; several reversed cards together, a sign to slow down.",
          ],
        },
        {
          cta: {
            title: "Practice with your card of the day",
            text: "Some days your card will come up reversed. Mistique explains its reversed meaning and its advice, and you can write in your journal how you lived it.",
            button: "Draw my card of the day",
          },
        },
      ],
    },
  ],
  related: ["yes-or-no-tarot", "minor-arcana-meanings", "tarot-for-beginners"],
};

export default post;
