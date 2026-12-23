import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { VitePWA } from 'vite-plugin-pwa'

/** Versão do app (package.json), mostrada no rodapé. Atualizar a cada publicação. */
const versao = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8')).version as string

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(versao) },
  base: './',
  build: {
    rolldownOptions: {
      output: {
        // Conteúdo, bibliotecas e telas em arquivos separados: cada um cabe no cache offline (2 MiB)
        // e só baixa de novo o que mudou. Todos carregam na abertura, então nada falta sem internet.
        codeSplitting: {
          groups: [
            { name: 'bibliotecas', test: /node_modules/, priority: 3 },
            { name: 'referencias', test: /src[\\/]data[\\/]referencias\.json/, priority: 2 },
            { name: 'conteudo', test: /src[\\/]data[\\/]/, priority: 1 },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Plantão + Fácil',
        short_name: 'Plantão+Fácil',
        description: 'Prescrição ilustrada, modo plantão e estudo para internos e médicos.',
        lang: 'pt-BR',
        theme_color: '#1F4D3A',
        background_color: '#FAF6EE',
        display: 'standalone',
        start_url: '.',
        icons: [
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icone-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Fontes vêm do próprio app (woff2), então entram no cache offline junto com o resto.
        globPatterns: ['**/*.{js,css,html,svg,png}', '**/*latin*.woff2'],
      },
    }),
  ],
})
