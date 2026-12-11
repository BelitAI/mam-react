import TarjetaObra from './TarjetaObra.jsx'

// Mantengo el contenedor original de la galería y creo una tarjeta React por cada obra.
export default function Galeria({ obras }) {
    return (
        <div id="galeria">
            {obras.map((obra) => (
                <TarjetaObra key={obra.id} obra={obra} />
            ))}
        </div>
    )
}