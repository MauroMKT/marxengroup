// ISO readiness questionnaire + PWA install strings. {it,en} pairs are auto-translated into the overlay.

export const ISO_STANDARDS = [
  {
    id: 'ISO 9001',
    key: 'quality',
    name: { it: 'Qualità', en: 'Quality' },
    desc: {
      it: 'Processi, clienti e miglioramento continuo',
      en: 'Processes, customers and continual improvement',
    },
  },
  {
    id: 'ISO 14001',
    key: 'environment',
    name: { it: 'Ambiente', en: 'Environment' },
    desc: {
      it: 'Impatti ambientali, consumi e obblighi di legge',
      en: 'Environmental impacts, consumption and legal obligations',
    },
  },
  {
    id: 'ISO 45001',
    key: 'safety',
    name: { it: 'Salute e Sicurezza', en: 'Health and Safety' },
    desc: {
      it: 'Rischi, prevenzione e partecipazione dei lavoratori',
      en: 'Risks, prevention and worker participation',
    },
  },
];

const COMMON = [
  {
    id: 'policy',
    q: {
      it: 'Avete una politica scritta e obiettivi misurabili per questo ambito?',
      en: 'Do you have a written policy and measurable objectives for this area?',
    },
    tip: {
      it: 'Definire una politica firmata dalla direzione e 3-5 obiettivi con indicatori e scadenze',
      en: 'Define a policy signed by management and 3-5 objectives with indicators and deadlines',
    },
  },
  {
    id: 'processes',
    q: {
      it: 'Processi, ruoli e responsabilità sono documentati e aggiornati?',
      en: 'Are processes, roles and responsibilities documented and up to date?',
    },
    tip: {
      it: 'Mappare i processi chiave e assegnare responsabili chiari per ognuno',
      en: 'Map key processes and assign clear owners for each one',
    },
  },
  {
    id: 'legal',
    q: {
      it: 'Conoscete e tenete sotto controllo gli obblighi di legge applicabili?',
      en: 'Do you know and keep track of the applicable legal requirements?',
    },
    tip: {
      it: 'Creare un registro degli obblighi normativi con verifica periodica di conformità',
      en: 'Create a register of legal requirements with periodic compliance checks',
    },
  },
  {
    id: 'audit',
    q: {
      it: 'Svolgete audit interni almeno una volta all\'anno?',
      en: 'Do you carry out internal audits at least once a year?',
    },
    tip: {
      it: 'Pianificare un programma annuale di audit interni e formare almeno un auditor interno',
      en: 'Plan an annual internal audit programme and train at least one internal auditor',
    },
  },
  {
    id: 'nonconformity',
    q: {
      it: 'Gestite non conformità e azioni correttive in modo tracciato?',
      en: 'Do you manage nonconformities and corrective actions in a traceable way?',
    },
    tip: {
      it: 'Introdurre un registro unico di non conformità con analisi delle cause e verifica di efficacia',
      en: 'Introduce a single nonconformity log with root-cause analysis and effectiveness checks',
    },
  },
  {
    id: 'review',
    q: {
      it: 'La direzione riesamina periodicamente risultati e indicatori?',
      en: 'Does management periodically review results and indicators?',
    },
    tip: {
      it: 'Fissare un riesame della direzione almeno annuale con decisioni e risorse documentate',
      en: 'Schedule at least an annual management review with documented decisions and resources',
    },
  },
];

const SPECIFIC = {
  'ISO 9001': [
    {
      id: 'customers',
      q: {
        it: 'Misurate regolarmente la soddisfazione dei clienti?',
        en: 'Do you regularly measure customer satisfaction?',
      },
      tip: {
        it: 'Avviare un monitoraggio semplice della soddisfazione clienti e dei reclami',
        en: 'Start simple monitoring of customer satisfaction and complaints',
      },
    },
    {
      id: 'suppliers',
      q: {
        it: 'Valutate e monitorate i fornitori critici?',
        en: 'Do you evaluate and monitor critical suppliers?',
      },
      tip: {
        it: 'Qualificare i fornitori critici con criteri chiari e una valutazione annuale',
        en: 'Qualify critical suppliers with clear criteria and an annual evaluation',
      },
    },
  ],
  'ISO 14001': [
    {
      id: 'aspects',
      q: {
        it: 'Avete identificato gli aspetti ambientali significativi (rifiuti, emissioni, scarichi)?',
        en: 'Have you identified significant environmental aspects (waste, emissions, discharges)?',
      },
      tip: {
        it: 'Redigere l\'analisi ambientale iniziale e valutare la significatività di ogni aspetto',
        en: 'Carry out the initial environmental review and rate the significance of each aspect',
      },
    },
    {
      id: 'monitoring',
      q: {
        it: 'Monitorate consumi di energia, acqua e produzione di rifiuti?',
        en: 'Do you monitor energy and water consumption and waste generation?',
      },
      tip: {
        it: 'Raccogliere dati mensili su consumi e rifiuti per fissare obiettivi di riduzione',
        en: 'Collect monthly data on consumption and waste to set reduction targets',
      },
    },
  ],
  'ISO 45001': [
    {
      id: 'risk',
      q: {
        it: 'Esiste una valutazione dei rischi aggiornata per ogni mansione?',
        en: 'Is there an up-to-date risk assessment for every job role?',
      },
      tip: {
        it: 'Aggiornare la valutazione dei rischi per mansione con misure di prevenzione e scadenze',
        en: 'Update the task-based risk assessment with prevention measures and deadlines',
      },
    },
    {
      id: 'incidents',
      q: {
        it: 'Registrate e analizzate infortuni e quasi-incidenti?',
        en: 'Do you record and analyse injuries and near misses?',
      },
      tip: {
        it: 'Introdurre la segnalazione dei quasi-incidenti e analizzare ogni evento con il personale',
        en: 'Introduce near-miss reporting and review every event together with staff',
      },
    },
  ],
};

