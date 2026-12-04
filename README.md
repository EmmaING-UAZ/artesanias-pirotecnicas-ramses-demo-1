# Plantilla Madre: Pirotecnia "Chispa Nocturna" (`template-pirotecnia-1`)

Plantilla One-Page E-Commerce + Cotizador de Eventos en **HTML5, CSS3 y JavaScript Vanilla** (sin frameworks ni dependencias externas), diseñada para reemplazar catálogos PDF desactualizados y adaptarse a cualquier negocio de pirotecnia en **menos de 20 minutos**.

---

## Estructura de archivos

```text
template-pirotecnia-1/
├── index.html      # Marcado semántico, SEO local (JSON-LD) y secciones
├── style.css       # Sistema de diseño "Chispa Nocturna" + 2 presets extra en :root
├── script.js       # Configuración STORE, catálogo PRODUCTS, COMBOS, carrito y cotizador
├── README.md       # Esta guía de personalización rápida
└── img/            # Placeholders SVG locales listos para reemplazar por .webp
```

---

## Guía de personalización en 20 minutos

### Paso 1 — Clonar la carpeta (1 min)
Copia `/template-pirotecnia-1/` con el nombre del cliente (ejemplo: `/pirotecnia-san-juan/`).

### Paso 2 — Reemplazo masivo de placeholders `Ctrl+H` (4 min)
Abre toda la carpeta en tu editor y usa **Buscar y Reemplazar en archivos (`Ctrl+Shift+H`)** para sustituir cada token en `index.html` y `script.js`:

| Placeholder | Qué poner | Ejemplo |
| :--- | :--- | :--- |
| `{{NOMBRE_NEGOCIO}}` | Nombre comercial | `Pirotecnia El Relámpago` |
| `{{ESLOGAN}}` | Titular corto del Hero | `Ilumina tu noche con seguridad y potencia` |
| `{{WHATSAPP}}` | Número internacional **sin `+` ni espacios** | `524921234567` |
| `{{TELEFONO_FORMATO}}` | Teléfono legible para humanos | `+52 492 123 4567` |
| `{{DIRECCION}}` | Calle, número y colonia | `Av. Hidalgo 412, Col. Centro` |
| `{{CIUDAD}}` | Ciudad o municipio | `Zacatecas` |
| `{{ESTADO}}` | Estado | `Zacatecas` |
| `{{CP}}` | Código postal | `98000` |
| `{{HORARIOS}}` | Días y horas de atención | `Lun–Dom 10:00 a 21:00 hrs` |
| `{{RATING}}` | Calificación en Google | `4.9` |
| `{{TOTAL_RESENAS}}` | Cantidad de reseñas | `128` |
| `{{MAPS_EMBED_URL}}` | URL `src` del iframe "Insertar un mapa" de Google Maps | `https://www.google.com/maps/embed?...` |
| `{{MAPS_LINK}}` | Enlace corto "Compartir" de Google Maps | `https://maps.app.goo.gl/...` |
| `{{DOMINIO}}` | Dominio final sin `https://` | `pirotecniaelrelampago.com` |

> **Tip SEO:** En `index.html`, dentro del bloque `<script type="application/ld+json">`, actualiza también `latitude` y `longitude` en `geo` con las coordenadas exactas del local.

### Paso 3 — Configurar `STORE`, `PRODUCTS` y `COMBOS` en `script.js` (7 min)
1. Verifica el objeto `const STORE = { ... };` al inicio de `script.js` (si hiciste el `Ctrl+Shift+H` del paso anterior, ya estará relleno).
2. Edita `const PRODUCTS = [ ... ];` con los artículos reales del cliente:
   - Categorías soportadas por los filtros: `'Juguetería Infantil'`, `'Solo Luz'`, `'Trueno'`, `'Baterías / Cakes'`.
   - Campos por producto:
     `{ id, name, category, badge, shots, pricePiece, pricePack, packLabel, image, alt, inStock }`
   - Cambia `inStock: false` cuando un producto se agote temporalmente para mostrar la etiqueta **"Agotado"** y deshabilitar el botón de compra.
3. Edita `const COMBOS = [ ... ];` para ajustar los 3 paquetes armados (*Pack Familiar*, *Pack Posada*, *Pack Fiesta Grande*). El combo con `featured: true` mostrará automáticamente el borde degradado animado.

### Paso 4 — Cambiar la paleta de color en `style.css` (2 min)
Al inicio de `style.css`, dentro de `:root`, puedes cambiar la identidad visual editando únicamente de 5 a 10 variables (`--bg-base`, `--bg-surface`, `--color-accent`, `--color-accent-hover`, `--color-gold`, etc.), o descomentar uno de los presets incluidos:
- **Chispa Nocturna** *(activo por defecto)*: Grafito `#09090B` + Naranja Chispa `#FF5A1F` + Dorado `#FACC15`.
- **Feria Tradicional** *(comentado en `style.css`)*: Azul noche `#070B19` + Magenta `#EC4899` + Dorado `#FBBF24`.
- **Bodega Mayorista** *(comentado en `style.css`)*: Carbón `#0C0A09` + Rojo pólvora `#EF4444` + Amarillo `#FDE047`.

### Paso 5 — Reemplazar imágenes en `/img/` (4 min)
Las tarjetas y secciones apuntan a `./img/*.svg` para funcionar sin enlaces rotos desde el primer segundo:
1. Exporta las fotografías reales del cliente en formato **`.webp`** (calidad 80–85%):
   - Productos (`prod-01.webp` a `prod-12.webp`): **`800 × 600 px`** (relación `4:3`).
   - Sección eventos (`events-show.webp`): **`800 × 600 px`**.
   - Portada redes (`og-cover.webp`): **`1200 × 630 px`**.
2. Guarda los `.webp` dentro de `/img/` y actualiza las rutas en `PRODUCTS` (`script.js`) e `index.html`.

### Paso 6 — Activar o desactivar secciones `.optional` (2 min)
Si el cliente **únicamente vende juguetería al menudeo/mayoreo** y **no ofrece castillos ni shows**:
1. En `index.html`, agrega el atributo `hidden` a la sección `#eventos`:
   ```html
   <section id="eventos" class="section optional events-section" hidden aria-labelledby="eventos-title">
   ```
2. Opcionalmente elimina el enlace `<a href="#eventos">Eventos</a>` del header, hero y footer.

---

## Verificación rápida antes de entregar al cliente
- Abre el proyecto con un servidor local (por ejemplo `npx serve .` o Live Server).
- Comprueba que el buscador, las pastillas de categoría y el selector `Pieza / Paquete` actualicen precios y agreguen correctamente al carrito.
- Agrega un combo, recarga la página y verifica que el pedido siga guardado (`localStorage`).
- Revisa el botón **"Enviar pedido por WhatsApp"** y el formulario de **"Cotizador Rápido de Eventos"** confirmando que abran `https://wa.me/...` con el número correcto.
- Prueba en vista móvil (~390px) para validar la barra flotante inferior y las barras de scroll ocultas.
