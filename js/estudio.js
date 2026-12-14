// React llama a esta función cuando ya existe el contenedor del lienzo.
export function crearEstudioMAM(contenedor) {
    let colorForma

    const p = new window.p5((sketch) => {
        sketch.setup = () => {
            const lienzo = sketch.createCanvas(1350, 650)
            lienzo.parent(contenedor)
            sketch.background(30)
            colorForma = sketch.color(232, 255, 0)
        }
    })

    return {
        agregarCirculo() {
            p.fill(colorForma)
            p.noStroke()
            p.circle(p.random(p.width), p.random(p.height), 60)
        },

        agregarCuadrado() {
            p.fill(colorForma)
            p.noStroke()
            p.square(p.random(p.width - 60), p.random(p.height - 60), 60)
        },

        cambiarColores() {
            colorForma = p.color(p.random(255), p.random(255), p.random(255))
        },

        limpiar() {
            p.background(30)
        },

        descargar() {
            p.saveCanvas('mam-composicion', 'png')
        },

        destruir() {
            p.remove()
        }
    }
}