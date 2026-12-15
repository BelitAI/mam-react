# Memoria de MAM en React

## Objetivo

El objetivo ha sido adaptar mi proyecto original MAM — Museo de Arte Mutable, realizado con HTML, CSS y JavaScript, a React, conservando su identidad visual y sus funcionalidades principales.

## Diseño visual

He mantenido la identidad visual del proyecto original, con una estética oscura que da protagonismo a las obras. La interfaz utiliza fondos negros y gris oscuro, texto claro y amarillo como color de acento en botones, enlaces y otros elementos interactivos. También se utiliza magenta para destacar algunos elementos, como el contorno de foco de los botones del estudio.

La paleta principal está definida mediante variables en CSS:

- Negro `#000000`: fondo principal.
- Gris oscuro `#1A1A1A`: superficies como la cabecera y el pie de página.
- Blanco `#F5F5F5`: texto principal.
- Amarillo `#E8FF00`: color de acento para botones y enlaces.
- Magenta `#FF007F`: color de acento complementario.
- Gris `#909090`: texto secundario y bordes.

Para la tipografía he utilizado Arial, con Helvetica y otras fuentes sin serifas como alternativas. El diseño se adapta a pantallas de distintos tamaños: por ejemplo, los controles del estudio se distribuyen en varias filas cuando no hay suficiente espacio.

## Diseño visual

He mantenido la identidad visual del proyecto original, con una estética oscura que da protagonismo a las obras. La interfaz utiliza fondos negros y gris oscuro, texto claro y amarillo como color de acento en botones, enlaces y otros elementos interactivos. También se utiliza magenta para destacar algunos elementos, como el contorno de foco de los botones del estudio.
La paleta principal está definida mediante variables en CSS:
- Negro #000000: fondo principal.
- Gris oscuro #1A1A1A: superficies como la cabecera y el pie de página.
- Blanco #F5F5F5: texto principal.
- Amarillo #E8FF00: color de acento para botones y enlaces.
- Magenta #FF007F: color de acento complementario.
- Gris #909090: texto secundario y bordes.
Para la tipografía he utilizado Arial, con Helvetica y otras fuentes sin serifas como alternativas. El diseño se adapta a pantallas de distintos tamaños: por ejemplo, los controles del estudio se distribuyen en varias filas cuando no hay suficiente espacio.

## Punto de partida

He creado una copia del proyecto original para trabajar sobre ella sin modificarlo. La copia incluye las páginas, estilos, imágenes y scripts de MAM.

El principal reto fue adaptar la estructura y la lógica del proyecto anterior a componentes de React, manteniendo algunas herramientas existentes, como p5.js para el estudio creativo.

## Cambios realizados

### Preparación del proyecto

He instalado React y Vite en la copia. Vite permite ejecutar el proyecto durante el desarrollo. Tras la instalación, comprobé que la portada original seguía funcionando.

### Página de inicio

He adaptado la página de inicio del MAM original a componentes funcionales de React: cabecera, portada, obra de Art Blocks, animación generativa y pie de página. He conservado los textos, enlaces y clases CSS originales. La animación sigue usando mi sketch de p5.js; React la inicia mediante useEffect y la detiene al desmontar el componente. Comprobé en el navegador que la portada mantiene su aspecto y que ambas obras se muestran correctamente.

### Página Explorar

He reutilizado la cabecera y el pie de página de React en Explorar. El componente Explorar obtiene las obras mediante la API original y controla la búsqueda, la carga y la paginación con useState y useEffect. Filtros recoge los criterios de búsqueda, Galeria muestra las obras mediante componentes TarjetaObra, y los favoritos siguen utilizando el localStorage del proyecto original. He comprobado en el navegador la carga de obras, la búsqueda, la paginación y el botón de favoritos.
He añadido sugerencias de artistas y obras mientras se escribe. Cuando hay un artista indicado, las sugerencias de obras se limitan a sus proyectos. He comprobado esta búsqueda en el navegador y he desactivado las sugerencias del historial de Chrome en el formulario.

