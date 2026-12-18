import type { Post } from "../types";

const post: Post = {
  slug: "yes-or-no-tarot",
  lang: "en",
  title: "Yes or no tarot: how each of the 78 cards answers",
  metaTitle: "Yes or no tarot: how each card answers",
  description:
    "Which tarot cards say yes, no or maybe, how the answer changes when a card is reversed and how to phrase your question well. With a table of all 78 cards.",
  excerpt:
    "One card, one question and an answer with nuance. What each of the 78 cards says, what happens when it is reversed and how to ask so the answer is actually useful.",
  keywords: ["yes or no tarot", "yes or no tarot cards", "tarot yes or no meaning", "reversed card yes or no"],
  cover: "m11",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "The yes or no spread is the simplest in tarot: one question, one card and one answer. That is why it is the favorite when you are torn between two paths and need something clearer than a hunch.",
    "But no card is a flat “yes” or “no”. Each one brings a nuance that matters as much as the answer. Here is how each of the 78 cards answers, how the answer changes when the card is reversed and how to phrase your question so it really helps you.",
    {
      note: [
        "Of the 78 cards, **{si} lean towards yes**, **{quizas} towards maybe** and **{no} towards no**.",
        "Reversed, the answer drops one step: yes becomes maybe and maybe becomes no.",
        "The answer points the way; the card's nuance tells you what to do with it.",
      ],
    },
  ],
  sections: [
    {
      h: "How a yes or no reading works",
      blocks: [
        "You think of a question that can be answered with yes or no, shuffle and draw a single card. The card is read in two layers: first which way it leans (yes, no or maybe), then what it tells you about the situation.",
        "Cards of progress, union or achievement, like [The Sun](card:m19) or [The Star](card:m17), lean towards yes. Cards of loss, conflict or blockage, like [The Tower](card:m16) or the [Ten of Swords](card:espadas-10), towards no. And those that speak of waiting, mystery or balance, like [The Moon](card:m18) or [The Hanged Man](card:m12), leave the answer open: it is a maybe.",
        { h3: "If the card comes up reversed" },
        "A reversed card doesn't flip the answer: it weakens it. This is the rule we use in Mistique: **yes** becomes **maybe**, **maybe** becomes **no** and **no** stays **no**. It makes sense: a reversed card usually speaks of the same energy, but blocked, delayed or turned inward. We explain it with examples in [the guide to reversed cards](blog:reversed-tarot-cards).",
      ],
    },
    {
      h: "How to phrase the question",
      blocks: [
        "The answer is only as clear as the question. A few rules change everything:",
        {
          list: [
            "**One thing at a time.** “Should I change jobs and move city?” is two questions.",
            "**About you and what you can do.** “Is it a good idea for me to message them?” works better than “Will they message me?”.",
            "**With a timeframe.** “Is this month a good time to…?” gives a more useful answer than a question with no time attached.",
            "**Once.** Repeating the question until you get the card you want cancels the answer. If you get a maybe, wait or use a larger spread.",
          ],
        },
        {
          table: [
            ["Instead of…", "Try"],
            ["Will they come back to me?", "Is it a good idea for me to take the first step and talk?"],
            ["Will things go well for me?", "Is this month a good time to present my project?"],
            ["Should I give it all up?", "Would taking a few days help me decide calmly?"],
          ],
        },
        "And an important note: tarot is a tool for reflection, not a substitute for professional advice. For decisions about health, money or legal matters, the card can help you sort out how you feel, not decide for you.",
      ],
    },
    {
      h: "Major arcana: yes, no or maybe",
      blocks: [
        "The 22 major arcana speak of the big themes, so their answer carries more weight. The strongest yeses are [The Sun](card:m19), [The Star](card:m17) and [The World](card:m21). The noes are [Death](card:m13), [The Devil](card:m15) and [The Tower](card:m16): they don't always announce something bad, but they do say that what you are asking about won't turn out the way you imagine. [The High Priestess](card:m02), [The Hermit](card:m09) and [The Moon](card:m18) ask for patience before answering.",
        { yesNo: "majors" },
        "Want to understand each one in depth? There is a summary of all 22 in [the major arcana and their meanings](blog:major-arcana-meanings).",
      ],
    },
    {
      h: "Wands: action, passion and projects",
      blocks: [
        "Wands are the suit of fire: initiative, desire and movement. That is why almost all of them say yes. The exceptions are the [Five of Wands](card:bastos-05) and the [Nine of Wands](card:bastos-09), which speak of competition and one last test (maybe), and the [Ten of Wands](card:bastos-10), which warns of carrying too much (no).",
        { yesNo: "bastos" },
      ],
    },
    {
      h: "Cups: emotions, relationships and intuition",
      blocks: [
        "Cups answer the questions of the heart. They are generous with yes, but the [Five of Cups](card:copas-05) (loss, grief) and the [Eight of Cups](card:copas-08) (walking away in search of something else) say no. The [Four](card:copas-04) and the [Seven of Cups](card:copas-07) leave a maybe: apathy in one case, too many options in the other.",
        { yesNo: "copas" },
      ],
    },
    {
      h: "Swords: the mind, truth and conflict",
      blocks: [
        "Swords are the most demanding suit: this is where the noes gather. From the Three to the Ten, almost all of them speak of pain, blockage or worry. Even so, the [Ace of Swords](card:espadas-01) (clarity) and the [Six of Swords](card:espadas-06) (turning the page) say yes, as do the Knight and the King.",
        { yesNo: "espadas" },
      ],
    },
    {
      h: "Pentacles: money, the body and material things",
      blocks: [
        "Pentacles answer with their feet on the ground. Most of them say yes, because they speak of work that bears fruit. The only no is the [Five of Pentacles](card:oros-05) (hardship); the [Two](card:oros-02), the [Four](card:oros-04) and the [Seven of Pentacles](card:oros-07) ask you to juggle, not to cling to control or to wait for the harvest.",
        { yesNo: "oros" },
      ],
    },
    {
      h: "When the answer is “maybe”",
      blocks: [
        "A maybe isn't a failed card: it is an answer in itself. It usually says that some information is still missing, that it depends on you or that the timing isn't right. Before asking again:",
        {
          steps: [
            "Read the card's nuance: is it asking you to wait, to look inward, to balance something?",
            "Check the question: was it one thing, about you, with a timeframe?",
            "If you need context, do a [three-card spread](blog:three-card-tarot-spread): past, present and future give you the story a single card can't tell.",
          ],
        },
        {
          cta: {
            title: "Ask the cards in Mistique",
            text: "The yes or no spread is free: one card, its answer and the nuance to understand it. With the free plan you get one reading a day.",
            button: "Ask my question",
          },
        },
      ],
    },
  ],
  related: ["questions-to-ask-tarot", "reversed-tarot-cards", "three-card-tarot-spread"],
};

export default post;
