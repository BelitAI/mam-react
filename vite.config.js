import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    input: {
        inicio: resolve(import.meta.dirname, 'index.html'),
        explorar: resolve(import.meta.dirname, 'explorar.html'),
        coleccion: resolve(import.meta.dirname, 'favorites.html'),
        estudio: resolve(import.meta.dirname, 'estudio.html'),
    },
})