### Mi colección

He convertido la galería de «Mi colección» en un componente React. Leo los favoritos con la función original de localStorage y los muestro mediante Galeria y TarjetaObra. Al quitar un favorito, su tarjeta desaparece; si la colección queda vacía, aparece un mensaje. He comprobado que los cambios también se reflejan al volver a Explorar.

### Estudio creativo

He convertido el contenido y los cuatro botones originales de estudio.html en el componente EstudioCreativo, conservando los textos y el lienzo. React inicia p5.js al montar el componente y retira el lienzo al desmontarlo. He probado los controles originales y añadido un quinto botón para descargar la composición como PNG. Comprobé que el archivo descargado contiene las figuras creadas.
Después mejoré el diseño de los cinco botones con los colores de MAM. Se distribuyen en varias filas cuando falta espacio y muestran un contorno visible al recibir el foco con el teclado.

He añadido el dibujo arrastrando el ratón sobre un lienzo blanco, con selección de círculo o cuadrado y de color. El cursor muestra un pincel cuya punta cambia al color elegido. Antes de cada trazo o limpieza guardo el estado del lienzo para poder deshacer hasta diez acciones. Limpiar pide confirmación y Deshacer permite recuperar la obra borrada mientras la página siga abierta. He probado los trazos, el cambio de color, la cancelación de la limpieza y la recuperación de la obra.

He añadido Rehacer para recuperar trazos deshechos. También he creado un formulario para guardar cada composición con un título y el nombre del artista. Si falta alguno de los campos, aparece un mensaje junto a él. Las creaciones se guardan en localStorage y se muestran en Mi colección; he comprobado que permanecen al recargar la página. Además, aparece un aviso al intentar salir del estudio con cambios sin guardar ni descargar.

Las obras favoritas y las creaciones se guardan en el navegador. Por eso, la colección no se comparte automáticamente entre dispositivos ni entre la versión local y la página publicada.

### Documentación

He actualizado el README para explicar que esta versión adapta el MAM original a React. He sustituido las instrucciones de Live Server por `npm install` y `npm run dev`, y he actualizado las tecnologías y la organización de archivos. Mantengo las instrucciones de uso de las cuatro páginas.

### Compilación de las cuatro páginas

He configurado Vite para incluir inicio, Explorar, Mi colección y Estudio creativo en la compilación. También he importado el logotipo y los corazones desde los componentes para que Vite encuentre sus imágenes al generar la versión final. La animación de la portada se carga como módulo por el mismo motivo. Ejecuté `npm run build` y comprobé con `npx vite preview` que las cuatro páginas funcionan, se ven las imágenes y puedo buscar, usar favoritos y dibujar.

### Navegación con React Router

He reunido las cuatro vistas en una sola entrada (`index.html`). `App` usa HashRouter para cambiar de vista sin recargar la página. Elegí rutas con `#` para que también funcionen en un alojamiento estático. `Disposicion` mantiene la cabecera y el pie, mientras `Outlet` muestra la vista elegida. Los enlaces del menú y de la portada usan `Link`. Eliminé los tres HTML y los tres archivos de entrada que ya no se utilizaban.

También he añadido una página de «Página no encontrada» para las rutas que no existen.

Árbol de componentes: `App → Disposicion → Cabecera + Outlet + PiePagina`. En `Outlet` aparece `Inicio`, `Explorar`, `MiColeccion` o `EstudioCreativo`. `Explorar` contiene `Filtros` y `Galeria`; `Galeria` muestra las `TarjetaObra`.

```mermaid
graph TD
    App --> Disposicion
    Disposicion --> Cabecera
    Disposicion --> Outlet
    Disposicion --> PiePagina
    Outlet --> Inicio
    Outlet --> Explorar
    Outlet --> MiColeccion
    Outlet --> EstudioCreativo
    Explorar --> Filtros
    Explorar --> Galeria
    MiColeccion --> Galeria
    Galeria --> TarjetaObra
```

