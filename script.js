const TELEFONE = "5547992181482";

const CORES = {
  branco: "#EDEBE6", preto: "#2B2B2E", azul: "#9FB8D6", rosa: "#F2C6CF",
  roxo: "#6E5A7E", vermelho: "#C8102E", desert: "#C9AE8E", dourado: "#E7D2A8",
};

function corHex(cor) {
  const c = (cor || "").toLowerCase();
  for (const nome in CORES) if (c.includes(nome)) return CORES[nome];
  return "#BFBFBF";
}

function desenhoIphone(a) {
  const pro = /pro/i.test(a.modelo);
  const fill = corHex(a.cor);
  const lentes = pro
    ? `<circle cx="38" cy="38" r="9"/><circle cx="62" cy="38" r="9"/><circle cx="50" cy="58" r="9"/>`
    : /1[5-9]|16/.test(a.modelo) && !/11|12|13|14/.test(a.modelo)
      ? `<circle cx="42" cy="36" r="9"/><circle cx="42" cy="60" r="9"/>`
      : `<circle cx="40" cy="38" r="9"/><circle cx="60" cy="58" r="9"/>`;
  return `<svg viewBox="0 0 120 220" class="iphone" aria-hidden="true">
    <rect x="6" y="4" width="108" height="212" rx="26" fill="${fill}" stroke="#111" stroke-width="5"/>
    <rect x="20" y="18" width="${pro ? 62 : 46}" height="${pro ? 62 : 64}" rx="18" fill="rgba(0,0,0,.12)" stroke="#111" stroke-width="3"/>
    <g fill="#1d1d1f" stroke="#111" stroke-width="3">${lentes}</g>
    <path d="M60 128c-6 0-8-4-12-4s-7 4-7 10c0 9 7 18 11 18 2 0 3-1 6-1s4 1 6 1c4 0 9-8 10-12-3-1-6-4-6-8 0-3 2-6 4-7-2-3-5-4-7-4-2 0-3 2-5 2z" fill="rgba(0,0,0,.18)"/>
  </svg>`;
}

function mensagem(a) {
  const partes = [a.modelo, a.gb, a.cor, a.bateria && `bateria ${a.bateria}`].filter(Boolean).join(" ");
  return a.preco
    ? `Olá! Vi no site o ${partes} por ${a.preco}. Ainda está disponível?`
    : `Olá! Vi no site o ${partes}. Qual o preço e ainda está disponível?`;
}

function link(a) {
  return `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem(a))}`;
}

const grade = document.getElementById("grade");
const consulte = document.getElementById("consulte");

ESTOQUE.filter(a => a.preco).forEach((a, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--d", `${i * 80}ms`);
  card.innerHTML = `
    <div class="card-foto">${desenhoIphone(a)}${a.obs ? `<span class="tag">${a.obs}</span>` : ""}</div>
    <div class="card-info">
      <h3>${a.modelo}</h3>
      <div class="chips">
        ${a.gb ? `<span>${a.gb}</span>` : ""}
        ${a.cor ? `<span>${a.cor}</span>` : ""}
        ${a.bateria ? `<span>🔋 ${a.bateria}</span>` : ""}
      </div>
      <div class="preco">${a.preco}</div>
      <div class="parcela">em até 12x no cartão</div>
      <a class="btn btn-laranja btn-card" href="${link(a)}" target="_blank" rel="noopener">Quero esse</a>
    </div>`;
  grade.appendChild(card);
});

const semPreco = ESTOQUE.filter(a => !a.preco);
if (semPreco.length === 0) document.getElementById("consulte-box").remove();
semPreco.forEach(a => {
  const li = document.createElement("li");
  const desc = [a.modelo, a.gb, a.cor, a.bateria && `🔋 ${a.bateria}`].filter(Boolean).join(" • ");
  li.innerHTML = `<span>${desc}</span><a href="${link(a)}" target="_blank" rel="noopener">Perguntar</a>`;
  consulte.appendChild(li);
});

document.getElementById("data-estoque").textContent = DATA_ESTOQUE;

/* animação ao rolar */
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("mostrar"); obs.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".card, .garantia, .passos li, .acessorio").forEach(el => obs.observe(el));
