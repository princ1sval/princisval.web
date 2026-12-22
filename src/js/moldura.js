// =========================================================
// A moldura: a primeira tela dentro de um site
// Uma janela de navegador se abre em volta do título e o endereço
// vai sendo digitado na barra, um tipo de negócio por vez.
// No computador, ao rolar, ela encolhe e vai para o lugar da
// etapa 2 do caminho do cliente, onde o site de exemplo abre
// dentro dela (essa parte é do depth-scroll.js).
// No celular, só rola junto com a página.
//
// Aqui ficam o tamanho dela e a digitação. A aparência está no
// sections.css. Leve de propósito: é um elemento só, sem canvas,
// e a digitação para assim que a pessoa rola ou troca de aba.
// Com movimento reduzido: moldura e endereço parados.
// =========================================================

import { introCortou } from './loader.js'

// ---------- Ajustes: mude aqui ----------
const ENDERECOS = ['suaclinica.com.br', 'seuescritorio.com.br', 'sualoja.com.br', 'seunegocio.com.br']
const FINAL = 'seunegocio.com.br' // o que fica escrito ao rolar: é o endereço do site de exemplo
const DIGITA = 62 // ms por letra
const APAGA = 22 // ms por letra, apagando
const FICA = 2600 // ms com o endereço completo na tela
const ESPERA = 900 // ms entre a moldura abrir e a primeira letra
const PARA_DEPOIS_DE = 40 // px de rolagem que param a digitação

const PROPORCAO = 55.6 / 30 // largura / altura da .janela (caminho.css): encolhe sem deformar
const RESPIRO = 0.14 // espaço embaixo dos botões, em alturas de tela
const RESPIRO_MINIMO = 24 // px
const LARGURA_MAXIMA = 0.94 // da largura da tela
const FOLGA_AVISO = 16 // px entre a moldura e a faixa do aviso de rolar

/** Liga a moldura. Chamar antes do iniciarProfundidade(), que usa o tamanho dela. */
export function iniciarMoldura() {
  const moldura = document.querySelector('.moldura')
  const abertura = document.querySelector('.abertura')
  const botoes = document.querySelector('.abertura__botoes')
  if (!moldura || !abertura || !botoes) return

  // ---------- Tamanho ----------
  // offsetTop e offsetHeight ignoram as animações: a conta vale no meio da rolagem
  const topo = document.querySelector('.topo')
  const aviso = document.querySelector('.aviso-rolar')
  function medir() {
    const fimDosBotoes = abertura.offsetTop + botoes.offsetTop + botoes.offsetHeight
    if (!matchMedia('(min-width: 64rem)').matches) {
      // celular e tablet: a largura vem do CSS
      moldura.style.width = moldura.style.left = ''
      moldura.style.height = `${fimDosBotoes - moldura.offsetTop + RESPIRO_MINIMO}px`
      return
    }
    const minima = fimDosBotoes + RESPIRO_MINIMO
    const maxima = innerHeight - topo.offsetHeight - aviso.offsetHeight - FOLGA_AVISO
    const ideal = Math.max(minima, Math.min(maxima, fimDosBotoes + innerHeight * RESPIRO))
    const tela = document.documentElement.clientWidth
    const largura = Math.min(ideal * PROPORCAO, tela * LARGURA_MAXIMA)
    moldura.style.width = `${largura}px`
    moldura.style.height = `${Math.max(minima, largura / PROPORCAO)}px`
    moldura.style.left = `${(tela - largura) / 2}px`
  }
  medir()
  addEventListener('resize', medir)
  if (document.fonts) document.fonts.ready.then(medir) // a altura dos textos muda quando a fonte carrega

  // ---------- Digitação ----------
  const texto = moldura.querySelector('.moldura__texto')
  texto.textContent = FINAL
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    moldura.classList.add('moldura--aberta')
    return
  }

  let relogio = 0
  let digitando = false
  let qual = 0 // qual endereço
  let letras = 0 // quantas letras dele estão na tela
  let apagando = false

  function passo() {
    const endereco = ENDERECOS[qual]
    let espera = DIGITA
    if (!apagando) {
      letras++
      if (letras === endereco.length) {
        apagando = true
        espera = FICA
      }
    } else {
      letras--
      espera = APAGA
      if (letras === 0) {
        apagando = false
        qual = (qual + 1) % ENDERECOS.length
        espera = DIGITA * 4
      }
    }
    texto.textContent = endereco.slice(0, letras)
    relogio = setTimeout(passo, espera)
  }

  // Só digita na primeira tela e com a aba à vista
  function conferir() {
    const deve = scrollY <= PARA_DEPOIS_DE && !document.hidden
    if (deve === digitando) return
    digitando = deve
    clearTimeout(relogio)
    if (deve) {
      // recomeça apagando o que ficou escrito
      qual = ENDERECOS.indexOf(FINAL)
      letras = FINAL.length
      apagando = true
      relogio = setTimeout(passo, ESPERA)
    } else {
      texto.textContent = FINAL
    }
  }

  introCortou().then(() => {
    moldura.classList.add('moldura--aberta')
    texto.textContent = ''
    digitando = true
    relogio = setTimeout(passo, ESPERA)
    addEventListener('scroll', conferir, { passive: true })
    document.addEventListener('visibilitychange', conferir)
    conferir() // a página pode ter aberto já rolada
  })
}
