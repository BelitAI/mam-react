// Crea un pincel fino cuya punta muestra el color elegido.
function crearCursorPincel(color) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
        <path d="M20.5 2.5 8.5 14.5" fill="none" stroke="#c49a6c" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M8.5 14.5 6.3 16.7" fill="none" stroke="#c6ccd1" stroke-width="3"/>
        <path d="M6.3 16.7 C4.5 17.8 4 20 2 22 C4.7 21.3 6.8 20.3 8 18.3 Z"
            fill="${color}" stroke="#222222" stroke-width="0.6"/>
    </svg>`

    return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 3 29, crosshair`
}

// React llama a esta función cuando ya existe el contenedor del lienzo.
export function crearEstudioMAM(contenedor, alCambiar = () => { }) {
    let colorForma
    let herramienta = 'circulo'
    let dibujando = false
    let lienzo
    const historial = []
    const historialRehacer = []
    let revision = 0
    let siguienteRevision = 0
    let revisionDescargada = 0

    function registrarCambio() {
        revision = ++siguienteRevision
        alCambiar(revision !== revisionDescargada)
    }

    const p = new window.p5((sketch) => {
        function dentroDelLienzo() {
            return sketch.mouseX >= 0 && sketch.mouseX < sketch.width &&
                sketch.mouseY >= 0 && sketch.mouseY < sketch.height
        }

        function dibujarForma() {
            if (!dentroDelLienzo()) return

            sketch.fill(colorForma)
            sketch.noStroke()

            if (herramienta === 'circulo') {
                sketch.circle(sketch.mouseX, sketch.mouseY, 30)
            } else {
                sketch.square(sketch.mouseX - 15, sketch.mouseY - 15, 30)
            }
        }

        sketch.setup = () => {
            lienzo = sketch.createCanvas(1350, 650)
            lienzo.parent(contenedor)
            sketch.background(255)
            colorForma = sketch.color('#000000')
            lienzo.elt.style.cursor = crearCursorPincel('#000000')
        }

        sketch.mousePressed = (evento) => {
            if (evento.target !== sketch.canvas) return
            guardarEstado()
            dibujando = true
            dibujarForma()
            registrarCambio()
            return false
        }

        sketch.mouseDragged = () => {
            if (!dibujando) return

            dibujarForma()
            return false
        }

        sketch.mouseReleased = () => {
            dibujando = false
        }

        sketch.touchStarted = (evento) => {
            if (evento.target !== sketch.canvas) return

            guardarEstado()
            dibujando = true
            dibujarForma()
            registrarCambio()
            return false
        }

        sketch.touchMoved = () => {
            if (!dibujando) return

            dibujarForma()
            return false
        }

        sketch.touchEnded = () => {
            dibujando = false
        }
    })

    // Guarda el lienzo antes de una acción para poder deshacerla.
    function guardarEstado() {
        historial.push({ imagen: p.get(), revision })
        if (historial.length > 10) historial.shift()
        historialRehacer.length = 0
    }

    return {
        seleccionarHerramienta(nuevaHerramienta) {
            herramienta = nuevaHerramienta
        },

        cambiarColor(nuevoColor) {
            colorForma = p.color(nuevoColor)
            lienzo.elt.style.cursor = crearCursorPincel(nuevoColor)
        },

        limpiar() {
            guardarEstado()
            p.background(255)
            registrarCambio()
        },

        deshacer() {
            const anterior = historial.pop()
            if (!anterior) return

            historialRehacer.push({ imagen: p.get(), revision })
            p.background(255)
            p.image(anterior.imagen, 0, 0)
            revision = anterior.revision
            alCambiar(revision !== revisionDescargada)
        },

        rehacer() {
            const siguiente = historialRehacer.pop()
            if (!siguiente) return

            historial.push({ imagen: p.get(), revision })
            if (historial.length > 10) historial.shift()
            p.background(255)
            p.image(siguiente.imagen, 0, 0)
            revision = siguiente.revision
            alCambiar(revision !== revisionDescargada)
        },

        descargar() {
            p.saveCanvas('mam-composicion', 'png')
            revisionDescargada = revision
            alCambiar(false)
        },

        obtenerImagen() {
            return lienzo.elt.toDataURL('image/png')
        },

        marcarGuardada() {
            revisionDescargada = revision
            alCambiar(false)
        },

        destruir() {
            p.remove()
        }
    }
}
