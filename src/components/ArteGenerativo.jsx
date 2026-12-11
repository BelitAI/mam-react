import { useEffect } from 'react'

export default function ArteGenerativo() {
    useEffect(() => {
        const instancia = window.iniciarSketchMAM()

        return () => instancia.remove()
    }, [])

    return null
}