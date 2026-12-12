/* Alemão · Konjunktiv I e discurso indireto (DG20). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.KONJ1
     · frases: frases da Wikipedia ("Subjunctive mood", "Indirect speech") e de exemplos do Wiktionary; em cada uma, as formas verbais
       marcadas com o infinitivo, o modo (k1 = Konjunktiv I, k2 = Konjunktiv II, ind = indicativo), a pessoa, a oração e o conector. O
       gerador confere a frase na fonte e cada forma na tabela do verbo, no modo e na pessoa ditos;
     · fins (as seis terminações, lidas na frase da fonte), modelos (linha "Konjunktiv I" dos 11 verbos-modelo da Wikipedia) e cruz (a
       comparação dessas linhas com o dicionário), tempos, par, plus, longo, ex, expr (expressões fixas, com a definição do verbete), sei.
   As tabelas do Konjunktiv I de cada verbo (campo sub1) vêm do dicionário desde o DG09.
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md): a regra da fonte "radical do infinitivo + terminações"
   contra o dicionário (placarKj); em que pessoas o Konjunktiv I é igual ao presente do indicativo (placarKjIgual); o que a regra de
   substituição da fonte manda usar em cada casa (kjEscolha, placarKjEscolha); onde fica o verbo nas frases (placarKjFrases).
   O que é do site e é dito na tela: a mesma frase da fonte com o verbo em outro modo (kjTroca), conferida contra os pares da própria
   Wikipedia (placarKjTroca); o discurso indireto montado a partir de frases simples do tema da ordem das palavras (kjIndireta); as
   traduções. Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const de = (t) => `<span lang="de">${esc(t)}</span>`;
  const min = (w) => w[0].toLowerCase() + w.slice(1);
  const L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
  const BANCOS = ["VERB", "VERB2", "VERB3", "VERB4", "VERB5", "VERB6", "VERB7", "VERB8", "VERB9", "VERB10"];

  /* ---------- núcleo ---------- */
  Z.kjV = (w) => BANCOS.map((b) => (DE()[b] || {})[w]).find(Boolean) || null;
  let _todos = null;
  Z.kjTodos = () => _todos || (_todos = [...new Set(BANCOS.flatMap((b) => Object.keys(DE()[b] || {})))].filter((w) => { const v = Z.kjV(w); return v && v.sub1 && v.pres && v.sub2 && v.pret; }).sort((a, b) => Z.chaveOrdem(a).localeCompare(Z.chaveOrdem(b))));
  Z.KJ_PRON = ["ich", "du", "er", "wir", "ihr", "sie"];
  Z.KJ_PES = ["1ª do singular", "2ª do singular", "3ª do singular", "1ª do plural", "2ª do plural", "3ª do plural"];
  Z.KJ_MODO = { k1: "Konjunktiv I", k2: "Konjunktiv II", ind: "indicativo", wurde: "würde + infinitivo" };
  Z.KJ_CAMPO = { k1: "sub1", k2: "sub2", ind: "pres" };
  Z.kjFins = () => DE().KONJ1.fins;
  // separável: a tabela escreve "fange an"; a partícula é a segunda palavra, e a base é o infinitivo sem ela
  Z.kjPart = (w) => { const c = Z.kjV(w).sub1[0][0].split(" "); return c.length > 1 ? c[1] : ""; };
  Z.kjBase = (w) => { const p = Z.kjPart(w); return p && w.startsWith(p) ? w.slice(p.length) : w; };
  Z.kjRadical = (w) => { const b = Z.kjBase(w); return /en$/.test(b) ? b.slice(0, -2) : b.replace(/n$/, ""); };
  // a regra da fonte: radical do infinitivo + -e, -est, -e, -en, -et, -en
  Z.kjRegra = (w) => { const r = Z.kjRadical(w), p = Z.kjPart(w); return Z.kjFins().map((t) => r + t + (p ? " " + p : "")); };
  Z.kjConfere = (w) => { const v = Z.kjV(w), R = Z.kjRegra(w); return R.map((x, i) => v.sub1[i].includes(x)); };
  Z.placarKj = () => { const W = Z.kjTodos(); let ok = 0, n = 0, okV = 0; const fora = [];
    for (const w of W) { const c = Z.kjConfere(w), k = c.filter(Boolean).length; n += 6; ok += k; if (k === 6) okV++; else fora.push({ w, erradas: c.map((x, i) => (x ? null : i)).filter((x) => x !== null) }); }
    return { verbos: W.length, okV, n, ok, fora }; };
  // o Konjunktiv I é igual ao presente do indicativo? (todas as formas que o dicionário dá na casa do Konjunktiv I estão na casa do presente)
  Z.kjIgual = (w, pes) => { const v = Z.kjV(w); return v.sub1[pes].every((x) => v.pres[pes].includes(x)); };
  Z.kjIgual2 = (w, pes) => { const v = Z.kjV(w); return v.sub2[pes].every((x) => v.pret[pes].includes(x)); };
  Z.placarKjIgual = () => { const W = Z.kjTodos(), ig = [0, 0, 0, 0, 0, 0], dif = [[], [], [], [], [], []], igs = [[], [], [], [], [], []];
    for (const w of W) for (let i = 0; i < 6; i++) { if (Z.kjIgual(w, i)) { ig[i]++; igs[i].push(w); } else dif[i].push(w); }
    return { n: W.length, ig, dif, igs }; };
  // o que a regra de substituição da fonte manda usar: Konjunktiv I se ele se distingue do indicativo; senão o Konjunktiv II, se ele se
  // distingue do Präteritum; senão würde + infinitivo
  Z.kjEscolha = (w, pes) => { const v = Z.kjV(w), W = Z.kjV("werden");
    if (!Z.kjIgual(w, pes)) return { modo: "k1", forma: v.sub1[pes][0] };
    if (!Z.kjIgual2(w, pes)) return { modo: "k2", forma: v.sub2[pes][0] };
    return { modo: "wurde", forma: W.sub2[pes][0] + " " + w, aux: W.sub2[pes][0] }; };
  Z.placarKjEscolha = () => { const W = Z.kjTodos(), R = [0, 1, 2, 3, 4, 5].map(() => ({ k1: 0, k2: 0, wurde: 0 })); for (const w of W) for (let i = 0; i < 6; i++) R[i][Z.kjEscolha(w, i).modo]++; return { n: W.length, por: R }; };
  Z.kjEscolhaPorque = (w, pes) => { const v = Z.kjV(w), e = Z.kjEscolha(w, pes), p = Z.KJ_PRON[pes];
    return e.modo === "k1" ? `o Konjunktiv I (${p} ${v.sub1[pes][0]}) é diferente do presente (${p} ${v.pres[pes][0]}): vale o Konjunktiv I`
      : e.modo === "k2" ? `o Konjunktiv I (${p} ${v.sub1[pes][0]}) é igual ao presente; o Konjunktiv II (${p} ${v.sub2[pes][0]}) é diferente do Präteritum (${p} ${v.pret[pes][0]}): a fonte manda usar o Konjunktiv II`
        : `o Konjunktiv I (${p} ${v.sub1[pes][0]}) é igual ao presente, e o Konjunktiv II (${p} ${v.sub2[pes][0]}) é igual ao Präteritum: a fonte dá a saída com würde (${p} ${e.forma})`; };

  // ----- frases das fontes
  Z.kjFrases = () => DE().KONJ1.frases;
  Z.KJ_SUB = ["dass", "ob", "damit", "welche"];
  // palavras da frase, com a posição de cada forma marcada (fi), do particípio (pi) e da partícula separada (si)
  Z.kjTokens = (f) => { const toks = f.f.split(" ").map((w) => { const m = /^(.*?)([.,;:!?]*)$/.exec(w); return { t: m[1], depois: m[2] }; }), ini = []; let p = 0; for (const w of f.f.split(" ")) { ini.push(p); p += w.length + 1; }
    const acha = (pal, de0, ate) => { for (let i = 0; i < toks.length; i++) if (ini[i] >= de0 && ini[i] < ate && toks[i].t === pal) return i; return -1; };
    const fi = [], pi = [], si = [];
    for (const x of f.formas) { const a = f.f.indexOf(x.or), b = a + x.or.length; fi.push(acha(x.t, a, b)); pi.push(x.comp ? acha(x.comp.part, a, b) : -1); si.push(x.part ? acha(x.part, a, b) : -1); }
    return { toks, fi, pi, si }; };
  // a oração de uma forma: palavras, posição do verbo, se ele é a última palavra
  Z.kjOr = (x) => { const pal = x.or.split(" ").map((w) => w.replace(/[.,;:!?]/g, "")), i = pal.indexOf(x.t); return { pal, n: pal.length, i, ultima: i === pal.length - 1, segunda: i === 1, sub: Z.KJ_SUB.includes(x.con) }; };
  Z.kjItens = () => Z.kjFrases().flatMap((f, a) => f.formas.map((x, b) => ({ f, x, a, b })));
  Z.kjCor = { k1: "var(--materia)", k2: "var(--acc)", ind: "var(--ink2)" };
  Z.kjFraseHtml = (f, tam, o) => { o = o || {}; const T = Z.kjTokens(f);
    return `<span lang="de" style="font-size:${tam || 18}px;font-weight:600">${T.toks.map((t, i) => { const k = T.fi.indexOf(i), ep = T.pi.includes(i) || T.si.includes(i);
      if (k >= 0 && o.lacuna === k) return `<span style="letter-spacing:1px">____</span>${esc(t.depois)}`;
      if (o.semCor || (k < 0 && !ep)) return esc(t.t + t.depois);
      return k >= 0 ? `<b style="color:${Z.kjCor[f.formas[k].modo]};border-bottom:2px solid ${Z.kjCor[f.formas[k].modo]}">${esc(t.t)}</b>${esc(t.depois)}` : `<span style="border-bottom:2px dotted var(--ink3)">${esc(t.t)}</span>${esc(t.depois)}`; }).join(" ")}</span>`; };
  Z.kjPorque = (x) => { const v = Z.kjV(x.inf), p = Z.KJ_PRON[x.pes];
    return `${x.t} é ${Z.KJ_MODO[x.modo]} de ${x.inf} (${Z.KJ_PES[x.pes]}); no presente do indicativo seria ${p} ${v.pres[x.pes][0]}${x.comp ? `; com o particípio ${x.comp.part} forma o Perfekt do Konjunktiv I` : ""}${x.part ? `; a partícula ${x.part} fica no fim da oração` : ""}`; };
  Z.placarKjFrases = () => { const I = Z.kjItens(), por = { k1: 0, k2: 0, ind: 0 }; let k1p3 = 0, k1dif = 0, subN = 0, subUlt = 0, priN = 0, pri2 = 0; const priFora = [];
    for (const { f, x } of I) { por[x.modo]++; if (x.modo === "k1") { if (x.pes === 2) k1p3++; if (!Z.kjIgual(x.inf, x.pes)) k1dif++; }
      if (f.tipo !== "ind" || x.con === "und") continue; const o = Z.kjOr(x);
      if (o.sub) { subN++; if (o.ultima) subUlt++; } else { priN++; if (o.segunda) pri2++; else priFora.push(x.or); } }
    return { frases: Z.kjFrases().length, formas: I.length, por, k1p3, k1dif, subN, subUlt, priN, pri2, priFora, wp: Z.kjFrases().filter((f) => /^Wikipedia/.test(f.fonte)).length, indiretas: Z.kjFrases().filter((f) => f.tipo === "ind").length, formulas: Z.kjFrases().filter((f) => f.tipo === "form").length }; };

  // ----- a mesma frase da fonte com o verbo em outro modo (montagem do site)
  Z.kjJunta = (c) => { const p = c.split(" "); return p.length > 1 ? p[1] + p[0] : c; };
  Z.kjTroca = (f, modo, k) => { k = k || 0; const x = f.formas[k], T = Z.kjTokens(f), v = Z.kjV(x.inf), c = v[Z.KJ_CAMPO[modo]][x.pes][0], nova = x.junto ? Z.kjJunta(c) : c.split(" ")[0];
    return { f, modo, forma: nova, txt: T.toks.map((t, i) => (i === T.fi[k] ? (i === 0 ? nova[0].toUpperCase() + nova.slice(1) : nova) : t.t) + t.depois).join(" ") }; };
  Z.kjTrocaveis = () => Z.kjFrases().filter((f) => f.tipo === "ind" && f.formas.length === 1);
  // conferência contra a Wikipedia: os pares que a própria página escreve
  Z.placarKjTroca = () => { const FS = Z.kjFrases(), ach = (t) => FS.find((f) => f.f === t), Lz = [];
    for (const [de0, modo] of [["Er sagte, er ist Arzt.", "k1"], ["Er sagte, er sei Arzt.", "k2"], ["Er sagte, er sei Arzt.", "ind"], ["Er sagte, er hat keine Zeit.", "k1"], ["Er sagte, er habe keine Zeit.", "k2"], ["Er sagte, er habe keine Zeit.", "ind"], ["Hans gibt an, dass er täglich Sport treibt.", "k1"], ["Hans gibt an, dass er täglich Sport treibe.", "ind"]]) {
      const a = ach(de0); if (!a) continue; const t = Z.kjTroca(a, modo).txt, b = ach(t); Lz.push([`${Z.KJ_MODO[a.formas[0].modo]} → ${Z.KJ_MODO[modo]}`, t, !!b && b.formas[0].modo === modo]); }
    return { n: Lz.length, ok: Lz.filter((x) => x[2]).length, linhas: Lz }; };

  // ----- discurso indireto montado a partir de frases simples do tema da ordem das palavras (DG16), 3ª pessoa
  const EU = ["ich", "du", "wir", "ihr"];
  Z.kjDiretas = () => (Z.sbDassLista ? Z.sbDassLista() : []).filter((f) => Z.kjDireta(f));
  Z.kjDireta = (f) => { const c = Z.sbDass(f); if (!c) return null; const p0 = f.f.split(" ")[0]; if (EU.includes(p0.toLowerCase())) return null; const v = Z.kjV(c.lema); if (!v) return null;
    const pes = [2, 5].find((i) => v.pres[i].some((x) => x.split(" ")[0] === c.v)); if (pes === undefined) return null;   // só presente (e Perfekt e futuro, cujo auxiliar está no presente)
    return { f, c, v, pes, lema: c.lema }; };
  Z.kjIndireta = (f, comDass) => { const d = Z.kjDireta(f); if (!d) return null; const { c, pes, lema } = d, e = Z.kjEscolha(lema, pes), sep = c.fim === "sep", part = sep ? Z.kjPart(lema) : "";
    let txt;
    if (comDass) { const P = c.sub.split(" "); P.pop(); const fim = e.modo === "wurde" ? `${lema} ${e.aux}` : sep ? Z.kjJunta(e.forma) : e.forma; txt = `Er sagte, ${P.join(" ")} ${fim}.`; }
    else { const P = f.f.replace(/\.$/, "").split(" "), iv = P.indexOf(c.v), prim = Z.pal(P[0]) && (Z.pal(P[0]).classe === "Noun" || Z.pal(P[0]).prop) ? P[0] : min(P[0]);
      if (iv < 0) return null; P[0] = prim;
      if (e.modo === "wurde") { P[iv] = e.aux; if (sep && P[P.length - 1] === part) P.pop(); P.push(lema); } else P[iv] = e.forma.split(" ")[0];
      txt = `Er sagte, ${P.join(" ")}.`; }
    return { f, direta: `Er sagte: "${f.f}"`, txt, modo: e.modo, forma: e.forma, pes, lema, comDass: !!comDass, porque: Z.kjEscolhaPorque(lema, pes) }; };

  /* ---------- laboratórios ---------- */
  const opcoesVerbo = (W, sel) => W.map((w) => `<option value="${esc(w)}" ${w === sel ? "selected" : ""}>${esc(w)}</option>`).join("");

  /* nome: "Konjunktiv I ao lado do indicativo" · matéria: Alemão · tema: DG20 */
  SIM.deKjTabela = (el, F) => { const W = Z.kjTodos(); let w = "gehen";
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="padding:4px 18px"><label>verbo: <select data-v="sel" lang="de" style="font-size:16px;padding:4px 8px">${opcoesVerbo(W, w)}</select></label>${botoes([["sein", "sein"], ["haben", "haben"], ["gehen", "gehen"], ["können", "können"], ["arbeiten", "arbeiten"], ["machen", "machen"]], "w", w)}</div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const v = Z.kjV(w); let ig = 0;
      q("[data-v=lt]").innerHTML = tab(["pessoa", "presente (indicativo)", "Konjunktiv I", "dá para ver?", "no discurso indireto, a fonte manda"], [0, 1, 2, 3, 4, 5].map((i) => { const e = Z.kjIgual(w, i), c = Z.kjEscolha(w, i); if (e) ig++;
        return L([Z.KJ_PRON[i], de(v.pres[i].join(" / ")), `<b style="color:${e ? "var(--ink3)" : "var(--materia)"}">${de(v.sub1[i].join(" / "))}</b>`, e ? "não: igual" : "sim", `${de(c.forma)} <span style="color:var(--ink3);font-size:13px">(${Z.KJ_MODO[c.modo]})</span>`]); }).join(""));
      q("[data-v=st]").textContent = `${w} (${v.pt}): em ${ig} das 6 pessoas o Konjunktiv I é igual ao presente do indicativo. A última coluna aplica a regra da fonte: Konjunktiv I quando ele se distingue; senão Konjunktiv II; se este for igual ao Präteritum, würde + infinitivo. Tabelas do dicionário; ${W.length} verbos.`; };
    const poe = (x) => { if (!Z.kjV(x)) return; w = x; q("[data-v=sel]").value = x; el.querySelectorAll("[data-w]").forEach((b) => b.tagName === "BUTTON" && b.setAttribute("aria-pressed", b.dataset.w === x)); desenha(); };
    q("[data-v=sel]").addEventListener("change", (e) => poe(e.target.value)); el.querySelectorAll("button[data-w]").forEach((b) => b.addEventListener("click", () => poe(b.dataset.w)));
    SIM.deKjTabela._ult = { poe, lista: () => W, est: () => ({ w, linhas: [...el.querySelectorAll("tr[data-w]")].map((tr) => [...tr.children].map((c) => c.textContent)), st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Konjunktiv I: as contas do tema" · matéria: Alemão · tema: DG20 */
  SIM.deKjRegra = (el, F) => { let modo = "regra";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["regra", "a regra de formação"], ["igual", "igual ao indicativo?"], ["escolha", "o que usar em cada pessoa"], ["frases", "as frases das fontes"], ["fonte", "contra a Wikipedia"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const K = DE().KONJ1;
      if (modo === "regra") { const P = Z.placarKj(); q("[data-v=lt]").innerHTML = tab(["o que se conta", "medida"], L(["casas (verbo × pessoa) em que radical + terminação dá uma forma do dicionário", `${P.ok} de ${P.n}`]) + L(["verbos em que as seis casas batem", `${P.okV} de ${P.verbos}`]))
          + tab(["verbo fora da regra", "casas que não batem", "o que o dicionário dá"], P.fora.map((x) => L([de(x.w), x.erradas.map((i) => Z.KJ_PRON[i]).join(", "), de(x.erradas.map((i) => Z.kjV(x.w).sub1[i].join(" / ")).join("; "))])).join(""));
        q("[data-v=st]").textContent = `Regra da fonte: radical do infinitivo + ${Z.kjFins().map((t) => "-" + t).join(", ")}. Aqui o radical é o infinitivo sem -en (ou sem -n, quando não há -en). Fora ficam sein (a fonte avisa: radical sei-, sem terminação na 1ª e na 3ª do singular) e os verbos em -eln e -ern, cujo plural repete o infinitivo.`; }
      else if (modo === "igual") { const P = Z.placarKjIgual(); q("[data-v=lt]").innerHTML = tab(["pessoa", "Konjunktiv I igual ao presente", "diferente", "os diferentes (até 8)"], [0, 1, 2, 3, 4, 5].map((i) => L([Z.KJ_PRON[i], `${P.ig[i]} de ${P.n}`, P.n - P.ig[i], P.dif[i].length > 8 ? "muitos" : de(P.dif[i].join(", "))])).join(""));
        q("[data-v=st]").textContent = `Na 3ª do singular (er, sie, es) o Konjunktiv I se distingue em ${P.n - P.ig[2]} de ${P.n} verbos: é onde ele aparece nos textos. Em wir e em sie (plural) só se distingue em ${P.dif[3].join(" e ")}. Vale "igual" quando todas as formas que o dicionário dá para o Konjunktiv I estão também na casa do presente.`; }
      else if (modo === "escolha") { const P = Z.placarKjEscolha(); q("[data-v=lt]").innerHTML = tab(["pessoa", "Konjunktiv I", "Konjunktiv II", "würde + infinitivo"], P.por.map((r, i) => L([Z.KJ_PRON[i], r.k1, r.k2, r.wurde])).join(""));
        q("[data-v=st]").textContent = `Para cada um dos ${P.n} verbos e cada pessoa, o que a regra de substituição da fonte manda usar no discurso indireto: Konjunktiv I se ele é diferente do presente; senão o Konjunktiv II, se ele é diferente do Präteritum; senão würde + infinitivo. A própria fonte diz que, em textos longos, o Konjunktiv pode ficar como está.`; }
      else if (modo === "frases") { const P = Z.placarKjFrases(); q("[data-v=lt]").innerHTML = tab(["o que se conta", "medida"], L(["formas marcadas: Konjunktiv I, Konjunktiv II, indicativo", `${P.por.k1}, ${P.por.k2}, ${P.por.ind}`]) + L(["formas de Konjunktiv I que estão na 3ª do singular", `${P.k1p3} de ${P.por.k1}`]) + L(["formas de Konjunktiv I diferentes do presente do indicativo", `${P.k1dif} de ${P.por.k1}`])
          + L(["oração com dass, ob, damit ou palavra interrogativa: o verbo é a última palavra", `${P.subUlt} de ${P.subN}`]) + L(["oração sem conector: o verbo é a segunda palavra", `${P.pri2} de ${P.priN}`]));
        q("[data-v=st]").textContent = `${P.frases} frases (${P.wp} da Wikipedia): ${P.indiretas} de discurso indireto e ${P.formulas} de fórmula ou desejo; ${P.formas} formas marcadas. O gerador não exige posição: ela é contada aqui. Fora da segunda palavra: "${P.priFora.join('"; "')}" (o que vem antes do verbo tem duas palavras e ocupa uma posição só). A oração "und trainiere fleißig" fica fora das duas contas.`; }
      else { const M = Z.placarKjTroca(), C = K.cruz; q("[data-v=lt]").innerHTML = tab(["troca", "o que o site monta", "está na Wikipedia?"], M.linhas.map((x) => L([x[0], de(x[1]), x[2] ? "sim" : "não"])).join(""));
        q("[data-v=st]").textContent = `A troca de modo do site (o verbo pela forma da tabela, na mesma pessoa) refaz ${M.ok} de ${M.n} frases que a própria Wikipedia escreve. Linha "Konjunktiv I" dos 11 verbos-modelo da Wikipedia contra o dicionário: ${C.ok} de ${C.n} casas iguais${C.fora.length ? `; diferentes: ${C.fora.join("; ")} (a página escreve handlen; o dicionário, handeln)` : ""}.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deKjRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("tr[data-w]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Monte o Konjunktiv I: radical e terminação" · matéria: Alemão · tema: DG20 */
  SIM.deKjMonta = (el, F) => { const W = Z.kjTodos(); let w = "kommen", pes = 2;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="padding:4px 18px"><label>verbo: <select data-v="sel" lang="de" style="font-size:16px;padding:4px 8px">${opcoesVerbo(W, w)}</select></label></div><div class="bts" style="padding:4px 18px">${botoes(Z.KJ_PRON.map((p, i) => [String(i), p]), "p", String(pes))}</div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const v = Z.kjV(w), r = Z.kjRadical(w), p = Z.kjPart(w), R = Z.kjRegra(w)[pes], ok = v.sub1[pes].includes(R), t = Z.kjFins()[pes];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0">${de(w)} (${esc(v.pt)}) → radical ${de(r + "-")}${p ? ` (base ${de(Z.kjBase(w))}; a partícula ${de(p)} vai separada)` : ""} + terminação ${de("-" + t)}</p><p style="text-align:center;margin:12px 0"><span lang="de" data-v="res" style="font-size:24px;font-weight:700">${esc(Z.KJ_PRON[pes] + " " + R)}</span></p>`
        + `<p style="text-align:center;margin:6px 0;color:${ok ? "var(--ok)" : "var(--warn)"};font-weight:700">${ok ? "igual ao dicionário" : `a regra não acerta esta casa: o dicionário dá ${v.sub1[pes].join(" / ")}`}</p><p style="text-align:center;margin:4px 0;color:var(--ink2)">Presente do indicativo: ${de(Z.KJ_PRON[pes] + " " + v.pres[pes].join(" / "))} · ${Z.kjIgual(w, pes) ? "igual: aqui o Konjunktiv I não se vê" : "diferente: aqui o Konjunktiv I se vê"}</p></div>`;
      q("[data-v=st]").textContent = `Regra da fonte: radical do infinitivo + ${Z.kjFins().map((x) => "-" + x).join(", ")}. A vogal do radical não muda (er gebe, e não "gibe"), mesmo nos verbos que a trocam no presente. ${W.length} verbos; as contas da regra estão no laboratório das contas.`; };
    const poe = (x, i) => { if (!Z.kjV(x)) return; w = x; pes = i; q("[data-v=sel]").value = x; el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.p === String(i))); desenha(); };
    q("[data-v=sel]").addEventListener("change", (e) => poe(e.target.value, pes)); liga(el, "p", (i) => { pes = +i; desenha(); });
    SIM.deKjMonta._ult = { poe, est: () => ({ w, pes, res: q("[data-v=res]").textContent, t: q("[data-v=lt]").textContent }) }; desenha(); };

  // base dos laboratórios de pergunta com botões
  const quiz = (el, o) => { let r = rng(1), k = 0, res = null, certos = 0, feitos = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), I = o.itens;
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === o.certa(I[k])) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${o.mostra(I[k], res)}</div>`;
      q("[data-v=ops]").innerHTML = ops.map(([c, n]) => `<button class="bt" ${o.lang ? 'lang="de"' : ""} data-o="${esc(c)}" ${res !== null ? "disabled" : ""} style="${res !== null && c === o.certa(I[k]) ? "border-color:var(--ok)" : ""}">${esc(n)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${o.rodape}`; };
    const arma = () => { res = null; ops = o.ops(I[k], r); desenha(); };
    const prox = () => { let n; do { n = o.sorteia ? o.sorteia(r) : Math.floor(r() * I.length); } while (n === k && I.length > 1); k = n; arma(); };
    q("[data-v=prox]").addEventListener("click", prox);
    const U = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; arma(); }, responde, itens: () => I, est: () => ({ k, certa: o.certa(I[k]), ops: ops.map((x) => x[0]), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; arma(); return U; };
  const meio = (I, teste) => (r) => { const A = I.map((x, i) => i).filter((i) => teste(I[i])), B = I.map((x, i) => i).filter((i) => !teste(I[i])), P = r() < 0.5 && A.length ? A : B.length ? B : A; return P[Math.floor(r() * P.length)]; };

  // 3ª do singular: verbos em que indicativo, Konjunktiv I e Konjunktiv II não têm nenhuma forma em comum
  Z.kjTres = () => Z.kjTodos().filter((w) => { const v = Z.kjV(w), a = v.pres[2], b = v.sub1[2], c = v.sub2[2]; return !a.some((x) => b.includes(x) || c.includes(x)) && !b.some((x) => c.includes(x)) && !c.some((x) => v.pret[2].includes(x)); });
  /* nome: "Indicativo, Konjunktiv I ou Konjunktiv II?" · matéria: Alemão · tema: DG20 */
  SIM.deKjModo = (el, F) => { const I = Z.kjTres().flatMap((w) => ["ind", "k1", "k2"].map((m) => ({ w, m })));
    SIM.deKjModo._ult = quiz(el, { itens: I, certa: (x) => x.m, ops: () => [["ind", "indicativo (presente)"], ["k1", "Konjunktiv I"], ["k2", "Konjunktiv II"]], rodape: `${I.length / 3} verbos em que as três formas da 3ª do singular são diferentes entre si (e o Konjunktiv II é diferente do Präteritum). Formas do dicionário.`,
      mostra: (x, res) => { const v = Z.kjV(x.w); return `<p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:24px;font-weight:700">er ${esc(v[Z.KJ_CAMPO[x.m]][2][0])}</span></p><p style="text-align:center;color:var(--ink2);margin:2px 0">verbo ${de(x.w)} (${esc(v.pt)})</p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">Em que modo está a forma?</p>` : fb(res === x.m, `${Z.KJ_MODO[x.m]}.`) + `<p style="text-align:center">indicativo ${de("er " + v.pres[2][0])} · Konjunktiv I ${de("er " + v.sub1[2][0])} · Konjunktiv II ${de("er " + v.sub2[2][0])}</p>`); } }); };

  /* nome: "Dá para ver o Konjunktiv I? Igual ou diferente do indicativo" · matéria: Alemão · tema: DG20 */
  SIM.deKjIgual = (el, F) => { const I = Z.kjTodos().flatMap((w) => [0, 1, 2, 3, 4, 5].map((i) => ({ w, i }))), c = (x) => (Z.kjIgual(x.w, x.i) ? "igual" : "dif");
    SIM.deKjIgual._ult = quiz(el, { itens: I, certa: c, ops: () => [["igual", "igual ao presente do indicativo"], ["dif", "diferente"]], sorteia: meio(I, (x) => Z.kjIgual(x.w, x.i)), rodape: `${I.length} casas (verbo × pessoa); metade dos sorteios cai nas iguais. Quando é igual, o leitor não vê o Konjunktiv I: por isso a fonte manda trocar pelo Konjunktiv II.`,
      mostra: (x, res) => { const v = Z.kjV(x.w), p = Z.KJ_PRON[x.i], e = Z.kjEscolha(x.w, x.i); return `<p style="text-align:center;margin:4px 0;color:var(--ink2)">Konjunktiv I de ${de(x.w)} (${esc(v.pt)}), ${Z.KJ_PES[x.i]}:</p><p style="text-align:center;margin:10px 0"><span lang="de" style="font-size:24px;font-weight:700">${esc(p + " " + v.sub1[x.i][0])}</span></p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">Essa forma é igual à do presente do indicativo?</p>` : fb(res === c(x), `presente do indicativo: ${de(p + " " + v.pres[x.i].join(" / "))}.`) + `<p style="text-align:center">No discurso indireto, a regra da fonte dá ${de(p + " " + e.forma)} (${Z.KJ_MODO[e.modo]}).</p>`); } }); };

  Z.kjLacunaItens = () => Z.kjItens().filter(({ x }) => x.modo === "k1");
  Z.kjLacunaOps = ({ x }, r) => { const v = Z.kjV(x.inf), g = (c) => (x.junto ? Z.kjJunta(c) : c.split(" ")[0]), base = x.junto ? x.inf : Z.kjBase(x.inf), o = [g(v.pres[x.pes][0]), g(v.sub2[x.pes][0]), base].filter((w, i, a) => w !== x.t && a.indexOf(w) === i); o.splice(Math.floor(r() * (o.length + 1)), 0, x.t); return o; };
  /* nome: "Complete com o Konjunktiv I" · matéria: Alemão · tema: DG20 */
  SIM.deKjLacuna = (el, F) => { const I = Z.kjLacunaItens();
    SIM.deKjLacuna._ult = quiz(el, { itens: I, lang: true, certa: (it) => it.x.t, ops: (it, r) => Z.kjLacunaOps(it, r).map((w) => [w, w]), rodape: `${I.length} formas de Konjunktiv I nas frases das fontes. As outras opções são o presente do indicativo, o Konjunktiv II e o infinitivo do mesmo verbo. A fonte diz que o indicativo e o Konjunktiv II também se usam: aqui se pede a forma do Konjunktiv I, que é a que a frase da fonte traz.`,
      mostra: (it, res) => `<p style="text-align:center;margin:10px 0">${Z.kjFraseHtml(it.f, it.f.f.length > 90 ? 16 : 20, { lacuna: res === null ? it.b : -1, semCor: res === null })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(it.f.pt)}</p>` + (res === null ? `<p style="text-align:center;color:var(--ink2)">Qual é a forma do Konjunktiv I de ${de(it.x.inf)}?</p>` : fb(res === it.x.t, Z.kjPorque(it.x) + ".") + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(it.f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "Clique nos verbos conjugados do discurso indireto" · matéria: Alemão · tema: DG20 */
  SIM.deKjFrase = (el, F) => { const FS = Z.kjFrases(); let r = rng(1), k = 1, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.kjTokens(FS[k]).fi.slice().sort((a, b) => a - b);
    const desenha = () => { const f = FS[k], T = Z.kjTokens(f), A = alvo(), n = f.formas.length;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.2">${T.toks.map((t, i) => `<button class="bt peq" lang="de" data-t="${i}" aria-pressed="${sel.includes(i)}" style="font-size:${f.f.length > 90 ? 14 : 17}px;${res !== null && A.includes(i) ? "border-color:var(--ok)" : ""}">${esc(t.t)}</button>${esc(t.depois)}`).join(" ")}</p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">${f.tipo === "ind" ? `Clique ${n === 1 ? "no verbo conjugado" : `nos ${n} verbos conjugados`} da fala relatada (não no verbo de dizer).` : "Clique no verbo conjugado da fórmula."}</p>` : fb(res, f.formas.map((x) => Z.kjPorque(x)).join(". ") + ".") + `<p style="text-align:center">${Z.kjFraseHtml(f, f.f.length > 90 ? 15 : 18)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`) + `</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${FS.length} frases das fontes. Depois de conferir, a cor mostra o modo: Konjunktiv I na cor da matéria, Konjunktiv II em destaque, indicativo em cinza.`; };
    const clica = (i) => { if (res !== null) return; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat(i); desenha(); };
    const confere = () => { if (res !== null) return; const A = alvo(); res = sel.length === A.length && A.every((i) => sel.includes(i)); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deKjFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, lista: () => FS, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.kjTokens(FS[k]).toks.map((t) => t.t) }) }; desenha(); };

  /* nome: "Do discurso direto ao indireto" · matéria: Alemão · tema: DG20 */
  SIM.deKjIndireta = (el, F) => { const I = Z.kjDiretas(); let k = 0, dass = false;
    el.insertAdjacentHTML("beforeend", `<div style="padding:0 18px"><div class="bts" style="margin:4px 0"><button class="bt peq" data-v="ant">◀ frase</button><button class="bt peq" data-v="seg">frase ▶</button></div><div class="bts" style="margin:4px 0">${botoes([["nao", "sem dass (verbo em segundo)"], ["sim", "com dass (verbo no fim)"]], "d", "nao")}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const m = Z.kjIndireta(I[k], dass), f = I[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;color:var(--ink3);font-size:14px">Fala direta (frase da fonte dentro das aspas; ${esc(f.fonte)}):</p><p style="text-align:center;margin:6px 0"><span lang="de" style="font-size:18px">${esc(m.direta)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">"${esc(f.pt)}"</p>`
        + `<p style="text-align:center;margin:14px 0 6px"><span lang="de" data-v="txt" style="font-size:22px;font-weight:600">${esc(m.txt)}</span></p><p style="text-align:center;margin:6px 0">${esc(m.porque[0].toUpperCase() + m.porque.slice(1))}.</p><p style="text-align:center;margin:4px 0;color:var(--ink2)">${dass ? "Com dass, o verbo conjugado fecha a oração." : "Sem dass, a oração fica na ordem de oração principal: verbo conjugado em segundo lugar."}</p></div>`;
      q("[data-v=st]").textContent = `Frase ${k + 1} de ${I.length}. Montagem do site: "Er sagte" + a frase da fonte com o verbo conjugado trocado pela forma que a regra de substituição escolhe, na mesma pessoa. Só entram frases simples na 3ª pessoa, com o verbo conjugado no presente (o site não troca os pronomes: ich não vira er). A troca de modo é conferida contra a Wikipedia no laboratório das contas.`; };
    q("[data-v=ant]").addEventListener("click", () => { k = (k + I.length - 1) % I.length; desenha(); }); q("[data-v=seg]").addEventListener("click", () => { k = (k + 1) % I.length; desenha(); }); liga(el, "d", (d) => { dass = d === "sim"; desenha(); });
    SIM.deKjIndireta._ult = { poe: (i, d) => { k = i; dass = !!d; el.querySelectorAll("[data-d]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.d === (d ? "sim" : "nao"))); desenha(); }, lista: () => I, est: () => ({ k, dass, f: I[k].f, txt: q("[data-v=txt]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Escreva o Konjunktiv I" · matéria: Alemão · tema: DG20 */
  SIM.deKjEscreve = (el, F) => { const W = Z.kjTodos(), I = W.flatMap((w) => [0, 1, 2, 3, 4, 5].map((i) => [w, i])); let r = rng(1), k = I.findIndex((x) => x[0] === "haben" && x[1] === 2), res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div style="padding:6px 18px"><div class="bts" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="a forma do Konjunktiv I" placeholder="a forma" style="font-size:18px;padding:6px 10px;width:240px"></div><div data-v="tec"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), limpa = (t) => t.trim().replace(/\s+/g, " ").replace(/^(ich|du|er|sie|es|wir|ihr) /, "");
    if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), q("[data-v=in]")); }
    const desenha = () => { const [w, i] = I[k], v = Z.kjV(w), p = Z.KJ_PRON[i];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="font-size:22px;font-weight:600">${esc(w)}</span> <span style="color:var(--ink2)">(${esc(v.pt)})</span></p><p style="text-align:center;margin:6px 0">Escreva o Konjunktiv I na <b>${Z.KJ_PES[i]}</b>: ${de(p)} …</p>`
        + (res === null ? "" : fb(res, de(p + " " + v.sub1[i].join(" / "))) + `<p style="text-align:center;margin:4px 0">Presente do indicativo: ${de(p + " " + v.pres[i].join(" / "))} (${Z.kjIgual(w, i) ? "igual" : "diferente"}).</p>`) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${W.length} verbos × 6 pessoas; metade dos sorteios cai na 3ª do singular. Vale qualquer forma que o dicionário dá na casa; nos separáveis, a partícula vai separada (fange an). O pronome pode ser escrito ou não.`; };
    const responde = (t) => { if (res !== null) return; const [w, i] = I[k]; res = Z.kjV(w).sub1[i].includes(limpa(t)); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = r() < 0.5 ? Math.floor(r() * W.length) * 6 + 2 : Math.floor(r() * I.length); } while (n === k); k = n; res = null; q("[data-v=in]").value = ""; desenha(); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deKjEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (w, i) => { k = I.findIndex((x) => x[0] === w && x[1] === i); res = null; q("[data-v=in]").value = ""; desenha(); }, responde, lista: () => I, est: () => ({ w: I[k][0], pes: I[k][1], certas: Z.kjV(I[k][0]).sub1[I[k][1]], res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); };
})();
