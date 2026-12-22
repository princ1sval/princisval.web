// =========================================================
// Descubra o site que te ajuda
//
// Três perguntas de clicar. A cada resposta, o site de exemplo ao
// lado muda: a profissão troca o visual inteiro, a origem mostra de
// onde a pessoa vem e cada incômodo vira uma parte do site.
// No fim, o resultado explica como o site ajudaria e o botão abre o
// WhatsApp com as respostas já escritas.
//
// Os textos ficam todos no descubra-dados.js.
// =========================================================

import { ICONES, PROFISSOES, ORIGENS, DORES, MAXIMO_DORES, ORDEM_NO_SITE } from './descubra-dados.js'

// ---------- Ajustes: mude aqui ----------
const WHATSAPP = '5532998214961'
const ESPERA = 420 // ms entre clicar numa caixa e ir para a próxima pergunta (dá tempo de ver o site mudar)
const GUARDAR = 'principio-descubra' // nome usado no sessionStorage

const VAZIO = { passo: 0, profissao: null, outro: '', origem: null, dores: [], nome: '' }

// ---------- Ajudantes ----------

/** Cria um elemento: el('p', { class: 'x' }, 'texto', outroElemento) */
function el(tag, atributos = {}, ...filhos) {
  const no = document.createElement(tag)
  for (const [nome, valor] of Object.entries(atributos)) {
    if (valor === false || valor == null) continue
    if (nome.startsWith('ao')) no.addEventListener(nome.slice(2).toLowerCase(), valor)
    else no.setAttribute(nome, valor === true ? '' : valor)
  }
  no.append(...filhos.filter((f) => f != null && f !== false))
  return no
}

/** Ícone de traço fino */
function icone(nome) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('icone')
  const traco = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  traco.setAttribute('d', ICONES[nome])
  svg.append(traco)
  return svg
}

const achar = (lista, id) => lista.find((item) => item.id === id)

/** "Ateliê da Ana" → "ateliedaana" (para o endereço e o @ de exemplo) */
const semAcento = (texto) =>
  texto
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

// ---------- Respostas guardadas ----------
// Valem só enquanto a aba está aberta: quem vai ao WhatsApp e volta
// encontra o resultado no lugar. Nada sai do aparelho da pessoa.
function lerGuardado() {
  try {
    const lido = JSON.parse(sessionStorage.getItem(GUARDAR)) || {}
    const estado = { ...VAZIO, ...lido }
    estado.dores = (Array.isArray(estado.dores) ? estado.dores : []).filter((id) => achar(DORES, id))
    if (!achar(PROFISSOES, estado.profissao)) return { ...VAZIO, dores: [] }
    if (!achar(ORIGENS, estado.origem)) estado.passo = Math.min(estado.passo, 1)
    if (!estado.dores.length) estado.passo = Math.min(estado.passo, 2)
    return estado
  } catch {
    return { ...VAZIO, dores: [] }
  }
}

function guardar(estado) {
  try {
    sessionStorage.setItem(GUARDAR, JSON.stringify(estado))
  } catch {
    // navegador sem armazenamento: segue sem guardar
  }
}

