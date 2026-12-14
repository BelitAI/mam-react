import { useState } from 'react'
import { eliminarCreacion, getFavoritesFromLocalStorage, obtenerCreaciones } from '../../js/localStorage.js'
import Galeria from './Galeria.jsx'

export default function MiColeccion() {
    const [obras, setObras] = useState(getFavoritesFromLocalStorage)
    const [creaciones, setCreaciones] = useState(obtenerCreaciones)

    function borrarCreacion(id) {
        if (window.confirm('¿Quieres eliminar esta creación de tu colección?')) {
            setCreaciones(eliminarCreacion(id))
        }
    }

    function actualizarColeccion(obra, esFavorito) {
        // Si se quita un favorito, retiro su tarjeta de la lista visible.
        if (!esFavorito) {
            setObras((actuales) =>
                actuales.filter((guardada) => guardada.id !== obra.id)
            )
        }
    }

    return (
        <main>
            <section>
                <h2>Mi colección</h2>
                <h3>Mis creaciones</h3>
                {creaciones.length === 0 ? (
                    <p>Todavía no has guardado creaciones.</p>
                ) : (
                    <div className="galeria-creaciones">
                        {creaciones.map(creacion => (
                            <article className="tarjeta-obra" key={creacion.id}>
                                <img src={creacion.imagen} alt={creacion.titulo || 'Creación guardada en el estudio creativo'} />
                                <h3>{creacion.titulo || 'Mi creación'}</h3>
                                {creacion.artista && <p>{creacion.artista}</p>}
                                <button className="boton-eliminar-creacion" type="button" onClick={() => borrarCreacion(creacion.id)}>
                                    Eliminar creación
                                </button>
                            </article>
                        ))}
                    </div>
                )}

                <h3>Obras favoritas</h3>
                {obras.length === 0 ? (
                    <p>Todavía no hay obras favoritas.</p>
                ) : (
                    <Galeria obras={obras} alCambiarFavorito={actualizarColeccion} />
                )}
            </section>
        </main>
    )
}
