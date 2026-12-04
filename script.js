'use strict';

/* 1. CONFIGURACIÓN CENTRAL DEL NEGOCIO (EDITA SOLO ESTOS DATOS AL CLONAR) */
const STORE = {
  name: 'Artesanías Pirotécnicas RAMSES',
  whatsapp: '525546134206',
  address: 'Locales 260 y 285',
  hours: 'Lun–Dom 9:00–20:00',
  rating: '4.9',
  reviews: '128',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Mercado+de+Artesanias+Pirotecnicas+San+Pablito+Tultepec+Estado+de+Mexico&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Mercado+de+Artesanias+Pirotecnicas+San+Pablito+Tultepec+Estado+de+Mexico',
  currency: 'MXN'
};

/* 2. CATÁLOGO DE PRODUCTOS (REEMPLAZA ./img/*.svg POR .webp REALES 800x600) */
const PRODUCTS = [
  {
    "id": "prod-01",
    "name": "Luces de Estrellas El Universo",
    "category": "Juguetería Infantil",
    "badge": "Infantil · Luz",
    "shots": "Luz brillante",
    "description": "Luces de bengala clásicas en caja ilustrada, ideales para disfrutar en familia.",
    "pricePiece": 130,
    "pricePack": 1170,
    "packLabel": "Paquete c/10",
    "image": "./img/prod-01.webp",
    "alt": "Luces de Estrellas El Universo",
    "inStock": true
  },
  {
    "id": "prod-02",
    "name": "Rosa de Colores",
    "category": "Juguetería Infantil",
    "badge": "Efecto Tierra",
    "shots": "Giro multicolor",
    "description": "Efecto giratorio de piso con chispas multicolor de larga duración.",
    "pricePiece": 90,
    "pricePack": 810,
    "packLabel": "Paquete c/10",
    "image": "./img/prod-02.webp",
    "alt": "Rosa de Colores pirotecnia de piso",
    "inStock": true
  },
  {
    "id": "prod-03",
    "name": "Volcanes Metálicos",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Fuente chispas",
    "description": "Bolsa surtida de volcanes metálicos con fuente de chispas brillantes.",
    "pricePiece": 90,
    "pricePack": 810,
    "packLabel": "Bolsa surtida",
    "image": "./img/prod-03.webp",
    "alt": "Volcanes Metálicos surtidos",
    "inStock": true
  },
  {
    "id": "prod-04",
    "name": "Conos de Colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Fuente 30s",
    "description": "Conos tradicionales de piso con fuente luminosa multicolor.",
    "pricePiece": 90,
    "pricePack": 810,
    "packLabel": "Bolsa surtida",
    "image": "./img/prod-04.webp",
    "alt": "Conos de Colores pirotécnicos",
    "inStock": true
  },
  {
    "id": "prod-05",
    "name": "Varitas Loco Loco",
    "category": "Juguetería Infantil",
    "badge": "Infantil · Luz",
    "shots": "Chispas color",
    "description": "Paquete de varitas luminosas multicolor de encendido sencillo.",
    "pricePiece": 80,
    "pricePack": 720,
    "packLabel": "Paquete c/20",
    "image": "./img/prod-05.webp",
    "alt": "Varitas de colores Loco Loco",
    "inStock": true
  },
  {
    "id": "prod-06",
    "name": "Paquete de Silbadores",
    "category": "Trueno",
    "badge": "Silbido",
    "shots": "Alcance alto",
    "description": "Cohetes silbadores tradicionales de ascenso rápido en presentación paquete.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Paquete",
    "image": "./img/prod-06.webp",
    "alt": "Paquete de cohetes silbadores",
    "inStock": true
  },
  {
    "id": "prod-07",
    "name": "Batería de Candelas Multicolor",
    "category": "Baterías / Cakes",
    "badge": "Multicolor",
    "shots": "Múltiples tiros",
    "description": "Paquete de candelas en batería con disparos secuenciales luminosos.",
    "pricePiece": 110,
    "pricePack": 990,
    "packLabel": "Paquete",
    "image": "./img/prod-07.webp",
    "alt": "Batería de candelas multicolor",
    "inStock": true
  },
  {
    "id": "prod-08",
    "name": "Trabukos Jumbo",
    "category": "Baterías / Cakes",
    "badge": "Alto Impacto",
    "shots": "Silbido + Cracker",
    "description": "Caja de trabukos jumbo con doble efecto de silbato y remate cracker.",
    "pricePiece": 80,
    "pricePack": 720,
    "packLabel": "Caja",
    "image": "./img/prod-08.webp",
    "alt": "Trabukos Jumbo efecto silbato y cracker",
    "inStock": true
  },
  {
    "id": "prod-09",
    "name": "Billete Pirotécnico 500",
    "category": "Juguetería Infantil",
    "badge": "Novedad",
    "shots": "Efecto sorpresa",
    "description": "Novedoso paquete con diseño de billete y efecto luminoso de sorpresa.",
    "pricePiece": 40,
    "pricePack": 360,
    "packLabel": "Paquete c/10",
    "image": "./img/prod-09.webp",
    "alt": "Billete Pirotécnico 500",
    "inStock": true
  },
  {
    "id": "prod-10",
    "name": "Trabuco Marvin",
    "category": "Baterías / Cakes",
    "badge": "Aéreo",
    "shots": "Tiros de color",
    "description": "Caja de trabucos de colores con disparos aéreos variados.",
    "pricePiece": 35,
    "pricePack": 315,
    "packLabel": "Caja",
    "image": "./img/prod-10.webp",
    "alt": "Trabuco Marvin pirotecnia",
    "inStock": true
  },
  {
    "id": "prod-11",
    "name": "Olla de Luz Bote Metálico",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Fuente intensa",
    "description": "Bote surtido con piezas metálicas de luz brillante para piso.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Bote surtido",
    "image": "./img/prod-11.webp",
    "alt": "Olla de Luz en bote metálico",
    "inStock": true
  },
  {
    "id": "prod-12",
    "name": "Abanico Multicolor Secuencial",
    "category": "Baterías / Cakes",
    "badge": "Secuencial",
    "shots": "Efecto abanico",
    "description": "Batería en abanico de Pirotecnia México con disparos en secuencia.",
    "pricePiece": 130,
    "pricePack": 1170,
    "packLabel": "Caja",
    "image": "./img/prod-12.webp",
    "alt": "Abanico Multicolor Secuencial",
    "inStock": true
  },
  {
    "id": "prod-13",
    "name": "Cuete Blanco Tradicional",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Detonación",
    "description": "Paquete clásico de cuetes blancos de trueno tradicional.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Paquete",
    "image": "./img/prod-13.webp",
    "alt": "Cuete Blanco Tradicional",
    "inStock": true
  },
  {
    "id": "prod-14",
    "name": "Huevitos y Trompos Surtidos",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Chispas color",
    "description": "Bolsa doble con surtido infantil de figuras de colores con chispas.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Bolsa surtida",
    "image": "./img/prod-14.webp",
    "alt": "Huevitos y Trompos Surtidos",
    "inStock": true
  },
  {
    "id": "prod-15",
    "name": "Vara de Luz Dorada",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Estela dorada",
    "description": "Atado de varas con proyección de luz dorada para exterior.",
    "pricePiece": 70,
    "pricePack": 630,
    "packLabel": "Atado",
    "image": "./img/prod-15.webp",
    "alt": "Vara de Luz Dorada",
    "inStock": true
  },
  {
    "id": "prod-16",
    "name": "Vara Pajarera Rosa",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Luz brillante",
    "description": "Atado de varas luminosas en presentación rosa de larga duración.",
    "pricePiece": 70,
    "pricePack": 630,
    "packLabel": "Atado",
    "image": "./img/prod-16.webp",
    "alt": "Vara Pajarera Rosa",
    "inStock": true
  },
  {
    "id": "prod-17",
    "name": "Bazuka Infantil c/6",
    "category": "Baterías / Cakes",
    "badge": "Paquete c/6",
    "shots": "Esferas color",
    "description": "Paquete con 6 piezas tipo bazuka con esferas de efecto luminoso.",
    "pricePiece": 120,
    "pricePack": 1080,
    "packLabel": "Paquete c/6",
    "image": "./img/prod-17.webp",
    "alt": "Bazuka Infantil con 6 piezas",
    "inStock": true
  },
  {
    "id": "prod-18",
    "name": "Volcán de Diamantina con Cracker",
    "category": "Solo Luz",
    "badge": "Luz + Cracker",
    "shots": "Diamantina",
    "description": "Bolsa de volcanes azul metálico con lluvia de diamantina y cracker.",
    "pricePiece": 100,
    "pricePack": 900,
    "packLabel": "Bolsa",
    "image": "./img/prod-18.webp",
    "alt": "Volcán de Diamantina con Cracker",
    "inStock": true
  },
  {
    "id": "prod-19",
    "name": "Bombas y Trompos de Color",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Chispas piso",
    "description": "Bolsa de piezas esféricas coloridas con chispas de piso.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Bolsa",
    "image": "./img/prod-19.webp",
    "alt": "Bombas y Trompos de Color",
    "inStock": true
  },
  {
    "id": "prod-20",
    "name": "Candelas Romanas Multicolor",
    "category": "Baterías / Cakes",
    "badge": "Perlas Luz",
    "shots": "Disparos color",
    "description": "Paquete de candelas de perlas luminosas en colores surtidos.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Paquete",
    "image": "./img/prod-20.webp",
    "alt": "Candelas Romanas Multicolor",
    "inStock": true
  },
  {
    "id": "prod-21",
    "name": "Trabucos de Luz y Cracker",
    "category": "Baterías / Cakes",
    "badge": "Luz + Cracker",
    "shots": "Tiros aéreos",
    "description": "Caja exhibidora con trabucos de destello brillante y efecto cracker.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Caja",
    "image": "./img/prod-21.webp",
    "alt": "Trabucos de Luz y Cracker",
    "inStock": true
  },
  {
    "id": "prod-22",
    "name": "Cebollitas 3 Baños",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Triple efecto",
    "description": "Bolsa grande de cebollitas tronadoras triples para diversión familiar.",
    "pricePiece": 85,
    "pricePack": 765,
    "packLabel": "Bolsa grande",
    "image": "./img/prod-22.webp",
    "alt": "Cebollitas 3 Baños",
    "inStock": true
  },
  {
    "id": "prod-23",
    "name": "Ollitas Metálicas Charola c/9",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "9 fuentes",
    "description": "Charola con 9 ollitas metálicas de colores con fuente de chispas.",
    "pricePiece": 20,
    "pricePack": 180,
    "packLabel": "Charola c/9",
    "image": "./img/prod-23.webp",
    "alt": "Ollitas Metálicas Charola con 9 piezas",
    "inStock": true
  },
  {
    "id": "prod-24",
    "name": "Conos de Luz Tradicionales",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Fuente alta",
    "description": "Paquete de conos grandes con chorro de chispas plateadas y color.",
    "pricePiece": 120,
    "pricePack": 1080,
    "packLabel": "Paquete",
    "image": "./img/prod-24.webp",
    "alt": "Conos de Luz Tradicionales",
    "inStock": true
  },
  {
    "id": "prod-25",
    "name": "Night Light Flash (24x6)",
    "category": "Solo Luz",
    "badge": "Flash",
    "shots": "Destello vivo",
    "description": "Caja exhibidora Hecho en México con 24 cajitas de flash nocturno.",
    "pricePiece": 150,
    "pricePack": 1350,
    "packLabel": "Caja 24x6",
    "image": "./img/prod-25.webp",
    "alt": "Night Light Flash",
    "inStock": true
  },
  {
    "id": "prod-26",
    "name": "Bolas de Humo Neón",
    "category": "Solo Luz",
    "badge": "Humo Color",
    "shots": "Humo denso",
    "description": "Tubos con esferas de humo espeso en colores neón surtidos.",
    "pricePiece": 20,
    "pricePack": 180,
    "packLabel": "Tubo",
    "image": "./img/prod-26.webp",
    "alt": "Bolas de Humo Neón",
    "inStock": true
  },
  {
    "id": "prod-27",
    "name": "Cebollitas Tronadoras Clásicas",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Impacto leve",
    "description": "Bolsa surtida de cebollitas y juguetería tronadora tradicional.",
    "pricePiece": 85,
    "pricePack": 765,
    "packLabel": "Bolsa grande",
    "image": "./img/prod-27.webp",
    "alt": "Cebollitas Tronadoras Clásicas",
    "inStock": true
  },
  {
    "id": "prod-28",
    "name": "Cohetones Misil c/25",
    "category": "Trueno",
    "badge": "Paquete c/25",
    "shots": "Ascenso + Trueno",
    "description": "Paquete económico con 25 piezas de cohete aéreo con estela.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Paquete c/25",
    "image": "./img/prod-28.webp",
    "alt": "Cohetones Misil con 25 piezas",
    "inStock": true
  },
  {
    "id": "prod-29",
    "name": "Tortuguitas Giratorias c/4",
    "category": "Juguetería Infantil",
    "badge": "Infantil c/4",
    "shots": "Giro piso",
    "description": "Empaque con 4 tortuguitas giratorias de luz colorida para piso.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Paquete c/4",
    "image": "./img/prod-29.webp",
    "alt": "Tortuguitas Giratorias",
    "inStock": true
  },
  {
    "id": "prod-30",
    "name": "Catarinas Giratorias c/4",
    "category": "Juguetería Infantil",
    "badge": "Infantil c/4",
    "shots": "Giro piso",
    "description": "Empaque con 4 catarinas con efecto giratorio de chispas en el piso.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Paquete c/4",
    "image": "./img/prod-30.webp",
    "alt": "Catarinas Giratorias",
    "inStock": true
  },
  {
    "id": "prod-31",
    "name": "Patitos Luminosos",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Luz divertida",
    "description": "Bolsa con figuras de patitos de juguetería pirotécnica infantil.",
    "pricePiece": 60,
    "pricePack": 540,
    "packLabel": "Bolsa",
    "image": "./img/prod-31.webp",
    "alt": "Patitos Luminosos",
    "inStock": true
  },
  {
    "id": "prod-32",
    "name": "Abejorro El Donking",
    "category": "Juguetería Infantil",
    "badge": "Giro Aéreo",
    "shots": "Ascenso rápido",
    "description": "Caja con piezas de efecto abejorro giratorio ascendente.",
    "pricePiece": 90,
    "pricePack": 810,
    "packLabel": "Caja",
    "image": "./img/prod-32.webp",
    "alt": "Abejorro El Donking",
    "inStock": true
  },
  {
    "id": "prod-33",
    "name": "Super Bazuka Chihuahua",
    "category": "Baterías / Cakes",
    "badge": "Bazuka",
    "shots": "Esferas aéreas",
    "description": "Tubo lanzador Super Bazuka con esferas de proyección aérea multicolor.",
    "pricePiece": 150,
    "pricePack": 1350,
    "packLabel": "Pieza / Set",
    "image": "./img/prod-33.webp",
    "alt": "Super Bazuka Chihuahua",
    "inStock": true
  },
  {
    "id": "prod-34",
    "name": "Bazooka Grande de Esferas",
    "category": "Baterías / Cakes",
    "badge": "Bazooka",
    "shots": "Lanzamiento alto",
    "description": "Bazooka tubular grande con esferas luminosas y remate aéreo.",
    "pricePiece": 150,
    "pricePack": 1350,
    "packLabel": "Pieza / Set",
    "image": "./img/prod-34.webp",
    "alt": "Bazooka Grande de Esferas",
    "inStock": true
  },
  {
    "id": "prod-35",
    "name": "Bolsitas Botana Luz y Cracker",
    "category": "Juguetería Infantil",
    "badge": "Novedad",
    "shots": "Luz + Cracker",
    "description": "Divertido empaque estilo botana con efecto combinado de luz y cracker.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Paquete",
    "image": "./img/prod-35.webp",
    "alt": "Bolsitas Botana Luz y Cracker",
    "inStock": true
  },
  {
    "id": "prod-36",
    "name": "Botecitos Play de Colores",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Fuente color",
    "description": "Charola de botecitos coloridos con fuente luminosa suave para piso.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Charola",
    "image": "./img/prod-36.webp",
    "alt": "Botecitos Play de Colores",
    "inStock": true
  },
  {
    "id": "prod-37",
    "name": "Lluvia de Estrellas de Colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Lluvia color",
    "description": "Paquete doble de varitas con brillante lluvia de estrellas multicolor.",
    "pricePiece": 150,
    "pricePack": 1350,
    "packLabel": "Paquete doble",
    "image": "./img/prod-37.webp",
    "alt": "Lluvia de Estrellas de Colores",
    "inStock": true
  },
  {
    "id": "prod-38",
    "name": "Palomitas Explosivas",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Cracker piso",
    "description": "Bolsas temáticas Hecho en México con efecto cracker tipo palomitas.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Paquete",
    "image": "./img/prod-38.webp",
    "alt": "Palomitas Explosivas",
    "inStock": true
  },
  {
    "id": "prod-39",
    "name": "Conos Chispas de Colores",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Fuente suave",
    "description": "Paquete de conitos coloridos de luz brillante para piso.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Paquete",
    "image": "./img/prod-39.webp",
    "alt": "Conos Chispas de Colores",
    "inStock": true
  },
  {
    "id": "prod-40",
    "name": "Paquete Surtido Tradicional",
    "category": "Trueno",
    "badge": "Surtido",
    "shots": "Trueno clásico",
    "description": "Paquete envuelto tradicional con surtido pirotécnico clásico.",
    "pricePiece": 130,
    "pricePack": 1170,
    "packLabel": "Paquete",
    "image": "./img/prod-40.webp",
    "alt": "Paquete Surtido Tradicional",
    "inStock": true
  },
  {
    "id": "prod-41",
    "name": "Tamalitos El Chino",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Detonación",
    "description": "Caja exhibidora Pirotecnia El Chino con tamalitos tradicionales de trueno.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Caja",
    "image": "./img/prod-41.webp",
    "alt": "Tamalitos El Chino",
    "inStock": true
  },
  {
    "id": "prod-42",
    "name": "Hormiguero 72 Piezas",
    "category": "Juguetería Infantil",
    "badge": "72 Piezas",
    "shots": "Chispas múltiples",
    "description": "Bolsa con 72 esferas rojas de efecto hormiguero con múltiples chispas.",
    "pricePiece": 100,
    "pricePack": 900,
    "packLabel": "Bolsa c/72",
    "image": "./img/prod-42.webp",
    "alt": "Hormiguero 72 Piezas",
    "inStock": true
  },
  {
    "id": "prod-43",
    "name": "Tanque Móvil de Chispas",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Avance + Luz",
    "description": "Caja con figura tipo tanque que avanza en el piso lanzando chispas.",
    "pricePiece": 75,
    "pricePack": 675,
    "packLabel": "Caja",
    "image": "./img/prod-43.webp",
    "alt": "Tanque Móvil de Chispas",
    "inStock": true
  },
  {
    "id": "prod-44",
    "name": "Orugas Multicolor",
    "category": "Juguetería Infantil",
    "badge": "Infantil",
    "shots": "Chispas color",
    "description": "Caja exhibidora con figuras tipo oruga de luz y color para piso.",
    "pricePiece": 35,
    "pricePack": 315,
    "packLabel": "Caja",
    "image": "./img/prod-44.webp",
    "alt": "Orugas Multicolor",
    "inStock": true
  },
  {
    "id": "prod-45",
    "name": "Mini Bazuka TNT",
    "category": "Baterías / Cakes",
    "badge": "Mortero",
    "shots": "Disparo aéreo",
    "description": "Mortero individual TNT de disparo vertical con apertura luminosa.",
    "pricePiece": 50,
    "pricePack": 450,
    "packLabel": "Caja",
    "image": "./img/prod-45.webp",
    "alt": "Mini Bazuka TNT",
    "inStock": true
  },
  {
    "id": "prod-46",
    "name": "Candelas Correcaminos y Barril",
    "category": "Solo Luz",
    "badge": "Variedad",
    "shots": "Tiros luz",
    "description": "Surtido de candelas luminosas Correcaminos, Espiri y Barril del Chavo.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Paquete",
    "image": "./img/prod-46.webp",
    "alt": "Candelas Correcaminos y Barril",
    "inStock": true
  },
  {
    "id": "prod-47",
    "name": "Vara King Cobra URBA",
    "category": "Trueno",
    "badge": "URBA · Silbido",
    "shots": "Silbido agudo",
    "description": "Caja de varas cohete King Cobra URBA de ascenso rápido y gran silbido.",
    "pricePiece": 250,
    "pricePack": 2250,
    "packLabel": "Caja",
    "image": "./img/prod-47.webp",
    "alt": "Vara King Cobra URBA",
    "inStock": true
  },
  {
    "id": "prod-48",
    "name": "Flash Rojo Pyroenanos",
    "category": "Solo Luz",
    "badge": "Flash Intenso",
    "shots": "Estrobo luz",
    "description": "Cajas de destellos flash intensos de alta visibilidad nocturna.",
    "pricePiece": 150,
    "pricePack": 1350,
    "packLabel": "Paquete cajas",
    "image": "./img/prod-48.webp",
    "alt": "Flash Rojo Pyroenanos",
    "inStock": true
  },
  {
    "id": "prod-49",
    "name": "Cracker Spinners Discos",
    "category": "Juguetería Infantil",
    "badge": "Giro + Luz",
    "shots": "Discos color",
    "description": "Cajas de discos giratorios con chispa de color y ligero cracker.",
    "pricePiece": 20,
    "pricePack": 180,
    "packLabel": "Paquete cajas",
    "image": "./img/prod-49.webp",
    "alt": "Cracker Spinners Discos",
    "inStock": true
  },
  {
    "id": "prod-50",
    "name": "Esferas del Dragón Estrobo",
    "category": "Solo Luz",
    "badge": "Estrobo",
    "shots": "Lluvia colores",
    "description": "Paquete con esferas coleccionables de luz estrobo y lluvia de colores.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Blíster",
    "image": "./img/prod-50.webp",
    "alt": "Esferas del Dragón Estrobo",
    "inStock": true
  },
  {
    "id": "prod-51",
    "name": "Pokebolas Luz Estrobo",
    "category": "Solo Luz",
    "badge": "Estrobo",
    "shots": "Lluvia colores",
    "description": "Blíster con esferas temáticas de luz estrobo brillante y lluvia de color.",
    "pricePiece": 45,
    "pricePack": 405,
    "packLabel": "Blíster",
    "image": "./img/prod-51.webp",
    "alt": "Pokebolas Luz Estrobo",
    "inStock": true
  },
  {
    "id": "prod-52",
    "name": "Vara Spotnik Estela Plateada",
    "category": "Solo Luz",
    "badge": "URBA · Estela",
    "shots": "Estela plateada",
    "description": "Caja de varas Spotnik marca URBA con estela plateada ascendente.",
    "pricePiece": 90,
    "pricePack": 810,
    "packLabel": "Caja",
    "image": "./img/prod-52.webp",
    "alt": "Vara Spotnik Estela Plateada URBA",
    "inStock": true
  }
];

