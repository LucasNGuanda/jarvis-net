/* Sânscrito · laboratório de comparação de traduções (SL07). Usa os ajudantes de leitura3.js (SIM.sa._lab). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, G = () => SIM.GITA, DEVA = Z.DEVA, { vis, base, rng } = Z._lab;

  /* nome: "Um verso, três traduções" · matéria: Sânscrito · tema: SL07 */
  SIM.saComparaTrad = (el, F, op = {}) => { const RS = (op.refs || Object.keys(G().arnold)).filter((r) => Z.trads(r)); let ir = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">verso: ${RS.map((r, i) => `<button class="bt peq" data-p="${i}">${r}</button>`).join("")}</div>`);
    const est = () => { const t = Z.trads(RS[ir]); return { ref: RS[ir], n: RS.length, besant: t.besant.length, arnold: t.arnold ? t.arnold.length : 0, pt: !!t.pt, palB: t.besant.split(/\s+/).length, palA: t.arnold ? t.arnold.join(" ").split(/\s+/).length : 0 }; };
    const desenha = () => { const t = Z.trads(RS[ir]), e = est(); el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === ir));
      const col = (tit, corpo) => `<div style="flex:1 1 260px;text-align:left;border:1px solid var(--line);border-radius:12px;padding:10px 12px"><div style="font-size:12.5px;color:var(--ink3);margin-bottom:4px">${tit}</div>${corpo}</div>`;
      q("[data-v=pal]").innerHTML = `<div lang="sa" style="font:500 24px/1.7 ${DEVA}">${t.v.sa.join("<br>")}</div><div style="color:var(--ink2);margin:4px 0 10px"><i>${t.v.iast.join("<br>")}</i></div><div style="display:flex;gap:10px;flex-wrap:wrap">${col("Annie Besant, 1922 (em prosa, verso a verso)", t.besant)}${col("Edwin Arnold, 1885 (em verso; o corte do trecho é do site)", t.arnold ? t.arnold.join("<br>") : "<i>sem trecho marcado</i>")}${col("do site (feita da de Besant)", t.pt || "<i>o site não traduziu este verso</i>")}</div>`;
      q("[data-v=lt]").innerHTML = vis("palavras em Besant", e.palB) + vis("palavras em Arnold", e.palA) + vis("sílabas do original", Z.metroDe(t.v.iast).ns.reduce((a, b) => a + b, 0));
      q("[data-v=st]").innerHTML = "Arnold não numera os versos: o site marcou onde o trecho começa e acaba, e o gerador confere que as palavras estão na fonte. Compare o tamanho, a ordem das ideias e as palavras que cada tradutor deixou em sânscrito."; };
    const poe = (o) => { const i = typeof o.ref === "string" ? RS.indexOf(o.ref) : +o.i; if (i >= 0 && i < RS.length) ir = i; desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ i: +b.dataset.p })));
    SIM.saComparaTrad._ult = { poe, est }; desenha(); };
})();
