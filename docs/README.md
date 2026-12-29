# Dos Hermanos Mexican — sitio web

Sitio estático (HTML, CSS y JavaScript) listo para publicar. No necesita instalación ni servidor: se abre `index.html` en cualquier navegador.

```
docs/
├── index.html
├── css/styles.css
├── js/main.js
└── assets/images/        ← aquí van tus fotos y tu logo
```

## 1. Imágenes

Guarda los archivos en `docs/assets/images/` con estos nombres exactos:

| Archivo | Uso | Medida recomendada |
| --- | --- | --- |
| `DosHermanosMexCuisineLOGO.png` | Logo del encabezado y del pie de página | Alto 120 px, fondo transparente |
| `hero.jpg` | Foto grande de portada | 2000 × 1200 px |
| `story-1.jpg` | Foto vertical de "Our Story" | 1000 × 1250 px |
| `story-2.jpg` | Foto cuadrada de "Our Story" | 900 × 900 px |
| `gallery-1.jpg` … `gallery-8.jpg` | Galería | 1200 × 900 px |

Notas:

- El logo se usa en dos lugares de `index.html` (encabezado y pie de página); si cambias el nombre del archivo, actualiza ambos `src`.
- Si el logo no aparece, revisa que el nombre sea exacto: `DosHermanosMexCuisineLOGO.png` (respeta mayúsculas).
- Si usas menos de 8 fotos, borra los `<button class="tile ...">` que sobren en la sección `#gallery`.
- Mientras falte una imagen, su espacio se ve como un marco con textura (la portada, como fondo verde); no aparece ningún icono roto.

## 2. Menú (oculto por ahora)

La sección `id="menu"` está comentada en `index.html`, junto con los dos enlaces a ella (el ítem "Menu" del header y el enlace "Explore the menu" de Our Story). Para mostrarla de nuevo, borra los comentarios `<!--` y `-->` que rodean esos bloques.

Cuando la actives, en `index.html`, dentro de la sección `id="menu"`:

- Cada platillo es un bloque `<li class="dish">` con nombre, descripción y precio. Duplica o borra bloques según tu carta.
- Las categorías están en los botones `menu__tab` y en los paneles `panel-tacos`, `panel-burritos`, `panel-fajitas`, `panel-specialties`.

## 3. Botones de orden en línea

Todos los botones de pedido (header, portada, **Order Pickup** y **Order Delivery**) apuntan a:

`https://doshermanosmexicancuisine.onlineordering.io`

Si cambia la plataforma, busca esa URL en `index.html` y reemplázala.

## 4. Redes sociales

El pie de página tiene botones circulares con el icono en verde; al pasar el mouse cada uno toma el color de su red.

- Facebook: `https://www.facebook.com/p/Dos-Hermanos-Mexican-Restaurant-61590679633838/`
- Instagram: `https://www.instagram.com/doshermanosmexicancuisine/`

**TikTok** está preparado pero comentado en `index.html` (el enlace que enviaste era el de Instagram). Cuando tengas la URL de TikTok, pega tu perfil en el `href` y borra los marcadores del comentario que rodea ese `<li>`.

## 5. Textos en inglés y español

Todos los textos visibles están en dos diccionarios al inicio de `js/main.js` (`en` y `es`). El selector EN / ES del encabezado guarda la preferencia del visitante.

El texto del menú (nombres de platillos) es el mismo en ambos idiomas. Si quieres traducir cada platillo, escribe el nombre directamente en el HTML en lugar de usar `data-i18n`.

## 6. Datos de contacto

Dirección, teléfono y horario están escritos en `index.html` (barra superior, bloque de información, sección `#visit` y pie de página). Si cambian, actualiza esas cuatro apariciones.

## 7. Publicar

El sitio funciona en cualquier hosting estático. Con GitHub Pages: activa Pages en el repositorio y elige la carpeta `/docs` como origen.
