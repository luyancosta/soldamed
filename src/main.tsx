import './lib/nomeAntigo' // primeiro: leva os registros guardados para o nome novo
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/open-sans'
import './index.css'
import App from './App.tsx'
import { iniciarSync } from './lib/sync'
import { iniciarTema } from './lib/tema'

iniciarTema()
void iniciarSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
