import { Obra } from "../clases/Obra.js";
import { Coleccion } from "../clases/Coleccion.js";

const CLAVE_CREACIONES = 'creacionesMAM';

export function obtenerCreaciones() {
    return JSON.parse(localStorage.getItem(CLAVE_CREACIONES) || '[]');
}

export function guardarCreacion(imagen, titulo, artista) {
    const creaciones = obtenerCreaciones();
    const creacion = {
        id: crypto.randomUUID(),
        imagen,
        titulo,
        artista,
        fecha: new Date().toISOString()
    };
    localStorage.setItem(CLAVE_CREACIONES, JSON.stringify([creacion, ...creaciones]));
}

export function eliminarCreacion(id) {
    const creaciones = obtenerCreaciones().filter(creacion => creacion.id !== id);
    localStorage.setItem(CLAVE_CREACIONES, JSON.stringify(creaciones));
    return creaciones;
}

//Recupero los datos guardados y reconstruyo los objetos Obra.
export function getFavoritesFromLocalStorage() {
    const favoritosGuardados = localStorage.getItem("favoritosMAM") || "[]";
    const datos = JSON.parse(favoritosGuardados);

    const favoritos = datos.map(function (dato) {
        return new Obra(dato);
    });

    return favoritos;
}

// Guardo los favoritos en el navegador.
function saveFavoritesToLocalStorage(favoritos) {
    localStorage.setItem("favoritosMAM", JSON.stringify(favoritos));
}

// Compruebo si una obra pertenece a la colección de favoritos.
export function isInFavorites(obra) {
    const coleccion = new Coleccion();

    coleccion.obras = getFavoritesFromLocalStorage();

    return coleccion.contieneObra(obra);
}

// Añado o elimino la obra utilizando la colección.
export function toggleFavorite(obra) {
    const coleccion = new Coleccion();

    coleccion.obras = getFavoritesFromLocalStorage();

    let esFavorito = false;

    if (coleccion.contieneObra(obra)) {
        coleccion.quitarObra(obra);
    } else {
        coleccion.agregarObra(obra);
        esFavorito = true;
    }

    saveFavoritesToLocalStorage(coleccion.obras);

    return esFavorito;
}
