/* Sânscrito · numerais e indeclináveis (SG14).
   Dados (GERADOS por tools/sanscrito/gera-sanscrito.py): SIM.SA.NUM (Wikipedia em inglês, "Sanskrit nominals", seção Numerals: 1 a 10, 11 a 19, dezenas,
   alguns números compostos, centenas, números grandes, ordinais, a tabela de tri e catur; e, em NUM.dic, as tabelas de declinação do Wiktionary dos numerais
   que as têm) e SIM.SA.INDECL (Wikipedia em inglês, "Sanskrit grammar", seção Indeclinables: classes, partículas, tipos de conjunção, interjeições).
   Nenhuma forma é escrita aqui. Acrescenta ao núcleo SIM.sa: numTodos (todos os números que a fonte nomeia), numDe, numIngenuo/placarNumIngenuo (a formação
   ingênua "prefixo de 11 a 19 + dezena", MEDIDA contra os números compostos que a fonte dá: ela mesma avisa das exceções), ordTama/placarOrd (ordinal das
   dezenas = nome + -tama, medido contra a lista da fonte), numForma (tri e catur por gênero e caso), numCom (a forma que concorda com um substantivo),
   conjTipos (os tipos em que a fonte lista uma conjunção).
   Laboratórios: SIM.saNumLista, SIM.saNumTabela, SIM.saNumConcorda, SIM.saNumQuiz, SIM.saIndeclQuiz. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const dvg = (t, px = 46, cor = "var(--ink)") => `<span lang="sa" style="font:500 ${px}px/1.35 ${DEVA};color:${cor}">${t}</span>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const rng = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const C7 = ["nom", "acc", "ins", "dat", "abl", "gen", "loc"], nt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  Z.nt = nt;
  /* todos os números que a fonte nomeia: [{ n, forma, grupo }] */
  Z.numTodos = () => { const N = S().NUM; return N.card.map((x) => ({ n: x.n, forma: x.temas[0], grupo: "1 a 10", bruto: x.bruto })).concat(N.onze.map((x) => ({ ...x, grupo: "11 a 19" })), N.dezenas.map((x) => ({ ...x, grupo: "dezenas" })), N.juntos.map((x) => ({ ...x, grupo: "compostos" })), N.grandes.map((x) => ({ ...x, grupo: "grandes" }))); };
  Z.numDe = (n) => Z.numTodos().find((x) => x.n === n) || null;
  Z.GRUPOS_N = ["1 a 10", "11 a 19", "dezenas", "compostos", "grandes", "ordinais"];
  /* formação ingênua de um número composto: o prefixo que a unidade tem em 11 a 19 (ekā-, dvā-, trayo-…) + o nome da dezena, com o encontro de vogais do SG02 */
  Z.numIngenuo = (n) => { const N = S().NUM, u = n % 10, d = N.dezenas.find((x) => x.n === n - u), o = N.onze.find((x) => x.n === 10 + u); if (!d || !o) return null; const pre = o.forma.replace(/[dḍ]aśam$/, ""), v = Z.sandhiV ? Z.sandhiV(pre, d.forma, "composto") : null; return v && /^[aāiīuūṛeo]/.test(d.forma) ? v.res.replace(/ /g, "") : pre + d.forma; };
  Z.placarNumIngenuo = () => { const out = { ok: 0, n: 0, linhas: [] }; S().NUM.juntos.forEach((x) => { const r = Z.numIngenuo(x.n); out.n++; if (r === x.forma) out.ok++; out.linhas.push({ n: x.n, regra: r, fonte: x.forma, ok: r === x.forma }); }); return out; };
  /* ordinal de uma dezena, de cem e de mil: o nome (sem o -m final de śatam) + -tama */
  Z.ordTama = (n) => { const x = Z.numDe(n) || (n === 100 ? { forma: "śata" } : null); return x ? x.forma.replace(/m$/, "") + "tamaḥ" : null; };
  Z.placarOrd = () => { const out = { ok: 0, n: 0, linhas: [] }; S().NUM.ordOutros.filter((x) => x.n >= 20).forEach((x) => { const r = Z.ordTama(x.n); out.n++; if (r === x.forma) out.ok++; out.linhas.push({ n: x.n, regra: r, fonte: x.forma, ok: r === x.forma }); }); return out; };
  /* tri e catur: a forma de um gênero e caso (tabela da Wikipedia; só existe plural) */
  Z.numForma = (nome, g, c) => ((S().NUM.tc[nome] || {})[g] || {})[c] || null;
  Z.numCom = (nome, L, c) => Z.numForma(nome, (typeof L === "string" ? Z.lema(L) : L).gen, c);
  Z.numFormas = (nome) => [...new Set(["m", "n", "f"].flatMap((g) => C7.map((c) => Z.numForma(nome, g, c))))];
  /* os tipos em que a fonte lista uma conjunção (uma palavra pode estar em mais de um) */
  Z.conjTipos = (w) => S().INDECL.conj.filter((x) => x.palavras.includes(w)).map((x) => x.pt);
  Z.conjPalavras = () => [...new Set(S().INDECL.conj.flatMap((x) => x.palavras))];

  /* nome: "Os números que a fonte nomeia" · matéria: Sânscrito · tema: SG14 */
  SIM.saNumLista = (el, F) => { const GR = Z.GRUPOS_N; let ig = 0, ii = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">grupo: ${GR.map((g, i) => `<button class="bt peq" data-g="${i}">${g}</button>`).join("")}</div>`);
    const itens = () => (GR[ig] === "ordinais" ? S().NUM.ord.map((x) => ({ n: x.n, forma: x.m, extra: x.f, bruto: x.bruto })).concat(S().NUM.ordOutros.map((x) => ({ n: x.n, forma: x.forma, extra: x.alt, bruto: "" }))) : Z.numTodos().filter((x) => x.grupo === GR[ig]));
    const est = () => { const l = itens(), x = l[ii]; return { grupo: GR[ig], n: l.length, num: x.n, forma: x.forma, extra: x.extra || null }; };
    const desenha = () => { const l = itens(), x = l[ii], ord = GR[ig] === "ordinais"; el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.g === ig));
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(x.forma), 54)}</div><div style="font:700 26px var(--f-text);margin-bottom:10px">${x.forma} <span style="font:500 16px var(--f-text);color:var(--ink2)">${ord ? x.n + "º" : nt(x.n)}</span></div><div class="bts escolha" style="justify-content:center;flex-wrap:wrap;gap:6px">${l.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === ii}">${ord ? y.n + "º" : nt(y.n)} <b>${y.forma}</b></button>`).join("")}</div>`;
      el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => poe({ item: +b.dataset.i })));
      q("[data-v=lt]").innerHTML = vis("número", ord ? x.n + "º" : nt(x.n)) + vis("como a fonte escreve", x.bruto || x.forma) + (ord ? vis(x.n <= 10 ? "feminino" : "forma curta da fonte", x.extra || "—") : vis("grupo", GR[ig]));
      q("[data-v=st]").innerHTML = { "1 a 10": "A fonte dá os dez primeiros como temas (com traço): a forma usada na frase depende do caso e, de 1 a 4, também do gênero.", "11 a 19": "A unidade vem na frente de <i>daśa</i> (dez), às vezes com a vogal mudada: <i>ekā-</i>, <i>dvā-</i>, <i>trayo-</i>, <i>ṣo-</i>. As formas estão como a fonte as dá.", dezenas: "As dezenas de 20 a 90. A fonte escreve a primeira como <i>(d)viṃśatí</i>.", compostos: "Os números compostos que a fonte dá como exemplo: a unidade vem antes da dezena. Ela separa com um \"mas\" os de 80, em que as vogais se fundem.", grandes: "Os nomes dos números grandes que a fonte lista até dez milhões. As linhas seguintes da tabela dela perderam o expoente na cópia de texto e ficaram de fora.", ordinais: "Os ordinais de 1º a 10º, com o masculino e o feminino (em <i>-ā</i> ou em <i>-ī</i>), e os outros que a fonte dá, quase todos em <i>-tama</i>." }[GR[ig]] + " O devanágari de cima é montado pelo site a partir da leitura."; };
    const poe = (o) => { if (o.grupo !== undefined) { const i = typeof o.grupo === "number" ? o.grupo : GR.indexOf(o.grupo); if (i >= 0) { ig = i; ii = 0; } } if (o.item !== undefined) ii = Math.max(0, Math.min(itens().length - 1, +o.item)); desenha(); };
    el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => poe({ grupo: +b.dataset.g })));
    SIM.saNumLista._ult = { poe, est }; desenha(); };

  /* nome: "As tabelas dos numerais, por gênero" · matéria: Sânscrito · tema: SG14 */
  SIM.saNumTabela = (el, F) => { const DS = S().NUM.dic; let id = Math.max(0, DS.findIndex((x) => x.iast === "tri")), g = "m";
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">numeral: ${DS.map((x, i) => `<button class="bt peq" data-p="${i}">${x.n} · ${x.iast}</button>`).join("")}</div><div class="bts escolha" style="margin-top:8px">gênero: ${["m", "f", "n"].map((x) => `<button class="bt peq" data-g="${x}">${Z.GENX[x]}</button>`).join("")}</div>`);
    const gg = () => (DS[id].gens.x ? "x" : g);
    const est = () => { const X = DS[id], G = gg(), T = X.gens[G]; return { iast: X.iast, g: G, cols: X.cols.join(), casos: Object.keys(T).join(), nom: (T.nom || []).map((c) => c.filter((f) => !f.ved).map((f) => f.iast).join("/")).join(), cruz: S().NUM.cruz.ok + "/" + S().NUM.cruz.total }; };
    const desenha = () => { const X = DS[id], G = gg(), T = X.gens[G], wp = S().NUM.tc[X.iast]; el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === id)); el.querySelectorAll("[data-g]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.g === G); b.disabled = G === "x"; });
      q("[data-v=pal]").innerHTML = `<div style="font:600 16px var(--f-text);color:var(--ink2);margin-bottom:8px">${Z.dv(X.d)} <b style="color:var(--ink)">${X.iast}</b> (${X.n})${G === "x" ? "" : ", " + Z.GENX[G]}</div><table class="tb" style="font-size:14.5px;text-align:left"><tr><th>caso</th>${X.cols.map((c) => `<th>${c === "plural" ? "plural" : c === "dual" ? "dual" : "singular"}</th>`).join("")}${wp ? "<th>na Wikipedia</th>" : ""}</tr>${S().CASOS.filter((c) => T[c.id]).map((c) => `<tr><th>${c.pt}</th>${T[c.id].map((col) => `<td>${col.map((f) => `<span lang="sa" style="font:500 19px ${DEVA}">${f.d}</span> <b>${f.iast}</b>${f.ved ? ` <small style="color:var(--ink3)">(${f.nota})</small>` : ""}`).join(" · ")}</td>`).join("")}${wp ? `<td style="color:var(--ink2)">${wp[G] && wp[G][c.id] ? wp[G][c.id] : "—"}</td>` : ""}</tr>`).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("numeral", `${X.n} · ${X.iast}`) + vis("números que tem", X.cols.join(", ")) + vis("tri e catur: Wikipedia × dicionário", `${S().NUM.cruz.ok} de ${S().NUM.cruz.total}`);
      q("[data-v=st]").innerHTML = `Tabela do verbete do dicionário. ${X.iast === "eka" ? "A fonte: <i>eka</i> se declina como um adjetivo pronominal (compare com <i>sarva</i>, no " + F.ret("sanscrito/SG08") + "), e o dual não ocorre." : X.gens.x ? `<i>${X.iast}</i> só tem plural, e a tabela é uma só para os três gêneros (o dicionário a chama de "gender-neutral"): é o que a fonte diz dos numerais de 5 a 19.` : `<i>${X.iast}</i> só tem plural, e o feminino usa outro tema (${X.iast === "tri" ? "<i>tisṛ-</i>" : "<i>catasṛ-</i>"}).`} ${wp ? `Na última coluna, a forma da tabela da Wikipedia (com <i>-ḥ</i> onde ela escreve <i>-s</i>): as duas fontes coincidem em ${S().NUM.cruz.ok} de ${S().NUM.cruz.total} formas.` : ""}`; };
    const poe = (o) => { if (o.id !== undefined) { const i = typeof o.id === "number" ? o.id : DS.findIndex((x) => x.iast === o.id); if (i >= 0) id = i; } if (o.g !== undefined && "mfn".includes(o.g)) g = o.g; desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ id: +b.dataset.p }))); el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => poe({ g: b.dataset.g })));
    SIM.saNumTabela._ult = { poe, est }; desenha(); };

  /* nome: "Três e quatro concordam com o substantivo" · matéria: Sânscrito · tema: SG14 */
  SIM.saNumConcorda = (el, F, op = {}) => { const LS = (op.lemas || ["deva", "putra", "aśva", "phala", "jala", "senā", "kanyā", "nadī"]).map(Z.lema).filter(Boolean); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = -1;
    const q = base(el, `<div class="bts"><button class="bt peq" data-v="prox">outro par</button></div>`);
    const emb = (a) => a.map((v) => [rnd(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const nova = () => { const L = LS[Math.floor(rnd() * LS.length)], nome = rnd() < 0.5 ? "tri" : "catur", c = C7[Math.floor(rnd() * 7)], nf = Z.forma(L, c, 2)[0], leit = Z.analisa(nf.iast, [L]).filter((a) => a.ni === 2 && a.caso !== "voc"), princ = Z.numCom(nome, L, c), certos = [...new Set(leit.map((a) => Z.numCom(nome, L, a.caso)).concat([princ]))];
      at = { L, nome, c, nf, certo: princ, certos, ops: emb([princ].concat(emb(Z.numFormas(nome).filter((f) => !certos.includes(f))).slice(0, 3))) }; feito = false; esc = -1; desenha(); };
    const est = () => ({ nome: at.nome, lema: at.L.iast, gen: at.L.gen, caso: at.c, subst: at.nf.iast, certo: at.certo, certos: at.certos, ops: at.ops, certas, total, feito });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<div style="display:flex;gap:18px;justify-content:center;align-items:center;flex-wrap:wrap"><div style="min-width:150px;border:2px dashed var(--line);border-radius:12px;padding:10px 14px"><div style="font:700 30px var(--f-text);color:${feito ? "var(--mSA)" : "var(--ink3)"}">${feito ? at.certo : "?"}</div><div style="font-size:13px;color:var(--ink2)">forma de ${at.nome} (${at.nome === "tri" ? "três" : "quatro"})</div></div><div>${dvg(at.nf.d, 54)}<div style="font:700 22px var(--f-text)">${at.nf.iast}</div><div style="font-size:13px;color:var(--ink2)">${at.L.iast} (${at.L.pt}), no plural</div></div></div><div class="bts escolha" style="justify-content:center;margin-top:12px;gap:8px">${at.ops.map((o, i) => `<button class="bt" data-o="${i}" aria-pressed="${esc === i}" ${feito ? "disabled" : ""} style="font-size:17px">${o}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => escolhe(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("o substantivo é", feito ? `${Z.GEN[at.L.gen]}, ${Z.caso(at.c).pt} plural` : `${Z.GEN[at.L.gen]}; o caso: descubra pela forma`);
      q("[data-v=st]").innerHTML = msg || `A fonte: de um a quatro, o numeral concorda com o substantivo em número, gênero e caso. Que forma de <i>${at.nome}</i> acompanha este plural? O par é montado pelo site (numeral da tabela da fonte, substantivo da tabela do dicionário); não é citação de texto.`; };
    const escolhe = (i) => { if (feito || !at.ops[i]) return; feito = true; esc = i; total++; const ok = at.certos.includes(at.ops[i]); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu <i>${at.ops[i]}</i>).`} <i>${at.nf.iast}</i> é ${Z.caso(at.c).pt} plural de <i>${at.L.iast}</i>, ${Z.GEN[at.L.gen]}; a forma de <i>${at.nome}</i> nessa casa é <b>${at.certo}</b>.${at.certos.length > 1 ? ` (A forma do substantivo serve a mais de um caso; também valeria ${at.certos.filter((x) => x !== at.certo).join(", ")}.)` : ""}`); };
    q("[data-v=prox]").addEventListener("click", nova);
    SIM.saNumConcorda._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Que número é este?" · matéria: Sânscrito · tema: SG14 */
  SIM.saNumQuiz = (el, F) => { const LS = Z.numTodos(); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = -1;
    const q = base(el, `<div class="bts"><button class="bt peq" data-v="prox">outro número</button></div>`);
    const emb = (a) => a.map((v) => [rnd(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const nova = () => { const x = LS[Math.floor(rnd() * LS.length)], viz = emb(LS.filter((y) => y.n !== x.n && y.grupo === x.grupo)).concat(emb(LS.filter((y) => y.n !== x.n && y.grupo !== x.grupo))).slice(0, 3); at = { x, ops: emb([x.n].concat(viz.map((y) => y.n))) }; feito = false; esc = -1; desenha(); };
    const est = () => ({ forma: at.x.forma, n: at.x.n, ops: at.ops, certas, total, feito, total_itens: LS.length });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(at.x.forma), 58)}</div><div style="font:700 26px var(--f-text)">${at.x.forma}</div><div class="bts escolha" style="justify-content:center;margin-top:12px;gap:8px">${at.ops.map((o, i) => `<button class="bt" data-o="${i}" aria-pressed="${esc === i}" ${feito ? "disabled" : ""} style="font-size:18px;min-width:70px">${nt(o)}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => escolhe(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("grupo", feito ? at.x.grupo : "?");
      q("[data-v=st]").innerHTML = msg || `Que número é? Nos compostos, a unidade vem antes da dezena. Só entram números que a fonte nomeia.`; };
    const escolhe = (i) => { if (feito || at.ops[i] === undefined) return; feito = true; esc = i; total++; const ok = at.ops[i] === at.x.n; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu ${nt(at.ops[i])}).`} <i>${at.x.forma}</i> é <b>${nt(at.x.n)}</b> (grupo: ${at.x.grupo}).`); };
    q("[data-v=prox]").addEventListener("click", nova);
    SIM.saNumQuiz._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Indeclináveis: que tipo de conjunção?" · matéria: Sânscrito · tema: SG14 */
  SIM.saIndeclQuiz = (el, F) => { const I = S().INDECL, TS = I.conj.map((x) => x.pt), PS = Z.conjPalavras().filter((w) => /^[^ .-]+$/.test(w)); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">${TS.map((t, i) => `<button class="bt peq" data-t="${i}" aria-pressed="false">${t}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outra palavra</button></div>`);
    const nova = () => { const w = PS[Math.floor(rnd() * PS.length)]; at = { w, certos: Z.conjTipos(w) }; feito = false; esc = null; desenha(); };
    const est = () => ({ w: at.w, certos: at.certos, certas, total, feito, tipos: TS.length, palavras: PS.length });
    const desenha = (msg) => { el.querySelectorAll("[data-t]").forEach((b) => { b.setAttribute("aria-pressed", TS[+b.dataset.t] === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(at.w.replace(/[-. ]/g, "")), 56)}</div><div style="font:700 26px var(--f-text)">${at.w}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("na lista da fonte", feito ? at.certos.join("; ") : "?");
      q("[data-v=st]").innerHTML = msg || `Em que tipo a fonte lista esta palavra? Algumas aparecem em mais de um tipo: qualquer um deles conta. A fonte dá o tipo, não uma tradução; o nome do tipo em português é do site.`; };
    const escolhe = (i) => { if (feito || !TS[i]) return; feito = true; esc = TS[i]; total++; const ok = at.certos.includes(TS[i]); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu "${TS[i]}").`} A fonte lista <i>${at.w}</i> em: <b>${at.certos.join("</b>; <b>")}</b>.`); };
    el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => escolhe(+b.dataset.t))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saIndeclQuiz._ult = { est, nova, escolhe, tipos: () => TS.slice(), semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };
})();
