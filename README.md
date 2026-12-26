# Sitio de EduOffline

Sitio estático en HTML, CSS y JavaScript, sin compilación. 

## Ver el sitio
Desde la carpeta del repositorio: `python3 -m http.server 8080` y abre http://localhost:8080. Se publica subiendo estos archivos a cualquier hosting estático.

## Publicación (GitHub Pages, dominio en Namecheap)
- Este repositorio (`luisaguirred/EduOffline-sitio`, rama `main`) es solo el sitio, separado de la plataforma (`luisaguirred/EduOffline`).
- `.github/workflows/pages.yml` publica el sitio en https://eduoffline.com con cada cambio a `main` (Settings → Pages → Source: **GitHub Actions**, Custom domain `eduoffline.com`, Enforce HTTPS). Deja fuera `.github` y este README.
- DNS en Namecheap (Advanced DNS): cuatro `A` para `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) y `CNAME` `www` → `luisaguirred.github.io.`; `www` redirige solo al dominio sin `www`. El reenvío de correo (`MX` y el `TXT` de SPF) está en Mail Settings y no se toca. El certificado HTTPS lo pone GitHub.
- GitHub Pages no permite encabezados propios: la CSP va como `<meta>` en cada página, y no hay forma de impedir que otro sitio muestre este dentro de un marco (`frame-ancestors`/`X-Frame-Options`). La caché la fija GitHub (10 minutos) y comprime con gzip HTML, CSS, JS y el modelo 3D.
- Las capturas y los íconos de los juegos vienen de la plataforma: los íconos son copias de `public/icons/games/` de `EduOffline`.

## Página de versiones (`versiones.html`)
- Muestra cada versión publicada en el repositorio público `luisaguirred/EduOffline-releases`, con sus notas y la descarga de cada plataforma, en inglés (`versiones.html`) y en español (`es/versiones.html`). El código sigue privado en `luisaguirred/EduOffline`.
- La lista no está en el repositorio: al publicar, `.github/scripts/versiones.mjs` la escribe entre `<!-- versiones:inicio -->` y `<!-- versiones:fin -->`. Lo que hay entre esas marcas en el repositorio es el texto para cuando aún no hay versiones.
- **Cuándo se actualiza:** al publicar una versión con `desktop/scripts/publish-release.sh` (repositorio EduOffline), que avisa al sitio; con cada cambio a `main`; y una vez al día por si el aviso falla. GitHub desactiva las tareas diarias de un repositorio sin actividad en 60 días; se reactivan desde la pestaña Actions.
- **Notas en dos idiomas:** en la descripción de la versión, el texto después de `<!-- en -->` va a la página en inglés y el que sigue a `<!-- es -->` a la de español; sin marcas, el mismo texto va a las dos. GitHub convierte el Markdown a HTML. Las imágenes pegadas en las notas no se ven en el sitio (la CSP solo permite imágenes propias).
- **Plataformas:** se reconocen por la extensión del archivo: Windows (`.exe`, `.msi`), macOS (`.dmg`, `.pkg`), Linux (`.AppImage`, `.deb`, `.rpm`); el resto aparece como "Otros archivos". Los `.blockmap` y `latest*.yml` (para las actualizaciones automáticas) no se muestran.
- **Botones de descarga de la portada:** el mismo script llena `#descargar` de `index.html` y `es/index.html` (entre `<!-- descarga:inicio -->` y `<!-- descarga:fin -->`) con un botón por archivo de la versión estable más reciente: Windows, macOS chip Apple, macOS Intel, Linux AppImage y Linux .deb, más el enlace a sus cambios. Sin versiones publicadas, queda "Muy pronto". Los botones descargan directo de GitHub; el código sigue privado.
- **Probar sin GitHub:** `VERSIONES_JSON=ejemplo.json node .github/scripts/versiones.mjs carpeta`, sobre una copia del sitio (el JSON tiene la forma de la API de releases).

