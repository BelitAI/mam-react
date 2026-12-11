export default function Filtros({ alBuscar }) {
    function enviarFormulario(event) {
        event.preventDefault()

        // Leo los dos campos originales y envío los criterios a la galería.
        const datos = new FormData(event.currentTarget)
        alBuscar(datos.get('artista').trim(), datos.get('coleccion').trim())
    }

    return (
        <form id="formulario-filtros" onSubmit={enviarFormulario}>
            <label htmlFor="artista">Artista</label>
            <input type="search" id="artista" name="artista" placeholder="Nombre del artista" />

            <label htmlFor="coleccion">Colección</label>
            <input type="search" id="coleccion" name="coleccion" placeholder="Nombre de la colección" />

            <button type="submit">Buscar</button>
        </form>
    )
}