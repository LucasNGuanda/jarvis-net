/* Japonês · perguntas e palavras interrogativas (JG18).
   Tudo sai de SIM.JA.PERG (GERADO: verbetes do Wiktionary das palavras interrogativas e das formas com か, も e でも; tabela de
   "Pronouns in Japanese"; usos de か e do の de pergunta da tabela da "Japanese particles") e das tabelas do JG08 e do JG14.
   Do site, e medido (placares calculados na hora):
   - a série do-: a palavra interrogativa = a da série ko- com こ trocado por ど, conferida nas tabelas do JG08 e de "Pronouns in
     Japanese";
   - なに ou なん: a regra é a nota de uso do verbete 何 (なん antes de だ, で, の; antes de で, as duas) mais o sentido de prefixo
     (なん antes de contador); medida em todos os exemplos com 何 que trazem a leitura;
   - 何 + contador pela regra do JG14 (Z.ctLe), medida contra a linha 何 da tabela das exceções e os derivados do verbete;
   - o treino de lacuna nunca oferece como errada uma palavra da mesma família (a família é divisão do site, dita na tela). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const P = () => J().PERG;

  Z.PG_CAT = { coisa: "coisa", pessoa: "pessoa", lugar: "lugar", tempo: "tempo", modo: "modo", motivo: "motivo", quantidade: "quantidade", escolha: "escolha", tipo: "tipo" };
  /* famílias de palavras que podem trocar de lugar em alguma frase: dentro de uma família, uma nunca é opção errada da outra */
  Z.PG_FAM = [["何", "誰", "どこ", "どれ", "どの", "どちら", "どんな"], ["どう", "なぜ", "どうして"], ["いくら", "幾つ"], ["いつ"]];
  Z.pgFam = (w) => Z.PG_FAM.find((f) => f.includes(w)) || [w];
  Z.pgTodas = () => P().palavras;
  Z.pgPal = (k) => P().palavras.find((p) => p.k === k) || null;
  /* todos os exemplos, com a palavra e o sentido em que o dicionário os põe */
  Z.pgExemplos = () => P().palavras.flatMap((p) => p.secs.flatMap((s) => s.defs.flatMap((d) => d.ex.map((e) => Object.assign({ w: p.k, cat: p.cat, sent: d.pt, pos: s.posPt }, e)))));
  Z.pgNeg = (txt, ps, tam, lac) => { let s = txt; [...new Set(ps)].forEach((p) => { s = s.split(p).join("\u0001" + p + "\u0002"); });
    return jp(s.replace(/\u0001([^\u0002]*)\u0002/g, (m, x) => (lac ? `<b style="color:var(--materia)">＿＿</b>` : `<b style="color:var(--materia)">${x}</b>`)), tam); };

  /* ---------------- série do- */
  Z.pgSerie = (o) => { o = o || {}; const troca = o.estraga ? "あ" : "ど", L = [];
    J().NOMS.dem.forEach((s) => { const ko = s.itens.find((x) => x.serie === "ko"), d = s.itens.find((x) => x.serie === "do"); if (!ko || !d || !ko.kana || !d.kana) return;
      L.push({ fonte: "JG08", suf: s.suf, ko: ko.kana, regra: troca + ko.kana.slice(1), d: d.kana, bate: troca + ko.kana.slice(1) === d.kana }); });
    P().tab.forEach((x, i) => { if (!/^こ/.test(x.kana[0])) return; const dl = P().tab.find((y) => /^ど/.test(y.kana[0]) && y.kanji.slice(1) === x.kanji.slice(1));
      if (!dl) return; x.kana.forEach((k, j) => { const r = troca + k.slice(1); L.push({ fonte: "Pronouns in Japanese", suf: x.r[j], ko: k, regra: r, d: dl.kana[j], bate: r === dl.kana[j] }); }); });
    return L; };
  Z.placarPgSerie = (o) => { const L = Z.pgSerie(o); return { total: L.length, bate: L.filter((x) => x.bate).length, foge: L.filter((x) => !x.bate).map((x) => x.d) }; };

  /* ---------------- なに ou なん */
  Z.pgContadores = () => { const s = new Set(); [...J().NUMS.cont, ...J().NUMS.contTempo].forEach((c) => c.k.forEach((k) => s.add(k[0]))); return s; };
  /* a regra da nota de uso: { leitura: "なに" | "なん" | "as duas", porque } */
  Z.pgNaniRegra = (depoisJp, depoisKana) => { if (depoisJp && Z.pgContadores().has(depoisJp[0])) return { leitura: "なん", porque: `antes do contador ${depoisJp[0]} (sentido de prefixo)` };
    const c = (depoisKana || "").replace(/^[\s　]+/, "")[0];
    if (c === "で") return { leitura: "as duas", porque: "antes de で: as duas leituras são possíveis" };
    if (c === "だ" || c === "の") return { leitura: "なん", porque: `antes de ${c}` };
    return { leitura: "なに", porque: c ? `antes de ${c}: a leitura comum` : "no fim: a leitura comum" }; };
  /* casos da fonte: exemplos com 何 que trazem a leitura (verbetes) e as frases da gramática com a transliteração */
  Z.pgNaniCasos = () => { const out = [];
    const ind = Object.keys(P().indef || {}).flatMap((k) => P().indef[k].ex.map((e) => Object.assign({ w: k }, e)));
    [...Z.pgExemplos(), ...ind].forEach((e) => { const i = e.jp.indexOf("何"); if (i < 0 || !e.kneg.length || !/^な[にん]/.test(e.kneg[0])) return; const lei = e.kneg[0].slice(0, 2);
      const j = e.kana.indexOf(e.kneg[0]) + 2; out.push({ jp: e.jp, pt: e.pt, onde: `verbete ${e.w}`, leitura: lei, depoisJp: e.jp.slice(i + 1).replace(/^[\s　]+/, ""), depoisKana: e.kana.slice(j) }); });
    P().frases.forEach((id) => { const f = Z.frase(id); f.jp.forEach((t, i) => { if (t !== "何") return; const lei = { nani: "なに", nan: "なん" }[f.ro[i].toLowerCase()]; if (!lei) return;
      out.push({ jp: f.jp.join(""), pt: f.pt, onde: "Japanese grammar", leitura: lei, depoisJp: f.jp[i + 1] || "", depoisKana: Z.paraHira(f.jp[i + 1] || "") }); }); });
    return out; };
  Z.placarPgNani = () => { const L = Z.pgNaniCasos(); let bate = 0, duas = 0; const foge = [];
    L.forEach((c) => { const g = Z.pgNaniRegra(c.depoisJp, c.depoisKana); if (g.leitura === "as duas") duas++; else if (g.leitura === c.leitura) bate++; else foge.push(c.jp); });
    return { total: L.length, bate, duas, foge }; };

  /* ---------------- 何 + contador (regra do JG14) */
  Z.pgNanFormas = () => { const out = [], ex = J().NUMS.exc.find((x) => x.num === "何"), C = [...J().NUMS.cont, ...J().NUMS.contTempo];
    const KJ = { fun: "分", hyaku: "百", sen: "千", kai: "階" };
    if (ex) Object.keys(ex.c).forEach((col) => { if (!ex.c[col]) return; out.push({ k: "何" + (KJ[col] || col), cont: KJ[col] || null, r: ex.c[col], fonte: "linha 何 da tabela das exceções (JG14)" }); });
    const pal = Z.pgPal("何"), pre = pal && pal.secs.find((s) => s.pos === "Prefix");
    if (pre) pre.deriv.forEach((d) => out.push({ k: d.k, cont: d.k.slice(1), r: Z.romaji(d.kana), kana: d.kana, fonte: "derivados do prefixo なん- no verbete 何" }));
    return out.map((x) => { const cs = x.cont ? C.filter((c) => c.k.includes(x.cont)) : []; let g = null;
      /* contador com mais de uma entrada na tabela (日: dias do mês e duração): junta o que a regra dá com cada uma */
      if (cs.length) g = [...new Set(cs.flatMap((c) => { const i = c.k.indexOf(x.cont); return Z.ctLe("何", { k: c.kana[i] || c.kana[0], r: c.r[i] || c.r[0] }).map((y) => y.r); }))];
      return Object.assign(x, { regra: g, bate: g ? g.includes(x.r) : null }); }); };
  Z.placarPgNan = () => { const L = Z.pgNanFormas().filter((x) => x.regra); return { total: L.length, bate: L.filter((x) => x.bate).length, foge: L.filter((x) => !x.bate).map((x) => x.k), sem: Z.pgNanFormas().filter((x) => !x.regra).map((x) => x.k) }; };

  /* ---------------- か */
  Z.pgKa = () => P().ka;
  Z.pgFrases = () => P().frases.map((id) => Z.frase(id));

  /* ---------------- interrogativa + か / も / でも */
  Z.PG_PART = ["か", "も", "でも"];
  Z.pgIndef = () => { const out = [], ind = P().indef || {};
    Z.pgTodas().forEach((p) => { const der = new Set(p.secs.flatMap((s) => s.deriv.map((d) => d.k.replace(/\s/g, ""))));
      Z.PG_PART.forEach((pt) => { const k = p.k + pt, v = ind[k]; out.push({ w: p.k, part: pt, k, noDer: der.has(k), def: v ? v.defs : null, ex: v ? v.ex : [] }); }); });
    return out; };

  /* ---------------- treino de lacuna */
  Z.pgLacunaItens = () => Z.pgExemplos().filter((e) => e.neg.length && e.neg.every((n) => n === e.w) && e.pt);
  Z.pgErradas = (w) => { const fam = Z.pgFam(w); return Z.pgTodas().map((p) => p.k).filter((k) => !fam.includes(k)); };

  const exHtml = (e, tam, lac) => `<p>${Z.pgNeg(e.jp, e.neg, tam || 22, lac)}<br><small>${jp(e.kana, 13)}</small><br><small lang="en">"${e.en}"</small><br>${e.pt} <small>(tradução do site)</small></p>`;

  /* nome: "As palavras interrogativas no dicionário" · matéria: Japonês · tema: JG18 */
  SIM.jaPgPalavras = (el, F) => { const L = Z.pgTodas(); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ws" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const p = L[sel]; return { k: p.k, cat: p.cat, secs: p.secs.length, defs: p.secs.reduce((n, s) => n + s.defs.length, 0), ex: p.secs.reduce((n, s) => n + s.defs.reduce((m, d) => m + d.ex.length, 0), 0) }; };
    const desenha = () => { const p = L[sel];
      q("[data-v=ws]").innerHTML = L.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${jp(x.k, 15)}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(p.k, 32)} ${p.k !== p.kana ? jp(p.kana, 16) : ""} <i>${Z.romaji(p.kana)}</i> · <b>${p.pt}</b></p>` +
        p.secs.map((s) => `<p><small><b>${s.posPt}</b></small></p>` + s.defs.map((d) => `<div style="margin-left:${(d.nivel - 1) * 18}px"><p>${d.pt} <small lang="en">("${d.en}")</small></p>${d.ex.map((e) => exHtml(e, 19)).join("")}</div>`).join("") +
          s.usos.map((u) => `<blockquote style="margin:6px 0;padding:4px 10px;border-left:3px solid var(--mod)">${u.pt}<br><small lang="en">Na fonte: "${u.en}"</small></blockquote>`).join("")).join("");
      const e = est(); q("[data-v=lt]").innerHTML = vis("família (do site)", p.cat) + vis("sentidos", e.defs) + vis("exemplos", e.ex);
      q("[data-v=st]").innerHTML = "Sentidos, exemplos e tradução inglesa: Wiktionary. A tradução em português e a família são do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaPgPalavras._ult = { est, poe: (k) => { const i = L.findIndex((x) => x.k === k); if (i >= 0) sel = i; desenha(); } }; desenha(); };

  /* nome: "A série do-: de demonstrativo a pergunta" · matéria: Japonês · tema: JG18 */
  SIM.jaPgSerie = (el, F) => { let estraga = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt peq" data-a="es" aria-pressed="false">trocar こ por あ (regra errada, para testar a medida)</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => Object.assign({ estraga }, Z.placarPgSerie({ estraga }));
    const desenha = () => { const L = Z.pgSerie({ estraga }), p = Z.placarPgSerie({ estraga });
      q("[data-a=es]").setAttribute("aria-pressed", String(estraga));
      q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>tabela</th><th>série ko-</th><th>${estraga ? "こ → あ" : "こ → ど"}</th><th>série do- da fonte</th><th></th></tr>${L.map((x) => `<tr><td><small>${x.fonte}</small></td><td>${jp(x.ko, 17)}</td><td>${jp(x.regra, 17)}</td><td>${jp(x.d, 17)}</td><td>${x.bate ? "bate" : "<b>não bate</b>"}</td></tr>`).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("a regra refaz a série do-", `${p.bate} de ${p.total}`);
      q("[data-v=st]").innerHTML = estraga ? "Com a troca errada a medida cai: ela serve para acusar uma regra ruim." : "A regra é a frase da gramática: “com do-, os demonstrativos viram a forma interrogativa”. A troca letra a letra é a leitura do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.a === "es") { estraga = !estraga; desenha(); } });
    SIM.jaPgSerie._ult = { est, poe: (v) => { estraga = !!v; desenha(); } }; desenha(); };

  /* nome: "Que palavra interrogativa falta?" · matéria: Japonês · tema: JG18 */
  SIM.jaPgQuiz = (el, F) => { const L = Z.pgLacunaItens();
    Z.quiz(el, L, (e) => ({ id: e.jp, pal: `<p>${Z.pgNeg(e.jp, e.neg, 26, true)}</p><p>${e.pt}</p><small>Que palavra a fonte usa na lacuna?</small>`,
      certa: { v: e.w, h: jp(e.w, 20) }, erradas: Z.pgErradas(e.w).map((k) => ({ v: k, h: jp(k, 20) })),
      dica: `A tradução pergunta por ${({ coisa: "uma coisa", pessoa: "uma pessoa", lugar: "um lugar", tempo: "um tempo", modo: "um modo", motivo: "um motivo", quantidade: "uma quantidade", escolha: "uma escolha", tipo: "um tipo" })[Z.pgPal(e.w).cat] || Z.pgPal(e.w).cat}.`,
      porque: `A fonte escreve ${jp(e.w)} (${Z.pgPal(e.w).pt}), no sentido "${e.sent}". As opções erradas são sempre de outra família, para não haver duas certas.` }), "jaPgQuiz"); };

  /* nome: "A partícula か e as outras perguntas" · matéria: Japonês · tema: JG18 */
  SIM.jaPgKa = (el, F) => { const L = Z.pgKa(); let sel = 0, tira = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ks" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="tira" aria-pressed="false">mostrar sem o destaque</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ n: L.length, el: L[sel].elPt, jp: L[sel].jp, part: L[sel].part });
    const desenha = () => { const x = L[sel];
      q("[data-v=ks]").innerHTML = L.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${y.elPt}</button>`).join("");
      q("[data-a=tira]").setAttribute("aria-pressed", String(tira));
      q("[data-v=pal]").innerHTML = `<p>${tira ? jp(x.jp, 26) : Z.pgNeg(x.jp, x.neg, 26)}</p><p><i>${x.ro}</i></p><p><small lang="en">"${x.en}"</small></p><p>${x.pt} <small>(tradução do site)</small></p><p><small>partícula ${jp(x.part, 15)} · uso: ${x.elPt}</small></p>`;
      q("[data-v=st]").innerHTML = "Usos e exemplos da tabela da \"Japanese particles\". O nome curto de cada uso é tradução do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) sel = +t.dataset.i; else if (t.dataset.a === "tira") tira = !tira; desenha(); });
    SIM.jaPgKa._ult = { est, poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Interrogativa + か, も, でも" · matéria: Japonês · tema: JG18 */
  SIM.jaPgIndef = (el, F) => { let sel = null;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="palco" data-v="det" style="padding:10px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const L = Z.pgIndef(); return { casas: L.length, comVerbete: L.filter((x) => x.def).length, noDer: L.filter((x) => x.noDer).length, sel }; };
    const desenha = () => { const L = Z.pgIndef(), W = [...new Set(L.map((x) => x.w))];
      q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th></th>${Z.PG_PART.map((p) => `<th>+ ${jp(p, 16)}</th>`).join("")}</tr>${W.map((w) => `<tr><td>${jp(w, 17)}</td>${Z.PG_PART.map((p) => { const x = L.find((y) => y.w === w && y.part === p);
        return `<td>${x.def ? `<button class="bt peq" data-k="${x.k}" aria-pressed="${sel === x.k}">${jp(x.k, 15)}</button><br><small>${x.def[0].pt}</small>` : x.noDer ? `${jp(x.k, 15)}<br><small>na lista do verbete, sem sentido baixado</small>` : "<small>—</small>"}</td>`; }).join("")}</tr>`).join("")}</table>`;
      const x = L.find((y) => y.k === sel);
      q("[data-v=det]").innerHTML = x && x.def ? `<p style="text-align:center">${jp(x.k, 28)}</p>${x.def.map((d) => `<p>${d.pt} <small lang="en">("${d.en}")</small></p>`).join("")}${x.ex.map((e) => exHtml(e, 18)).join("")}` : "<p><small>Clique numa palavra da tabela.</small></p>";
      const e = est(); q("[data-v=lt]").innerHTML = vis("com sentido no dicionário", e.comVerbete) + vis("na lista de derivados", e.noDer);
      q("[data-v=st]").innerHTML = "Uma casa só tem palavra quando o verbete existe ou aparece na lista de derivados da interrogativa. Casa vazia não quer dizer que a palavra não existe: só que as fontes do site não a trazem."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.k) { sel = t.dataset.k; desenha(); } });
    SIM.jaPgIndef._ult = { est, poe: (k) => { sel = k; desenha(); } }; desenha(); };

  /* nome: "Nani ou nan? A nota de uso, medida" · matéria: Japonês · tema: JG18 */
  SIM.jaPgNani = (el, F) => { let modo = "nani";
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt" data-m="nani">なに ou なん</button><button class="bt" data-m="nan">何 + contador</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ modo, nani: Z.placarPgNani(), nan: Z.placarPgNan() });
    const desenha = () => { el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === modo)));
      if (modo === "nani") { const L = Z.pgNaniCasos(), p = Z.placarPgNani();
        q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>frase da fonte</th><th>leitura na fonte</th><th>a regra diz</th></tr>${L.map((c) => { const g = Z.pgNaniRegra(c.depoisJp, c.depoisKana);
          return `<tr><td>${Z.pgNeg(c.jp, ["何"], 17)}<br><small>${c.pt} · ${c.onde}</small></td><td>${jp(c.leitura, 16)}</td><td>${g.leitura === "as duas" ? "as duas" : jp(g.leitura, 16)}<br><small>${g.porque}</small>${g.leitura !== "as duas" && g.leitura !== c.leitura ? " <b>não bate</b>" : ""}</td></tr>`; }).join("")}</table>`;
        q("[data-v=lt]").innerHTML = vis("a regra acerta", `${p.bate} de ${p.total - p.duas}`) + vis("antes de で (a regra não decide)", p.duas);
        q("[data-v=st]").innerHTML = "A regra é a nota de uso do verbete 何, com o sentido de prefixo (antes de contador). Antes de で, a nota diz que as duas leituras existem, com sentidos diferentes: o site não escolhe."; }
      else { const L = Z.pgNanFormas(), p = Z.placarPgNan();
        q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>palavra</th><th>na fonte</th><th>regra do JG14</th><th>onde</th></tr>${L.map((x) => `<tr><td>${jp(x.k, 17)}</td><td><i>${x.r}</i></td><td>${x.regra ? x.regra.map((r) => `<i>${r}</i>`).join(" / ") + (x.bate ? "" : " <b>não bate</b>") : "<small>contador fora da tabela do JG14</small>"}</td><td><small>${x.fonte}</small></td></tr>`).join("")}</table>`;
        q("[data-v=lt]").innerHTML = vis("a regra do JG14 acerta", `${p.bate} de ${p.total}`) + vis("não bate", p.foge.join(", ") || "nenhum");
        q("[data-v=st]").innerHTML = "何 se comporta como um número terminado em ん. Em 階 a regra erra: é a mesma exceção que o JG14 mostra (a fonte diz que 階 e 千 são “um pouco diferentes”)."; } };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.m) { modo = t.dataset.m; desenha(); } });
    SIM.jaPgNani._ult = { est, poe: (m) => { modo = m; desenha(); } }; desenha(); };
})();