// =========================================================
// O site de exemplo
// Montado uma vez; depois só trocam textos, cores e quais partes
// aparecem. É uma ilustração: fica escondido dos leitores de tela,
// porque o resultado diz tudo em texto.
// =========================================================
function criarPrevia() {
  const t = {} // os pedaços de texto que mudam

  const marcador = () => el('span', { class: 'previa__marcador mono' })
  const linhas = (n) => el('span', { class: 'mini__linhas' }, ...Array.from({ length: n }, () => el('i')))

  // Uma parte do site: abre e fecha com a altura animada (grid 0fr → 1fr no CSS)
  const partes = {}
  function parte(id, ...conteudo) {
    partes[id] = el('div', { class: `parte parte--${id}`, 'data-parte': id }, el('div', { class: 'parte__dentro' }, el('div', { class: 'parte__miolo' }, ...conteudo), marcador()))
    return partes[id]
  }

  const tres = (classe, montar) => Array.from({ length: 3 }, (_, i) => el('div', { class: classe }, ...montar(i)))

  // ---------- Partes ----------
  t.mostrar = [el('b'), el('span'), el('span'), el('span')]
  const vitrine = [null, null, null]
  t.conhecer = el('b')
  t.sumir = [el('b'), el('span'), el('span'), el('span')]
  t.repetir = [el('span'), el('span'), el('span')]
  t.chamar = el('b')
  t.chamarBotao = el('span', { class: 'mini__botao' }, 'Chamar no WhatsApp')

  parte('mostrar', t.mostrar[0], el('div', { class: 'mini__tres' }, ...tres('mini__foto', (i) => [(vitrine[i] = el('div', { class: 'mini__imagem' })), t.mostrar[i + 1]])))
  parte('conhecer', el('div', { class: 'mini__sobre' }, el('div', { class: 'mini__retrato' }, icone('pessoa')), el('div', {}, t.conhecer, linhas(3))))
  parte('sumir', t.sumir[0], el('div', { class: 'mini__tres' }, ...tres('mini__etapa', (i) => [el('em', {}, String(i + 1)), t.sumir[i + 1]])))
  parte('repetir', el('b', {}, 'Dúvidas'), ...tres('mini__duvida', (i) => [t.repetir[i], el('i', {}, '+')]))
  parte('chamar', t.chamar, t.chamarBotao)

  // ---------- Página ----------
  t.logo = el('b', { class: 'mini__logo' })
  t.titulo = el('strong', { class: 'mini__titulo' })
  t.botao = el('span', { class: 'mini__botao' })
  t.imagem = el('div', { class: 'mini__forma' })
  t.rodape = el('span')
  t.vagas = el('div', { class: 'mini__vagas' }, ...Array.from({ length: MAXIMO_DORES }, () => el('div', { class: 'mini__vaga' }, el('i'))))

  const pagina = el(
    'div',
    { class: 'mini__pagina' },
    el('div', { class: 'mini__menu' }, t.logo, el('span', { class: 'mini__links' }, el('i'), el('i'), el('i'))),
    el('div', { class: 'mini__abertura' }, el('div', { class: 'mini__texto' }, t.titulo, linhas(2), t.botao), t.imagem),
    partes.mostrar,
    partes.conhecer,
    partes.sumir,
    partes.repetir,
    partes.chamar,
    t.vagas,
    el('div', { class: 'mini__rodape' }, t.rodape),
  )

  // ---------- Moldura, de onde a pessoa vem e a mensagem que chega ----------
  t.endereco = el('span', { class: 'previa__endereco' })
  t.entrada = el('span')
  t.buscaNome = el('span')
  t.buscaTitulo = el('b')
  t.buscaEndereco = el('small')
  t.buscaTexto = el('span')
  t.mensagem = el('p')

  const entrada = el('div', { class: 'previa__entrada', 'data-parte': 'origem' }, el('div', { class: 'previa__balao' }, t.entrada, marcador()))
  partes.origem = entrada
  partes.achar = el(
    'div',
    { class: 'previa__busca', 'data-parte': 'achar' },
    el('div', { class: 'previa__busca-dentro' }, el('div', { class: 'previa__busca-caixa' }, el('p', { class: 'previa__pesquisa' }, icone('lupa'), t.buscaNome), el('div', { class: 'previa__achado' }, t.buscaEndereco, t.buscaTitulo, t.buscaTexto), marcador())),
  )
  const flutuante = el('span', { class: 'mini__flutuante' }, icone('conversa'))
  const moldura = el('div', { class: 'previa__moldura' }, el('div', { class: 'previa__barra mono' }, t.endereco), el('div', { class: 'mini' }, pagina, flutuante))
  const recado = el('div', { class: 'previa__recado' }, el('small', {}, 'a mensagem que chega para você'), t.mensagem)

  const trilho = el('div', { class: 'previa__trilho' }, entrada, partes.achar, moldura, recado)
  const janela = el('div', { class: 'previa__janela', 'aria-hidden': 'true' }, trilho)

  let ultimaAberta = null

  /** Leva a janelinha do celular até o pedaço que acabou de mudar */
  function enquadrar(estado) {
    const alvo = estado.passo === 2 && ultimaAberta ? partes[ultimaAberta] : estado.passo === 2 ? entrada : moldura
    const sobra = Math.max(0, trilho.offsetHeight - janela.clientHeight)
    let topo = 0
    for (let no = alvo; no && no !== trilho; no = no.offsetParent) topo += no.offsetTop
    // no celular a janela é baixa; no computador ela não corta nada e a sobra é 0
    trilho.style.setProperty('--sobe', `${-Math.min(sobra, Math.max(0, topo - 12))}px`)
  }

  /** Redesenha o exemplo. "espiar" é a profissão debaixo do mouse, antes do clique. */
  function desenhar(estado, espiar) {
    const p = achar(PROFISSOES, espiar || estado.profissao)
    const pronto = estado.passo === 3
    janela.classList.toggle('previa__janela--vazia', !p)
    janela.classList.toggle('previa__janela--final', pronto)

    const nome = estado.nome.trim() || p?.marca || 'Seu negócio'
    const apelido = semAcento(estado.nome) || 'seunegocio'
    const escrito = p?.id === 'outro' ? estado.outro.trim() : ''
    // "Ateliê da Ana" já diz o ramo: não repete
    const ramo = [escrito || p?.ramo].find((r) => r && !semAcento(nome).includes(semAcento(r)))
    const base = p || achar(PROFISSOES, 'outro')

    // cores e formato
    const cores = p ? p.cores : { fundo: '#121616', texto: '#9AA19E', destaque: '#2E3534', sobre: '#9AA19E', suave: '#1F2525' }
    const pares = { fundo: cores.fundo, texto: cores.texto, destaque: cores.destaque, sobre: cores.sobre, suave: cores.suave, cheia: cores.cheia || cores.fundo, 'sobre-cheia': cores.sobreCheia || cores.texto, forma: cores.forma || cores.suave }
    for (const [chave, valor] of Object.entries(pares)) moldura.style.setProperty(`--mini-${chave}`, valor)
    moldura.dataset.abertura = p?.abertura || 'lado'
    moldura.dataset.forma = p?.forma || 'quadro'
    moldura.classList.toggle('previa__moldura--serifa', Boolean(p?.serifa))

    // textos
    t.endereco.textContent = `${apelido}.com.br`
    t.logo.textContent = nome
    // em "outra coisa", o que a pessoa escreve vira o título do site
    t.titulo.textContent = escrito ? escrito[0].toUpperCase() + escrito.slice(1) : p ? p.site.titulo : 'Seu site começa aqui.'
    t.botao.textContent = p ? p.site.botao : 'Seu botão'
    t.imagem.replaceChildren(icone(p ? p.iconeSite || p.icone : 'casa'))
    t.conhecer.textContent = base.site.conhecer
    base.site.mostrar.forEach((texto, i) => (t.mostrar[i].textContent = texto))
    vitrine.forEach((quadro) => quadro.replaceChildren(icone(base.iconeSite || base.icone)))
    base.site.sumir.forEach((texto, i) => (t.sumir[i].textContent = texto))
    base.site.repetir.forEach((texto, i) => (t.repetir[i].textContent = texto))
    t.chamar.textContent = base.site.chamar
    t.rodape.textContent = [nome, ramo, 'endereço e horário'].filter(Boolean).join(', ')
    t.buscaNome.textContent = nome.toLowerCase()
    t.buscaEndereco.textContent = `${apelido}.com.br`
    t.buscaTitulo.textContent = [nome, ramo].filter(Boolean).join(' | ')
    t.buscaTexto.textContent = t.titulo.textContent
    t.mensagem.textContent = base.mensagem

    // de onde a pessoa vem
    const origem = achar(ORIGENS, estado.origem)
    entrada.classList.toggle('previa__entrada--aberta', Boolean(origem))
    if (origem) t.entrada.textContent = ((!estado.nome.trim() && origem.semNome) || origem.entrada).replace('{indicado}', p?.indicado || 'alguém ótimo').replace('{nome}', nome).replace('{arroba}', `@${apelido}`)

    // partes abertas
    for (const id of ORDEM_NO_SITE) partes[id].classList.toggle('parte--aberta', estado.dores.includes(id))
    ultimaAberta = estado.dores.at(-1) || null
    moldura.classList.toggle('previa__moldura--zap', estado.dores.includes('chamar'))
    ;[...t.vagas.children].forEach((vaga, i) => {
      const ocupadas = estado.dores.filter((id) => id !== 'achar').length
      vaga.classList.toggle('mini__vaga--ocupada', pronto || i < ocupadas)
    })

    // números que ligam cada explicação do resultado ao pedaço do site
    const sequencia = ['origem', ...ORDEM_NO_SITE.filter((id) => estado.dores.includes(id))]
    for (const [id, no] of Object.entries(partes)) no.querySelector('.previa__marcador').textContent = sequencia.indexOf(id) + 1 || ''

    enquadrar(estado)
  }

  /** Acende um pedaço do site (mouse em cima da explicação dele) */
  function acender(id) {
    for (const [chave, no] of Object.entries(partes)) no.classList.toggle('acesa', chave === id)
  }

  // As partes abrem com animação: quando a altura muda, enquadra de novo
  let estadoAtual = VAZIO
  if ('ResizeObserver' in window) new ResizeObserver(() => enquadrar(estadoAtual)).observe(trilho)

  return {
    janela,
    acender,
    desenhar(estado, espiar) {
      estadoAtual = estado
      desenhar(estado, espiar)
    },
  }
}