## Idiomas (inglés y español)
- **Inglés es el idioma principal**: las páginas de la raíz (`index.html`, `funciones.html`, `privacidad.html`) están en inglés. La versión en español está en `es/`, con los mismos nombres de archivo y los mismos `id` de sección.
- El botón `ES` / `EN` de la barra superior (`.lang`) abre la misma página en el otro idioma y conserva la sección (`#…`) en la que estaba el visitante. Cada página declara su versión en el otro idioma con `<link rel="alternate" hreflang>`.
- Las páginas de `es/` usan `../` para llegar a `assets/`, `vendor/`, CSS y JS (son los mismos archivos para los dos idiomas).
- Los textos que pone JavaScript (`main.js`, `lightbox.js`, `modelo3d.js`) se eligen según `<html lang>`. Los nombres de las partes de la célula vienen en español dentro del `.glb`; su traducción está en `PARTS` de `modelo3d.js`.
- **Al cambiar un texto, cambiarlo en los dos idiomas.** Al subir el `?v=` de CSS/JS, subirlo en las ocho páginas.

## Archivos
- `index.html`: contenido, en orden de secciones (inglés; `es/index.html` en español).
- `styles.css`: colores y tipografías en `:root`, con tema cuaderno (claro) y pizarrón (oscuro).
- `lightbox.js`: amplía las capturas al hacer clic.
- `detalles.js`: despliega la descripción de cada función.
- `funciones.html`: guía detallada de funciones.
- `privacidad.html`: aviso de privacidad del sitio y del programa (enlazado desde el pie de página).
- `versiones.html`: versiones y cambios (ver arriba).
- `tema.js`: aplica el tema guardado antes de pintar la página.
- **Seguridad (CSP):** cada página lleva al inicio de `<head>` un `<meta http-equiv="Content-Security-Policy">` que solo permite archivos del propio sitio (GitHub Pages no permite ponerla como encabezado). Por eso no hay scripts ni estilos en línea (`<script>…</script>`, `<style>`, `style="…"`): todo va en archivos `.js` y `.css`. `'wasm-unsafe-eval'`, `blob:` y `data:` son para el visor 3D; el `sha256` de `style-src` es el estilo que inyecta `vendor/model-viewer.min.js` (si se actualiza ese archivo, la consola del navegador indicará la huella nueva). Si se agrega algo de otro dominio, hay que permitirlo en las ocho páginas y actualizar el aviso de privacidad.
- **Caché del navegador:** los enlaces a `styles.css`, `fuentes.css` y los `.js` (también `tema.js`) llevan `?v=AAAAMMDD…` en las ocho páginas (cuatro en inglés y cuatro en `es/`). Al cambiar alguno de esos archivos, sube ese número en las ocho para que los visitantes no vean la versión vieja.
- `fuentes.css` y `assets/fuentes/`: tipografías servidas desde el propio sitio (Atkinson Hyperlegible, Caveat, Fraunces; licencia OFL). El sitio no hace peticiones a terceros: no volver a agregar Google Fonts ni analítica sin actualizar el aviso.
- `main.js`: efecto de luz (`makeLight`), constelación de la portada (`saberes`), pestañas, tema y regla lateral.

## Efectos del logo
`logo-fx.js` cambia las `<img>` del logo de la barra superior (`.brand`, lee `assets/eduoffline-horizontal.svg`) y del logo grande de la portada (`.wordmark`, lee `assets/eduoffline-logo-lema.svg` y lo envuelve en `.lfx-box`) por el SVG en línea y, cada vez que el cursor entra o se llega con el teclado, muestra un efecto distinto: resplandor, elevación, destello, partículas, trazado luminoso, onda, señal sin conexión, lista de tareas, subrayado de marcador y dos combinaciones. Baraja la lista y no repite ninguno hasta mostrarlos todos. Los estilos están al final de `styles.css` (clases `lfx-*`, colores en `--lfx-*`; el logo grande ajusta grosor del trazado, resplandor, elevación y onda con las variables de `.wordmark .lfx-box`). En pantallas táctiles el efecto aparece 1.5 s al tocar el logo, y el logo grande muestra uno solo la primera vez que aparece en pantalla. El efecto se enciende con la clase `.lfx-on` (mouse encima, foco del teclado o toque). Con `prefers-reduced-motion` solo aparece el resplandor. Si el SVG no se puede leer (por ejemplo, al abrir el archivo sin servidor), se quedan las imágenes sin efecto. Para quitar un efecto, sácalo de `POOL` en `logo-fx.js`.

