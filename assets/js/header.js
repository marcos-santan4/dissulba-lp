// Seleciona o cabeçalho e a logo
const header = document.querySelector(".navbar");
const logoDissulba = document.querySelector("#logo-dissulba-preta");

// Classe a ser adicionada ao rolar
const shrinkClass = "shrink";

// Verifica se os elementos existem para evitar erros
if (header && logoDissulba) {
  // Adiciona um evento para detectar a rolagem
  window.addEventListener("scroll", () => {
    const hasScrolled = window.scrollY > 0;

    // Adiciona ou remove a classe com base na rolagem
    header.classList.toggle(shrinkClass, hasScrolled);
    logoDissulba.classList.toggle(shrinkClass, hasScrolled);
  });
} else {
  console.error("Elementos necessários não foram encontrados no DOM.");
}

const botaoDescer = document.querySelector(".btn_flutuante");
let animacaoRolagem = 0;

function rolagemAtual() {
  return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
}

function definirRolagem(posicao) {
  document.documentElement.style.scrollBehavior = "auto";
  document.body.style.scrollBehavior = "auto";
  window.scrollTo({ top: posicao, left: 0, behavior: "instant" });
}

function rolarSuaveAte(destino) {
  const margem = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
  const inicio = rolagemAtual();
  const alvo = Math.max(0, destino.getBoundingClientRect().top + inicio - margem);
  const distancia = alvo - inicio;

  cancelAnimationFrame(animacaoRolagem);
  if (Math.abs(distancia) < 2) return;

  const duracao = 900;
  const comeco = performance.now();

  function quadro(agora) {
    const progresso = Math.min(1, (agora - comeco) / duracao);
    const suave = progresso < 0.5
      ? 4 * progresso * progresso * progresso
      : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

    definirRolagem(inicio + distancia * suave);
    if (progresso < 1) animacaoRolagem = requestAnimationFrame(quadro);
  }

  animacaoRolagem = requestAnimationFrame(quadro);
}

if (botaoDescer) {
  botaoDescer.addEventListener("click", (event) => {
    const destino = document.querySelector(botaoDescer.getAttribute("href"));
    if (!destino) return;

    event.preventDefault();
    rolarSuaveAte(destino);
  });
}
