
import { useTranslation } from '../context/TranslationContext'

// Importa os ícones da página.
import { History as HistoryIcon, Languages, CalendarDays } from 'lucide-react'

function History() {
  // Recupera os registros compartilhados pelo contexto.
  const { historico } = useTranslation()

  // Converte os códigos dos idiomas em nomes.
  const nomesIdiomas = {
    en: 'Inglês',
    pt: 'Português',
    es: 'Espanhol',
    fr: 'Francês',
    de: 'Alemão',
    ja: 'Japonês',
  }

  // Formata a data para o padrão brasileiro.
  function formatarData(data) {
    return new Date(data).toLocaleString('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
    })
  }

  return (
    <section className="dashboard-content history-page">

      {/* Apresentação da página. */}
      <div className="welcome-section">
        <span className="welcome-label">SUAS ATIVIDADES</span>
        <h2>Histórico de traduções</h2>
        <p>
          Consulte suas traduções realizadas anteriormente.
        </p>
      </div>

      {/* Exibe a quantidade de registros encontrados. */}
      <div className="history-summary">
        <HistoryIcon size={20} />
        
        {/* Ajusta o texto conforme a quantidade de traduções. */}
        <span>
            {historico.length}{' '}
            {historico.length === 1
              ? 'tradução realizada'
              : 'traduções realizadas'}
        </span>
      </div>

      {/* Verifica se existem traduções registradas. */}
      {historico.length === 0 ? (

        // Mensagem apresentada quando o histórico está vazio.
        <div className="empty-history">
          <HistoryIcon size={32} />
          <strong>Nenhuma tradução encontrada</strong>
          <p>
            Suas traduções aparecerão aqui após serem concluídas.
          </p>
        </div>

      ) : (

        // Lista os registros do histórico.
        <div className="history-list">
          {historico.map((registro) => (

            <article className="history-card" key={registro.id}>

              {/* Informações sobre os idiomas. */}
              <div className="history-card-header">
                <span>
                  <Languages size={16} />
                  {nomesIdiomas[registro.idiomaOrigem] || registro.idiomaOrigem}
                  {' → '}
                  {nomesIdiomas[registro.idiomaDestino] || registro.idiomaDestino}
                </span>

                <small>
                  <CalendarDays size={14} />
                  {formatarData(registro.data)}
                </small>
              </div>

              {/* Apresentação dos textos. */}
              <div className="history-card-content">

                <div>
                  <span className="history-label">ORIGINAL</span>
                  <p>{registro.textoOriginal}</p>
                </div>

                <div>
                  <span className="history-label">TRADUÇÃO</span>
                  <p>{registro.textoTraduzido}</p>
                </div>

              </div>

            </article>

          ))}
        </div>
      )}

    </section>
  )
}

export default History
