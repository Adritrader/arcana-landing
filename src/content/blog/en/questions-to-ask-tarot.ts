import type { Post } from "../types";

const post: Post = {
  slug: "questions-to-ask-tarot",
  lang: "en",
  title: "What to ask the tarot: how to phrase your questions (with examples)",
  metaTitle: "Questions to ask tarot: examples and tips",
  description:
    "How to phrase questions for the tarot so the reading is useful: five rules, examples about love, work, money and wellbeing, and which questions to avoid.",
  excerpt:
    "A reading is only as clear as its question. Five rules to phrase it, examples by topic (love, work, money, wellbeing) and the questions worth avoiding.",
  keywords: ["questions to ask tarot", "tarot questions", "how to ask tarot a question", "love questions to ask tarot"],
  cover: "m02",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "The best tarot question is open, is about you and has a timeframe. “What can I do this month to look after my relationship?” works much better than “Do they love me?”.",
    "A reading is only as clear as its question. Here are five rules to phrase it, ready-to-use examples by topic and the questions worth avoiding.",
    {
      note: [
        "Ask **what you can do**, not only what will happen.",
        "**One topic and a timeframe:** the next few weeks, this month, the next 3 months or this year.",
        "**Only once:** repeating the question until another card comes up cancels the answer.",
      ],
    },
  ],
  sections: [
    {
      h: "Five rules for a good question",
      blocks: [
        {
          steps: [
            "**Choose the type of question.** Open questions (“what…?”, “how…?”) give more information and help you understand a situation. Yes or no questions help you decide quickly between two paths: see how they work in [yes or no tarot](blog:yes-or-no-tarot).",
            "**Ask about yourself.** Tarot speaks of your side of the story. “What do I need to understand about this relationship?” works better than “What do they think of me?”.",
            "**Give it a timeframe.** “What can I do this quarter to move my project forward?” gives a more useful reading than a question with no time attached.",
            "**One topic at a time.** “Should I change jobs and move city?” is two questions. Ask them separately.",
            "**Ask once.** If you don't like the answer, don't repeat the spread: read it calmly, or wait a few days and ask a different question.",
          ],
        },
        {
          table: [
            ["Instead of…", "Try"],
            ["Do they love me?", "What can I bring to this relationship now?"],
            ["Will things go well for me?", "What would help me move forward at work this month?"],
            ["Will they come back?", "What do I need to understand about what happened to move on?"],
            ["Will I have money?", "What attitude towards money would serve me this year?"],
          ],
        },
      ],
    },
    {
      h: "Example questions by topic",
      blocks: [
        "Use them as they are or adapt them to your situation. They are all about you and can be narrowed down with a timeframe.",
        { h3: "Love" },
        {
          list: [
            "What can I bring to this relationship right now?",
            "What is stopping me from opening up to someone new?",
            "What do I need to understand about my last relationship so I don't repeat it?",
            "How can I nurture the bond with my partner this month?",
          ],
        },
        { h3: "Work" },
        {
          list: [
            "What is holding me back from asking for the change I want?",
            "What can I do over the next 3 months to move my project forward?",
            "What should I keep in mind before accepting this offer?",
            "Where does my strength lie in this team?",
          ],
        },
        { h3: "Money" },
        {
          list: [
            "Which habit would help me get my finances in order this year?",
            "What attitude towards money would serve me this month?",
            "What am I not seeing about this financial decision?",
          ],
        },
        { h3: "Wellbeing" },
        {
          list: [
            "What has been draining my energy lately?",
            "What small change would help me feel better this month?",
            "What do I need to let go of to live more calmly?",
          ],
        },
        { h3: "For you, with no specific topic" },
        {
          list: [
            "What do I need to know today?",
            "What energy is with me this week?",
            "What lesson is this stage of my life bringing me?",
          ],
        },
      ],
    },
    {
      h: "How a reading works in Mistique",
      blocks: [
        "In Mistique, a reading starts just like this guide: you choose the topic (love, work, money, wellbeing, “my future” or yes or no), write your question and pick a timeframe (the next few weeks, this month, the next 3 months or this year). The app chooses the spread that best fits the topic:",
        {
          table: [
            ["Topic", "Spread", "Cards"],
            ["Love", "Heart spread: you, the other person, the bond, the obstacle and the potential", "5"],
            ["Work and money", "The path: where you stand, what holds you back, what helps you and what is coming", "4"],
            ["Wellbeing", "Mind, body, spirit", "3"],
            ["My future", "Past, present, future", "3"],
            ["Yes or no", "One card, one answer", "1"],
          ],
        },
        "When you reveal the cards you get the reading of each one according to the topic (for love, its meaning in love; for work and money, at work) and the trend of the spread: whether it points in your favor, against you or whether the answer is still open. The free plan includes one reading a day; with Mistique+ they are unlimited.",
      ],
    },
    {
      h: "Questions worth avoiding",
      blocks: [
        {
          list: [
            "**About other people's private lives.** “Are they cheating on me?” or “What are they doing right now?” put the focus where you can't act. Rephrase: “What do I need in order to trust this relationship?”.",
            "**Those looking for an exact date.** Tarot speaks of trends and rhythms, not of days on the calendar.",
            "**Those expecting the card to decide for you** on health, money or legal matters. Tarot helps you sort out how you feel; to decide, consult a professional.",
            "**The same question, over and over.** If you are looking for a different answer, what you usually need is a different question.",
            "**Two questions in one.** Separate the topics and do one reading for each.",
          ],
        },
      ],
    },
    {
      h: "Before you ask: one minute",
      blocks: [
        {
          steps: [
            "**Breathe** and think about the situation, not about the answer you want to hear.",
            "**Write the question down.** If it doesn't fit on one line, it is probably two.",
            "**Check it:** is it about you? Does it have a timeframe? Is it a single topic?",
            "**Shuffle or tap** and accept the first answer.",
          ],
        },
        "And if you want to practice with something simpler, start with [the card of the day](blog:tarot-card-of-the-day): no question needed, just one minute in the morning.",
        {
          cta: {
            title: "Do today's reading",
            text: "Choose a topic and a timeframe, write your question and find out what the cards tell you. One reading a day is free.",
            button: "Start my reading",
          },
        },
      ],
    },
  ],
  related: ["yes-or-no-tarot", "three-card-tarot-spread", "tarot-for-beginners"],
};

export default post;