/* 3. PAQUETES ARMADOS (COMBOS DE 1 CLIC) */
const COMBOS = [
  {
    id: 'combo-familiar',
    name: 'Pack Familiar Infantil',
    subtitle: 'Ideal para disfrutar en familia con juguetería de luz y piso',
    badge: 'Solo Luz e Infantil',
    price: 390,
    featured: false,
    itemsList: [
      '1 paq. Luces de Estrellas El Universo',
      '1 paq. Rosa de Colores',
      '1 paq. Varitas Loco Loco',
      '1 charola Ollitas Metálicas c/9'
    ]
  },
  {
    id: 'combo-san-pablito',
    name: 'Pack Fiesta San Pablito',
    subtitle: 'Combinación equilibrada entre luz, color y efectos aéreos',
    badge: 'Más Vendido',
    price: 720,
    featured: true,
    itemsList: [
      '1 Abanico Multicolor Secuencial',
      '1 Trabukos Jumbo',
      '1 Volcán de Diamantina con Cracker',
      '1 paq. Candelas Romanas Multicolor'
    ]
  },
  {
    id: 'combo-mayoreo-show',
    name: 'Pack Gran Final RAMSES',
    subtitle: 'Potencia aérea y surtido completo para celebraciones grandes',
    badge: 'Alto Impacto',
    price: 1250,
    featured: false,
    itemsList: [
      '1 Super Bazuka Chihuahua',
      '1 Vara King Cobra (URBA)',
      '1 Flash Rojo Pyroenanos',
      '1 Batería de Candelas Multicolor + Hormiguero 72 pzs'
    ]
  }
];

