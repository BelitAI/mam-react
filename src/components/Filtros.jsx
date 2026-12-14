import { useEffect, useState } from 'react'
import { obtenerSugerencias } from '../../js/api.js'

export default function Filtros({ alBuscar }) {
    const [artista, setArtista] = useState('')
    const [sugerenciasArtistas, setSugerenciasArtistas] = useState([])
    const [coleccion, setColeccion] = useState('')
    const [sugerenciasObras, setSugerenciasObras] = useState([])

    // Espera un momento antes de consultar la API mientras se escribe.
    useEffect(() => {
        if (!artista.trim()) return

        let ignorar = false

        const temporizador = setTimeout(async () => {
            try {
                const nombres = await obtenerSugerencias(artista, 'artista')
                if (!ignorar) setSugerenciasArtistas(nombres)
            } catch (error) {
                if (!ignorar) {
                    console.error(error)
                    setSugerenciasArtistas([])
                }
            }
        }, 300)

        return () => {
            ignorar = true
            clearTimeout(temporizador)
        }
    }, [artista])

    useEffect(() => {
        if (!coleccion.trim()) return

        let ignorar = false

        const temporizador = setTimeout(async () => {
            try {
                const titulos = await obtenerSugerencias(coleccion, 'obra', artista)
                if (!ignorar) setSugerenciasObras(titulos)
            } catch (error) {
                if (!ignorar) {
                    console.error(error)
                    setSugerenciasObras([])
                }
            }
        }, 300)

        return () => {
            ignorar = true
            clearTimeout(temporizador)
        }
    }, [coleccion, artista])

    function cambiarArtista(event) {
        setArtista(event.target.value)
        setSugerenciasArtistas([])
    }

    function cambiarColeccion(event) {
        setColeccion(event.target.value)
        setSugerenciasObras([])
    }

    function enviarFormulario(event) {
        event.preventDefault()

        const datos = new FormData(event.currentTarget)
        alBuscar(datos.get('artista').trim(), datos.get('coleccion').trim())
    }

    return (
        <form id="formulario-filtros" onSubmit={enviarFormulario} autoComplete="off">
            <label htmlFor="artista">Artista</label>
            <input
                type="search"
                id="artista"
                name="artista"
                placeholder="Nombre del artista"
                value={artista}
                onChange={cambiarArtista}
                list="lista-artistas"
            />
            <datalist id="lista-artistas">
                {sugerenciasArtistas.map(nombre => (
                    <option key={nombre} value={nombre} />
                ))}
            </datalist>

            <label htmlFor="coleccion">Obra o colección</label>
            <input
                type="search"
                id="coleccion"
                name="coleccion"
                placeholder="Título de la obra"
                value={coleccion}
                onChange={cambiarColeccion}
                list="lista-obras"
            />
            <datalist id="lista-obras">
                {sugerenciasObras.map(titulo => (
                    <option key={titulo} value={titulo} />
                ))}
            </datalist>

            <button type="submit">Buscar</button>
        </form>
    )
}
