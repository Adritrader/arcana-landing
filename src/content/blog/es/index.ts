import type { Post } from "../types";
import cartasDeNacimientoTarot from "./cartas-de-nacimiento-tarot";
import tarotMarsellaRiderWaite from "./tarot-marsella-rider-waite";
import tarotParaPrincipiantes from "./tarot-para-principiantes";
import arcanosMenores from "./arcanos-menores";
import cartasInvertidasTarot from "./cartas-invertidas-tarot";
import preguntasAlTarot from "./preguntas-al-tarot";
import cartaDelDiaTarot from "./carta-del-dia-tarot";
import arcanosMayoresSignificado from "./arcanos-mayores-significado";
import tiradaTresCartas from "./tirada-tres-cartas";
import tarotSiONo from "./tarot-si-o-no";

/** Artículos de este idioma, en el orden del índice del blog (a igual fecha de publicación). */
export const posts: Post[] = [cartasDeNacimientoTarot, tarotMarsellaRiderWaite, tarotParaPrincipiantes, arcanosMenores, cartasInvertidasTarot, preguntasAlTarot, cartaDelDiaTarot, arcanosMayoresSignificado, tiradaTresCartas, tarotSiONo];
