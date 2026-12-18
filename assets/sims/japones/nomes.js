/* Japonês · substantivos, pronomes e demonstrativos (JG08).
   Tudo sai de SIM.JA.NOMS (GERADO), lido da Wikipedia "Japanese grammar": a tabela dos demonstrativos (7 terminações × 4 séries,
   que a fonte escreve só em letras latinas), a tabela "Common pronouns", as formas respeitosas e os coletivos das frases de regra.
   Do site, e dito na tela: a tradução, o kana dos demonstrativos (montado a partir da leitura e conferido de volta pela regra
   de leitura; a forma que a fonte escreve em kana em algum lugar leva a marca "na fonte") e o nome curto de cada terminação. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const um = (a) => [...new Set(a)];

  Z.dems = () => J().NOMS.dem.flatMap((l) => l.itens.map((it) => ({ ...it, suf: l.suf, sufPt: l.sufPt })));
  Z.dem = (r) => Z.dems().find((d) => d.r === r) || null;
  Z.demSerie = (s) => J().NOMS.series.find((x) => x.s === s);
  Z.demTxt = (d) => (d.kana ? `${d.kana} ${d.r}` : d.r);
  Z.demHtml = (d, tam) => (d.kana ? `${jp(d.kana, tam || 20)} <i>${d.r}</i>` : `<i>${d.r}</i>`);
  /* a regra de montagem "série + terminação" (ko + re = kore), medida contra a tabela da fonte */
  Z.demRegra = (serie, suf) => { const t = suf.replace("-", ""); return t === "u" ? serie + "u" : serie + t; };
  /* a própria fonte avisa, em nota, que escreve -ou como -ō: só essa troca é desfeita antes de comparar */
  Z.demNorm = (r) => r.replace(/ō/g, "ou");
  Z.placarDem = () => { const o = { total: 0, bate: 0, foge: [] }; Z.dems().forEach((d) => { o.total++; if (Z.demRegra(d.serie, d.suf) === Z.demNorm(d.r)) o.bate++; else o.foge.push(d.r); }); return o; };
  Z.prons = () => J().NOMS.pron;
  Z.pronRot = (q) => `${q.pessoaPt}, ${q.nivelPt}${q.notaPt ? ` (${q.notaPt})` : ""}`;
  Z.coletivos = () => J().NOMS.colet;

  /* nome: "A tabela ko, so, a, do" · matéria: Japonês · tema: JG08 */
  SIM.jaKosoado = (el, F) => { const N = J().NOMS; let sel = "kore", esconde = false; const visto = new Set();
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="esc"></button></div><div class="palco" data-v="pal" style="padding:10px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const d = Z.dem(sel); return { sel, serie: d.serie, suf: d.suf, kana: d.kana, pt: d.pt, esconde, casas: el.querySelectorAll("[data-c]").length, comKana: Z.dems().filter((x) => x.kana).length, naFonte: Z.dems().filter((x) => x.naFonte).length }; };
    const desenha = () => { const d = Z.dem(sel), oculto = (x) => esconde && !visto.has(x.r); q("[data-a=esc]").textContent = esconde ? "mostrar as formas" : "esconder e lembrar"; q("[data-a=esc]").setAttribute("aria-pressed", String(esconde));
      q("[data-v=pal]").innerHTML = `<table class="tb" style="margin:0 auto"><tr><th></th>${N.series.map((s) => `<th>${s.s}-<br><small>${s.pt}</small></th>`).join("")}</tr>${N.dem.map((l) => `<tr><th style="text-align:left">${l.suf}<br><small>${l.sufPt}</small></th>${l.itens.map((it) => `<td><button class="bt" data-c="${it.r}" aria-pressed="${it.r === sel}" style="min-width:104px;white-space:nowrap">${oculto(it) ? "?" : `${it.kana ? jp(it.kana, 18) + "<br>" : ""}<small><i>${it.r}</i></small>`}</button></td>`).join("")}</tr>`).join("")}</table>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.c; visto.add(sel); desenha(); }));
      q("[data-v=lt]").innerHTML = vis("forma", oculto(d) ? "?" : Z.demHtml(d)) + vis("série", `${d.serie}-: ${Z.demSerie(d.serie).pt}`) + vis("terminação", `${d.suf}: ${d.sufPt}`) + vis("sentido (tradução do site)", d.pt);
      q("[data-v=st]").innerHTML = `Na fonte: <span lang="en">"${d.en}"</span>.${d.kana ? (d.naFonte ? " A fonte escreve esta forma em kana numa das frases ou palavras citadas." : " O kana desta forma foi montado pelo site a partir da leitura e conferido de volta pela regra de leitura; a tabela da fonte só traz letras latinas.") : " A tabela da fonte só traz a leitura, e o site não monta o kana desta forma (ela é irregular, e a fonte não a escreve)."}${d.nota ? ` Nota da fonte: ${N.rodape[+d.nota - 1].pt}.` : ""}${N.dem.find((l) => l.suf === d.suf).nota ? ` Nota da fonte sobre a terminação: ${N.rodape[+N.dem.find((l) => l.suf === d.suf).nota - 1].pt}.` : ""}`; };
    q("[data-a=esc]").addEventListener("click", () => { esconde = !esconde; visto.clear(); desenha(); });
    SIM.jaKosoado._ult = { est, poe: (x) => { if (x.esconde !== undefined) { esconde = !!x.esconde; visto.clear(); } if (x.sel && Z.dem(x.sel)) { sel = x.sel; visto.add(sel); } desenha(); } }; desenha(); };

  /* nome: "Perto de quem? ko, so, a ou do" · matéria: Japonês · tema: JG08 */
  SIM.jaKosoadoQuiz = (el, F) => { const P = Z.dems(), N = J().NOMS; let rnd = Math.random, k = -1, modo = 0, ops = [], certa = "", feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-m="0">forma → série</button><button class="bt peq" data-m="1">forma → sentido</button><button class="bt peq" data-m="2">sentido → forma</button><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ r: P[k].r, modo, ops: ops.slice(), certa: ops.indexOf(certa), feito, certas, total, n: P.length });
    const desenha = (msg) => { const d = P[k]; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.m === modo)));
      q("[data-v=pal]").innerHTML = `<div style="margin-bottom:10px;font-size:20px">${modo === 2 ? `<b>${d.pt}</b>` : Z.demHtml(d, 34)}</div><div class="bts" style="justify-content:center;flex-wrap:wrap">${ops.map((o, j) => `<button class="bt" data-o="${j}">${o}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (ops[+b.dataset.o] === certa) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("formas no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "A primeira sílaba diz a série (ko-, so-, a-, do-); o resto diz de que tipo de coisa se fala."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k); k = n; feito = false; resp = -1; const d = P[k];
      if (modo === 0) { certa = `${d.serie}-: ${Z.demSerie(d.serie).pt}`; ops = N.series.map((s) => `${s.s}-: ${s.pt}`); }
      else if (modo === 1) { certa = d.pt; ops = emb(emb(um(P.filter((x) => x.pt !== d.pt && (x.suf === d.suf || x.serie === d.serie)).map((x) => x.pt)), rnd).slice(0, 3).concat([certa]), rnd); }
      else { certa = Z.demTxt(d); ops = emb(emb(P.filter((x) => x.r !== d.r && (x.suf === d.suf || x.serie === d.serie)).map(Z.demTxt), rnd).slice(0, 3).concat([certa]), rnd); }
      desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const d = P[k], ok = ops[j] === certa; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${Z.demHtml(d)}: série ${d.serie}- (${Z.demSerie(d.serie).pt}), terminação ${d.suf} (${d.sufPt}); "${d.pt}".`); };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { modo = +b.dataset.m; nova(); })); q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaKosoadoQuiz._ult = { est, nova, responde, modo: (m) => { modo = m; nova(); }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Os pronomes pessoais da tabela da fonte" · matéria: Japonês · tema: JG08 */
  SIM.jaPronTab = (el, F) => { const N = J().NOMS, P = Z.prons(), PES = um(P.map((x) => x.pessoa)); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:10px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ sel, k: P[sel].k, r: P[sel].r, pessoa: P[sel].pessoa, nivel: P[sel].nivel, casas: el.querySelectorAll("[data-c]").length, n: P.length });
    const desenha = () => { const x = P[sel];
      q("[data-v=pal]").innerHTML = `<table class="tb" style="margin:0 auto"><tr><th></th>${N.niveis.map((n) => `<th>${n.pt}</th>`).join("")}</tr>${PES.map((pe) => `<tr><th style="text-align:left">${P.find((y) => y.pessoa === pe).pessoaPt}</th>${N.niveis.map((n) => `<td>${P.map((y, i) => (y.pessoa === pe && y.nivel === n.en ? `<button class="bt" data-c="${i}" aria-pressed="${i === sel}" style="margin:2px;white-space:nowrap">${jp(y.k, 18)} <small><i>${y.r}</i></small></button>` : "")).join("") || "—"}</td>`).join("")}</tr>`).join("")}</table>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.c; desenha(); }));
      q("[data-v=lt]").innerHTML = vis("forma", jp(x.k, 20)) + vis("leitura", x.r) + vis("pessoa", x.pessoaPt) + vis("nível", x.nivelPt) + vis("observação da fonte", x.notaPt || "—") + `<div class="vis">${Z.btOuvir(x.k)}</div>`; Z.ligaOuvir(el, q("[data-v=st]"));
      q("[data-v=st]").innerHTML = `Tabela "Common pronouns" da fonte. ${J().NOTAS.pn_sem.pt} ${J().NOTAS.pn_raro.pt}`; };
    SIM.jaPronTab._ult = { est, poe: (x) => { if (P[x.sel]) { sel = x.sel; desenha(); } } }; desenha(); };

  /* nome: "Quem fala assim? Pessoa e nível do pronome" · matéria: Japonês · tema: JG08 */
  SIM.jaPronQuiz = (el, F) => { const P = Z.prons(), N = J().NOMS; let rnd = Math.random, k = -1, modo = 0, ops = [], certa = [], feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-m="0">que pessoa?</button><button class="bt peq" data-m="1">que nível?</button><button class="bt peq" data-a="prox">outro</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    /* a mesma escrita com a mesma leitura pode estar em duas casas (私 watashi é informal e polido): todas valem */
    const casas = (x) => P.filter((y) => y.k === x.k && y.r === x.r);
    const est = () => ({ k: P[k].k, r: P[k].r, modo, ops: ops.slice(), certas: certa.map((c) => ops.indexOf(c)), feito, acertos: certas, total, n: P.length });
    const desenha = (msg) => { const x = P[k]; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.m === modo)));
      q("[data-v=pal]").innerHTML = `<div style="margin-bottom:10px">${jp(x.k, 40)}<br><i>${x.r}</i></div><div class="bts" style="justify-content:center">${ops.map((o, j) => `<button class="bt" data-o="${j}">${o}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (certa.includes(ops[+b.dataset.o])) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("formas na tabela", P.length);
      q("[data-v=st]").innerHTML = msg || "Em que casa da tabela da fonte esta forma está? Quando a mesma forma está em duas casas, as duas respostas valem."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k); k = n; feito = false; resp = -1; const x = P[k];
      if (modo === 0) { ops = um(P.map((y) => y.pessoaPt)); certa = um(casas(x).map((y) => y.pessoaPt)); } else { ops = N.niveis.map((y) => y.pt); certa = um(casas(x).map((y) => y.nivelPt)); } desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const x = P[k], ok = certa.includes(ops[j]); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(x.k)} <i>${x.r}</i>: ${casas(x).map(Z.pronRot).join("; ")}.`); };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { modo = +b.dataset.m; nova(); })); q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaPronQuiz._ult = { est, nova, responde, modo: (m) => { modo = m; nova(); }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
