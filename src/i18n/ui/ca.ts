/**
 * Diccionari CATALÀ (idioma de referència).
 * L'estructura d'aquest fitxer defineix el tipus `Dict`: qualsevol altre idioma
 * ha de tenir exactament les mateixes claus, o el build falla.
 * Els títols poden portar <em> (part destacada en verd).
 */
import { PH } from './placeholder';

const ca = {
  meta: { name: 'Català' },

  common: {
    skip: 'Salta al contingut',
    reserveVisit: 'Reserva la primera visita',
    reserveAssessment: 'Reserva la primera valoració',
    illustrative: 'Exemple il·lustratiu',
    breadcrumbs: 'Ruta de navegació',
    yes: 'Sí',
    no: 'No',
    whatsapp: 'WhatsApp',
    askWhatsapp: 'Pregunta per WhatsApp',
    optional: '(opcional)',
    honeypot: 'No omplis aquest camp',
    consent: { before: 'He llegit i accepto la', link: 'política de privacitat', after: '.' },
  },

  site: {
    tagline: 'Centre de rendiment esportiu',
    description:
      'Centre de rendiment esportiu a Barcelona: valoració amb dades, preparació física, fisioteràpia i readaptació per a esportistes que volen rendir més.',
    /** Mateix ordre que SITE.hours (+ una fila final per als dies tancats). */
    hours: [
      { label: 'Dilluns a divendres', value: '07:00 – 22:00' },
      { label: 'Dissabte', value: '09:00 – 14:00' },
      { label: 'Diumenge i festius', value: 'Tancat' },
    ],
    knowsAbout: [
      'Rendiment esportiu',
      'Preparació física',
      'Fisioteràpia esportiva',
      'Readaptació de lesions',
      'Entrenament basat en la velocitat',
      'Valoració funcional',
      'Periodització de l’entrenament',
    ],
    catalog: 'Serveis ELEVA',
  },

  nav: {
    labels: {
      home: 'Inici',
      services: 'Serveis',
      method: 'Metodologia',
      team: 'Equip i centre',
      guides: 'Guies',
      contact: 'Contacte',
      visit: 'Primera visita',
      legalNotice: 'Avís legal',
      privacy: 'Privacitat',
      cookies: 'Cookies',
    },
    short: { home: 'Inici', services: 'Serveis', method: 'Mètode', team: 'Centre', guides: 'Guies', contact: 'Contacte' },
    tabReserve: 'Reserva',
  },

  header: {
    homeAria: (name: string) => `${name}, anar a l'inici`,
    main: 'Principal',
    openMenu: 'Obrir el menú',
    closeMenu: 'Tancar el menú',
    mobileMenu: 'Menú mòbil',
    call: 'Trucar',
    language: 'Idioma',
    quickAccess: 'Accés ràpid',
  },

  footer: {
    claim: (tagline: string) => `${tagline}. Valoració, entrenament i fisioteràpia amb un sol objectiu: que rendeixis més.`,
    services: 'Serveis',
    visit: "Visita'ns",
  },

  /* ------------------------------------------------------------------ Blocs */
  hero: {
    title: 'Eleva el teu <em>rendiment esportiu.</em>',
    lead: PH.leadLong,
    secondary: 'Com treballem',
    imageAlt: "Esportista als blocs de sortida d'una pista d'atletisme, preparat per competir",
    chipAria: (label: string, value: string, gain: string) => `${label} ${value} centímetres, ${gain} per cent`,
  },

  profiles: {
    eyebrow: 'Per a qui és ELEVA',
    title: 'Un objectiu diferent. <em>El mateix rigor.</em>',
    lead: PH.lead,
    items: [
      {
        label: 'Competeixo',
        title: 'Tinc una competició i vull arribar-hi al màxim',
        alt: 'Nedador fent braça papallona en una piscina de competició',
        needs: ['Planificació cap al dia D', 'Força i potència', 'Control de la fatiga'],
      },
      {
        label: 'Entreno per millorar',
        title: 'Faig esport per salut i vull fer un salt de nivell',
        alt: 'Grup de corredors populars entrenant a l’aire lliure',
        needs: ['Objectius mesurables', 'Prevenció de lesions', 'Tècnica i constància'],
      },
      {
        label: 'Torno d’una lesió',
        title: 'M’he lesionat i vull tornar més fort que abans',
        alt: 'Fisioterapeuta tractant l’espatlla d’un esportista',
        needs: ['Readaptació per fases', 'Criteris objectius', 'Coordinació amb el fisio'],
      },
      {
        label: 'Vull saber on soc',
        title: 'Vull conèixer el meu punt de partida amb dades',
        alt: 'Atletes en una pista d’atletisme vistos des de dalt',
        needs: ['Proves de rendiment', 'Comparativa amb referències', 'Informe amb prioritats'],
      },
    ],
  },

  differentiators: {
    eyebrow: 'Per què ELEVA',
    title: 'No és un gimnàs. <em>És el teu equip de rendiment.</em>',
    lead: PH.lead,
    caption: 'Comparativa entre ELEVA i un gimnàs convencional',
    includes: 'Què inclou',
    criteria: (n: number) => `${n} criteris`,
    other: 'Gimnàs<br />convencional',
    result: 'Resultat',
    rows: [
      'Valoració inicial amb dades objectives',
      'Pla construït cap a la data de la teva competició',
      'Preparador, fisio i readaptador al mateix espai',
      'Reavaluació cada 4–6 setmanes',
      'Càrrega ajustada a la teva recuperació diària',
      'Sala d’entrenament equipada',
    ],
  },

  method: {
    eyebrow: 'Metodologia',
    title: 'Valorar. Personalitzar. <em>Seguir.</em>',
    lead: PH.lead,
    link: 'Descobreix la metodologia',
    steps: [
      { name: 'Valoració', title: 'Mesurem on ets', text: PH.card[0], facts: ['90 minuts', 'Força, potència, velocitat i resistència', 'Informe amb prioritats'] },
      { name: 'Personalització', title: 'Dissenyem el teu pla', text: PH.card[1], facts: ['Perioditzat cap a la competició', 'Coordinat entre especialistes', 'Adaptat a la teva agenda'] },
      { name: 'Seguiment', title: 'Ajustem cada setmana', text: PH.card[2], facts: ['Control diari de recuperació', 'Reavaluació cada 4–6 setmanes', 'Progrés visible en dades'] },
    ],
    cycle: {
      steps: ['Valorar', 'Personalitzar', 'Seguir'],
      center: 'setmanes per cicle',
      aria: 'Cicle del mètode ELEVA: valorar, personalitzar i seguir, i tornar a valorar cada 4 a 6 setmanes.',
    },
  },

  tech: {
    eyebrow: 'Tecnologia i dades',
    title: 'Les sensacions orienten. <em>Les dades decideixen.</em>',
    lead: PH.lead,
    link: 'Tota la tecnologia',
  },

  results: {
    eyebrow: 'Resultats',
    title: 'Progrés que <em>es pot mesurar.</em>',
    lead: PH.lead,
    testimonials: [
      { quote: PH.quotes[0], who: 'Esportista 01', sport: 'Atletisme · 400 m' },
      { quote: PH.quotes[1], who: 'Esportista 02', sport: 'Triatló' },
      { quote: PH.quotes[2], who: 'Esportista 03', sport: 'Futbol · readaptació LCA' },
    ],
  },

  start: {
    eyebrow: 'Com començar',
    title: 'Començar és <em>qüestió de minuts.</em>',
    lead: PH.short,
    cta: 'Comença pel pas 01',
    steps: [
      { title: 'Sol·licita la primera visita', text: PH.sentence, time: '2 min' },
      { title: 'Et truquem', text: PH.sentence, time: '< 24 h' },
      { title: 'Primera valoració', text: PH.sentence, time: '90 min' },
      { title: 'Comences el teu pla', text: PH.sentence, time: 'Setmana 1' },
    ],
  },

  facilities: {
    spaces: [
      { name: 'Sala de força i potència', use: 'Plataformes, racks i encoders', size: '220 m²', alt: 'Sala de força amb racks i plataformes d’halterofília' },
      { name: 'Laboratori de valoració', use: 'Proves de rendiment i anàlisi', size: '45 m²', alt: 'Laboratori de valoració amb pantalla de dades' },
      { name: 'Zona de fisioteràpia', use: 'Tractament i prevenció', size: '3 boxs', alt: 'Box de fisioteràpia esportiva' },
      { name: 'Carril de sprint', use: 'Velocitat i canvis de direcció', size: '30 m', alt: 'Zona d’entrenament amb terra tècnic' },
      { name: 'Zona de readaptació', use: 'Retorn a l’esport per fases', size: '80 m²', alt: 'Zona d’entrenament amb manuelles' },
    ],
  },

  faq: { title: 'Preguntes freqüents', eyebrow: 'Dubtes' },

  cta: {
    eyebrow: 'Primera visita',
    title: 'Quan és la teva <em>propera competició?</em>',
    lead: PH.lead,
  },

  location: {
    title: 'Com arribar-hi',
    mapTitle: (place: string) => `Mapa de Google Maps: ${place}`,
    directions: 'Com arribar',
    access: [
      { title: 'Transport públic', text: 'Metro L0 · Parada Lorem (3 min a peu). Bus 00, 00.' },
      { title: 'Aparcament', text: 'Pàrquing públic a 100 m. Zona blava al carrer.' },
      { title: 'Accessibilitat', text: 'Accés sense graons i ascensor fins a totes les zones.' },
    ],
  },

  teamGrid: { photoAlt: (name: string, role: string) => `${name}, ${role.toLowerCase()} a ELEVA` },

  coordination: {
    aria: (roles: string) => `Coordinació: ${roles} comparteixen dades i treballen sobre un únic pla per a l'esportista.`,
    athlete: 'Un esportista',
    plan: 'Un sol pla',
  },

  forms: {
    contact: {
      subject: 'Consulta des del web',
      topics: ['Informació general', 'Serveis i preus', 'Clubs i equips', 'Treballar a ELEVA', 'Altres'],
      name: 'Nom',
      email: 'Correu electrònic',
      topic: 'Tema',
      message: 'Missatge',
      submit: 'Envia el missatge',
    },
    visit: {
      subject: 'Sol·licitud de primera visita',
      legend: 'Què necessites?',
      needs: ['Millorar el meu rendiment', 'Recuperar-me d’una lesió', 'Fer una valoració', 'Encara no ho sé'],
      service: 'Servei',
      serviceUnknown: 'Encara no ho sé, aconselleu-me',
      fullName: 'Nom i cognoms',
      sport: 'Esport',
      sportPlaceholder: 'P. ex. atletisme, futbol, triatló',
      phone: 'Telèfon',
      email: 'Correu electrònic',
      date: 'Data de la propera competició',
      dateHint: 'Ens ajuda a planificar quantes setmanes tenim fins al teu dia D.',
      goal: "Explica'ns el teu objectiu",
      submit: 'Envia la sol·licitud',
    },
  },

  /* --------------------------------------------------------------- Widgets */
  widgets: {
    asymmetry: {
      title: 'Asimetria propulsiva',
      meta: 'CMJ · per cama',
      aria: (l: string, r: string) => `Esquerra ${l} %, dreta ${r} %`,
      left: 'E',
      right: 'D',
      start: 'Inici',
      now: 'Ara',
      from: 'des de',
    },
    competition: {
      title: 'Propera competició',
      days: 'dies',
      weekAria: (w: number, total: number) => `Setmana ${w} de ${total}`,
    },
    elevation: {
      title: 'El camí fins al dia D',
      week: (w: number, total: number) => `setmana ${w} de ${total}`,
      done: 'Fet',
      plan: 'Planificat',
      test: 'Reavaluació',
      today: 'Avui',
      dday: 'Dia D',
      days: 'dies',
      weekShort: 'S',
      desc: (o: { weeks: number; now: number; current: string; target: string; deloads: string }) =>
        `Índex de rendiment setmanal d'un esportista d'exemple durant un macrocicle de ${o.weeks} setmanes. Parteix de 100 a la valoració inicial, arriba a ${o.current} a la setmana ${o.now} i està planificat per assolir ${o.target} el dia de la competició, amb descàrregues a les setmanes ${o.deloads}.`,
    },
    fv: {
      title: (exercise: string) => `Perfil força–velocitat · ${exercise}`,
      meta: 'Encoder',
      aria: (o: { exercise: string; oneRm: string; v0: string }) =>
        `Perfil força–velocitat en ${o.exercise}. 1RM estimat de ${o.oneRm} kg i velocitat teòrica màxima de ${o.v0} m/s.`,
    },
    jump: {
      title: 'Salt amb contramoviment (CMJ)',
      meta: 'Plataforma 1.000 Hz',
      aria: (o: { height: string; flight: string; peak: string }) =>
        `Corba força-temps d'un salt CMJ: alçada ${o.height} cm, temps de vol ${o.flight} ms, pic de força ${o.peak} N.`,
      bodyWeightUnit: '× PC',
    },
    progress: { title: 'Progrés entre valoracions', to: 'a' },
    readiness: { title: "Estat d'avui" },
    rtp: {
      title: "Retorn a l'esport",
      week: (w: number) => `Setmana ${w}`,
      criteria: 'criteris',
      status: { current: 'En curs', next: 'Pendent' },
    },
    variables: { title: 'Què mesurem a la valoració', meta: (n: number) => `${n} variables` },
  },

  /** Textos de les dades d'exemple (els números són a src/data/performance.ts). */
  data: {
    athlete: PH.athlete,
    phases: PH.phases,
    elevationSub: PH.elevationSub,
    fv: PH.fv,
    jump: PH.jump,
    asymmetry: PH.asymmetry,
    readiness: PH.readiness,
    progress: PH.progress,
    rtp: PH.rtp,
    variableGroups: ['Força', 'Potència', 'Velocitat', 'Resistència', 'Salut'],
    variables: PH.variables,
    equipment: [
      { name: 'Plataformes de força dobles', ...PH.equipment[0] },
      { name: 'Encoder lineal', ...PH.equipment[1] },
      { name: 'Cèl·lules fotoelèctriques', ...PH.equipment[2] },
      { name: 'Analitzador de gasos', ...PH.equipment[3] },
      { name: 'Dinamometria isomètrica', ...PH.equipment[4] },
      { name: 'Monitor de VFC', ...PH.equipment[5] },
    ],
  },

  /* ---------------------------------------------------------------- Pàgines */
  pages: {
    home: {
      title: (name: string, city: string) => `${name} · Centre de rendiment esportiu a ${city}`,
      description:
        'Centre de rendiment esportiu a Barcelona. Valoració amb dades, preparació física, fisioteràpia i readaptació per arribar a la teva competició al màxim.',
      services: { eyebrow: 'Serveis', title: 'Tot el que necessites per rendir. <em>En un sol lloc.</em>', lead: PH.lead, link: 'Tots els serveis' },
      team: { eyebrow: 'Equip', title: 'Especialistes que <em>treballen junts.</em>', lead: PH.lead, link: "Coneix l'equip" },
      facilities: { eyebrow: 'Instal·lacions', title: 'Un espai dissenyat <em>per al rendiment.</em>', lead: PH.lead, link: 'Visita el centre' },
      faqLink: 'Tens una altra pregunta?',
    },

    services: {
      title: 'Serveis de rendiment esportiu a Barcelona',
      description:
        'Valoració i proves de rendiment, preparació física, fisioteràpia esportiva, readaptació de lesions i entrenament personal, coordinats en un sol centre.',
      hero: { eyebrow: 'Serveis', title: 'Serveis de rendiment esportiu. <em>Un sol equip.</em>', lead: PH.leadLong, choose: 'Quin servei necessito?' },
      offerTitle: 'Els nostres serveis',
      more: (name: string) => `Més sobre ${name.toLowerCase()}`,
      flow: {
        eyebrow: 'Com encaixen',
        title: 'Serveis que es <em>complementen.</em>',
        lead: PH.lead,
        stages: [
          { stage: 'Diagnosticar', text: 'Saber on ets' },
          { stage: 'Recuperar', text: 'Tornar sense dolor' },
          { stage: 'Rendir', text: 'Arribar al dia D' },
        ],
      },
      chooser: {
        eyebrow: 'Orientació',
        title: 'Quin servei <em>necessito?</em>',
        lead: "Tria la frase que més s'assembla a la teva situació. Si dubtes, la primera valoració serveix precisament per decidir-ho junts.",
        situations: [
          'Tinc una competició en menys de 4 mesos',
          'Vull saber el meu nivell real abans de començar',
          'Tinc dolor o una molèstia que no marxa',
          'M’han donat l’alta mèdica però no estic al 100 %',
          'Vull entrenar amb algú que em guiï cada sessió',
        ],
      },
    },

    service: {
      leadSuffix: PH.short,
      includesEyebrow: 'Què inclou',
      includesTitle: (name: string) => `Tot el que inclou el servei de <em>${name.toLowerCase()}.</em>`,
      widgetAria: "Exemple de dades d'aquest servei",
      aboutAria: (name: string) => `Sobre ${name.toLowerCase()}`,
      formatsEyebrow: 'Modalitats',
      formatsTitle: 'Com pots <em>contractar-lo.</em>',
      audienceAria: 'Per a qui és',
      askInfo: 'Demana informació',
      teamEyebrow: 'Equip',
      teamTitle: "Qui t'acompanyarà",
      guidesEyebrow: 'Guies',
      guidesTitle: 'Per saber-ne més',
      faqTitle: (name: string) => `Preguntes sobre ${name.toLowerCase()}`,
      relatedEyebrow: 'També et pot interessar',
      relatedTitle: 'Serveis relacionats',
    },

    method: {
      title: 'Metodologia i tecnologia per al rendiment',
      description:
        'Com treballem a ELEVA: valoració inicial amb plataformes de força i encoder, planificació per a la competició, seguiment amb dades i reavaluació periòdica.',
      imageAlt: "Especialista analitzant les dades de rendiment d'un esportista",
      hero: { eyebrow: 'Metodologia i tecnologia', title: 'Un mètode. <em>Mesurable de principi a fi.</em>', lead: PH.leadLong },
      principles: {
        eyebrow: 'Filosofia',
        title: 'Quatre principis <em>que no negociem.</em>',
        lead: PH.lead,
        items: [
          { title: 'Individualització', text: PH.card[0] },
          { title: 'Decisions amb dades', text: PH.card[1] },
          { title: 'Un equip, un pla', text: PH.card[2] },
          { title: 'El calendari mana', text: PH.card[3] },
        ],
      },
      overviewEyebrow: 'El mètode',
      assessment: {
        eyebrow: 'Fase 01 · Valoració inicial',
        title: '90 minuts per saber <em>exactament on ets.</em>',
        lead: PH.short,
        steps: [
          { min: '0–15', title: 'Entrevista i historial', text: 'Objectius, calendari, lesions prèvies i càrrega actual.' },
          { min: '15–25', title: 'Escalfament estandarditzat', text: 'Sempre el mateix: perquè les reavaluacions siguin comparables.' },
          { min: '25–45', title: 'Salt i asimetries', text: 'CMJ i salt monopodal en plataforma de força.' },
          { min: '45–65', title: 'Força i velocitat', text: 'Perfil força–velocitat amb encoder i sprint amb cèl·lules.' },
          { min: '65–90', title: 'Lectura de resultats', text: 'Prioritats d’entrenament i proposta de pla.' },
        ],
      },
      plan: {
        eyebrow: 'Fase 02 · Planificació',
        title: 'El teu pla comença <em>pel dia de la competició.</em>',
        lead: (phases: number) => `Comptem enrere des del dia D i dividim la preparació en ${phases} fases. ${PH.sentence}`,
      },
      decisions: {
        eyebrow: 'Interpretació de les dades',
        title: 'Cada dada té <em>una decisió associada.</em>',
        lead: 'Mesurar no serveix de res si no canvia què fem. Aquestes són algunes de les regles amb què ajustem el teu entrenament setmana a setmana.',
        caption: 'Regles de decisió segons les dades de seguiment',
        signal: 'Si la dada diu…',
        action: '…decidim',
        rows: PH.decisions,
      },
      followup: {
        eyebrow: 'Fase 03 · Seguiment',
        title: 'Reavaluem cada <em>4–6 setmanes.</em>',
        lead: PH.lead,
        items: [
          { title: 'Control diari', text: 'Lorem ipsum dolor sit amet: VFC, son i percepció d’esforç abans de cada sessió.' },
          { title: 'Control setmanal', text: 'Ut enim ad minim veniam: CMJ de control i velocitat de la barra.' },
          { title: 'Reavaluació completa', text: 'Duis aute irure dolor: repetim la bateria inicial en les mateixes condicions.' },
        ],
      },
      coordination: { eyebrow: 'Coordinació', title: 'Quatre especialistes. <em>Una sola conversa.</em>', lead: PH.leadXl, link: "Coneix l'equip" },
      cases: {
        eyebrow: 'Exemples pràctics',
        title: 'El mètode, <em>aplicat.</em>',
        lead: `Dos casos tipus que mostren com s'aplica el procés. ${PH.sentence}`,
        items: [
          { tag: 'Cas 01 · Rendiment', title: 'Atleta de 400 m: 16 setmanes fins al campionat', text: PH.quotes[0] },
          { tag: 'Cas 02 · Readaptació', title: 'Futbolista amb lligament encreuat: retorn per criteris', text: PH.quotes[1] },
        ],
      },
      ctaTitle: 'Comença per <em>la teva primera valoració.</em>',
    },

    team: {
      title: 'Equip i centre de rendiment esportiu',
      description: (city: string) =>
        `Coneix l'equip d'ELEVA, especialistes en preparació física, fisioteràpia, readaptació i ciències de l'esport, i el nostre centre a ${city}.`,
      imageAlt: 'Sala de força del centre ELEVA',
      heroImageAlt: 'Sala de força del centre ELEVA amb racks i plataformes',
      hero: { eyebrow: 'Equip i centre', title: "Les persones i l'espai <em>darrere del teu rendiment.</em>", lead: PH.lead },
      story: {
        eyebrow: 'El projecte',
        title: 'Per què vam crear <em>ELEVA.</em>',
        paragraphs: PH.paragraphs,
        founded: 'Any de fundació',
        specialists: 'Especialistes',
        area: 'Superfície',
      },
      values: {
        eyebrow: 'Filosofia i valors',
        title: 'El que ens <em>defineix.</em>',
        items: [
          { kicker: 'Rigor', title: 'Mesurem abans d’opinar', text: PH.card[0] },
          { kicker: 'Proximitat', title: 'Coneixem cada esportista', text: PH.card[1] },
          { kicker: 'Honestedat', title: 'Diem què pots esperar', text: PH.card[2] },
          { kicker: 'Excel·lència', title: 'Ens formem contínuament', text: PH.card[3] },
        ],
      },
      people: { eyebrow: 'Equip professional', title: 'Especialistes, <em>no generalistes.</em>', lead: PH.lead },
      collab: { eyebrow: 'Col·laboració', title: 'Treballem junts, <em>sobre les mateixes dades.</em>', lead: PH.leadLong, link: 'Com ens coordinem' },
      spaces: { eyebrow: 'Instal·lacions', title: 'Cada espai, <em>una funció.</em>', lead: PH.lead },
      equipment: { eyebrow: 'Equipament', title: 'Tecnologia de <em>laboratori.</em>', link: 'Què mesurem amb cada equip' },
      location: { eyebrow: 'Ubicació', title: (city: string) => `Ens trobaràs a <em>${city}.</em>` },
    },

    guides: {
      title: 'Guies de rendiment esportiu',
      description:
        'Guies pràctiques escrites pel nostre equip: valoració, entrenament basat en la velocitat, planificació de competicions, prevenció i readaptació de lesions.',
      hero: { eyebrow: 'Guies', title: 'Entrena millor <em>entenent el perquè.</em>', lead: `Guies escrites pels especialistes d'ELEVA. ${PH.short}` },
      listAria: 'Llistat de guies',
      categoriesAria: 'Categories',
      categories: { performance: 'Rendiment', injuries: 'Lesions', planning: 'Planificació', assessment: 'Valoració' },
    },

    guide: {
      readingTime: (min: number) => `${min} min de lectura`,
      published: 'Publicat el',
      updated: 'Actualitzat el',
      toc: 'En aquesta guia',
      relatedServices: 'Serveis relacionats',
      moreEyebrow: 'Continua llegint',
      moreTitle: 'Altres guies',
    },

    contact: {
      title: (name: string) => `Contacte i com arribar a ${name}`,
      description: (name: string, city: string) =>
        `Contacta amb ${name}, centre de rendiment esportiu a ${city}: telèfon, WhatsApp, correu, horaris, ubicació i indicacions per arribar-hi.`,
      hero: { eyebrow: 'Contacte', title: 'Parlem del teu <em>proper objectiu.</em>', lead: PH.lead },
      channelsAria: 'Canals de contacte',
      channels: { phone: 'Telèfon', whatsapp: 'WhatsApp', whatsappValue: 'Escriu-nos', email: 'Correu' },
      hours: "Horari d'atenció",
      form: {
        eyebrow: 'Consultes generals',
        title: 'Escriu-nos. <em>Et responem aviat.</em>',
        lead: 'Per reservar una valoració, fes servir el formulari de primera visita: és més ràpid.',
        link: 'Anar a primera visita',
      },
      location: { eyebrow: 'Ubicació', title: 'Com arribar <em>al centre.</em>', blockTitle: 'Accés i aparcament' },
      social: { eyebrow: 'Xarxes socials', title: "Segueix el dia a dia <em>d'ELEVA.</em>" },
    },

    visit: {
      title: 'Reserva la primera visita',
      description:
        'Reserva la teva primera valoració a ELEVA: 90 minuts de proves de rendiment, informe amb prioritats i proposta de pla. Et contestem en menys de 24 hores.',
      hero: { eyebrow: 'Primera visita', title: 'El primer pas és <em>saber on ets.</em>', lead: PH.lead, fill: 'Omple la sol·licitud' },
      ticket: {
        label: 'Primera valoració',
        duration: 'Durada',
        variables: 'Variables',
        price: 'Preu',
        report: 'Informe',
        included: 'Inclòs',
        noCommitment: 'Sense compromís de continuar',
      },
      stepsTitle: 'Com funciona <em>la reserva.</em>',
      form: {
        eyebrow: 'Sol·licitud',
        title: "Explica'ns <em>el teu objectiu.</em>",
        lead: "Dos minuts. Et truquem en menys de 24 hores laborables per acabar de concretar el dia i l'hora.",
        trust: ['Resposta en menys de 24 h', 'Les teves dades només per a aquesta sol·licitud', "Tu tries el dia i l'hora"],
      },
      after: {
        eyebrow: "Després d'enviar-la",
        title: 'Què passa <em>a continuació.</em>',
        items: [
          { title: 'Et truquem', text: PH.card[0] },
          { title: 'Reps la confirmació', text: 'Ut enim ad minim veniam, quis nostrud exercitation: dia, hora i què portar.' },
          { title: 'Vens a la valoració', text: PH.card[2] },
        ],
      },
      faqTitle: 'Dubtes sobre la reserva',
      alt: {
        eyebrow: 'Prefereixes parlar?',
        title: 'Altres maneres <em>de contactar.</em>',
        call: "Truca'ns",
        whatsappValue: 'Resposta ràpida',
        email: 'Correu',
      },
    },

    legal: {
      titles: { legalNotice: 'Avís legal', privacy: 'Política de privacitat', cookies: 'Política de cookies' },
      description: (title: string, holder: string) =>
        `${title} del web de ${holder}. Informació sobre les condicions d'ús del lloc web i el tractament de dades personals.`,
      updated: 'Última actualització:',
      noCookies: 'Aquest web no utilitza cookies de seguiment ni de tercers.',
      holder: 'Titular',
      body: [
        { title: 'Lorem ipsum', text: `${PH.paragraphs[0]}` },
        { title: 'Dolor sit amet', text: `${PH.paragraphs[1]}` },
      ],
    },

    notFound: {
      title: 'Pàgina no trobada',
      description:
        "La pàgina que busques no existeix o s'ha mogut. Torna a l'inici o consulta els serveis de rendiment esportiu d'ELEVA.",
      heading: 'Aquesta pàgina <em>no existeix.</em>',
      lead: "Potser s'ha mogut o l'adreça no és correcta. Aquests enllaços et poden ajudar:",
    },
  },
};

export default ca;
export type Dict = typeof ca;
