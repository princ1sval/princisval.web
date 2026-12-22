// =========================================================
// Aviso de rolar: a faixa "Veja como um site traz cliente"
// no pé da primeira tela, para ninguém achar que o site
// acaba ali. Some assim que a pessoa rola e volta se ela
// voltar ao topo. O clique nela é com o menu.js, como todo
// link da própria página.
//
// Aqui só se liga e desliga a classe com-aviso no <html>. A
// aparência (e o botão do WhatsApp abrindo espaço) fica no
// components.css.
// =========================================================

// ---------- Ajustes: mude aqui ----------
const SOME_DEPOIS_DE = 10 // px de rolagem
const FOLGA = 8 // px livres, no mínimo, entre os botões da abertura e a faixa

/** Mostra o aviso enquanto a página está no topo. */
export function iniciarAvisoRolar() {
  const aviso = document.querySelector('.aviso-rolar')
  const topo = document.querySelector('.topo')
  const abertura = document.querySelector('.abertura')
  const botoes = document.querySelector('.abertura__botoes')
  if (!aviso || !topo || !abertura || !botoes) return

  // Numa tela baixa demais a faixa cobriria os botões, que são mais importantes
  // que ela: aí ela não aparece. offsetTop e offsetHeight ignoram as animações,
  // então a conta vale mesmo no meio da entrada ou da rolagem.
  const cabe = () => {
    const fimDosBotoes = topo.offsetHeight + abertura.offsetTop + botoes.offsetTop + botoes.offsetHeight
    return fimDosBotoes + FOLGA + aviso.offsetHeight <= window.innerHeight
  }

  const atualizar = () => {
    const mostra = window.scrollY <= SOME_DEPOIS_DE && cabe()
    document.documentElement.classList.toggle('com-aviso', mostra)
  }

  addEventListener('scroll', atualizar, { passive: true })
  addEventListener('resize', atualizar)
  new ResizeObserver(atualizar).observe(abertura) // a altura dos textos muda quando a fonte carrega
}
