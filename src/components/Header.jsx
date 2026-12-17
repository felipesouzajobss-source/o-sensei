
function Header() {
  return (
    <header className="dashboard-header">
      {/* Identifica a seção atual da plataforma. */}
      <div className="header-title">
        <span className="header-subtitle">ESPAÇO DE TRABALHO</span>
        <h1>Painel inicial</h1>
      </div>

      {/* Área de identificação do usuário. */}
      <div className="header-user">
        <div className="user-avatar">U</div>

        <div className="user-information">
          <strong>Usuário</strong>
          <span>Conta gratuita</span>
        </div>
      </div>
    </header>
  )
}

export default Header
