// Importa a página de histórico.
import History from './components/History'

// Importa os recursos necessários para configurar as rotas.
import { Routes, Route, Link } from 'react-router-dom'

// Importa os componentes que formam o layout.
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
// Importa a ferramenta de tradução.
import Translation from './components/Translation'

// Importa os estilos da aplicação.
import './App.css'

// Componente temporário para páginas que ainda serão desenvolvidas.
function PaginaEmConstrucao({ titulo }) {
  return (
    <section className="dashboard-content">
      <div className="welcome-section">
        <span className="welcome-label">ESPAÇO DE TRABALHO</span>
        <h2>{titulo}</h2>
        <p>
          Esta área está sendo preparada para receber novos recursos
          do o.Sensei.
        </p>
      </div>
    </section>
  )
}

// Componente apresentado quando o endereço não existe.
function PaginaNaoEncontrada() {
  return (
    <section className="dashboard-content">
      <div className="welcome-section">
        <span className="welcome-label">ERRO 404</span>
        <h2>Página não encontrada</h2>
        <p>O endereço que você tentou acessar não existe.</p>

        {/* Link para retornar ao painel inicial. */}
        <Link to="/" className="primary-button">
          Voltar ao início
        </Link>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app-layout">
      {/* Menu lateral compartilhado entre todas as páginas. */}
      <Sidebar />

      <main className="main-area">
        {/* Cabeçalho compartilhado entre todas as páginas. */}
        <Header />

        {/* O React Router exibe o conteúdo conforme o endereço. */}
        <Routes>
          <Route path="/" element={<Dashboard />} />

          {/* Exibe a ferramenta de tradução. */}
          <Route path="/traducao" element={<Translation />} />

          <Route
            path="/documentos"
            element={<PaginaEmConstrucao titulo="Documentos" />}
          />

          {/* Exibe o histórico de traduções realizadas. */}
          <Route path="/historico" element={<History />} />

          <Route
            path="/planos"
            element={<PaginaEmConstrucao titulo="Planos de crédito" />}
          />

          <Route
            path="/ajuda"
            element={<PaginaEmConstrucao titulo="Ajuda" />}
          />

          <Route
            path="/configuracoes"
            element={<PaginaEmConstrucao titulo="Configurações" />}
          />

          {/* Qualquer endereço não cadastrado exibe a página 404. */}
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
