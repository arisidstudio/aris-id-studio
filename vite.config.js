import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PROJECTS, SERIES } from './src/site/data.js'

export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    includedRoutes(paths) {
      return [
        ...paths.filter(p => !p.includes(':slug')),
        ...PROJECTS.map(p => `/design/projets/${p.slug}`),
        ...SERIES.map(s => `/photo/series/${s.slug}`),
        '/404',
      ];
    },
  },
})
