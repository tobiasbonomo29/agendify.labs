/** Todos los textos de la página. Para cambiar una frase, se edita solo acá. */
export const site = {
  name: "Agendify Labs",
  logo: { base: "agendify", accent: "labs" },

  seo: {
    title: "Agendify Labs | Hacemos y publicamos tu app para iPhone y Android",
    description:
      "¿Tenés una idea para una app y no sabés a quién contratar ni cómo subirla? La diseñamos, la programamos y la publicamos por vos en App Store y Google Play.",
  },

  header: { cta: "Contanos tu idea" },

  /** El inicio se ve dos veces: dibujado a lápiz y terminado. La barra pasa de uno a otro. */
  hero: {
    titleIdea: "Tu idea,",
    titleApp: "hecha app.",
    lead: "¿No sabés a quién contratar ni cómo subirla? La diseñamos, la programamos y la publicamos por vos en App Store y Google Play.",
    primaryCta: "Contanos tu idea",
    secondaryCta: "Cómo trabajamos",
    slider: "Pasar del dibujo a la app terminada",
    hint: "Mové la barra",
  },

  /** Contenido de ejemplo dentro de los celulares ilustrados. */
  demo: {
    rating: { title: "¿Quién fue la figura?", players: [7, 4, 10, 9, 1], chosen: 10, cta: "Votar" },
  },

  /** El formulario es una frase para completar. Las opciones se guardan tal cual en la planilla. */
  lead: {
    title: "Contanos tu idea",
    hello: "Hola, soy",
    name: "Tu nombre",
    namePlaceholder: "tu nombre",
    stage: "En qué etapa estás",
    stagePlaceholder: "Elegí tu etapa",
    stages: ["Solo tengo la idea", "Ya tengo un negocio", "Ya tengo el diseño"],
    start: "Para arrancar:",
    timing: "Cuándo querés arrancar",
    timingPlaceholder: "Elegí cuándo",
    timings: ["Cuanto antes", "En unos meses", "Estoy averiguando"],
    write: "Escribanme al",
    phone: "Tu WhatsApp",
    phonePlaceholder: "11 1234 5678",
    phoneError: "Escribilo con código de área, por ejemplo 11 1234 5678.",
    idea: "¿Cuál es tu idea?",
    ideaHint: "Opcional. Con una o dos frases alcanza.",
    submit: "Quiero que me escriban",
    sending: "Enviando…",
    error: "No pudimos enviar tus datos. Probá de nuevo en un rato o escribinos por WhatsApp.",
    consent: "Usamos tus datos solo para contactarte por tu app.",
    privacyLink: "Cómo los cuidamos",
    doneTitle: "Listo, ya tenemos tus datos",
    saved:
      "Te escribimos por WhatsApp para charlar tu idea. Si querés adelantarte, escribinos vos.",
    notSavedTitle: "No nos llegaron tus datos",
    notSaved: "Escribinos por WhatsApp y seguimos por ahí.",
    whatsapp: "Escribir por WhatsApp",
    message: "Hola! Tengo una idea para una app. Soy",
  },

  privacy: {
    title: "Tus datos",
    sections: [
      {
        title: "Qué guardamos",
        text: "Tu nombre, tu WhatsApp, en qué etapa estás, cuándo querés arrancar y lo que nos cuentes de tu idea.",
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

  /** Lista de tareas para publicar. La última queda para el cliente. */
  publishing: {
    title: "¿Y cómo la subo?",
    lead: "No la subís vos. Publicarla en iPhone y en Android es parte del trabajo.",
    us: "nosotros",
    you: "vos",
    tasks: [
      "La ficha y los textos",
      "Las capturas",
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
      text: "Diseñamos un prototipo para que la pruebes y la ajustemos antes de programar.",
    },
    change: "¿El botón puede ser más grande?",
    build: {
      title: "La construimos",
      text: "La programamos por etapas, para iPhone y Android, con entregas que podés usar y comentar.",
    },
  },

  contact: {
    title: "¿Preferís escribirnos ya?",
    text: "Mandanos un mensaje y la pensamos juntos.",
    cta: "Escribir por WhatsApp",
    email: "agendifylabs@gmail.com",
    credit: "Hecho por Tobías Bonomo en Buenos Aires",
  },

  whatsappMessage: "Hola! Tengo una idea para una app",
} as const;
