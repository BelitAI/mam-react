import { createRoot } from 'react-dom/client'
import Cabecera from './components/Cabecera.jsx'
import MiColeccion from './components/MiColeccion.jsx'
import PiePagina from './components/PiePagina.jsx'

createRoot(document.getElementById('cabecera-react')).render(<Cabecera />)
createRoot(document.getElementById('coleccion-react')).render(<MiColeccion />)
createRoot(document.getElementById('pie-pagina')).render(<PiePagina />)