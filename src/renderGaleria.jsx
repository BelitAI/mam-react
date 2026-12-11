import { createRoot } from 'react-dom/client'
import Galeria from './components/Galeria.jsx'

// Creo la raíz una sola vez; después actualizo sus tarjetas con cada lista de obras.
const raizGaleria = createRoot(document.getElementById('galeria-react'))

export function renderizarGaleria(obras) {
    raizGaleria.render(<Galeria obras={obras} />)
}