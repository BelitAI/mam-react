import { HashRouter, Outlet, Route, Routes } from 'react-router'
import Cabecera from './components/Cabecera.jsx'
import Inicio from './components/Inicio.jsx'
import Explorar from './components/Explorar.jsx'
import MiColeccion from './components/MiColeccion.jsx'
import EstudioCreativo from './components/EstudioCreativo.jsx'
import PiePagina from './components/PiePagina.jsx'

function Disposicion() {
    return (
        <>
            <header><Cabecera /></header>
            <Outlet />
            <footer><PiePagina /></footer>
        </>
    )
}

export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Disposicion />}>
                    <Route index element={<main><Inicio /></main>} />
                    <Route path="explorar" element={<Explorar />} />
                    <Route path="mi-coleccion" element={<MiColeccion />} />
                    <Route path="estudio" element={<EstudioCreativo />} />
                    <Route path="*" element={<main><section><h2>Página no encontrada</h2></section></main>} />
                </Route>
            </Routes>
        </HashRouter>
    )
}