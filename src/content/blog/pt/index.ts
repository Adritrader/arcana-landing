import type { Post } from "../types";
import taroParaIniciantes from "./taro-para-iniciantes";
import arcanosMenores from "./arcanos-menores";
import cartasInvertidasTaro from "./cartas-invertidas-taro";
import perguntasParaOTaro from "./perguntas-para-o-taro";
import cartaDoDiaTaro from "./carta-do-dia-taro";
import arcanosMaioresSignificado from "./arcanos-maiores-significado";
import tiragemTresCartas from "./tiragem-tres-cartas";
import taroSimOuNao from "./taro-sim-ou-nao";

/** Artículos de este idioma, en el orden del índice del blog (a igual fecha de publicación). */
export const posts: Post[] = [taroParaIniciantes, arcanosMenores, cartasInvertidasTaro, perguntasParaOTaro, cartaDoDiaTaro, arcanosMaioresSignificado, tiragemTresCartas, taroSimOuNao];
