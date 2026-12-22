import type { Post } from "../types";
import cartesDeNaissanceTarot from "./cartes-de-naissance-tarot";
import tarotDeMarseilleRiderWaite from "./tarot-de-marseille-rider-waite";
import tarotDebutant from "./tarot-debutant";
import arcanesMineurs from "./arcanes-mineurs";
import cartesInverseesTarot from "./cartes-inversees-tarot";
import questionsAPoserAuTarot from "./questions-a-poser-au-tarot";
import carteDuJourTarot from "./carte-du-jour-tarot";
import arcanesMajeursSignification from "./arcanes-majeurs-signification";
import tirage3Cartes from "./tirage-3-cartes";
import tarotOuiNon from "./tarot-oui-non";

/** Artículos de este idioma, en el orden del índice del blog (a igual fecha de publicación). */
export const posts: Post[] = [cartesDeNaissanceTarot, tarotDeMarseilleRiderWaite, tarotDebutant, arcanesMineurs, cartesInverseesTarot, questionsAPoserAuTarot, carteDuJourTarot, arcanesMajeursSignification, tirage3Cartes, tarotOuiNon];
