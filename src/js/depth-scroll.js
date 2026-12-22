// =========================================================
// Rolagem com profundidade
// No computador, a cena (abertura + caminho do cliente) fica presa
// na tela enquanto a pessoa rola: o título encolhe e sobe, o resto
// da abertura some, a moldura encolhe até virar a janela da etapa 2
// (o site de exemplo abre dentro dela) e o caminho se monta
// embaixo do título, etapa por etapa: a busca no Google sendo
// digitada, o site abrindo e a conversa chegando no WhatsApp.
// Depois a página volta a rolar normal.
// No celular: sem prender a tela, cada desenho só sobe um pouco
// ao entrar na tela (mais leve e não "trava" o dedo).
// Com movimento reduzido: nada, a página rola normal e o caminho
// já aparece montado.
//
// GSAP ScrollTrigger: "scrub" liga a animação à barra de rolagem
// (rolou metade do trecho = animação na metade; rolou para cima,
// ela volta). "pin" prende a cena na tela durante esse trecho.
// =========================================================

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { introCortou } from './loader.js'

gsap.registerPlugin(ScrollTrigger)

// ---------- Ajustes: mude aqui ----------
const DURACAO = 2.1 // quanto se rola com a cena presa, em alturas de tela (2.1 = 210%)
const SUAVE = 1.2 // segundos que a animação leva para alcançar a rolagem (0 = colada nela; mais = mais amortecida)
const TITULO_ESCALA = 0.55 // tamanho final do título
const TITULO_ALTURA = 0.1 // ...mas ele nunca passa desta fração da altura da tela (vale nas telas baixas)
const TITULO_TOPO = 0.07 // onde o título termina: fração da altura da tela, a partir do topo
const CHEGA = 'power2.out' // curva dos desenhos: chegam rápido e pousam devagar

// Quando cada etapa do caminho começa, no tempo da animação (vai de 0 a FIM).
// O título leva de 0 a 1 para encolher.
const BUSCA = 0.25
const SITE = 1.05
const CONVERSA = 1.45
const MOLDURA = 0.9 // a moldura chega no lugar do site antes de ele abrir (tem que ser menor que SITE)
const FIM = 2.25 // um respiro com tudo montado antes de a página voltar a rolar

