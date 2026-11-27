const telefone = "5547992181482";
const cards = document.querySelectorAll(".card");
const botao = document.getElementById("whats");
const contador = document.getElementById("contador");

const selecionados = new Set();

function toggleCard(card) {
  const marcado = card.classList.toggle("selecionado");
  card.setAttribute("aria-pressed", marcado);
  if (marcado) selecionados.add(card);
  else selecionados.delete(card);
  contador.textContent = selecionados.size || "";
}

cards.forEach(card => {
  card.addEventListener("click", () => toggleCard(card));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard(card);
    }
  });
});

botao.addEventListener("click", () => {
  let msg;
  if (selecionados.size === 0) {
    msg = "Olá! Vi o catálogo da Baviera Imports e quero saber mais sobre os iPhones disponíveis.";
  } else {
    msg = "Olá! Tenho interesse nos seguintes modelos:\n";
    selecionados.forEach(card => {
      msg += `- ${card.dataset.modelo} por ${card.dataset.preco}\n`;
    });
  }

  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
});

window.addEventListener("load", () => {
  document.querySelector(".topo").classList.add("mostrar");
  document.querySelector(".infos").classList.add("mostrar");
  document.querySelector(".prova-social").classList.add("mostrar");

  cards.forEach((card, i) => {
    setTimeout(() => card.classList.add("mostrar"), i * 150);
  });
});

/* CARROSSEL AUTOMATICO (pausa quando o cliente mexe) */
const feedbackContainer = document.querySelector(".feedback-container");
const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let pausadoAte = 0;

["pointerdown", "touchstart", "wheel"].forEach(ev =>
  feedbackContainer.addEventListener(ev, () => { pausadoAte = Date.now() + 4000; }, { passive: true })
);

function autoScroll() {
  if (Date.now() < pausadoAte) return;
  const fim = feedbackContainer.scrollWidth - feedbackContainer.clientWidth;
  if (feedbackContainer.scrollLeft >= fim - 1) {
    feedbackContainer.scrollLeft = 0;
  } else {
    feedbackContainer.scrollLeft += 1;
  }
}

if (!semAnimacao) setInterval(autoScroll, 30);
