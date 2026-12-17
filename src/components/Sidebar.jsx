
import { NavLink } from 'react-router-dom'

// Importa os ícones que serão utilizados no menu.
import {
  House,
  Languages,
  Files,
  History,
  Coins,
  CircleHelp,
  Settings,
} from 'lucide-react'

function Sidebar() {
  // Define as opções do menu e seus respectivos endereços.
  const menuItems = [
    { icon: House, label: 'Início', path: '/' },
    { icon: Languages, label: 'Tradução', path: '/traducao' },
    { icon: Files, label: 'Documentos', path: '/documentos' },
    { icon: History, label: 'Histórico', path: '/historico' },
    { icon: Coins, label: 'Planos de crédito', path: '/planos' },
  ]

  return (
    <aside className="sidebar">
      {/* Identificação da marca. */}
      <div className="sidebar-brand">
        <h2>o.Sensei<span>.</span></h2>
        <p>Conectando palavras, aproximando pessoas.</p>
      </div>

      {/* Navegação principal da plataforma. */}
      <nav className="sidebar-navigation">
        <span className="menu-caption">MENU PRINCIPAL</span>

        {menuItems.map((item) => {
          // Recupera o ícone correspondente à opção atual.
          const Icon = item.icon

          return (
            <NavLink
              to={item.path}
              key={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `menu-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="menu-icon">
                <Icon size={19} />
              </span>

              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Opções adicionais na parte inferior do menu. */}
      <div className="sidebar-footer">
        <NavLink
          to="/ajuda"
          className={({ isActive }) =>
            `menu-item ${isActive ? 'active' : ''}`
          }
        >
          <span className="menu-icon"><CircleHelp size={19} /></span>
          <span>Ajuda</span>
        </NavLink>

        <NavLink
          to="/configuracoes"
          className={({ isActive }) =>
            `menu-item ${isActive ? 'active' : ''}`
          }
        >
          <span className="menu-icon"><Settings size={19} /></span>
          <span>Configurações</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
