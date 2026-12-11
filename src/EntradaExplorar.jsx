import { createRoot } from 'react-dom/client'
import Cabecera from './components/Cabecera.jsx'
import Explorar from './components/Explorar.jsx'
import PiePagina from './components/PiePagina.jsx'

createRoot(document.getElementById('cabecera-react')).render(<Cabecera />)
createRoot(document.getElementById('explorar-react')).render(<Explorar />)
createRoot(document.getElementById('pie-pagina')).render(<PiePagina />)