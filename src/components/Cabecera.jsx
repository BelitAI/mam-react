import { Link } from 'react-router'
import logoMAM from '../../assets/img/logo_favicon.png'
export default function Cabecera() {
    return (
        <>
            <Link to="/">
                <img
                    className="logo"
                    src={logoMAM}
                    alt="MAM — Museo de Arte Mutable"
                />
            </Link>

            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/explorar">Explorar</Link>
                <Link to="/mi-coleccion">Mi colección</Link>
                <Link to="/estudio">Estudio creativo</Link>
            </nav>
        </>
    )
}