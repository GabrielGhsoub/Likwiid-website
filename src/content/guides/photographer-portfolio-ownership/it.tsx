import { GuideLayout } from '../../../components/guides/GuideLayout'
import { A, B, H2, Li, Note, P, Summary, Table, Ul } from '../../../components/guides/prose'

const sources = [
  {
    label: 'Google Search Central: Spostamenti e migrazioni di siti (consultato a ottobre 2026)',
    href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  },
  {
    label: 'Google Search Central: Metadati delle immagini in Google Immagini (consultato a ottobre 2026)',
    href: 'https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata',
  },
  {
    label: 'IPTC: Photo Metadata User Guide (consultato a ottobre 2026)',
    href: 'https://www.iptc.org/std/photometadata/documentation/userguide/',
  },
  {
    label: 'web.dev: Learn Images, immagini responsive (consultato a ottobre 2026)',
    href: 'https://web.dev/learn/images/responsive-images',
  },
]

export default function Guide() {
  return (
    <GuideLayout slug="photographer-portfolio-ownership" lang="it" sources={sources}>
      <Summary>
        <Li>Con una piattaforma in abbonamento le foto restano Sue, ma quasi tutto quello che le circonda è in affitto: il design, le gallerie, gli strumenti per i clienti e spesso anche l'indirizzo.</Li>
        <Li>Un sito consegnato come file sul Suo dominio La segue ovunque. In cambio, modifiche e manutenzione sono a carico Suo o di chi incarica.</Li>
        <Li>Registri il dominio a Suo nome fin dal primo giorno e tenga stabili gli URL. Protegge il Suo posizionamento più di qualsiasi scelta di piattaforma.</Li>
        <Li>Confronti il costo su più anni, non al mese, e riconosca onestamente cosa include un abbonamento.</Li>
      </Summary>

      <H2>Cosa possiede davvero</H2>
      <P>
        In qualunque modo costruisca il portfolio, il diritto d'autore sulle Sue fotografie resta Suo. Una piattaforma seria
        si prende solo la licenza che le serve per mostrarle. Il punto è tutto il resto: l'aspetto che i clienti riconoscono,
        l'organizzazione delle gallerie su cui ha passato le serate, i testi che portano richieste di preventivo, le scelte e
        le note dei clienti, e l'indirizzo che le persone hanno salvato.
      </P>
      <P>
        <B>Con una piattaforma in abbonamento</B>, tutto questo vive dentro il suo software. Lo usa finché paga. Se smette
        di pagare, o se la piattaforma cambia i piani, toglie una funzione o chiude, Le restano i file delle immagini e quello
        che riesce a esportare. Il resto va ricostruito.
      </P>
      <P>
        <B>Con un sito consegnato come file</B>, pagine, stili, codice delle gallerie e testi passano a Lei. Li mette su un
        hosting che sceglie Lei, sotto il Suo dominio. Se cambia hosting, copia i file. Niente smette di funzionare perché è
        scaduto un contratto.
      </P>

      <Table
        caption="Dove sta ogni cosa"
        head={['', 'Piattaforma in abbonamento', 'File sul Suo dominio']}
        rows={[
          ["Foto e diritto d'autore", 'Suoi', 'Suoi'],
          ['Design e codice delle gallerie', 'In affitto finché paga', 'Suoi'],
          ['Hosting', 'Incluso', 'Un Suo account, scelto da Lei'],
          ['Aggiornamenti e assistenza', 'Inclusi', 'A carico Suo, o pagati quando servono'],
          ['Andarsene', 'Esporta ciò che la piattaforma consente', 'Copia i file altrove'],
        ]}
      />

      <H2>Portabilità: cosa porta con sé</H2>
      <P>
        Prima di legarsi a una piattaforma, provi l'uscita. Molti fotografi scoprono cosa non si può esportare solo il giorno
        in cui vogliono cambiare. Chieda, o verifichi con un account di prova, se può portare via:
      </P>
      <Ul>
        <Li>Le gallerie nell'ordine originale, con titoli e didascalie, non soltanto una cartella di immagini sparse.</Li>
        <Li>Le gallerie dei clienti, con le foto preferite scelte da ciascuno e le note che hanno lasciato.</Li>
        <Li>I testi delle pagine, gli articoli del blog e le loro date di pubblicazione.</Li>
        <Li>L'elenco di tutti gli indirizzi delle pagine, per poterli reindirizzare in futuro.</Li>
        <Li>I messaggi del modulo di contatto e gli ordini di stampe, se la piattaforma li conserva.</Li>
      </Ul>
      <P>
        Le scelte dei clienti meritano un'attenzione particolare. Per un fotografo di matrimoni, l'elenco delle foto che gli
        sposi hanno scelto per l'album è materiale di lavoro. Se esiste solo dentro una piattaforma, ne tenga una copia altrove.
      </P>

      <H2>Il Suo dominio e i Suoi URL</H2>
      <P>
        La decisione più utile è avere il dominio fin dall'inizio, registrato a Suo nome, presso un registrar a cui accede Lei.
        Se il portfolio sta su un sottodominio della piattaforma, ogni link che Le hanno dato una rivista, una location per
        matrimoni o un cliente soddisfatto punta a un indirizzo che non controlla. Se si sposta, quei link si rompono.
      </P>
      <P>
        Con un dominio Suo può cambiare il software dietro senza cambiare l'indirizzo. A quel punto conta tenere stabile
        l'URL di ogni pagina. Se quello di una galleria deve cambiare, imposti un reindirizzamento permanente dal vecchio al
        nuovo. Le indicazioni di Google sugli spostamenti di siti consigliano reindirizzamenti permanenti lato server, di
        mantenerli per almeno un anno e di aspettarsi oscillazioni temporanee del posizionamento durante il trasloco.
      </P>
      <Note title="Un'abitudine semplice">
        <p>
          Prima di un restyling o di un trasloco, esporti l'elenco degli indirizzi attuali. Dopo, li apra uno per uno e
          controlli che portino alla pagina giusta e non alla home.
        </p>
      </Note>

      <H2>Il costo su più anni</H2>
      <P>
        Mettere a confronto un canone mensile e un pagamento una tantum è fuorviante, perché comprano cose diverse in tempi
        diversi. Faccia i conti di entrambe le soluzioni sul numero di anni in cui pensa di tenere il sito.
      </P>
      <P>
        <B>Un abbonamento</B> è una spesa ricorrente che si somma ogni anno in cui resta e che tende a salire nel tempo. In
        cambio include hosting, aggiornamenti di sicurezza, nuove funzioni e assistenza. Se sta iniziando, se non vuole alcuna
        responsabilità tecnica o se cambia spesso direzione, è una scelta sensata che ha un valore reale.
      </P>
      <P>
        <B>Un sito pagato una tantum</B> ha un costo iniziale più alto e poi spese contenute: l'hosting (spesso gratuito o
        quasi, per un sito consegnato come file) e il rinnovo annuale del dominio. Nel confronto serve onestà: anche le modifiche
        future costano. Una nuova sezione, una funzione o un restyling vogliono dire pagare uno sviluppatore o metterci il Suo
        tempo. Più a lungo tiene il sito senza grandi cambiamenti, più il pagamento una tantum tende a ripagarsi. Sul sito di Likwiid
        trova un calcolatore gratuito del costo del portfolio che fa questo confronto anno per anno.
      </P>

      <H2>Selezione delle foto, vendita di stampe e prenotazioni</H2>
      <P>
        Sono spesso queste funzioni a decidere, quindi le controlli nel dettaglio qualunque strada prenda:
      </P>
      <Ul>
        <Li><B>Selezione da parte del cliente:</B> galleria privata per ogni cliente, scelta delle preferite, note sulle foto e un limite che rispetti il numero di scatti inclusi nel pacchetto.</Li>
        <Li><B>Vendita di stampe:</B> chi decide formati e prezzi, e se i pagamenti arrivano direttamente sul Suo conto di pagamento o passano prima da terzi.</Li>
        <Li><B>Prenotazioni:</B> se il cliente può vedere la Sua disponibilità e prenotare dal Suo sito, senza essere mandato su un altro indirizzo.</Li>
      </Ul>
      <P>
        Con un abbonamento, chieda se sono comprese nel Suo piano o solo in uno superiore. Con un sito una tantum, chieda se
        fanno parte della consegna o sono lavoro extra più avanti.
      </P>

      <H2>Qualità delle immagini, velocità e diritto d'autore</H2>
      <P>
        Un portfolio si giudica nei primi secondi, spesso dallo smartphone. Caricare esportazioni a piena risoluzione e
        lasciare che il browser le rimpicciolisca rende le pagine lente. Una buona soluzione genera più dimensioni di ogni foto
        e lascia al browser la scelta di quella adatta allo schermo, in formati moderni come WebP o AVIF, come spiega il corso
        di web.dev sulle immagini responsive.
      </P>
      <P>
        Guardi anche cosa succede ai metadati. Avviso di copyright, autore e riga di credito sono salvati dentro il file
        secondo lo standard IPTC, e Google Immagini può mostrarli accanto alla foto. L'IPTC indica che le informazioni sul
        diritto d'autore non vanno mai rimosse dai file. Alcuni sistemi cancellano tutti i metadati per alleggerire le
        immagini, quindi carichi una foto di prova e controlli la versione ridimensionata che il sito serve davvero.
      </P>

      <H2>Una checklist prima di scegliere</H2>
      <Ul>
        <Li>Il dominio è registrato a mio nome e posso trasferirlo senza chiedere il permesso a nessuno?</Li>
        <Li>Posso esportare oggi stesso gallerie, scelte dei clienti, testi ed elenco degli URL?</Li>
        <Li>Negli anni in cui conto di tenere il sito, quanto spendo in totale, comprese le modifiche probabili?</Li>
        <Li>Chi si occupa di aggiornamenti e problemi, e quanto in fretta mi serve una soluzione?</Li>
        <Li>Selezione delle foto, vendita di stampe e prenotazioni funzionano come comprano i miei clienti?</Li>
        <Li>Le foto sono servite alla dimensione giusta, in formati moderni e con i dati di copyright intatti?</Li>
        <Li>Il sito parla le lingue dei miei clienti?</Li>
      </Ul>
      <P>
        Se la maggior parte delle risposte punta su comodità e poca manutenzione, un abbonamento fa al caso Suo. Se punta su
        controllo, durata e un indirizzo stabile, vale la pena considerare seriamente di avere i file.
      </P>

      <H2>Dove si inserisce Likwiid Frame</H2>
      <P>
        <A to="/it/frame/">Likwiid Frame</A> è il nostro motore per portfolio fotografici. Viene consegnato come file che
        restano Suoi, sul Suo dominio, con un unico pagamento, senza abbonamento e senza commissioni. Include la selezione
        delle foto da parte del cliente, un negozio di stampe collegato al Suo conto di pagamento, prenotazioni tramite un
        calendario Likwiid Direct integrato, pagine in più lingue e foto servite alla dimensione giusta mantenendo i dati di
        copyright. Se vuole ragionare insieme su quale strada si adatta al Suo lavoro, <A to="/it/contact/">ci scriva</A>.
      </P>
    </GuideLayout>
  )
}
