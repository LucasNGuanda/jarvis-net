/* Ábaco (soroban) e cálculo mental da barra Bônus (α 8.6, pedido do autor: "eu queria colocar um ábaco para eu aprender a mexer").
   Só aparecem para quem tem a Matemática (lista FERR de assets/bonus-ferramentas.js).
   O que o ábaco segue, todo tirado da Wikipedia em inglês, "Soroban" (trechos em tools/bonus/soroban-fonte.json):
     - cada haste tem 5 contas: uma em cima, que vale 5 (go-dama), e quatro embaixo, que valem 1 cada (ichi-dama);
     - uma conta só vale quando encosta na barra do meio (reckoning bar): a de 5 desce até ela, as de 1 sobem;
     - cada haste mostra um algarismo de 0 a 9; o soroban padrão tem 13 hastes;
     - há um ponto a cada três hastes; quem usa escolhe a haste das unidades, normalmente uma com ponto; o que fica à direita dela é a parte decimal.
   Escolhas do site (ditas na tela): os pontos ficam na 4ª, 7ª e 10ª haste a contar da direita (assim o do meio cai na haste do meio);
   a dica das contas diz só quais contas mexer em cada haste, comparando o antes e o depois (não ensina método de cálculo, que a fonte não descreve).
   O cálculo mental sorteia contas (semente para teste) e guarda só o placar da sessão: nada de pontos acumulados nem de XP. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const N = 13, PONTOS = [3, 6, 9]; /* índices a partir da esquerda: 4ª, 7ª e 10ª haste a contar da direita */
  const gera = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const calmo = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NOMES_CASA = ["unidades", "dezenas", "centenas", "milhares", "dezenas de milhar", "centenas de milhar", "milhões", "dezenas de milhão", "centenas de milhão"];
  const NOMES_DEC = ["décimos", "centésimos", "milésimos"];
  /* formata como o site: milhar com ponto, decimal com vírgula */
  J.abacoFmt = (v, dec) => { const neg = v < 0; v = Math.abs(v); const s = v.toFixed(dec || 0), [i, d] = s.split("."); const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, "."); let t = ii + (d ? "," + d.replace(/0+$/, "") : ""); t = t.replace(/,$/, ""); return (neg ? "−" : "") + t; };
  /* algarismo → contas: { c: conta de 5 na barra (0 ou 1), u: contas de 1 na barra (0 a 4) } */
  J.abacoContas = (dig) => ({ c: dig >= 5 ? 1 : 0, u: dig % 5 });
  /* o que mexer numa haste para ir do algarismo x ao y */
  J.abacoMexe = (x, y) => {
    const a = J.abacoContas(x), b = J.abacoContas(y), p = [];
    if (b.c > a.c) p.push("desça a conta de 5 até a barra"); if (b.c < a.c) p.push("suba a conta de 5 (longe da barra)");
    const d = b.u - a.u; if (d > 0) p.push(`suba ${d === 1 ? "1 conta" : d + " contas"} de 1 até a barra`); if (d < 0) p.push(`desça ${-d === 1 ? "1 conta" : -d + " contas"} de 1`);
    return p;
  };

  J.bonusAbaco = (c) => {
    const st = { d: Array(N).fill(0), uni: PONTOS[2], modo: "livre", alvo: null, alvoDec: 0, conta: null, fase: 0, nivel: 1, rnd: gera(Date.now() % 100000), certos: 0 };
    c.innerHTML = `<div class="ab">
      <div class="bts ab-modos" role="group" aria-label="modo"><button type="button" class="bt peq" data-modo="livre" aria-pressed="true">Livre</button><button type="button" class="bt peq" data-modo="monte" aria-pressed="false">Monte o número</button><button type="button" class="bt peq" data-modo="contas" aria-pressed="false">Contas</button></div>
      <div class="ab-quadro"><div class="ab-hastes" role="group" aria-label="ábaco: 13 hastes"></div></div>
      <div class="ab-leitura"><span>valor no ábaco:</span> <b class="ab-valor" aria-live="polite">0</b></div>
      <div class="ab-painel"></div>
      <div class="bts"><button type="button" class="bt peq" data-a="zera">Zerar</button><label class="bn-mini">haste das unidades <select class="ab-uni"><option value="${PONTOS[2]}">a do ponto da direita (3 casas decimais)</option><option value="${N - 1}">a última, sem decimais</option></select></label></div>
      <details class="ab-como"><summary>Como se lê o soroban</summary><ul>
        <li>Cada haste mostra um algarismo de 0 a 9. Em cima há uma conta que vale <b>5</b>; embaixo, quatro contas que valem <b>1</b> cada.</li>
        <li>Uma conta só vale quando <b>encosta na barra do meio</b>: a de 5 desce até a barra, as de 1 sobem até ela.</li>
        <li>Há um ponto a cada três hastes. Quem usa escolhe a haste das unidades (normalmente uma com ponto); o que fica à direita dela é a parte decimal. A haste das unidades está marcada embaixo.</li>
        <li>Onde ficam os pontos (4ª, 7ª e 10ª haste a contar da direita) e as dicas do modo Contas são escolhas do site.</li>
      </ul><p class="bn-mini">Fonte: Wikipedia em inglês, “Soroban” (CC BY-SA 4.0), em tradução do site.</p></details></div>`;
    const hastes = c.querySelector(".ab-hastes"), painel = c.querySelector(".ab-painel");
    const decs = () => N - 1 - st.uni;
    const valor = () => { let v = 0; for (let i = 0; i < N; i++) v += st.d[i] * Math.pow(10, st.uni - i); return +v.toFixed(decs()); };
    const casa = (i) => { const k = st.uni - i; return k >= 0 ? NOMES_CASA[k] || "10^" + k : NOMES_DEC[-k - 1]; };
    function desenha() {
      hastes.innerHTML = "";
      for (let i = 0; i < N; i++) {
        const dg = st.d[i], cc = J.abacoContas(dg), h = document.createElement("div");
        h.className = "ab-haste" + (i === st.uni ? " uni" : "") + (i > st.uni ? " dec" : ""); h.dataset.i = i;
        let baixo = ""; for (let j = 0; j < 4; j++) baixo += `<button type="button" class="ab-conta um${j < cc.u ? " on" : ""}" data-j="${j}" style="--p:${j < cc.u ? j : j + 1}" aria-label="${casa(i)}: conta de 1, ${j < cc.u ? "na barra" : "longe da barra"}"></button>`;
        h.innerHTML = `<div class="ab-cima"><button type="button" class="ab-conta cinco${cc.c ? " on" : ""}" aria-label="${casa(i)}: conta de 5, ${cc.c ? "na barra" : "longe da barra"}"></button></div><div class="ab-barra">${PONTOS.includes(i) ? `<span class="ab-ponto"></span>` : ""}</div><div class="ab-baixo">${baixo}</div><div class="ab-dig" aria-hidden="true">${dg}</div>${i === st.uni ? `<div class="ab-uni-tag">unid.</div>` : ""}`;
        h.title = casa(i) + ": " + dg;
        hastes.appendChild(h);
      }
      c.querySelector(".ab-valor").textContent = J.abacoFmt(valor(), decs());
    }
    hastes.addEventListener("click", (e) => {
      const b = e.target.closest(".ab-conta"); if (!b) return; const i = +b.closest(".ab-haste").dataset.i, cc = J.abacoContas(st.d[i]);
      if (b.classList.contains("cinco")) cc.c = 1 - cc.c; else { const j = +b.dataset.j; cc.u = j < cc.u ? j : j + 1; }
      st.d[i] = cc.c * 5 + cc.u; desenha(); confere();
      const nb = hastes.querySelector(`.ab-haste[data-i="${i}"] ${b.classList.contains("cinco") ? ".cinco" : `.um[data-j="${b.dataset.j}"]`}`); if (nb) nb.focus();
    });
    /* número → algarismos nas hastes */
    const digitosDe = (v) => { const out = Array(N).fill(0), s = Math.round(v * Math.pow(10, decs())); let r = s; for (let i = N - 1; i >= 0; i--) { out[i] = r % 10; r = Math.floor(r / 10); } return out; };
    const sorteia = (nivel) => { const R = st.rnd; if (nivel === 1) return 1 + Math.floor(R() * 99); if (nivel === 2) return 100 + Math.floor(R() * 9900); const casas = decs() >= 2 ? 2 : decs(); return +((Math.floor(R() * 9999) + 1) / Math.pow(10, casas)).toFixed(casas); };
    function pintaPainel() {
      const m = st.modo; c.querySelectorAll("[data-modo]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modo === m)));
      if (m === "livre") { painel.innerHTML = `<p class="bn-mini">Clique nas contas para levá-las até a barra ou afastá-las. O valor aparece acima.</p>`; return; }
      const niveis = m === "monte" ? [["1", "até 99"], ["2", "até 9.999"], ["3", "com decimais"]] : [["1", "1 algarismo"], ["2", "2 algarismos"]];
      if (m === "monte" && decs() === 0 && st.nivel === 3) st.nivel = 2;
      const pede = m === "monte" ? `Monte no ábaco: <b class="ab-alvo">${J.abacoFmt(st.alvo, decs())}</b>` : st.fase === 0 ? `Primeiro monte <b class="ab-alvo">${J.abacoFmt(st.conta.a, 0)}</b>.` : `Agora ${st.conta.op === "+" ? "some" : "subtraia"} <b>${st.conta.b}</b>: ${J.abacoFmt(st.conta.a, 0)} ${st.conta.op === "+" ? "+" : "−"} ${st.conta.b} = ?`;
      painel.innerHTML = `<div class="bts" role="group" aria-label="nível">${niveis.map(([v, t]) => `<button type="button" class="bt peq" data-nivel="${v}" aria-pressed="${String(+v === st.nivel)}"${m === "monte" && v === "3" && decs() === 0 ? " disabled title=\"escolha a haste das unidades com decimais\"" : ""}>${t}</button>`).join("")}</div>
        <p class="ab-pede">${pede}</p><p class="ab-status" aria-live="polite"></p><div class="bts"><button type="button" class="bt peq" data-a="dica">Dica</button><button type="button" class="bt peq" data-a="prox">Outro</button></div><p class="bn-mini ab-dica"></p><p class="bn-mini">Certos nesta sessão: <span class="ab-certos">${st.certos}</span></p>`;
      painel.querySelectorAll("[data-nivel]").forEach((b) => b.addEventListener("click", () => { st.nivel = +b.dataset.nivel; novo(); }));
      painel.querySelector("[data-a=prox]").addEventListener("click", novo);
      painel.querySelector("[data-a=dica]").addEventListener("click", dica);
    }
    const alvoAgora = () => (st.modo === "monte" ? st.alvo : st.fase === 0 ? st.conta.a : st.conta.r);
    function dica() {
      const alvo = digitosDe(alvoAgora()), l = [];
      for (let i = 0; i < N; i++) if (alvo[i] !== st.d[i]) l.push(`${casa(i)}: ${st.d[i]} → ${alvo[i]}: ${J.abacoMexe(st.d[i], alvo[i]).join("; ")}`);
      painel.querySelector(".ab-dica").textContent = l.length ? l.join(" · ") : "Já está certo.";
    }
    function confere() {
      if (st.modo === "livre") return; const s = painel.querySelector(".ab-status"); if (!s) return;
      const ok = Math.abs(valor() - alvoAgora()) < 1e-9;
      if (st.modo === "contas" && st.fase === 0 && ok) { st.fase = 1; pintaPainel(); painel.querySelector(".ab-status").textContent = "Isso. Agora faça a conta no ábaco."; return; }
      if (ok && !st.feito) { st.feito = true; st.certos++; s.textContent = st.modo === "monte" ? "Certo!" : `Certo: dá ${J.abacoFmt(st.conta.r, 0)}.`; s.className = "ab-status certo"; painel.querySelector(".ab-certos").textContent = st.certos; if (J.confete && !calmo()) { const r = s.getBoundingClientRect(); J.confete(r.left + 30, r.top); } }
      else if (!ok) { s.textContent = ""; s.className = "ab-status"; }
    }
    function novo() {
      st.feito = false; painel.querySelectorAll(".ab-dica").forEach((x) => (x.textContent = ""));
      if (st.modo === "monte") { let v; do { v = sorteia(st.nivel); } while (Math.abs(v - valor()) < 1e-9); st.alvo = v; }
      if (st.modo === "contas") { const R = st.rnd, max = st.nivel === 1 ? 9 : 99, min = st.nivel === 1 ? 1 : 10; const op = R() < 0.5 ? "+" : "−"; let a = min + Math.floor(R() * (max - min + 1)), b = min + Math.floor(R() * (max - min + 1)); if (op === "−" && b > a) [a, b] = [b, a]; st.conta = { a, b, op: op === "−" ? "-" : "+", r: op === "−" ? a - b : a + b }; st.fase = 0; }
      pintaPainel(); confere();
    }
    c.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => { st.modo = b.dataset.modo; if (st.modo === "livre") pintaPainel(); else novo(); }));
    c.querySelector("[data-a=zera]").addEventListener("click", () => { st.d = Array(N).fill(0); desenha(); confere(); });
    c.querySelector(".ab-uni").addEventListener("change", (e) => { st.uni = +e.target.value; st.d = Array(N).fill(0); desenha(); if (st.modo !== "livre") novo(); });
    desenha(); pintaPainel();
    const api = { est: () => ({ d: st.d.slice(), valor: valor(), modo: st.modo, alvo: st.modo === "livre" ? null : alvoAgora(), fase: st.fase, conta: st.conta && Object.assign({}, st.conta), certos: st.certos, uni: st.uni }),
      poe: (v) => { st.d = digitosDe(v); desenha(); confere(); }, semente: (n) => { st.rnd = gera(n); if (st.modo !== "livre") novo(); }, digitosDe, N, PONTOS };
    J._abaco = api; return api;
  };

  /* ---------- cálculo mental ---------- */
  const TIPOS = [["soma", "Somas"], ["sub", "Subtrações"], ["tab", "Tabuada"], ["misto", "Misturado"]];
  J.calcConta = (tipo, R) => {
    const n = (a, b) => a + Math.floor(R() * (b - a + 1));
    if (tipo === "misto") tipo = ["soma", "sub", "tab"][Math.floor(R() * 3)];
    if (tipo === "soma") { const a = n(11, 99), b = n(11, 99); return { t: `${a} + ${b}`, r: a + b }; }
    if (tipo === "sub") { let a = n(20, 120), b = n(11, 99); if (b > a) [a, b] = [b, a]; return { t: `${a} − ${b}`, r: a - b }; }
    const a = n(2, 9), b = n(2, 12); return { t: `${a} × ${b}`, r: a * b };
  };
  J.bonusCalculo = (c) => {
    const st = { tipo: "misto", seg: 60, rnd: gera(Date.now() % 100000), q: null, certas: 0, tentadas: 0, fim: 0, t: null, rodando: false };
    c.innerHTML = `<div class="cm">
      <div class="bts" role="group" aria-label="tipo de conta">${TIPOS.map(([v, t]) => `<button type="button" class="bt peq" data-tipo="${v}" aria-pressed="${v === st.tipo}">${t}</button>`).join("")}</div>
      <div class="bts" role="group" aria-label="tempo"><button type="button" class="bt peq" data-seg="60" aria-pressed="true">1 min</button><button type="button" class="bt peq" data-seg="120" aria-pressed="false">2 min</button></div>
      <div class="cm-palco"><div class="cm-tempo" aria-live="off">1:00</div><div class="cm-conta" aria-live="polite">Aperte Começar.</div>
      <form class="cm-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="sua resposta" disabled><button type="submit" class="bt peq" disabled>ok</button></form>
      <p class="cm-fb" aria-live="polite"></p><p class="cm-placar">0 certas de 0</p></div>
      <div class="bts"><button type="button" class="bt" data-a="vai">Começar</button></div>
      <p class="bn-mini">Só vale esta sessão: o placar não fica guardado.</p></div>`;
    const inp = c.querySelector("input"), ok = c.querySelector(".cm-form button"), conta = c.querySelector(".cm-conta"), fb = c.querySelector(".cm-fb"), plac = c.querySelector(".cm-placar"), tempo = c.querySelector(".cm-tempo"), vai = c.querySelector("[data-a=vai]");
    const mmss = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    const pinta = () => { plac.textContent = `${st.certas} ${st.certas === 1 ? "certa" : "certas"} de ${st.tentadas}`; };
    const prox = () => { st.q = J.calcConta(st.tipo, st.rnd); conta.textContent = st.q.t + " = ?"; inp.value = ""; inp.focus(); };
    const para = () => { st.rodando = false; clearInterval(st.t); inp.disabled = true; ok.disabled = true; vai.textContent = "De novo"; conta.textContent = "Tempo!"; tempo.textContent = "0:00"; fb.textContent = `${st.certas} ${st.certas === 1 ? "certa" : "certas"} em ${st.tentadas} ${st.tentadas === 1 ? "tentativa" : "tentativas"}.`; };
    const tique = () => { const r = Math.max(0, Math.ceil((st.fim - Date.now()) / 1000)); tempo.textContent = mmss(r); if (r <= 0) para(); };
    const comeca = () => { st.certas = 0; st.tentadas = 0; pinta(); fb.textContent = ""; st.rodando = true; st.fim = Date.now() + st.seg * 1000; inp.disabled = false; ok.disabled = false; vai.textContent = "Recomeçar"; clearInterval(st.t); st.t = setInterval(tique, 250); tique(); prox(); };
    c.querySelector(".cm-form").addEventListener("submit", (e) => { e.preventDefault(); if (!st.rodando) return; const v = inp.value.trim().replace(/[−–]/g, "-"); if (!/^-?\d+$/.test(v)) { fb.textContent = "Digite um número inteiro."; return; }
      st.tentadas++; const certo = +v === st.q.r; if (certo) { st.certas++; fb.textContent = "Certo!"; fb.className = "cm-fb certo"; } else { fb.textContent = `Não: ${st.q.t} = ${st.q.r}.`; fb.className = "cm-fb errado"; } pinta(); prox(); });
    vai.addEventListener("click", comeca);
    c.querySelectorAll("[data-tipo]").forEach((b) => b.addEventListener("click", () => { st.tipo = b.dataset.tipo; c.querySelectorAll("[data-tipo]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); if (st.rodando) prox(); }));
    c.querySelectorAll("[data-seg]").forEach((b) => b.addEventListener("click", () => { st.seg = +b.dataset.seg; c.querySelectorAll("[data-seg]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); if (!st.rodando) tempo.textContent = mmss(st.seg); }));
    const jan = c.closest(".bn-janela"); if (jan) jan._sai = () => clearInterval(st.t);
    const api = { est: () => ({ tipo: st.tipo, q: st.q && Object.assign({}, st.q), certas: st.certas, tentadas: st.tentadas, rodando: st.rodando }), semente: (n) => { st.rnd = gera(n); }, para };
    J._calc = api; return api;
  };
})();
