import type { Post } from "../types";
import tarotForBeginners from "./tarot-for-beginners";
import minorArcanaMeanings from "./minor-arcana-meanings";
import reversedTarotCards from "./reversed-tarot-cards";
import questionsToAskTarot from "./questions-to-ask-tarot";
import tarotCardOfTheDay from "./tarot-card-of-the-day";
import majorArcanaMeanings from "./major-arcana-meanings";
import threeCardTarotSpread from "./three-card-tarot-spread";
import yesOrNoTarot from "./yes-or-no-tarot";

/** Artículos de este idioma, en el orden del índice del blog (a igual fecha de publicación). */
export const posts: Post[] = [tarotForBeginners, minorArcanaMeanings, reversedTarotCards, questionsToAskTarot, tarotCardOfTheDay, majorArcanaMeanings, threeCardTarotSpread, yesOrNoTarot];
