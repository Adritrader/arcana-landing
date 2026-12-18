import type { Post } from "../types";

const post: Post = {
  slug: "tarocchi-si-o-no",
  lang: "it",
  title: "Tarocchi sì o no: cosa risponde ognuna delle 78 carte",
  metaTitle: "Tarocchi sì o no: cosa risponde ogni carta",
  description:
    "Quali carte dei tarocchi dicono sì, no o forse, come cambia la risposta se la carta esce rovesciata e come formulare bene la domanda. Con tutte le 78.",
  excerpt:
    "Una carta, una domanda e una risposta con sfumature. Cosa dice ognuno dei 78 arcani, cosa succede se esce rovesciato e come chiedere perché la risposta ti serva.",
  keywords: ["tarocchi sì o no", "carte dei tarocchi che dicono sì", "tarocchi sì o no significato", "carta rovesciata sì o no"],
  cover: "m11",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "La stesa sì o no è la più semplice dei tarocchi: una domanda, una carta e una risposta. Per questo è la preferita quando sei in dubbio tra due strade e ti serve qualcosa di più chiaro di una sensazione.",
    "Ma nessuna carta è un «sì» o un «no» e basta. Ognuna porta una sfumatura che conta quanto la risposta. Ecco cosa risponde ognuno dei 78 arcani, come cambia la risposta quando la carta esce rovesciata e come formulare la domanda perché ti serva davvero.",
    {
      note: [
        "Delle 78 carte, **{si} tendono al sì**, **{quizas} al forse** e **{no} al no**.",
        "Rovesciata, la risposta scende di un gradino: il sì diventa forse e il forse diventa no.",
        "La risposta orienta; è la sfumatura della carta a dirti cosa farne.",
      ],
    },
  ],
  sections: [
    {
      h: "Come funziona una stesa sì o no",
      blocks: [
        "Pensi a una domanda a cui si può rispondere con sì o con no, mescoli ed estrai una sola carta. La carta si legge su due livelli: prima da che parte pende (sì, no o forse), poi cosa ti racconta della situazione.",
        "Le carte di avanzamento, unione o successo, come [Il Sole](card:m19) o [La Stella](card:m17), tendono al sì. Quelle di perdita, conflitto o blocco, come [La Torre](card:m16) o il [Dieci di Spade](card:espadas-10), al no. E quelle che parlano di attesa, mistero o equilibrio, come [La Luna](card:m18) o [L'Appeso](card:m12), lasciano la risposta in sospeso: è un forse.",
        { h3: "Se la carta esce rovesciata" },
        "Una carta rovesciata non capovolge la risposta: la indebolisce. È il criterio che usiamo in Mistique: il **sì** diventa **forse**, il **forse** diventa **no** e il **no** resta **no**. Ha senso: la carta rovesciata di solito parla della stessa energia, ma bloccata, rimandata o vissuta dentro di te. Lo spieghiamo con degli esempi nella [guida alle carte rovesciate](blog:carte-rovesciate-tarocchi).",
      ],
    },
    {
      h: "Come formulare la domanda",
      blocks: [
        "La risposta è chiara solo quanto la domanda. Poche regole cambiano tutto:",
        {
          list: [
            "**Una cosa alla volta.** «Cambio lavoro e città?» sono due domande.",
            "**Su di te e su ciò che puoi fare.** «Mi conviene mandare io un messaggio?» funziona meglio di «Riceverò un messaggio?».",
            "**Con un tempo.** «Questo mese è il momento giusto per…?» dà una risposta più utile di una domanda senza scadenza.",
            "**Una volta.** Ripetere la domanda finché esce la carta che vuoi annulla la risposta. Se esce un forse, aspetta o usa una stesa più ampia.",
          ],
        },
        {
          table: [
            ["Invece di…", "Meglio così"],
            ["Tornerà da me?", "Mi conviene fare il primo passo e parlarne?"],
            ["Mi andrà bene?", "Questo mese è il momento giusto per presentare il mio progetto?"],
            ["Devo mollare tutto?", "Prendermi qualche giorno mi aiuta a decidere con calma?"],
          ],
        },
        "E una nota importante: i tarocchi sono uno strumento per riflettere, non sostituiscono il parere di un professionista. Per decisioni di salute, di soldi o questioni legali, la carta può aiutarti a mettere ordine in ciò che senti, non a decidere al posto tuo.",
      ],
    },
    {
      h: "Arcani maggiori: sì, no o forse",
      blocks: [
        "I 22 arcani maggiori parlano dei grandi temi, quindi la loro risposta pesa di più. I sì più netti sono [Il Sole](card:m19), [La Stella](card:m17) e [Il Mondo](card:m21). I no, [La Morte](card:m13), [Il Diavolo](card:m15) e [La Torre](card:m16): non sempre annunciano qualcosa di brutto, ma dicono che ciò che chiedi non andrà come lo immagini. [La Papessa](card:m02), [L'Eremita](card:m09) o [La Luna](card:m18) chiedono pazienza prima di rispondere.",
        { yesNo: "majors" },
        "Vuoi capire a fondo ognuno di loro? Trovi un riassunto dei 22 in [gli arcani maggiori e il loro significato](blog:arcani-maggiori-significato).",
      ],
    },
    {
      h: "Bastoni: azione, passione e progetti",
      blocks: [
        "I Bastoni sono il seme del fuoco: iniziativa, desiderio e movimento. Per questo quasi tutti dicono sì. Le eccezioni sono il [Cinque di Bastoni](card:bastos-05) e il [Nove di Bastoni](card:bastos-09), che parlano di competizione e di un'ultima prova (forse), e il [Dieci di Bastoni](card:bastos-10), che avverte di un carico eccessivo (no).",
        { yesNo: "bastos" },
      ],
    },
    {
      h: "Coppe: emozioni, legami e intuizione",
      blocks: [
        "Le Coppe rispondono alle domande del cuore. Sono generose con il sì, ma il [Cinque di Coppe](card:copas-05) (perdita, lutto) e l'[Otto di Coppe](card:copas-08) (andarsene in cerca d'altro) dicono no. Il [Quattro](card:copas-04) e il [Sette di Coppe](card:copas-07) lasciano un forse: apatia in un caso, troppe opzioni nell'altro.",
        { yesNo: "copas" },
      ],
    },
    {
      h: "Spade: mente, verità e conflitto",
      blocks: [
        "Le Spade sono il seme più esigente: è qui che si concentrano i no. Dal Tre al Dieci, quasi tutte parlano di dolore, blocco o preoccupazione. Eppure l'[Asso di Spade](card:espadas-01) (chiarezza) e il [Sei di Spade](card:espadas-06) (voltare pagina) dicono sì, come il Cavaliere e il Re.",
        { yesNo: "espadas" },
      ],
    },
    {
      h: "Denari: soldi, corpo e mondo materiale",
      blocks: [
        "I Denari rispondono con i piedi per terra. La maggior parte dice sì, perché parla di un lavoro che dà frutti. L'unico no è il [Cinque di Denari](card:oros-05) (scarsità); il [Due](card:oros-02), il [Quattro](card:oros-04) e il [Sette di Denari](card:oros-07) chiedono di destreggiarsi, di non aggrapparsi al controllo o di aspettare il raccolto.",
        { yesNo: "oros" },
      ],
    },
    {
      h: "Quando la risposta è «forse»",
      blocks: [
        "Un forse non è una carta sbagliata: è una risposta di per sé. Di solito dice che mancano ancora informazioni, che dipende da te o che non è il momento. Prima di chiedere di nuovo:",
        {
          steps: [
            "Leggi la sfumatura della carta: ti chiede di aspettare, di guardarti dentro, di riequilibrare qualcosa?",
            "Rivedi la domanda: era una sola cosa, su di te, con un tempo?",
            "Se ti serve contesto, fai una [stesa a tre carte](blog:stesa-tre-carte): passato, presente e futuro ti danno la storia che una carta sola non riesce a raccontare.",
          ],
        },
        {
          cta: {
            title: "Chiedi alle carte su Mistique",
            text: "La stesa sì o no è gratuita: una carta, la sua risposta e la sfumatura per capirla. Con il piano gratuito hai una domanda al giorno.",
            button: "Fai la mia domanda",
          },
        },
      ],
    },
  ],
  related: ["domande-ai-tarocchi", "carte-rovesciate-tarocchi", "stesa-tre-carte"],
};

export default post;
