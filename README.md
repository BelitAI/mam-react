# MAM — Museo de Arte Mutable

Adaptación a React de mi proyecto individual de JavaScript del bootcamp Full Stack con IA.

## Aplicación publicada

Puedes visitar MAM en: https://belitai.github.io/mam-react/

## Descripción

MAM es un museo de arte generativo donde se pueden explorar obras
de Art Blocks, buscar por artista o colección y guardar favoritas.

La portada incluye unas letras MAM animadas con p5.js y una obra
generativa de Art Blocks. También he añadido un estudio creativo
para crear composiciones sencillas con círculos, cuadrados y colores.

## Tecnologías utilizadas

- HTML, CSS y JavaScript.
- React: componentes funcionales y hooks.
- Vite: servidor de desarrollo.
- p5.js: animación de la portada y lienzo del estudio.
- API GraphQL de Art Blocks: consulta de obras.
- localStorage: favoritos guardados en el navegador.
- Git y GitHub: control de versiones.
- React Router: navegación entre las cuatro vistas sin recargar la página.

## Qué se puede hacer

- Consultar obras con su imagen, título y artista.
- Buscar por artista y colección, juntos o por separado.
- Recorrer los resultados de 12 en 12, hasta un máximo de 30 páginas.
- Ver el número de página actual y el total disponible dentro del límite.
- Abrir las obras generativas en otra pestaña.
- Guardar y quitar favoritos pulsando el corazón.
- Consultar los favoritos en Mi colección.
- Crear composiciones en el estudio creativo.

Mientras se consulta la API aparece una animación de carga.
Si la consulta falla, se muestra un mensaje de error.

## Cómo ejecutar el proyecto

1. Clona o descarga el repositorio y abre su carpeta.
2. Instala las dependencias con `npm install`.
3. Copia la configuración de ejemplo con `cp .env.example .env`.
4. Inicia el servidor de desarrollo con `npm run dev`.
5. Abre en el navegador la dirección que aparece en la terminal.

Se necesita Node.js y conexión a internet para consultar Art Blocks, cargar las imágenes y utilizar p5.js.

## Cómo utilizarlo

### Explorar

Escribe el nombre de un artista o de una colección y pulsa Buscar.
Puedes combinar ambos campos. Para volver a los resultados
sin filtros, vacía los dos campos y pulsa Buscar.

Utiliza Anterior y Siguiente para cambiar de página.

### Mi colección

Pulsa el corazón de una obra para guardarla o quitarla.
En Mi colección aparecen las obras guardadas.

Los favoritos se conservan en ese navegador mediante localStorage.
No se comparten entre dispositivos.

### Estudio creativo

Elige una forma y un color, y dibuja sobre el lienzo. Puedes deshacer y rehacer trazos, limpiar el lienzo o descargar la composición como PNG.

Para guardar una obra, escribe su título y el nombre del artista en el formulario y pulsa «Guardar obra». Aparecerá en Mi colección y permanecerá guardada en ese navegador. Si sales con cambios sin guardar ni descargar, aparece un aviso.

## Organización del proyecto

- `index.html`: única página de entrada.
- `src/main.jsx`: monta la aplicación React.
- `src/App.jsx`: define las rutas y el diseño común con cabecera y pie.
- `src/components/`: componentes de las cuatro vistas.
- `css/`: estilos conservados del MAM original.
- `js/`: consulta a la API, favoritos en localStorage y código de p5.js.
- `clases/`: clases `Obra` y `Coleccion` utilizadas por la API y los favoritos.
- `assets/`: imágenes, logo e iconos originales.
- `package.json` y `vite.config.js`: dependencias y configuración para ejecutar React con Vite.
- `memoria.md`: explicación de la adaptación realizada por etapas.

`Coleccion` utiliza composición porque contiene objetos `Obra`.

## Limitaciones y mejoras pendientes

- La consulta inicial y algunas búsquedas pueden tardar.
- Las obras se vuelven a consultar al cambiar de página;
  no se ha añadido caché.
- La adaptación de las obras externas a móvil depende
  del código de cada obra.
- Quedan ajustes de diseño y adaptación a móvil,
  especialmente en el estudio creativo.

## Referencias y ayuda

La primera versión de MAM se inspiró en el proyecto Pokémon trabajado en clase para organizar la API, la paginación y los favoritos. Para adaptarlo a React he consultado la documentación de React, React Router y Vite. He conservado p5.js para la portada y el estudio creativo.

También he utilizado ayuda de IA para resolver dudas y revisar código. He comprobado los cambios ejecutando la aplicación, probando sus funciones en el navegador y compilándola con Vite. Las fuentes concretas están recogidas en `memoria.md`.