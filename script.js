const telefone = "5547992181482";

/* ===== RENDA EXTRA: CONFIGURAÇÃO ===== */
/* Altere aqui o valor da comissão paga por venda indicada */
const COMISSAO = "R$ 100";

/* ===== INDICAÇÃO (REF) ===== */
/* Se o cliente chegou por um link de parceiro (?ref=Nome), guarda o nome */
function lerIndicacao() {
  const params = new URLSearchParams(window.location.search);
  const ref = (params.get("ref") || "").trim().slice(0, 40);
  if (ref) {
    try { localStorage.setItem("baviera_ref", ref); } catch (e) {}
    return ref;
  }
  try { return localStorage.getItem("baviera_ref") || ""; } catch (e) { return ""; }
}

const indicadoPor = lerIndicacao();
const cards = document.querySelectorAll(".card");
const botao = document.getElementById("whats");
const contador = document.getElementById("contador");

let selecionados = new Set();

function toggleCard(card) {
  if (card.classList.contains("selecionado")) {
    card.classList.remove("selecionado");
    selecionados.delete(card);
  } else {
    card.classList.add("selecionado");
    selecionados.add(card);
  }
  contador.textContent = selecionados.size || "";
}

cards.forEach(card => {
  card.addEventListener("pointerdown", e => {
    e.preventDefault();
    toggleCard(card);
  });
});

botao.addEventListener("click", () => {
  if (selecionados.size === 0) {
    alert("Selecione pelo menos um modelo");
    return;
  }

  let msg = "Olá! Tenho interesse nos seguintes modelos:\n";
  selecionados.forEach(card => {
    msg += `- ${card.dataset.modelo} por ${card.dataset.preco}\n`;
  });

  if (indicadoPor) {
    msg += `\nIndicação de: ${indicadoPor}`;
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
/* ===== RENDA EXTRA: GERADOR DE LINK ===== */
document.querySelectorAll(".valor-comissao").forEach(el => {
  el.textContent = COMISSAO;
});

const inputNome = document.getElementById("nome-parceiro");
const resultado = document.getElementById("renda-resultado");
const linkBox = document.getElementById("link-parceiro");
const msgGrupo = document.getElementById("msg-grupo");

function linkDoParceiro(nome) {
  const base = window.location.origin + window.location.pathname;
  return `${base}?ref=${encodeURIComponent(nome)}`;
}

function mensagemGrupo(link) {
  const modelos = [...new Set([...cards].map(c => c.querySelector("h3").textContent))];
  return (
    "📱 iPhones seminovos com GARANTIA e procedência!\n\n" +
    modelos.map(m => `✅ ${m}`).join("\n") +
    "\n\n🔋 Bateria testada • Face ID ok • Garantia de 90 dias\n" +
    "🚚 Entrega grátis em Balneário Camboriú e região\n\n" +
    "👉 Veja o estoque e os preços aqui:\n" + link
  );
}

document.getElementById("gerar-link").addEventListener("click", () => {
  const nome = inputNome.value.trim();
  if (!nome) {
    alert("Digite seu nome para gerar o link");
    inputNome.focus();
    return;
  }
  const link = linkDoParceiro(nome);
  linkBox.textContent = link;
  msgGrupo.value = mensagemGrupo(link);
  resultado.hidden = false;
});

document.getElementById("copiar-msg").addEventListener("click", async e => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(msgGrupo.value);
  } catch (err) {
    msgGrupo.select();
    document.execCommand("copy");
  }
  btn.textContent = "Copiado! ✓";
  setTimeout(() => (btn.textContent = "Copiar mensagem"), 2000);
});

/* Abre o WhatsApp para escolher o grupo/contato com a mensagem pronta */
document.getElementById("enviar-grupo").addEventListener("click", () => {
  window.open(
    `https://wa.me/?text=${encodeURIComponent(msgGrupo.value)}`,
    "_blank"
  );
});

/* Avisa a loja do novo parceiro */
document.getElementById("cadastrar-parceiro").addEventListener("click", () => {
  const nome = inputNome.value.trim();
  const msg =
    `Olá! Quero ser parceiro(a) da Baviera Imports e divulgar nos meus grupos de WhatsApp.\n` +
    `Nome: ${nome}\nMeu link: ${linkDoParceiro(nome)}\nMinha chave Pix: `;
  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
});

/* CARROSSEL AUTOMATICO */
const feedbackContainer = document.querySelector(".feedback-container");

let scrollAmount = 0;

function autoScroll() {

  scrollAmount += 1;

  feedbackContainer.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });

  /* VOLTA PRO COMEÇO */
  if (
    scrollAmount >=
    feedbackContainer.scrollWidth - feedbackContainer.clientWidth
  ) {
    scrollAmount = 0;
  }

}

setInterval(autoScroll, 40);
