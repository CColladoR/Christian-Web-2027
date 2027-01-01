/**
 * CONTENIDO EDITABLE DE LA WEB DE CHRISTIAN
 * =========================================
 * Edita únicamente este archivo para actualizar textos, enlaces, artículos,
 * vídeos, aparatos de tu mesa o tus fotos reales.
 *
 * Cómo añadir fotos reales:
 * 1. Copia tus fotos dentro de la carpeta /assets (por ejemplo: assets/retrato.jpg).
 * 2. Pon la ruta en el campo "image" correspondiente.
 * 3. Si un campo "image" está vacío (""), la web muestra un marco técnico limpio
 *    con el texto de "imagePlaceholder" hasta que subas la foto real.
 */

window.SITE_CONTENT = {
  meta: {
    siteTitle: "Christian Collado — Periodista tecnológico",
    description:
      "Christian Collado, periodista tecnológico. Director de Andro4all en La Razón.",
    brandShort: "CHRISTIAN",
    colophonName: "CHRISTIAN COLLADO",
    editionLabel: "",
    location: "",
    year: "2027"
  },

  hero: {
    headlineLines: ["Pruebo tecnología", "y te digo si", "merece la pena."],
    accentLineIndex: 2,
    /**
     * Los fragmentos marcados con highlight: true se resaltan al activar
     * el botón "Lectura en 20 s".
     */
    leadSegments: [
      { text: "Soy ", highlight: false },
      { text: "Christian Collado, periodista tecnológico", highlight: true },
      { text: ". Dirijo ", highlight: false },
      { text: "Andro4all en La Razón", highlight: true },
      {
        text: ". Analizo móviles, coches y tecnología lifestyle desde el uso diario, sin adornos ni notas de prensa.",
        highlight: false
      }
    ],
    primaryCtaLabel: "Contacto y colaboraciones",
    secondaryCtaLabel: "Ver trabajo destacado",
    /**
     * Dispositivos o temas que estás probando actualmente (se muestran
     * en una línea editorial discreta al pie de la portada).
     */
    testingNow: ["Sony ZV-E10", "Sigma 30 mm f/1.4", "Sonos Ace Ultra"],
    portrait: {
      image: "assets/retrato-christian.jpg",
      alt: "Retrato de Christian Collado, periodista tecnológico",
      caption: "Christian Collado · Periodista tecnológico",
      placeholderLabel: "LÁMINA 01 · RETRATO REAL",
      placeholderHint: "Coloca tu foto en assets/retrato-christian.jpg y enlázala en data/content.js"
    }
  },

  work: {
    sectionTitle: "TRABAJO DESTACADO",
    intro:
      "Selección de análisis, entrevistas, vídeos de motor y publicaciones de lifestyle. Filtra por tema o por formato para ir directo a lo que buscas.",
    topics: ["Todos", "Móviles", "Piezas especiales", "Coches", "Lifestyle"],
    formats: ["Todos", "Artículo", "Vídeo", "Instagram"],
    initialVisibleCount: 7,
    items: [
      // SELECCIÓN DE APERTURA (mezcla de artículos, vídeos y lifestyle)
      {
        id: "mov-oppo-a7-pro-5g",
        featured: true,
        title:
          "OPPO A7 Pro 5G, análisis: el gama media que se atreve a poner su mejor cámara mirando hacia ti",
        summary:
          "Si estás buscando un móvil económico con un diseño reconocible, puede que te interese.",
        topic: "Móviles",
        format: "Artículo",
        outlet: "Andro4all",
        date: "30 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/oppo-a7-pro-5g-analisis-gama-media-se-atreve-poner-su-mejor-camara-mirando-ti_202612306b34d559e379b114e4e8970e.html",
        image: "assets/work/mov-oppo-a7-pro-5g.jpg",
        imageAlt: "Parte trasera del OPPO A7 Pro 5G en color Shine Titanium"
      },
      {
        id: "mov-honor-magic9-pro-max",
        featured: false,
        title:
          "HONOR Magic9 Pro Max, análisis: 8.000 mAh, Face ID en Android y alma de cine ARRI en uno de los mejores móviles del año",
        summary:
          "HONOR está de vuelta un año más por todo lo alto, con un claro candidato a mejor smartphone de 2026.",
        topic: "Móviles",
        format: "Artículo",
        outlet: "Andro4all",
        date: "23 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/honor-magic9-pro-max-analisis-8000-mah-face-id-android-alma-cine-arri-uno-mejores-moviles-ano_202612236b2a6ce0187d0d4959bd7db5.html",
        image: "assets/work/mov-honor-magic9-pro-max.webp",
        imageAlt: "Parte trasera del HONOR Magic9 Pro Max en color verde musgo"
      },
      {
        id: "mov-motorola-signature-27",
        featured: false,
        title:
          "motorola signature 27, análisis: una batería salvaje en un chasis imposible y más personalidad que toda la gama alta junta",
        summary:
          "Prueba a fondo del buque insignia de Motorola con batería de 7.000 mAh en 7,99 mm, pantalla Tandem OLED, sonido Bang & Olufsen y soporte para GrapheneOS.",
        topic: "Móviles",
        format: "Artículo",
        outlet: "Andro4all",
        date: "14 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/motorola-signature-27-analisis-bateria-salvaje-chasis-imposible-personalidad-toda-gama-alta-junta_202612146b1fe836a2718e0ca321ad58.html",
        image: "assets/work/mov-motorola-signature-27.jpg",
        imageAlt: "Análisis del motorola signature 27"
      },
      {
        id: "coc-geely-e2",
        featured: false,
        title: "Geely E2 y Flyme Auto",
        summary: "El mejor software en un coche chino · YouTube Short.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/OyyrJcf6kNg",
        image: "assets/work/coc-geely-e2.jpg",
        imageAlt: "Vídeo de Geely E2 y Flyme Auto"
      },
      {
        id: "coc-toyota-chr-plus",
        featured: false,
        title: "Toyota C-HR+",
        summary: "Prueba en formato corto en YouTube Shorts.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/fhz_zicj7CY",
        image: "assets/work/coc-toyota-chr-plus.jpg",
        imageAlt: "Vídeo de Toyota C-HR+"
      },
      {
        id: "esp-oppo-integra-ventas-realme",
        featured: false,
        title:
          "OPPO integra las ventas de realme en España: un solo mando comercial y el salto a los 500 euros para llenar el vacío de OnePlus",
        summary:
          "Seis meses después de confirmar el repliegue de OnePlus en Europa, la reorganización de OPlus aterriza en los despachos españoles con Guillermo Jinbiao Bao al frente de las ventas de ambas marcas.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "29 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/realme/oppo-integra-ventas-realme-espana-solo-mando-comercial-salto-500-euros-llenar-vacio-oneplus_202612296b337379a7447d0a78cd8ee3.html",
        image: "assets/work/esp-oppo-integra-ventas-realme.webp",
        imageAlt: "Logo de realme en un móvil de la marca"
      },
      {
        id: "esp-google-ia-resumenes",
        featured: false,
        title:
          "Google borra un post que admitía que «mucha menos gente» entra a las páginas web por culpa de los resúmenes con IA",
        summary:
          "Un artículo publicado y retirado en Google Cloud reconocía el impacto directo de los resúmenes con inteligencia artificial sobre las visitas a las webs.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "22 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/google/google-borra-post-admitia-mucha-menos-gente-entra-paginas-web-culpa-resumenes-ia_202612226b2a3def187d0d4959bd5327.html",
        image: "assets/work/esp-google-ia-resumenes.jpg",
        imageAlt: "Google y los resúmenes con IA"
      },
      {
        id: "esp-entrevista-lg-gram",
        featured: false,
        title:
          "Entrevistamos al ingeniero detrás de los LG gram: «Quitarle 100 gramos al chasis sirve de poco si una batería más justa te obliga a cargar con un adaptador pesado»",
        summary:
          "Entrevista técnica con Jegal Kwan sobre ingeniería de ultraligeros y el equilibrio real entre peso, autonomía y cargador en la mochila.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "16 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/lg/entrevistamos-ingeniero-detras-lg-gram-quitarle-100-gramos-chasis-sirve-poco-bateria-justa-te-obliga-cargar-adaptador-corriente-pesado_202612166b2251fc13cce313d612886c.html",
        image: "assets/work/esp-entrevista-lg-gram.jpg",
        imageAlt: "Entrevista al ingeniero de LG gram"
      },
      {
        id: "coc-alpine-a290-gts",
        featured: false,
        title: "Alpine A290 GTS",
        summary: "Prueba en formato corto en YouTube Shorts.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/Dyu1VZz_qFs",
        image: "assets/work/coc-alpine-a290-gts.jpg",
        imageAlt: "Vídeo de Alpine A290 GTS"
      },
      {
        id: "mov-xiaomi-18-pro-max",
        featured: false,
        title:
          "He probado el Xiaomi 18 Pro Max y su pantalla trasera me ha hecho mirar distinto al resto de la gama alta",
        summary:
          "Experiencia diaria con el buque insignia de Xiaomi y lo que aporta de verdad su pantalla trasera interactiva frente a la gama alta tradicional.",
        topic: "Móviles",
        format: "Artículo",
        outlet: "Andro4all",
        date: "28 NOV 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/he-probado-xiaomi-18-pro-max-su-pantalla-trasera-me-ha-hecho-mirar-distinto-resto-gama-alta_202611286b099007ff6fec29219ca092.html",
        image: "assets/work/mov-xiaomi-18-pro-max.webp",
        imageAlt: "Análisis del Xiaomi 18 Pro Max"
      },
      {
        id: "life-dreo-air-purifier-530s",
        featured: false,
        title:
          "He probado el DREO Air Purifier 530S: en cuanto apagas sus luces «gaming», descubres uno de los mejores purificadores por menos de 150 euros",
        summary:
          "Probamos un purificador de aire de menos de 150 euros pensado para estancias de hasta 90 metros cuadrados.",
        topic: "Lifestyle",
        format: "Artículo",
        outlet: "Andro4all",
        date: "25 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/he-probado-dreo-air-purifier-530s-cuanto-apagas-sus-luces-gaming-descubres-uno-mejores-purificadores-menos-150-euros_202612256b2b8d5bca3ee244ee0a464f.html",
        image: "assets/work/life-dreo-air-purifier-530s.webp",
        imageAlt: "Purificador DREO Air Purifier 530S"
      },
      {
        id: "life-ikea-varmblixt",
        featured: false,
        title: "IKEA VARMBLIXT Hack",
        summary: "Publicación en Instagram sobre iluminación y personalización en casa.",
        topic: "Lifestyle",
        format: "Instagram",
        outlet: "Instagram",
        date: "INSTAGRAM",
        url: "https://www.instagram.com/p/DgkyoFXsF4Q/",
        image: "",
        imageAlt: "IKEA VARMBLIXT Hack en Instagram"
      },

      // RESTO DEL ARCHIVO
      {
        id: "mov-oppo-watch-5",
        featured: false,
        title:
          "He probado el OPPO Watch 5, la prueba de que ya no hace falta gastar 300 euros para llevar un buen reloj inteligente",
        summary:
          "Análisis tras semanas de uso del smartwatch ligero de OPPO con panel AMOLED de 1,85 pulgadas, resistencia IP69 y hasta 10 días de autonomía.",
        topic: "Móviles",
        format: "Artículo",
        outlet: "Andro4all",
        date: "03 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/analisis/he-probado-oppo-watch-5-prueba-ya-no-hace-falta-gastar-300-euros-llevar-buen-reloj-inteligente_202612036b113d8b1a01822aa0b4c3b3.html",
        image: "assets/work/mov-oppo-watch-5.jpg",
        imageAlt: "Análisis del OPPO Watch 5"
      },
      {
        id: "esp-fitbit-air",
        featured: false,
        title:
          "Llevo meses sin quitarme la Google Fitbit Air y ya es mi producto favorito de Google (y el mejor regalo por menos de 100 euros)",
        summary:
          "Opinión tras meses de uso continuado de la pulsera sin pantalla de Google centrada en salud y seguimiento diario sin distracciones.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "07 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/google/llevo-meses-quitarme-google-fitbit-air-ya-es-mi-producto-favorito-google-mejor-regalo-tecnologico-menos-100-euros-esta-navidad_202612076b1285327de908406e513f7e.html",
        image: "assets/work/esp-fitbit-air.webp",
        imageAlt: "Google Fitbit Air"
      },
      {
        id: "esp-alerta-ia-cifrado",
        featured: false,
        title:
          "No han sido los ordenadores cuánticos, ha sido la IA: la alerta secreta de EE. UU. y ocho gigantes tecnológicos para blindar todo Internet",
        summary:
          "Claves de la advertencia de la NSA junto a ocho grandes tecnológicas para acelerar la transición hacia la criptografía postcuántica.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "03 DIC 2026",
        url: "https://www.larazon.es/tecnologia-consumo/inteligencia-artificial/no-han-sido-ordenadores-cuanticos-ha-sido-ia-alerta-secreta-ee-uu-ocho-gigantes-tecnologicos-blindar-todo-internet_202612036b1143c93ff32874f90aa44b.html",
        image: "assets/work/esp-alerta-ia-cifrado.jpg",
        imageAlt: "Alerta de ciberseguridad e IA"
      },
      {
        id: "esp-revolut-pagos-futuro",
        featured: false,
        title:
          "De desafiar a la banca a retar a Apple y Google: así planea Revolut dominar los pagos del futuro",
        summary:
          "Charlamos con Álex Codina, General Manager de Acquiring en Revolut, sobre cómo la plataforma se está convirtiendo en una alternativa europea a los servicios de pago habituales.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "08 JUN 2026",
        url: "https://www.larazon.es/tecnologia-consumo/aplicaciones/desafiar-banca-retar-apple-google-asi-planea-revolut-dominar-pagos-futuro_202606086a266692ddbf36750d46cda1.html",
        image: "assets/work/esp-revolut-pagos-futuro.jpg",
        imageAlt: "Álex Codina, General Manager de Acquiring en Revolut"
      },
      {
        id: "esp-opinion-ia-iphone-18",
        featured: false,
        title:
          "Si la IA nos quita el trabajo, ¿quién demonios va a comprar el iPhone 18?",
        summary:
          "Nos obsesionamos con que los robots nos van a robar el empleo, pero nadie parece preguntarse qué pasará con las empresas cuando sus clientes no tengan nómina para pagar la suscripción a Netflix.",
        topic: "Piezas especiales",
        format: "Artículo",
        outlet: "Andro4all",
        date: "25 ENE 2026",
        url: "https://www.larazon.es/tecnologia-consumo/si-la-ia-nos-quita-el-trabajo-quien-demonios-va-a-comprar-el-iphone-18_202601256971f53ec48f6b4ee3698f7b.html",
        image: "assets/work/opi-ia-trabajo-iphone-18.jpg",
        imageAlt: "Un robot humanoide usando un iPhone"
      },
      {
        id: "coc-mg-s9-phev",
        featured: false,
        title: "MG S9 PHEV",
        summary: "Prueba en formato corto en YouTube Shorts.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/8OjV-88pBWU",
        image: "assets/work/coc-mg-s9-phev.jpg",
        imageAlt: "Vídeo de MG S9 PHEV"
      },
      {
        id: "coc-changan-deepal-s07",
        featured: false,
        title: "Changan Deepal S07",
        summary: "Prueba en formato corto en YouTube Shorts.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/8na8sVszLKc",
        image: "assets/work/coc-changan-deepal-s07.jpg",
        imageAlt: "Vídeo de Changan Deepal S07"
      },
      {
        id: "coc-geely-e5",
        featured: false,
        title: "Geely E5",
        summary: "Prueba en formato corto en YouTube Shorts.",
        topic: "Coches",
        format: "Vídeo",
        outlet: "YouTube",
        date: "YOUTUBE SHORT",
        url: "https://www.youtube.com/shorts/6DwUcof7TaE",
        image: "assets/work/coc-geely-e5.jpg",
        imageAlt: "Vídeo de Geely E5"
      },
      {
        id: "life-free-wallpapers",
        featured: false,
        title: "Free Wallpapers",
        summary: "Selección de fondos de pantalla compartidos en Instagram.",
        topic: "Lifestyle",
        format: "Instagram",
        outlet: "Instagram",
        date: "INSTAGRAM",
        url: "https://www.instagram.com/p/DhN5tyyAGPK/?img_index=1",
        image: "",
        imageAlt: "Free Wallpapers en Instagram"
      },
      {
        id: "life-regalos-100",
        featured: false,
        title: "Ideas tech para regalar por menos de 100 €",
        summary: "Guía visual de recomendaciones tecnológicas prácticas por debajo de 100 euros.",
        topic: "Lifestyle",
        format: "Instagram",
        outlet: "Instagram",
        date: "INSTAGRAM",
        url: "https://www.instagram.com/p/DhAyRMygMnX/?img_index=1",
        image: "",
        imageAlt: "Ideas tech para regalar por menos de 100 €"
      },
      {
        id: "life-fav-home-tech-dic26",
        featured: false,
        title: "Fav Home Tech Products — Diciembre 2026",
        summary: "Recopilación mensual de productos de tecnología para casa en Instagram.",
        topic: "Lifestyle",
        format: "Instagram",
        outlet: "Instagram",
        date: "DIC 2026",
        url: "https://www.instagram.com/p/DgdAZn-Ata3/?img_index=1",
        image: "",
        imageAlt: "Fav Home Tech Products Diciembre 2026"
      }
    ]
  },

  opinion: {
    sectionTitle: "LA OPINIÓN DE CHRISTIAN",
    intro:
      "Columnas y artículos de opinión donde voy más allá del producto concreto para pensar en hacia dónde se mueve la industria tecnológica.",
    newsletterCallout: {
      kicker: "MÁS REFLEXIONES EN APPSTRACT · MENSUAL",
      headline: "¿Te interesan estas reflexiones?",
      body:
        "En mi newsletter mensual Appstract comparto ideas personales con más calma, proyectos propios y descubrimientos de hardware y software que no siempre caben en un artículo.",
      note: "Un envío al mes en Substack. Gratuita y sin ruido."
    },
    items: [
      {
        id: "opi-ia-trabajo-iphone-18",
        featured: true,
        label: "Columna destacada",
        title:
          "Si la IA nos quita el trabajo, ¿quién demonios va a comprar el iPhone 18?",
        summary:
          "Nos obsesionamos con que los robots nos van a robar el empleo, pero nadie parece preguntarse qué pasará con las empresas cuando sus clientes no tengan nómina para pagar la suscripción a Netflix.",
        quote:
          "«Las empresas se están disparando en el pie. Están automatizando a sus propios clientes.»",
        outlet: "Andro4all",
        date: "25 ENE 2026",
        url: "https://www.larazon.es/tecnologia-consumo/si-la-ia-nos-quita-el-trabajo-quien-demonios-va-a-comprar-el-iphone-18_202601256971f53ec48f6b4ee3698f7b.html",
        image: "assets/work/opi-ia-trabajo-iphone-18.jpg",
        imageAlt: "Un robot humanoide usando un iPhone"
      }
    ]
  },

  coverage: {
    sectionTitle: "LO QUE CUBRO",
    sideNote:
      "Cubro tecnología de consumo desde el uso real, no desde la nota de prensa. Si un producto no cambia nada en el día a día, lo digo.",
    areas: [
      {
        number: "01",
        name: "Móviles",
        highlight: true,
        description:
          "Análisis a fondo tras semanas de uso real, comparativas de cámara, autonomía, relojes inteligentes y evolución del mercado móvil.",
        focus: "Pruebas largas · Cámaras · Wearables"
      },
      {
        number: "02",
        name: "Piezas especiales",
        highlight: true,
        description:
          "Entrevistas técnicas con ingenieros, reportajes de industria, inteligencia artificial y análisis de cómo cambia la tecnología que usamos.",
        focus: "Entrevistas · Industria · Inteligencia artificial"
      },
      {
        number: "03",
        name: "Coches",
        highlight: true,
        description:
          "Movilidad eléctrica e híbrida, asistentes de conducción, software a bordo y pruebas en vídeo y carretera con mirada de usuario.",
        focus: "Eléctricos e híbridos · Software a bordo · Vídeo"
      },
      {
        number: "04",
        name: "Lifestyle",
        highlight: true,
        description:
          "Tecnología para casa y escritorio, pequeños trucos, recomendaciones prácticas, iluminación y recursos visuales en vídeo e Instagram.",
        focus: "Hogar y escritorio · Recomendaciones · Instagram"
      }
    ]
  },

  desk: {
    sectionTitle: "EN MI MESA",
    intro:
      "Los aparatos que uso de verdad cada día para trabajar, escribir y grabar. Sin compromisos: si algo está aquí, es porque me funciona. Selecciona cualquiera para ver la foto, mi opinión y el enlace a Amazon.",
    items: [
      {
        id: "mesa-01",
        role: "Móvil principal",
        device: "OPPO Find X10 Pro Max",
        verdict:
          "Para mí, el mejor smartphone del año 2026. Un sistema de cámaras impresionante, diseño cuidado y ColorOS 17.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B02t1dqti",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-movil.jpg",
        imagePosition: "50% 42%",
        imageAlt: "OPPO Find X10 Pro Max"
      },
      {
        id: "mesa-02",
        role: "Portátil",
        device: "Samsung Galaxy Book6 Pro",
        verdict:
          "Un portátil de gran formato con una pantalla AMOLED espectacular y una calidad de construcción inmejorable.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B0g5QCLdh",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-portatil.jpg",
        imagePosition: "50% 50%",
        imageAlt: "Samsung Galaxy Book6 Pro sobre el escritorio"
      },
      {
        id: "mesa-03",
        role: "Cámara",
        device: "Insta360 Luna Ultra",
        verdict:
          "Mi cámara favorita para grabar contenido en vídeo. Compacta, ligera y con una pantalla extraíble que me ha salvado más de una vez.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B06UsCpxJ",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-camara.jpg",
        imagePosition: "50% 45%",
        imageAlt: "Insta360 Luna Ultra en mano"
      },
      {
        id: "mesa-04",
        role: "Auriculares",
        device: "Nothing Ear (3)",
        verdict:
          "Mis auriculares true wireless favoritos. Gran calidad de sonido e increíblemente cómodos, además de un diseño original.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B07rZYks1",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-auriculares.jpg",
        imagePosition: "50% 50%",
        imageAlt: "Nothing Ear (3) en su estuche"
      },
      {
        id: "mesa-05",
        role: "Reloj",
        device: "Citizen Eco-Drive Titanium",
        verdict: "Mi reloj favorito de la colección.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B07bCLlxf",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-reloj.jpg",
        imagePosition: "50% 50%",
        imageAlt: "Citizen Eco-Drive Titanium"
      },
      {
        id: "mesa-06",
        role: "Cámara vídeo y foto",
        device: "Sony ZV-E10",
        verdict:
          "La cámara con la que grabaré vídeo y haré foto a lo largo de 2027.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B0d2fyW2M",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-sony-zve10.png",
        imageFit: "contain",
        imagePosition: "50% 50%",
        imageAlt: "Sony ZV-E10"
      },
      {
        id: "mesa-07",
        role: "Objetivo",
        device: "Sigma 30 mm f/1.4 DC DN Contemporary",
        verdict:
          "El objetivo que utilizo junto a mi cámara Sony. Increíblemente nítido y luminoso.",
        since: "Uso diario",
        buyUrl: "https://link.amazon/B0jlRU139",
        buyLabel: "Ver en Amazon",
        image: "assets/desk/mesa-sigma-30mm.png",
        imageFit: "contain",
        imagePosition: "50% 50%",
        imageAlt: "Sigma 30 mm f/1.4 DC DN Contemporary"
      }
    ]
  },

  wallpapers: {
    sectionTitle: "WALLPAPERS",
    intro:
      "Selección de fotografías propias listas para usar como fondo en el móvil. Pruébalos en la pantalla de bloqueo y descarga el archivo original sin compresión.",
    categories: ["Todos", "Paisaje", "Monocromo", "Naturaleza", "Urbano"],
    items: [
      {
        id: "wall-01",
        number: "01",
        title: "Horizonte azul",
        category: "Paisaje",
        resolution: "1500 × 2000 px",
        size: "61 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-01.jpg",
        full: "assets/wallpapers/full/wall-01.jpg",
        filename: "christian-collado-01-horizonte-azul.jpg"
      },
      {
        id: "wall-02",
        number: "02",
        title: "Costa dorada",
        category: "Paisaje",
        resolution: "1404 × 2000 px",
        size: "350 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-02.jpg",
        full: "assets/wallpapers/full/wall-02.jpg",
        filename: "christian-collado-02-costa-dorada.jpg"
      },
      {
        id: "wall-03",
        number: "03",
        title: "Cumbre nevada",
        category: "Paisaje",
        resolution: "1500 × 2000 px",
        size: "434 KB",
        clockTone: "dark",
        thumb: "assets/wallpapers/thumbs/wall-03.jpg",
        full: "assets/wallpapers/full/wall-03.jpg",
        filename: "christian-collado-03-cumbre-nevada.jpg"
      },
      {
        id: "wall-04",
        number: "04",
        title: "Oleaje oscuro",
        category: "Paisaje",
        resolution: "1503 × 2000 px",
        size: "637 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-04.jpg",
        full: "assets/wallpapers/full/wall-04.jpg",
        filename: "christian-collado-04-oleaje-oscuro.jpg"
      },
      {
        id: "wall-05",
        number: "05",
        title: "Minibús en Hong Kong",
        category: "Urbano",
        resolution: "1503 × 2000 px",
        size: "602 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-05.jpg",
        full: "assets/wallpapers/full/wall-05.jpg",
        filename: "christian-collado-05-minibus-hong-kong.jpg"
      },
      {
        id: "wall-06",
        number: "06",
        title: "Última luz en montaña",
        category: "Paisaje",
        resolution: "1500 × 2000 px",
        size: "518 KB",
        clockTone: "dark",
        thumb: "assets/wallpapers/thumbs/wall-06.jpg",
        full: "assets/wallpapers/full/wall-06.jpg",
        filename: "christian-collado-06-ultima-luz-montana.jpg"
      },
      {
        id: "wall-07",
        number: "07",
        title: "Espuma y arena",
        category: "Monocromo",
        resolution: "1500 × 2000 px",
        size: "1,4 MB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-07.jpg",
        full: "assets/wallpapers/full/wall-07.jpg",
        filename: "christian-collado-07-espuma-arena.jpg"
      },
      {
        id: "wall-08",
        number: "08",
        title: "Hojas tropicales",
        category: "Naturaleza",
        resolution: "1500 × 2000 px",
        size: "430 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-08.jpg",
        full: "assets/wallpapers/full/wall-08.jpg",
        filename: "christian-collado-08-hojas-tropicales.jpg"
      },
      {
        id: "wall-09",
        number: "09",
        title: "Ave del paraíso",
        category: "Naturaleza",
        resolution: "1500 × 2000 px",
        size: "568 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-09.jpg",
        full: "assets/wallpapers/full/wall-09.jpg",
        filename: "christian-collado-09-ave-del-paraiso.jpg"
      },
      {
        id: "wall-10",
        number: "10",
        title: "Ferrari en rojo",
        category: "Urbano",
        resolution: "1500 × 2000 px",
        size: "542 KB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-10.jpg",
        full: "assets/wallpapers/full/wall-10.jpg",
        filename: "christian-collado-10-ferrari-rojo.jpg"
      },
      {
        id: "wall-11",
        number: "11",
        title: "Islote en blanco y negro",
        category: "Monocromo",
        resolution: "1500 × 2000 px",
        size: "1,0 MB",
        clockTone: "dark",
        thumb: "assets/wallpapers/thumbs/wall-11.jpg",
        full: "assets/wallpapers/full/wall-11.jpg",
        filename: "christian-collado-11-islote-bn.jpg"
      },
      {
        id: "wall-12",
        number: "12",
        title: "Arena negra",
        category: "Monocromo",
        resolution: "1500 × 2000 px",
        size: "1,2 MB",
        clockTone: "light",
        thumb: "assets/wallpapers/thumbs/wall-12.jpg",
        full: "assets/wallpapers/full/wall-12.jpg",
        filename: "christian-collado-12-arena-negra.jpg"
      }
    ]
  },

  instagram: {
    sectionTitle: "EN INSTAGRAM",
    handle: "@ccollado_r",
    profileUrl: "https://www.instagram.com/ccollado_r/",
    intro:
      "Selección de publicaciones y Reels de mi perfil personal. Selecciona cualquier pieza para verla o reproducirla directamente aquí sin salir de la web.",
    /**
     * Para añadir un nuevo Reel o publicación:
     * Solo pega la URL real de Instagram (https://www.instagram.com/reel/... o /p/...).
     * Opcionalmente puedes añadir "poster" (imagen en assets/) o "video" (.mp4 local).
     */
    items: [
      {
        id: "ig-sonos-ace-ultra",
        number: "01",
        type: "Reel",
        title: "Sonos Ace Ultra — Unboxing",
        caption:
          "Primer vistazo y unboxing de los nuevos Sonos Ace Ultra, los auriculares buque insignia de Sonos.",
        date: "31 DIC 2026",
        url: "https://www.instagram.com/reel/DhnGL0tKXRu/",
        poster: "assets/ig/ig-sonos-ace-ultra.jpg",
        video: ""
      },
      {
        id: "ig-01",
        number: "02",
        type: "Publicación",
        title: "IKEA VARMBLIXT Hack",
        caption: "Iluminación y personalización sencilla para integrar tecnología en casa.",
        date: "LIFESTYLE",
        url: "https://www.instagram.com/p/DgkyoFXsF4Q/",
        poster: "assets/ig/ig-ikea-varmblixt.jpg",
        video: ""
      },
      {
        id: "ig-02",
        number: "03",
        type: "Carrusel",
        title: "Free Wallpapers",
        caption: "Selección de fondos de pantalla compartidos con la comunidad en Instagram.",
        date: "WALLPAPERS",
        url: "https://www.instagram.com/p/DhN5tyyAGPK/?img_index=1",
        poster: "assets/ig/ig-free-wallpapers.jpg",
        video: ""
      },
      {
        id: "ig-03",
        number: "04",
        type: "Carrusel",
        title: "Ideas tech para regalar por menos de 100 €",
        caption: "Recomendaciones prácticas de tecnología de consumo por debajo de 100 euros.",
        date: "GUÍA",
        url: "https://www.instagram.com/p/DhAyRMygMnX/?img_index=1",
        poster: "assets/ig/ig-ideas-100.jpg",
        video: ""
      },
      {
        id: "ig-04",
        number: "05",
        type: "Carrusel",
        title: "Fav Home Tech Products — Diciembre 2026",
        caption: "Recopilación mensual de productos de tecnología para el hogar y el escritorio.",
        date: "DIC 2026",
        url: "https://www.instagram.com/p/DgdAZn-Ata3/?img_index=1",
        poster: "assets/ig/ig-fav-home-tech.jpg",
        video: ""
      }
    ]
  },

  newsletter: {
    sectionTitle: "APPSTRACT",
    subtitle: "Una newsletter mensual de Christian Collado.",
    lead:
      "Cada mes comparto reflexiones, ideas, proyectos en marcha y descubrimientos de hardware y software que me han parecido realmente interesantes.",
    cadence: "SUBSTACK · EDICIÓN MENSUAL · GRATUITA",
    boxHeadline: "Recíbela cada mes en tu correo.",
    boxNote: "Un envío al mes. Sin relleno y te das de baja cuando quieras.",
    dockPitch:
      "Reflexiones, proyectos y descubrimientos de hardware y software. Un correo al mes.",
    logo: "assets/appstract/appstract-logo.jpg",
    headerImage: "assets/appstract/appstract-header.jpg",
    archiveUrl: "appstract/",
    subscribeBaseUrl: "https://appstract.substack.com/subscribe",
    publicationUrl: "https://appstract.substack.com/",
    publicationLabel: "Ver Appstract en Substack",
    /**
     * Archivo de ediciones de Appstract (se muestran en /appstract/).
     * Añade las entregas nuevas al principio del listado.
     */
    issues: [
      {
        number: "#01",
        date: "01 ENE 2027",
        title: "Appstract #01 — 1 de enero de 2027",
        subtitle:
          "Por qué por fin envío este correo, mi cambio de cámara y cuatro enlaces que dejé abiertos.",
        url: "https://appstract.substack.com/p/appstract-01-1-de-enero-de-2027"
      },
      {
        number: "#00",
        date: "13 ABR 2023",
        title: "Bienvenid@!",
        subtitle:
          "Esto es Appstract. Una newsletter mensual donde compartir reflexiones, ideas y recomendaciones que no compartiré en ningún otro lugar.",
        url: "https://appstract.substack.com/p/coming-soon"
      }
    ],
    pillars: [
      {
        num: "01",
        title: "Reflexiones",
        text: "Ideas sin prisa sobre el sector, el uso real de la tecnología y hacia dónde se mueve la industria."
      },
      {
        num: "02",
        title: "Proyectos e ideas",
        text: "En qué estoy trabajando, experimentos propios y procesos detrás de lo que publico."
      },
      {
        num: "03",
        title: "Hardware",
        text: "Dispositivos, accesorios y detalles que llaman la atención más allá de la ficha técnica."
      },
      {
        num: "04",
        title: "Software",
        text: "Apps, utilidades y hallazgos prácticos que merece la pena probar en móvil y ordenador."
      }
    ]
  },

  collaborations: {
    sectionTitle: "COLABORACIONES",
    lead:
      "Abierto a colaboraciones a título personal en mis canales y también a campañas junto a Difoosion (Andro4all y Urban Tecno).",
    editorialNote:
      "Ambas vías se gestionan con total claridad: acciones personales en mis redes propias, o proyectos de medio canalizados directamente con el equipo de Difoosion.",
    outlets: [
      {
        name: "Instagram",
        role: "@ccollado_r · A título personal",
        url: "https://www.instagram.com/ccollado_r/",
        detail: "Reels, carruseles y lifestyle tecnológico en mi perfil personal."
      },
      {
        name: "TikTok",
        role: "@ccollador · A título personal",
        url: "https://www.tiktok.com/@ccollador",
        detail: "Vídeo corto sobre móviles, coches y lanzamientos en mi perfil personal."
      },
      {
        name: "YouTube",
        role: "@CColladoR · A título personal",
        url: "https://www.youtube.com/@CColladoR",
        detail: "Shorts de motor y contenido propio en mi canal personal."
      },
      {
        name: "Difoosion",
        role: "Andro4all · Urban Tecno",
        url: "",
        detail:
          "Si buscas una campaña editorial o comercial en Andro4all o Urban Tecno, escríbeme y lo coordinamos con el equipo."
      }
    ],
    formats: [
      {
        code: "A",
        title: "Acciones a título personal",
        description:
          "Piezas de vídeo corto y publicaciones grabadas por mí para mis perfiles de Instagram, TikTok y YouTube."
      },
      {
        code: "B",
        title: "Campañas con Difoosion",
        description:
          "Colaboraciones comerciales, branded content o vídeo en Andro4all y Urban Tecno, gestionadas junto a la empresa."
      },
      {
        code: "C",
        title: "Eventos y ponencias",
        description:
          "Charlas, mesas redondas, presentaciones de producto y moderación en encuentros de tecnología y motor."
      }
    ],
    mediaKitNote:
      "Cuéntame qué tenéis en mente y vemos qué vía encaja mejor."
  },

  deals: {
    intro:
      "Esta página es una selección personal y curada de productos tecnológicos que he probado y que recomiendo de verdad. No es un agregador de chollos ni una lista infinita: solo aparece lo que merece la pena.",
    pledge:
      "Me comprometo a no rellenar jamás esta página con productos que yo mismo no me compraría.",
    updatedAt: "01 ENE 2027",
    disclosure:
      "Transparencia: los enlaces de esta página son enlaces de afiliado de Amazon. Si compras a través de ellos me ayudas a mantener la web sin ningún coste extra para ti. La selección es 100 % independiente.",
    /**
     * Campos opcionales por producto:
     * - note: tu línea de opinión personal
     * - price / oldPrice / badge: si quieres destacar una bajada puntual
     * - image: foto real en assets/ofertas/... (con imageFit: "contain" si es PNG transparente)
     */
    items: [
      {
        id: "deal-nothing-ear-3a",
        name: "Nothing Ear 3a",
        category: "Audio",
        note: "Auriculares inalámbricos · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-nothing-ear-3a.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0edGZqC8"
      },
      {
        id: "deal-oppo-watch-x3",
        name: "OPPO Watch X3",
        category: "Wearables",
        note: "Reloj inteligente · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-oppo-watch-x3.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0i1cvPSv"
      },
      {
        id: "deal-lg-oled-c6-65",
        name: "LG OLED C6 65\"",
        category: "Televisores",
        note: "Televisor OLED de 65 pulgadas · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-lg-oled-c6-65.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0f72k1jh"
      },
      {
        id: "deal-apple-macbook-neo",
        name: "Apple MacBook Neo",
        category: "Portátiles",
        note: "Portátil · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-apple-macbook-neo.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0hU9Etan"
      },
      {
        id: "deal-anker-100w",
        name: "Cargador Anker de 100 W",
        category: "Accesorios",
        note: "Cargador compacto de 100 W · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-anker-100w.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0aJk1Zb7"
      },
      {
        id: "deal-philips-hue-play",
        name: "Philips Hue Play",
        category: "Hogar",
        note: "Iluminación inteligente para escritorio y salón · Selección personal probada y recomendada.",
        price: "",
        oldPrice: "",
        badge: "",
        image: "assets/ofertas/deal-philips-hue-play.jpg",
        imageFit: "contain",
        url: "https://link.amazon/B0ijBBu2J"
      }
    ]
  },

  press: {
    intro:
      "Todo lo necesario para presentaciones, ponencias, podcasts o propuestas comerciales: biografías listas para copiar, fotografías oficiales y contacto directo.",
    facts: [
      { label: "Cargo actual", value: "Director de Andro4all en La Razón" },
      { label: "Empresa editorial", value: "Difoosion (Andro4all · Urban Tecno)" },
      { label: "Newsletter", value: "Appstract (edición mensual en Substack)" },
      { label: "Cobertura", value: "Móviles, coches, IA y tecnología lifestyle" }
    ],
    bios: [
      {
        kicker: "CORTA · 2 LÍNEAS",
        title: "Para programas, podcasts y presentaciones rápidas",
        text:
          "Christian Collado es periodista tecnológico y director de Andro4all en La Razón. Analiza móviles, coches y tecnología de consumo desde el uso diario y escribe la newsletter mensual Appstract."
      },
      {
        kicker: "EXTENSA · EDITORIAL",
        title: "Para notas de prensa, mesas redondas y eventos",
        text:
          "Christian Collado es periodista especializado en tecnología de consumo y movilidad. Dirige Andro4all —la sección de Tecnología y Consumo de La Razón, parte del grupo Difoosion— y firma análisis en profundidad, entrevistas técnicas y columnas de opinión sobre telefonía, inteligencia artificial, motor y hogar conectado. Además, crea contenido en vídeo sobre producto y coches en sus canales propios y publica Appstract, una newsletter mensual sobre ideas, proyectos y hallazgos de hardware y software."
      }
    ],
    assets: [
      {
        title: "Retrato oficial (vertical)",
        specs: "JPG · ALTA RESOLUCIÓN · 4:5",
        src: "assets/retrato-christian.jpg",
        filename: "christian-collado-retrato.jpg",
        alt: "Retrato oficial de Christian Collado",
        ratio: "portrait"
      },
      {
        title: "Tarjeta editorial 16:9",
        specs: "JPG · 1200 × 630 PX",
        src: "assets/og-card.jpg",
        filename: "christian-collado-tarjeta-editorial.jpg",
        alt: "Tarjeta editorial de Christian Collado",
        ratio: "landscape"
      },
      {
        title: "Logotipo oficial de Appstract",
        specs: "JPG · 512 × 512 PX · 1:1",
        src: "assets/appstract/appstract-logo.jpg",
        filename: "appstract-logo.jpg",
        alt: "Logotipo de la newsletter Appstract",
        ratio: "square"
      }
    ]
  },

  contact: {
    sectionTitle: "CONTACTO",
    headline: "Si tienes una propuesta, escríbeme directo.",
    description:
      "Para colaboraciones a título personal, campañas con Difoosion (Andro4all y Urban Tecno), envíos de prensa o préstamos de producto. Leo y respondo personalmente.",
    email: "christiancolladoruiz@gmail.com",
    emailIsPlaceholder: false,
    responseNote: "Tiempo habitual de respuesta: menos de 2 horas.",
    links: [
      {
        label: "Instagram",
        handle: "@ccollado_r",
        url: "https://www.instagram.com/ccollado_r/"
      },
      {
        label: "TikTok",
        handle: "@ccollador",
        url: "https://www.tiktok.com/@ccollador"
      },
      {
        label: "YouTube",
        handle: "@CColladoR",
        url: "https://www.youtube.com/@CColladoR"
      },
      {
        label: "Appstract",
        handle: "Newsletter mensual · Substack",
        url: "https://appstract.substack.com/"
      },
      {
        label: "Andro4all",
        handle: "larazon.es/tecnologia-consumo",
        url: "https://larazon.es/tecnologia-consumo/"
      }
    ]
  }
};
