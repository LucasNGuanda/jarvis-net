/* Japonês · forma de dicionário e fala informal (JG13).
   Tudo sai de SIM.JA.INFO (GERADO): as frases de exemplo da forma imperfectiva com a função que a fonte dá
   ("Japanese conjugation (imperfective form)"), os cinco níveis de 本だ a 本でございます ("Honorific speech in Japanese"),
   os pares simples → polido da seção "Politeness stylization" ("Japanese conjugation") e a tabela das contrações da fala
   ("Japanese grammar"). Os verbos são os do banco do JG09 (SIM.JA.VERBS).
   Do site, e medida no banco (o placar é calculado na hora): a volta "da forma em -masu à forma de dicionário", que lista
   as candidatas pela última letra antes de ます (coluna do i: duas candidatas; coluna do e ou kanji: uma). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const KANJI = /[\u4e00-\u9fff]/;

  Z.infInfo = () => J().INFO;
  /* a forma em -masu de um verbo do banco: a da fonte, se ela escreve; senão a da regra do JG09 (marcada) */
  Z.infMasu = (v) => { if (v.f.masu) return { k: v.f.masu.k, r: v.f.masu.r, fonte: true }; const g = Z.vbRegra(v, "masu"); return g ? { k: g.k, r: g.r, fonte: false } : null; };
  Z.infKanaCol = (c) => { const e = J().KANA.find((x) => x.h === c && x.h.length === 1); return e ? Z.VB_VOG[e.col] : null; };
  /* volta do -masu à forma de dicionário (regra do site): devolve { base, ult, tipo, cands: [{k, r, grupo, porque}], passos } */
  Z.IRREG_MASU = [{ k: "します", r: "shimasu", d: "する", dr: "suru" }, { k: "来ます", r: "kimasu", d: "来る", dr: "kuru" }];
  Z.infVolta = (k, r, o) => { o = o || {}; if (!/ます$/.test(k) || !/masu$/.test(r)) return null;
    const base = k.slice(0, -2), br = r.slice(0, -4), ult = base.slice(-1), passos = [`tira ます (masu): sobra ${base} (${br})`];
    if (!o.semIrreg) { const ir = Z.IRREG_MASU.find((x) => x.k === k && x.r === r); if (ir) return { base, br, ult, tipo: "irreg", cands: [{ k: ir.d, r: ir.dr, grupo: "irregular", porque: "um dos dois irregulares: a forma vem da tabela" }], passos: passos.concat([`${k} é de um dos dois irregulares: ${ir.d} (${ir.dr})`]) }; }
    const ich = { k: base + "る", r: br + "ru", grupo: "ichidan", porque: "grupo 2: junta る" };
    if (KANJI.test(ult)) return { base, br, ult, tipo: "kanji", cands: [ich], passos: passos.concat([`a última letra (${ult}) é kanji: no grupo 1 haveria uma letra da coluna do i antes de ます, então só sobra o grupo 2`, `junta る: ${ich.k} (${ich.r})`]) };
    const col = Z.infKanaCol(ult);
    if (col === "e") return { base, br, ult, tipo: "e", cands: [ich], passos: passos.concat([`${ult} é da coluna do e: no grupo 1 a letra antes de ます é sempre da coluna do i, então só sobra o grupo 2`, `junta る: ${ich.k} (${ich.r})`]) };
    if (col === "i") { const u = Z.vbKana(ult, "u"), ru = Z.romaji(ult), uu = u ? Z.romaji(u.h) : null;
      const god = u && ru && br.endsWith(ru) ? { k: base.slice(0, -1) + u.h, r: br.slice(0, -ru.length) + uu, grupo: "godan", porque: `grupo 1: ${ult} → ${u.h} (mesma linha, coluna do u)` } : null;
      const cands = god ? [god, ich] : [ich];
      return { base, br, ult, tipo: "i", cands, passos: passos.concat([`${ult} é da coluna do i: pode ser o grupo 1 (troca pela letra da coluna do u) ou o grupo 2 (junta る)`, cands.map((c) => `${c.k} (${c.r})`).join(" ou ")]) }; }
    return { base, br, ult, tipo: "outro", cands: [], passos: passos.concat([`${ult}: a regra não sabe o que fazer`]) }; };
  /* o banco decide entre as candidatas: só vale a que é verbo do banco com a mesma leitura */
  Z.infNoBanco = (c) => Z.vbs().some((v) => v.k === c.k && v.r === c.r);
  Z.placarVolta = (o) => { const p = { total: 0, contem: 0, uma: 0, duas: 0, banco1: 0, falha: [], fonte: 0, porTipo: { kanji: 0, e: 0, i: 0, irreg: 0, outro: 0 } };
    Z.vbs().forEach((v) => { if (Z.vbIrreg(v) && o && o.semIrreg) return; const m = Z.infMasu(v); if (!m) return; const g = Z.infVolta(m.k, m.r, o); p.total++; if (m.fonte) p.fonte++;
      if (!g) { p.falha.push(v.k); return; } p.porTipo[g.tipo]++; if (g.cands.length === 1) p.uma++; else if (g.cands.length === 2) p.duas++;
      if (g.cands.some((c) => c.k === v.k && c.r === v.r)) p.contem++; else p.falha.push(v.k);
      if (g.cands.length === 2 && g.cands.filter(Z.infNoBanco).length === 1) p.banco1++; }); return p; };
  /* os pares da fonte; os quatro de "kaku desu" levam o aviso da fonte */
  Z.infPares = () => Z.infInfo().pares;
  Z.infMenosPref = (p) => /desu$/.test(p.para) && /^kak/.test(p.de);
  Z.infCats = () => [...new Set(Z.infPares().map((p) => p.cat))];
  Z.infParesQuiz = () => { const vistos = {}; return Z.infPares().filter((p) => { if (Z.infMenosPref(p) || p.de === p.para) return false; const c = p.de + "→" + p.para; if (vistos[c]) return false; vistos[c] = 1; return true; }); };
  Z.infParaDe = (de) => Z.infPares().filter((p) => p.de === de).map((p) => p.para);
  Z.infContr = () => Z.infInfo().contr;
  Z.infFrases = () => Z.infInfo().frases;
  Z.infFuncoes = () => [...new Set(Z.infFrases().map((f) => f.fnpt))];
  Z.infFraseHtml = (f, tam) => { let j = f.jp; f.bjp.forEach((b) => { j = j.replace(b, `<b style="color:var(--materia)">${b}</b>`); }); return jp(j, tam || 22); };
  Z.infVerbos = () => Z.vbs().filter((v) => Z.infMasu(v));

  /* nome: "Do -masu de volta à forma de dicionário" · matéria: Japonês · tema: JG13 */
  SIM.jaInfVolta = (el, F) => { const V = Z.infVerbos(); let sel = V.findIndex((v) => v.k === "書く"), passo = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="passo">próximo passo</button><button class="bt peq" data-a="zera">do começo</button></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const v = V[sel], m = Z.infMasu(v), g = Z.infVolta(m.k, m.r); return { k: v.k, r: v.r, masu: m.k, masuR: m.r, fonte: m.fonte, tipo: g.tipo, cands: g.cands.map((c) => c.k), candsR: g.cands.map((c) => c.r), noBanco: g.cands.filter(Z.infNoBanco).map((c) => c.k), passo, placar: Z.placarVolta() }; };
    const desenha = () => { const v = V[sel], m = Z.infMasu(v), g = Z.infVolta(m.k, m.r), p = Z.placarVolta(), fim = passo >= g.passos.length;
      q("[data-v=vs]").innerHTML = V.map((x, i) => { const mm = Z.infMasu(x); return `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA};white-space:nowrap">${mm.k}</button>`; }).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(m.k, 32)} <i>${m.r}</i><br><small>${m.fonte ? "forma que a fonte escreve" : "forma montada pela regra do JG09 (a fonte não a escreve)"}</small></p><ol style="max-width:620px;margin:0 auto">${g.passos.map((t, i) => `<li style="${i < passo ? "" : "visibility:hidden"}">${t.replace(/([\u3040-\u30ff\u4e00-\u9fff]+)/g, (s) => jp(s, 18))}</li>`).join("")}</ol>` +
        (fim ? `<p style="text-align:center">${g.cands.map((c) => `<b>${jp(c.k, 24)}</b> <i>${c.r}</i> <small>(${c.porque}; ${Z.infNoBanco(c) ? "está no banco" : "não está no banco"})</small>`).join("<br>")}</p>` : "");
      q("[data-v=lt]").innerHTML = vis("candidatas", fim ? g.cands.length : "?") + vis("a certa está entre elas, no banco", `${p.contem} de ${p.total}`) + vis("uma candidata só", p.uma) + vis("duas candidatas", p.duas) + vis("o banco decide as duas", `${p.banco1} de ${p.duas}`);
      q("[data-v=st]").innerHTML = !fim ? "Clique em \"próximo passo\"." : g.cands.length === 2 ? `Pelas letras não se decide: a forma de dicionário é ${jp(v.k, 16)} (${Z.VB_CURTO[v.grupo]}), mas só o dicionário (aqui, o banco do site) diz qual das duas existe.` : `Uma candidata só: ${jp(g.cands[0].k, 16)}${v.k === g.cands[0].k ? "" : " (e não é a do banco!)"}.`; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) { sel = +t.dataset.i; passo = 0; }
      else if (t.dataset.a === "passo") { const v = V[sel], m = Z.infMasu(v); passo = Math.min(passo + 1, Z.infVolta(m.k, m.r).passos.length); } else if (t.dataset.a === "zera") passo = 0; desenha(); });
    SIM.jaInfVolta._ult = { est, poe: (k, r) => { const i = V.findIndex((v) => v.k === k && (!r || v.r === r)); if (i >= 0) { sel = i; passo = 99; desenha(); } } }; desenha(); };

  /* nome: "Qual é a forma mais polida?" · matéria: Japonês · tema: JG13 */
  SIM.jaInfParesQuiz = (el, F) => { const P = Z.infParesQuiz(), todos = [...new Set(Z.infPares().map((p) => p.para))];
    Z.quiz(el, P, (p) => { const certas = Z.infParaDe(p.de);
      return { id: p.de + "→" + p.para, pal: `<p><i style="font-size:22px">${p.de}</i> <small>"${p.pt}"</small></p><small>Que forma mais polida a fonte dá para esta?</small>`,
        certa: { v: p.para, h: `<i>${p.para}</i>` }, erradas: todos.filter((x) => !certas.includes(x)).map((x) => ({ v: x, h: `<i>${x}</i>` })),
        dica: "Os pares da fonte vêm só em letras latinas. Olhe o tempo (passado ou não) e se é afirmativo ou negativo.", porque: `Na fonte: ${p.de} → ${p.para} ("${p.en}"), no grupo "${p.cat}" (nome do site).` }; }, "jaInfParesQuiz"); };

  /* nome: "As contrações da fala" · matéria: Japonês · tema: JG13 */
  SIM.jaInfContr = (el, F) => { const C = Z.infContr(); let sel = 0, curto = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="cs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="curto" aria-pressed="false">mostrar só a forma contraída</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const c = C[sel];
      q("[data-v=cs]").innerHTML = C.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA};white-space:nowrap">${x.de.k.replace(" or ", " / ")}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${jp(c.de.k.replace(" or ", " / "), 24)} <i>${c.de.r.replace(" or ", " / ")}</i> → ${jp(c.para.k, 24)} <i>${c.para.r}</i></p>` +
        `<p>${curto ? "" : `${jp(c.ex.de, 22)} <i>${c.ex.deR}</i><br>↓<br>`}<b>${jp(c.ex.para, 26)}</b> <i>${c.ex.paraR}</i><br>${c.pt} <small>(tradução do site; na fonte: "${c.ex.en}")</small></p>`;
      q("[data-v=lt]").innerHTML = vis("contrações na tabela da fonte", C.length) + vis("grupo da forma contraída, segundo a fonte", c.grupo ? c.grupo.replace("group", "grupo") : "a fonte não diz");
      q("[data-v=st]").innerHTML = "Na fala, as combinações comuns se contraem de um jeito bastante regular (frase da fonte)."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) sel = +t.dataset.i; else if (t.dataset.a === "curto") { curto = !curto; t.setAttribute("aria-pressed", String(curto)); } desenha(); });
    SIM.jaInfContr._ult = { est: () => ({ de: C[sel].de.k, para: C[sel].para.k, curto, n: C.length }), poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Qual é a forma contraída?" · matéria: Japonês · tema: JG13 */
  SIM.jaInfContrQuiz = (el, F) => { const C = Z.infContr();
    Z.quiz(el, C, (c) => ({ id: c.de.k, pal: `<p>${jp(c.ex.de, 26)} <i>${c.ex.deR}</i><br>${c.pt} <small>(tradução do site)</small></p><small>Como fica na fala, contraída, segundo a tabela da fonte?</small>`,
      certa: { v: c.ex.para, h: `${jp(c.ex.para, 18)} <i>${c.ex.paraR}</i>` }, erradas: C.filter((x) => x !== c).map((x) => ({ v: x.ex.para, h: `${jp(x.ex.para, 18)} <i>${x.ex.paraR}</i>` })),
      dica: "A contração junta o pedaço que se repete: て + し → ち, で + し → じ, て + お → と…", porque: `${jp(c.de.k)} → ${jp(c.para.k)}.` }), "jaInfContrQuiz"); };

  /* nome: "Para que serve a forma de dicionário nesta frase?" · matéria: Japonês · tema: JG13 */
  SIM.jaInfUso = (el, F) => { const P = Z.infFrases(), FN = Z.infFuncoes();
    Z.quiz(el, P, (f) => ({ id: f.jp, pal: `<p>${Z.infFraseHtml(f, 22)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small></p><small>Que função a fonte dá à forma marcada?</small>`,
      certa: { v: f.fnpt, h: f.fnpt }, erradas: FN.filter((n) => n !== f.fnpt).map((n) => ({ v: n, h: n })),
      dica: "A mesma forma serve para o presente, o hábito e o futuro: quem decide é o resto da frase (明日, 大抵…).", porque: `A fonte classifica esta frase como "${f.fn}".` }), "jaInfUso"); };
})();
