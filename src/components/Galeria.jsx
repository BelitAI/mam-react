import TarjetaObra from './TarjetaObra.jsx'

// Mantengo el contenedor original y creo una tarjeta React por cada obra.
export default function Galeria({ obras, alCambiarFavorito }) {
    return (
        <div id="galeria">
            {obras.map((obra) => (
                <TarjetaObra
                    key={obra.id}
                    obra={obra}
                    alCambiarFavorito={alCambiarFavorito}
                />
            ))}
        </div>
    )
}