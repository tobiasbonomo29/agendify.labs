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

  hero: {
    title: "Tu idea, hecha app.",
    lead: "¿Tenés una idea para una app y no sabés a quién contratar ni cómo subirla? La diseñamos, la programamos y la publicamos por vos en App Store y Google Play.",
    primaryCta: "Contanos tu idea",
    secondaryCta: "Cómo trabajamos",
  },

  showcase: {
    title: "Fútbol entre amigos",
    label: "tu idea, en pantallas",
    captions: {
      map: "Canchas cerca",
      payment: "Pago dividido",
      chat: "Chat",
      rating: "Figura del partido",
    },
  },

  /** Contenido de ejemplo dentro de los celulares ilustrados. */
  demo: {
    map: { title: "Cancha Don Tito", detail: "Jueves 21 h, a 8 cuadras" },
    payment: {
      title: "Tu parte",
      total: "$ 6.000",
      lines: [
        { concept: "Cancha, 1 hora", amount: "$ 60.000" },
        { concept: "Jugadores", amount: "10" },
      ],
      cta: "Pagar",
    },
    chat: {
      title: "Los del jueves",
      messages: [
        { mine: false, text: "Falta uno para hoy" },
        { mine: true, text: "Voy yo" },
        { mine: false, text: "Traé pelota, la otra quedó en el techo." },
      ],
    },
    rating: { title: "¿Quién fue la figura?", players: [7, 4, 10, 9, 1], chosen: 10, cta: "Votar" },
  },

  /** Formulario de contacto. Las opciones se guardan tal cual en la planilla. */
  lead: {
    title: "Contanos tu idea",
    lead: "Dejanos tus datos y te escribimos por WhatsApp.",
    name: "Tu nombre",
    phone: "Tu WhatsApp",
    phonePlaceholder: "11 1234 5678",
    phoneError: "Escribilo con código de área, por ejemplo 11 1234 5678.",
    stage: "¿En qué etapa estás?",
    stages: ["Solo tengo la idea", "Ya tengo un negocio", "Ya tengo el diseño"],
    timing: "¿Cuándo querés arrancar?",
    timings: ["Cuanto antes", "En unos meses", "Estoy averiguando"],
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

  about: {
    title: "Hola, soy Tobías.",
    paragraphs: [
      "Soy desarrollador full stack y técnico en sistemas, de Buenos Aires. Cuando nos escribís, te respondo yo.",
      "Soy co-founder de Agendify Design y programo sistemas para la industria farmacéutica. Estudio Ingeniería en Sistemas en UADE.",
    ],
    facts: [
      { value: "25+", label: "proyectos completados" },
      { value: "40+", label: "clientes con Agendify Design" },
    ],
  },

  services: {
    title: "Qué hacemos",
    items: [
      {
        title: "Diseño",
        text: "Pantallas claras, para que cualquiera use tu app sin ayuda.",
      },
      {
        title: "Desarrollo",
        text: "Programamos tu app para que funcione en iPhone y en Android.",
      },
      {
        title: "Publicación",
        text: "La subimos por vos a App Store y Google Play.",
      },
    ],
  },

  publishing: {
    title: "La publicamos nosotros, en iPhone y en Android.",
    lead: "Subir una app tiene sus vueltas. De esa parte nos ocupamos nosotros.",
    points: [
      "Preparamos la ficha, los textos y las capturas de cada tienda.",
      "La subimos a App Store y a Google Play.",
      "Si la tienda pide cambios para aprobarla, los resolvemos.",
    ],
    demo: {
      app: "Fútbol entre amigos",
      tagline: "Armá el partido en un minuto",
      appStore: { name: "App Store", action: "Obtener" },
      googlePlay: { name: "Google Play", action: "Instalar" },
    },
  },

  process: {
    title: "Cómo trabajamos",
    steps: [
      {
        number: "01",
        title: "Charlamos",
        text: "Nos contás la idea con tus palabras. No hace falta saber de tecnología.",
      },
      {
        number: "02",
        title: "La ves antes",
        text: "Armamos un prototipo para probarla y ajustar antes de programar.",
      },
      {
        number: "03",
        title: "La construimos",
        text: "Avanzamos por etapas, con entregas que podés usar y comentar.",
      },
    ],
  },

  contact: {
    title: "¿Tenés una idea para una app?",
    text: "Escribinos y la pensamos juntos.",
    cta: "Escribir por WhatsApp",
    email: "agendifylabs@gmail.com",
    credit: "Hecho por Tobías Bonomo en Buenos Aires",
  },

  whatsappMessage: "Hola! Tengo una idea para una app",
} as const;
