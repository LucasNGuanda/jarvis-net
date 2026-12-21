/* Japonês · palavras emprestadas em katakana (JL06).
   A origem de cada palavra é a que a ETIMOLOGIA do verbete do Wiktionary escreve (modelos bor, der e clip of, lidos pelo coletor;
   SIM.JA.KATA para as palavras do JG03 e SIM.JA.LEX para as da aba Leitura), sempre a PRIMEIRA que o verbete escreve: o verbete às
   vezes dá mais de uma ("possivelmente via inglês") e o site não escolhe entre elas. Palavra cuja etimologia não tem língua de origem
   (テレビ: encurtamento de テレビジョン) aparece como encurtamento. SIM.JA.KTET = as palavras com várias entradas de etimologia
   (バス, パン), com a tradução do sentido de cada uma feita pelo site.
   Do site, e dito na tela: a escolha das palavras (as que aparecem nas frases do tema), a tradução das línguas para o português e as
   contas (quantas palavras, de que língua, com ー, como terminam), feitas na hora. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.6 ${JA}">${t}</span>`;
  const KT = /^[\u30a0-\u30ff]+$/;

  // nome em português das línguas que as etimologias usam (tradução do site; código da língua como o Wiktionary escreve)
  Z.KT_LING = { en: "inglês", pt: "português", nl: "holandês", de: "alemão", fr: "francês", it: "italiano", es: "espanhol", la: "latim", grc: "grego antigo", ru: "russo", zh: "chinês" };
  Z.ktLingua = (c) => Z.KT_LING[c] || c;

  // informação de uma palavra em katakana: leitura, sentido e a primeira origem do verbete
  Z.ktDe = (k) => { const a = J().KATA.find((x) => x.k === k && x.de === "wt"), b = J().LEX.find((x) => x.k === k), c = J().KATA.find((x) => x.k === k);
    if (a) return { k, r: a.r, pt: a.pt, l: a.lingua ? Object.keys(Z.KT_LING).find((x) => Z.KT_LING[x] === a.lingua) || a.lingua : null, w: a.origem, clip: a.lingua ? null : a.clip, outras: a.outras || [], de: "JG03" };
    if (b) { const o = (b.orig || []).find((x) => x[0] !== "clip" && x[2] && x[2] !== "-"), cl = (b.orig || []).find((x) => x[0] === "clip");
      return { k, r: Z.romaji(k), pt: b.pt, l: o ? o[1] : null, w: o ? o[2] : null, clip: o ? null : cl ? cl[2] : null, outras: [], nome: b.cl === "nome próprio", de: "Leitura" }; }
    if (c) return { k, r: c.r, pt: c.pt, l: null, w: null, clip: null, outras: [], de: "JG03" };
    return null; };
  Z.ktOutrasTxt = (x) => (x.outras && x.outras.length ? `o verbete também cita ${x.outras.map((a) => `o ${Z.ktLingua(a[0])} <i>${esc(a[1])}</i>`).join(" e ")}` : "");
  Z.ktOrigemTxt = (x) => (x.l ? `do ${Z.ktLingua(x.l)} <i lang="${x.l === "grc" ? "grc" : x.l}">${esc(x.w)}</i>` : x.clip ? `encurtamento de ${jp(esc(x.clip), 16)} (a etimologia não diz a língua)` : x.nome ? "nome próprio (o verbete não dá origem)" : "o verbete não dá origem");

  // as palavras em katakana das frases de um tema, com as frases em que aparecem
  Z.ktPalavras = (L) => { const m = new Map();
    for (const f of L) for (const t of Z.ltPecas(f)) { if (!KT.test(t.t) || t.tipo !== "banco") continue; const x = m.get(t.t) || Object.assign(Z.ktDe(t.t) || { k: t.t, r: Z.romaji(t.t), pt: "", l: null }, { fr: [] }); if (!x.fr.some((y) => y.f === f)) x.fr.push({ f, i: t.i, n: t.t.length }); m.set(t.t, x); }
    return [...m.values()].sort((a, b) => b.fr.length - a.fr.length || a.k.localeCompare(b.k, "ja")); };
  Z.ktComOrigem = (L) => Z.ktPalavras(L).filter((x) => x.l && !x.nome);

  // contas do tema, feitas na hora
  Z.ktMedidas = (L) => { const P = Z.ktPalavras(L), O = P.filter((x) => x.l && !x.nome), por = {};
    O.forEach((x) => { por[x.l] = (por[x.l] || 0) + 1; });
    const longa = P.filter((x) => x.k.includes("ー")), fimOk = P.filter((x) => /([aeiouāīūēō]|n)$/.test(String(x.r).toLowerCase()));
    return { n: P.length, origem: O.length, por, clip: P.filter((x) => x.clip).length, nome: P.filter((x) => x.nome).length, longa: longa.length, longaOk: longa.filter((x) => (x.k.match(/ー/g) || []).length === (String(x.r).match(/[āīūēō]/g) || []).length).length, fimOk: fimOk.length,
      frases: L.length, comKata: L.filter((f) => Z.ltPecas(f).some((t) => KT.test(t.t) && t.tipo === "banco")).length }; };
  Z.ktPorTxt = (por) => Object.entries(por).sort((a, b) => b[1] - a[1]).map(([l, n]) => `${n} do ${Z.ktLingua(l)}`).join(", ");

  // palavras com mais de uma entrada de etimologia no verbete
  Z.ktVarias = () => Object.entries(J().KTET || {}).map(([k, ets]) => ({ k, ets }));
  Z.ktVariasHtml = (k) => { const e = (J().KTET || {})[k] || []; return `<ol>${e.map((x) => `<li>do ${Z.ktLingua(x.l)} <i>${esc(x.w)}</i>${x.alt.length ? ` (ou ${x.alt.map((a) => `do ${Z.ktLingua(a[0])} <i>${esc(a[1])}</i>`).join(", ")}: o verbete não decide)` : ""}: ${esc(x.pt)} <small>· verbete: <span lang="en">${x.defs.slice(0, 2).map(esc).join("; ")}</span></small></li>`).join("")}</ol>`; };

  const frHtml = (y, tam) => Z.ltRuby(y.f, tam || 20, { i: y.i, n: y.n });

  /* nome: "As palavras em katakana das frases e de onde vêm" · matéria: Japonês · tema: JL06 */
  SIM.jaKtLista = (el, F, o) => { const P = Z.ktPalavras(o.frases); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const x = P[sel];
      q("[data-v=ps]").innerHTML = P.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(x.k, 34)}<br><i>${esc(x.r)}</i> · <b>${esc(x.pt)}</b><br>${Z.ktOrigemTxt(x)}${x.outras && x.outras.length ? `<br><small>(${Z.ktOutrasTxt(x)})</small>` : ""}</p>` + x.fr.map((y) => `<p>${frHtml(y)}<br>${esc(y.f.pt)} <small>(Tatoeba nº ${y.f.id}; tradução do site)</small></p>`).join("");
      q("[data-v=lt]").innerHTML = vis("palavras em katakana nas frases", P.length) + vis("frases com esta palavra", x.fr.length);
      q("[data-v=st]").innerHTML = "A origem é a primeira que a etimologia do verbete do Wiktionary escreve; o verbete às vezes dá outra, e o site não escolhe."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaKtLista._ult = { est: () => ({ k: P[sel].k, n: P[sel].fr.length, total: P.length, origem: q("[data-v=pal]").textContent }), poe: (k) => { const i = P.findIndex((y) => y.k === k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* nome: "De que língua veio esta palavra?" · matéria: Japonês · tema: JL06 */
  SIM.jaKtOrigem = (el, F, o) => { const P = Z.ktComOrigem(o.frases), chave = (x) => `${x.l}:${x.w}`;
    Z.quiz(el, P, (x) => { const er = [...new Map(Z.ktComOrigem(o.frases).concat(J().KATA.filter((y) => y.de === "wt" && y.lingua).map((y) => Z.ktDe(y.k))).filter((y) => y && y.l && chave(y) !== chave(x)).map((y) => [chave(y), y])).values()];
      return { id: x.k, pal: `${jp(x.k, 34)} <i>${esc(x.r)}</i><br>${frHtml(x.fr[0])}<br><small>${esc(x.fr[0].f.pt)}</small><br><small>De que língua, e de que palavra, a etimologia do verbete diz que ela veio?</small>`,
        certa: { v: chave(x), h: `do ${Z.ktLingua(x.l)}: <i>${esc(x.w)}</i>` }, erradas: er.map((y) => ({ v: chave(y), h: `do ${Z.ktLingua(y.l)}: <i>${esc(y.w)}</i>` })),
        dica: "Leia a palavra em voz alta, devagar, e tente ouvir a de origem. Cuidado: nem toda palavra veio do inglês.", porque: `${jp(x.k)} <i>${esc(x.r)}</i> (${esc(x.pt)}): ${Z.ktOrigemTxt(x)}, pela etimologia do verbete do Wiktionary.` }; }, "jaKtOrigem"); };

  /* nome: "Qual é a palavra em katakana?" · matéria: Japonês · tema: JL06 */
  SIM.jaKtQual = (el, F, o) => { const P = Z.ktComOrigem(o.frases);
    Z.quiz(el, P, (x) => { const er = [...new Set(Z.ktPalavras(o.frases).map((y) => y.k).concat(J().KATA.map((y) => y.k)).filter((k) => k !== x.k))];
      return { id: x.k, pal: `<p>A palavra veio ${Z.ktOrigemTxt(x)} e quer dizer <b>${esc(x.pt)}</b>.</p><small>Qual destas é ela, em katakana?</small>`,
        certa: { v: x.k, h: jp(x.k, 20) }, erradas: er.map((k) => ({ v: k, h: jp(k, 20) })),
        dica: "Leia cada opção em romaji e compare o som com a palavra de origem.", porque: `${jp(x.k)} se lê <i>${esc(x.r)}</i>. ${x.fr.length} frase${x.fr.length === 1 ? "" : "s"} do tema ${x.fr.length === 1 ? "usa" : "usam"} esta palavra.` }; }, "jaKtQual"); };
})();
