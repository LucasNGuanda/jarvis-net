/* Sânscrito · laboratório da ordem alfabética (SL06). Usa os ajudantes de leitura3.js (SIM.sa._lab). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, G = () => SIM.GITA, DEVA = Z.DEVA, { vis, base, rng } = Z._lab;

  /* nome: "Ordem alfabética: qual vem primeiro?" · matéria: Sânscrito · tema: SL06 */
  SIM.saOrdemAlfa = (el, F) => { const L = Z.lemasOrdem(); let rnd = Math.random, a = "", b = "", certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="gap:8px"><button class="bt" data-o="a" style="font-size:18px"></button><button class="bt" data-o="b" style="font-size:18px"></button></div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outro par</button></div>`);
    const nova = () => { let g = 0; do { a = L[Math.floor(rnd() * L.length)]; b = L[Math.floor(rnd() * L.length)]; } while ((a === b || !Z.ordemCmp(a, b) || Z.ordemCmp(a, b).r === 0) && ++g < 200); feito = false; esc = null; desenha(); };
    const certa = () => (Z.ordemCmp(a, b).r < 0 ? "a" : "b"), est = () => ({ a, b, certa: certa(), certas, total, feito, n: L.length });
    const desenha = (msg) => { el.querySelectorAll("[data-o]").forEach((bt) => { bt.textContent = bt.dataset.o === "a" ? a : b; bt.setAttribute("aria-pressed", bt.dataset.o === esc); bt.disabled = feito; });
      const O = G().ordem; q("[data-v=pal]").innerHTML = `<div style="font-size:13px;color:var(--ink3)">ordem das letras, como a tabela da fonte as dispõe:</div><div style="font:600 15px/1.9 var(--f-text);letter-spacing:1px">${O.vogais.filter((v) => !/[ṃḥ]/.test(v)).join(" ")}<br>${O.cons.join(" ")}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras do banco", L.length);
      q("[data-v=st]").innerHTML = msg || "Qual das duas vem primeiro num dicionário em ordem alfabética do devanágari? Compare letra por letra; <i>kh</i>, <i>bh</i>… e <i>ai</i>, <i>au</i> são uma letra só."; };
    const escolhe = (o) => { if (feito) return; feito = true; esc = o; total++; const c = Z.ordemCmp(a, b), ok = o === certa(); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Vem primeiro <b>${certa() === "a" ? a : b}</b>: as duas são iguais até a ${c.i + 1}ª letra, em que <i>${c.la}</i> e <i>${c.lb}</i> decidem (${c.r < 0 ? `${c.la} vem antes de ${c.lb}` : `${c.lb} vem antes de ${c.la}`}).`); };
    el.querySelectorAll("[data-o]").forEach((bt) => bt.addEventListener("click", () => escolhe(bt.dataset.o))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saOrdemAlfa._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };
})();
