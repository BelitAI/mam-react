# Memoria de MAM en React

## Objetivo

Adaptar mi proyecto original MAM — Museo de Arte Mutable, realizado con HTML, CSS y JavaScript, a React. Conservaré su contenido, diseño y obras mientras cambio poco a poco la forma de organizar y ejecutar el código.

## Punto de partida

He creado una copia del proyecto original para trabajar sobre ella sin modificarlo. La copia incluye las páginas, estilos, imágenes y scripts de MAM.

## Cambios realizados

### Preparación del proyecto

He instalado React y Vite en la copia. Vite permite ejecutar el proyecto durante el desarrollo. Tras la instalación, comprobé que la portada original seguía funcionando.

### Página de inicio

He adaptado la página de inicio del MAM original a componentes funcionales de React: cabecera, portada, obra de Art Blocks, animación generativa y pie de página. He conservado los textos, enlaces y clases CSS originales. La animación sigue usando mi sketch de p5.js; React la inicia mediante useEffect y la detiene al desmontar el componente. Comprobé en el navegador que la portada mantiene su aspecto y que ambas obras se muestran correctamente.

### Página Explorar

He reutilizado los componentes de React de cabecera y pie de página en `explorar.html`. También he convertido las tarjetas en los componentes `Galeria` y `TarjetaObra`. El JavaScript original sigue obteniendo las obras y controlando los filtros y la paginación; ahora pasa los resultados a React para mostrarlos. El botón de favoritos reutiliza las funciones originales de `localStorage`, mientras `useState` actualiza el corazón.

## Próximos pasos

- Pasar la carga de obras, los filtros y la paginación de Explorar a React.
- Adaptar «Mi colección» y guardar las obras elegidas en `localStorage`.

## Fuentes y recursos

Anotaré aquí los enlaces que consulte o utilice, indicando para qué me sirvió cada uno.