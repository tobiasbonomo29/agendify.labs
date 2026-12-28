/** Todos los textos de la página. Para cambiar una frase, se edita solo acá. */
export const site = {
  name: "Agendify Labs",
  logo: { base: "agendify", accent: "labs" },

  seo: {
    title: "Agendify Labs | Hacemos y publicamos tu app para iPhone y Android",
    description:
      "¿Tenés una idea para una app y no sabés a quién contratar ni cómo subirla? La diseñamos, la programamos y la publicamos por vos en App Store y Google Play.",
  },

  header: { cta: "Pedir reunión" },

  /** El inicio se ve dos veces: en contorno y terminado. La barra pasa de uno a otro. */
  hero: {
    titleIdea: "Tu idea,",
    titleApp: "hecha app.",
    lead: "¿No sabés a quién contratar? Contanos la idea: la diseñamos, la programamos y la publicamos por vos en App Store y Google Play.",
    primaryCta: "Pedir una reunión 1 a 1",
    secondaryCta: "Cómo trabajamos",
    slider: "Pasar del dibujo a la app terminada",
    hint: "Mové la barra",
  },

  /** Contenido de ejemplo dentro de los celulares ilustrados. */
  demo: {
    rating: { title: "¿Quién fue la figura?", players: [7, 4, 10, 9, 1], chosen: 10, cta: "Votar" },
  },

  /** Pedido de reunión. La persona elige día y hora, y se confirma por WhatsApp. */
  meeting: {
    title: "Una reunión 1\u00a0a\u00a01 y nos ponemos en marcha.",
    text: "Elegí cuándo te queda bien. Vos contás la idea, nosotros hacemos el resto. Te confirmamos por WhatsApp.",
    /**
     * Días y horarios en los que se puede pedir una reunión, en hora de Buenos Aires.
     * Cada visitante los ve pasados a la hora de su país.
     */
    schedule: {
      /** 1 es lunes y 5 es viernes. */
      weekdays: [1, 2, 3, 4, 5],
      hours: ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
      daysAhead: 45,
      /** Feriados y días sin atención, como año-mes-día. */
      closed: [
        "2027-01-01",
        "2027-02-08",
        "2027-02-09",
        "2027-03-24",
        "2027-03-26",
        "2027-04-02",
        "2027-05-25",
        "2027-07-09",
        "2027-12-08",
      ],
    },
    weekdayNames: ["lu", "ma", "mi", "ju", "vi", "sá", "do"],
    day: "Elegí el día",
    previous: "Mes anterior",
    next: "Mes siguiente",
    hour: "Horario",
    pickDay: "Elegí un día para ver los horarios.",
    dateError: "Elegí un día y un horario.",
    name: "Tu nombre",
    phone: "Tu WhatsApp",
    phonePlaceholder: "11 1234 5678",
    phoneAbroadPlaceholder: "Con código de país",
    phoneError: "Escribilo con código de área, por ejemplo 11 1234 5678.",
    phoneAbroadError: "Escribilo con el código de tu país, por ejemplo +34 612 345 678.",
    idea: "¿Cuál es tu idea?",
    ideaHint: "Opcional",
    sending: "Enviando…",
    error: "No pudimos enviar tu pedido. Probá de nuevo en un rato o escribinos por WhatsApp.",
    consent: "Usamos tus datos solo para contactarte por tu app.",
    privacyLink: "Cómo los cuidamos",
    submit: "Pedir la reunión",
    doneTitle: "Listo, ya pediste tu reunión",
    saved: "Te escribimos por WhatsApp para confirmarla. No tenés que preparar nada.",
    notSavedTitle: "No nos llegó tu pedido",
    notSaved: "Escribinos por WhatsApp y coordinamos la reunión por ahí.",
    whatsapp: "Escribir por WhatsApp",
    message: "Hola! Pedí una reunión para el",
    /** Así figura en la columna Etapa de la planilla. */
    sheetLabel: "Pidió una reunión 1 a 1",
  },

  privacy: {
    title: "Tus datos",
    sections: [
      {
        title: "Qué guardamos",
        text: "Tu nombre, tu WhatsApp, el día y la hora que elegiste, tu zona horaria y lo que nos cuentes de tu idea.",
      },
      {
        title: "Para qué",
        text: "Para contactarte por tu app. No los vendemos ni los usamos para otra cosa.",
      },
      {
        title: "Dónde",
        text: "En una planilla privada de Google que administra Agendify Labs. La página está alojada en Vercel, que también mide las visitas de forma anónima.",
      },
      {
        title: "Cómo verlos, corregirlos o borrarlos",
        text: "Escribinos por WhatsApp desde el mismo número que nos dejaste, o por mail, y lo hacemos.",
      },
    ],
    cta: "Escribir por mis datos",
    message: "Hola! Quiero ver, corregir o borrar mis datos de la web.",
  },

  /** Apps reales. `link` es opcional. */
  works: {
    title: "Apps en las que trabajamos",
    numbers: [
      { value: "25+", label: "proyectos completados" },
      { value: "40+", label: "clientes con Agendify Design" },
    ],
    items: [
      {
        id: "psicologa",
        name: "Tu Psicóloga en Casa",
        text: "Para encontrar psicóloga, reservar la sesión y pagarla desde el celular.",
        status: "Publicada en Google Play",
        link: "https://play.google.com/store/apps/details?id=tu.psicologa.en.casa",
      },
      {
        id: "apatapo",
        name: "APATAPO",
        text: "Convierte los pasos de cada día en premios de los comercios del barrio, en Santiago de Chile.",
        status: "En desarrollo para iPhone y Android",
        link: null,
      },
      {
        id: "radio",
        name: "Radio Poder Pentecostal",
        text: "La radio en vivo, que sigue sonando aunque uses otra app.",
        status: "Publicada en Google Play",
        link: "https://play.google.com/store/apps/details?id=com.poderpentecostal.radio",
      },
    ],
  },

  /** Lista de tareas de todo el proyecto. La última queda para el cliente. */
  publishing: {
    title: "¿Y yo qué tengo que hacer?",
    lead: "Traer la idea. Del resto nos ocupamos nosotros, también de publicarla en iPhone y Android.",
    us: "nosotros",
    you: "vos",
    tasks: [
      "El diseño",
      "La programación",
      "La ficha, los textos y las capturas",
      "Subirla a App Store",
      "Subirla a Google Play",
      "Los cambios que pida la tienda",
    ],
    yours: "La idea",
    demo: {
      app: "Fútbol entre amigos",
      tagline: "Armá el partido en un minuto",
      appStore: { name: "App Store", action: "Obtener" },
      googlePlay: { name: "Google Play", action: "Instalar" },
    },
  },

  /** El proceso contado como una charla. Los mensajes son un ejemplo. */
  process: {
    title: "Empieza con un mensaje.",
    client: "Vos",
    agency: "Nosotros",
    hello: "Tengo una idea para una app, pero no sé nada de tecnología.",
    talk: {
      title: "Charlamos",
      text: "Contanos la idea con tus palabras. No hace falta saber de tecnología.",
    },
    sketch: "Algo así, para los partidos de los jueves.",
    prototype: {
      title: "La ves antes",
      text: "Te mostramos el diseño antes de programar. Si algo no te cierra, lo cambiamos.",
    },
    change: "¿El botón puede ser más grande?",
    build: {
      title: "La construimos",
      text: "La programamos para iPhone y Android y te vamos mostrando cómo avanza.",
    },
  },

  contact: {
    title: "¿Preferís escribirnos ya?",
    text: "Mandanos un mensaje y la pensamos juntos.",
    cta: "Escribir por WhatsApp",
    email: "agendifylabs@gmail.com",
    credit: "Hecho por Tobías Bonomo en Buenos Aires",
  },

  /** Redes del pie de página. Las que tienen `url` en null no se muestran. */
  social: [
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/agendify.labs/" },
    { id: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@agendify.labs" },
    { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/tobiasbonomo/" },
  ],

  whatsappMessage: "Hola! Tengo una idea para una app",
} as const;
