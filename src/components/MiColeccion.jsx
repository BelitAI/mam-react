import { useState } from 'react'
import { getFavoritesFromLocalStorage } from '../../js/localStorage.js'
import Galeria from './Galeria.jsx'

export default function MiColeccion() {
    const [obras, setObras] = useState(getFavoritesFromLocalStorage)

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
                {obras.length === 0 ? (
                    <p>Todavía no hay obras favoritas.</p>
                ) : (
                    <Galeria obras={obras} alCambiarFavorito={actualizarColeccion} />
                )}
            </section>
        </main>
    )
}