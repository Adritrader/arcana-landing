import type { Post } from "../types";
import carteDiNascitaTarocchi from "./carte-di-nascita-tarocchi";
import tarocchiMarsigliaRiderWaite from "./tarocchi-marsiglia-rider-waite";
import tarocchiPerPrincipianti from "./tarocchi-per-principianti";
import arcaniMinori from "./arcani-minori";
import carteRovesciateTarocchi from "./carte-rovesciate-tarocchi";
import domandeAiTarocchi from "./domande-ai-tarocchi";
import cartaDelGiornoTarocchi from "./carta-del-giorno-tarocchi";
import arcaniMaggioriSignificato from "./arcani-maggiori-significato";
import stesaTreCarte from "./stesa-tre-carte";
import tarocchiSiONo from "./tarocchi-si-o-no";

/** Artículos de este idioma, en el orden del índice del blog (a igual fecha de publicación). */
export const posts: Post[] = [carteDiNascitaTarocchi, tarocchiMarsigliaRiderWaite, tarocchiPerPrincipianti, arcaniMinori, carteRovesciateTarocchi, domandeAiTarocchi, cartaDelGiornoTarocchi, arcaniMaggioriSignificato, stesaTreCarte, tarocchiSiONo];
