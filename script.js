'use strict';

/* 1. CONFIGURACIÓN CENTRAL DEL NEGOCIO (EDITA SOLO ESTOS DATOS AL CLONAR) */
const STORE = {
  name: 'Artesanías Pirotécnicas RAMSES',
  whatsapp: '525546134206',
  address: 'Locales 260 y 285',
  hours: 'Lun–Dom 9:00–20:00',
  rating: '4.9',
  reviews: '128',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=19.6695992,-99.1265345&z=17&hl=es&output=embed',
  mapsLink: 'https://www.google.com/maps?q=19.6695992,-99.1265345&z=17&hl=es',
  currency: 'MXN'
};

/* 2. CATÁLOGO DE PRODUCTOS (REEMPLAZA ./img/*.svg POR .webp REALES 800x600) */
/* 1B. CONEXIÓN CON GOOGLE SHEETS (SIN BASE DE DATOS)
   Pega el ID de tu hoja entre comillas en spreadsheetId para activar la edición en vivo.
   Mientras esté vacío (''), se usa el catálogo estático incluido abajo como respaldo. */
const SHEET_CONFIG = {
  appsScriptUrl: '',
  spreadsheetId: '159vJLP4zxYx2AymbyFMYpb4Z0j8oql37aqSXEhHF_Vo',
  productsGid: '524021889',
  productsSheetName: 'Productos',
  combosSheetName: 'Paquetes',
  cacheKey: 'ramses_sheet_cache_v3',
  cacheTtlMs: 0
};

