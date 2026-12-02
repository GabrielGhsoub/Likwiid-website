import type { DirectMarketContent } from '../types'

const it: DirectMarketContent = {
  market: 'agriturismo-bb',
  lang: 'it',
  docTitle: 'Motore di prenotazione per agriturismi e B&B | Likwiid',
  description:
    'Prenotazioni senza commissioni sul sito del Suo agriturismo o B&B: camere, degustazioni e cene come extra, caparra o richiesta, calendario sincronizzato.',
  crumb: 'Agriturismi e B&B',
  eyebrow: 'Likwiid Direct per agriturismi e B&B',
  h1: 'Prenotazioni dirette per agriturismi e B&B, con quello che offre l\'azienda.',
  lead: "L'ospite sceglie le date, aggiunge la cena o la degustazione e versa una caparra sul Suo sito. Senza commissione.",
  intro: [
    'Un agriturismo non vende solo notti. Vende la cena con i prodotti dell\'azienda, la degustazione in cantina, la visita all\'uliveto. Un B&B vende la colazione fatta in casa e qualcuno che accoglie l\'ospite di persona. Sui grandi portali tutto questo diventa una riga in fondo all\'annuncio, e su ogni notte si paga una commissione.',
    'Likwiid Direct mette la prenotazione sul sito che ha già. L\'ospite sceglie le date e la camera, aggiunge la cena o la degustazione e vede il totale aggiornarsi, poi versa una caparra con carta o Le invia una richiesta. Le prenotazioni arrivano a Lei, senza commissione.',
  ],
  demo: 'quinta-likwiid',
  ctaDemo: 'Provi la demo online',
  ctaTalk: 'Ci faccia una domanda',
  demoNote:
    'Quinta Likwiid è un B&B di fantasia nella valle del Douro, con camere, degustazione di vini e cesto per la colazione come extra. La demo è in portoghese, inglese e spagnolo, il pagamento è simulato e non viene addebitato nulla.',
  sections: [
    {
      kind: 'cards',
      id: 'handles',
      title: 'Cosa gestisce Likwiid Direct per un agriturismo o un B&B',
      items: [
        { title: 'Le esperienze dell\'azienda come extra', desc: 'Cena, degustazione, corso di cucina o cesto di prodotti, a persona, a notte o a soggiorno. L\'ospite li spunta e vede subito totale e caparra.' },
        { title: 'Camere e appartamenti', desc: 'Ogni camera o appartamento ha il suo calendario, il suo prezzo e il suo numero di posti, con prezzi stagionali per vendemmia, agosto o i ponti.' },
        { title: 'Le Sue regole prima della prenotazione', desc: 'Soggiorno minimo per camera, il preavviso che Le serve, giorni liberi tra un soggiorno e l\'altro e i periodi di chiusura.' },
        { title: 'Caparra con carta, saldo all\'arrivo', desc: 'La stessa caparra che oggi chiede con bonifico, incassata nel momento in cui l\'ospite decide.' },
        { title: 'Calendario sincronizzato', desc: 'Legge le date occupate sui portali dove è presente e manda loro le Sue, così il loro calendario chiude le stesse date. Non è istantaneo, e il calendario mostra l\'ultima sincronizzazione.' },
        { title: 'Modalità richiesta', desc: 'Per chi preferisce sentire prima ogni ospite: la richiesta arriva con date, persone ed extra, e Lei conferma, propone un\'altra data o rifiuta.' },
      ],
    },
    {
      kind: 'steps',
      id: 'flow',
      title: 'Come va una prenotazione diretta',
      items: [
        { title: 'Date e camera', desc: 'L\'ospite vede solo le camere libere che rispettano le Sue regole.' },
        { title: 'Extra', desc: 'Cena in agriturismo, degustazione o transfer, con il totale sempre in vista.' },
        { title: 'Dati e condizioni', desc: 'Nome e contatti, senza creare un account, e le Sue condizioni di cancellazione accettate prima di proseguire.' },
        { title: 'Caparra o richiesta', desc: 'Una caparra con carta conferma il soggiorno. In modalità richiesta, nulla è prenotato finché non conferma Lei.' },
      ],
    },
    {
      kind: 'panel',
      id: 'local',
      title: 'Cosa chiede la normativa, e dove aiuta il sito',
      paragraphs: [
        'Le strutture ricettive, compresi B&B e agriturismi con alloggio, devono avere il CIN, il Codice Identificativo Nazionale, ed esporlo in ogni annuncio, ovunque sia pubblicato: anche sul sito della struttura. Quando installiamo il motore, controlliamo che il CIN si veda nelle pagine dove si prenota.',
        'I dati degli ospiti vanno comunicati alla Questura tramite il portale Alloggiati Web, entro 24 ore dall\'arrivo. Likwiid Direct conserva il nome e il contatto di ogni prenotazione, ma non fa questa comunicazione al posto Suo.',
        'L\'imposta di soggiorno, dove c\'è, la decide il comune, che ne fissa importi ed esenzioni; la struttura la riscuote e la versa. Può spiegarla nelle condizioni che l\'ospite accetta prima di prenotare.',
      ],
      note: 'È una sintesi, non una consulenza legale. Le regole cambiano e variano da regione a regione e da comune a comune: verifichi con il Suo comune e con la Sua regione.',
    },
    {
      kind: 'proof',
      id: 'proof',
      title: 'Una pagina di prenotazione che riceve già prenotazioni reali',
      body: 'La prima pagina di prenotazione che abbiamo messo online è quella realizzata per la Escuela Náutica de Valencia, una scuola nautica. Gli allievi prenotano e pagano sul sito della scuola. Likwiid Direct è la stessa idea preparata per le strutture ricettive, e non ha ancora una struttura pagante.',
      linkLabel: 'Legga come funziona la pagina di prenotazione della scuola',
      to: '/work/escuela-nautica-valencia',
    },
  ],
  faqTitle: 'Le domande di agriturismi e B&B',
  faq: [
    {
      q: 'Il percorso di prenotazione è in italiano?',
      a: 'Non ancora. Oggi gli ospiti prenotano in inglese, francese, spagnolo, portoghese o polacco. Se Le serve in italiano, ce lo dica nel primo messaggio e ne parliamo.',
    },
    {
      q: 'Posso vendere la cena o la degustazione insieme al soggiorno?',
      a: 'Sì. Ogni esperienza è un extra con il suo prezzo, a persona, a notte o a soggiorno, e compare nel totale e nella caparra.',
    },
    {
      q: 'Posso restare sui portali dove sono presente?',
      a: 'Sì. Likwiid Direct legge le date occupate sui portali e manda loro le sue, così una prenotazione diretta chiude la data anche lì. La sincronizzazione non è istantanea, quindi può lasciare giorni liberi di margine.',
    },
    {
      q: 'Quanto costa, e prendete una commissione?',
      a: 'Non c\'è nessuna commissione su nessuna prenotazione. Una pagina di prenotazione sul sito che ha già costa da 300 a 600 €, una sola volta. Un sito nuovo e completo con la prenotazione costa da 900 a 1.700 €, una sola volta. Oppure ospitiamo noi la pagina per Lei a 15 € al mese, senza costi di attivazione.',
    },
  ],
  closingTitle: 'Ci racconti della Sua struttura',
  closingBody:
    'Quante camere ha, cosa offre l\'azienda oltre al soggiorno e dove è presente oggi. Le rispondiamo entro 24 ore spiegandoLe come si inserirebbe Likwiid Direct e cosa non farebbe.',
  directCrumb: 'Likwiid Direct',
  backToDirect: 'Tutto ciò che fa Likwiid Direct',
  breadcrumbLabel: 'Percorso di navigazione',
}

export default it
