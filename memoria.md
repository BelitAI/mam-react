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

He reutilizado la cabecera y el pie de página de React en Explorar. El componente Explorar obtiene las obras mediante la API original y controla la búsqueda, la carga y la paginación con useState y useEffect. Filtros recoge los criterios de búsqueda, Galeria muestra las obras mediante componentes TarjetaObra, y los favoritos siguen utilizando el localStorage del proyecto original. He comprobado en el navegador la carga de obras, la búsqueda, la paginación y el botón de favoritos.

### Mi colección

He convertido la galería de «Mi colección» en un componente React. Leo los favoritos con la función original de localStorage y los muestro mediante Galeria y TarjetaObra. Al quitar un favorito, su tarjeta desaparece; si la colección queda vacía, aparece un mensaje. He comprobado que los cambios también se reflejan al volver a Explorar.

### Estudio creativo

He reutilizado los componentes de cabecera y pie de página de React en `estudio.html`. He mantenido los controles y el lienzo del proyecto original, que todavía funcionan con `js/estudio.js` y p5.js. Comprobé que la página y las figuras se muestran en el navegador.

## Próximos pasos

- Adaptar los controles y el lienzo de Estudio creativo a React conservando el dibujo con p5.js.

## Fuentes y recursos

Anotaré aquí los enlaces que consulte o utilice, indicando para qué me sirvió cada uno.