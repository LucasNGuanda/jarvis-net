/* Japonês · juntar orações: conectores e orações que explicam um substantivo (JG19).
   Tudo sai de SIM.JA.JUNT (GERADO: frases da "Japanese grammar", da tabela de usos da "Japanese particles" e da cópula, cortadas em
   pedaços pelo site e conferidas letra por letra contra a fonte; frases de regra da "Japanese grammar") e da tabela dos adjetivos
   do JG11.
   Do site, e medido (placares calculados na hora):
   - forma polida antes do substantivo × antes do conector: a gramática diz que, antes do substantivo, o verbo "em geral" não vai
     para a forma polida; o site conta, nas frases da fonte, quantas orações terminam em ます/です antes do substantivo e antes de
     cada conector;
   - だ ou な: regra do site feita das fontes (antes de substantivo e de の/ので/のに, な; no fim e antes dos outros conectores, だ),
     medida nas frases da fonte e na tabela do JG11; a tabela de radicais da cópula da mesma página escreve である como forma
     atributiva, e a tela mostra isso;
   - o treino de lacuna nunca oferece como errado um conector da mesma família (a família é divisão do site, dita na tela). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const U = () => J().JUNT;

  /* ---------------- conectores */
  Z.JN_FAM_PT = { motivo: "motivo", tempo: "tempo", contraste: "contraste", pena: "pena", finalidade: "finalidade", soma: "soma de razões", condicao: "condição", sequencia: "sequência" };
  /* famílias de cada conector (divisão do site): dois conectores com uma família em comum nunca são opção errada um do outro */
  Z.JN_FAMS = { "から": ["motivo", "tempo"], "ので": ["motivo"], "のに": ["contraste", "pena", "finalidade"], "けど": ["contraste"], "が": ["contraste"],
    "し": ["soma", "motivo"], "と": ["condicao"], "なら": ["condicao"], "て": ["sequencia"], "で": ["sequencia"] };
  Z.jnCon = () => U().con;
  Z.jnConectores = () => [...new Set(U().con.map((c) => c.con))];
  Z.jnDoCon = (k) => U().con.filter((c) => c.con === k);
  Z.jnInfo = (k) => U().conInfo[k];
  /* frase com o conector destacado (ou trocado por uma lacuna) */
  Z.jnConHtml = (c, tam, lacuna) => c.pedacos.map((p) => { const m = /^\[(.*)\](.*)$/.exec(p) || /^(.*?)\[(.*)\]$/.exec(p);
    if (!m) return jp(p, tam); if (p[0] === "[") return (lacuna ? `<b style="color:var(--materia)">＿＿</b>` : `<b style="color:var(--materia)">${jp(m[1], tam)}</b>`) + jp(m[2], tam);
    return jp(m[1], tam) + (lacuna ? `<b style="color:var(--materia)">＿＿</b>` : `<b style="color:var(--materia)">${jp(m[2], tam)}</b>`); }).map((h, i) => (i && /^[、。…？！」]/.test(c.pedacos[i]) ? "" : i ? " " : "") + h).join("");
  Z.jnLacunaItens = () => U().con.filter((c) => !["て/e", "で/e", "のに/pena", "のに/para"].includes(c.sent));
  Z.jnErradas = (k) => { const F = Z.JN_FAMS[k] || []; return Z.jnConectores().filter((x) => x !== k && !["て", "で"].includes(x) && !(Z.JN_FAMS[x] || []).some((f) => F.includes(f))); };

  /* ---------------- forma polida: antes do conector × antes do substantivo */
  Z.jnPolida = (t) => /(ます|です|ました|でした|ません)$/.test(t.replace(/[、。！？…」』\s]+$/u, ""));
  Z.placarJnPol = () => { const C = U().con, R = U().rel;
    return { con: { total: C.length, pol: C.filter((c) => Z.jnPolida(c.antes)).map((c) => c.con) },
      rel: { total: R.length, pol: R.filter((r) => Z.jnPolida(r.oracao.join(""))).map((r) => r.subst) } }; };

  /* ---------------- orações que explicam um substantivo */
  Z.JN_TIPO = { oracao: "oração que explica um substantivo", adj: "adjetivo antes do substantivo", no: "oração que vira substantivo com の" };
  Z.jnRel = (tipo) => U().rel.filter((r) => !tipo || r.tipo === tipo);
  Z.jnRelHtml = (r, tam, o) => { o = o || {}; const c = o.semCor ? "inherit" : "var(--materia)";
    const ora = r.oracao.map((p) => jp(p, tam)).join(" ");
    return `${r.antes ? jp(r.antes, tam) + " " : ""}<span style="border-bottom:2px solid ${o.semCor ? "transparent" : "var(--mod)"};padding-bottom:2px">${ora}</span> <b style="color:${c}">${o.lacuna ? "＿＿" : jp(r.subst, tam)}</b>${r.depois ? " " + jp(r.depois, tam) : ""}`; };
  /* a frase vem na ordem da fonte: a oração antes, o substantivo logo depois (o gerador conferiu); a ordem inversa é a do português */
  Z.jnOrdens = (r) => { const o = r.oracao.join(""), s = r.subst;
    return { certa: o + s, erradas: [s + o, s + r.oracao.slice().reverse().join(""), r.oracao.slice().reverse().join("") + s].filter((x, i, a) => x !== o + s && a.indexOf(x) === i) }; };
  Z.jnMontaveis = () => U().rel.filter((r) => r.oracao.length + 1 >= 2);

  /* ---------------- だ ou な */
  Z.JN_CAT = { subst: "substantivo", no: "の, ので, のに", conector: "outro conector", fim: "fim da frase" };
  Z.jnNaRegra = (cat, o) => ((o || {}).estraga ? "だ" : ["subst", "no"].includes(cat) ? "な" : "だ");
  Z.jnNa = () => U().na;
  Z.placarJnNa = (o) => { const L = U().na; return { total: L.length, bate: L.filter((x) => Z.jnNaRegra(x.cat, o) === x.f).length, foge: L.filter((x) => Z.jnNaRegra(x.cat, o) !== x.f).map((x) => x.w + x.f + x.seg) }; };
  /* conferência à parte: a tabela dos adjetivos do JG11 (adjetivos em -na) */
  Z.jnNaJG11 = () => { const L = J().ADJS.lista.filter((a) => a.tipo === "na"), atr = [], pres = [];
    L.forEach((a) => { (a.f.atr || []).forEach((f) => atr.push({ k: f.k, ok: /な$/.test(f.k) })); (a.f.pres || []).forEach((f) => pres.push({ k: f.k, ok: /だ$/.test(f.k) })); });
    return { atr, pres, atrOk: atr.filter((x) => x.ok).length, presOk: pres.filter((x) => x.ok).length }; };
  Z.jnNaHtml = (x, tam, lacuna) => { const s = x.jp, i = s.indexOf(x.w + x.f + x.seg), a = i + x.w.length;
    return jp(s.slice(0, a), tam) + `<b style="color:var(--materia)">${lacuna ? "＿" : jp(x.f, tam)}</b>` + jp(s.slice(a + x.f.length), tam); };

  /* ---------------- o que liga as partes desta frase? */
  Z.JN_LIGA = { con: "um conector entre duas orações", oracao: Z.JN_TIPO.oracao, adj: Z.JN_TIPO.adj, no: Z.JN_TIPO.no };
  Z.jnLigaItens = () => [...U().con.filter((c) => !["て/e", "で/e"].includes(c.sent)).map((c) => ({ tipo: "con", c })), ...U().rel.map((r) => ({ tipo: r.tipo, r }))];

  /* nome: "Os conectores e as frases da fonte" · matéria: Japonês · tema: JG19 */
  SIM.jaJnCon = (el, F) => { const K = Z.jnConectores(); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ks" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ k: K[sel], n: Z.jnDoCon(K[sel]).length, total: K.length, frases: Z.jnCon().length });
    const desenha = () => { const k = K[sel], I = Z.jnInfo(k), L = Z.jnDoCon(k);
      q("[data-v=ks]").innerHTML = K.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${x}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(k, 32)}</p><p>${I.pt} <small>(tradução do site)</small>${I.en ? `<br><small lang="en">Na fonte: "${I.en}"</small>` : ""}</p>` +
        L.map((c) => `<p>${Z.jnConHtml(c, 19)}<br><i>${c.ro}</i><br><small lang="en">"${c.en}"</small><br>${c.pt} <small>(tradução do site) · sentido: <b>${c.sentPt}</b> · ${c.pag}</small></p>`).join("");
      q("[data-v=lt]").innerHTML = vis("frases da fonte com este conector", L.length) + vis("família (do site)", [...new Set(L.map((c) => Z.JN_FAM_PT[c.fam]))].join(", "));
      q("[data-v=st]").innerHTML = "O conector vem no fim da primeira oração, logo depois do verbo, do adjetivo ou da cópula. Os pedaços de cada frase são corte do site; o texto, letra por letra, é o da fonte."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaJnCon._ult = { est, poe: (k) => { const i = K.indexOf(k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* nome: "Que conector falta?" · matéria: Japonês · tema: JG19 */
  SIM.jaJnLacuna = (el, F) => { const L = Z.jnLacunaItens();
    Z.quiz(el, L, (c) => ({ id: c.jp, pal: `<p>${Z.jnConHtml(c, 24, true)}</p><p>${c.pt}</p><small>Que conector a fonte usa na lacuna?</small>`,
      certa: { v: c.con, h: jp(c.con, 20) }, erradas: Z.jnErradas(c.con).map((k) => ({ v: k, h: jp(k, 20) })),
      dica: `A tradução fala de ${Z.JN_FAM_PT[c.fam]}.`,
      porque: `A fonte escreve ${jp(c.con)}, no sentido "${c.sentPt}". As opções erradas são sempre de outra família, para não haver duas certas.` }), "jaJnLacuna"); };

  /* nome: "A oração que explica um substantivo" · matéria: Japonês · tema: JG19 */
  SIM.jaJnRel = (el, F) => { const L = Z.jnRel(); let sel = 0, cor = true;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ks" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="cor" aria-pressed="false">esconder o destaque</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ i: sel, subst: L[sel].subst, tipo: L[sel].tipo, n: L.length, pol: Z.placarJnPol() });
    const desenha = () => { const r = L[sel], p = Z.placarJnPol();
      q("[data-v=ks]").innerHTML = L.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${i + 1}. ${x.subst}</button>`).join("");
      q("[data-a=cor]").setAttribute("aria-pressed", String(!cor));
      q("[data-v=pal]").innerHTML = `<p>${Z.jnRelHtml(r, 24, { semCor: !cor })}</p><p><i>${r.ro}</i></p>${r.en ? `<p><small lang="en">"${r.en}"</small></p>` : ""}<p>${r.pt} <small>(tradução do site)</small></p>` +
        (cor ? `<p>${Z.JN_TIPO[r.tipo]}: ${jp(r.oracao.join(""), 18)} → ${jp(r.subst, 18)} = <b>${r.ptS}</b></p>` : "");
      q("[data-v=lt]").innerHTML = vis("antes do substantivo, terminam em ます/です", `${p.rel.pol.length} de ${p.rel.total}`) + vis("antes do conector, terminam em ます/です", `${p.con.pol.length} de ${p.con.total}`);
      q("[data-v=st]").innerHTML = "Sublinhado: a oração (ou o adjetivo); em cor: o substantivo que ela explica, sempre logo depois. A gramática diz que, antes do substantivo, o verbo em geral não vai para a forma polida: as duas contas são das frases deste tema."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) sel = +t.dataset.i; else if (t.dataset.a === "cor") cor = !cor; desenha(); });
    SIM.jaJnRel._ult = { est, poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Monte: a oração antes do substantivo" · matéria: Japonês · tema: JG19 */
  SIM.jaJnMonta = (el, F) => { const L = Z.jnMontaveis(); let rnd = Math.random, k = 0, pecas = [], feitas = [], certas = 0, total = 0, fim = false, erro = false;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:6px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="apaga">apagar</button><button class="bt peq" data-a="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const alvo = () => L[k].oracao.concat([L[k].subst]);
    const nova = (n) => { k = n === undefined ? Math.floor(rnd() * L.length) : n; pecas = emb(alvo().map((t, i) => ({ t, i })), rnd); feitas = []; fim = false; erro = false; desenha(); };
    const est = () => ({ k, alvo: alvo(), feitas: feitas.map((p) => p.t), fim, erro, certas, total, n: L.length, pecas: pecas.map((p) => p.t) });
    const desenha = (msg) => { const r = L[k];
      q("[data-v=pal]").innerHTML = `<p>Monte, na ordem do japonês: <b>${r.ptS}</b></p><p style="min-height:40px">${feitas.map((p) => jp(p.t, 24)).join(" ") || "<small>clique nos pedaços</small>"}</p>`;
      q("[data-v=ps]").innerHTML = pecas.map((p, j) => `<button class="bt" data-j="${j}"${feitas.includes(p) || fim ? " disabled" : ""}>${jp(p.t, 20)}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("montadas certas nesta sessão", `${certas} de ${total}`) + vis("frases da fonte", L.length);
      q("[data-v=st]").innerHTML = msg || "A oração (ou o adjetivo) vem antes; o substantivo explicado fecha o pedaço."; };
    const clica = (j) => { if (fim) return; const p = pecas[j]; if (!p || feitas.includes(p)) return; feitas.push(p);
      if (feitas.length === pecas.length) { fim = true; total++; const ok = feitas.map((x) => x.t).join("") === alvo().join(""); erro = !ok; if (ok) certas++;
        const r = L[k]; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Na fonte: ${Z.jnRelHtml(r, 18)} (${r.pt})`); } else desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.j !== undefined) clica(+t.dataset.j);
      else if (t.dataset.a === "apaga" && !fim) { feitas.pop(); desenha(); } else if (t.dataset.a === "prox") nova(); });
    SIM.jaJnMonta._ult = { est, poe: (n) => nova(n), clica, semente: (n) => { rnd = gera(n); certas = 0; total = 0; nova(); } }; nova(0); };

  /* nome: "だ ou な? A regra, medida nas frases" · matéria: Japonês · tema: JG19 */
  SIM.jaJnNa = (el, F) => { let estraga = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt peq" data-a="es" aria-pressed="false">sempre だ (regra errada, para testar a medida)</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ estraga, placar: Z.placarJnNa({ estraga }), jg11: Z.jnNaJG11(), cop: U().copAttr });
    const desenha = () => { const L = Z.jnNa(), p = Z.placarJnNa({ estraga }), g = Z.jnNaJG11();
      q("[data-a=es]").setAttribute("aria-pressed", String(estraga));
      q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>frase da fonte</th><th>o que vem depois</th><th>na fonte</th><th>a regra diz</th></tr>${L.map((x) => { const g2 = Z.jnNaRegra(x.cat, { estraga });
        return `<tr><td>${Z.jnNaHtml(x, 17)}<br><small>${x.pag}</small></td><td>${jp(x.seg, 15)} <small>(${Z.JN_CAT[x.cat]})</small></td><td>${jp(x.f, 17)}</td><td>${jp(g2, 17)}${g2 === x.f ? "" : " <b>não bate</b>"}</td></tr>`; }).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("a regra acerta", `${p.bate} de ${p.total}`) + vis("JG11: antes do nome com な", `${g.atrOk} de ${g.atr.length}`) + vis("JG11: no fim com だ", `${g.presOk} de ${g.pres.length}`);
      q("[data-v=st]").innerHTML = estraga ? "Com \"sempre だ\" a medida cai: ela serve para acusar uma regra ruim." :
        `A regra é do site, feita das fontes: antes de substantivo e de の, ので, のに vem な; no fim e antes dos outros conectores, だ. O que vem depois de cada palavra é marcação do site. A tabela de radicais da cópula da mesma página dá ${U().copAttr.map((k) => jp(k, 15)).join(", ")} como forma atributiva, e não な: o site mostra as duas coisas e não escolhe.`; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.a === "es") { estraga = !estraga; desenha(); } });
    SIM.jaJnNa._ult = { est, poe: (v) => { estraga = !!v; desenha(); } }; desenha(); };

  /* nome: "O que liga as partes desta frase?" · matéria: Japonês · tema: JG19 */
  SIM.jaJnTipo = (el, F) => { const L = Z.jnLigaItens(), T = Object.keys(Z.JN_LIGA);
    Z.quiz(el, L, (x) => { const pal = x.tipo === "con" ? `<p>${Z.jnConHtml(x.c, 22)}</p><p>${x.c.pt}</p>` : `<p>${Z.jnRelHtml(x.r, 22)}</p><p>${x.r.pt}</p>`;
      return { id: (x.c || x.r).jp + x.tipo + (x.r ? x.r.subst : ""), pal: pal + `<small>O que liga as partes destacadas?</small>`,
        certa: { v: x.tipo, h: Z.JN_LIGA[x.tipo] }, erradas: T.filter((t) => t !== x.tipo).map((t) => ({ v: t, h: Z.JN_LIGA[t] })),
        dica: x.tipo === "con" ? "Olhe a palavrinha em cor: ela fica entre duas orações." : "Olhe o que vem logo depois do sublinhado.",
        porque: x.tipo === "con" ? `${jp(x.c.con)} liga duas orações: "${x.c.sentPt}".` : `${jp(x.r.oracao.join(""))} → ${jp(x.r.subst)}: ${Z.JN_TIPO[x.r.tipo]} ("${x.r.ptS}").` }; }, "jaJnTipo"); };
})();
