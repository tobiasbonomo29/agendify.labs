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
    lead: "Elegí, mirá cómo queda y llevátela en el celular. Tarda menos de un minuto.",
    nameLabel: "¿Cómo se llama?",
    namePlaceholder: "Mi app",
    typeLabel: "¿De qué es?",
    featuresLabel: "¿Qué tiene que hacer?",
    colorLabel: "¿De qué color?",
    cta: "Llevármela en el celular",
    types: [
      {
        id: "turnos",
        name: "Turnos",
        notice: "Mañana a las 10 tenés turno",
        rows: [
          ["Corte", "45 min"],
          ["Color", "2 h"],
        ],
      },
      {
        id: "tienda",
        name: "Tienda",
        notice: "Tu pedido está en camino",
        rows: [
          ["Remera blanca", "$ 18.000"],
          ["Gorra azul", "$ 12.000"],
        ],
      },
      {
        id: "comidas",
        name: "Comidas",
        notice: "Tu comida llega en 10 min",
        rows: [
          ["Empanadas", "Docena"],
          ["Milanesa", "Con puré"],
        ],
      },
      {
        id: "clases",
        name: "Clases",
        notice: "Tu clase empieza en 1 hora",
        rows: [
          ["Yoga", "Martes, 18 h"],
          ["Inglés", "Jueves, 19 h"],
        ],
      },
      {
        id: "comunidad",
        name: "Comunidad",
        notice: "Faltan 2 para el partido",
        rows: [
          ["Fútbol 5", "Sábado, 16 h"],
          ["Asado", "Domingo, 13 h"],
        ],
      },
      {
        id: "otra",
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
      { id: "azul", name: "Azul", hex: "#0B66D8" },
      { id: "rojo", name: "Rojo", hex: "#D62839" },
      { id: "verde", name: "Verde", hex: "#0F7B4F" },
      { id: "violeta", name: "Violeta", hex: "#6D28D9" },
      { id: "naranja", name: "Naranja", hex: "#C2410C" },
      { id: "negro", name: "Negro", hex: "#0B0B0F" },
    ],
    preview: { days: ["L", "M", "M", "J", "V"], pay: "Pagar" },
    message: {
      intro: "Hola! Armé mi app en la web de Agendify Labs.",
      name: "Nombre",
      type: "Es de",
      features: "Tiene que tener",
      me: "Soy",
      demo: "Mi demo",
    },
  },

  /** Formulario para recibir la demo. Las opciones se guardan tal cual en la planilla. */
  lead: {
    title: "Llevate tu app en el celular",
    lead: "Te damos un link para abrirla, tocarla y mostrársela a quien quieras. Es una demo gratis, sin compromiso.",
    name: "Tu nombre",
    phone: "Tu WhatsApp",
    phonePlaceholder: "11 1234 5678",
    phoneError: "Escribilo con código de área, por ejemplo 11 1234 5678.",
    stage: "¿En qué etapa estás?",
    stages: ["Solo tengo la idea", "Ya tengo un negocio", "Ya tengo el diseño"],
    timing: "¿Cuándo querés arrancar?",
    timings: ["Cuanto antes", "En unos meses", "Estoy averiguando"],
    submit: "Quiero mi app",
    sending: "Preparando tu app…",
    error: "No pudimos enviar tus datos. Probá de nuevo en un rato o escribinos por WhatsApp.",
    consent: "Usamos tus datos solo para contactarte por tu app.",
    privacyLink: "Cómo los cuidamos",
    doneTitle: "Tu app está lista",
    doneLead:
      "Es una demo: podés recorrerla, pero no guarda nada. Mostrásela a tu socio, a tu familia o a tus clientes.",
    qr: "Escanealo con la cámara para abrirla en tu celular",
    open: "Abrir mi app",
    share: "Compartirla",
    copied: "Link copiado",
    whatsapp: "Hablar de mi app",
    saved: "Ya tenemos tus datos. Te escribimos por WhatsApp para charlar tu idea.",
    notSaved: "No nos llegaron tus datos. Tocá “Hablar de mi app” y seguimos por WhatsApp.",
    install:
      "Para tenerla como una app: en iPhone, Compartir y Agregar a inicio. En Android, menú y Agregar a la pantalla principal.",
  },

  /** Textos dentro de la demo que se abre en el celular. */
  demoApp: {
    description: "Una demo para tocar y recorrer, hecha con Agendify Labs.",
    back: "Volver",
    again: "Volver a empezar",
    madeBy: "Demo de Agendify Labs",
    makeYours: "Armá la tuya",
    notices: ["Te damos la bienvenida", "Acá van a llegar tus novedades"],
    calendar: {
      day: "Elegí el día",
      days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
      hour: "Elegí la hora",
      hours: ["10 h", "11 h", "15 h", "16 h", "18 h", "20 h"],
      cta: "Reservar",
      done: "Reservado:",
    },
    map: { detail: "A 8 cuadras de donde estás" },
    photos: "Acá van las fotos de tu app",
    payments: {
      method: "¿Cómo querés pagar?",
      methods: ["Tarjeta", "QR", "Efectivo"],
      cta: "Pagar",
      done: "Pago de prueba listo. No se cobró nada.",
    },
    chat: {
      hello: "Hola, ¿en qué te ayudamos?",
      placeholder: "Escribí un mensaje",
      send: "Enviar",
      reply: "Esto es una demo: en tu app, acá respondés vos.",
    },
  },

  privacy: {
    title: "Tus datos",
    sections: [
      {
        title: "Qué guardamos",
        text: "Tu nombre, tu WhatsApp, en qué etapa estás, cuándo querés arrancar y la app que armaste.",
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
