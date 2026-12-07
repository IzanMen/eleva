/**
 * Diccionario CASTELLANO. Mismas claves que ca.ts (lo exige el tipo `Dict`).
 */
import type { Dict } from './ca';
import { PH } from './placeholder';

const es: Dict = {
  meta: { name: 'Español' },

  common: {
    skip: 'Saltar al contenido',
    reserveVisit: 'Reserva la primera visita',
    reserveAssessment: 'Reserva la primera valoración',
    illustrative: 'Ejemplo ilustrativo',
    breadcrumbs: 'Ruta de navegación',
    yes: 'Sí',
    no: 'No',
    whatsapp: 'WhatsApp',
    askWhatsapp: 'Pregunta por WhatsApp',
    optional: '(opcional)',
    honeypot: 'No rellenes este campo',
    consent: { before: 'He leído y acepto la', link: 'política de privacidad', after: '.' },
  },

  site: {
    tagline: 'Centro de rendimiento deportivo',
    description:
      'Centro de rendimiento deportivo en Barcelona: valoración con datos, preparación física, fisioterapia y readaptación para deportistas que quieren rendir más.',
    hours: [
      { label: 'Lunes a viernes', value: '07:00 – 22:00' },
      { label: 'Sábado', value: '09:00 – 14:00' },
      { label: 'Domingo y festivos', value: 'Cerrado' },
    ],
    knowsAbout: [
      'Rendimiento deportivo',
      'Preparación física',
      'Fisioterapia deportiva',
      'Readaptación de lesiones',
      'Entrenamiento basado en la velocidad',
      'Valoración funcional',
      'Periodización del entrenamiento',
    ],
    catalog: 'Servicios ELEVA',
  },

  nav: {
    labels: {
      home: 'Inicio',
      services: 'Servicios',
      method: 'Metodología',
      team: 'Equipo y centro',
      guides: 'Guías',
      contact: 'Contacto',
      visit: 'Primera visita',
      legalNotice: 'Aviso legal',
      privacy: 'Privacidad',
      cookies: 'Cookies',
    },
    short: { home: 'Inicio', services: 'Servicios', method: 'Método', team: 'Centro', guides: 'Guías', contact: 'Contacto' },
    tabReserve: 'Reserva',
  },

  header: {
    homeAria: (name) => `${name}, ir al inicio`,
    main: 'Principal',
    openMenu: 'Abrir el menú',
    closeMenu: 'Cerrar el menú',
    mobileMenu: 'Menú móvil',
    call: 'Llamar',
    language: 'Idioma',
    quickAccess: 'Acceso rápido',
  },

  footer: {
    claim: (tagline) => `${tagline}. Valoración, entrenamiento y fisioterapia con un solo objetivo: que rindas más.`,
    services: 'Servicios',
    visit: 'Visítanos',
  },

  hero: {
    title: 'Eleva tu <em>rendimiento deportivo.</em>',
    lead: PH.leadLong,
    secondary: 'Cómo trabajamos',
    imageAlt: 'Deportista en los tacos de salida de una pista de atletismo, preparado para competir',
    chipAria: (label, value, gain) => `${label} ${value} centímetros, ${gain} por ciento`,
  },

  profiles: {
    eyebrow: 'Para quién es ELEVA',
    title: 'Un objetivo distinto. <em>El mismo rigor.</em>',
    lead: PH.lead,
    items: [
      {
        label: 'Compito',
        title: 'Tengo una competición y quiero llegar al máximo',
        alt: 'Nadador haciendo mariposa en una piscina de competición',
        needs: ['Planificación hacia el día D', 'Fuerza y potencia', 'Control de la fatiga'],
      },
      {
        label: 'Entreno para mejorar',
        title: 'Hago deporte por salud y quiero dar un salto de nivel',
        alt: 'Grupo de corredores populares entrenando al aire libre',
        needs: ['Objetivos medibles', 'Prevención de lesiones', 'Técnica y constancia'],
      },
      {
        label: 'Vuelvo de una lesión',
        title: 'Me he lesionado y quiero volver más fuerte que antes',
        alt: 'Fisioterapeuta tratando el hombro de un deportista',
        needs: ['Readaptación por fases', 'Criterios objetivos', 'Coordinación con el fisio'],
      },
      {
        label: 'Quiero saber dónde estoy',
        title: 'Quiero conocer mi punto de partida con datos',
        alt: 'Atletas en una pista de atletismo vistos desde arriba',
        needs: ['Pruebas de rendimiento', 'Comparativa con referencias', 'Informe con prioridades'],
      },
    ],
  },

  differentiators: {
    eyebrow: 'Por qué ELEVA',
    title: 'No es un gimnasio. <em>Es tu equipo de rendimiento.</em>',
    lead: PH.lead,
    caption: 'Comparativa entre ELEVA y un gimnasio convencional',
    includes: 'Qué incluye',
    criteria: (n) => `${n} criterios`,
    other: 'Gimnasio<br />convencional',
    result: 'Resultado',
    rows: [
      'Valoración inicial con datos objetivos',
      'Plan construido hacia la fecha de tu competición',
      'Preparador, fisio y readaptador en el mismo espacio',
      'Reevaluación cada 4–6 semanas',
      'Carga ajustada a tu recuperación diaria',
      'Sala de entrenamiento equipada',
    ],
  },

  method: {
    eyebrow: 'Metodología',
    title: 'Valorar. Personalizar. <em>Seguir.</em>',
    lead: PH.lead,
    link: 'Descubre la metodología',
    steps: [
      { name: 'Valoración', title: 'Medimos dónde estás', text: PH.card[0], facts: ['90 minutos', 'Fuerza, potencia, velocidad y resistencia', 'Informe con prioridades'] },
      { name: 'Personalización', title: 'Diseñamos tu plan', text: PH.card[1], facts: ['Periodizado hacia la competición', 'Coordinado entre especialistas', 'Adaptado a tu agenda'] },
      { name: 'Seguimiento', title: 'Ajustamos cada semana', text: PH.card[2], facts: ['Control diario de recuperación', 'Reevaluación cada 4–6 semanas', 'Progreso visible en datos'] },
    ],
    cycle: {
      steps: ['Valorar', 'Personalizar', 'Seguir'],
      center: 'semanas por ciclo',
      aria: 'Ciclo del método ELEVA: valorar, personalizar y seguir, y volver a valorar cada 4 a 6 semanas.',
    },
  },

  tech: {
    eyebrow: 'Tecnología y datos',
    title: 'Las sensaciones orientan. <em>Los datos deciden.</em>',
    lead: PH.lead,
    link: 'Toda la tecnología',
  },

  results: {
    eyebrow: 'Resultados',
    title: 'Progreso que <em>se puede medir.</em>',
    lead: PH.lead,
    testimonials: [
      { quote: PH.quotes[0], who: 'Deportista 01', sport: 'Atletismo · 400 m' },
      { quote: PH.quotes[1], who: 'Deportista 02', sport: 'Triatlón' },
      { quote: PH.quotes[2], who: 'Deportista 03', sport: 'Fútbol · readaptación LCA' },
    ],
  },

  start: {
    eyebrow: 'Cómo empezar',
    title: 'Empezar es <em>cuestión de minutos.</em>',
    lead: PH.short,
    cta: 'Empieza por el paso 01',
    steps: [
      { title: 'Solicita la primera visita', text: PH.sentence, time: '2 min' },
      { title: 'Te llamamos', text: PH.sentence, time: '< 24 h' },
      { title: 'Primera valoración', text: PH.sentence, time: '90 min' },
      { title: 'Empiezas tu plan', text: PH.sentence, time: 'Semana 1' },
    ],
  },

  facilities: {
    spaces: [
      { name: 'Sala de fuerza y potencia', use: 'Plataformas, racks y encoders', size: '220 m²', alt: 'Sala de fuerza con racks y plataformas de halterofilia' },
      { name: 'Laboratorio de valoración', use: 'Pruebas de rendimiento y análisis', size: '45 m²', alt: 'Laboratorio de valoración con pantalla de datos' },
      { name: 'Zona de fisioterapia', use: 'Tratamiento y prevención', size: '3 boxes', alt: 'Box de fisioterapia deportiva' },
      { name: 'Carril de sprint', use: 'Velocidad y cambios de dirección', size: '30 m', alt: 'Zona de entrenamiento con suelo técnico' },
      { name: 'Zona de readaptación', use: 'Vuelta al deporte por fases', size: '80 m²', alt: 'Zona de entrenamiento con mancuernas' },
    ],
  },

  faq: { title: 'Preguntas frecuentes', eyebrow: 'Dudas' },

  cta: {
    eyebrow: 'Primera visita',
    title: '¿Cuándo es tu <em>próxima competición?</em>',
    lead: PH.lead,
  },

  location: {
    title: 'Cómo llegar',
    mapTitle: (place) => `Mapa de Google Maps: ${place}`,
    directions: 'Cómo llegar',
    access: [
      { title: 'Transporte público', text: 'Metro L0 · Parada Lorem (3 min a pie). Bus 00, 00.' },
      { title: 'Aparcamiento', text: 'Parking público a 100 m. Zona azul en la calle.' },
      { title: 'Accesibilidad', text: 'Acceso sin escalones y ascensor a todas las zonas.' },
    ],
  },

  teamGrid: { photoAlt: (name, role) => `${name}, ${role.toLowerCase()} en ELEVA` },

  coordination: {
    aria: (roles) => `Coordinación: ${roles} comparten datos y trabajan sobre un único plan para el deportista.`,
    athlete: 'Un deportista',
    plan: 'Un solo plan',
  },

  forms: {
    contact: {
      subject: 'Consulta desde la web',
      topics: ['Información general', 'Servicios y precios', 'Clubes y equipos', 'Trabajar en ELEVA', 'Otros'],
      name: 'Nombre',
      email: 'Correo electrónico',
      topic: 'Tema',
      message: 'Mensaje',
      submit: 'Enviar el mensaje',
    },
    visit: {
      subject: 'Solicitud de primera visita',
      legend: '¿Qué necesitas?',
      needs: ['Mejorar mi rendimiento', 'Recuperarme de una lesión', 'Hacer una valoración', 'Aún no lo sé'],
      service: 'Servicio',
      serviceUnknown: 'Aún no lo sé, aconsejadme',
      fullName: 'Nombre y apellidos',
      sport: 'Deporte',
      sportPlaceholder: 'P. ej. atletismo, fútbol, triatlón',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      date: 'Fecha de la próxima competición',
      dateHint: 'Nos ayuda a planificar cuántas semanas tenemos hasta tu día D.',
      goal: 'Cuéntanos tu objetivo',
      submit: 'Enviar la solicitud',
    },
  },

  widgets: {
    asymmetry: {
      title: 'Asimetría propulsiva',
      meta: 'CMJ · por pierna',
      aria: (l, r) => `Izquierda ${l} %, derecha ${r} %`,
      left: 'I',
      right: 'D',
      start: 'Inicio',
      now: 'Ahora',
      from: 'desde',
    },
    competition: {
      title: 'Próxima competición',
      days: 'días',
      weekAria: (w, total) => `Semana ${w} de ${total}`,
    },
    elevation: {
      title: 'El camino hasta el día D',
      week: (w, total) => `semana ${w} de ${total}`,
      done: 'Hecho',
      plan: 'Planificado',
      test: 'Reevaluación',
      today: 'Hoy',
      dday: 'Día D',
      days: 'días',
      weekShort: 'S',
      desc: (o) =>
        `Índice de rendimiento semanal de un deportista de ejemplo durante un macrociclo de ${o.weeks} semanas. Parte de 100 en la valoración inicial, llega a ${o.current} en la semana ${o.now} y está planificado para alcanzar ${o.target} el día de la competición, con descargas en las semanas ${o.deloads}.`,
    },
    fv: {
      title: (exercise) => `Perfil fuerza–velocidad · ${exercise}`,
      meta: 'Encoder',
      aria: (o) => `Perfil fuerza–velocidad en ${o.exercise}. 1RM estimado de ${o.oneRm} kg y velocidad teórica máxima de ${o.v0} m/s.`,
    },
    jump: {
      title: 'Salto con contramovimiento (CMJ)',
      meta: 'Plataforma 1.000 Hz',
      aria: (o) => `Curva fuerza-tiempo de un salto CMJ: altura ${o.height} cm, tiempo de vuelo ${o.flight} ms, pico de fuerza ${o.peak} N.`,
      bodyWeightUnit: '× PC',
    },
    progress: { title: 'Progreso entre valoraciones', to: 'a' },
    readiness: { title: 'Estado de hoy' },
    rtp: {
      title: 'Vuelta al deporte',
      week: (w) => `Semana ${w}`,
      criteria: 'criterios',
      status: { current: 'En curso', next: 'Pendiente' },
    },
    variables: { title: 'Qué medimos en la valoración', meta: (n) => `${n} variables` },
  },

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
    variableGroups: ['Fuerza', 'Potencia', 'Velocidad', 'Resistencia', 'Salud'],
    variables: PH.variables,
    equipment: [
      { name: 'Plataformas de fuerza dobles', ...PH.equipment[0] },
      { name: 'Encoder lineal', ...PH.equipment[1] },
      { name: 'Células fotoeléctricas', ...PH.equipment[2] },
      { name: 'Analizador de gases', ...PH.equipment[3] },
      { name: 'Dinamometría isométrica', ...PH.equipment[4] },
      { name: 'Monitor de VFC', ...PH.equipment[5] },
    ],
  },

  pages: {
    home: {
      title: (name, city) => `${name} · Centro de rendimiento deportivo en ${city}`,
      description:
        'Centro de rendimiento deportivo en Barcelona. Valoración con datos, preparación física, fisioterapia y readaptación para llegar a tu competición al máximo.',
      services: { eyebrow: 'Servicios', title: 'Todo lo que necesitas para rendir. <em>En un solo lugar.</em>', lead: PH.lead, link: 'Todos los servicios' },
      team: { eyebrow: 'Equipo', title: 'Especialistas que <em>trabajan juntos.</em>', lead: PH.lead, link: 'Conoce al equipo' },
      facilities: { eyebrow: 'Instalaciones', title: 'Un espacio diseñado <em>para el rendimiento.</em>', lead: PH.lead, link: 'Visita el centro' },
      faqLink: '¿Tienes otra pregunta?',
    },

    services: {
      title: 'Servicios de rendimiento deportivo en Barcelona',
      description:
        'Valoración y pruebas de rendimiento, preparación física, fisioterapia deportiva, readaptación de lesiones y entrenamiento personal, coordinados en un solo centro.',
      hero: { eyebrow: 'Servicios', title: 'Servicios de rendimiento deportivo. <em>Un solo equipo.</em>', lead: PH.leadLong, choose: '¿Qué servicio necesito?' },
      offerTitle: 'Nuestros servicios',
      more: (name) => `Más sobre ${name.toLowerCase()}`,
      flow: {
        eyebrow: 'Cómo encajan',
        title: 'Servicios que se <em>complementan.</em>',
        lead: PH.lead,
        stages: [
          { stage: 'Diagnosticar', text: 'Saber dónde estás' },
          { stage: 'Recuperar', text: 'Volver sin dolor' },
          { stage: 'Rendir', text: 'Llegar al día D' },
        ],
      },
      chooser: {
        eyebrow: 'Orientación',
        title: '¿Qué servicio <em>necesito?</em>',
        lead: 'Elige la frase que más se parezca a tu situación. Si dudas, la primera valoración sirve precisamente para decidirlo juntos.',
        situations: [
          'Tengo una competición en menos de 4 meses',
          'Quiero saber mi nivel real antes de empezar',
          'Tengo dolor o una molestia que no se va',
          'Me han dado el alta médica pero no estoy al 100 %',
          'Quiero entrenar con alguien que me guíe en cada sesión',
        ],
      },
    },

    service: {
      leadSuffix: PH.short,
      includesEyebrow: 'Qué incluye',
      includesTitle: (name) => `Todo lo que incluye el servicio de <em>${name.toLowerCase()}.</em>`,
      widgetAria: 'Ejemplo de datos de este servicio',
      aboutAria: (name) => `Sobre ${name.toLowerCase()}`,
      formatsEyebrow: 'Modalidades',
      formatsTitle: 'Cómo puedes <em>contratarlo.</em>',
      audienceAria: 'Para quién es',
      askInfo: 'Pide información',
      teamEyebrow: 'Equipo',
      teamTitle: 'Quién te acompañará',
      guidesEyebrow: 'Guías',
      guidesTitle: 'Para saber más',
      faqTitle: (name) => `Preguntas sobre ${name.toLowerCase()}`,
      relatedEyebrow: 'También te puede interesar',
      relatedTitle: 'Servicios relacionados',
    },

    method: {
      title: 'Metodología y tecnología para el rendimiento',
      description:
        'Cómo trabajamos en ELEVA: valoración inicial con plataformas de fuerza y encoder, planificación para la competición, seguimiento con datos y reevaluación periódica.',
      imageAlt: 'Especialista analizando los datos de rendimiento de un deportista',
      hero: { eyebrow: 'Metodología y tecnología', title: 'Un método. <em>Medible de principio a fin.</em>', lead: PH.leadLong },
      principles: {
        eyebrow: 'Filosofía',
        title: 'Cuatro principios <em>que no negociamos.</em>',
        lead: PH.lead,
        items: [
          { title: 'Individualización', text: PH.card[0] },
          { title: 'Decisiones con datos', text: PH.card[1] },
          { title: 'Un equipo, un plan', text: PH.card[2] },
          { title: 'El calendario manda', text: PH.card[3] },
        ],
      },
      overviewEyebrow: 'El método',
      assessment: {
        eyebrow: 'Fase 01 · Valoración inicial',
        title: '90 minutos para saber <em>exactamente dónde estás.</em>',
        lead: PH.short,
        steps: [
          { min: '0–15', title: 'Entrevista e historial', text: 'Objetivos, calendario, lesiones previas y carga actual.' },
          { min: '15–25', title: 'Calentamiento estandarizado', text: 'Siempre el mismo: para que las reevaluaciones sean comparables.' },
          { min: '25–45', title: 'Salto y asimetrías', text: 'CMJ y salto monopodal en plataforma de fuerza.' },
          { min: '45–65', title: 'Fuerza y velocidad', text: 'Perfil fuerza–velocidad con encoder y sprint con células.' },
          { min: '65–90', title: 'Lectura de resultados', text: 'Prioridades de entrenamiento y propuesta de plan.' },
        ],
      },
      plan: {
        eyebrow: 'Fase 02 · Planificación',
        title: 'Tu plan empieza <em>por el día de la competición.</em>',
        lead: (phases) => `Contamos hacia atrás desde el día D y dividimos la preparación en ${phases} fases. ${PH.sentence}`,
      },
      decisions: {
        eyebrow: 'Interpretación de los datos',
        title: 'Cada dato tiene <em>una decisión asociada.</em>',
        lead: 'Medir no sirve de nada si no cambia lo que hacemos. Estas son algunas de las reglas con las que ajustamos tu entrenamiento semana a semana.',
        caption: 'Reglas de decisión según los datos de seguimiento',
        signal: 'Si el dato dice…',
        action: '…decidimos',
        rows: PH.decisions,
      },
      followup: {
        eyebrow: 'Fase 03 · Seguimiento',
        title: 'Reevaluamos cada <em>4–6 semanas.</em>',
        lead: PH.lead,
        items: [
          { title: 'Control diario', text: 'Lorem ipsum dolor sit amet: VFC, sueño y percepción del esfuerzo antes de cada sesión.' },
          { title: 'Control semanal', text: 'Ut enim ad minim veniam: CMJ de control y velocidad de la barra.' },
          { title: 'Reevaluación completa', text: 'Duis aute irure dolor: repetimos la batería inicial en las mismas condiciones.' },
        ],
      },
      coordination: { eyebrow: 'Coordinación', title: 'Cuatro especialistas. <em>Una sola conversación.</em>', lead: PH.leadXl, link: 'Conoce al equipo' },
      cases: {
        eyebrow: 'Ejemplos prácticos',
        title: 'El método, <em>aplicado.</em>',
        lead: `Dos casos tipo que muestran cómo se aplica el proceso. ${PH.sentence}`,
        items: [
          { tag: 'Caso 01 · Rendimiento', title: 'Atleta de 400 m: 16 semanas hasta el campeonato', text: PH.quotes[0] },
          { tag: 'Caso 02 · Readaptación', title: 'Futbolista con ligamento cruzado: vuelta por criterios', text: PH.quotes[1] },
        ],
      },
      ctaTitle: 'Empieza por <em>tu primera valoración.</em>',
    },

    team: {
      title: 'Equipo y centro de rendimiento deportivo',
      description: (city) =>
        `Conoce al equipo de ELEVA, especialistas en preparación física, fisioterapia, readaptación y ciencias del deporte, y nuestro centro en ${city}.`,
      imageAlt: 'Sala de fuerza del centro ELEVA',
      heroImageAlt: 'Sala de fuerza del centro ELEVA con racks y plataformas',
      hero: { eyebrow: 'Equipo y centro', title: 'Las personas y el espacio <em>detrás de tu rendimiento.</em>', lead: PH.lead },
      story: {
        eyebrow: 'El proyecto',
        title: 'Por qué creamos <em>ELEVA.</em>',
        paragraphs: PH.paragraphs,
        founded: 'Año de fundación',
        specialists: 'Especialistas',
        area: 'Superficie',
      },
      values: {
        eyebrow: 'Filosofía y valores',
        title: 'Lo que nos <em>define.</em>',
        items: [
          { kicker: 'Rigor', title: 'Medimos antes de opinar', text: PH.card[0] },
          { kicker: 'Cercanía', title: 'Conocemos a cada deportista', text: PH.card[1] },
          { kicker: 'Honestidad', title: 'Te decimos qué puedes esperar', text: PH.card[2] },
          { kicker: 'Excelencia', title: 'Nos formamos continuamente', text: PH.card[3] },
        ],
      },
      people: { eyebrow: 'Equipo profesional', title: 'Especialistas, <em>no generalistas.</em>', lead: PH.lead },
      collab: { eyebrow: 'Colaboración', title: 'Trabajamos juntos, <em>sobre los mismos datos.</em>', lead: PH.leadLong, link: 'Cómo nos coordinamos' },
      spaces: { eyebrow: 'Instalaciones', title: 'Cada espacio, <em>una función.</em>', lead: PH.lead },
      equipment: { eyebrow: 'Equipamiento', title: 'Tecnología de <em>laboratorio.</em>', link: 'Qué medimos con cada equipo' },
      location: { eyebrow: 'Ubicación', title: (city) => `Nos encontrarás en <em>${city}.</em>` },
    },

    guides: {
      title: 'Guías de rendimiento deportivo',
      description:
        'Guías prácticas escritas por nuestro equipo: valoración, entrenamiento basado en la velocidad, planificación de competiciones, prevención y readaptación de lesiones.',
      hero: { eyebrow: 'Guías', title: 'Entrena mejor <em>entendiendo el porqué.</em>', lead: `Guías escritas por los especialistas de ELEVA. ${PH.short}` },
      listAria: 'Listado de guías',
      categoriesAria: 'Categorías',
      categories: { performance: 'Rendimiento', injuries: 'Lesiones', planning: 'Planificación', assessment: 'Valoración' },
    },

    guide: {
      readingTime: (min) => `${min} min de lectura`,
      published: 'Publicado el',
      updated: 'Actualizado el',
      toc: 'En esta guía',
      relatedServices: 'Servicios relacionados',
      moreEyebrow: 'Sigue leyendo',
      moreTitle: 'Otras guías',
    },

    contact: {
      title: (name) => `Contacto y cómo llegar a ${name}`,
      description: (name, city) =>
        `Contacta con ${name}, centro de rendimiento deportivo en ${city}: teléfono, WhatsApp, correo, horarios, ubicación e indicaciones para llegar.`,
      hero: { eyebrow: 'Contacto', title: 'Hablemos de tu <em>próximo objetivo.</em>', lead: PH.lead },
      channelsAria: 'Canales de contacto',
      channels: { phone: 'Teléfono', whatsapp: 'WhatsApp', whatsappValue: 'Escríbenos', email: 'Correo' },
      hours: 'Horario de atención',
      form: {
        eyebrow: 'Consultas generales',
        title: 'Escríbenos. <em>Te respondemos pronto.</em>',
        lead: 'Para reservar una valoración, usa el formulario de primera visita: es más rápido.',
        link: 'Ir a primera visita',
      },
      location: { eyebrow: 'Ubicación', title: 'Cómo llegar <em>al centro.</em>', blockTitle: 'Acceso y aparcamiento' },
      social: { eyebrow: 'Redes sociales', title: 'Sigue el día a día <em>de ELEVA.</em>' },
    },

    visit: {
      title: 'Reserva la primera visita',
      description:
        'Reserva tu primera valoración en ELEVA: 90 minutos de pruebas de rendimiento, informe con prioridades y propuesta de plan. Te contestamos en menos de 24 horas.',
      hero: { eyebrow: 'Primera visita', title: 'El primer paso es <em>saber dónde estás.</em>', lead: PH.lead, fill: 'Rellena la solicitud' },
      ticket: {
        label: 'Primera valoración',
        duration: 'Duración',
        variables: 'Variables',
        price: 'Precio',
        report: 'Informe',
        included: 'Incluido',
        noCommitment: 'Sin compromiso de continuar',
      },
      stepsTitle: 'Cómo funciona <em>la reserva.</em>',
      form: {
        eyebrow: 'Solicitud',
        title: 'Cuéntanos <em>tu objetivo.</em>',
        lead: 'Dos minutos. Te llamamos en menos de 24 horas laborables para concretar el día y la hora.',
        trust: ['Respuesta en menos de 24 h', 'Tus datos solo para esta solicitud', 'Tú eliges el día y la hora'],
      },
      after: {
        eyebrow: 'Después de enviarla',
        title: 'Qué pasa <em>a continuación.</em>',
        items: [
          { title: 'Te llamamos', text: PH.card[0] },
          { title: 'Recibes la confirmación', text: 'Ut enim ad minim veniam, quis nostrud exercitation: día, hora y qué traer.' },
          { title: 'Vienes a la valoración', text: PH.card[2] },
        ],
      },
      faqTitle: 'Dudas sobre la reserva',
      alt: {
        eyebrow: '¿Prefieres hablar?',
        title: 'Otras formas <em>de contactar.</em>',
        call: 'Llámanos',
        whatsappValue: 'Respuesta rápida',
        email: 'Correo',
      },
    },

    legal: {
      titles: { legalNotice: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Política de cookies' },
      description: (title, holder) =>
        `${title} de la web de ${holder}. Información sobre las condiciones de uso del sitio web y el tratamiento de datos personales.`,
      updated: 'Última actualización:',
      noCookies: 'Esta web no utiliza cookies de seguimiento ni de terceros.',
      holder: 'Titular',
      body: [
        { title: 'Lorem ipsum', text: PH.paragraphs[0] },
        { title: 'Dolor sit amet', text: PH.paragraphs[1] },
      ],
    },

    notFound: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o se ha movido. Vuelve al inicio o consulta los servicios de rendimiento deportivo de ELEVA.',
      heading: 'Esta página <em>no existe.</em>',
      lead: 'Puede que se haya movido o que la dirección no sea correcta. Estos enlaces te pueden ayudar:',
    },
  },
};

export default es;