## Efecto de luz
`makeLight` agrega a cada `[data-light]` tres capas: `.light-core` (bloque), `.light-tail` (estela que llega más tarde) y `.light-glow` (resplandor). Para ajustar el recorrido cambia los `transition` de esas clases, y los colores con `--light-a` y `--light-b`. Cada `.light-item` recibe `--lit` (de 0 a 1) para encenderse cuando la luz pasa cerca.

## Íconos del efecto principal
En la portada, `.float-cards` son enlaces solo con ícono (sin texto visible). Al pasar el mouse o con el teclado aparece la burbuja `.tip` con el nombre y una línea de información; `tl`/`tr` abren la burbuja hacia la derecha o la izquierda y `up` hacia arriba. `data-tab="t-exam"` abre esa pestaña de Funciones (en `main.js`). Los íconos de EduQuiz, EduCard y EduFlip están en `assets/juegos/` (copias de `public/icons/games/` de la plataforma).

## Celular (≤ 820 px)
La barra superior muestra logo, botón de menú (`.menu-btn`, abre el panel `.nav` con la clase `.top.open`) y tema. Los íconos del efecto principal pasan debajo del texto en cuadrícula; el primer toque muestra su información en `#fc-info` con "Ver más" y el segundo abre la sección.

## Video corto de la portada
`#demo` (después de la portada) muestra `assets/videos/demo-en.mp4` o `demo-es.mp4`: 40 s, sin sonido, 1280×720, ~2.3 MB, con portada `demo-*.webp`. Va alojado en el propio sitio (sin YouTube: no hay peticiones a terceros ni cambios a la CSP o al aviso de privacidad). No se descarga hasta que el visitante llega a la sección; se reproduce en bucle solo mientras está en pantalla y se pausa al salir (`main.js`); con "reducir movimiento" no arranca solo. Tiene controles para pausarlo. Se genera en `~/Vídeos/EduOffline-promo/fuentes-v2` con `./render_corto.sh en` y `es` (composición `comp/corto.html`, textos y tiempos en `comp/corto-*.json`); copiar `out/EduOffline-corto-<idioma>.mp4/.webp` aquí como `demo-<idioma>.*`. La interfaz que aparece es la de la demostración en inglés en los dos idiomas; los textos del video sí van en cada idioma.

## Novedades (`#novedades`)
Sección después de `#demo` con el video de novedades de la 1.0 (`assets/videos/novedades-en.mp4` / `novedades-es.mp4`, 81 s, con voz, 1280×720, ~7.5 MB) y una lista de lo nuevo (`.news-list` en `styles.css`). Lleva subtítulos opcionales (`novedades-*.vtt`, sacados de la pista de texto del video original) y portada `novedades-*.webp`. A diferencia de `#demo`, no se reproduce solo: tiene controles y sonido. Origen: `~/Vídeos/EduOffline-promo/EduOffline-1.0-Video3-{EN,ES}-locucion.mp4`, convertido con ffmpeg (`-vf scale=1280:720 -crf 25 -b:a 112k -movflags +faststart`, sin capítulos ni metadatos). Al cambiar el video o la lista, cambiarlo en los dos idiomas.

## Juegos
`#juegos` muestra solo los nombres de los catorce juegos (`.gg-list`, una fila `.gg-row` por juego con `id` = nombre del juego, p. ej. `#eduquiz`). El botón de cada fila (`.gg-btn`, con el ícono `+`) despliega debajo su descripción y su video o captura del celular del alumno (`.gg-item`, en `main.js`, bloque `data-gg`); tocarlo otra vez lo cierra y solo hay uno abierto a la vez. Un enlace a `#eduquiz`, `#educard`, etc. (como los de la portada) abre ese juego. Sin JavaScript se ven todas las descripciones. Las capturas son `assets/capturas/<juego>-alumno.webp` (560×1212, modo claro, datos de demostración). Las descripciones salen de "Juegos - reglas para alumnos.md" del programa.
- **Videos:** EduQuiz, EduFlip, EduCard, EduCatch, EduBlast y EduHoop (y los demás desde 2026-11-16) muestran un video de juego (`assets/videos/<juego>.mp4`, sin sonido y en bucle; su portada `<juego>.webp` es el primer cuadro) en lugar de la captura. Se reproduce al abrir el juego y se pausa al cerrarlo. Son copias de `public/media/game-previews/` del programa. Al hacer el video de otro juego: copiarlo aquí, generar su portada y cambiar su `<img>` por el `<video>` en `index.html` y `es/index.html`. La CSP permite videos del propio sitio (`media-src 'self'`).

