// =========================================================
// A esfera: caracteres de código girando atrás da moldura
// Uma esfera de < > / { } ; 0 1 ... gira devagar atrás da janela
// da abertura. Os caracteres perto do mouse acendem em lima; no
// celular, uma luz passeia sozinha. Ao rolar, ela encolhe e some
// junto com a moldura (depth-scroll.js). Não explode.
//
// Cuidados de desempenho (a primeira versão travava a rolagem):
// - o canvas tem só o tamanho da esfera, não o da tela inteira
// - só a metade da frente é desenhada
// - enquanto a página rola, nada é redesenhado: encolher e apagar
//   é trabalho da placa de vídeo (transform e opacity)
// - parada, são 30 quadros por segundo: ela gira tão devagar que
//   anda menos de 1 px por quadro. Com o mouse mexendo, vai no
//   ritmo da tela
// - cada símbolo é desenhado uma vez num "atlas" e depois copiado
// - para com a aba escondida; com movimento reduzido, fica parada
// =========================================================

import { introCortou } from './loader.js'

// ---------- Ajustes: mude aqui ----------
const CARACTERES = ['<', '>', '/', '{', '}', ';', '0', '1', '+', '=', '*', ':', '.']
const PONTOS = 1200 // na esfera inteira; aparece mais ou menos a metade
const PONTOS_CELULAR = 640
const RAIO = 0.65 // em alturas da moldura: passa um pouco dela em cima e embaixo
const DESCE = 0.06 // em alturas da moldura: um pouco abaixo do meio, para sair de trás do menu
const RAIO_CELULAR = 0.6 // em larguras da tela
const LETRA = 13 // px, no computador (acompanha a escala de 80% do site)
const LETRA_CELULAR = 11
const GIRO = 0.06 // radianos por segundo: uma volta a cada ~1min45
const INCLINACAO = -0.38 // inclinada para a frente (radianos)
const PERSPECTIVA = 3.2 // maior = mais "chapada"
const ALCANCE = 130 // raio da luz do mouse, em px
const APAGA = 1.6 // quanto do brilho some por segundo depois que o mouse passa
const TREME = 3 // px que o caractere aceso treme
const TROCA = 0.22 // chance, por quadro, de um caractere aceso trocar de símbolo
const DESCANSO = 160 // ms sem rolar até ela voltar a girar

const TOM_FUNDO = '#1D2423' // nas beiradas
const TOM_FRENTE = '#566260' // no meio, ainda discreto
const LIMA = '#C6F432'
const NIVEIS_TOM = 8
const NIVEIS_LIMA = 7
const TOM_NO_MENU = 1 // acima da moldura ela fica quase apagada, para o menu ser lido com calma

