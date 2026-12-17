
import { useState } from 'react'
// Importa o hook que permite acessar o histórico compartilhado.
import { useTranslation } from '../context/TranslationContext'
// Importa os ícones utilizados na ferramenta.
import {
  Languages,
  ArrowLeftRight,
  Copy,
  Check,
  LoaderCircle,
} from 'lucide-react'

function Translation() {
  // Recupera a função responsável por registrar traduções.
  const { adicionarTraducao } = useTranslation()

  // Armazena o idioma de origem.
  const [idiomaOrigem, setIdiomaOrigem] = useState('en')

  // Armazena o idioma de destino.
  const [idiomaDestino, setIdiomaDestino] = useState('pt')

  // Armazena o texto digitado pelo usuário.
  const [textoOriginal, setTextoOriginal] = useState('')

  // Armazena o resultado da tradução.
  const [textoTraduzido, setTextoTraduzido] = useState('')

  // Controla o estado de carregamento.
  const [carregando, setCarregando] = useState(false)

  // Armazena mensagens de erro.
  const [erro, setErro] = useState('')

  // Controla a mensagem visual de cópia.
  const [copiado, setCopiado] = useState(false)

  // Troca os idiomas de origem e destino.
  function trocarIdiomas() {
    setIdiomaOrigem(idiomaDestino)
    setIdiomaDestino(idiomaOrigem)

    // Limpa os campos e mensagens anteriores.
    setTextoOriginal('')
    setTextoTraduzido('')
    setErro('')
    setCopiado(false)
  }

  // Atualiza o texto digitado pelo usuário.
  function atualizarTexto(evento) {
    setTextoOriginal(evento.target.value)

    // Limpa o resultado anterior quando o texto muda.
    setTextoTraduzido('')
    setErro('')
    setCopiado(false)
  }

  // Envia o texto para a API MyMemory.
  async function prepararTraducao(evento) {
    evento.preventDefault()

    // Evita enviar textos vazios.
    if (!textoOriginal.trim()) {
      setErro('Digite um texto antes de solicitar a tradução.')
      return
    }

    // Mede o tamanho real do texto em bytes UTF-8.
    const tamanhoEmBytes = new TextEncoder().encode(textoOriginal).length

    // A API MyMemory aceita no máximo 500 bytes por solicitação.
    if (tamanhoEmBytes > 500) {
      setErro('O texto ultrapassa o limite de 500 bytes desta API. Reduza o conteúdo e tente novamente.')
      return
    }

    // Não permite selecionar o mesmo idioma nos dois campos.
    if (idiomaOrigem === idiomaDestino) {
      setErro('Selecione idiomas diferentes para realizar a tradução.')
      return
    }

    // Inicia o carregamento e limpa mensagens anteriores.
    setCarregando(true)
    setErro('')
    setTextoTraduzido('')
    setCopiado(false)

    try {
      // Organiza os parâmetros que serão enviados para a API.
      const parametros = new URLSearchParams({
        q: textoOriginal,
        langpair: `${idiomaOrigem}|${idiomaDestino}`,
        mt: '1',
      })

      // Realiza a solicitação à API.
      const resposta = await fetch(
        `https://api.mymemory.translated.net/get?${parametros}`
      )

      // Verifica se a comunicação HTTP foi bem-sucedida.
      if (!resposta.ok) {
        throw new Error('Não foi possível acessar o serviço de tradução.')
      }

      // Converte a resposta recebida para JSON.
      const dados = await resposta.json()

      // Verifica se a API informou algum problema.
      if (Number(dados.responseStatus) !== 200 || dados.quotaFinished) {
        throw new Error(
          dados.responseDetails || 'O serviço atingiu seu limite ou não conseguiu traduzir o texto.'
        )
      }

      // Recupera a tradução enviada pela API.
      const resultado = dados.responseData?.translatedText

      // Verifica se existe um resultado válido.
      if (!resultado) {
        throw new Error('A API não retornou uma tradução válida.')
      }

      // Apresenta a tradução na tela.
      setTextoTraduzido(resultado)
      
      // Registra a tradução no histórico compartilhado.
      adicionarTraducao({
        textoOriginal: textoOriginal,
        textoTraduzido: resultado,
        idiomaOrigem: idiomaOrigem,
        idiomaDestino: idiomaDestino,
      })

    } catch (erroTraducao) {
      // Apresenta uma mensagem caso ocorra algum problema.
      setErro(
        erroTraducao.message ||
        'Ocorreu um erro inesperado. Tente novamente.'
      )

    } finally {
      // Finaliza o carregamento independentemente do resultado.
      setCarregando(false)
    }
  }

  // Copia o resultado para a área de transferência.
  async function copiarTraducao() {
    try {
      await navigator.clipboard.writeText(textoTraduzido)

      // Informa visualmente que o texto foi copiado.
      setCopiado(true)

    } catch {
      setErro('Não foi possível copiar o texto. Verifique as permissões do navegador.')
    }
  }

  return (
    <section className="dashboard-content translation-page">

      {/* Apresentação da ferramenta. */}
      <div className="welcome-section">
        <span className="welcome-label">FERRAMENTA DE IDIOMAS</span>
        <h2>Traduza suas palavras</h2>
        <p>
          Traduza textos, frases e expressões entre diferentes idiomas.
        </p>
      </div>

      {/* Formulário principal da tradução. */}
      <form className="translator-card" onSubmit={prepararTraducao}>

        {/* Seleção dos idiomas. */}
        <div className="language-selector">

          <select
            id="idioma-origem"
            name="idiomaOrigem"
            value={idiomaOrigem}
            onChange={(evento) => setIdiomaOrigem(evento.target.value)}
          >
            <option value="en">Inglês</option>
            <option value="pt">Português</option>
            <option value="es">Espanhol</option>
            <option value="fr">Francês</option>
            <option value="de">Alemão</option>
            <option value="ja">Japonês</option>
          </select>

          {/* Botão para inverter os idiomas. */}
          <button
            type="button"
            className="swap-languages"
            onClick={trocarIdiomas}
            aria-label="Trocar idiomas"
          >
            <ArrowLeftRight size={20} />
          </button>

          <select
            id="idioma-destino"
            name="idiomaDestino"
            value={idiomaDestino}
            onChange={(evento) => setIdiomaDestino(evento.target.value)}
          >
            <option value="pt">Português</option>
            <option value="en">Inglês</option>
            <option value="es">Espanhol</option>
            <option value="fr">Francês</option>
            <option value="de">Alemão</option>
            <option value="ja">Japonês</option>
          </select>

        </div>

        {/* Painéis de entrada e resultado. */}
        <div className="translation-panels">

          {/* Campo de texto original. */}
          <div className="translation-panel">
            <label htmlFor="original-text">Texto original</label>

            <textarea
              id="original-text"
              name="textoOriginal"
              placeholder="Digite ou cole seu texto aqui..."
              value={textoOriginal}
              onChange={atualizarTexto}
              maxLength={1000}
            />

            <span className="character-count">
              {textoOriginal.length}/1000 caracteres
            </span>
          </div>

          {/* Painel de resultado da tradução. */}
          <div className="translation-panel result-panel">
            <span className="translation-label">Tradução</span>

            <div
              id="translated-text"
              className="translation-result"
              aria-live="polite"
            >
              {carregando
                ? 'Traduzindo seu texto...'
                : textoTraduzido || 'Sua tradução aparecerá aqui...'}
            </div>

            <div className="result-footer">
              <span className="character-count">
                {textoTraduzido.length} caracteres
              </span>

              {/* Botão de cópia aparece após uma tradução. */}
              {textoTraduzido && (
                <button
                  type="button"
                  className="copy-button"
                  onClick={copiarTraducao}
                  aria-label="Copiar tradução"
                >
                  {copiado ? <Check size={16} /> : <Copy size={16} />}
                  {copiado ? 'Copiado' : 'Copiar'}
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Apresenta mensagens de erro, quando necessário. */}
        {erro && (
          <p className="translation-error" role="alert">
            {erro}
          </p>
        )}

        {/* Área inferior da ferramenta. */}
        <div className="translation-actions">
          <span>
            <Languages size={17} />
            Até 1.000 caracteres na interface
          </span>

          <button
            type="submit"
            className="primary-button"
            disabled={!textoOriginal.trim() || carregando}
          >
            {carregando ? (
              <>
                <LoaderCircle size={17} className="loading-icon" />
                Traduzindo...
              </>
            ) : (
              <>
                Traduzir <span>→</span>
              </>
            )}
          </button>
        </div>

      </form>
    </section>
  )
}

export default Translation