export function getQuestions(standardId) {
  return [...COMMON, ...SPECIFIC[standardId]];
}

export const ANSWERS = [
  { value: 2, label: { it: 'Sì', en: 'Yes' } },
  { value: 1, label: { it: 'In parte', en: 'Partly' } },
  { value: 0, label: { it: 'No', en: 'No' } },
];

export const LEVELS = [
  {
    min: 75,
    key: 'ready',
    name: { it: 'Pronti per la certificazione', en: 'Ready for certification' },
    body: {
      it: 'La vostra organizzazione ha già basi solide. Un audit pre-certificazione può confermare la prontezza e individuare gli ultimi dettagli.',
      en: 'Your organisation already has solid foundations. A pre-certification audit can confirm readiness and catch the final details.',
    },
  },
  {
    min: 40,
    key: 'progress',
    name: { it: 'Sulla buona strada', en: 'On the right track' },
    body: {
      it: 'Molti elementi sono presenti ma non ancora strutturati. Con un piano mirato la certificazione è raggiungibile in pochi mesi.',
      en: 'Many elements are in place but not yet structured. With a focused plan certification is achievable within a few months.',
    },
  },
  {
    min: 0,
    key: 'start',
    name: { it: 'Primi passi', en: 'First steps' },
    body: {
      it: 'Il sistema di gestione va costruito quasi da zero. Una gap analysis iniziale vi darà la mappa completa del percorso.',
      en: 'The management system needs to be built almost from scratch. An initial gap analysis will give you the full roadmap.',
    },
  },
];

export function getLevel(score) {
  return LEVELS.find((l) => score >= l.min);
}

export const QUIZ_TEXT = {
  eyebrow: { it: 'Verifica di prontezza ISO', en: 'ISO readiness check' },
  title: { it: 'Quanto siete pronti per la certificazione', en: 'How ready are you for certification' },
  subtitle: {
    it: 'Otto domande, due minuti. Scoprite il vostro livello di preparazione e le priorità su cui lavorare.',
    en: 'Eight questions, two minutes. Discover your readiness level and the priorities to work on.',
  },
  choose: { it: 'Scegliete la norma', en: 'Choose the standard' },
  question: { it: 'Domanda', en: 'Question' },
  of: { it: 'di', en: 'of' },
  back: { it: 'Indietro', en: 'Back' },
  restart: { it: 'Ricomincia', en: 'Start again' },
  score: { it: 'Il vostro punteggio', en: 'Your score' },
  priorities: { it: 'Le vostre priorità', en: 'Your priorities' },
  no_gaps: {
    it: 'Nessuna lacuna rilevata nelle aree principali',
    en: 'No gaps detected in the main areas',
  },
  form_title: { it: 'Ricevete un piano personalizzato', en: 'Get a personalised plan' },
  form_body: {
    it: 'Lasciateci i vostri dati: un nostro consulente vi contatterà entro 24 ore lavorative con una proposta su misura.',
    en: 'Leave your details: one of our consultants will contact you within 24 working hours with a tailored proposal.',
  },
  notes: { it: 'Note (facoltative)', en: 'Notes (optional)' },
  send: { it: 'Richiedi la consulenza', en: 'Request consultation' },
  sending: { it: 'Invio in corso...', en: 'Sending...' },
  sent_title: { it: 'Richiesta ricevuta', en: 'Request received' },
  sent_body: {
    it: 'Grazie. Vi contatteremo a breve con il piano per la vostra certificazione.',
    en: 'Thank you. We will contact you shortly with the plan for your certification.',
  },
  error: { it: 'Invio non riuscito, riprovate tra qualche minuto', en: 'Sending failed, please try again in a few minutes' },
  default_message: {
    it: 'Richiesta di consulenza dal questionario di prontezza ISO',
    en: 'Consultation request from the ISO readiness questionnaire',
  },
  cta_title: { it: 'Siete pronti per la certificazione ISO', en: 'Are you ready for ISO certification' },
  cta_body: {
    it: 'Fate il test gratuito in due minuti e scoprite il vostro livello di preparazione.',
    en: 'Take the free two-minute test and discover your readiness level.',
  },
  cta_button: { it: 'Inizia il test', en: 'Start the test' },
};

export const PWA_TEXT = {
  install: { it: 'Installa l\'app', en: 'Install the app' },
  ios_hint: {
    it: 'Su iPhone: tocca Condividi e poi Aggiungi alla schermata Home',
    en: 'On iPhone: tap Share, then Add to Home Screen',
  },
};