/** Liga a esfera. Chamar depois do iniciarMoldura(): ela usa o tamanho da moldura. */
export function iniciarEsfera() {
  const canvas = document.querySelector('canvas.esfera')
  const moldura = document.querySelector('.moldura')
  if (!canvas || !moldura || !canvas.getContext) return
  const ctx = canvas.getContext('2d')
  const parada = matchMedia('(prefers-reduced-motion: reduce)').matches
  const semMouse = matchMedia('(hover: none)').matches

  let largura = 0
  let altura = 0
  let raio = 0
  let menu = 0 // até onde vai o menu, dentro do canvas
  let letra = 0
  let dpr = 1
  let celular = false
  let pontos = []
  let atlas = null
  let pronta = false
  let angulo = 0
  let relogio = 0
  let luz = null // { x, y } dentro do canvas
  let mexeu = 0 // quando o mouse se mexeu pela última vez

  // ---------- Tamanho: só o necessário para a esfera caber ----------
  function medir() {
    const tela = document.documentElement.clientWidth
    const eraCelular = celular
    celular = !matchMedia('(min-width: 64rem)').matches
    const escala = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1
    letra = (celular ? LETRA_CELULAR : LETRA) * escala
    raio = celular ? Math.min(tela * RAIO_CELULAR, moldura.offsetHeight * RAIO) : moldura.offsetHeight * RAIO

    const lado = 2 * (raio * 1.06 + letra) // a perspectiva aumenta um pouco a esfera
    largura = Math.min(lado, tela) // não passa da tela, para não criar rolagem lateral
    altura = lado
    dpr = Math.min(devicePixelRatio || 1, celular ? 1.5 : 2)
    canvas.width = Math.round(largura * dpr)
    canvas.height = Math.round(altura * dpr)
    canvas.style.width = `${largura}px`
    canvas.style.height = `${altura}px`
    canvas.style.left = `${(tela - largura) / 2}px`
    const topo = moldura.offsetTop + moldura.offsetHeight * (0.5 + DESCE) - altura / 2
    canvas.style.top = `${topo}px`
    menu = moldura.offsetTop - topo

    if (!pontos.length || eraCelular !== celular) pontos = criarPontos(celular ? PONTOS_CELULAR : PONTOS)
    if (!pronta) return // a fonte dos símbolos ainda não chegou
    atlas = montarAtlas()
    desenhar(0)
  }

  // Espalhados por igual na esfera (espiral de Fibonacci)
  function criarPontos(total) {
    const ouro = Math.PI * (3 - Math.sqrt(5))
    return Array.from({ length: total }, (_, i) => {
      const y = 1 - (i / (total - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      return {
        x: Math.cos(ouro * i) * r,
        y,
        z: Math.sin(ouro * i) * r,
        simbolo: Math.floor(Math.random() * CARACTERES.length),
        brilho: 0, // 0 = apagado; 1 = lima forte
      }
    })
  }

  // Todos os símbolos em todas as cores, desenhados uma vez só
  const cores = [
    ...degraus(TOM_FUNDO, TOM_FRENTE, NIVEIS_TOM),
    ...degraus(TOM_FRENTE, LIMA, NIVEIS_LIMA + 1).slice(1),
  ]
  function montarAtlas() {
    const lado = Math.ceil(28 * dpr)
    const folha = document.createElement('canvas')
    folha.width = lado * CARACTERES.length
    folha.height = lado * cores.length
    const f = folha.getContext('2d')
    f.font = `400 ${Math.round(lado * 0.72)}px "JetBrains Mono", ui-monospace, monospace`
    f.textAlign = 'center'
    f.textBaseline = 'middle'
    cores.forEach((cor, linha) => {
      f.fillStyle = cor
      CARACTERES.forEach((c, coluna) => f.fillText(c, coluna * lado + lado / 2, linha * lado + lado / 2))
    })
    return { folha, lado }
  }

  // ---------- Um quadro ----------
  function desenhar(dt) {
    const { folha, lado } = atlas
    const cx = largura / 2
    const cy = altura / 2
    const cg = Math.cos(angulo)
    const sg = Math.sin(angulo)
    const ci = Math.cos(INCLINACAO)
    const si = Math.sin(INCLINACAO)
    // sem mouse, a luz passeia sozinha pela parte de cima
    const foco =
      semMouse && !parada
        ? { x: cx + raio * 0.55 * Math.sin(relogio * 0.31), y: cy - raio * 0.35 + raio * 0.3 * Math.sin(relogio * 0.19 + 1.3) }
        : luz

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, largura, altura)
    for (const p of pontos) {
      const x = p.x * cg + p.z * sg
      const fundo = -p.x * sg + p.z * cg
      const z = p.y * si + fundo * ci // 1 = na frente
      if (z < -0.05) {
        p.brilho = 0
        continue // atrás: não desenha
      }
      const perto = PERSPECTIVA / (PERSPECTIVA - z)
      let sx = cx + x * raio * perto
      let sy = cy + (p.y * ci - fundo * si) * raio * perto

      let alvo = 0
      if (foco) {
        const t = 1 - Math.hypot(sx - foco.x, sy - foco.y) / ALCANCE
        if (t > 0) alvo = t * t * (3 - 2 * t)
      }
      p.brilho = Math.max(alvo, p.brilho - APAGA * dt)

      let cor = Math.min(NIVEIS_TOM - 1, Math.floor(Math.max(0, z) * NIVEIS_TOM))
      if (sy < menu) cor = Math.min(cor, TOM_NO_MENU)
      if (p.brilho > 0.06) {
        cor = NIVEIS_TOM + Math.min(NIVEIS_LIMA - 1, Math.floor(p.brilho * NIVEIS_LIMA))
        sx += (Math.random() - 0.5) * TREME * 2 * p.brilho
        sy += (Math.random() - 0.5) * TREME * 2 * p.brilho
        if (Math.random() < TROCA * p.brilho) p.simbolo = Math.floor(Math.random() * CARACTERES.length)
      }
      const tam = (letra / 0.72) * perto * (1 + p.brilho * 0.25)
      ctx.drawImage(folha, p.simbolo * lado, cor * lado, lado, lado, sx - tam / 2, sy - tam / 2, tam, tam)
    }
  }

  // ---------- O laço: só na primeira tela, com a página parada ----------
  let pedido = 0
  let ultimo = 0
  let descanso = 0
  function quadro(agora) {
    pedido = requestAnimationFrame(quadro)
    const intervalo = agora - mexeu < 400 ? 0 : 1000 / 30
    if (agora - ultimo < intervalo - 2) return
    const dt = Math.min((agora - ultimo) / 1000, 0.1)
    ultimo = agora
    relogio += dt
    angulo += GIRO * dt
    desenhar(dt)
  }
  function parar() {
    cancelAnimationFrame(pedido)
    pedido = 0
  }
  function girar() {
    // no computador a cena fica presa ao rolar: fora do topo, a esfera já sumiu
    const aVista = celular ? canvas.getBoundingClientRect().bottom > 0 : scrollY <= 40
    if (pedido || document.hidden || !aVista) return
    ultimo = performance.now()
    pedido = requestAnimationFrame(quadro)
  }

  const fonte = document.fonts ? document.fonts.load('400 16px "JetBrains Mono"').catch(() => {}) : Promise.resolve()
  // O tamanho sai já, porque o depth-scroll.js precisa dele, e de novo quando as
  // fontes carregam (a moldura muda de altura). O desenho espera a fonte dos símbolos
  medir()
  addEventListener('resize', medir)
  if (document.fonts) document.fonts.ready.then(medir)
  Promise.all([fonte, introCortou()]).then(() => {
    pronta = true
    medir()
    canvas.classList.add('esfera--ativa')
    if (parada) return

    addEventListener(
      'scroll',
      () => {
        parar()
        clearTimeout(descanso)
        descanso = setTimeout(girar, DESCANSO)
      },
      { passive: true },
    )
    document.addEventListener('visibilitychange', () => (document.hidden ? parar() : girar()))
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !pedido) return
      const caixa = canvas.getBoundingClientRect()
      luz = { x: e.clientX - caixa.left, y: e.clientY - caixa.top }
      mexeu = performance.now()
    })
    document.documentElement.addEventListener('pointerleave', () => (luz = null))
    girar()
  })
}

// Cores intermediárias entre duas cores hex, em "total" degraus (inclui as duas pontas)
function degraus(de, ate, total) {
  const a = hexParaRgb(de)
  const b = hexParaRgb(ate)
  return Array.from({ length: total }, (_, i) => {
    const c = a.map((v, k) => Math.round(v + ((b[k] - v) * i) / (total - 1)))
    return `rgb(${c[0]} ${c[1]} ${c[2]})`
  })
}

function hexParaRgb(hex) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
