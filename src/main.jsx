
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Controla a navegação entre as páginas.
import { BrowserRouter } from 'react-router-dom'

// Disponibiliza o histórico de traduções para os componentes.
import { TranslationProvider } from './context/TranslationContext'

// Importa os estilos globais.
import './index.css'

// Importa o componente principal.
import App from './App.jsx'

// Inicializa a aplicação React.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Gerencia as informações compartilhadas da plataforma. */}
    <TranslationProvider>

      {/* Controla a navegação entre as páginas. */}
      <BrowserRouter>
        <App />
      </BrowserRouter>

    </TranslationProvider>
  </StrictMode>,
)
