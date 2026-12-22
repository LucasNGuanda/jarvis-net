/* Ábaco, capítulo 1: laboratórios reaproveitados pelas lições U01 a U12 (todos usam o núcleo SIM.abl e o ábaco 3D, ABACO.cria).
   Todo sorteio aceita semente (el._ult.semente(n)), para os testes. Placar só da sessão. */
(function () {
  "use strict";
  const Z = SIM.abl;
  const caixa = (el, extra) => { const d = document.createElement("div"); d.className = "ab-palco"; el.appendChild(d); const op = window.JARVIS && JARVIS.abacoOp ? JARVIS.abacoOp(Object.assign({ hastes: 13 }, extra || {})) : Object.assign({ hastes: 13 }, extra || {}); return ABACO.cria(d, op); };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sorteio = (R, a, b) => a + Math.floor(R() * (b - a + 1));

  /* nome: "Ler e montar números no ábaco" · matéria: Ábaco · tema: U01 */
  SIM.abLer = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 11), modo = "ler", alvo = 0, certos = 0, total = 0;
    const dec = o.dec || 0, uni = 12 - dec, maxD = o.alg || 4;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><div class="bts" role="group" aria-label="modo"><button type="button" data-m="ler" aria-pressed="true">ler o número</button><button type="button" data-m="montar" aria-pressed="false">montar o número</button></div>
      <p class="abl-ped" aria-live="polite"></p><div class="abl-ab"></div>
      <div class="bts"><input class="abl-in" inputmode="decimal" autocomplete="off" aria-label="número lido" style="width:11em"><button type="button" class="abl-ok">conferir</button><button type="button" class="abl-novo">outro</button></div>
      <p class="abl-res" aria-live="polite"></p><p class="abl-plac" style="color:var(--ink2)"></p></div>`);
    const a = caixa(el.querySelector(".abl-ab")); a.unidadeEm(uni);
    const ped = el.querySelector(".abl-ped"), inp = el.querySelector(".abl-in"), res = el.querySelector(".abl-res"), plac = el.querySelector(".abl-plac");
    const txt = (v) => String(v).replace(".", ",");
    const novo = () => {
      const n = sorteio(R, Math.pow(10, maxD - 2), Math.pow(10, maxD) - 1); alvo = dec ? n / Math.pow(10, dec) : n; res.textContent = ""; inp.value = "";
      if (modo === "ler") { a.poe(Z.estadoDec(alvo.toFixed(dec), uni)); ped.textContent = `Que número está no ábaco? A haste das unidades é a do ponto ${dec ? "logo antes das " + dec + " hastes de decimais" : "mais à direita"}.`; inp.hidden = false; }
      else { a.zera(); ped.textContent = `Ponha ${txt(alvo.toFixed(dec))} no ábaco (unidades na haste com o ponto ${dec ? "marcado como unidades" : "mais à direita"}) e aperte conferir.`; inp.hidden = true; }
    };
    const confere = () => {
      let ok;
      if (modo === "ler") ok = Math.abs(parseFloat(inp.value.replace(",", ".")) - alvo) < 1e-9;
      else ok = Math.abs(Z.valor(a.digitos(), uni) - alvo) < 1e-9;
      total++; if (ok) certos++;
      res.textContent = ok ? "Certo." : modo === "ler" ? `Não: o número é ${txt(alvo.toFixed(dec))}.` : `Ainda não: o ábaco mostra ${txt(Z.valor(a.digitos(), uni))}.`;
      plac.textContent = `Nesta sessão: ${certos} de ${total}.`;
    };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { modo = b.dataset.m; el.querySelectorAll("[data-m]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); novo(); }));
    el.querySelector(".abl-ok").addEventListener("click", confere); el.querySelector(".abl-novo").addEventListener("click", novo);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") confere(); });
    novo();
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, alvo: () => alvo, abaco: a, modo: (m) => el.querySelector(`[data-m=${m}]`).click(), confere, placar: () => [certos, total] };
  };


  /* nome: "Escolher a haste das unidades" · matéria: Ábaco · tema: U02 */
  SIM.ablUnidade = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 21), dig = [], alvo = null, certos = 0, total = 0, uni = 12;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="abu-ped" aria-live="polite"></p><div class="abu-ab"></div>
      <div class="bts" role="group" aria-label="haste das unidades">${"ABCDEFGHIJKLM".split("").map((c, i) => `<button type="button" data-u="${i}" aria-pressed="${i === 12}">${c}</button>`).join("")}</div>
      <p class="abu-val" aria-live="polite" style="font-size:1.15em;font-weight:600"></p>
      <div class="bts"><button type="button" class="abu-novo">outro desafio</button></div><p class="abu-res" aria-live="polite"></p><p class="abu-plac" style="color:var(--ink2)"></p></div>`);
    const a = caixa(el.querySelector(".abu-ab"));
    const txt = (v) => Z.fmt(v);
    const mostra = () => { el.querySelectorAll("[data-u]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.u === uni))); a.unidadeEm(uni); const v = Z.valor(dig, uni); el.querySelector(".abu-val").textContent = `Unidades na haste ${Z.LET[uni]}: o ábaco vale ${txt(v)}.`; return v; };
    const novo = () => {
      dig = Z.vazio(13); const ini = 3 + Math.floor(R() * 5), n = 2 + Math.floor(R() * 3); for (let i = 0; i < n; i++) dig[ini + i] = 1 + Math.floor(R() * 9);
      a.poe(dig); const u = ini + n - 1 + Math.floor(R() * (13 - (ini + n - 1))); alvo = Z.valor(dig, u); uni = 12;
      el.querySelector(".abu-ped").textContent = `Sem mexer nas contas, escolha a haste das unidades para o ábaco valer ${txt(alvo)}.`; el.querySelector(".abu-res").textContent = ""; mostra();
    };
    el.querySelectorAll("[data-u]").forEach((b) => b.addEventListener("click", () => { uni = +b.dataset.u; const v = mostra(); if (alvo !== null && Math.abs(v - alvo) < 1e-9) { total++; certos++; el.querySelector(".abu-res").textContent = "Certo: é essa a haste."; alvo = null; el.querySelector(".abu-plac").textContent = `Nesta sessão: ${certos} de ${total}.`; } }));
    el.querySelector(".abu-novo").addEventListener("click", () => { if (alvo !== null) total++; novo(); el.querySelector(".abu-plac").textContent = `Nesta sessão: ${certos} de ${total}.`; });
    novo();
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, alvo: () => alvo, digitos: () => dig.slice(), escolhe: (i) => el.querySelector(`[data-u="${i}"]`).click(), valor: () => Z.valor(dig, uni), placar: () => [certos, total], abaco: a };
  };
})();