## Constelación de la portada
`saberes` dibuja en `<canvas id="saberes">` símbolos de varias materias unidos por trazos, con chispas que viajan entre ellos y encienden el símbolo al llegar. Los símbolos se apartan del cursor y se iluminan cerca de él. Los textos están en `LABELS` y los colores en las variables `--fx-*`. La zona sin símbolos se calcula con el tamaño de `.hero-in`. Se detiene fuera de pantalla y queda fija con `prefers-reduced-motion`.

## Página de funciones
`funciones.html`: cada pestaña del panel de escritorio, el panel del celular, tipos de asignaciones y reactivos, bancos, conversaciones con voz (ElevenLabs), reportes, vista del alumno y panel de la dirección (`#direccion`), con ejemplos de uso. En `index.html`, cada función de las listas se despliega con `detalles.js` (atributo `data-info`). Al agregar funciones al programa, actualizar ambas.

## Guía de instalación
En `#instalacion`, con el Xiaomi AX3000T como ejemplo. Los nombres de menú del router cambian según su firmware: revisarlos con un equipo real antes de publicar.

## Preguntas frecuentes
En `#preguntas`, con `<details>` (sin JavaScript). Linux y macOS se explican dentro de `#instalacion`; hoy su instalación es manual.

## Pendientes
- **Donaciones:** falta el enlace del servicio que elija el maestro.
- **Nombre:** EduOffline (antes EduPlay, registrado en el IMPI). El logo vectorizado está en `assets/eduoffline-*.svg`; el script que lo genera, en `contenido/Marca/`.
- **Capturas:** están en `assets/capturas/`, en modo claro y tomadas de una plataforma de demostración, sin nada de la base real: los alumnos aparecen como "Alumno 01". Muestran la marca EduOffline, así que hay que repetirlas al cambiar el nombre.
- **Contacto:** falta el contacto del proyecto; cuando exista, agregarlo en `privacidad.html` (sección de derechos) y en `PROJECT_CONTACT` de `server/privacy.js`. Revisar la fecha de `privacidad.html` al cambiarlo.
- **Modelo 3D de muestra:** `modelo3d.js` convierte cada `<div class="m3d" data-src="…">` en un visor con la lista de partes (al elegir una se resalta y aparece qué es). Usa `vendor/model-viewer.min.js` (copia del que trae la plataforma) y `assets/modelos/celula-animal.glb` (generado con `contenido/ejemplos/celula-animal/make-cell.js`). Solo se descargan cuando el visor está por aparecer en pantalla. El modelo está cuantizado (`gltf-transform dedup`, `weld`, `quantize` y `prune`: 1.1 MB → 620 KB, sin cambio visible) y no usa Draco ni meshopt, que necesitarían un decodificador de otro sitio.
- Las descripciones de cada organelo están en `modelo3d.js`.

## Tutoriales (`tutoriales.html`, `es/tutoriales.html`)
La lista sale de `tutoriales.json` (bloques y, por video, título, descripción y duración en los dos idiomas); la arma `tutoriales.js`. Los videos, portadas y subtítulos están en otro repositorio, `luisaguirred/EduOffline-tutoriales` (GitHub Pages), para que no pesen en este; `base` en el JSON dice de dónde se cargan. La CSP de esas dos páginas permite `luisaguirred.github.io` en `img-src` y `media-src`, y el aviso de privacidad lo menciona. Para agregar un video: codificarlo con `codificar.sh` de ese repositorio, agregar su entrada aquí y subir los dos. Si se cambia `base` (por ejemplo a `videos.eduoffline.com`), cambiar también la CSP de las dos páginas.