let PRODUCTS = [
  {
    "id": "elo-001",
    "name": "Abejas sencillas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "85 pzas",
    "description": "Con 90 0 85 pzas",
    "pricePiece": 85,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-001.webp",
    "alt": "Abejas sencillas",
    "inStock": true
  },
  {
    "id": "elo-002",
    "name": "Bola de humo de colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "6 pzs",
    "description": "Bolsita con 6 pzs",
    "pricePiece": 180,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-002.webp",
    "alt": "Bola de humo de colores",
    "inStock": true,
    "image2": "./img/cat-002-b.webp"
  },
  {
    "id": "elo-003",
    "name": "Cerillos estrella ⭐",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 bolsitas",
    "description": "Paq.con 10 bolsitas de 95 pzas",
    "pricePiece": 160,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-003.webp",
    "alt": "Cerillos estrella ⭐",
    "inStock": true
  },
  {
    "id": "elo-004",
    "name": "Volcán grande de lluvia",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "48 pzas",
    "description": "Con 48 pzas",
    "pricePiece": 85,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-004.webp",
    "alt": "Volcán grande de lluvia",
    "inStock": true
  },
  {
    "id": "elo-005",
    "name": "Cañón bombita",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "100 pzas",
    "description": "Con 100 pzas",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-005.webp",
    "alt": "Cañón bombita",
    "inStock": true
  },
  {
    "id": "elo-006",
    "name": "Mazapán",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "Craker y luz",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-006.webp",
    "alt": "Mazapán",
    "inStock": true
  },
  {
    "id": "elo-007",
    "name": "Florero multicolor",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "12 pzas",
    "description": "Con 12 pzas",
    "pricePiece": 65,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-007.webp",
    "alt": "Florero multicolor",
    "inStock": true
  },
  {
    "id": "elo-008",
    "name": "Abanico de 25 tiros",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "25 tiros",
    "description": "Secuencial",
    "pricePiece": 180,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-008.webp",
    "alt": "Abanico de 25 tiros",
    "inStock": true
  },
  {
    "id": "elo-009",
    "name": "Hormiguero",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "50 pzas",
    "description": "Con 3 colores y craker y 50 pzas",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-009.webp",
    "alt": "Hormiguero",
    "inStock": true
  },
  {
    "id": "elo-010",
    "name": "Bob esponja sonic y Mamut luz craker con color",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "craker de Flor y colores",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-010.webp",
    "alt": "Bob esponja sonic y Mamut luz craker con color",
    "inStock": true
  },
  {
    "id": "elo-011",
    "name": "Gallina de luz y silbato",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Avanza silbando",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-011.webp",
    "alt": "Gallina de luz y silbato",
    "inStock": true
  },
  {
    "id": "elo-012",
    "name": "Acuarelas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "12 pzas",
    "description": "Con 12 pzas",
    "pricePiece": 30,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-012.webp",
    "alt": "Acuarelas",
    "inStock": true
  },
  {
    "id": "elo-013",
    "name": "Tormenta luminosa",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "25 pzas",
    "description": "Craker y colores 25 pzas",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-013.webp",
    "alt": "Tormenta luminosa",
    "inStock": true
  },
  {
    "id": "elo-014",
    "name": "Silbato toro loco",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "4 rollos",
    "description": "Con 4 rollos de 12 pzas",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-014.webp",
    "alt": "Silbato toro loco",
    "inStock": true
  },
  {
    "id": "elo-015",
    "name": "crisantemo de 3 pulgadas",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "3 tiros",
    "description": "con 3 tiros en colores",
    "pricePiece": 160,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-015.webp",
    "alt": "crisantemo de 3 pulgadas",
    "inStock": true
  },
  {
    "id": "elo-016",
    "name": "Trabuco mixi",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "6 pzas",
    "description": "Con 6 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-016.webp",
    "alt": "Trabuco mixi",
    "inStock": true
  },
  {
    "id": "elo-017",
    "name": "Mono tiros de colores",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "Pirotecnia",
    "description": "Pza diferentes colores",
    "pricePiece": 180,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-017.webp",
    "alt": "Mono tiros de colores",
    "inStock": true
  },
  {
    "id": "elo-018",
    "name": "Abejas Enciso",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "95 pzas",
    "description": "Con titanio de primera comunión 95 pzas",
    "pricePiece": 95,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-018.webp",
    "alt": "Abejas Enciso",
    "inStock": true
  },
  {
    "id": "elo-020",
    "name": "chispitas de luz cometín",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 bolsitas",
    "description": "10 bolsitas con 95 pzas",
    "pricePiece": 85,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-020.webp",
    "alt": "chispitas de luz cometín",
    "inStock": true
  },
  {
    "id": "elo-021",
    "name": "Silbatin Urba",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Silbato con lluvia",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-021.webp",
    "alt": "Silbatin Urba",
    "inStock": true
  },
  {
    "id": "elo-022",
    "name": "Poquebolas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "6 pzas",
    "description": "Con 6 pzas",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-022.webp",
    "alt": "Poquebolas",
    "inStock": true
  },
  {
    "id": "elo-023",
    "name": "Abejorros mixi",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "12 pzs",
    "description": "12 pzs se eleva en 3 tiempos",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-023.webp",
    "alt": "Abejorros mixi",
    "inStock": true
  },
  {
    "id": "elo-024",
    "name": "Escupidor de craker de luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Luz + Cracker",
    "description": "Craker de luz y colores 🌈",
    "pricePiece": 65,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-024.webp",
    "alt": "Escupidor de craker de luz",
    "inStock": true
  },
  {
    "id": "elo-025",
    "name": "Luz de cajita",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "50 cajitas",
    "description": "Lluvia de luz para las Posadas con 50 cajitas",
    "pricePiece": 135,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-025.webp",
    "alt": "Luz de cajita",
    "inStock": true
  },
  {
    "id": "elo-026",
    "name": "Misil",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "50 pzas",
    "description": "Marca enciso con 50 pzas",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-026.webp",
    "alt": "Misil",
    "inStock": true
  },
  {
    "id": "elo-027",
    "name": "Piñatas de dulces",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Llamar para informarte sobré el precio",
    "pricePiece": 0,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-027.webp",
    "alt": "Piñatas de dulces",
    "inStock": true
  },
  {
    "id": "elo-028",
    "name": "Voladoras de luces de diamantina",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Descripción pendiente.",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-028.webp",
    "alt": "Voladoras de luces de diamantina",
    "inStock": true
  },
  {
    "id": "elo-029",
    "name": "Chilote",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "6 pzas",
    "description": "Con 6 pzas",
    "pricePiece": 30,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-029.webp",
    "alt": "Chilote",
    "inStock": true
  },
  {
    "id": "elo-030",
    "name": "Cometa serrano",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 bolsitas",
    "description": "10 bolsitas de 95 pzas",
    "pricePiece": 120,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-030.webp",
    "alt": "Cometa serrano",
    "inStock": true
  },
  {
    "id": "elo-031",
    "name": "pajarera luminosa de trueno",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "luz y trueno ala vez",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-031.webp",
    "alt": "pajarera luminosa de trueno",
    "inStock": true
  },
  {
    "id": "elo-032",
    "name": "Trabuco especial Miky original",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "Luz + Cracker",
    "description": "con luces de colores y craker de Flor",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-032.webp",
    "alt": "Trabuco especial Miky original",
    "inStock": true
  },
  {
    "id": "elo-033",
    "name": "Baritas de humo de colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Humo color",
    "description": "Humo de colores",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-033.webp",
    "alt": "Baritas de humo de colores",
    "inStock": true
  },
  {
    "id": "elo-034",
    "name": "Paloma bebé",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "10 bolsitas",
    "description": "10 bolsitas de 95 pzas",
    "pricePiece": 140,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-034.webp",
    "alt": "Paloma bebé",
    "inStock": true
  },
  {
    "id": "elo-035",
    "name": "craker bomb Luz",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "Craker de Flor y estrobo",
    "pricePiece": 145,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-035.webp",
    "alt": "craker bomb Luz",
    "inStock": true
  },
  {
    "id": "elo-036",
    "name": "Cometa 🪁",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 bolsitas",
    "description": "Bolsa con 10 bolsitas de 95 pzs",
    "pricePiece": 85,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-036.webp",
    "alt": "Cometa 🪁",
    "inStock": true
  },
  {
    "id": "elo-037",
    "name": "Trabucos especiales",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "6 pzas",
    "description": "Con 6 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-037.webp",
    "alt": "Trabucos especiales",
    "inStock": true
  },
  {
    "id": "elo-038",
    "name": "Mosaico mediano",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 pzas",
    "description": "Con 10 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-038.webp",
    "alt": "Mosaico mediano",
    "inStock": true
  },
  {
    "id": "elo-039",
    "name": "Ovni Marvin",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 pzs",
    "description": "Caja con 10 pzs",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-039.webp",
    "alt": "Ovni Marvin",
    "inStock": true
  },
  {
    "id": "elo-040",
    "name": "Pulgas de colores",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Escupe lucecitas simulando pulgas y cambian de color",
    "pricePiece": 38,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-040.webp",
    "alt": "Pulgas de colores",
    "inStock": true
  },
  {
    "id": "elo-041",
    "name": "Chupacabras",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "10 pzas",
    "description": "Con 10 pzas",
    "pricePiece": 45,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-041.webp",
    "alt": "Chupacabras",
    "inStock": true
  },
  {
    "id": "elo-042",
    "name": "bateria mini cake",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "25 tiros",
    "description": "25 tiros tipo trabuco color y craker",
    "pricePiece": 180,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-042.webp",
    "alt": "bateria mini cake",
    "inStock": true
  },
  {
    "id": "elo-043",
    "name": "Ovni mixi",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 pzas",
    "description": "Con 10 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-043.webp",
    "alt": "Ovni mixi",
    "inStock": true
  },
  {
    "id": "elo-044",
    "name": "Gotitas de colores",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Luz de color",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-044.webp",
    "alt": "Gotitas de colores",
    "inStock": true
  },
  {
    "id": "elo-045",
    "name": "Olla grande",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Luz",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-045.webp",
    "alt": "Olla grande",
    "inStock": true
  },
  {
    "id": "elo-046",
    "name": "Pistolita",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Descripción pendiente.",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-046.webp",
    "alt": "Pistolita",
    "inStock": true
  },
  {
    "id": "elo-047",
    "name": "Luciérnaga de gelatina",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "144 pzas",
    "description": "Buela y echa luz blanca con 144 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-047.webp",
    "alt": "Luciérnaga de gelatina",
    "inStock": true
  },
  {
    "id": "elo-048",
    "name": "Rosa con craker",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "6 pzas",
    "description": "Paq.con 12 paquetes con 6 pzas",
    "pricePiece": 200,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-048.webp",
    "alt": "Rosa con craker",
    "inStock": true
  },
  {
    "id": "elo-049",
    "name": "Paloma con 50pz",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "50 pzas",
    "description": "Bolsa con 50 pzas",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-049.webp",
    "alt": "Paloma con 50pz",
    "inStock": true
  },
  {
    "id": "elo-050",
    "name": "Cañón bebé",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "10 bolsitas",
    "description": "10 bolsitas con 95 pzas",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-050.webp",
    "alt": "Cañón bebé",
    "inStock": true
  },
  {
    "id": "elo-051",
    "name": "Sonaja chica",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "Pirotecnia",
    "description": "Batería tipo trabuco",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-051.webp",
    "alt": "Sonaja chica",
    "inStock": true
  },
  {
    "id": "elo-052",
    "name": "Tubos de humo colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Humo color",
    "description": "Descripción pendiente.",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-052.webp",
    "alt": "Tubos de humo colores",
    "inStock": true
  },
  {
    "id": "elo-053",
    "name": "Barquillos de luz fría",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Luz fría",
    "description": "Lluvia fria no quema para niños pequeños",
    "pricePiece": 65,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-053.webp",
    "alt": "Barquillos de luz fría",
    "inStock": true
  },
  {
    "id": "elo-054",
    "name": "crisantemo de 4 pulgadas 5 tiros",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "5 tiros",
    "description": "5 tiros de colores",
    "pricePiece": 750,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-054.webp",
    "alt": "crisantemo de 4 pulgadas 5 tiros",
    "inStock": true
  },
  {
    "id": "elo-055",
    "name": "Cometin",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "150 pzas",
    "description": "Con 150 pzas",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-055.webp",
    "alt": "Cometin",
    "inStock": true
  },
  {
    "id": "elo-056",
    "name": "Trabuco de luz en plato plato",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "10 pzs",
    "description": "Con 10 pzs y pura luz con craker de Flor",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-056.webp",
    "alt": "Trabuco de luz en plato plato",
    "inStock": true
  },
  {
    "id": "elo-057",
    "name": "Buscapié",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Con luz",
    "pricePiece": 120,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-057.webp",
    "alt": "Buscapié",
    "inStock": true
  },
  {
    "id": "elo-058",
    "name": "mega cometon luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "12 pzs",
    "description": "luz blanca con 12 pzs",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-058.webp",
    "alt": "mega cometon luz",
    "inStock": true
  },
  {
    "id": "elo-059",
    "name": "Crayón de luz colores",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Descripción pendiente.",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-059.webp",
    "alt": "Crayón de luz colores",
    "inStock": true
  },
  {
    "id": "elo-060",
    "name": "Garapiñados de luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Tipo cometa con fuerza y luz",
    "pricePiece": 30,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-060.webp",
    "alt": "Garapiñados de luz",
    "inStock": true
  },
  {
    "id": "elo-061",
    "name": "Pokebolas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "6 pzas",
    "description": "Con 6 pzas craker y luego de colores",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-061.webp",
    "alt": "Pokebolas",
    "inStock": true
  },
  {
    "id": "elo-062",
    "name": "mini candela 3 tiros de colores y craker",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "3 tiros",
    "description": "con 3 tirosde luz de colores y craker",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-062.webp",
    "alt": "mini candela 3 tiros de colores y craker",
    "inStock": true
  },
  {
    "id": "elo-063",
    "name": "Bara Urba silvadora presentación original Urba",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "100 pzas",
    "description": "Con titanio y 100 pzas",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-063.webp",
    "alt": "Bara Urba silvadora presentación original Urba",
    "inStock": true
  },
  {
    "id": "elo-064",
    "name": "Silbato de piso",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "144 pzas",
    "description": "Con 144 pzas",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-064.webp",
    "alt": "Silbato de piso",
    "inStock": true
  },
  {
    "id": "elo-065",
    "name": "Chuky",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "8 pzas",
    "description": "Gira y se eleva con Luz con 8 pzas",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-065.webp",
    "alt": "Chuky",
    "inStock": true
  },
  {
    "id": "elo-066",
    "name": "Velita pastelera",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Descripción pendiente.",
    "pricePiece": 7,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-066.webp",
    "alt": "Velita pastelera",
    "inStock": true
  },
  {
    "id": "elo-067",
    "name": "Pirinolas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Luz y silbido",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-067.webp",
    "alt": "Pirinolas",
    "inStock": true
  },
  {
    "id": "elo-068",
    "name": "pajarera",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Las varitas de trueno todas funcionan al 100 %todas suben y truenan no es de la censilla",
    "pricePiece": 120,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-068.webp",
    "alt": "pajarera",
    "inStock": true
  },
  {
    "id": "elo-069",
    "name": "Bateria Arcoiris",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "36 disparos",
    "description": "36 disparos de colores",
    "pricePiece": 650,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-069.webp",
    "alt": "Bateria Arcoiris",
    "inStock": true
  },
  {
    "id": "elo-070",
    "name": "R 15 Avispa original",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "97 pzas",
    "description": "Con 95 o 97 pzas",
    "pricePiece": 80,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-070.webp",
    "alt": "R 15 Avispa original",
    "inStock": true
  },
  {
    "id": "elo-071",
    "name": "Chupacabras luz y craker de Flor",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Luz + Cracker",
    "description": "Chillido como gato y luz",
    "pricePiece": 45,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-071.webp",
    "alt": "Chupacabras luz y craker de Flor",
    "inStock": true
  },
  {
    "id": "elo-072",
    "name": "Legos",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "20 pzas",
    "description": "Con 20 pzas",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-072.webp",
    "alt": "Legos",
    "inStock": true
  },
  {
    "id": "elo-073",
    "name": "Paloma mediana",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "240 pzas",
    "description": "Con 240 pzas",
    "pricePiece": 160,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-073.webp",
    "alt": "Paloma mediana",
    "inStock": true
  },
  {
    "id": "elo-074",
    "name": "Vecindad del chavo, intensamente,unicornio y más diferentes",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "Diferentes efectos luces de colores y craker y cada uno diferentes efectos",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-074.webp",
    "alt": "Vecindad del chavo, intensamente,unicornio y más diferentes",
    "inStock": true
  },
  {
    "id": "elo-075",
    "name": "Ollitas de luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "12 pzas",
    "description": "Con 12 pzas",
    "pricePiece": 23,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-075.webp",
    "alt": "Ollitas de luz",
    "inStock": true
  },
  {
    "id": "elo-076",
    "name": "Diferentes efectos con luz y colores y diamantina",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Efectos con luz y colores 🌈",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-076.webp",
    "alt": "Diferentes efectos con luz y colores y diamantina",
    "inStock": true
  },
  {
    "id": "elo-077",
    "name": "Cohete mediano tricolor",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Polvo negro",
    "pricePiece": 135,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-077.webp",
    "alt": "Cohete mediano tricolor",
    "inStock": true
  },
  {
    "id": "elo-078",
    "name": "Luz de bengala caja $250 o de mano$ 280",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "100 pzas",
    "description": "Con 100 pzas",
    "pricePiece": 250,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-078.webp",
    "alt": "Luz de bengala caja $250 o de mano$ 280",
    "inStock": true
  },
  {
    "id": "elo-079",
    "name": "Luz Olímpica",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "Lluvia de luz para las Posadas",
    "pricePiece": 160,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-079.webp",
    "alt": "Luz Olímpica",
    "inStock": true
  },
  {
    "id": "elo-080",
    "name": "Bara de silbato",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "144 pzs",
    "description": "Con 144 pzs",
    "pricePiece": 65,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-080.webp",
    "alt": "Bara de silbato",
    "inStock": true
  },
  {
    "id": "elo-081",
    "name": "cometin de luz fría o titanium",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "100 pzs",
    "description": "100 pzs luz brillante no quema lluvia fría",
    "pricePiece": 18,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-081.webp",
    "alt": "cometin de luz fría o titanium",
    "inStock": true
  },
  {
    "id": "elo-082",
    "name": "Baterias de luz y color",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "16 tiros",
    "description": "16 tiros de craker con color",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-082.webp",
    "alt": "Baterias de luz y color",
    "inStock": true
  },
  {
    "id": "elo-083",
    "name": "Algodón de humo 💨 de colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Humo color",
    "description": "Humo al color de cada algodón",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-083.webp",
    "alt": "Algodón de humo 💨 de colores",
    "inStock": true
  },
  {
    "id": "elo-084",
    "name": "Cometon morral",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "100 pzas",
    "description": "Con 100 pzas",
    "pricePiece": 80,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-084.webp",
    "alt": "Cometon morral",
    "inStock": true
  },
  {
    "id": "elo-085",
    "name": "Volcán de diamantina",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "50 pza",
    "description": "50 pza o con 25 pza en 60",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-085.webp",
    "alt": "Volcán de diamantina",
    "inStock": true
  },
  {
    "id": "elo-086",
    "name": "Trabuco Avengers",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "8 pzas",
    "description": "Con 8 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-086.webp",
    "alt": "Trabuco Avengers",
    "inStock": true
  },
  {
    "id": "elo-087",
    "name": "Cometa Jose",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 bolsitas",
    "description": "10 bolsitas con 95 volador",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-087.webp",
    "alt": "Cometa Jose",
    "inStock": true
  },
  {
    "id": "elo-088",
    "name": "Charrito volador",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Tipo ovni",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-088.webp",
    "alt": "Charrito volador",
    "inStock": true
  },
  {
    "id": "elo-089",
    "name": "Amongus y Bob esponja",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Diferentes efectos",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-089.webp",
    "alt": "Amongus y Bob esponja",
    "inStock": true
  },
  {
    "id": "elo-090",
    "name": "paletas de luz",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "para los niños se pueden sostener",
    "pricePiece": 25,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-090.webp",
    "alt": "paletas de luz",
    "inStock": true
  },
  {
    "id": "elo-091",
    "name": "Refresquitos",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "6 pzas",
    "description": "Con 6 pzas",
    "pricePiece": 30,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-091.webp",
    "alt": "Refresquitos",
    "inStock": true
  },
  {
    "id": "elo-092",
    "name": "Flash lighting",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "24 cajitas",
    "description": "Con 24 cajitas de pzas",
    "pricePiece": 140,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-092.webp",
    "alt": "Flash lighting",
    "inStock": true
  },
  {
    "id": "elo-093",
    "name": "Minions de colores",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "De color con craker",
    "pricePiece": 65,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-093.webp",
    "alt": "Minions de colores",
    "inStock": true
  },
  {
    "id": "elo-094",
    "name": "Mosaico bebe",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "20 pzas",
    "description": "Con 20 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-094.webp",
    "alt": "Mosaico bebe",
    "inStock": true
  },
  {
    "id": "elo-095",
    "name": "Cometon",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "100 pzas",
    "description": "Con 100 pzas",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-095.webp",
    "alt": "Cometon",
    "inStock": true
  },
  {
    "id": "elo-096",
    "name": "Tamalitos",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "24 pzas",
    "description": "Con 24 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-096.webp",
    "alt": "Tamalitos",
    "inStock": true
  },
  {
    "id": "elo-097",
    "name": "varitas de craker",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "60 pzs",
    "description": "60 pzs de craker",
    "pricePiece": 75,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-097.webp",
    "alt": "varitas de craker",
    "inStock": true
  },
  {
    "id": "elo-098",
    "name": "Regalo de colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 pzas",
    "description": "Con 10 pzas luces de colores y craker diamantina",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-098.webp",
    "alt": "Regalo de colores",
    "inStock": true
  },
  {
    "id": "elo-099",
    "name": "Misil grande o mediano",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "20 pzas",
    "description": "Grande 20 pzas, mediano25 pzas",
    "pricePiece": 250,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-099.webp",
    "alt": "Misil grande o mediano",
    "inStock": true
  },
  {
    "id": "elo-100",
    "name": "Paletas de Luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Luz fría",
    "description": "Lluvia fria para niños pequeños",
    "pricePiece": 55,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-100.webp",
    "alt": "Paletas de Luz",
    "inStock": true
  },
  {
    "id": "elo-101",
    "name": "Bomba 4 pulgadas",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "3 tiros",
    "description": "Con 3 tiros",
    "pricePiece": 550,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-101.webp",
    "alt": "Bomba 4 pulgadas",
    "inStock": true
  },
  {
    "id": "elo-102",
    "name": "Mini abanico",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "Pirotecnia",
    "description": "Batería tipo trabuco",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-102.webp",
    "alt": "Mini abanico",
    "inStock": true
  },
  {
    "id": "elo-103",
    "name": "Escupidores de color y craker",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 pzas",
    "description": "Con 10 pzas cada uno",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-103.webp",
    "alt": "Escupidores de color y craker",
    "inStock": true
  },
  {
    "id": "elo-104",
    "name": "Huevos de lluvia fría",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "6 pzas",
    "description": "No quema con 6 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-104.webp",
    "alt": "Huevos de lluvia fría",
    "inStock": true
  },
  {
    "id": "elo-105",
    "name": "Toro mediano maqueta",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Pza",
    "pricePiece": 230,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-105.webp",
    "alt": "Toro mediano maqueta",
    "inStock": true
  },
  {
    "id": "elo-106",
    "name": "Castillo mágico",
    "category": "Baterías / Cakes",
    "badge": "Batería / Aéreo",
    "shots": "Pirotecnia",
    "description": "Diferentes tiros tipo trabuco",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-106.webp",
    "alt": "Castillo mágico",
    "inStock": true
  },
  {
    "id": "elo-107",
    "name": "Espanta suegras",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 pzas",
    "description": "Con 10 pzas",
    "pricePiece": 40,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-107.webp",
    "alt": "Espanta suegras",
    "inStock": true
  },
  {
    "id": "elo-108",
    "name": "Luciérnaga de color",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Colores: verde, rojo, amarillo,rosa, morado",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-108.webp",
    "alt": "Luciérnaga de color",
    "inStock": true
  },
  {
    "id": "elo-109",
    "name": "Refrescos o cervecitas de luz",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "De luz y craker de Flor",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-109.webp",
    "alt": "Refrescos o cervecitas de luz",
    "inStock": true
  },
  {
    "id": "elo-110",
    "name": "Silbato especial",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "4 rollos",
    "description": "Con 4 rollos de 12 pzas",
    "pricePiece": 80,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-110.webp",
    "alt": "Silbato especial",
    "inStock": true
  },
  {
    "id": "elo-111",
    "name": "Mini cohetoncito",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Docena",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-111.webp",
    "alt": "Mini cohetoncito",
    "inStock": true
  },
  {
    "id": "elo-112",
    "name": "Camelia de luz",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 pzas",
    "description": "Con 10 pzas",
    "pricePiece": 12,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-112.webp",
    "alt": "Camelia de luz",
    "inStock": true
  },
  {
    "id": "elo-113",
    "name": "Billetes tipo botamicil",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "10 disparos",
    "description": "10 disparos tipo botamicil",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-113.webp",
    "alt": "Billetes tipo botamicil",
    "inStock": true
  },
  {
    "id": "elo-114",
    "name": "Cracktarina",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "12 pzas",
    "description": "Con 12 pzas",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-114.webp",
    "alt": "Cracktarina",
    "inStock": true
  },
  {
    "id": "elo-115",
    "name": "Blanco",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "Pirotecnia",
    "description": "Polvo negro",
    "pricePiece": 130,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-115.webp",
    "alt": "Blanco",
    "inStock": true
  },
  {
    "id": "elo-116",
    "name": "Cañón mediano",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "450 pzas",
    "description": "Con 450 pzas",
    "pricePiece": 150,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-116.webp",
    "alt": "Cañón mediano",
    "inStock": true
  },
  {
    "id": "elo-117",
    "name": "Paloma miniatura",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "250 pzas",
    "description": "Con 250 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-117.webp",
    "alt": "Paloma miniatura",
    "inStock": true
  },
  {
    "id": "elo-118",
    "name": "Bolitas de Luz de colores adenocromo",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Pirotecnia",
    "description": "Descripción pendiente.",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-118.webp",
    "alt": "Bolitas de Luz de colores adenocromo",
    "inStock": true
  },
  {
    "id": "elo-119",
    "name": "Mosaico jumbo",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "5 pzas",
    "description": "Con 5 pzas",
    "pricePiece": 55,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-119.webp",
    "alt": "Mosaico jumbo",
    "inStock": true
  },
  {
    "id": "elo-120",
    "name": "pistolita de lluvia fría",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Luz fría",
    "description": "lluvia fría para niños no quema",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-120.webp",
    "alt": "pistolita de lluvia fría",
    "inStock": true
  },
  {
    "id": "elo-121",
    "name": "Mini abejorro mixi",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "12 pzas",
    "description": "Con 12 pzas",
    "pricePiece": 75,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-121.webp",
    "alt": "Mini abejorro mixi",
    "inStock": true
  },
  {
    "id": "elo-122",
    "name": "Tanque de guerra",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "5 pzas",
    "description": "Con 5 pzas",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-122.webp",
    "alt": "Tanque de guerra",
    "inStock": true
  },
  {
    "id": "elo-123",
    "name": "Cometa serrano colores",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "10 bolsitas",
    "description": "10 bolsitas de 95 pzas",
    "pricePiece": 120,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-123.webp",
    "alt": "Cometa serrano colores",
    "inStock": true
  },
  {
    "id": "elo-124",
    "name": "Escupidores de diamantina",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "12 pzas",
    "description": "Rollo con 12 pzas",
    "pricePiece": 45,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-124.webp",
    "alt": "Escupidores de diamantina",
    "inStock": true
  },
  {
    "id": "elo-126",
    "name": "Noche buena",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "Luz + Cracker",
    "description": "Giratoria con craker y luego de colores",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-126.webp",
    "alt": "Noche buena",
    "inStock": true
  },
  {
    "id": "elo-127",
    "name": "Catarina y tortugas",
    "category": "Juguetería Infantil",
    "badge": "Juguetería Infantil",
    "shots": "4 pzas",
    "description": "Con 4 pzas",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-127.webp",
    "image2": "./img/cat-127-b.webp",
    "alt": "Catarina y tortugas",
    "inStock": true
  },
  {
    "id": "elo-128",
    "name": "Luz Olímpica #12",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "25 cajitas",
    "description": "Lluvia de luz para las Posadas con 25 cajitas",
    "pricePiece": 210,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-128.webp",
    "alt": "Luz Olímpica #12",
    "inStock": true
  },
  {
    "id": "elo-129",
    "name": "Paloma grande",
    "category": "Trueno",
    "badge": "Trueno",
    "shots": "100 pzas",
    "description": "Con 100 pzas",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-129.webp",
    "alt": "Paloma grande",
    "inStock": true
  },
  {
    "id": "elo-130",
    "name": "vara roncadora",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "Pirotecnia",
    "description": "varita silba y echa luz",
    "pricePiece": 230,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/cat-130.webp",
    "alt": "vara roncadora",
    "inStock": true
  },
  {
    "id": "new-001",
    "name": "Charritos",
    "category": "Juguetería Infantil",
    "badge": "Aéreo · Luz",
    "shots": "5 pzs",
    "description": "Efecto aéreo con luz de color, paquete con 5 piezas.",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-01.webp",
    "alt": "Charritos aéreo luz de color 5 pzs",
    "inStock": true
  },
  {
    "id": "new-002",
    "name": "Paloma de luz y trueno",
    "category": "Trueno",
    "badge": "Luz + Trueno",
    "shots": "25 pzs",
    "description": "Trueno combinado con luz de color, bolsa con 25 piezas.",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-02.webp",
    "alt": "Paloma de luz y trueno 25 pzs",
    "inStock": true
  },
  {
    "id": "new-003",
    "name": "Tamalitos luminosos",
    "category": "Trueno",
    "badge": "Luz + Cracker",
    "shots": "25 pzs",
    "description": "Efecto de luz con cracker escandaloso, caja con 25 piezas.",
    "pricePiece": 45,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-03.webp",
    "alt": "Tamalitos luminosos 25 pzs",
    "inStock": true
  },
  {
    "id": "new-004",
    "name": "Regalos",
    "category": "Juguetería Infantil",
    "badge": "Estrobo + Cracker",
    "shots": "10 pzs",
    "description": "Efecto estrobo con cracker y luces de color, paquete con 10 piezas.",
    "pricePiece": 70,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-04.webp",
    "alt": "Regalos pirotecnia 10 pzs",
    "inStock": true
  },
  {
    "id": "new-005",
    "name": "Trabuco carnaval",
    "category": "Baterías / Cakes",
    "badge": "Aéreo · Luz",
    "shots": "10 pzs",
    "description": "Efecto aéreo de luz con cracker y reguiletes de color, caja con 10 piezas.",
    "pricePiece": 80,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-05.webp",
    "alt": "Trabuco carnaval 10 pzs",
    "inStock": true
  },
  {
    "id": "new-006",
    "name": "Huevo de pato",
    "category": "Juguetería Infantil",
    "badge": "Solo Luz",
    "shots": "6 y 12 pzs",
    "description": "Efecto de luz brillante para piso, presentación de 6 y 12 piezas.",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-06.webp",
    "alt": "Huevo de pato 6 y 12 pzs",
    "inStock": true
  },
  {
    "id": "new-007",
    "name": "Vara terrorífica",
    "category": "Trueno",
    "badge": "Aéreo · Silbato",
    "shots": "25 pzs",
    "description": "Vara aérea con efecto de luz y silbato, paquete con 25 piezas.",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-07.webp",
    "alt": "Vara terrorífica 25 pzs",
    "inStock": true
  },
  {
    "id": "new-008",
    "name": "Bazuka cacahuate de 3\"",
    "category": "Baterías / Cakes",
    "badge": "Aéreo 3\"",
    "shots": "3 pzs",
    "description": "Mortero aéreo de 3 pulgadas con efecto de luz y color, 3 piezas.",
    "pricePiece": 250,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-08.webp",
    "alt": "Bazuka cacahuate de 3 pulgadas 3 pzs",
    "inStock": true
  },
  {
    "id": "new-009",
    "name": "Avión",
    "category": "Juguetería Infantil",
    "badge": "Aéreo · Luz",
    "shots": "25 pzs",
    "description": "Avioncitos de ascenso aéreo con hélice luminosa, bolsa con 25 piezas.",
    "pricePiece": 70,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-09.webp",
    "alt": "Avión aéreo luz 25 pzs",
    "inStock": true
  },
  {
    "id": "new-010",
    "name": "Trabuco jumbo",
    "category": "Baterías / Cakes",
    "badge": "Aéreo · Cracker",
    "shots": "10 pzs",
    "description": "Efecto aéreo de luz potente con cracker, caja con 10 piezas.",
    "pricePiece": 70,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-10.webp",
    "alt": "Trabuco jumbo 10 pzs",
    "inStock": true
  },
  {
    "id": "new-011",
    "name": "Trabuco de plato",
    "category": "Baterías / Cakes",
    "badge": "Aéreo · Cracker",
    "shots": "10 pzs",
    "description": "Efecto aéreo de luz con cracker y base de plato, charola con 10 piezas.",
    "pricePiece": 35,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-11.webp",
    "alt": "Trabuco de plato 10 pzs",
    "inStock": true
  },
  {
    "id": "new-012",
    "name": "Olla chica",
    "category": "Solo Luz",
    "badge": "Fuente de luz",
    "shots": "12 pzs",
    "description": "Fuente luminosa multicolor para piso, charola con 12 piezas.",
    "pricePiece": 20,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-12.webp",
    "alt": "Olla chica fuente de luz 12 pzs",
    "inStock": true
  },
  {
    "id": "new-013",
    "name": "Vara silvato",
    "category": "Trueno",
    "badge": "Luz + Silbato",
    "shots": "144 pzs",
    "description": "Vara voladora con efecto de luz y silbato, gruesa con 144 piezas.",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-13.webp",
    "alt": "Vara silvato 144 pzs",
    "inStock": true
  },
  {
    "id": "new-014",
    "name": "Bola de luz",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "100 pzs",
    "description": "Esferas con efecto de luz brillante, caja con 100 piezas.",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-14.webp",
    "alt": "Bola de luz 100 pzs",
    "inStock": true
  },
  {
    "id": "new-015",
    "name": "Lluvia de estrellas",
    "category": "Solo Luz",
    "badge": "Solo Luz",
    "shots": "25 cajitas",
    "description": "Efecto lluvia de estrellas multicolor, paquete con 25 cajitas de 10 piezas.",
    "pricePiece": 140,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-15.webp",
    "alt": "Lluvia de estrellas 25 cajitas",
    "inStock": true
  },
  {
    "id": "new-016",
    "name": "Rosa con craker",
    "category": "Juguetería Infantil",
    "badge": "Luz + Cracker",
    "shots": "72 pzs",
    "description": "Rosa giratoria de piso con efecto luz y cracker, paquete con 72 piezas.",
    "pricePiece": 120,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-16.webp",
    "alt": "Rosa con craker 72 pzs",
    "inStock": true
  },
  {
    "id": "new-017",
    "name": "Rosa sencilla",
    "category": "Juguetería Infantil",
    "badge": "Solo Luz",
    "shots": "72 pzs",
    "description": "Rosa giratoria de piso con luz de color, paquete con 72 piezas.",
    "pricePiece": 110,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-17.webp",
    "alt": "Rosa sencilla 72 pzs",
    "inStock": true
  },
  {
    "id": "new-018",
    "name": "Escupidor batalla",
    "category": "Solo Luz",
    "badge": "Cracker · Color",
    "shots": "12 pzs",
    "description": "Escupidor efecto cracker batalla de color, rollo con 12 piezas.",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-18.webp",
    "alt": "Escupidor cracker batalla 12 pzs",
    "inStock": true
  },
  {
    "id": "new-019",
    "name": "Pop caja c/50 cajitas",
    "category": "Juguetería Infantil",
    "badge": "Chinampina",
    "shots": "50 cajitas",
    "description": "Efecto chinampina tronadora infantil, caja exhibidora con 50 cajitas.",
    "pricePiece": 250,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-19.webp",
    "alt": "Pop caja con 50 cajitas",
    "inStock": true
  },
  {
    "id": "new-020",
    "name": "Vara de craker Space",
    "category": "Baterías / Cakes",
    "badge": "Aéreo · Luz",
    "shots": "Docena",
    "description": "Vara de cracker temática caricatura Space, efecto aéreo luz y color por docena.",
    "pricePiece": 270,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-20.webp",
    "alt": "Vara de craker Space docena",
    "inStock": true
  },
  {
    "id": "new-021",
    "name": "Vara Hércules",
    "category": "Baterías / Cakes",
    "badge": "Aéreo · Color",
    "shots": "12 pzs",
    "description": "Vara aérea de gran alcance con luces de colores, docena con 12 piezas.",
    "pricePiece": 600,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-21.webp",
    "alt": "Vara Hércules 12 pzs docena",
    "inStock": true
  },
  {
    "id": "new-022",
    "name": "Escupidor color 100 tiros",
    "category": "Solo Luz",
    "badge": "100 Tiros",
    "shots": "6 pzs",
    "description": "Escupidor de color de 100 tiros continuos, paquete con 6 piezas.",
    "pricePiece": 280,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-22.webp",
    "alt": "Escupidor color 100 tiros 6 pzs",
    "inStock": true
  },
  {
    "id": "new-023",
    "name": "Dron",
    "category": "Juguetería Infantil",
    "badge": "Aéreo 2 tiempos",
    "shots": "12 pzs",
    "description": "Efecto aéreo ascendente en 2 tiempos con luces de color, paquete con 12 piezas.",
    "pricePiece": 90,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-23.webp",
    "alt": "Dron aéreo 2 tiempos 12 pzs",
    "inStock": true
  },
  {
    "id": "new-024",
    "name": "Escupidor Harry Potter",
    "category": "Solo Luz",
    "badge": "Efecto surtido",
    "shots": "10 pzs",
    "description": "Escupidor temático con efecto luminoso surtido, paquete con 10 piezas.",
    "pricePiece": 80,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-24.webp",
    "alt": "Escupidor Harry Potter 10 pzs",
    "inStock": true
  },
  {
    "id": "new-025",
    "name": "Luciérnagas",
    "category": "Juguetería Infantil",
    "badge": "Luz color",
    "shots": "100 pzs",
    "description": "Efecto de luz de colores ascendente, bolsa con 100 piezas.",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-25.webp",
    "alt": "Luciérnagas 100 pzs",
    "inStock": true
  },
  {
    "id": "new-026",
    "name": "Bob esponja",
    "category": "Juguetería Infantil",
    "badge": "Luz + Cracker",
    "shots": "16 pzs",
    "description": "Efecto combinado de luz con cracker, paquete con 16 piezas.",
    "pricePiece": 45,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-26.webp",
    "alt": "Bob esponja 16 pzs",
    "inStock": true
  },
  {
    "id": "new-027",
    "name": "Hormiguero 72 pzs",
    "category": "Juguetería Infantil",
    "badge": "Luz + Cracker",
    "shots": "72 pzs",
    "description": "Efecto múltiple de luz con cracker en piso, bolsa con 72 piezas.",
    "pricePiece": 100,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-27.webp",
    "alt": "Hormiguero 72 pzs",
    "inStock": true
  },
  {
    "id": "new-028",
    "name": "Paloma explosiva",
    "category": "Trueno",
    "badge": "Luz + Cracker",
    "shots": "10 pzs",
    "description": "Tira con 10 piezas de paloma explosiva efecto luz con cracker.",
    "pricePiece": 50,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-28.webp",
    "alt": "Paloma explosiva tira 10 pzs",
    "inStock": true
  },
  {
    "id": "new-029",
    "name": "Patitos",
    "category": "Juguetería Infantil",
    "badge": "Silbato + Luz",
    "shots": "6 pzs",
    "description": "Figuras con efecto de silbato y luz infantil, bolsa con 6 piezas.",
    "pricePiece": 60,
    "pricePack": null,
    "packLabel": "Paquete",
    "image": "./img/new-29.webp",
    "alt": "Patitos silbato con luz 6 pzs",
    "inStock": true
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

const PAGE_SIZE = 16;
const LOAD_STEP = 24;

const state = {
  category: 'Todos',
  query: '',
  visibleLimit: PAGE_SIZE,
  modes: {},
  cardQtys: {},
  cart: Array.isArray(getStore(CART_KEY, [])) ? getStore(CART_KEY, []) : [],
  deliveryMethod: (() => {
    const saved = getStore(DELIVERY_KEY, 'Recoger en Local 260');
    return saved === 'Coordinar mayoreo / envío' ? 'Coordinar mayoreo' : saved;
  })(),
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
  catalogMoreWrap: $('catalog-more-wrap'),
  loadMoreBtn: $('load-more-btn'),
  resetFiltersBtn: $('reset-filters-btn'),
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
const money = (n) => (Number(n) > 0 ? `${Number(n).toLocaleString('es-MX')} ${STORE.currency}` : 'Cotizar');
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
    '[data-store-name]': 'RAMSES',
    '[data-store-hours]': STORE.hours,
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


/* 6B. SINCRONIZACIÓN CON GOOGLE SHEETS / APPS SCRIPT (JSON + CSV + CACHÉ + RESPALDO) */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const clean = String(text || '').replace(/^\uFEFF/, '');

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && clean[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field.trim());
    if (row.some((c) => c !== '')) rows.push(row);
  }
  return rows;
}

function csvToObjects(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = cols[idx] ?? ''; });
    return obj;
  });
}

