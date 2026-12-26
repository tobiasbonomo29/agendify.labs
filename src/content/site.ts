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
    primaryCta: "Armá tu app",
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

  /** Armador interactivo: el visitante ve su app en vivo y la manda por WhatsApp. */
  builder: {
    title: "Armá tu app",
    lead: "Elegí, mirá cómo queda y mandánosla. Tarda menos de un minuto.",
    ai: {
      label: "Contá tu idea en una frase",
      placeholder: "Una app para que los vecinos de mi edificio reserven la parrilla",
      note: "La arma una IA. No pongas datos personales.",
      cta: "Armarla con IA",
      loading: "Armando tu app…",
      done: "Listo. Cambiá lo que quieras y mandánosla.",
      error: "Ahora no pudimos armarla con IA. Elegí las opciones de abajo y la ves igual.",
    },
    plan: {
      title: "¿Por dónde empezar?",
      lead: "La IA mira la app que armaste y separa lo esencial de lo que puede esperar.",
      cta: "Ver mi plan",
      again: "Hacer otro plan",
      loading: "Pensando tu plan…",
      error: "Ahora no pudimos armar el plan. Mandanos tu app por WhatsApp y lo vemos juntos.",
      first: "En la primera versión",
      later: "Para más adelante",
      questions: "Para ir pensando",
      send: "Mandar plan por WhatsApp",
      note: "Lo escribe una IA. Es un punto de partida: lo ajustamos charlando.",
    },
    nameLabel: "¿Cómo se llama?",
    namePlaceholder: "Mi app",
    typeLabel: "¿De qué es?",
    featuresLabel: "¿Qué tiene que hacer?",
    colorLabel: "¿De qué color?",
    cta: "Mandar mi app por WhatsApp",
    types: [
      {
        name: "Turnos",
        notice: "Mañana a las 10 tenés turno",
        rows: [
          ["Corte", "45 min"],
          ["Color", "2 h"],
        ],
      },
      {
        name: "Tienda",
        notice: "Tu pedido está en camino",
        rows: [
          ["Remera blanca", "$ 18.000"],
          ["Gorra azul", "$ 12.000"],
        ],
      },
      {
        name: "Comidas",
        notice: "Tu comida llega en 10 min",
        rows: [
          ["Empanadas", "Docena"],
          ["Milanesa", "Con puré"],
        ],
      },
      {
        name: "Clases",
        notice: "Tu clase empieza en 1 hora",
        rows: [
          ["Yoga", "Martes, 18 h"],
          ["Inglés", "Jueves, 19 h"],
        ],
      },
      {
        name: "Comunidad",
        notice: "Faltan 2 para el partido",
        rows: [
          ["Fútbol 5", "Sábado, 16 h"],
          ["Asado", "Domingo, 13 h"],
        ],
      },
      {
        name: "Otra cosa",
        notice: "Tenés una novedad",
        rows: [
          ["Tu idea", "Acá"],
          ["Lo que falte", "También"],
        ],
      },
    ],
    features: [
      { id: "notices", name: "Avisos" },
      { id: "calendar", name: "Agenda" },
      { id: "map", name: "Mapa" },
      { id: "photos", name: "Fotos" },
      { id: "payments", name: "Pagos" },
      { id: "chat", name: "Chat" },
    ],
    colors: [
      { name: "Azul", hex: "#0B66D8" },
      { name: "Rojo", hex: "#D62839" },
      { name: "Verde", hex: "#0F7B4F" },
      { name: "Violeta", hex: "#6D28D9" },
      { name: "Naranja", hex: "#C2410C" },
      { name: "Negro", hex: "#0B0B0F" },
    ],
    preview: { days: ["L", "M", "M", "J", "V"], pay: "Pagar" },
    message: {
      intro: "Hola! Armé mi app en la web de Agendify Labs.",
      idea: "La idea",
      name: "Nombre",
      type: "Es de",
      features: "Tiene que tener",
      color: "Color",
      first: "Primera versión",
      later: "Para más adelante",
    },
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
    credit: "Hecho por Tobías Bonomo en Buenos Aires",
  },

  whatsappMessage: "Hola! Tengo una idea para una app",
} as const;
