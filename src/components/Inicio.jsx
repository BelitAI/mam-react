import { Link } from 'react-router'
import ArteGenerativo from './ArteGenerativo.jsx'
import ObraPortada from './ObraPortada.jsx'

export default function Inicio() {
    return (
        <section id="inicio" className="hero">
            <div className="hero-contenido">
                <p className="hero-etiqueta">
                    Museo experimental de arte generativo
                </p>

                <div className="portada-visual">
                    <div id="arte-generativo" className="hero-arte">
                        <ArteGenerativo />
                    </div>

                    <div className="obra-portada">
                        <ObraPortada />
                    </div>
                </div>

                <h3 className="hero-subtitulo">
                    MUSEO DE ARTE<br />
                    MUTABLE
                </h3>

                <p className="hero-frase">
                    El arte no se contempla.<br />
                    Se transforma.
                </p>

                <Link to="/explorar" className="hero-boton">
                    EXPLORAR EL MUSEO
                </Link>
            </div>
        </section>
    )
}