function normalizeRowKeys(row) {
  if (!row || typeof row !== 'object') return {};
  const out = {};
  Object.entries(row).forEach(([k, v]) => {
    out[String(k).toLowerCase().trim()] = v;
  });
  return out;
}

function tableToObjects(table) {
  if (!Array.isArray(table) || table.length === 0) return [];
  if (Array.isArray(table[0])) {
    if (table.length < 2) return [];
    const headers = table[0].map((h) => String(h).toLowerCase().trim());
    return table.slice(1).map((cols) => {
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = cols[idx] ?? ''; });
      return obj;
    });
  }
  return table.map(normalizeRowKeys);
}

function parseBool(val, defaultVal = true) {
  if (typeof val === 'boolean') return val;
  const s = String(val ?? '').trim().toUpperCase();
  if (!s) return defaultVal;
  return !['NO', 'FALSE', '0', 'INACTIVO', 'AGOTADO'].includes(s);
}

function parsePrice(val) {
  if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
  const cleaned = String(val ?? '').replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function resolveProductImage(rawImg, fallbackIndex) {
  const img = String(rawImg || '').trim();
  if (!img) return `./img/cat-${String(fallbackIndex + 1).padStart(3, '0')}.webp`;
  if (/^https?:\/\//i.test(img) || img.startsWith('./') || img.startsWith('/')) return img;
  return `./img/${img}`;
}

function mapProductRow(rawRow, idx) {
  const row = normalizeRowKeys(rawRow);
  if (!parseBool(row.activo, true)) return null;
  const name = String(row.nombre || row.producto || row.name || '').trim();
  if (!name) return null;
  const pricePiece = parsePrice(row.precio_pieza ?? row.precio ?? row['precio mxn'] ?? row.pricepiece ?? row.price);
  const pricePack = parsePrice(row.precio_paquete ?? row.pricepack);
  return {
    id: String(row.id || `elo-${String(idx + 1).padStart(3, '0')}`).trim(),
    name,
    category: String(row.categoria || row.category || 'Juguetería Infantil').trim(),
    badge: String(row.etiqueta ?? row.badge ?? '').trim(),
    shots: String(row.efecto ?? row.shots ?? '').trim(),
    description: String(row.descripcion || row['descripción / piezas'] || row.description || '').trim(),
    pricePiece,
    pricePack: pricePack > 0 ? pricePack : null,
    packLabel: String(row.unidad_paquete || row.packlabel || 'Paquete').trim(),
    image: resolveProductImage(row.imagen || row.image, idx),
    image2: String(row.imagen_2 || row.image2 || '').trim() || ((String(row.id || '').trim() === 'elo-002' ? './img/cat-002-b.webp' : (String(row.id || '').trim() === 'elo-127' ? './img/cat-127-b.webp' : undefined))),
    alt: name,
    inStock: parseBool(row.en_stock ?? row.instock ?? row.stock, true)
  };
}

function mapComboRow(rawRow, idx) {
  const row = normalizeRowKeys(rawRow);
  if (!parseBool(row.activo, true)) return null;
  const name = String(row.nombre || row.name || '').trim();
  if (!name) return null;
  const rawItems = String(row.incluye || row.itemslist || '').trim();
  const itemsList = Array.isArray(row.itemslist)
    ? row.itemslist
    : (rawItems ? rawItems.split(/[;\n]+/).map((s) => s.trim()).filter(Boolean) : []);
  return {
    id: String(row.id || `combo-${idx + 1}`).trim(),
    name,
    subtitle: String(row.subtitulo || row.subtitle || '').trim(),
    badge: String(row.etiqueta || row.badge || 'Paquete').trim(),
    price: parsePrice(row.precio ?? row.price),
    featured: parseBool(row.destacado ?? row.featured, false),
    itemsList
  };
}

function parseAppsScriptPayload(rawText) {
  const txt = String(rawText || '').trim();
  if (!txt || txt.startsWith('<')) return null; // Ignora respuestas HTML (ej. 403 acceso denegado)
  if (txt.startsWith('{') || txt.startsWith('[')) {
    const data = JSON.parse(txt);
    if (Array.isArray(data)) {
      return { products: tableToObjects(data).map(mapProductRow).filter(Boolean), combos: null };
    }
    const norm = normalizeRowKeys(data);
    const prodList = norm.productos || norm.products || norm.data || norm.items || norm.rows;
    const comboList = norm.paquetes || norm.combos;
    return {
      products: Array.isArray(prodList) ? tableToObjects(prodList).map(mapProductRow).filter(Boolean) : null,
      combos: Array.isArray(comboList) ? tableToObjects(comboList).map(mapComboRow).filter(Boolean) : null
    };
  }
  const csvRows = csvToObjects(txt).map(mapProductRow).filter(Boolean);
  return csvRows.length ? { products: csvRows, combos: null } : null;
}

function buildSheetCsvUrl(sheetId, sheetName, gid) {
  const base = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv`;
  return gid ? `${base}&gid=${encodeURIComponent(gid)}` : `${base}&sheet=${encodeURIComponent(sheetName)}`;
}

function catalogSignature(list) {
  return (Array.isArray(list) ? list : [])
    .map((p) => `${p.id}|${p.name}|${p.category}|${p.badge}|${p.shots}|${p.description}|${p.pricePiece}|${p.pricePack}|${p.inStock}|${p.image}`)
    .join('\n');
}

async function loadCatalogFromSheet() {
  const scriptUrl = String(SHEET_CONFIG.appsScriptUrl || '').trim();
  const sheetId = String(SHEET_CONFIG.spreadsheetId || '').trim();
  if (!scriptUrl && !sheetId) return;

  const currentProdSig = catalogSignature(PRODUCTS);
  const cached = getStore(SHEET_CONFIG.cacheKey, null);
  if (cached && Array.isArray(cached.products) && cached.products.length) {
    const cachedSig = catalogSignature(cached.products);
    if (cachedSig !== currentProdSig) {
      PRODUCTS = cached.products;
      renderProducts();
    }
    if (Date.now() - (cached.ts || 0) < SHEET_CONFIG.cacheTtlMs) return;
  }

  try {
    let nextProducts = null;

    if (scriptUrl) {
      const res = await fetch(scriptUrl, { cache: 'no-store' });
      if (res.ok) {
        const parsed = parseAppsScriptPayload(await res.text());
        if (parsed?.products?.length) nextProducts = parsed.products;
      }
    } else if (sheetId) {
      const prodRes = await fetch(buildSheetCsvUrl(sheetId, SHEET_CONFIG.productsSheetName, SHEET_CONFIG.productsGid), { cache: 'no-store' });
      if (prodRes.ok) {
        const parsed = csvToObjects(await prodRes.text()).map(mapProductRow).filter(Boolean);
        if (parsed.length) nextProducts = parsed;
      }
    }

    const prevSig = catalogSignature(PRODUCTS);
    if (nextProducts && catalogSignature(nextProducts) !== prevSig) {
      PRODUCTS = nextProducts;
      setStore(SHEET_CONFIG.cacheKey, { ts: Date.now(), products: PRODUCTS });
      renderProducts();
    }
  } catch {
    // Mantiene respaldo local sin interrumpir la tienda
  }
}

/* 7. CATÁLOGO Y FILTROS SINCRONIZADOS */
function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || `${p.name} ${p.category} ${p.badge} ${p.shots} ${p.description || ''}`.toLowerCase().includes(q);
  });

  const visibleItems = items.slice(0, state.visibleLimit);
  const remaining = items.length - visibleItems.length;

  dom.catalogCount.textContent = remaining > 0
    ? `Mostrando ${visibleItems.length} de ${items.length} productos`
    : `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  dom.catalogEmpty.hidden = items.length > 0;
  if (dom.catalogMoreWrap) {
    dom.catalogMoreWrap.hidden = remaining <= 0;
    if (dom.loadMoreBtn && remaining > 0) {
      dom.loadMoreBtn.textContent = `Ver más productos (${remaining} restantes)`;
    }
  }
  if (!items.length) { dom.productGrid.innerHTML = ''; return; }

  dom.productGrid.innerHTML = visibleItems.map((p) => {
    const mode = state.modes[p.id] === 'pack' && p.pricePack ? 'pack' : 'piece';
    const price = mode === 'pack' ? p.pricePack : p.pricePiece;
    const unit = mode === 'pack' ? p.packLabel : 'Por pieza';
    const off = p.inStock ? '' : 'disabled';
    return `<article class="product-card" data-product-id="${esc(p.id)}">
      <div class="product-media">
        <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="480" height="360" loading="lazy" decoding="async" data-img-index="0" onerror="this.onerror=null;this.src='./img/logo-ramses-emblem.webp';" />
        ${p.image2 ? `<button type="button" class="photo-switch-btn" data-action="switch-photo" data-id="${esc(p.id)}" title="Ver segunda imagen">Foto 1/2 ↻</button>` : ''}
        ${p.badge ? `<span class="tech-badge ${/falta revisar/i.test(p.badge) ? 'tech-badge--review' : ''}">${esc(p.badge)}</span>` : ''}
        ${p.inStock ? '' : '<span class="stock-badge">Agotado</span>'}
      </div>
      <div class="product-body">
        <div>
          <div class="product-cat">${esc(p.category)}${p.shots ? ` · ${esc(p.shots)}` : ''}</div>
          <h3 class="product-title">${esc(p.name)}</h3>
          ${p.description ? `<p class="product-desc">${esc(p.description)}</p>` : ''}
        </div>
        ${p.pricePack ? `<div class="presentation-toggle" role="group" aria-label="Presentación de ${esc(p.name)}">
          <button type="button" class="toggle-btn ${mode === 'piece' ? 'is-selected' : ''}" data-action="mode" data-mode="piece" data-id="${esc(p.id)}" aria-pressed="${mode === 'piece'}" ${off}>${p.pricePack && p.packLabel === '2.º precio' ? 'Precio 1' : 'Pieza'}</button>
          <button type="button" class="toggle-btn ${mode === 'pack' ? 'is-selected' : ''}" data-action="mode" data-mode="pack" data-id="${esc(p.id)}" aria-pressed="${mode === 'pack'}" ${off}>${esc(p.packLabel || 'Paquete')}</button>
        </div>` : ''}
        <div class="product-footer">
          <div class="product-price-row">
            <div class="price-block">
              <span class="price-amount" data-price-display>${money(price)}</span>
              <span class="price-unit" data-unit-display>${esc(unit)}</span>
            </div>
            <div class="qty-control card-qty-control" aria-label="Cantidad para ${esc(p.name)}">
              <button type="button" class="qty-btn" data-action="card-dec" data-id="${esc(p.id)}" aria-label="Disminuir cantidad" ${off}>−</button>
              <span class="qty-value" data-card-qty>${state.cardQtys[p.id] || 1}</span>
              <button type="button" class="qty-btn" data-action="card-inc" data-id="${esc(p.id)}" aria-label="Aumentar cantidad" ${off}>+</button>
            </div>
          </div>
          <button type="button" class="add-btn btn-full" data-action="add-product" data-id="${esc(p.id)}" aria-label="Agregar ${esc(p.name)} al carrito" ${off}>${p.inStock ? '+ Agregar' : 'Agotado'}</button>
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
  state.visibleLimit = PAGE_SIZE;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderProducts();
  if (fromHeader && value.trim()) scrollToCatalogIfNeeded();
}

function setCategory(cat) {
  state.category = cat;
  state.visibleLimit = PAGE_SIZE;
  dom.categoryPills.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderProducts();
  scrollToCatalogIfNeeded();
}

/* 9. CARRITO, LOCALSTORAGE Y WHATSAPP */
function addToCart(entry, qty = 1) {
  const addQty = Math.max(1, Number(qty) || 1);
  const existing = state.cart.find((i) => i.key === entry.key);
  if (existing) existing.qty += addQty;
  else state.cart.push({ ...entry, qty: addQty });
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${addQty}x ${entry.name} (${entry.presentationLabel})`);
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
  dom.loadMoreBtn?.addEventListener('click', () => {
    state.visibleLimit += LOAD_STEP;
    renderProducts();
    announce(`Mostrando hasta ${state.visibleLimit} productos`);
  });

  dom.productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;

    if (action === 'switch-photo' && product.image2) {
      const card = btn.closest('.product-card');
      const imgEl = card.querySelector('.product-media img');
      const nextIdx = imgEl.dataset.imgIndex === '1' ? '0' : '1';
      imgEl.dataset.imgIndex = nextIdx;
      imgEl.src = nextIdx === '1' ? product.image2 : product.image;
      btn.textContent = nextIdx === '1' ? 'Foto 2/2 ↻' : 'Foto 1/2 ↻';
    } else if ((action === 'card-inc' || action === 'card-dec') && product.inStock) {
      const current = state.cardQtys[id] || 1;
      const nextQty = action === 'card-inc' ? current + 1 : Math.max(1, current - 1);
      state.cardQtys[id] = nextQty;
      const card = btn.closest('.product-card');
      const qtyEl = card.querySelector('[data-card-qty]');
      if (qtyEl) qtyEl.textContent = String(nextQty);
    } else if (action === 'mode') {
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
      const qtyToAdd = state.cardQtys[id] || 1;
      addToCart({
        key: `${product.id}::${activeMode}`,
        id: product.id,
        name: product.name,
        presentation: activeMode,
        presentationLabel: activeMode === 'pack' ? product.packLabel : 'Pieza',
        unitPrice: activeMode === 'pack' ? product.pricePack : product.pricePiece
      }, qtyToAdd);
      state.cardQtys[id] = 1;
      const card = btn.closest('.product-card');
      const qtyEl = card?.querySelector('[data-card-qty]');
      if (qtyEl) qtyEl.textContent = '1';
      flashBtn(btn, '+ Agregar');
    }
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
    const startMapObserver = () => {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) { mountMap(); observer.disconnect(); }
      }, { rootMargin: '50px' });
      observer.observe(dom.mapContainer);
    };
    window.addEventListener('scroll', startMapObserver, { once: true, passive: true });
  }
}

