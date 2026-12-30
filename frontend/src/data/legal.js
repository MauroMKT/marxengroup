// Legal documents (privacy, terms, cookies). Bracketed values are placeholders to complete with company data.

export const LEGAL_UPDATED = '2026-12-30';

export const LEGAL_TEXT = {
  eyebrow: { it: 'Informazioni legali', en: 'Legal information' },
  updated: { it: 'Ultimo aggiornamento', en: 'Last updated' },
  toc: { it: 'Indice', en: 'Contents' },
  other: { it: 'Altri documenti', en: 'Other documents' },
};

export const LEGAL_DOCS = {
  privacy: {
    title: { it: 'Informativa sulla privacy', en: 'Privacy policy' },
    intro: {
      it: 'Questa informativa spiega come Marxen Group raccoglie e utilizza i dati personali di chi visita il sito e compila i moduli, ai sensi del Regolamento UE 2016/679 (GDPR).',
      en: 'This policy explains how Marxen Group collects and uses the personal data of website visitors and form users, in accordance with EU Regulation 2016/679 (GDPR).',
    },
    sections: [
      {
        id: 'controller',
        title: { it: 'Titolare del trattamento', en: 'Data controller' },
        body: [
          { it: 'Il titolare del trattamento è [Ragione sociale], con sede legale in [Indirizzo sede legale], P.IVA [Partita IVA].', en: 'The data controller is [Company name], registered office at [Registered address], VAT number [VAT number].' },
          { it: 'Per qualsiasi richiesta sulla privacy potete scrivere a [Email privacy].', en: 'For any privacy request you can write to [Privacy email].' },
        ],
      },
      {
        id: 'data',
        title: { it: 'Dati che raccogliamo', en: 'Data we collect' },
        body: [
          { it: 'Dati che ci fornite: nome, email, azienda, telefono, area di interesse, messaggio ed eventuali risposte al questionario di prontezza ISO.', en: 'Data you provide: name, email, company, phone, area of interest, message and any answers to the ISO readiness questionnaire.' },
          { it: 'Dati tecnici: indirizzo IP, usato solo per proteggere i moduli dallo spam, e paese di provenienza stimato, usato solo per mostrare la lingua corretta.', en: 'Technical data: IP address, used only to protect forms from spam, and estimated country, used only to show the right language.' },
        ],
      },
      {
        id: 'purposes',
        title: { it: 'Finalità e base giuridica', en: 'Purposes and legal basis' },
        body: [
          { it: 'Rispondere alle vostre richieste e preparare proposte commerciali: misure precontrattuali richieste dall\'interessato.', en: 'Answering your requests and preparing proposals: pre-contractual measures requested by the data subject.' },
          { it: 'Proteggere il sito da abusi e spam: legittimo interesse del titolare.', en: 'Protecting the website from abuse and spam: legitimate interest of the controller.' },
          { it: 'Adempiere a obblighi di legge, contabili e fiscali, se nasce un rapporto contrattuale.', en: 'Complying with legal, accounting and tax obligations if a contractual relationship begins.' },
        ],
      },
      {
        id: 'retention',
        title: { it: 'Conservazione dei dati', en: 'Data retention' },
        body: [
          { it: 'Le richieste di contatto sono conservate per 24 mesi dall\'ultimo scambio, salvo nasca un contratto. I dati contrattuali sono conservati per 10 anni come previsto dalla legge.', en: 'Contact requests are kept for 24 months from the last exchange unless a contract begins. Contractual data is kept for 10 years as required by law.' },
        ],
      },
      {
        id: 'recipients',
        title: { it: 'Destinatari e trasferimenti', en: 'Recipients and transfers' },
        body: [
          { it: 'I dati sono trattati dal nostro personale autorizzato e da fornitori tecnici che ci aiutano a gestire il sito, l\'invio di email e l\'archiviazione, nominati responsabili del trattamento.', en: 'Data is processed by our authorised staff and by technical providers who help us run the website, send email and store data, appointed as data processors.' },
          { it: 'Alcuni fornitori possono trovarsi fuori dallo Spazio Economico Europeo; in tal caso il trasferimento avviene con le garanzie previste dal GDPR, come le clausole contrattuali standard.', en: 'Some providers may be located outside the European Economic Area; in that case transfers rely on GDPR safeguards such as standard contractual clauses.' },
        ],
      },
      {
        id: 'rights',
        title: { it: 'I vostri diritti', en: 'Your rights' },
        body: [
          { it: 'Potete chiedere in ogni momento accesso, rettifica, cancellazione, limitazione, portabilità dei dati e opporvi al trattamento scrivendo a [Email privacy].', en: 'You may at any time request access, rectification, erasure, restriction, portability of your data and object to processing by writing to [Privacy email].' },
          { it: 'Avete inoltre il diritto di presentare reclamo all\'autorità di controllo del vostro paese; in Italia il Garante per la protezione dei dati personali.', en: 'You also have the right to lodge a complaint with the supervisory authority of your country; in Italy, the Garante per la protezione dei dati personali.' },
        ],
      },
    ],
  },
  terms: {
    title: { it: 'Termini e condizioni d\'uso', en: 'Terms and conditions of use' },
    intro: {
      it: 'Questi termini regolano l\'uso del sito di Marxen Group. Navigando sul sito accettate le condizioni descritte di seguito.',
      en: 'These terms govern the use of the Marxen Group website. By browsing the site you accept the conditions described below.',
    },
    sections: [
      {
        id: 'owner',
        title: { it: 'Gestore del sito', en: 'Website operator' },
        body: [
          { it: 'Il sito è gestito da [Ragione sociale], con sede legale in [Indirizzo sede legale], P.IVA [Partita IVA], email [Email contatti].', en: 'The website is operated by [Company name], registered office at [Registered address], VAT number [VAT number], email [Contact email].' },
        ],
      },
      {
        id: 'content',
        title: { it: 'Contenuti del sito', en: 'Website content' },
        body: [
          { it: 'I contenuti hanno scopo informativo e non costituiscono consulenza professionale. I casi studio descrivono progetti tipo e possono usare nomi di fantasia per tutelare la riservatezza dei clienti.', en: 'Content is for information only and does not constitute professional advice. Case studies describe typical projects and may use fictitious names to protect client confidentiality.' },
          { it: 'Il risultato del questionario di prontezza ISO è un\'indicazione orientativa e non sostituisce un audit né la valutazione di un ente di certificazione.', en: 'The ISO readiness questionnaire result is an indication only and does not replace an audit or the assessment of a certification body.' },
        ],
      },
      {
        id: 'ip',
        title: { it: 'Proprietà intellettuale', en: 'Intellectual property' },
        body: [
          { it: 'Testi, marchi, logo, grafica e codice sono di proprietà di Marxen Group o dei rispettivi titolari. Non è consentito copiarli o riutilizzarli senza autorizzazione scritta.', en: 'Texts, trademarks, logo, graphics and code belong to Marxen Group or their respective owners. They may not be copied or reused without written permission.' },
        ],
      },
      {
        id: 'liability',
        title: { it: 'Limitazione di responsabilità', en: 'Limitation of liability' },
        body: [
          { it: 'Ci impegniamo a mantenere il sito aggiornato e disponibile, ma non garantiamo l\'assenza di errori o interruzioni. Non siamo responsabili per danni derivanti dall\'uso delle informazioni pubblicate o dai siti di terzi collegati.', en: 'We strive to keep the website up to date and available, but we do not guarantee it is free from errors or interruptions. We are not liable for damage arising from the use of published information or linked third-party sites.' },
        ],
      },
      {
        id: 'services',
        title: { it: 'Servizi professionali', en: 'Professional services' },
        body: [
          { it: 'Le richieste inviate dal sito non creano un rapporto contrattuale. Ogni incarico è regolato da una proposta scritta accettata dalle parti.', en: 'Requests sent through the website do not create a contractual relationship. Each engagement is governed by a written proposal accepted by both parties.' },
        ],
      },
      {
        id: 'law',
        title: { it: 'Legge applicabile e foro', en: 'Governing law and jurisdiction' },
        body: [
          { it: 'I presenti termini sono regolati dalla legge italiana. Per ogni controversia è competente il foro di [Città del foro], salvo diversa norma inderogabile a tutela del consumatore.', en: 'These terms are governed by Italian law. Any dispute falls under the jurisdiction of the courts of [Court city], unless mandatory consumer protection rules provide otherwise.' },
        ],
      },
    ],
  },
  cookies: {
    title: { it: 'Cookie policy', en: 'Cookie policy' },
    intro: {
      it: 'Questa pagina spiega quali cookie e tecnologie simili usa il sito di Marxen Group e come potete gestirli.',
      en: 'This page explains which cookies and similar technologies the Marxen Group website uses and how you can manage them.',
    },
    sections: [
      {
        id: 'what',
        title: { it: 'Cosa sono i cookie', en: 'What cookies are' },
        body: [
          { it: 'I cookie sono piccoli file salvati dal browser che permettono al sito di funzionare e di ricordare alcune preferenze. Tecnologie simili, come la memoria locale del browser, funzionano in modo analogo.', en: 'Cookies are small files saved by your browser that let a website work and remember some preferences. Similar technologies, such as the browser\'s local storage, work in a comparable way.' },
        ],
      },
      {
        id: 'technical',
        title: { it: 'Strumenti tecnici che usiamo', en: 'Technical tools we use' },
        body: [
          { it: 'Memoria locale del browser per ricordare la lingua scelta: strettamente necessaria, non richiede consenso.', en: 'Browser local storage to remember your chosen language: strictly necessary, no consent required.' },
          { it: 'Cache dell\'app installabile per far funzionare il sito anche offline: strettamente necessaria, non richiede consenso.', en: 'Installable app cache to let the site work offline: strictly necessary, no consent required.' },
        ],
      },
      {
        id: 'third',
        title: { it: 'Servizi di terze parti', en: 'Third-party services' },
        body: [
          { it: 'Il sito carica caratteri tipografici da Google Fonts e immagini da servizi esterni, che possono ricevere l\'indirizzo IP del visitatore. Un servizio di geolocalizzazione stima il paese per proporre la lingua corretta, senza salvare cookie.', en: 'The website loads fonts from Google Fonts and images from external services, which may receive the visitor\'s IP address. A geolocation service estimates your country to suggest the right language, without setting cookies.' },
          { it: 'Al momento non utilizziamo cookie di profilazione o pubblicitari. Se in futuro li introdurremo, vi chiederemo prima il consenso.', en: 'We currently do not use profiling or advertising cookies. Should we introduce them in future, we will ask for your consent first.' },
        ],
      },
      {
        id: 'manage',
        title: { it: 'Come gestire i cookie', en: 'How to manage cookies' },
        body: [
          { it: 'Potete cancellare cookie e dati del sito in qualsiasi momento dalle impostazioni del vostro browser. Bloccare gli strumenti tecnici può impedire di ricordare la lingua scelta.', en: 'You can delete cookies and site data at any time from your browser settings. Blocking technical tools may prevent the site from remembering your chosen language.' },
          { it: 'Al primo accesso un banner vi permette di accettare, rifiutare o personalizzare le categorie Statistiche e Marketing. Potete cambiare scelta in qualsiasi momento dal link Preferenze cookie nel footer.', en: 'On your first visit a banner lets you accept, reject or customise the Statistics and Marketing categories. You can change your choice at any time from the Cookie preferences link in the footer.' },
          { it: 'Per domande scrivete a [Email privacy].', en: 'For questions write to [Privacy email].' },
        ],
      },
    ],
  },
};
