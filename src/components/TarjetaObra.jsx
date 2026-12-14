import { useState } from 'react'
import { isInFavorites, toggleFavorite } from '../../js/localStorage.js'
import corazonFavorito from '../../assets/img/Heart_favo.png'
import corazonVacio from '../../assets/img/Heart_nofavo.png'

export default function TarjetaObra({ obra, alCambiarFavorito }) {
    // Consulto si esta obra ya estaba guardada para mostrar el corazón correcto.
    const [esFavorito, setEsFavorito] = useState(() => isInFavorites(obra))
    // Reutilizo la función original para guardar o quitar la obra y actualizo el icono.

    function cambiarFavorito() {
        const nuevoEstado = toggleFavorite(obra)
        setEsFavorito(nuevoEstado)

        // Aviso a la página cuando cambia un favorito para que actualice su lista.
        if (alCambiarFavorito) {
            alCambiarFavorito(obra, nuevoEstado)
        }
    }

    return (
        <article className="tarjeta-obra">
            <img src={obra.image} alt={obra.obtenerDescripcion()} />
            <h3>{obra.name}</h3>
            <p>{obra.artist}</p>

            <a href={obra.animation_url} target="_blank" rel="noopener noreferrer">
                Ver obra generativa
            </a>

            <button
                className="boton-favorito"
                type="button"
                onClick={cambiarFavorito}
                aria-label={esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            >
                <img
                    src={esFavorito ? corazonFavorito : corazonVacio}
                    alt=""
                />
            </button>
        </article>
    )
}