/* 4. ESTADO GLOBAL Y REFERENCIAS DOM */
const CART_KEY = 'chispa_cart_v1';
const DELIVERY_KEY = 'chispa_delivery_v1';
const $ = (id) => document.getElementById(id);

const getStore = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const setStore = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ }
};

const state = {
  category: 'Todos',
  query: '',
  modes: {},
  cart: Array.isArray(getStore(CART_KEY, [])) ? getStore(CART_KEY, []) : [],
  deliveryMethod: getStore(DELIVERY_KEY, 'Recoger en Local 260'),
  lastFocused: null
};

const dom = {
  announcer: $('sr-announcer'),
  headerSearch: $('header-search'),
  catalogSearch: $('catalog-search'),
  categoryPills: $('category-pills'),
  catalogSection: $('catalogo'),
  productGrid: $('product-grid'),
  catalogCount: $('catalog-count'),
  catalogEmpty: $('catalog-empty'),
  resetFiltersBtn: $('reset-filters-btn'),
  combosGrid: $('combos-grid'),
  openCartBtn: $('open-cart-btn'),
  closeCartBtn: $('close-cart-btn'),
  clearCartBtn: $('clear-cart-btn'),
  cartOverlay: $('cart-overlay'),
  cartDrawer: $('cart-drawer'),
  cartItemsList: $('cart-items-list'),
  cartEmpty: $('cart-empty'),
  cartFooter: $('cart-drawer-footer'),
  cartDrawerCount: $('cart-drawer-count'),
  cartTotalAmount: $('cart-total-amount'),
  cartWhatsappBtn: $('cart-whatsapp-btn'),
  cartBrowseLink: $('cart-browse-link'),
  headerCartCount: $('header-cart-count'),
  mobileCartBar: $('mobile-cart-bar'),
  mobileCartSummary: $('mobile-cart-summary'),
  eventForm: $('event-quote-form'),
  eventError: $('event-form-error'),
  eventResult: $('event-quote-result'),
  eventWaLink: $('event-wa-link'),
  mapContainer: $('map-container'),
  loadMapBtn: $('load-map-btn')
};

