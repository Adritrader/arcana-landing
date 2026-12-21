import type { LegalContent } from "./types";

const it: LegalContent = {
  terms: {
    title: "Termini e condizioni",
    description: "Condizioni d’uso di Mistique Tarot e dell’abbonamento Mistique+: account, pagamenti, rinnovo, disdetta e recesso.",
    intro: [
      "Questi termini regolano l’uso di {site} e dell’app web {app} (insieme, «Mistique»), offerti da {company}. Usando Mistique accetti questi termini. Leggili con calma: li abbiamo scritti perché si capiscano.",
    ],
    sections: [
      {
        h: "Che cos’è Mistique",
        blocks: [
          "Mistique è un’app di tarocchi per tutti i giorni: carta del giorno, domande e stese, diario, significato delle 78 carte e mazzi storici. Funziona nel browser, senza scaricare nulla.",
          "Le carte vengono mescolate sul nostro server con casualità crittografica. I significati sono scritti a mano.",
        ],
      },
      {
        h: "Intrattenimento, non consulenza professionale",
        blocks: [
          "Mistique è **intrattenimento e uno strumento di riflessione personale**. Le letture non predicono il futuro e non sostituiscono il parere di un professionista medico, psicologico, legale o finanziario. Non prendere decisioni importanti basandoti solo su di esse.",
          "Se stai attraversando un momento difficile, parlane con una persona di fiducia o con un professionista.",
        ],
      },
      {
        h: "Età minima",
        blocks: [
          "Per usare Mistique devi avere almeno 16 anni. Per sottoscrivere Mistique+ devi essere maggiorenne o avere il permesso di un genitore o tutore legale.",
        ],
      },
      {
        h: "Il tuo account",
        blocks: [
          "Puoi accedere con Google o con e-mail e password. Custodisci i tuoi dati di accesso: ciò che viene fatto dal tuo account si considera fatto da te. Se pensi che qualcuno vi sia entrato, [scrivici](@contact).",
          "Puoi eliminare il tuo account quando vuoi dall’app. Quando lo fai, cancelliamo i tuoi dati (vedi l’[informativa sulla privacy](@privacy)) e, se hai Mistique+, disdiciamo anche l’abbonamento.",
        ],
      },
      {
        h: "Piano gratuito e Mistique+",
        blocks: [
          "Mistique è gratuito, con alcuni limiti. **Mistique+** è un abbonamento a pagamento, mensile o annuale, che rimuove quei limiti e aggiunge funzioni come tutte le stese, la lettura dettagliata o i mazzi storici. Che cosa include ogni piano è spiegato nell’app prima del pagamento.",
          {
            list: [
              "**Prezzo.** Vedrai il prezzo finale, comprese le imposte applicabili, prima di confermare il pagamento.",
              "**Pagamento.** I pagamenti sono gestiti da Stripe. Non vediamo né conserviamo mai i dati della tua carta.",
              "**Prova gratuita.** Il piano annuale può includere alcuni giorni di prova gratuita per chi non ha mai avuto un abbonamento. Se non disdici prima della fine, l’abbonamento parte e viene addebitato il primo periodo. Te lo indichiamo al momento dell’acquisto.",
              "**Rinnovo automatico.** L’abbonamento si rinnova alla fine di ogni periodo e viene addebitato lo stesso importo finché non lo disdici.",
              "**Disdetta.** Puoi disdire quando vuoi da Tu → Mistique+. Mantieni Mistique+ fino alla fine del periodo già pagato e non ti verrà addebitato altro.",
              "**Variazioni di prezzo.** Se cambiamo il prezzo, ti avviseremo in anticipo e il nuovo prezzo si applicherà solo dal rinnovo successivo. Potrai disdire prima se non ti va bene.",
            ],
          },
        ],
      },
      {
        h: "Diritto di recesso",
        blocks: [
          "Se vivi nell’Unione europea, hai **14 giorni di calendario** dalla sottoscrizione per recedere da Mistique+ senza dover fornire alcuna motivazione.",
          "Al momento dell’acquisto ci chiedi di attivare subito il servizio. Per questo, se recedi entro quel termine, ti rimborsiamo quanto pagato al netto della parte proporzionale al tempo in cui hai già usato Mistique+. Durante la prova gratuita non viene addebitato nulla.",
          "Per recedere, scrivi a [{email}](mailto:{email}) dall’e-mail del tuo account dicendo che vuoi recedere. Ti rimborseremo entro 14 giorni, con lo stesso metodo di pagamento.",
        ],
      },
      {
        h: "Uso consentito",
        blocks: [
          "Ti chiediamo di usare Mistique con buon senso. In particolare, non puoi:",
          {
            list: [
              "usarlo per scopi illegali o per molestare altre persone o fingerti qualcun altro;",
              "tentare di accedere ad account o dati che non sono tuoi, o aggirare i limiti del piano gratuito;",
              "copiare i contenuti in modo massivo, automatizzato o per un altro servizio;",
              "sovraccaricare, attaccare o tentare di smontare il servizio o il suo codice.",
            ],
          },
          "Se qualcuno viola gravemente queste regole, possiamo sospendere o chiudere il suo account. Se è il tuo caso, ti spiegheremo il motivo e potrai rispondere.",
        ],
      },
      {
        h: "Proprietà intellettuale",
        blocks: [
          "I testi, il design, il codice, i mazzi originali (Celeste e Classico), il marchio e il logo di Mistique appartengono a {company} o sono usati su licenza. Puoi usarli all’interno dell’app e condividere le tue carte con gli strumenti che offre, ma non copiarli né distribuirli per altri scopi.",
          "I mazzi storici sono riproduzioni di opere di pubblico dominio provenienti dalla Bibliothèque nationale de France (Gallica) e da Wikimedia Commons, raccolte da Tarotarium.",
          "Quello che scrivi nel tuo diario è tuo. Lo conserviamo solo per mostrarlo a te.",
        ],
      },
      {
        h: "Disponibilità e modifiche al servizio",
        blocks: [
          "Lavoriamo perché Mistique funzioni sempre, ma possono verificarsi interruzioni per manutenzione, guasti o cause indipendenti da noi. Continueremo a migliorare l’app e a volte modificheremo o rimuoveremo delle funzioni. Se una modifica peggiora in modo rilevante ciò che paghi con Mistique+, ti avviseremo e potrai disdire senza costi.",
        ],
      },
      {
        h: "Responsabilità",
        blocks: [
          "Rispondiamo di Mistique nei termini previsti dalla legge. Non siamo responsabili delle decisioni che prendi in base alle letture né dei danni indiretti. Nulla in questi termini limita i diritti che la legge ti riconosce come consumatore né la nostra responsabilità in caso di dolo o colpa grave.",
        ],
      },
      {
        h: "Modifiche a questi termini",
        blocks: [
          "Se modifichiamo questi termini in modo rilevante, ti avviseremo nell’app o via e-mail prima che si applichino. Se non sei d’accordo, puoi disdire Mistique+ ed eliminare il tuo account.",
        ],
      },
      {
        h: "Legge applicabile e reclami",
        blocks: [
          "Questi termini sono regolati dalla legge spagnola. Se sei un consumatore, mantieni la tutela delle norme imperative del tuo paese di residenza e puoi rivolgerti ai tribunali del tuo domicilio.",
          "Se hai un problema, scrivici prima a [{email}](mailto:{email}): quasi tutto si risolve parlando. Puoi anche rivolgerti alle autorità per la tutela dei consumatori del tuo paese.",
        ],
      },
    ],
  },

  privacy: {
    title: "Informativa sulla privacy",
    description: "Quali dati tratta Mistique Tarot, per quali scopi, con chi li condivide, per quanto tempo li conserva e come esercitare i tuoi diritti.",
    intro: [
      {
        note: [
          "Chiediamo solo ciò che serve a far funzionare Mistique.",
          "Non vendiamo i tuoi dati e non li usiamo per la pubblicità.",
          "La tua data di nascita è facoltativa e puoi cancellarla quando vuoi.",
          "Puoi eliminare il tuo account e i tuoi dati quando vuoi dall’app.",
          "Le statistiche d’uso, sul sito e nell’app, si attivano solo se le accetti.",
        ],
      },
      "Questa informativa spiega come trattiamo i tuoi dati quando visiti {site} e quando usi l’app web {app}.",
    ],
    sections: [
      {
        h: "Titolare del trattamento",
        blocks: [{ owner: true }, "Per qualsiasi domanda sui tuoi dati, scrivici a [{email}](mailto:{email})."],
      },
      {
        h: "Quali dati trattiamo",
        blocks: [
          {
            list: [
              "**Quando visiti il sito:** dati tecnici della connessione (indirizzo IP, browser, pagine visitate). Se accetti i cookie statistici, anche quali pagine vedi e quali pulsanti tocchi, che misuriamo con Google Analytics tramite Google Tag Manager.",
              "**Quando usi l’app:** la tua e-mail, il nome che scegli (o quello del tuo account Google) e un identificativo utente; le tue preferenze (lingua, fuso orario, mazzo); le tue stese e le domande che scrivi, le note del diario e il tuo umore; e la tua attività (serie e statistiche).",
              "**Le domande di benvenuto**, facoltative (puoi saltarle): cosa ti porta a Mistique, quanto conosci i tarocchi e come ci hai conosciuto. Salviamo le risposte nel tuo account per ordinare i temi di consulto e proporre la guida a chi inizia, e per statistiche aggregate.",
              "**Il registro delle attività dell’app**, solo se accetti i cookie statistici: quali schermate vedi e cosa fai (scoprire la carta, fare una stesa, aprire Mistique+…), quanto dura ogni visita, il tipo di dispositivo e di sistema, la lingua, se usi il sito installato come app e da dove arrivi (i parametri utm del link e il sito di provenienza). È salvato nel tuo account, su Firebase (Google Cloud), per fare statistiche d’uso e migliorare Mistique.",
              "**La tua data di nascita**, se ce la dai: la salviamo nel tuo account per calcolare il tuo segno e le tue carte di nascita, e puoi cancellarla quando vuoi dall’app.",
              "**Se sottoscrivi Mistique+:** Stripe tratta i tuoi dati di pagamento. Noi riceviamo solo l’identificativo cliente, il piano, il suo stato e le sue date, e l’importo e la data di ogni addebito o rimborso, mai la tua carta.",
              "**Se ti iscrivi alla newsletter:** la tua e-mail, la lingua, la data e la prova del tuo consenso.",
              "**Se ci scrivi:** la tua e-mail, il tuo nome e ciò che ci racconti, comprese le opinioni inviate dall’app.",
            ],
          },
        ],
      },
      {
        h: "Per cosa li usiamo e su quale base giuridica",
        blocks: [
          {
            table: [
              ["Finalità", "Base giuridica"],
              ["Fornirti il servizio e gestire il tuo account", "Esecuzione del contratto (art. 6.1.b GDPR)"],
              ["Ordinare i temi di consulto e proporti la guida in base alle tue risposte di benvenuto", "Esecuzione del contratto (art. 6.1.b)"],
              ["Addebitare Mistique+ e adempiere agli obblighi fiscali e contabili", "Contratto e obbligo di legge (art. 6.1.b e c)"],
              ["Misurare l’uso del sito e dell’app (Google Analytics e il registro delle attività dell’app)", "Il tuo consenso (art. 6.1.a), che puoi revocare quando vuoi"],
              ["Statistiche aggregate sull’uso dell’app, sicurezza e prevenzione degli abusi", "Legittimo interesse a migliorare e proteggere il servizio (art. 6.1.f)"],
              ["Inviarti la newsletter", "Il tuo consenso (art. 6.1.a)"],
              ["Rispondere ai tuoi messaggi", "La tua richiesta e il nostro legittimo interesse ad assisterti (art. 6.1.f)"],
            ],
          },
          "Non prendiamo decisioni automatizzate che ti riguardino in modo significativo e non creiamo profili a fini pubblicitari. La tua carta del giorno è estratta a caso; non dipende dai tuoi dati.",
        ],
      },
      {
        h: "Con chi li condividiamo",
        blocks: [
          "Per far funzionare Mistique ci affidiamo a questi fornitori, che trattano i dati per nostro conto con contratti che li proteggono:",
          {
            list: [
              "**Google** (Firebase: accesso, database, server e il registro delle attività dell’app; Google Analytics; e Google Tag Manager, che si carica solo se accetti i cookie statistici e carica gli altri strumenti di misurazione in base a ciò che accetti).",
              "**Stripe** (pagamenti di Mistique+).",
              "**Vercel** (hosting del sito e dell’app).",
              "**PostHog** (statistiche d’uso dell’app, con server nell’Unione europea).",
            ],
          },
          "**Pubblicità:** al momento non usiamo nessuna piattaforma pubblicitaria. Se un giorno faremo campagne (per esempio su Meta, TikTok o Google Ads), la piattaforma riceverà dati solo se accetti i cookie pubblicitari: cosa fai sul sito e nell’app (registrarti, iniziare un pagamento, pagare) e un identificativo del tuo account. La indicheremo qui prima di attivarla.",
          "Comunicheremo inoltre i dati alle autorità quando la legge lo impone. Non vendiamo mai i tuoi dati.",
        ],
      },
      {
        h: "Trasferimenti internazionali",
        blocks: [
          "Alcuni di questi fornitori hanno sede negli Stati Uniti o possono accedere ai dati da lì. In questi casi, il trasferimento è coperto dal Quadro UE-USA per la protezione dei dati o dalle clausole contrattuali tipo approvate dalla Commissione europea.",
        ],
      },
      {
        h: "Per quanto tempo li conserviamo",
        blocks: [
          {
            list: [
              "**Account e contenuti:** finché hai l’account. Quando lo elimini, cancelliamo i tuoi dati; le copie di backup vengono rinnovate periodicamente.",
              "**Registro delle attività dell’app:** 400 giorni, o meno se elimini prima l’account. Dopo restano solo dati aggregati, senza dati personali.",
              "**Risposte di benvenuto e data di nascita:** finché hai l’account. La data puoi cancellarla prima dall’app.",
              "**Dati di fatturazione:** per il tempo richiesto dalla legge (in Spagna, fino a sei anni).",
              "**Newsletter:** finché non annulli l’iscrizione.",
              "**Messaggi:** per il tempo necessario ad assisterti e, in seguito, finché possano sorgere responsabilità.",
              "**Cookie:** come indicato nella [cookie policy](@cookies).",
            ],
          },
        ],
      },
      {
        h: "I tuoi diritti",
        blocks: [
          "Puoi chiederci di accedere ai tuoi dati, rettificarli, cancellarli, trasferirli a un altro servizio (portabilità), limitarne l’uso od opporti, e revocare in qualsiasi momento il consenso che ci hai dato, senza che ciò incida sul trattamento precedente.",
          "Puoi revocare il consenso alle statistiche quando vuoi: nell’app, in «Impostazioni → Cookie di analisi», e su questo sito, con «Gestisci i cookie», in fondo a ogni pagina.",
          "Scrivi a [{email}](mailto:{email}) dall’e-mail del tuo account o indicando come identificarti. Ti risponderemo entro un mese al massimo. Molte cose puoi farle da solo nell’app, come correggere il tuo nome o eliminare l’account.",
          "Se ritieni che non abbiamo trattato correttamente i tuoi dati, puoi presentare reclamo all’Agenzia spagnola per la protezione dei dati ([aepd.es](https://www.aepd.es)), al Garante per la protezione dei dati personali ([garanteprivacy.it](https://www.garanteprivacy.it)) o all’autorità del tuo paese.",
        ],
      },
      {
        h: "Minori",
        blocks: [
          "Mistique non è rivolto ai minori di 16 anni. Se scopriamo di aver ricevuto dati da una persona al di sotto di questa età senza il permesso dei genitori, li cancelleremo.",
        ],
      },
      {
        h: "Sicurezza",
        blocks: [
          "Tutte le connessioni sono cifrate (HTTPS). Le regole del nostro database impediscono ad altre persone di vedere le tue stese o il tuo diario, e i pagamenti sono gestiti da Stripe, conforme allo standard PCI-DSS.",
        ],
      },
      {
        h: "Modifiche a questa informativa",
        blocks: [
          "Se la modifichiamo in modo rilevante, ti avviseremo nell’app o via e-mail. La data dell’ultimo aggiornamento si trova all’inizio di questa pagina.",
        ],
      },
    ],
  },

  cookies: {
    title: "Cookie policy",
    description: "Quali cookie e archiviazione locale usano il sito e l’app di Mistique Tarot, a cosa servono e come cambiare le tue preferenze.",
    intro: [
      "I cookie sono piccoli file che un sito salva nel tuo browser. Esistono tecnologie simili, come l’archiviazione locale, che servono allo stesso scopo. Qui ti spieghiamo quali usiamo e come decidere su di essi.",
    ],
    sections: [
      {
        h: "Quelli che usiamo su questo sito",
        blocks: [
          {
            table: [
              ["Nome", "Chi", "A cosa serve", "Durata", "Tipo"],
              ["mistique_consent", "Mistique", "Ricordare la tua scelta sui cookie", "12 mesi", "Necessario"],
              ["mistique_lang (archiviazione locale)", "Mistique", "Ricordare la tua lingua", "Finché non lo cancelli", "Necessario"],
              ["mistique_offer (archiviazione di sessione)", "Mistique", "Non mostrarti di nuovo l’offerta di lancio nella stessa visita", "Finché non chiudi la scheda", "Necessario"],
              ["mistique_utm (archiviazione di sessione)", "Mistique", "Ricordare durante la visita la campagna da cui sei arrivato (parametri utm), per passarla all’app", "Finché non chiudi la scheda", "Statistico"],
              ["_ga", "Google Analytics", "Distinguere i visitatori in forma anonima", "2 anni", "Statistico"],
              ["_ga_<ID>", "Google Analytics", "Mantenere lo stato della visita", "2 anni", "Statistico"],
            ],
          },
          "Google Tag Manager si carica solo se accetti i cookie statistici. Non installa cookie: carica Google Analytics e, se accetti anche la pubblicità, gli strumenti pubblicitari attivi.",
          "Al momento non usiamo cookie pubblicitari. Se un giorno attiveremo una piattaforma pubblicitaria, i suoi cookie (per esempio _fbp di Meta, _ttp di TikTok o _gcl_au di Google Ads) compariranno in questa tabella e verranno installati solo se accetti la pubblicità.",
        ],
      },
      {
        h: "Quelli che usiamo nell’app",
        blocks: [
          {
            table: [
              ["Nome", "Chi", "A cosa serve", "Durata", "Tipo"],
              ["Sessione Firebase (archiviazione locale)", "Google Firebase", "Mantenerti connesso", "Finché non esci", "Necessario"],
              ["Preferenze (archiviazione locale)", "Mistique", "Lingua, impostazioni e una copia della tua data di nascita per averla subito (cancellata quando esci)", "Finché non le cancelli", "Necessario"],
              ["mistique_launch (archiviazione di sessione)", "Mistique", "Ricordare durante la visita da dove arrivi e il piano scelto sul sito", "Finché non chiudi la scheda", "Necessario"],
              ["mistique_checkout (archiviazione di sessione)", "Mistique", "Ricordare l’acquisto in corso mentre paghi su Stripe", "Finché non chiudi la scheda", "Necessario"],
              ["_ga, _ga_<ID>", "Google Analytics", "Statistiche d’uso", "2 anni", "Statistico"],
              ["ph_*", "PostHog", "Statistiche d’uso", "1 anno", "Statistico"],
            ],
          },
          "Quando paghi Mistique+, ti portiamo sulla pagina sicura di Stripe, che usa i propri cookie per elaborare il pagamento e prevenire le frodi.",
          "Se accetti i cookie statistici, l’app carica anche Google Tag Manager (senza cookie propri) e salva nel tuo account un registro di ciò che fai, come spiega l’[informativa sulla privacy](@privacy). Puoi revocarlo in «Impostazioni → Cookie di analisi».",
        ],
      },
      {
        h: "Cookie di terze parti",
        blocks: [
          "Google, Stripe e PostHog spiegano i loro cookie nelle rispettive informative: [Google](https://policies.google.com/technologies/cookies), [Stripe](https://stripe.com/cookies-policy/legal) e [PostHog](https://posthog.com/privacy).",
        ],
      },
      {
        h: "Come cambiare le tue preferenze",
        blocks: [
          "Puoi accettare, rifiutare o personalizzare i cookie quando vuoi con il pulsante di questa pagina o con «Gestisci i cookie», in fondo a ogni pagina. Revocare il consenso non incide su quanto già trattato in precedenza.",
          { cookieButton: true },
          "Puoi anche cancellare o bloccare i cookie dal tuo browser: [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) ed [Edge](https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09). Se blocchi quelli necessari, alcune parti potrebbero non funzionare.",
        ],
      },
      {
        h: "Quanto dura la tua scelta",
        blocks: [
          "Conserviamo la tua scelta per 12 mesi. Trascorso questo periodo, o se cambiamo i cookie che usiamo, te lo chiederemo di nuovo.",
        ],
      },
    ],
  },

  legal: {
    title: "Note legali",
    description: "Dati del titolare di Mistique Tarot e condizioni d’uso di questo sito.",
    intro: [
      "In conformità con la legge spagnola 34/2002 sui servizi della società dell’informazione e sul commercio elettronico (LSSI-CE), questi sono i dati del titolare di {site}.",
    ],
    sections: [
      {
        h: "Titolare",
        blocks: [{ owner: true }],
      },
      {
        h: "Oggetto",
        blocks: [
          "Questo sito presenta {brand} e dà accesso alla sua app web, {app}. L’uso dell’app e dell’abbonamento Mistique+ è regolato dai [termini e condizioni](@terms).",
        ],
      },
      {
        h: "Uso del sito",
        blocks: [
          "Navigando su questo sito ti impegni a usarlo in modo lecito e rispettoso, senza danneggiarne il funzionamento né i diritti di terzi.",
        ],
      },
      {
        h: "Proprietà intellettuale e industriale",
        blocks: [
          "I testi, il design, il codice, il marchio e il logo di questo sito appartengono a {company} o sono usati su licenza. Ne è vietata la riproduzione o la distribuzione senza permesso, salvo per uso personale. I mazzi storici mostrati sono riproduzioni di opere di pubblico dominio (Bibliothèque nationale de France, Wikimedia Commons, Tarotarium).",
        ],
      },
      {
        h: "Link",
        blocks: ["Questo sito può contenere link a siti di terzi. Non ne controlliamo il contenuto e non ne siamo responsabili."],
      },
      {
        h: "Responsabilità",
        blocks: [
          "Il contenuto di questo sito ha scopo informativo e di intrattenimento. Ci impegniamo perché sia corretto e disponibile, ma non possiamo garantire l’assenza di errori o interruzioni.",
        ],
      },
      {
        h: "Dati personali e cookie",
        blocks: [
          "Come trattiamo i tuoi dati è spiegato nell’[informativa sulla privacy](@privacy), e i cookie nella [cookie policy](@cookies).",
        ],
      },
      {
        h: "Legge applicabile",
        blocks: ["Queste note legali sono regolate dalla legge spagnola. Per qualsiasi dubbio, scrivici a [{email}](mailto:{email})."],
      },
    ],
  },
};

export default it;
