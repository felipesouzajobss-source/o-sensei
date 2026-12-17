
// Importa os recursos necessários do React.
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

// Cria um contexto para compartilhar as traduções.
const TranslationContext = createContext(null)

// Componente responsável por disponibilizar os dados.
export function TranslationProvider({ children }) {

  // Recupera o histórico salvo no navegador.
  const [historico, setHistorico] = useState(() => {
    try {
      const dadosSalvos = localStorage.getItem('oSenseiHistorico')

      // Converte os dados armazenados de JSON para JavaScript.
      return dadosSalvos ? JSON.parse(dadosSalvos) : []

    } catch {
      // Retorna uma lista vazia se os dados estiverem inválidos.
      return []
    }
  })

  // Atualiza o armazenamento sempre que o histórico mudar.
  useEffect(() => {
    localStorage.setItem(
      'oSenseiHistorico',
      JSON.stringify(historico)
    )
  }, [historico])

  // Adiciona uma nova tradução ao histórico.
  function adicionarTraducao(traducao) {
    const novoRegistro = {
      id: Date.now(),
      textoOriginal: traducao.textoOriginal,
      textoTraduzido: traducao.textoTraduzido,
      idiomaOrigem: traducao.idiomaOrigem,
      idiomaDestino: traducao.idiomaDestino,
      data: new Date().toISOString(),
    }

    // Mantém as traduções mais recentes no início da lista.
    setHistorico((listaAtual) => [
      novoRegistro,
      ...listaAtual,
    ])
  }

  // Disponibiliza os dados e funções aos componentes.
  return (
    <TranslationContext.Provider
      value={{ historico, adicionarTraducao }}
    >
      {children}
    </TranslationContext.Provider>
  )
}

// Hook personalizado para acessar o contexto.
export function useTranslation() {
  const contexto = useContext(TranslationContext)

  // Evita utilizar o contexto fora do Provider.
  if (!contexto) {
    throw new Error(
      'useTranslation deve ser utilizado dentro de TranslationProvider.'
    )
  }

  return contexto
}