/* 5. UTILIDADES */
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => `$${Number(n).toLocaleString('es-MX')} ${STORE.currency}`;
const waUrl = (msg) => {
  const raw = String(STORE.whatsapp || '').trim();
  const phone = /^\{\{.*\}\}$/.test(raw) ? raw : raw.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};
const announce = (txt) => {
  if (!dom.announcer) return;
  dom.announcer.textContent = '';
  requestAnimationFrame(() => { dom.announcer.textContent = txt; });
};

/* 6. INYECCIÓN DE DATOS DESDE `STORE` */
function hydrateStore() {
  const map = {
    '[data-store-name]': STORE.name,
    '[data-store-hours]': STORE.hours,
    '[data-store-rating]': STORE.rating,
    '[data-store-reviews]': STORE.reviews,
    '[data-store-address-street], [data-store-address-short]': STORE.address
  };
  Object.entries(map).forEach(([sel, val]) => {
    document.querySelectorAll(sel).forEach((el) => { el.textContent = val; });
  });
  const mapsLink = $('maps-external-link');
  if (mapsLink) mapsLink.href = STORE.mapsLink;
  const year = $('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* 7. CATÁLOGO Y FILTROS SINCRONIZADOS */
function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || `${p.name} ${p.category} ${p.badge} ${p.shots} ${p.description || ''}`.toLowerCase().includes(q);
  });

  dom.catalogCount.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  dom.catalogEmpty.hidden = items.length > 0;
  if (!items.length) { dom.productGrid.innerHTML = ''; return; }

  dom.productGrid.innerHTML = items.map((p) => {
    const mode = state.modes[p.id] === 'pack' && p.pricePack ? 'pack' : 'piece';
    const price = mode === 'pack' ? p.pricePack : p.pricePiece;
    const unit = mode === 'pack' ? p.packLabel : 'Por pieza';
    const off = p.inStock ? '' : 'disabled';
    return `<article class="product-card" data-product-id="${esc(p.id)}">
      <div class="product-media">
        <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="800" height="600" loading="lazy" decoding="async" />
        <span class="tech-badge">${esc(p.badge)}</span>
        ${p.inStock ? '' : '<span class="stock-badge">Agotado</span>'}
      </div>
      <div class="product-body">
        <div>
          <div class="product-cat">${esc(p.category)} · ${esc(p.shots)}</div>
          <h3 class="product-title">${esc(p.name)}</h3>
          ${p.description ? `<p class="product-desc">${esc(p.description)}</p>` : ''}
        </div>
        <div class="presentation-toggle" role="group" aria-label="Presentación de ${esc(p.name)}">
          <button type="button" class="toggle-btn ${mode === 'piece' ? 'is-selected' : ''}" data-action="mode" data-mode="piece" data-id="${esc(p.id)}" aria-pressed="${mode === 'piece'}" ${off}>Pieza</button>
          <button type="button" class="toggle-btn ${mode === 'pack' ? 'is-selected' : ''}" data-action="mode" data-mode="pack" data-id="${esc(p.id)}" aria-pressed="${mode === 'pack'}" ${p.inStock && p.pricePack ? '' : 'disabled'}>Paquete</button>
        </div>
        <div class="product-footer">
          <div class="price-block">
            <span class="price-amount" data-price-display>${money(price)}</span>
            <span class="price-unit" data-unit-display>${esc(unit)}</span>
          </div>
          <button type="button" class="add-btn" data-action="add-product" data-id="${esc(p.id)}" aria-label="Agregar ${esc(p.name)} al carrito" ${off}>${p.inStock ? '+ Agregar' : 'Agotado'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function scrollToCatalogIfNeeded() {
  if (!dom.catalogSection || dom.catalogSection.getBoundingClientRect().top >= 0) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  dom.catalogSection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function setSearchQuery(value, fromHeader) {
  state.query = value;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderProducts();
  if (fromHeader && value.trim()) scrollToCatalogIfNeeded();
}

function setCategory(cat) {
  state.category = cat;
  dom.categoryPills.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderProducts();
  scrollToCatalogIfNeeded();
}

/* 8. RENDERIZADO DE COMBOS */
function renderCombos() {
  dom.combosGrid.innerHTML = COMBOS.map((c) => `
    <article class="combo-card ${c.featured ? 'combo-card--featured' : ''}">
      <div class="combo-top"><span class="combo-badge">${esc(c.badge)}</span></div>
      <div>
        <h3 class="combo-title">${esc(c.name)}</h3>
        <p class="combo-subtitle">${esc(c.subtitle)}</p>
      </div>
      <ul class="combo-items">${c.itemsList.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>
      <div class="combo-footer">
        <span class="combo-price">${money(c.price)}</span>
        <button type="button" class="btn btn-primary btn-full" data-action="add-combo" data-id="${esc(c.id)}">Agregar combo al carrito</button>
      </div>
    </article>`).join('');
}

/* 9. CARRITO, LOCALSTORAGE Y WHATSAPP */
function addToCart(entry) {
  const existing = state.cart.find((i) => i.key === entry.key);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...entry, qty: 1 });
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${entry.name} (${entry.presentationLabel})`);
}

function flashBtn(btn, defaultLabel) {
  btn.dataset.origText = btn.dataset.origText || defaultLabel;
  btn.textContent = '✓ Agregado';
  btn.classList.add('is-added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.textContent = btn.dataset.origText;
    btn.classList.remove('is-added');
  }, 1200);
}

