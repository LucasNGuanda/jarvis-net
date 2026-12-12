/* Alemão · futuro e Konjunktiv II (núcleo em SIM.de e os laboratórios do DG12).
   Dados (GERADOS): SIM.DE.VERB, VERB2, VERB3 e VERB4 (a tabela "Conjugation of …" de cada verbete do Wiktionary em inglês: presente, pretérito,
   Konjunktiv II, particípio, auxiliar e a NOTA que a tabela escreve ao lado do Konjunktiv II); SIM.DE.FUT: as linhas "Futur I" e "Konditional"
   dos onze verbos-modelo da Wikipedia em inglês ("German conjugation"), as quatro formas do Konjunktiv que a página "Subjunctive mood" lista e
   as frases das fontes com o verbo marcado (cada marca conferida pelo gerador contra as tabelas).
   O que se MEDE aqui, na hora:
     · Futur I = presente de werden + infinitivo, e "würde + infinitivo" = Konjunktiv II de werden + infinitivo, contra as tabelas-modelo da
       Wikipedia (placarFutModelos);
     · nos verbos que o dicionário chama de "weak", o Konjunktiv II é igual ao Präteritum (placarK2Fraco);
     · a regra da fonte, "radical do pretérito + trema (se a vogal for a, o, u, au) + -e, -est, -e, -en, -et, -en", contra o dicionário, por
       grupo (k2Regra, placarK2);
     · as terminações do Konjunktiv II (placarK2Fins) e em quantos verbos ele se confunde com o Präteritum (placarK2Igual);
     · a nota do dicionário (forma preferida, as duas encontradas, rara), por grupo (placarK2Nota);
     · nas frases, o que werden está fazendo, decidido só pela última palavra (werdenTipo, placarWerden).
   As fontes NÃO dão regra para saber quais verbos guardam o Konjunktiv II próprio: isso é a nota do dicionário, verbo a verbo. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const cor = (s) => `<span style="color:var(--materia)">${esc(s)}</span>`;
  const sn = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "sim" : "não"}</td>`;
  const baixo = (s) => s[0].toLowerCase() + s.slice(1);

  /* ---------- núcleo ---------- */
  Z.fv = (w) => Z.pv(w) || DE().VERB4[w];
  Z.fvTodos = () => Z.pvTodos().concat(Object.keys(DE().VERB4));
  Z.fvPt = (w) => Z.fv(w).pt.split(/[,;(]/)[0].trim();
  Z.fvGrupo = (w) => { const c = Z.fv(w).classe; return c === "weak" ? "fraco" : c === "irregular weak" ? "misto" : c === "preterite-present" ? "modal" : c === "irregular" ? "irregular" : /^weak or /.test(c) ? "duplo" : /strong/.test(c) ? "forte" : "outro"; };
  Z.fvDoGrupo = (g) => Z.fvTodos().filter((w) => Z.fvGrupo(w) === g);
  Z.FK_FINS = ["e", "est", "e", "en", "et", "en"];
  /* montados pelo site: werden (presente ou Konjunktiv II, da tabela do verbete) + infinitivo */
  Z.futur1 = (w, i) => Z.fv("werden").pres[i][0] + " " + w;
  Z.konditional = (w, i) => Z.fv("werden").sub2[i][0] + " " + w;
  Z.futur2 = (w, i, aux) => { const V = Z.fv(w); return Z.fv("werden").pres[i][0] + " " + V.part2[0] + " " + (aux || V.aux[0]); };
  Z.placarFutModelos = () => { const M = DE().FUT.modelos, ws = Object.keys(M); let fut = 0, cond = 0; const dif = [];
    ws.forEach((w) => { for (let i = 0; i < 6; i++) { if (M[w].fut[i] === Z.futur1(w, i)) fut++; else dif.push(w + " fut " + i); if (M[w].cond[i] === Z.konditional(w, i)) cond++; else dif.push(w + " cond " + i); } });
    return { verbos: ws.length, n: ws.length * 6, fut, cond, dif }; };
  /* Konjunktiv II pela regra da fonte: radical do pretérito (a forma de ich, sem o -e final se houver) + trema na última vogal a, o, u, au + terminação */
  Z.k2Trema = (s) => { const m = s.match(/^(.*?)(au|a|o|u)([^aeiouäöü]*)$/); return m ? m[1] + { au: "äu", a: "ä", o: "ö", u: "ü" }[m[2]] + m[3] : s; };
  Z.k2Passos = (w) => { const a = Z.fv(w).pret[0][0].split(" "), st = a[0].replace(/e$/, ""), tr = Z.k2Trema(st); return { pret: a[0], st, tr, muda: tr !== st, pre: a[1] || null }; };
  Z.k2Regra = (w, comTrema) => { const p = Z.k2Passos(w), x = comTrema === false ? p.st : p.tr; return Z.FK_FINS.map((f) => x + f + (p.pre ? " " + p.pre : "")); };
  Z.k2Confere = (w, comTrema) => { const V = Z.fv(w), r = Z.k2Regra(w, comTrema), ok = r.map((f, i) => V.sub2[i].includes(f)); return { r, ok, n: ok.filter(Boolean).length }; };
  Z.placarK2 = (grupo, comTrema) => { const L = Z.fvDoGrupo(grupo), por = L.map((w) => ({ w, ...Z.k2Confere(w, comTrema) })); return { verbos: L.length, certos: por.filter((p) => p.n === 6).map((p) => p.w), erram: por.filter((p) => p.n < 6).map((p) => p.w), casas: por.reduce((s, p) => s + p.n, 0), n: L.length * 6 }; };
  /* nos fracos: Konjunktiv II = Präteritum, casa por casa */
  Z.k2IgualPret = (w) => { const V = Z.fv(w); return V.sub2.every((l, i) => V.pret[i].includes(l[0])); };
  Z.placarK2Fraco = () => { const L = Z.fvDoGrupo("fraco"), ig = L.filter(Z.k2IgualPret); return { n: L.length, iguais: ig.length, dif: L.filter((w) => !ig.includes(w)) }; };
  Z.placarK2Igual = () => Z.PA_GRUPOS.map(([g, nome]) => { const L = Z.fvDoGrupo(g), ig = L.filter(Z.k2IgualPret); return { g, nome, n: L.length, iguais: ig, dif: L.filter((w) => !ig.includes(w)) }; });
  Z.placarK2Fins = () => { const L = Z.fvTodos(), ok = L.filter((w) => Z.fv(w).sub2.every((l, i) => l[0].split(" ")[0].endsWith(Z.FK_FINS[i]))); return { n: L.length, ok: ok.length, fora: L.filter((w) => !ok.includes(w)) }; };
  /* a nota do dicionário sobre o Konjunktiv II de cada verbo */
  Z.K2_NOTAS = [["pref", "forma própria preferida"], ["ambos", "as duas se encontram"], ["raro", "forma própria rara"]];
  Z.k2Nota = (w) => Z.fv(w).k2nota;
  Z.k2NotaNome = (k) => Z.K2_NOTAS.find((x) => x[0] === k)[1];
  Z.k2NotaTxt = (k) => DE().FUT.nota2[k];
  Z.placarK2Nota = () => { const L = Z.fvTodos(), por = {}; Z.K2_NOTAS.forEach((x) => { por[x[0]] = L.filter((w) => Z.k2Nota(w) === x[0]); });
    return { n: L.length, por, grupos: Z.PA_GRUPOS.map(([g, nome]) => ({ g, nome, n: Z.fvDoGrupo(g).length, c: Z.K2_NOTAS.map((x) => Z.fvDoGrupo(g).filter((w) => Z.k2Nota(w) === x[0]).length) })) }; };
  /* frases das fontes */
  Z.FK_TIPOS = [["fut", "Futur I"], ["fut2", "Futur II"], ["wurde", "würde + infinitivo"], ["k2", "Konjunktiv II próprio"], ["pres", "presente com sentido de futuro"], ["torna", "werden = tornar-se"], ["passiva", "voz passiva"]];
  Z.fkTipoNome = (t) => Z.FK_TIPOS.find((x) => x[0] === t)[1];
  Z.fkFrases = (tipos) => DE().FUT.frases.filter((f) => !tipos || tipos.includes(f.tipo));
  Z.fkPalavras = (f) => f.f.replace(/[.,!?]/g, "").split(" ");
  /* o que werden faz na frase, decidido pelo site só com as tabelas: a forma de werden e a última palavra */
  Z.WERDEN_OPS = [["fut", "futuro"], ["wurde", "condicional (würde)"], ["passiva", "voz passiva"], ["torna", "tornar-se, ficar"]];
  Z.werdenTipo = (f) => { const W = Z.fv("werden"), ps = Z.fkPalavras(f), ult = ps[ps.length - 1], pen = ps[ps.length - 2] || "", tem = (t) => ps.some((p) => W[t].some((l) => l.includes(baixo(p))));
    const ehInf = (x) => !!Z.fv(x), ehPart = (x) => Z.fvTodos().some((w) => Z.fv(w).part2.includes(x));
    if (!tem("pres") && tem("sub2")) return ehInf(ult) ? "wurde" : null;
    if (!tem("pres")) return null;
    if ((ult === "haben" || ult === "sein") && ehPart(pen)) return "fut2";
    if (ehInf(ult)) return "fut";
    if (ehPart(ult)) return "passiva";
    return "torna"; };
  Z.placarWerden = () => { const L = Z.fkFrases(["fut", "fut2", "wurde", "passiva", "torna"]), ok = L.filter((f) => Z.werdenTipo(f) === f.tipo); return { n: L.length, ok: ok.length, erra: L.filter((f) => !ok.includes(f)).map((f) => f.f) }; };
  Z.placarFkFim = () => { const L = Z.fkFrases(["fut", "wurde"]), pos = (f) => Z.sepAlvo(f)[0]; return { n: L.length, fim: L.filter((f) => Z.fkPalavras(f).slice(-1)[0] === f.v).length, seg: L.filter((f) => pos(f) === 1).length, outro: L.filter((f) => pos(f) !== 1).map((f) => f.f) }; };
  Z.fkFraseHtml = (f, tam, lacuna) => Z.sepFraseHtml(f, tam, lacuna);
  Z.fkPorque = (f) => { const v = `${f.v} (${Z.fvPt(f.v)})`, ped = f.p.map((p) => p.t).join(" … ");
    if (f.tipo === "fut") return `${ped}: presente de werden + infinitivo de ${v}, que fecha a frase. Futur I`;
    if (f.tipo === "fut2") return `${ped}: presente de werden + particípio de ${v} + ${f.aux} no fim. Futur II`;
    if (f.tipo === "wurde") return `${ped}: Konjunktiv II de werden + infinitivo de ${v}, que fecha a frase`;
    if (f.tipo === "k2") return `${ped}: Konjunktiv II de ${v}, numa palavra só${f.igualPret ? "; a forma é igual à do Präteritum, e é a frase que decide" : ""}. Nota do dicionário para este verbo: ${Z.k2NotaTxt(Z.k2Nota(f.v)).pt}`;
    if (f.tipo === "pres") return `${ped}: presente de ${v}; o futuro está no resto da frase, não no verbo`;
    if (f.tipo === "torna") return `${ped}: presente de werden, sem infinitivo e sem particípio no fim: é o verbo "tornar-se, ficar"`;
    return `${ped}: presente de werden + particípio de ${v} no fim: voz passiva (assunto do tema DG19)`; };
  /* formas soltas para o laboratório "Präteritum, Konjunktiv II ou as duas?" */
  Z.fkOnde = (w, i, forma) => { const V = Z.fv(w), p = V.pret[i].includes(forma), k = V.sub2[i].includes(forma); return p && k ? "dois" : p ? "pret" : k ? "k2" : null; };

  /* ---------- laboratórios ---------- */
  const BT = { pref: ["sein", "haben", "werden", "können", "müssen", "dürfen", "mögen", "sollen"], ambos: ["gehen", "kommen", "geben", "finden", "bleiben", "lassen", "tun", "wissen"], raro: ["machen", "kaufen", "lernen", "helfen", "lesen", "schreiben", "fahren", "kennen"] };
  const tb6 = (fs) => `<table class="tb" style="margin:6px auto"><tbody>${[0, 1, 2].map((i) => `<tr>${[i, i + 3].map((j) => `<td style="text-align:right;color:var(--ink2);padding-right:6px;white-space:nowrap" lang="de">${Z.PESV[j][0].split(",")[0]}</td><td lang="de" style="text-align:left;font-size:17px;font-weight:700;white-space:nowrap" data-c="${j}">${fs[j]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const bloco = (tit, corpo, sub) => `<div style="flex:1 1 auto;min-width:230px;border:1px solid var(--line);border-radius:10px;padding:6px 8px"><p style="margin:2px 0;text-align:center;font-weight:700">${tit}</p>${corpo}${sub ? `<p style="margin:2px 0;text-align:center;font-size:13px;color:var(--ink2)">${sub}</p>` : ""}</div>`;
  const linhaBt = (rot, lista, w) => `<span style="align-self:center;color:var(--ink2)">${rot}</span>` + lista.filter(Z.fv).map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
  const doisP = (s) => { const a = s.split(" "); return esc(a[0]) + " … " + cor(a.slice(1).join(" ")); };
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;

  /* nome: "Futur I, würde e Konjunktiv II de um verbo" · matéria: Alemão · tema: DG12 */
  SIM.deFkTabela = (el, F) => { let w = "gehen";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="a"></div></div><div class="ctrls"><div class="bts" data-v="b"></div></div><div class="ctrls"><div class="bts" data-v="c"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.fv(w), k = Z.k2Nota(w), nt = Z.k2NotaTxt(k);
      q("[data-v=a]").innerHTML = linhaBt("preferida:", BT.pref, w); q("[data-v=b]").innerHTML = linhaBt("as duas:", BT.ambos, w); q("[data-v=c]").innerHTML = linhaBt("rara:", BT.raro, w);
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)} · ${cor(V.pret[2][0])} · ${cor(V.sub2[2][0])}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(V.pt)} · infinitivo, Präteritum (er) e Konjunktiv II (er)</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        ${bloco("Futur I", tb6([0, 1, 2, 3, 4, 5].map((i) => doisP(Z.futur1(w, i)))), "presente de werden + infinitivo")}
        ${bloco("würde + infinitivo", tb6([0, 1, 2, 3, 4, 5].map((i) => doisP(Z.konditional(w, i)))), "Konjunktiv II de werden + infinitivo")}
        ${bloco("Konjunktiv II próprio", tb6(V.sub2.map((x) => esc(x.join(" ou ")))), `dicionário: ${esc(nt.pt)}`)}</div></div>`;
      q("[data-v=st]").textContent = `${w}: a tabela do verbete anota, ao lado do Konjunktiv II, "${nt.en}" O Futur I e a forma com würde são montados pelo site com as casas de werden; o Konjunktiv II próprio é o da tabela do verbete.${Z.k2IgualPret(w) ? " Neste verbo, o Konjunktiv II é igual ao Präteritum em todas as casas." : ""}`; };
    SIM.deFkTabela._ult = { poe: (x) => { w = x; desenha(); }, est: () => { const V = Z.fv(w); return { w, nota: Z.k2Nota(w), k2: V.sub2.map((x) => x[0]), fut: Z.futur1(w, 0), cond: Z.konditional(w, 2), blocos: el.querySelectorAll("[data-v=lt] table").length, igual: Z.k2IgualPret(w) }; } }; desenha(); };

  /* nome: "Monte o futuro e o condicional: werden mais infinitivo" · matéria: Alemão · tema: DG12 */
  SIM.deFkMonta = (el, F) => { const VS = Object.keys(DE().FUT.modelos); let w = "lieben", i = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="ctrls"><div class="bts" data-v="ps"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), ok = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "igual" : "diferente"}</td>`;
    const desenha = () => { const V = Z.fv(w), W = Z.fv("werden"), M = DE().FUT.modelos[w];
      q("[data-v=vs]").innerHTML = VS.map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
      q("[data-v=ps]").innerHTML = Z.PRONV.map((x, k) => `<button class="bt peq" lang="de" data-p="${k}" aria-pressed="${k === i}">${x}</button>`).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); })); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { i = +b.dataset.p; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span> <span style="color:var(--ink2)">${esc(V.pt)} · werden, ${Z.PRONV[i]}: presente <span lang="de">${esc(W.pres[i][0])}</span>, Konjunktiv II <span lang="de">${esc(W.sub2[i][0])}</span></span></p>
        <table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th>forma</th><th>peças</th><th>montado pelo site</th><th>tabela da Wikipedia</th><th></th></tr></thead><tbody>
        <tr data-l="fut"><th style="text-align:left">Futur I, ${Z.PRONV[i]}</th><td lang="de">${cor(W.pres[i][0])} + ${esc(w)}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(Z.futur1(w, i))}</td><td lang="de" style="font-size:17px">${esc(M.fut[i])}</td>${ok(M.fut[i] === Z.futur1(w, i))}</tr>
        <tr data-l="cond"><th style="text-align:left">würde + infinitivo, ${Z.PRONV[i]}</th><td lang="de">${cor(W.sub2[i][0])} + ${esc(w)}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(Z.konditional(w, i))}</td><td lang="de" style="font-size:17px">${esc(M.cond[i])}</td>${ok(M.cond[i] === Z.konditional(w, i))}</tr>
        <tr data-l="fut2"><th style="text-align:left">Futur II, ${Z.PRONV[i]}</th><td lang="de">${cor(W.pres[i][0])} + ${esc(V.part2[0])} + ${esc(V.aux[0])}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(Z.futur2(w, i))}</td><td style="color:var(--ink2)">a tabela não traz</td><td></td></tr></tbody></table></div>`;
      const P = Z.placarFutModelos(); q("[data-v=st]").textContent = `Nos ${P.verbos} verbos-modelo da Wikipedia, o Futur I montado assim é igual à tabela em ${P.fut} de ${P.n} casas, e a forma com würde em ${P.cond} de ${P.n}. As casas de werden vêm da tabela do verbete do dicionário. O Futur II é montado pelo site pela descrição da fonte (particípio + ${V.aux[0]}, o auxiliar que o dicionário dá a ${w}).`; };
    SIM.deFkMonta._ult = { poe: (x, k) => { w = x; if (k !== undefined) i = k; desenha(); }, lista: () => VS, est: () => ({ w, i, linhas: el.querySelectorAll("[data-l]").length, iguais: [...el.querySelectorAll("[data-l] td:last-child")].filter((x) => x.textContent === "igual").length, fut2: Z.futur2(w, i) }) }; desenha(); };

  /* nome: "O Konjunktiv II contra o dicionário" · matéria: Alemão · tema: DG12 */
  SIM.deFkRegra = (el, F) => { let modo = "fraco"; const MS = [["fraco", "fracos: igual ao Präteritum"], ["forte", "fortes: trema + terminação"], ["outros", "mistos, modais, irregulares"], ["nota", "a nota do dicionário"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), tab = (cab, linhas) => `<div style="width:100%;max-height:420px;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
    const linhaRegra = (w) => { const V = Z.fv(w), p = Z.k2Passos(w), c = Z.k2Confere(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${esc(V.pret[0][0])}</td><td>${p.muda ? `<span lang="de">${esc(p.st)} → ${esc(p.tr)}</span>` : "não há a, o, u"}</td><td lang="de">${esc(c.r[2])}</td><td lang="de" style="font-weight:700">${esc(V.sub2[2].join(" ou "))}</td>${sn(c.n === 6)}</tr>`; };
    const desenha = () => {
      if (modo === "fraco") { const p = Z.placarK2Fraco();
        q("[data-v=lt]").innerHTML = tab(["verbo", "Präteritum (er)", "Konjunktiv II (er)", "seis casas iguais?"], Z.fvDoGrupo("fraco").map((w) => { const V = Z.fv(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${esc(V.pret[2].join(" ou "))}</td><td lang="de" style="font-weight:700">${esc(V.sub2[2].join(" ou "))}</td>${sn(Z.k2IgualPret(w))}</tr>`; }).join(""));
        q("[data-v=st]").textContent = `Nos ${p.n} verbos que o dicionário chama de "weak", o Konjunktiv II (a primeira forma de cada casa) é igual ao Präteritum em ${p.iguais} de ${p.n}: sozinha, a forma não diz qual dos dois é. Medido agora nas tabelas dos verbetes.`; }
      else if (modo === "forte") { const p = Z.placarK2("forte"), s = Z.placarK2("forte", false);
        q("[data-v=lt]").innerHTML = tab(["verbo", "Präteritum (ich)", "trema", "regra (er)", "dicionário (er)", "seis casas iguais?"], Z.fvDoGrupo("forte").map(linhaRegra).join(""));
        q("[data-v=st]").textContent = `Regra da fonte (radical do pretérito, trema se a vogal for a, o, u ou au, e as terminações -e, -est, -e, -en, -et, -en) nos ${p.verbos} fortes: ${p.certos.length} verbos com as seis casas iguais a uma forma do dicionário; erram ${p.erram.join(", ") || "nenhum"}. Sem o trema: ${s.certos.length}. A fonte diz "na maioria dos casos"; aqui está a conta.`; }
      else if (modo === "outros") { const gs = ["misto", "modal", "irregular", "duplo"], L = [].concat(...gs.map(Z.fvDoGrupo)), certos = L.filter((w) => Z.k2Confere(w).n === 6);
        q("[data-v=lt]").innerHTML = tab(["verbo", "Präteritum (ich)", "trema", "regra (er)", "dicionário (er)", "seis casas iguais?"], L.map(linhaRegra).join(""));
        q("[data-v=st]").textContent = `A mesma regra nos ${L.length} verbos mistos, modais, irregulares e de duas formas: ${certos.length} com as seis casas iguais. Fogem: ${L.filter((w) => !certos.includes(w)).join(", ")}. Nestes grupos o Konjunktiv II se decora com o verbo.`; }
      else { const P = Z.placarK2Nota();
        q("[data-v=lt]").innerHTML = tab(["grupo (do site)", "verbos"].concat(Z.K2_NOTAS.map((x) => x[1])), P.grupos.filter((x) => x.n).map((x) => `<tr data-w="${x.g}"><th style="text-align:left">${x.nome}</th><td>${x.n}</td>${x.c.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")) + `<p style="text-align:center;margin:6px 0" lang="de"><b>preferida:</b> ${esc(P.por.pref.join(", "))}</p><p style="text-align:center;margin:6px 0" lang="de"><b>as duas:</b> ${esc(P.por.ambos.join(", "))}</p>`;
        q("[data-v=st]").textContent = `Nos ${P.n} verbos do banco, a tabela do verbete anota ao lado do Konjunktiv II: forma própria preferida em ${P.por.pref.length}; as duas se encontram em ${P.por.ambos.length}; forma própria rara (prefere-se würde + infinitivo) em ${P.por.raro.length}. A nota é do dicionário; o agrupamento é do site.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deFkRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, naos: [...el.querySelectorAll("[data-v=lt] td")].filter((x) => x.textContent === "não" && x.style.fontWeight === "700").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "O que werden está fazendo nesta frase?" · matéria: Alemão · tema: DG12 */
  SIM.deFkWerden = (el, F) => { const FS = Z.fkFrases(["fut", "fut2", "wurde", "passiva", "torna"]), op = (f) => (f.tipo === "fut2" ? "fut" : f.tipo); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { const t = pick(r, ["fut", "wurde", "passiva", "torna"]), L = FS.map((f, i) => i).filter((i) => op(FS[i]) === t && i !== k); k = pick(r, L); res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === op(FS[k])) certos++; desenha(); };
    const desenha = () => { const f = FS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0">${res === null ? `<span lang="de" style="font-size:22px;font-weight:600">${esc(f.f)}</span>` : Z.fkFraseHtml(f, 22)}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Olhe a forma de werden e a última palavra. O que werden faz aqui?</p>` : fb(res === op(f), Z.WERDEN_OPS.find((x) => x[0] === op(f))[1]) + `<p style="text-align:center;margin:4px 0">${esc(Z.fkPorque(f))}.</p>` + creditoFrase(f)}</div>`;
      q("[data-v=ops]").innerHTML = Z.WERDEN_OPS.map((x) => `<button class="bt" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === op(f) ? "border-color:var(--ok)" : ""}">${x[1]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const P = Z.placarWerden(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Regra do site, só com as tabelas: infinitivo no fim = futuro (ou condicional, se a forma for würde); particípio no fim = passiva; nenhum dos dois = tornar-se. Ela acerta ${P.ok} das ${P.n} frases marcadas à mão e conferidas pelo gerador.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFkWerden._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, op: op(FS[k]), res, certos, feitos }) }; prox(); };

  /* nome: "Nas frases da fonte: clique no verbo inteiro (futuro e Konjunktiv II)" · matéria: Alemão · tema: DG12 */
  SIM.deFkFrase = (el, F) => { const FS = Z.fkFrases(["fut", "fut2", "wurde", "k2"]); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.sepAlvo(FS[k]);
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique em todas as palavras que formam o verbo: werden ou würde e o infinitivo do fim; ou, no Konjunktiv II próprio, a palavra só. Depois confira.</p>` : fb(res, `<span lang="de">${esc(f.p.map((p) => p.t).join(" … "))}</span> · ${Z.fkTipoNome(f.tipo)}`) + `<p style="text-align:center;margin:4px 0">${esc(Z.fkPorque(f))}.</p>` + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      const P = Z.placarFkFim(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes. Nas ${P.n} com werden ou würde + infinitivo, o infinitivo é a última palavra em ${P.fim} e a forma de werden é a segunda palavra em ${P.seg} (nas outras, a frase começa por um trecho mais longo). Um infinitivo que acompanhe um modal (bezahlen, tun) não conta.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFkFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "Präteritum, Konjunktiv II ou as duas coisas?" · matéria: Alemão · tema: DG12 */
  SIM.deFkQue = (el, F) => { const OPS = [["pret", "só Präteritum"], ["k2", "só Konjunktiv II"], ["dois", "pode ser os dois"]]; let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), simples = () => Z.fvTodos().filter((w) => !Z.fv(w).sep);
    const sorteia = () => { const alvo = pick(r, ["pret", "k2", "dois"]), L = simples(); for (let t = 0; t < 400; t++) { const w = pick(r, alvo === "dois" ? L.filter(Z.k2IgualPret) : L.filter((x) => !Z.k2IgualPret(x))), i = Math.floor(r() * 6), V = Z.fv(w), forma = alvo === "k2" ? V.sub2[i][0] : V.pret[i][0]; if (Z.fkOnde(w, i, forma) === alvo && !(it && it.w === w)) return { w, i, forma }; } return { w: "gehen", i: 2, forma: "ginge" }; };
    const prox = () => { it = sorteia(); res = null; desenha(); };
    const certa = () => Z.fkOnde(it.w, it.i, it.forma);
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === certa()) certos++; desenha(); };
    const desenha = () => { const V = Z.fv(it.w), c = certa();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(Z.PRONV[it.i])} ${esc(it.forma)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(V.pt)})</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Solta, sem frase em volta, esta forma é o quê?</p>` : fb(res === c, OPS.find((x) => x[0] === c)[1]) + `<p style="text-align:center;margin:4px 0">Na tabela do verbete, ${esc(Z.PRONV[it.i])}: Präteritum <b lang="de">${esc(V.pret[it.i].join(" ou "))}</b>; Konjunktiv II <b lang="de">${esc(V.sub2[it.i].join(" ou "))}</b>.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = OPS.map((x) => `<button class="bt" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === c ? "border-color:var(--ok)" : ""}">${x[1]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const G = Z.placarK2Igual(), tot = G.reduce((s, x) => s + x.iguais.length, 0); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Em ${tot} dos ${Z.fvTodos().length} verbos do banco o Konjunktiv II é igual ao Präteritum em todas as casas (${G.filter((x) => x.iguais.length).map((x) => x.nome + ": " + x.iguais.length).join("; ")}). Nos fortes, wir e sie só se distinguem quando há trema (gingen serve aos dois; kämen não).`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFkQue._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (w, i, forma) => { it = { w, i, forma }; res = null; desenha(); }, responde, est: () => ({ ...it, certa: certa(), res, certos, feitos }) }; prox(); };

  /* nome: "Forma própria ou würde? A nota do dicionário" · matéria: Alemão · tema: DG12 */
  SIM.deFkNota = (el, F) => { let r = rng(1), w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outro</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { const P = Z.placarK2Nota(), g = pick(r, ["pref", "ambos", "raro"]); let x; do { x = pick(r, P.por[g]); } while (x === w); w = x; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === Z.k2Nota(w)) certos++; desenha(); };
    const desenha = () => { const V = Z.fv(w), c = Z.k2Nota(w), nt = Z.k2NotaTxt(c);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(V.pt)} · Konjunktiv II: <span lang="de">er ${esc(V.sub2[2].join(" ou "))}</span> · com würde: <span lang="de">er ${esc(Z.konditional(w, 2))}</span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">O que a tabela do dicionário anota sobre o Konjunktiv II próprio deste verbo?</p>` : fb(res === c, Z.k2NotaNome(c)) + `<p style="text-align:center;margin:4px 0">Nota do verbete: "${esc(nt.en)}" (${esc(nt.pt)}).</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.K2_NOTAS.map((x) => `<button class="bt" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === c ? "border-color:var(--ok)" : ""}">${x[1]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const P = Z.placarK2Nota(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. No banco (${P.n} verbos): preferida ${P.por.pref.length}; as duas ${P.por.ambos.length}; rara ${P.por.raro.length}. O sorteio puxa um terço de cada nota, e não a proporção do banco. A resposta é a nota escrita na tabela do verbete.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFkNota._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (x) => { w = x; res = null; desenha(); }, responde, est: () => ({ w, nota: Z.k2Nota(w), res, certos, feitos }) }; prox(); };

  /* nome: "Escreva: Futur I, würde e Konjunktiv II" · matéria: Alemão · tema: DG12 */
  SIM.deFkEscreve = (el, F) => { const MS = [["fut", "Futur I"], ["wurde", "würde + infinitivo"], ["k2", "Konjunktiv II próprio"]]; let modo = "fut", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;width:300px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const pool = () => (modo === "k2" ? Z.fvTodos().filter((w) => Z.k2Nota(w) !== "raro" && !Z.fv(w).sep) : Z.fvTodos());
    const certa = () => { const V = Z.fv(it.w), W = Z.fv("werden"); return modo === "k2" ? V.sub2[it.i] : W[modo === "fut" ? "pres" : "sub2"][it.i].map((a) => a + " " + it.w); };
    const pede = () => (modo === "k2" ? `${Z.PRONV[it.i]} ____ (Konjunktiv II)` : `${Z.PRONV[it.i]} ____ … ____ (${modo === "fut" ? "Futur I" : "würde + infinitivo"})`);
    const prox = () => { it = { w: pick(r, pool()), i: Math.floor(r() * 6) }; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().replace(/\s+/g, " ").normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const V = Z.fv(it.w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(pede())}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(V.pt)})${modo === "k2" ? ` · Präteritum: <span lang="de">${esc(Z.PRONV[it.i])} ${esc(V.pret[it.i][0])}</span>` : ""}</p>${res === null ? "" : fb(res, `<span lang="de">${esc(certa().join(" ou "))}</span>`) + (res ? "" : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">Você escreveu: <span lang="de">${esc(inp.value)}</span></p>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${modo === "k2" ? `Uma palavra só. Entram aqui só os ${pool().length} verbos em que o dicionário anota a forma própria como preferida ou como uma das duas encontradas (sem os separáveis).` : "Duas palavras, com um espaço: a forma de werden e o infinitivo (o que ficaria no meio da frase não se escreve)."} A resposta de werden e a do Konjunktiv II são as casas da tabela do dicionário.`; };
    liga(el, "m", (m) => { modo = m; prox(); });
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deFkEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); prox(); }, poe: (w, i) => { it = { w, i: i || 0 }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, modo, certa: certa(), res, certos, feitos, pool: pool() }) }; prox(); };
})();
