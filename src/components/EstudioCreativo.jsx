import { useEffect, useRef, useState } from 'react'
import { crearEstudioMAM } from '../../js/estudio.js'

export default function EstudioCreativo() {
    const estudioRef = useRef(null)
    const [herramienta, setHerramienta] = useState('circulo')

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

    // Inicio el lienzo al mostrar el componente y lo retiro al salir.
    useEffect(() => {
        const estudio = crearEstudioMAM('lienzo-estudio')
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

                    <button id="limpiar" type="button" onClick={confirmarLimpieza}>
                        Limpiar
                    </button>

                    <button type="button"
                        onClick={() => estudioRef.current?.descargar()}>
                        Descargar composición
                    </button>
                </div>

                <div id="lienzo-estudio"></div>
            </section>
        </main>
    )
}