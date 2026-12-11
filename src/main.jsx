import { createRoot } from 'react-dom/client'
import Cabecera from './components/Cabecera.jsx'
import PiePagina from './components/PiePagina.jsx'
import ObraPortada from './components/ObraPortada.jsx'
import ArteGenerativo from './components/ArteGenerativo.jsx'

createRoot(document.getElementById('cabecera-react')).render(<Cabecera />)
createRoot(document.getElementById('pie-pagina')).render(<PiePagina />)
createRoot(document.getElementById('obra-portada-react')).render(<ObraPortada />)
createRoot(document.getElementById('arte-generativo')).render(<ArteGenerativo />)