// =========================================================
// As perguntas e o resultado
// =========================================================

/** Liga o "descubra o site que te ajuda". */
export function iniciarDescubra() {
  const raiz = document.querySelector('[data-descubra]')
  if (!raiz) return

  let estado = lerGuardado()
  let espera = 0
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
  const previa = criarPrevia()

  // ---------- Esqueleto: topo (pergunta), exemplo e corpo (caixas) ----------
  const topo = el('div', { class: 'descubra__topo' })
  const corpo = el('div', { class: 'descubra__corpo' })
  const campoNome = el('input', {
    class: 'campo',
    id: 'descubra-nome',
    type: 'text',
    maxlength: 32,
    autocomplete: 'organization',
    placeholder: 'Nome do seu negócio',
    aoInput: (e) => {
      estado.nome = e.target.value
      guardar(estado)
      previa.desenhar(estado)
      atualizarLink()
    },
  })
  const blocoNome = el('div', { class: 'descubra__nome' }, el('label', { for: 'descubra-nome' }, 'Escreva o nome do seu negócio e veja como fica'), campoNome)
  const ladoPrevia = el('div', { class: 'descubra__previa' }, blocoNome, previa.janela, el('p', { class: 'descubra__aviso' }, 'Site de exemplo. O seu é desenhado com você.'))
  raiz.replaceChildren(topo, ladoPrevia, corpo)
  raiz.classList.add('descubra__app--pronto')

  // ---------- Mudar de passo ----------
  function ir(passo, { rolar = true } = {}) {
    clearTimeout(espera)
    estado.passo = passo
    guardar(estado)
    desenhar()
    if (!rolar) return
    // o foco vai para a pergunta nova: teclado e leitor de tela continuam dali
    topo.querySelector('h3').focus({ preventScroll: true })
    const { top } = raiz.getBoundingClientRect()
    if (top < 0 || top > window.innerHeight * 0.6) raiz.scrollIntoView({ behavior: semMovimento.matches ? 'auto' : 'smooth', block: 'start' })
  }

  function responder(mudanca) {
    Object.assign(estado, mudanca)
    guardar(estado)
    clearTimeout(espera)
    previa.desenhar(estado)
  }

  // ---------- Peças ----------
  const progresso = (n) =>
    el('div', { class: 'descubra__progresso' }, el('span', { class: 'mono' }, `${n + 1} de 3`), el('span', { class: 'descubra__barras', 'aria-hidden': 'true' }, ...[0, 1, 2].map((i) => el('i', { class: i <= n ? 'cheia' : '' }))))

  const pergunta = (n, titulo, detalhe) => topo.replaceChildren(progresso(n), el('h3', { tabindex: '-1' }, titulo), detalhe ? el('p', { class: 'descubra__detalhe' }, detalhe) : '')

  const voltar = () => el('button', { class: 'descubra__voltar', type: 'button', aoClick: () => ir(estado.passo - 1) }, el('span', { 'aria-hidden': 'true' }, '← '), 'Voltar')

  function caixa({ rotulo, detalhe, nomeIcone, marcada, aoClicar, extra = {} }) {
    return el(
      'button',
      { class: 'opcao', type: 'button', 'aria-pressed': String(marcada), aoClick: aoClicar, ...extra },
      nomeIcone && icone(nomeIcone),
      el('span', { class: 'opcao__texto' }, el('b', {}, rotulo), detalhe && el('small', {}, detalhe)),
    )
  }

  const marcar = (grupo, botao) => grupo.querySelectorAll('.opcao').forEach((b) => b.setAttribute('aria-pressed', String(b === botao)))

  // ---------- Pergunta 1 ----------
  function passoProfissao() {
    pergunta(0, 'O que você faz?')
    const grupo = el('div', { class: 'opcoes', role: 'group', 'aria-label': 'O que você faz?' })
    const campo = el('input', {
      class: 'campo',
      id: 'descubra-outro',
      type: 'text',
      maxlength: 40,
      placeholder: 'Ex.: fotografia de casamento',
      aoInput: (e) => responder({ outro: e.target.value }),
    })
    campo.value = estado.outro
    const formulario = el(
      'form',
      {
        class: 'descubra__outro',
        hidden: estado.profissao !== 'outro',
        aoSubmit: (e) => {
          e.preventDefault()
          ir(1)
        },
      },
      el('label', { for: 'descubra-outro' }, 'Conte em poucas palavras o que você faz'),
      el('div', {}, campo, el('button', { class: 'botao', type: 'submit' }, 'Continuar')),
    )
    for (const p of PROFISSOES) {
      const botao = caixa({
        rotulo: p.rotulo,
        nomeIcone: p.icone,
        marcada: estado.profissao === p.id,
        aoClicar: () => {
          responder({ profissao: p.id })
          marcar(grupo, botao)
          formulario.hidden = p.id !== 'outro'
          if (p.id === 'outro') campo.focus()
          else espera = setTimeout(() => ir(1), ESPERA)
        },
        extra: {
          // com mouse, passar por cima já mostra o site daquela profissão
          aoPointerenter: (e) => e.pointerType === 'mouse' && !espera && previa.desenhar(estado, p.id),
          aoPointerleave: (e) => e.pointerType === 'mouse' && !espera && previa.desenhar(estado),
        },
      })
      grupo.append(botao)
    }
    corpo.replaceChildren(grupo, formulario)
  }

  // ---------- Pergunta 2 ----------
  function passoOrigem() {
    pergunta(1, achar(PROFISSOES, estado.profissao).pergunta2, 'Escolha o caminho principal.')
    const grupo = el('div', { class: 'opcoes', role: 'group', 'aria-label': 'De onde vêm seus clientes' })
    for (const o of ORIGENS) {
      const botao = caixa({
        rotulo: o.rotulo,
        marcada: estado.origem === o.id,
        aoClicar: () => {
          responder({ origem: o.id })
          marcar(grupo, botao)
          espera = setTimeout(() => ir(2), ESPERA)
        },
      })
      grupo.append(botao)
    }
    corpo.replaceChildren(grupo, el('div', { class: 'descubra__acoes' }, voltar()))
  }

  // ---------- Pergunta 3 ----------
  function passoDores() {
    pergunta(2, 'O que mais te atrapalha hoje?', `Escolha até ${MAXIMO_DORES}. Cada escolha vira uma parte do seu site.`)
    const grupo = el('div', { class: 'opcoes', role: 'group', 'aria-label': 'O que mais te atrapalha hoje?' })
    const continuar = el('button', { class: 'botao', type: 'button', aoClick: () => ir(3) }, 'Ver como o site me ajuda')
    const recado = el('p', { class: 'descubra__recado', role: 'status' })
    const botoes = DORES.map((d) =>
      caixa({
        rotulo: d.rotulo,
        detalhe: d.detalhe,
        marcada: false,
        aoClicar: () => {
          const tem = estado.dores.includes(d.id)
          if (!tem && estado.dores.length >= MAXIMO_DORES) {
            recado.textContent = `Você já escolheu ${MAXIMO_DORES}. Desmarque uma para trocar.`
            return
          }
          responder({ dores: tem ? estado.dores.filter((id) => id !== d.id) : [...estado.dores, d.id] })
          atualizar()
        },
      }),
    )
    function atualizar() {
      const cheio = estado.dores.length >= MAXIMO_DORES
      botoes.forEach((b, i) => {
        const marcada = estado.dores.includes(DORES[i].id)
        b.setAttribute('aria-pressed', String(marcada))
        b.classList.toggle('opcao--apagada', cheio && !marcada)
      })
      continuar.disabled = estado.dores.length === 0
      recado.textContent = estado.dores.length ? `${estado.dores.length} de ${MAXIMO_DORES} escolhidas` : ''
    }
    grupo.append(...botoes)
    atualizar()
    corpo.replaceChildren(grupo, recado, el('div', { class: 'descubra__acoes' }, voltar(), continuar))
  }

  // ---------- Resultado ----------
  function textoWhatsApp() {
    const p = achar(PROFISSOES, estado.profissao)
    const faz = p.id === 'outro' && estado.outro.trim() ? estado.outro.trim() : p.rotulo
    const nome = estado.nome.trim()
    return [
      'Olá, João! Fiz o "descubra o site que te ajuda" e quero conversar sobre o meu.',
      '',
      `O que eu faço: ${faz}`,
      nome ? `Nome do negócio: ${nome}` : null,
      `Meus clientes chegam: ${achar(ORIGENS, estado.origem).rotulo}`,
      `O que me atrapalha: ${estado.dores.map((id) => achar(DORES, id).rotulo).join('; ')}`,
    ]
      .filter((linha) => linha !== null)
      .join('\n')
  }

  function atualizarLink() {
    const link = corpo.querySelector('.descubra__whatsapp')
    if (!link) return
    const texto = textoWhatsApp()
    link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
    corpo.querySelector('.descubra__mensagem').textContent = texto
  }

  function passoResultado() {
    const p = achar(PROFISSOES, estado.profissao)
    const origem = achar(ORIGENS, estado.origem)
    topo.replaceChildren(el('h3', { tabindex: '-1', class: 'descubra__resposta' }, p.resultado.titulo), el('p', { class: 'descubra__detalhe' }, p.resultado.texto))

    const item = (id, n, queixa, parte, texto) =>
      el(
        'li',
        { class: 'ajuda', aoPointerenter: () => previa.acender(id), aoPointerleave: () => previa.acender(null) },
        el('span', { class: 'ajuda__numero mono', 'aria-hidden': 'true' }, String(n)),
        el('div', {}, el('p', { class: 'ajuda__queixa' }, queixa), el('h4', {}, parte), el('p', {}, texto)),
      )

    const dores = ORDEM_NO_SITE.filter((id) => estado.dores.includes(id)).map((id) => achar(DORES, id))
    corpo.replaceChildren(
      el(
        'ol',
        { class: 'ajudas', role: 'list' },
        item('origem', 1, `Hoje: ${origem.rotulo.charAt(0).toLowerCase()}${origem.rotulo.slice(1)}`, 'A chegada', origem.ajuda),
        ...dores.map((d, i) => item(d.id, i + 2, `Hoje: ${d.rotulo.charAt(0).toLowerCase()}${d.rotulo.slice(1)}`, p.partes?.[d.id] || d.parte, p.ajuda[d.id])),
      ),
      el(
        'div',
        { class: 'descubra__final' },
        el('a', { class: 'botao descubra__whatsapp', target: '_blank', rel: 'noopener' }, 'Conversar sobre o meu site ', el('span', { 'aria-hidden': 'true' }, '→')),
        el('details', {}, el('summary', {}, 'Abre o WhatsApp com suas respostas já escritas. Ver a mensagem'), el('p', { class: 'descubra__mensagem' })),
      ),
      el(
        'div',
        { class: 'descubra__acoes' },
        voltar(),
        el('button', { class: 'descubra__voltar', type: 'button', aoClick: recomecar }, 'Começar de novo'),
      ),
    )
    atualizarLink()
  }

  function recomecar() {
    estado = { ...VAZIO, dores: [] }
    campoNome.value = ''
    ir(0)
  }

  // ---------- Desenha o passo atual ----------
  function desenhar() {
    espera = 0
    raiz.dataset.passo = estado.passo
    blocoNome.hidden = estado.passo !== 3
    ;[passoProfissao, passoOrigem, passoDores, passoResultado][estado.passo]()
    previa.acender(null)
    previa.desenhar(estado)
  }

  campoNome.value = estado.nome
  desenhar()

  // Avisa o CSS enquanto as perguntas estão no pé da tela, onde fica o botão
  // flutuante do WhatsApp (a margem encolhe a área observada para essa faixa)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([alvo]) => document.documentElement.classList.toggle('com-descubra', alvo.isIntersecting), { rootMargin: '-85% 0px 0px' }).observe(raiz)
  }
}
