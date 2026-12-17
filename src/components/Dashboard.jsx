
function Dashboard() {
  return (
    <section className="dashboard-content">
      {/* Saudação inicial. */}
      <div className="welcome-section">
        <span className="welcome-label">BEM-VINDO AO O.SENSEI</span>
        <h2>Olá! Vamos traduzir hoje?</h2>
        <p>
          Conecte-se com outros idiomas e amplie suas possibilidades
          de comunicação.
        </p>
      </div>

      {/* Cartões com informações resumidas. */}
      <div className="dashboard-cards">

        {/* Cartão de créditos disponíveis. */}
        <article className="dashboard-card">
          <div className="card-icon credits-icon">◇</div>
          <span className="card-label">Créditos disponíveis</span>
          <strong className="card-value">10</strong>
          <span className="card-description">
            Créditos para tradução
          </span>
        </article>

        {/* Cartão de traduções realizadas. */}
        <article className="dashboard-card">
          <div className="card-icon translations-icon">⇄</div>
          <span className="card-label">Traduções realizadas</span>
          <strong className="card-value">0</strong>
          <span className="card-description">
            Sua atividade na plataforma
          </span>
        </article>

        {/* Cartão do plano atual. */}
        <article className="dashboard-card">
          <div className="card-icon plan-icon">☆</div>
          <span className="card-label">Plano atual</span>
          <strong className="card-value plan-value">Gratuito</strong>
          <span className="card-description">
            Conheça nossos planos de crédito
          </span>
        </article>
      </div>

      {/* Área de acesso à ferramenta de tradução. */}
      <div className="translation-section">
        <div>
          <span className="section-label">FERRAMENTA PRINCIPAL</span>
          <h3>Comece uma nova tradução</h3>
          <p>
            Traduza palavras, frases e expressões entre diferentes idiomas.
          </p>
        </div>

        <button type="button" className="primary-button">
          Iniciar tradução <span>→</span>
        </button>
      </div>

      {/* Área reservada para as atividades recentes. */}
      <section className="recent-section">
        <div className="recent-heading">
          <div>
            <h3>Atividades recentes</h3>
            <p>Acompanhe suas últimas traduções.</p>
          </div>

          <a href="#">Ver histórico</a>
        </div>

        {/* Mensagem apresentada quando ainda não existem registros. */}
        <div className="empty-history">
          <span className="empty-history-icon">◷</span>
          <strong>Nenhuma atividade encontrada</strong>
          <p>
            Suas traduções recentes aparecerão nesta área.
          </p>
        </div>
      </section>
    </section>
  )
}

export default Dashboard
