import { useEffect, useRef } from 'react'
import { crearEstudioMAM } from '../../js/estudio.js'

export default function EstudioCreativo() {
    const estudioRef = useRef(null)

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
                    <button id="agregar-circulo" type="button"
                        onClick={() => estudioRef.current?.agregarCirculo()}>
                        Añadir círculo
                    </button>
                    <button id="agregar-cuadrado" type="button"
                        onClick={() => estudioRef.current?.agregarCuadrado()}>
                        Añadir cuadrado
                    </button>
                    <button id="cambiar-colores" type="button"
                        onClick={() => estudioRef.current?.cambiarColores()}>
                        Cambiar colores
                    </button>
                    <button id="limpiar" type="button"
                        onClick={() => estudioRef.current?.limpiar()}>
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