/* 12. VISOR LIGHTBOX CON ZOOM Y DESCARGA PARA FOTOS DEL LOCAL */
function initPhotoLightbox() {
  const lb = $('photo-lightbox');
  const triggers = Array.from(document.querySelectorAll('.ref-photo-trigger'));
  if (!lb || !triggers.length) return;

  const img = $('lb-img');
  const caption = $('lightbox-caption');
  const counter = $('lightbox-counter');
  const zoomLabel = $('lb-zoom-level');
  const dlLink = $('lb-download');
  const stage = $('lb-stage');

  let index = 0;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let lastTrigger = null;

  const photos = triggers.map((btn) => ({
    src: btn.dataset.full,
    caption: btn.dataset.caption || '',
    filename: btn.dataset.filename || 'RAMSES-Local.webp'
  }));

  function applyTransform() {
    img.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    img.classList.toggle('is-zoomed', scale > 1);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(scale * 100)}%`;
  }

  function resetZoom() {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  function setZoom(nextScale) {
    scale = Math.min(3.5, Math.max(1, nextScale));
    if (scale === 1) { panX = 0; panY = 0; }
    applyTransform();
  }

  function showPhoto(i) {
    index = (i + photos.length) % photos.length;
    const item = photos[index];
    resetZoom();
    img.src = item.src;
    img.alt = item.caption;
    if (caption) caption.textContent = item.caption;
    if (counter) counter.textContent = `${index + 1} / ${photos.length}`;
    if (dlLink) {
      dlLink.href = item.src;
      dlLink.setAttribute('download', item.filename);
    }
  }

  function openLightbox(i, triggerBtn) {
    lastTrigger = triggerBtn || document.activeElement;
    showPhoto(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    $('lb-close')?.focus();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = '';
    resetZoom();
    if (lastTrigger?.focus) lastTrigger.focus();
  }

  triggers.forEach((btn, i) => {
    btn.addEventListener('click', () => openLightbox(i, btn));
  });

  $('lb-close')?.addEventListener('click', closeLightbox);
  $('lb-prev')?.addEventListener('click', () => showPhoto(index - 1));
  $('lb-next')?.addEventListener('click', () => showPhoto(index + 1));
  $('lb-zoom-in')?.addEventListener('click', () => setZoom(scale + 0.5));
  $('lb-zoom-out')?.addEventListener('click', () => setZoom(scale - 0.5));
  $('lb-zoom-reset')?.addEventListener('click', resetZoom);

  stage?.addEventListener('click', (e) => {
    if (e.target === stage) closeLightbox();
  });

  stage?.addEventListener('wheel', (e) => {
    e.preventDefault();
    setZoom(scale + (e.deltaY < 0 ? 0.35 : -0.35));
  }, { passive: false });

  img.addEventListener('pointerdown', (e) => {
    if (scale <= 1) { moved = false; return; }
    dragging = true;
    moved = false;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    img.classList.add('is-dragging');
    img.setPointerCapture(e.pointerId);
  });

  img.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moved = true;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    applyTransform();
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    img.classList.remove('is-dragging');
  };
  img.addEventListener('pointerup', endDrag);
  img.addEventListener('pointercancel', endDrag);

  img.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    setZoom(scale > 1 ? 1 : 2);
  });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showPhoto(index - 1);
    else if (e.key === 'ArrowRight') showPhoto(index + 1);
    else if (e.key === '+' || e.key === '=') setZoom(scale + 0.5);
    else if (e.key === '-') setZoom(scale - 0.5);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStore();
  renderProducts();
  renderCart();
  bindEvents();
  initPhotoLightbox();
  loadCatalogFromSheet();
});
