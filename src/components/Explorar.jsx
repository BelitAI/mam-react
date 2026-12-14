import { useEffect, useState } from 'react'
import { obtenerObras } from '../../js/api.js'
import Filtros from './Filtros.jsx'
import Galeria from './Galeria.jsx'

const CANTIDAD = 12

export default function Explorar() {
    const [obras, setObras] = useState([])
    const [pagina, setPagina] = useState(1)
    const [totalObras, setTotalObras] = useState(0)
    const [filtros, setFiltros] = useState({ artista: '', coleccion: '' })
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')
    const totalPaginas = Math.min(30, Math.ceil(totalObras / CANTIDAD))

    // Pido obras de nuevo cuando cambia la página o se envían otros filtros.
    useEffect(() => {
        let ignorar = false

        async function cargarObras() {
            setCargando(true)
            setError('')

            try {
                const resultado = await obtenerObras(
                    CANTIDAD,
                    (pagina - 1) * CANTIDAD,
                    filtros.artista,
                    filtros.coleccion
                )

                if (ignorar) return

                setObras(resultado.obras)
                if (resultado.total !== null) {
                    setTotalObras(resultado.total)
                }
            } catch (error) {
                if (!ignorar) {
                    setError('No se pudieron cargar las obras. Inténtalo de nuevo.')
                    console.error(error)
                }
            } finally {
                if (!ignorar) setCargando(false)
            }
        }

        cargarObras()

        // Una respuesta anterior no debe reemplazar los resultados de la búsqueda actual.
        return () => {
            ignorar = true
        }
    }, [pagina, filtros])

    function buscar(artista, coleccion) {
        setFiltros({ artista, coleccion })
        setPagina(1)
    }

    function cambiarPagina(nuevaPagina) {
        setPagina(nuevaPagina)
        document.getElementById('explorar').scrollIntoView()
    }

    return (
        <main>
            <section id="explorar">
                <h2>Explora el museo</h2>

                <Filtros alBuscar={buscar} />

                {(cargando || error) && (
                    <div id="cargando" role="status">
                        {cargando && <span className="loader" aria-hidden="true" />}
                        <p>{error || 'Cargando obras…'}</p>
                    </div>
                )}

                {!cargando && !error && <Galeria obras={obras} />}
                {!cargando && !error && obras.length === 0 && (
                    <p>No se han encontrado obras para esta búsqueda.</p>
                )}

                {!cargando && !error && obras.length > 0 && (
                    <div id="paginacion">
                        <button
                            type="button"
                            disabled={pagina === 1}
                            onClick={() => cambiarPagina(pagina - 1)}
                        >
                            Anterior
                        </button>

                        <label htmlFor="elegir-pagina">Página</label>
                        <select
                            id="elegir-pagina"
                            value={pagina}
                            onChange={(evento) => cambiarPagina(Number(evento.target.value))}
                        >
                            {Array.from({ length: totalPaginas }, (_, indice) => (
                                <option key={indice + 1} value={indice + 1}>
                                    {indice + 1}
                                </option>
                            ))}
                        </select>
                        <span>de {totalPaginas}</span>

                        <button
                            type="button"
                            disabled={pagina >= totalPaginas}
                            onClick={() => cambiarPagina(pagina + 1)}
                        >
                            Siguiente
                        </button>
                    </div>
                )}
            </section>
        </main>
    )
}
