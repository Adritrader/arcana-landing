import type { Post } from "../types";

const post: Post = {
  slug: "carte-di-nascita-tarocchi",
  lang: "it",
  title: "Carte di nascita dei tarocchi: come calcolare le tue e la tua carta dell'anno",
  metaTitle: "Carte di nascita dei tarocchi: come calcolarle",
  description:
    "Calcola le tue carte di nascita dei tarocchi con la tua data: la carta della personalità e quella dell'anima, tutte le coppie e la tua carta dell'anno.",
  excerpt:
    "Somma la tua data di nascita e scopri gli arcani maggiori che ti accompagnano per tutta la vita. Il calcolo passo per passo, le coppie possibili e la tua carta dell'anno.",
  keywords: ["carta di nascita tarocchi", "arcano di nascita", "calcolo arcano di nascita", "carta dell'anno tarocchi", "tarocchi data di nascita"],
  cover: "m19",
  published: "2026-12-22",
  updated: "2026-12-22",
  intro: [
    "Le carte di nascita dei tarocchi sono gli arcani maggiori che si ottengono sommando la propria data di nascita: giorno, mese e anno. Quasi sempre sono due, la carta della tua personalità e quella della tua anima, e non cambiano mai. Il metodo si è diffuso con i libri di Mary K. Greer ed è quello che usa Mistique.",
    "Ecco il calcolo passo per passo, con esempi, tutte le combinazioni possibili e come la stessa somma ti dà la tua carta dell'anno.",
  ],
  sections: [
    {
      h: "Come calcolare le tue carte di nascita",
      blocks: [
        {
          steps: [
            "**Somma giorno, mese e anno di nascita** come numeri interi. Per una nascita il 13 agosto 1997: 13 + 8 + 1997 = 2018.",
            "**Somma le cifre del risultato**: 2 + 0 + 1 + 8 = 11.",
            "**Se supera 22, somma di nuovo le cifre** finché non arrivi a 22 o meno.",
            "**Quel numero è la tua carta della personalità**, l'arcano maggiore che lo porta. L'11 è [la Giustizia](card:m11).",
            "**Se ha due cifre, sommale** e ottieni la tua carta dell'anima: 1 + 1 = 2, [la Papessa](card:m02).",
          ],
        },
        "Se il numero ha già una sola cifra, da 1 a 9, la carta della personalità e quella dell'anima coincidono: una sola carta, che vale doppio.",
        {
          note: [
            "**In breve:** giorno + mese + anno → somma delle cifre fino a 22 o meno → carta della personalità → somma delle sue cifre → carta dell'anima.",
          ],
        },
      ],
    },
    {
      h: "I casi speciali: il 19 e il 22",
      blocks: [
        {
          list: [
            "**Con il 19 hai tre carte**: [il Sole](card:m19) (19), [la Ruota della Fortuna](card:m10) (1 + 9 = 10) e [il Mago](card:m01) (1 + 0 = 1). Succede, per esempio, a chi è nato il 1° novembre 1960: 1 + 11 + 1960 = 1972, e 1 + 9 + 7 + 2 = 19.",
            "**Con il 22 la carta è [il Matto](card:m00)**, che nei tarocchi è lo 0, e la sua coppia è [l'Imperatore](card:m04) (2 + 2 = 4). Per esempio, il 1° gennaio 1991: 1 + 1 + 1991 = 1993, e 1 + 9 + 9 + 3 = 22.",
          ],
        },
        "**Somma i numeri interi, non cifra per cifra.** Alcuni siti sommano la data una cifra alla volta. La carta dell'anima esce uguale, ma quella della personalità può cambiare: per il 5 maggio 2005, la somma dei numeri interi dà 8 e quella delle cifre 17. Mistique segue il metodo di Greer, con giorno, mese e anno interi.",
      ],
    },
    {
      h: "Tutte le coppie possibili",
      blocks: [
        {
          table: [
            ["Numero", "Personalità", "Anima"],
            ["Da 1 a 9", "La stessa carta", "La stessa carta"],
            ["10", "[La Ruota della Fortuna](card:m10)", "[Il Mago](card:m01)"],
            ["11", "[La Giustizia](card:m11)", "[La Papessa](card:m02)"],
            ["12", "[L'Appeso](card:m12)", "[L'Imperatrice](card:m03)"],
            ["13", "[La Morte](card:m13)", "[L'Imperatore](card:m04)"],
            ["14", "[La Temperanza](card:m14)", "[Il Papa](card:m05)"],
            ["15", "[Il Diavolo](card:m15)", "[Gli Amanti](card:m06)"],
            ["16", "[La Torre](card:m16)", "[Il Carro](card:m07)"],
            ["17", "[La Stella](card:m17)", "[La Forza](card:m08)"],
            ["18", "[La Luna](card:m18)", "[L'Eremita](card:m09)"],
            ["19", "[Il Sole](card:m19) e [la Ruota della Fortuna](card:m10)", "[Il Mago](card:m01)"],
            ["20", "[Il Giudizio](card:m20)", "[La Papessa](card:m02)"],
            ["21", "[Il Mondo](card:m21)", "[L'Imperatrice](card:m03)"],
            ["22", "[Il Matto](card:m00)", "[L'Imperatore](card:m04)"],
          ],
        },
        "La carta dell'anima è sempre tra 1 e 9, quindi le coppie formano famiglie: l'1, il 10 e il 19 condividono la spinta del Mago; il 2, l'11 e il 20, l'intuizione della Papessa.",
        "Mistique usa la numerazione del Rider-Waite-Smith, con la Forza all'8 e la Giustizia all'11. Nei tarocchi di Marsiglia sono invertite: lo spieghiamo in [tarocchi di Marsiglia o Rider-Waite](blog:tarocchi-marsiglia-rider-waite).",
      ],
    },
    {
      h: "Cosa dice la tua carta dell'anima",
      blocks: [
        "La carta dell'anima ti accompagna nel profondo; quella della personalità è il modo in cui la vivi verso l'esterno. Leggile come uno specchio per riflettere su di te, non come un destino già scritto. Ecco le nove carte dell'anima, con le loro parole chiave in Mistique:",
        {
          cards: [
            ["m01", "Fai succedere le cose. La tua sfida è mettere il tuo talento al servizio di un'intenzione, senza disperderti."],
            ["m02", "Sai più di quanto dici. La tua forza è l'intuizione e l'ascolto di te prima di agire."],
            ["m03", "Crei e ti prendi cura. Ciò che tocchi cresce, a cominciare da te."],
            ["m04", "Hai bisogno di ordine per sentirti in libertà, e costruisci strutture che sostengono gli altri."],
            ["m05", "Impari e insegni. Cerchi un senso e un luogo a cui appartenere."],
            ["m06", "La tua vita si muove tra scelte e legami. Scegliere secondo i tuoi valori è il tuo apprendimento."],
            ["m07", "Avanzi con determinazione. La tua sfida è tenere le redini senza forzare la strada."],
            ["m08", "La tua è una forza tranquilla: coraggio con compassione e padronanza di fronte a ciò che spaventa."],
            ["m09", "Hai bisogno di silenzio per trovare le tue risposte, e poi le condividi."],
          ],
        },
        "Se il tuo numero ha due cifre, la carta della personalità colora quella dell'anima. Un 17 vive la Forza attraverso la speranza della [Stella](card:m17); un 11 vive la Papessa attraverso la verità della [Giustizia](card:m11).",
      ],
    },
    {
      h: "La tua carta dell'anno",
      blocks: [
        "Con la stessa somma, mettendo l'anno in corso al posto dell'anno di nascita, ottieni la tua carta dell'anno: il tema che ti accompagna in quell'anno. Conta solo la prima carta.",
        "Per chi è nato il 13 agosto, nel 2027: 13 + 8 + 2027 = 2048, e 2 + 0 + 4 + 8 = 14, [la Temperanza](card:m14). Un anno per cercare l'equilibrio e avere pazienza.",
        "È un buon esercizio per gennaio: annota la tua carta dell'anno nel diario e tornaci ogni due o tre mesi. Per sapere come leggere una carta singola, leggi [la carta del giorno](blog:carta-del-giorno-tarocchi): il metodo è lo stesso.",
      ],
    },
    {
      h: "Non è la carta del tuo segno",
      blocks: [
        "Anche il tuo segno zodiacale ha un arcano maggiore, ma viene dall'astrologia, non dai numeri. Secondo la Golden Dawn, l'Ariete è [l'Imperatore](card:m04), il Leone [la Forza](card:m08) e la Bilancia [la Giustizia](card:m11). Puoi essere un 17 di nascita e dell'Ariete: sono due sguardi diversi che si completano.",
        "In Mistique, «Il tuo cielo» calcola le tue carte di nascita e la tua carta dell'anno quando aggiungi la tua data di nascita. La data resta salvata nel tuo account e puoi cancellarla quando vuoi.",
        {
          cta: {
            title: "Scopri le tue carte di nascita",
            text: "Con Mistique+, «Il tuo cielo» calcola le tue carte di nascita e la tua carta dell'anno. Il piano annuale inizia con 7 giorni gratis se è il tuo primo abbonamento.",
            button: "Vedi le mie carte",
          },
        },
      ],
    },
  ],
  related: ["arcani-maggiori-significato", "carta-del-giorno-tarocchi", "tarocchi-marsiglia-rider-waite"],
};

export default post;
