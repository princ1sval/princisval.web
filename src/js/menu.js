// =========================================================
// Menu: rolar até a seção em vez de pular
// Vale para todo link da própria página (href="#alguma-coisa"):
// os do menu, o logo, o botão da abertura e os que vierem depois.
//
// Quem anima é o GSAP e não o scroll-behavior: smooth do CSS,
// que atrapalha as partes que o ScrollTrigger prende na tela
// (a abertura e o portfólio).
//
// Com movimento reduzido, nada muda: o link pula, como o
// navegador faz sozinho.
// =========================================================

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ---------- Ajustes: mude aqui ----------
const PX_POR_SEGUNDO = 2000 // velocidade média: seção mais longe demora mais...
const DURACAO_MINIMA = 0.7 // ...mas nunca menos que isto (segundos)
const DURACAO_MAXIMA = 1.8 // ...nem mais que isto
const CURVA = 'power2.inOut' // sai devagar, acelera e chega devagar

// O aviso de rolar leva até o fim do caminho do cliente. No computador ele se
// monta com a rolagem: passa mais devagar, para dar tempo de ver cada etapa
const DURACAO_HISTORIA = 4
const CURVA_HISTORIA = 'power1.inOut'

// Se a pessoa mexer em qualquer um destes no meio do caminho, a rolagem é dela
const INTERROMPEM = ['wheel', 'touchstart', 'pointerdown', 'keydown']

let viagem = null // a rolagem em andamento

/** Liga a rolagem suave nos links da própria página. */
export function iniciarMenu() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0) return
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return // abrir em outra aba etc.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const link = e.target.closest('a[href^="#"]')
    const secao = link && document.getElementById(link.hash.slice(1))
    if (!secao) return

    e.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash) // o "voltar" continua funcionando
    rolarAte(secao)
  })
}

function rolarAte(secao) {
  parar()
  const ponto = { y: window.scrollY }
  const historia = historiaPresa(secao)
  const destino = historia ? historia.end : posicaoDe(secao)
  const duracao = gsap.utils.clamp(DURACAO_MINIMA, DURACAO_MAXIMA, Math.abs(destino - ponto.y) / PX_POR_SEGUNDO)

  viagem = gsap.to(ponto, {
    y: destino,
    duration: historia ? DURACAO_HISTORIA : duracao,
    ease: historia ? CURVA_HISTORIA : CURVA,
    onUpdate: () => window.scrollTo(0, ponto.y),
    onComplete: () => {
      parar()
      focar(secao)
    },
  })
  INTERROMPEM.forEach((tipo) => addEventListener(tipo, parar, { passive: true }))
}

function parar() {
  if (!viagem) return
  viagem.kill()
  viagem = null
  INTERROMPEM.forEach((tipo) => removeEventListener(tipo, parar))
}

// Alvo com data-historia dentro de uma cena presa (o caminho do cliente, no
// computador): só está montado no fim dela, então é lá que a rolagem para.
// Devolve o ScrollTrigger da cena, ou nada se ela não estiver presa (celular).
function historiaPresa(alvo) {
  if (!('historia' in alvo.dataset)) return
  return ScrollTrigger.getAll().find((gatilho) => gatilho.pin && gatilho.pin.contains(alvo))
}

// Onde a página precisa parar para mostrar a seção.
function posicaoDe(secao) {
  // Seção presa pelo ScrollTrigger: mede o espaço que ele reserva para ela
  // (.pin-spacer), porque a seção em si muda de lugar enquanto está presa
  // Respeita o scroll-margin-top do CSS, como o navegador faz no link comum
  const margem = parseFloat(getComputedStyle(secao).scrollMarginTop) || 0
  const topo = (secao.closest('.pin-spacer') || secao).getBoundingClientRect().top + window.scrollY - margem

  // O portfólio fica preso no meio da tela. Parar no topo dele já seria um
  // pouco depois do começo, com a faixa andando: para onde ela começa.
  const presa = ScrollTrigger.getAll().find((gatilho) => gatilho.pin === secao)
  const destino = presa ? Math.min(topo, presa.start) : topo

  return gsap.utils.clamp(0, ScrollTrigger.maxScroll(window), destino)
}

// Teclado e leitor de tela continuam a partir da seção, como no link comum
function focar(secao) {
  if (!secao.hasAttribute('tabindex')) secao.setAttribute('tabindex', '-1')
  secao.focus({ preventScroll: true })
}
