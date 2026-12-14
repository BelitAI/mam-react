import { createHashRouter, Outlet, RouterProvider } from 'react-router'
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

const router = createHashRouter([
    {
        path: '/',
        element: <Disposicion />,
        children: [
            { index: true, element: <main><Inicio /></main> },
            { path: 'explorar', element: <Explorar /> },
            { path: 'mi-coleccion', element: <MiColeccion /> },
            { path: 'estudio', element: <EstudioCreativo /> },
            { path: '*', element: <main><section><h2>Página no encontrada</h2></section></main> },
        ],
    },
])

export default function App() {
    return <RouterProvider router={router} />
}