/** Liga a rolagem com profundidade. */
export function iniciarProfundidade() {
  const cena = document.querySelector('.cena')
  if (!cena) return
  const titulo = cena.querySelector('.abertura h1')
  const resto = cena.querySelectorAll('.abertura > :not(h1)') // pílula, rótulo, subtítulo, botões
  const caminho = cena.querySelector('.caminho')
  const moldura = cena.querySelector('.moldura')
  const parte = (seletor) => caminho.querySelectorAll(seletor)
  const topo = document.querySelector('.topo') // o menu, acima da cena
  const alturaTopo = () => (topo ? topo.offsetHeight : 0)
  const escalaTitulo = () => Math.min(TITULO_ESCALA, (window.innerHeight * TITULO_ALTURA) / titulo.offsetHeight)

  const telas = gsap.matchMedia()

  // ---------- Computador ----------
  telas.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
    cena.classList.add('cena--animada')

    // A cena começa embaixo do menu: sobe o caminho essa altura, para ele
    // ficar no lugar certo da tela quando o menu sair
    gsap.set(caminho, { y: () => -alturaTopo() })

    // A animação começa já na primeira rolada (start: 0 = rolagem zero) e
    // termina depois de DURACAO alturas de tela. O menu fica fora da cena,
    // então ele também é preso (sem ocupar espaço extra: pinSpacing false)
    // para sair com a animação em vez de simplesmente rolar para fora.
    const fim = () => window.innerHeight * DURACAO
    if (topo) ScrollTrigger.create({ trigger: topo, start: 0, end: fim, pin: true, pinSpacing: false })

    const linha = gsap.timeline({
      defaults: { ease: 'none' }, // com scrub, quem dá o ritmo é a rolagem
      scrollTrigger: {
        trigger: cena,
        start: 0,
        end: fim,
        pin: true,
        scrub: SUAVE,
        invalidateOnRefresh: true, // recalcula as posições quando a janela muda de tamanho
      },
    })

    // 1. O menu e o resto da abertura somem primeiro, subindo um pouco
    if (topo) linha.to(topo, { yPercent: -60, autoAlpha: 0, duration: 0.3 }, 0)
    linha.to(resto, { autoAlpha: 0, y: -40, duration: 0.35, stagger: 0.04 }, 0)

    // 2. O título encolhe e sobe até perto do topo
    linha.to(
      titulo,
      {
        scale: escalaTitulo,
        y: () => {
          // distância entre onde o título está e onde ele deve terminar.
          // offsetTop/offsetHeight ignoram a animação (a escala e o y), então a
          // conta dá certo mesmo se a janela mudar de tamanho no meio da rolagem
          const abertura = titulo.offsetParent
          const altura = titulo.offsetHeight
          const alturaFinal = altura * escalaTitulo()
          // (a cena fica logo abaixo do menu, por isso soma a altura dele)
          const centroAgora = alturaTopo() + abertura.offsetTop + titulo.offsetTop + altura / 2
          const centroFinal = window.innerHeight * TITULO_TOPO + alturaFinal / 2
          return centroFinal - centroAgora
        },
        duration: 1,
      },
      0,
    )

    // 3. A moldura encolhe até o lugar exato da janela da etapa 2. O título sai
    // dela por cima, passando pela barra: o endereço apaga nessa hora e volta depois
    const janela = caminho.querySelector('.janela')
    const endereco = moldura.querySelector('.moldura__endereco')
    linha.to(
      moldura,
      {
        x: () => caminho.offsetLeft + janela.offsetLeft - moldura.offsetLeft,
        y: () => caminho.offsetTop + janela.offsetTop - alturaTopo() - moldura.offsetTop,
        scaleX: () => janela.offsetWidth / moldura.offsetWidth,
        scaleY: () => janela.offsetHeight / moldura.offsetHeight,
        duration: MOLDURA,
        ease: 'power1.inOut',
      },
      0,
    )
    // A esfera vai com ela, como se estivesse presa atrás, e apaga no caminho
    const esfera = cena.querySelector('.esfera')
    const centro = (el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 })
    linha.to(
      esfera,
      {
        x: () => caminho.offsetLeft + centro(janela).x - centro(esfera).x,
        y: () => caminho.offsetTop + centro(janela).y - alturaTopo() - centro(esfera).y,
        scale: () => janela.offsetHeight / moldura.offsetHeight,
        duration: MOLDURA,
        ease: 'power1.inOut',
      },
      0,
    )
    linha.fromTo(esfera, { opacity: 1 }, { opacity: 0, duration: 0.55, immediateRender: false }, 0.05)
    linha.to(endereco, { opacity: 0, duration: 0.12 }, 0.12)
    linha.to(endereco, { opacity: 1, duration: 0.12 }, MOLDURA - 0.05)

    // 4. A linha que liga as etapas: chega em cada ponto junto com a etapa dele.
    // Os pontos ficam a 28% e 79% da largura (as posições dos textos no caminho.css)
    linha.from(caminho, { autoAlpha: 0, duration: 0.15 }, BUSCA - 0.05)
    linha.fromTo(caminho, { '--andou': 0 }, { '--andou': 0.28, duration: SITE - BUSCA }, BUSCA + 0.05)
    linha.to(caminho, { '--andou': 0.79, duration: CONVERSA - SITE }, SITE + 0.05)
    linha.to(caminho, { '--andou': 1, duration: 0.4 }, CONVERSA + 0.05)

    // 5. Etapa 1: a busca chega de baixo, a frase é digitada e o site é achado
    linha.from(parte('.etapa:nth-child(1) .etapa__texto'), { autoAlpha: 0, duration: 0.15 }, BUSCA + 0.1)
    linha.from(parte('.busca'), { y: 260, scale: 0.7, autoAlpha: 0, duration: 0.35, ease: CHEGA }, BUSCA)
    linha.fromTo(parte('.busca__texto'), { '--digitado': '0%' }, { '--digitado': '100%', duration: 0.35 }, BUSCA + 0.25)
    linha.from(parte('.busca__achado, .busca__outro'), { y: 14, autoAlpha: 0, duration: 0.12, stagger: 0.05 }, BUSCA + 0.6)

    // 6. Etapa 2: o site abre dentro da moldura, que já está no lugar e some por baixo
    linha.from(parte('.etapa:nth-child(2) .etapa__texto'), { autoAlpha: 0, duration: 0.15 }, SITE + 0.05)
    linha.from(janela, { autoAlpha: 0, duration: 0.3 }, SITE)
    linha.to(moldura, { opacity: 0, duration: 0.05 }, SITE + 0.35)

    // 7. Etapa 3: o celular sobe e as mensagens chegam uma por uma
    linha.from(parte('.etapa:nth-child(3) .etapa__texto'), { autoAlpha: 0, duration: 0.15 }, CONVERSA + 0.1)
    linha.from(parte('.fone'), { y: 360, autoAlpha: 0, duration: 0.35, ease: CHEGA }, CONVERSA)
    linha.from(
      parte('.balao'),
      { scale: 0.6, autoAlpha: 0, transformOrigin: (i) => (i === 1 ? 'right top' : 'left top'), duration: 0.1, stagger: 0.14 },
      CONVERSA + 0.25,
    )

    linha.set({}, {}, FIM) // estica a linha do tempo até o respiro do fim

    // Desfaz tudo se a tela mudar para celular (o matchMedia chama isto)
    return () => cena.classList.remove('cena--animada')
  })

  // ---------- Celular e tablet ----------
  telas.add('(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)', () => {
    // Cada desenho sobe e aparece ao entrar na tela. Os textos ficam parados.
    parte('.busca, .janela, .fone').forEach((desenho) => {
      gsap.from(desenho, {
        y: 60,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: desenho,
          start: 'top bottom', // quando o topo do desenho aparece embaixo da tela...
          end: 'top 65%', // ...até ele subir um terço da tela
          scrub: SUAVE,
        },
      })
    })
  })

  // As medidas mudam quando as fontes carregam e a abertura termina de entrar:
  // recalcula onde a cena começa e termina
  introCortou().then(() => ScrollTrigger.refresh())
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh())
}
