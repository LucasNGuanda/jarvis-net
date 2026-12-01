/* Sânscrito · laboratório do vocabulário medido (SL05). Usa os ajudantes de leitura3.js (SIM.sa._lab). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, G = () => SIM.GITA, DEVA = Z.DEVA, { vis, base, rng } = Z._lab;

  /* nome: "Vocabulário medido: as palavras que o leitor acha" · matéria: Sânscrito · tema: SL05 */
  SIM.saVocabLeit = (el, F, op = {}) => { const VS = op.versos || [], V = Z.vocab(VS).slice(0, op.max || 36); let ia = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">${V.map((x, i) => `<button class="bt peq" data-p="${i}">${x.lema} <small style="opacity:.7">${x.n}</small></button>`).join("")}</div>`);
    const est = () => ({ n: V.length, lema: V[ia].lema, conta: V[ia].n, refs: V[ia].refs.length, classe: V[ia].classe, soma: V.reduce((s, x) => s + x.n, 0) });
    const desenha = () => { const x = V[ia], d = Z.defDe(x.lema) || {}; el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === ia));
      q("[data-v=pal]").innerHTML = `<div lang="sa" style="font:600 40px/1.4 ${DEVA}">${d.d || Z.deva(x.lema)}</div><div style="font:600 20px var(--f-text)">${x.lema}</div><div style="margin-top:4px;color:var(--ink2)">${x.pt || d.pt || "<i>sem tradução no banco</i>"}</div>`;
      q("[data-v=lt]").innerHTML = vis("classe", d.classe || x.classe) + vis("trechos em que pode estar", x.n) + vis("versos", x.refs.length) + vis("no dicionário, procurar", d.proc || x.lema);
      q("[data-v=st]").innerHTML = `Formas achadas: ${x.formas.slice(0, 8).map((f) => `<i>${f}</i>`).join(", ")}${x.formas.length > 8 ? "…" : ""}. Versos: ${x.refs.slice(0, 10).join(", ").replace(/Gita /g, "")}${x.refs.length > 10 ? "…" : ""}.${d.def ? ` Definição do dicionário (em inglês, como na fonte): "${d.def.slice(0, 220)}${d.def.length > 220 ? "…" : ""}".` : ""} <span style="color:var(--ink3)">A contagem é de leituras <b>possíveis</b>: uma forma que serve a duas palavras conta para as duas, e o que o banco não tem não aparece.</span>`; };
    const poe = (o) => { const i = typeof o.lema === "string" ? V.findIndex((x) => x.lema === o.lema) : +o.i; if (i >= 0 && i < V.length) ia = i; desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ i: +b.dataset.p })));
    SIM.saVocabLeit._ult = { poe, est, lista: () => V.map((x) => x.lema + ":" + x.n) }; desenha(); };
})();