| URL | Vista | Datos que utiliza |
| --- | --- | --- |
| `/#/` | Inicio | Animación de p5.js y obra de portada |
| `/#/explorar` | Explorar | Obras de la API de Art Blocks |
| `/#/mi-coleccion` | Mi colección | Favoritos y creaciones de localStorage |
| `/#/estudio` | Estudio creativo | Lienzo de p5.js y herramienta seleccionada |

El estado de búsqueda y paginación vive en `Explorar`, y los campos y sugerencias del buscador, en `Filtros`. `MiColeccion` mantiene las obras favoritas y las creaciones que muestra. `TarjetaObra` controla si cada obra aparece como favorita. En `EstudioCreativo` viven la forma seleccionada, los campos del formulario, los mensajes y el aviso de cambios sin guardar. Las obras favoritas y las creaciones se conservan en `localStorage` del navegador.

### Configuración de la API

He trasladado la URL de la API de Art Blocks a `VITE_ARTBLOCKS_API_URL`. El archivo `.env.example` muestra la configuración necesaria y `.env` queda fuera de Git. Las consultas de obras y sugerencias usan ahora la misma URL desde `js/api.js`. Comprobé que `npm run build` termina y que, tras reiniciar Vite, las obras y la búsqueda funcionan en Explorar.

### Comprobación de calidad

He configurado ESLint para revisar el código de React y JavaScript. Corregí los avisos de los efectos de las sugerencias de búsqueda y comprobé que `npm run lint` y `npm run build` terminan sin errores.

### Despliegue público

He publicado MAM en GitHub Pages: https://belitai.github.io/mam-react/. He configurado Vite y GitHub Actions para comprobar el código, compilar la aplicación y publicar los archivos generados. También he configurado la URL de la API como variable del repositorio.

## Próximos pasos

- Comprobar la aplicación publicada y seguir mejorando la adaptación a móvil.

## Ideas futuras

- Guardar composiciones en una galería personal y permitir publicar las elegidas en el museo, junto a las obras consultadas mediante la API.
- Crear cuentas de usuario para identificar a los autores y conservar sus obras.
- Ampliar el Estudio creativo con herramientas de arte generativo: controles visuales más completos, creación mediante programación con p5.js y opciones de creación asistida por IA.
- Seguir revisando la paginación y el pie de página en distintos tamaños de pantalla.
- Añadir un modo claro y oscuro y un control para aumentar el tamaño del texto.
- Crear un chatbot de ayuda para orientar a quienes visiten el museo.

## Fuentes y recursos

- [React: createRoot](https://es.react.dev/reference/react-dom/client/createRoot): montar componentes en las páginas HTML originales.
- [React: useState](https://es.react.dev/reference/react/useState): gestionar búsqueda, paginación y favoritos.
- [React: useEffect](https://es.react.dev/reference/react/useEffect): cargar obras e iniciar y retirar las animaciones de p5.js.
- [React: useRef](https://es.react.dev/reference/react/useRef): conservar la instancia del Estudio creativo entre interacciones.
- [React: renderizado de listas](https://es.react.dev/learn/rendering-lists): mostrar las tarjetas de obras desde un array.
- [React: responder a eventos](https://es.react.dev/learn/responding-to-events): conectar formularios y botones mediante onClick y onSubmit.
- [Vite: introducción](https://es.vite.dev/guide/): ejecutar el proyecto durante el desarrollo.
- [p5.js: modo instancia](https://p5js.org/reference/p5/p5/): integrar los lienzos con los componentes React.
- [p5.js: saveCanvas](https://p5js.org/es/reference/p5/saveCanvas/): descargar el lienzo del Estudio creativo como PNG.