function renderCart() {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const amountTotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const has = qtyTotal > 0;

  dom.headerCartCount.textContent = String(qtyTotal);
  dom.cartDrawerCount.textContent = `${qtyTotal} ${qtyTotal === 1 ? 'artículo' : 'artículos'}`;
  dom.cartTotalAmount.textContent = money(amountTotal);
  dom.cartEmpty.hidden = has;
  dom.cartFooter.hidden = !has;
  dom.clearCartBtn.hidden = !has;
  dom.mobileCartBar.hidden = !has;
  document.body.classList.toggle('has-mobile-cart-bar', has);

  if (has) {
    dom.mobileCartSummary.textContent = `Ver carrito (${qtyTotal}) — ${money(amountTotal)}`;
    const lines = [
      `Hola *${STORE.name}*, quiero realizar este pedido:`,
      '',
      ...state.cart.map((i) => `• ${i.qty}x ${i.name} (${i.presentationLabel}) — ${money(i.unitPrice * i.qty)}`),
      '',
      `*Total estimado:* ${money(amountTotal)}`,
      `*Entrega:* ${state.deliveryMethod}`,
      '',
      '¿Me confirman disponibilidad y horario?'
    ];
    dom.cartWhatsappBtn.href = waUrl(lines.join('\n'));
  } else {
    dom.cartWhatsappBtn.href = '#';
  }

  dom.cartItemsList.innerHTML = state.cart.map((i) => `
    <li class="cart-item" data-cart-key="${esc(i.key)}">
      <div class="cart-item-top">
        <div>
          <h3 class="cart-item-name">${esc(i.name)}</h3>
          <div class="cart-item-meta">${esc(i.presentationLabel)} · ${money(i.unitPrice)} c/u</div>
        </div>
        <button type="button" class="cart-remove-btn" data-action="remove-item" data-key="${esc(i.key)}" aria-label="Eliminar ${esc(i.name)}">Eliminar</button>
      </div>
      <div class="cart-item-bottom">
        <div class="qty-control">
          <button type="button" class="qty-btn" data-action="qty-dec" data-key="${esc(i.key)}" aria-label="Disminuir cantidad de ${esc(i.name)}">−</button>
          <span class="qty-value">${i.qty}</span>
          <button type="button" class="qty-btn" data-action="qty-inc" data-key="${esc(i.key)}" aria-label="Aumentar cantidad de ${esc(i.name)}">+</button>
        </div>
        <span class="cart-item-subtotal">${money(i.unitPrice * i.qty)}</span>
      </div>
    </li>`).join('');

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.checked = r.value === state.deliveryMethod;
  });
}

