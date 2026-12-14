import logoMAM from '../../assets/img/logo_favicon.png'
export default function Cabecera() {
    return (
        <>
            <a href="./index.html">
                <img
                    className="logo"
                    src={logoMAM}
                    alt="MAM — Museo de Arte Mutable"
                />
            </a>

            <nav>
                <a href="./index.html#inicio">Inicio</a>
                <a href="./explorar.html">Explorar</a>
                <a href="./favorites.html">Mi colección</a>
                <a href="./estudio.html">Estudio creativo</a>
            </nav>
        </>
    )
}