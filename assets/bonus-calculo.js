/* Cálculo mental da barra Bônus (α 8.6; o ábaco que morava aqui virou a matéria #/abaco na α 8.7: assets/abaco3d.js).
   Só aparece para quem tem a Matemática. Sorteia contas (semente para teste) e guarda só o placar da sessão: nada de pontos acumulados nem de XP. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const gera = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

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
