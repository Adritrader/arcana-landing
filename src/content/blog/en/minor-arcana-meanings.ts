import type { Post } from "../types";

const post: Post = {
  slug: "minor-arcana-meanings",
  lang: "en",
  title: "The 56 minor arcana: what each suit and each card tells you",
  metaTitle: "Minor arcana meanings: all 56 cards explained",
  description:
    "What the 56 minor arcana mean: the four suits and their elements, what the numbers and the court cards say, and a short summary of every card.",
  excerpt:
    "Wands, Cups, Swords and Pentacles: what each suit is about, what the numbers from Ace to Ten mean, who the court cards are and a summary of all 56 cards.",
  keywords: ["minor arcana meanings", "minor arcana", "tarot suits", "tarot numbers meaning", "tarot court cards"],
  cover: "m01",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "The minor arcana are the 56 tarot cards that aren't major arcana. They are split into four suits (Wands, Cups, Swords and Pentacles) of 14 cards each: Ace to Ten, plus four court cards, the Page, the Knight, the Queen and the King.",
    "If the [major arcana](blog:major-arcana-meanings) speak of life's big themes, the minors tell the day-to-day story: what you do, what you feel, what you think and what you have. Here is the key to reading them without memorizing 56 meanings: what each suit says, what each number says and who the court cards are. Then, a summary of every card with a link to its full meaning.",
    {
      note: [
        "**The suit is the territory:** Wands, action; Cups, emotions; Swords, the mind; Pentacles, material things.",
        "**The number is the moment:** the Ace begins, the Five gets complicated, the Ten closes.",
        "**Suit plus number, card read:** the Five of Cups is a crisis (Five) in the emotional realm (Cups).",
      ],
    },
  ],
  sections: [
    {
      h: "The four suits and their elements",
      blocks: [
        "Each suit is linked to an element, and the element is the quickest way to understand its cards. [The Magician](card:m01) has them all on the table: a wand, a cup, a sword and a pentacle.",
        {
          table: [
            ["Suit", "Element", "What it is about", "Pace"],
            ["Wands", "Fire", "Action, passion, projects and initiative", "Days"],
            ["Cups", "Water", "Emotions, love, friendship and intuition", "Months"],
            ["Swords", "Air", "Ideas, decisions, truth and conflict", "Weeks"],
            ["Pentacles", "Earth", "Money, work, the body and home", "Years"],
          ],
        },
        "The pace column comes from classic cartomancy: Wands move in days; Swords, in weeks; Cups, in months; and Pentacles, in years. Mistique uses it in the Mistique+ detailed reading to tell you whether things will move faster or slower than the timeframe you chose. The major arcana don't set a pace: they mark a key moment.",
        "When one suit dominates a spread, it tells you which area of life the question is really about. In spreads of three cards or more, Mistique points it out in the reading as a whole.",
      ],
    },
    {
      h: "What the numbers mean: Ace to Ten",
      blocks: [
        "The numbers follow the same arc in all four suits: something is born, grows, gets complicated, recovers and closes. If you know what the number says and which territory the suit covers, the card is almost read.",
        {
          table: [
            ["Number", "Idea", "Example"],
            ["Ace", "Seed, beginning, opportunity", "[Ace of Cups](card:copas-01): a new feeling"],
            ["Two", "Choice, partnership, balance", "[Two of Cups](card:copas-02): a bond between equals"],
            ["Three", "First fruit, growth", "[Three of Pentacles](card:oros-03): teamwork"],
            ["Four", "Stability, pause", "[Four of Wands](card:bastos-04): celebrating what you have achieved"],
            ["Five", "Crisis, conflict, loss", "[Five of Pentacles](card:oros-05): hard times"],
            ["Six", "Relief, balance restored", "[Six of Swords](card:espadas-06): leaving the storm behind"],
            ["Seven", "Test, strategy, doubt", "[Seven of Wands](card:bastos-07): standing your ground"],
            ["Eight", "Movement, effort", "[Eight of Wands](card:bastos-08): everything speeds up"],
            ["Nine", "Almost there, intensity", "[Nine of Cups](card:copas-09): the wish come true"],
            ["Ten", "End of a cycle, fulfillment or burden", "[Ten of Swords](card:espadas-10): hitting rock bottom and starting to climb"],
          ],
        },
        "These are tendencies, not fixed rules. The [Three of Swords](card:espadas-03), for example, is one of the most painful cards in the deck, and the [Eight of Swords](card:espadas-08) is about feeling trapped more than moving forward. That is why every card has its own meaning.",
      ],
    },
    {
      h: "The court cards: Page, Knight, Queen and King",
      blocks: [
        "The 16 court cards can be read in two ways: as people in your life or as attitudes you are invited to take on. The [Queen of Cups](card:copas-13) can be someone very empathetic close to you, or an invitation to care for others without losing yourself.",
        {
          table: [
            ["Court card", "What it represents", "As an attitude"],
            ["Page", "Apprentice, messages, curiosity", "Starting to learn and looking with fresh eyes"],
            ["Knight", "Movement, pursuit, the drive of the suit", "Going after something, sometimes in too much of a hurry"],
            ["Queen", "Maturity, inner mastery, care", "Living the suit from the inside"],
            ["King", "Authority, outer mastery, responsibility", "Leading and deciding with what you already know"],
          ],
        },
        "When two or more court cards appear in a spread, other people play an important role in the story. Mistique's reading as a whole points that out too.",
      ],
    },
    {
      h: "Wands: the fire of action",
      blocks: [
        "Wands are the suit of fire: drive, initiative, projects and passion. When they dominate a spread, the question is about doing and moving, and things happen fast.",
        {
          cards: [
            ["bastos-01", "The spark that lights up a project. There is energy to start: use it while it lasts."],
            ["bastos-02", "With the world in your hand, it is time to decide where to grow. Plan before you leap."],
            ["bastos-03", "What you planted is under way. Look far ahead: results are on their way."],
            ["bastos-04", "Something deserves celebrating. Home, community and a stable base to build on."],
            ["bastos-05", "Many voices clash at once. Competition can be creative if nobody plays dirty."],
            ["bastos-06", "Victory and recognition: others see what you have achieved."],
            ["bastos-07", "Standing your ground with conviction, even under pressure."],
            ["bastos-08", "Everything speeds up: news, travel and answers arriving all at once."],
            ["bastos-09", "Tired close to the finish line. One last test before you get there."],
            ["bastos-10", "Carrying too much. Success came, but it weighs: time to let go or delegate."],
            ["bastos-11", "New curiosity and the urge to explore. An exciting message."],
            ["bastos-12", "Drive and adventure at a gallop. Courage, with the risk of going too fast."],
            ["bastos-13", "Charisma and confidence that rub off on others. Warm leadership."],
            ["bastos-14", "An entrepreneur's vision: turning ideas into action and inspiring by example."],
          ],
        },
      ],
    },
    {
      h: "Cups: the water of emotions",
      blocks: [
        "Cups are the suit of water: what you feel, love, friendship, intuition and creativity. They take center stage in love questions, and their pace is slower: that of months.",
        {
          cards: [
            ["copas-01", "A new feeling starts to flow: love, emotion and openness."],
            ["copas-02", "Two people recognize each other. A bond between equals, built on respect."],
            ["copas-03", "Friendship and celebration. Shared joy multiplies."],
            ["copas-04", "Apathy: something bores you and you don't see what is being offered. Look again."],
            ["copas-05", "Grieving what was lost. It hurts, but some cups are still standing."],
            ["copas-06", "Nostalgia, sweet memories and simple gestures."],
            ["copas-07", "Many options shine, but not all of them are real. Tell desire apart from illusion."],
            ["copas-08", "Leaving behind what no longer fulfills you to look for something deeper."],
            ["copas-09", "The wish card: what you asked for arrives. Enjoy it and be grateful."],
            ["copas-10", "Harmony at home and an emotional fulfillment that lasts."],
            ["copas-11", "Sensitivity, a tender surprise or an unexpected creative idea."],
            ["copas-12", "Romance and offers: someone arrives with their heart in their hand."],
            ["copas-13", "Empathy and intuition. Caring for others without losing yourself."],
            ["copas-14", "Emotional calm: feeling without being swept away."],
          ],
        },
      ],
    },
    {
      h: "Swords: the air of the mind",
      blocks: [
        "Swords are the suit of air: thoughts, decisions, truth and conflict. They have a reputation for being difficult, and there is some truth to it: 6 of their 14 cards lean towards no in a yes or no reading, more than in any other suit. But they also bring clarity: they cut through the fog.",
        {
          cards: [
            ["espadas-01", "A clear idea cuts through the fog. The truth breaks through."],
            ["espadas-02", "Indecision: closing your eyes so as not to choose. The truce can't last forever."],
            ["espadas-03", "A painful truth. Accepting it is what lets you heal."],
            ["espadas-04", "Rest and recovery. Stopping is also a way forward."],
            ["espadas-05", "Winning at any cost. Is this battle worth it?"],
            ["espadas-06", "Leaving rough waters for calmer ones. A soothing transition."],
            ["espadas-07", "Strategy and discretion, taking care not to cross the line into deceit."],
            ["espadas-08", "Feeling trapped when the bonds are loose. The way out is in your head."],
            ["espadas-09", "Anxiety and sleepless nights. Much of what you fear hasn't happened."],
            ["espadas-10", "Rock bottom: a painful but final ending. From here, the only way is up."],
            ["espadas-11", "An alert mind: observing, asking and learning."],
            ["espadas-12", "Going after the goal with quick decisions, sometimes without a plan."],
            ["espadas-13", "Clarity and independence. Saying what you think and setting boundaries."],
            ["espadas-14", "Reason and ethics: firm decisions based on facts."],
          ],
        },
      ],
    },
    {
      h: "Pentacles: the earth of material things",
      blocks: [
        "Pentacles are the suit of earth: money, work, the body, home and everything that is built slowly. It is the slowest suit, the one of years, and also one of the most favorable: only the [Five of Pentacles](card:oros-05) leans towards no.",
        {
          cards: [
            ["oros-01", "A real material opportunity: the seed of something prosperous."],
            ["oros-02", "Juggling several things at once. Flexibility and priorities."],
            ["oros-03", "Good work done as a team. Your craft is recognized."],
            ["oros-04", "Protecting what you have, without letting the fear of losing it stop you from enjoying it."],
            ["oros-05", "Scarcity, or feeling left out. Help is closer than it seems."],
            ["oros-06", "Giving and receiving in balance. Generosity comes back."],
            ["oros-07", "Patience: effort ripens slowly. A good time to review what you have invested."],
            ["oros-08", "Dedication and steady practice to master a craft."],
            ["oros-09", "Enjoying what you have cultivated. Independence and abundance."],
            ["oros-10", "Lasting prosperity: family, roots and legacy."],
            ["oros-11", "Eagerness to learn and build. A message about studies or money."],
            ["oros-12", "Moving slowly but surely. Consistency and method."],
            ["oros-13", "Down-to-earth abundance. Looking after your home and your finances."],
            ["oros-14", "Solid material success, stability and generosity."],
          ],
        },
      ],
    },
    {
      h: "How to read a minor arcana card in a spread",
      blocks: [
        {
          steps: [
            "**Look at the suit.** It tells you the territory: action, emotions, the mind or material things.",
            "**Look at the number or the court card.** The number marks the moment in the cycle; the court card, a person or an attitude.",
            "**Read its keywords.** With suit and number you already have an idea; the keywords sharpen it.",
            "**Check whether it is reversed.** The energy is the same, but held back or turned inward. We explain it in [the guide to reversed cards](blog:reversed-tarot-cards).",
            "**Connect it with its neighbors.** If several cards of the same suit appear, the territory is clear. If they mix with major arcana, the matter weighs more than it seems.",
          ],
        },
        "You can go over all 78 cards in [the card meanings index](card:index) and see how each one answers in [yes or no tarot](blog:yes-or-no-tarot).",
        {
          cta: {
            title: "Learn the suits with your card of the day",
            text: "Every day, Mistique sets aside one card for you, with its meaning and its advice. In a few weeks you will recognize each suit at a glance.",
            button: "Draw my card of the day",
          },
        },
      ],
    },
  ],
  related: ["major-arcana-meanings", "reversed-tarot-cards", "yes-or-no-tarot"],
};

export default post;
