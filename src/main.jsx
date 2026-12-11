import { createRoot } from 'react-dom/client'
import Cabecera from './components/Cabecera.jsx'
import Inicio from './components/Inicio.jsx'
import PiePagina from './components/PiePagina.jsx'

createRoot(document.getElementById('cabecera-react')).render(<Cabecera />)
createRoot(document.getElementById('inicio-react')).render(<Inicio />)
createRoot(document.getElementById('pie-pagina')).render(<PiePagina />)