import { useEffect, useRef, useState } from 'react'
import { useBlocker } from 'react-router'
import { crearEstudioMAM } from '../../js/estudio.js'
import { guardarCreacion } from '../../js/localStorage.js'

export default function EstudioCreativo() {
    const estudioRef = useRef(null)
    const [herramienta, setHerramienta] = useState('circulo')
    const [hayCambios, setHayCambios] = useState(false)
    const [mensaje, setMensaje] = useState('')
    const [titulo, setTitulo] = useState('')
    const [artista, setArtista] = useState('')
    const [errores, setErrores] = useState({})
    const bloqueo = useBlocker(({ currentLocation, nextLocation }) =>
        hayCambios && currentLocation.pathname !== nextLocation.pathname
    )

    useEffect(() => {
        if (bloqueo.state !== 'blocked') return

        if (window.confirm('Tienes cambios sin guardar ni descargar. ¿Quieres salir del estudio?')) {
            bloqueo.proceed()
        } else {
            bloqueo.reset()
        }
    }, [bloqueo])

    useEffect(() => {
        if (!hayCambios) return

        function avisarAlSalir(evento) {
            evento.preventDefault()
            evento.returnValue = ''
        }

        window.addEventListener('beforeunload', avisarAlSalir)
        return () => window.removeEventListener('beforeunload', avisarAlSalir)
    }, [hayCambios])

    function alternarForma() {
        const nuevaForma = herramienta === 'circulo' ? 'cuadrado' : 'circulo'
        estudioRef.current?.seleccionarHerramienta(nuevaForma)
        setHerramienta(nuevaForma)
    }

    function confirmarLimpieza() {
        if (window.confirm('¿Seguro que quieres borrar tu obra? Puedes recuperarla con Deshacer.')) {
            estudioRef.current?.limpiar()
        }
    }

    function guardarObra(evento) {
        evento.preventDefault()
        const nuevosErrores = {}
        if (!titulo.trim()) nuevosErrores.titulo = 'Escribe un título para la obra.'
        if (!artista.trim()) nuevosErrores.artista = 'Escribe el nombre del artista.'
        setErrores(nuevosErrores)
        if (Object.keys(nuevosErrores).length > 0) return

        try {
            guardarCreacion(estudioRef.current.obtenerImagen(), titulo.trim(), artista.trim())
            estudioRef.current.marcarGuardada()
            setMensaje('Obra guardada en Mi colección, en este navegador.')
        } catch {
            setMensaje('No se pudo guardar la obra. Puede que no haya espacio en el navegador; prueba a descargarla.')
        }
    }

    // Inicio el lienzo al mostrar el componente y lo retiro al salir.
    useEffect(() => {
        const estudio = crearEstudioMAM('lienzo-estudio', (cambios) => {
            setHayCambios(cambios)
            if (cambios) setMensaje('')
        })
        estudioRef.current = estudio

        return () => estudio.destruir()
    }, [])

    return (
        <main>
            <section>
                <h2>Estudio creativo</h2>
                <p>Crea una composición con formas y colores.</p>

                <div id="controles-estudio">
                    <button type="button" onClick={alternarForma}>
                        Forma: {herramienta === 'circulo' ? 'círculo' : 'cuadrado'} — elegir
                    </button>
                    <label className="selector-color">
                        Color
                        <input
                            type="color"
                            defaultValue="#000000"
                            onChange={(evento) =>
                                estudioRef.current?.cambiarColor(evento.target.value)
                            }
                        />
                    </label>

                    <button type="button" onClick={() => estudioRef.current?.deshacer()}>
                        Deshacer
                    </button>

                    <button type="button" onClick={() => estudioRef.current?.rehacer()}>
                        Rehacer
                    </button>

                    <button id="limpiar" type="button" onClick={confirmarLimpieza}>
                        Limpiar
                    </button>

                    <button type="button"
                        onClick={() => estudioRef.current?.descargar()}>
                        Descargar composición
                    </button>
                </div>

                <div id="lienzo-estudio"></div>

                <form className="formulario-guardar" onSubmit={guardarObra} noValidate>
                    <h3>Guardar en Mi colección</h3>
                    <label htmlFor="titulo-obra">Título de la obra</label>
                    <input id="titulo-obra" value={titulo} maxLength={100}
                        onChange={(evento) => setTitulo(evento.target.value)}
                        aria-invalid={Boolean(errores.titulo)} aria-describedby={errores.titulo ? 'error-titulo' : undefined} />
                    {errores.titulo && <p id="error-titulo" className="error-campo">{errores.titulo}</p>}

                    <label htmlFor="artista-obra">Nombre del artista</label>
                    <input id="artista-obra" value={artista} maxLength={100}
                        onChange={(evento) => setArtista(evento.target.value)}
                        aria-invalid={Boolean(errores.artista)} aria-describedby={errores.artista ? 'error-artista' : undefined} />
                    {errores.artista && <p id="error-artista" className="error-campo">{errores.artista}</p>}
                    <button type="submit">Guardar obra</button>
                    {mensaje && <p role="status">{mensaje}</p>}
                </form>
            </section>
        </main>
    )
}