function toggleDrawer(open) {
  if (open) {
    state.lastFocused = document.activeElement;
    dom.cartOverlay.hidden = false;
    dom.cartDrawer.classList.add('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    dom.openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    dom.closeCartBtn.focus();
  } else {
    dom.cartDrawer.classList.remove('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    dom.openCartBtn.setAttribute('aria-expanded', 'false');
    dom.cartOverlay.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocused?.focus) state.lastFocused.focus();
  }
}

/* 10. COTIZADOR DE EVENTOS Y MAPA DARK-MODE DIFERIDO */
function handleEventQuote(e) {
  e.preventDefault();
  const type = $('event-type').value.trim();
  const date = $('event-date').value.trim();
  const city = $('event-city').value.trim();
  const name = $('event-name').value.trim();

  if (!date || !city || !name) {
    dom.eventError.textContent = 'Completa fecha aproximada, ciudad/municipio y tu nombre para generar la cotización.';
    dom.eventError.hidden = false;
    return;
  }

  dom.eventError.hidden = true;
  const url = waUrl([
    `Hola *${STORE.name}*, solicito cotización de evento / espectáculo:`,
    `• *Tipo de evento:* ${type}`,
    `• *Fecha aproximada:* ${date}`,
    `• *Ciudad / Municipio:* ${city}`,
    `• *Contacto:* ${name}`
  ].join('\n'));

  dom.eventWaLink.href = url;
  dom.eventResult.hidden = false;
  announce('Cotización de evento lista para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function mountMap() {
  if (!dom.mapContainer || dom.mapContainer.dataset.loaded === 'true') return;
  dom.mapContainer.dataset.loaded = 'true';
  const iframe = document.createElement('iframe');
  iframe.className = 'map-iframe';
  iframe.title = `Mapa de ubicación de ${STORE.name}`;
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';

  if (/^https?:\/\//i.test(String(STORE.mapsEmbedUrl || '').trim())) {
    iframe.src = STORE.mapsEmbedUrl;
  } else {
    iframe.srcdoc = `<!DOCTYPE html><html lang="es"><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#e8eaed;color:#18181b;font-family:system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box;"><div><p style="margin:0 0 6px;font-weight:700;font-size:15px;">${esc(STORE.name)}</p><p style="margin:0;font-size:13px;color:#3f3f46;">${esc(STORE.address)}</p><p style="margin:10px 0 0;font-size:12px;color:#52525b;">Pega tu enlace Embed en MAPS_EMBED_URL</p></div></body></html>`;
  }
  dom.mapContainer.innerHTML = '';
  dom.mapContainer.appendChild(iframe);
}

/* 11. EVENTOS E INICIALIZACIÓN */
function bindEvents() {
  dom.headerSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, true));
  dom.catalogSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, false));
  dom.categoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (pill?.dataset.category) setCategory(pill.dataset.category);
  });
  dom.resetFiltersBtn?.addEventListener('click', () => { setSearchQuery('', false); setCategory('Todos'); });

  dom.productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;

    if (action === 'mode') {
      const activeMode = mode === 'pack' && product.pricePack ? 'pack' : 'piece';
      state.modes[id] = activeMode;
      const card = btn.closest('.product-card');
      card.querySelectorAll('.toggle-btn').forEach((t) => {
        const sel = t.dataset.mode === activeMode;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-pressed', String(sel));
      });
      card.querySelector('[data-price-display]').textContent = money(activeMode === 'pack' ? product.pricePack : product.pricePiece);
      card.querySelector('[data-unit-display]').textContent = activeMode === 'pack' ? product.packLabel : 'Por pieza';
    } else if (action === 'add-product' && product.inStock) {
      const activeMode = state.modes[id] === 'pack' && product.pricePack ? 'pack' : 'piece';
      addToCart({
        key: `${product.id}::${activeMode}`,
        id: product.id,
        name: product.name,
        presentation: activeMode,
        presentationLabel: activeMode === 'pack' ? product.packLabel : 'Pieza',
        unitPrice: activeMode === 'pack' ? product.pricePack : product.pricePiece
      });
      flashBtn(btn, '+ Agregar');
    }
  });

  dom.combosGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="add-combo"]');
    if (!btn) return;
    const combo = COMBOS.find((c) => c.id === btn.dataset.id);
    if (!combo) return;
    addToCart({ key: `${combo.id}::combo`, id: combo.id, name: combo.name, presentation: 'combo', presentationLabel: 'Paquete armado', unitPrice: combo.price });
    flashBtn(btn, 'Agregar combo al carrito');
  });

  dom.cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    if (action === 'qty-inc') state.cart[idx].qty += 1;
    else if (action === 'qty-dec') { if (--state.cart[idx].qty <= 0) state.cart.splice(idx, 1); }
    else if (action === 'remove-item') state.cart.splice(idx, 1);
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.deliveryMethod = e.target.value;
      setStore(DELIVERY_KEY, state.deliveryMethod);
      renderCart();
    });
  });

  dom.openCartBtn.addEventListener('click', () => toggleDrawer(true));
  dom.mobileCartBar.addEventListener('click', () => toggleDrawer(true));
  dom.closeCartBtn.addEventListener('click', () => toggleDrawer(false));
  dom.cartOverlay.addEventListener('click', () => toggleDrawer(false));
  dom.cartBrowseLink?.addEventListener('click', () => toggleDrawer(false));
  dom.clearCartBtn.addEventListener('click', () => { state.cart = []; setStore(CART_KEY, []); renderCart(); announce('Carrito vaciado'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dom.cartDrawer.classList.contains('is-open')) toggleDrawer(false); });
  dom.eventForm?.addEventListener('submit', handleEventQuote);
  dom.loadMapBtn?.addEventListener('click', mountMap);

  if (dom.mapContainer && 'IntersectionObserver' in window && /^https?:\/\//i.test(String(STORE.mapsEmbedUrl || '').trim())) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { mountMap(); observer.disconnect(); }
    }, { rootMargin: '150px' });
    observer.observe(dom.mapContainer);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStore();
  renderProducts();
  renderCombos();
  renderCart();
  bindEvents();
});
