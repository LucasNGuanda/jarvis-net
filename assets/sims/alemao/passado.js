/* Alemão · passado: Perfekt e Präteritum (núcleo em SIM.de e os laboratórios do DG11).
   Dados (GERADOS): SIM.DE.VERB, VERB2 e VERB3 (a tabela "Conjugation of …" de cada verbete do Wiktionary em inglês: pretérito, particípio II,
   auxiliar e a classe que o dicionário escreve); SIM.DE.PASS: as tabelas e listas da Wikipedia em inglês ("German verbs", "German conjugation")
   e as frases das fontes com o auxiliar, o particípio ou o pretérito marcados (cada marca conferida pelo gerador contra as tabelas).
   O que se MEDE aqui, na hora, contra as tabelas do dicionário:
     · pretérito dos fracos = radical + (e) + te + terminação, com o -e- nos radicais da lista da fonte (SIM.de.pretRegra, placarPret);
     · particípio dos fracos = ge- + 3ª do singular do presente (frase da fonte), com o ge- no meio nos separáveis e sem ge- nos de prefixo
       fixo e nos em -ieren (SIM.de.partRegra, placarPartFraco);
     · no pretérito, ich e er têm a mesma forma (placarIchEr);
     · particípio em -t ou em -en, e pretérito em -te ou não, por classe do dicionário (placarFins);
     · pretérito dos fortes a partir da forma de ich: +st, +en, +t, +en, com o -e- depois de t, d e de s, ß, z (ajuste do site; placarForteV);
     · as vogais dos fortes: infinitivo, pretérito, particípio (paVogais, placarVogais);
     · o auxiliar que o dicionário dá a cada verbo (placarAux) e, nas frases, o particípio como última palavra (placarPartFim).
   O grupo de cada verbo (fraco, forte, misto, modal, irregular, duas formas) é só um agrupamento, feito pelo site, do rótulo do dicionário.
   As fontes NÃO dão lista de quais verbos são fortes nem regra para a vogal: isso vem do dicionário, verbo a verbo. */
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

  /* ---------- núcleo ---------- */
  Z.pv = (w) => DE().VERB[w] || DE().VERB2[w] || DE().VERB3[w];
  Z.pvTodos = () => Object.keys(DE().VERB).concat(Object.keys(DE().VERB2), Object.keys(DE().VERB3));
  Z.pvPt = (w) => Z.pv(w).pt.split(/[,;(]/)[0].trim();
  Z.PA_GRUPOS = [["fraco", "fraco"], ["forte", "forte"], ["misto", "misto"], ["modal", "modal e wissen"], ["irregular", "irregular"], ["duplo", "duas formas"]];
  /* agrupamento, feito pelo site, do rótulo que o dicionário escreve em cada verbete */
  Z.paGrupo = (w) => { const c = Z.pv(w).classe; return c === "weak" ? "fraco" : c === "irregular weak" ? "misto" : c === "preterite-present" ? "modal" : c === "irregular" ? "irregular" : /^weak or /.test(c) ? "duplo" : /strong/.test(c) ? "forte" : "outro"; };
  Z.paDoGrupo = (g) => Z.pvTodos().filter((w) => Z.paGrupo(w) === g);
  Z.paGrupoNome = (g) => (Z.PA_GRUPOS.find((x) => x[0] === g) || [g, g])[1];
  Z.paELista = () => DE().PASS.eLista;
  Z.paPedeE = (st) => Z.paELista().some((x) => st.endsWith(x));
  Z.PA_FINS = ["", "st", "", "n", "t", "n"];
  /* prefixo fixo (dos sete da fonte, pelo corte da etimologia do verbete, ou listado pela fonte) */
  Z.paIns = (w) => { const V = Z.pv(w); return !V.sep && ((!!V.pre && DE().SEPS.insPref.includes(V.pre)) || DE().SEPS.insPares.some((x) => x.v === w)); };
  /* pretérito dos fracos: radical + (e) + te + terminação; nos separáveis, o da base e a partícula no fim. comE = false desliga a lista do -e- */
  Z.pretRegra = (w, comE) => { const V = Z.pv(w), inf = V.sep ? V.base : w, st = Z.vRadical(inf).st, e = comE !== false && Z.paPedeE(st) ? "e" : ""; return Z.PA_FINS.map((f) => st + e + "te" + f + (V.sep ? " " + V.pre : "")); };
  Z.pretPassos = (w) => { const V = Z.pv(w), inf = V.sep ? V.base : w, st = Z.vRadical(inf).st, fim = Z.paELista().find((x) => st.endsWith(x)); return { inf, st, e: !!fim, fim: fim || null, sep: !!V.sep, pre: V.sep ? V.pre : null }; };
  Z.pretConfere = (w, comE) => { const V = Z.pv(w), r = Z.pretRegra(w, comE), ok = r.map((f, i) => V.pret[i].includes(f)); return { r, ok, n: ok.filter(Boolean).length }; };
  Z.placarPret = (comE, lista) => { const L = lista || Z.paDoGrupo("fraco"), por = L.map((w) => ({ w, ...Z.pretConfere(w, comE) }));
    return { verbos: L.length, n: L.length * 6, ok: por.reduce((s, p) => s + p.n, 0), erram: por.filter((p) => p.n < 6).map((p) => p.w), comE: L.filter((w) => Z.pretPassos(w).e) }; };
  /* particípio dos fracos. modo "fonte": ge- + 3ª do singular, sempre; modo "tudo" (padrão): ge- no meio nos separáveis, sem ge- nos de prefixo fixo e em -ieren */
  Z.partTipo = (w) => { const V = Z.pv(w); return V.sep ? "sep" : Z.paIns(w) ? "ins" : /ieren$/.test(w) ? "ieren" : "ge"; };
  Z.partRegra = (w, modo) => { const V = Z.pv(w), t = Z.partTipo(w);
    if (modo === "fonte") return V.sep ? null : "ge" + V.pres[2][0];
    if (t === "sep") { const B = Z.pv(V.base); return B ? V.pre + "ge" + B.pres[2][0] : null; }
    return t === "ge" ? "ge" + V.pres[2][0] : V.pres[2][0]; };
  Z.placarPartFraco = (modo, lista) => { const L = lista || Z.paDoGrupo("fraco"), certos = L.filter((w) => { const p = Z.partRegra(w, modo); return p && Z.pv(w).part2.includes(p); });
    return { n: L.length, ok: certos.length, erram: L.filter((w) => !certos.includes(w)), tipos: ["ge", "sep", "ins", "ieren"].map((t) => [t, L.filter((w) => Z.partTipo(w) === t).length]) }; };
  Z.placarIchEr = () => { const L = Z.pvTodos(), ig = (w, t) => Z.pv(w)[t][0].join() === Z.pv(w)[t][2].join(); return { n: L.length, pret: L.filter((w) => ig(w, "pret")).length, pres: L.filter((w) => ig(w, "pres")) }; };
  /* fim do particípio e do pretérito, por grupo */
  Z.partFim = (w) => { const p = Z.pv(w).part2[0]; return /en$/.test(p) ? "en" : /t$/.test(p) ? "t" : p.slice(-1); };
  Z.pretTe = (w) => /te$/.test(Z.pv(w).pret[0][0].split(" ")[0]);
  Z.placarFins = () => Z.PA_GRUPOS.map(([g, nome]) => { const L = Z.paDoGrupo(g); return { g, nome, n: L.length, t: L.filter((w) => Z.partFim(w) === "t"), en: L.filter((w) => Z.partFim(w) === "en"), outro: L.filter((w) => !["t", "en"].includes(Z.partFim(w))), te: L.filter(Z.pretTe), semTe: L.filter((w) => !Z.pretTe(w)) }; });
  /* fortes: as seis casas a partir da forma de ich. ajuste (do site): -e- antes de -st e de -t depois de t, d; antes de -st depois de s, ß, z */
  Z.forteRegra = (w, ajuste) => { const V = Z.pv(w), a = V.pret[0][0].split(" "), x = a[0], d = ajuste !== false && /[td]$/.test(x), s = ajuste !== false && /(s|ß|z)$/.test(x);
    return [x, x + (d || s ? "est" : "st"), x, x + "en", x + (d ? "et" : "t"), x + "en"].map((f) => f + (a[1] ? " " + a[1] : "")); };
  Z.placarForteV = (ajuste, lista) => { const L = lista || Z.paDoGrupo("forte"); let ok = 0; const erram = [];
    L.forEach((w) => { const r = Z.forteRegra(w, ajuste), c = r.filter((f, i) => Z.pv(w).pret[i].includes(f)).length; ok += c; if (c < 6) erram.push(w); }); return { verbos: L.length, n: L.length * 6, ok, erram }; };
  /* vogais dos fortes sem prefixo: infinitivo – pretérito – particípio (o primeiro grupo de vogal de cada forma, sem o ge-) */
  const vog = (s) => (s.match(/[aeiouäöü]+/g) || [])[0];
  Z.paVogais = (w) => { const V = Z.pv(w); return [vog(Z.vRadical(w).st), vog(V.pret[0][0]), vog(V.part2[0].replace(/^ge/, ""))]; };
  Z.placarVogais = () => { const L = Z.paDoGrupo("forte").filter((w) => !Z.pv(w).pre && !Z.pv(w).sep), por = {}; L.forEach((w) => { const k = Z.paVogais(w).join(" – "); (por[k] = por[k] || []).push(w); });
    const pads = Object.keys(por).map((k) => ({ k, vs: por[k] })).sort((a, b) => b.vs.length - a.vs.length || a.k.localeCompare(b.k));
    return { n: L.length, pads, sos: pads.filter((p) => p.vs.length === 1).length, partIgualInf: L.filter((w) => Z.paVogais(w)[0] === Z.paVogais(w)[2]), tresDif: L.filter((w) => new Set(Z.paVogais(w)).size === 3) }; };
  /* auxiliar: o que a tabela do dicionário escreve */
  Z.paAux = (w) => { const a = Z.pv(w).aux; return a.length > 1 ? "os dois" : a[0]; };
  Z.placarAux = () => { const L = Z.pvTodos(); return { n: L.length, haben: L.filter((w) => Z.paAux(w) === "haben"), sein: L.filter((w) => Z.paAux(w) === "sein"), dois: L.filter((w) => Z.paAux(w) === "os dois") }; };
  Z.perfekt = (w, i, aux) => { const V = Z.pv(w), a = aux || V.aux[0]; return Z.pv(a).pres[i][0] + " " + V.part2[0]; };
  Z.plusquam = (w, i, aux) => { const V = Z.pv(w), a = aux || V.aux[0]; return Z.pv(a).pret[i][0] + " " + V.part2[0]; };
  /* frases das fontes */
  Z.paFrases = (tipos) => DE().PASS.frases.filter((f) => !tipos || tipos.includes(f.tipo));
  Z.PA_TEMPOS = [["perf", "Perfekt"], ["pret", "Präteritum"], ["plus", "Plusquamperfekt"]];
  Z.paTempoNome = (t) => Z.PA_TEMPOS.find((x) => x[0] === t)[1];
  Z.placarPartFim = () => { const L = Z.paFrases(["perf", "plus"]), pos = (f) => Z.sepAlvo(f)[0]; return { n: L.length, fim: L.filter((f) => f.fim).length, seg: L.filter((f) => pos(f) === 1).length, prim: L.filter((f) => pos(f) === 0).map((f) => f.f), outro: L.filter((f) => pos(f) > 1).map((f) => f.f),
    haben: L.filter((f) => f.aux === "haben").length, sein: L.filter((f) => f.aux === "sein").length }; };
  Z.paFraseHtml = (f, tam, lacuna) => Z.sepFraseHtml(f, tam, lacuna);
  /* do Präteritum ao Perfekt na mesma frase: o auxiliar entra no lugar do verbo e o particípio vai para o fim (frase MONTADA pelo site).
     Só frases de um verbo só, que não seja modal, sem outro infinitivo do banco, e com um auxiliar só no dicionário */
  Z.paConversiveis = () => Z.paFrases(["pret"]).filter((f) => f.p.length === 1 && Z.pv(f.v).aux.length === 1 && Z.paGrupo(f.v) !== "modal" && !Z.sepTokens(f).some((t) => t.limpo !== f.p[0].t && Z.pv(t.limpo)));
  Z.paParaPerf = (f) => { const X = Z.pv(f.v), aux = Z.pv(X.aux[0]).pres[f.pes][0], p = f.p[0], corpo = f.f.replace(/[.!?]$/, ""), fim = /[.!?]$/.test(f.f) ? f.f.slice(-1) : ".";
    return corpo.slice(0, p.i) + (p.i === 0 ? aux[0].toUpperCase() + aux.slice(1) : aux) + corpo.slice(p.i + p.t.length) + " " + X.part2[0] + fim; };
  Z.paPorque = (f) => { const V = Z.pv(f.v), g = Z.paGrupoNome(Z.paGrupo(f.v));
    if (f.tipo === "pret") return `${f.p.map((p) => p.t).join(" … ")}: pretérito de ${f.v} (${Z.pvPt(f.v)}), verbo ${g}; uma palavra só, sem auxiliar`;
    return `${f.p[0].t} … ${f.p[1].t}: ${f.tipo === "perf" ? "presente" : "pretérito"} de ${f.aux} + particípio de ${f.v} (${Z.pvPt(f.v)}), verbo ${g}; o particípio fecha a frase`; };

  /* ---------- laboratórios ---------- */
  const BT = { fraco: ["machen", "kaufen", "arbeiten", "öffnen", "studieren", "besuchen", "einkaufen", "reisen"], forte: ["gehen", "kommen", "sehen", "finden", "schreiben", "fahren", "nehmen", "anfangen"], misto: ["denken", "bringen", "kennen", "wissen", "können", "sein", "haben", "werden"] };
  const tb6 = (fs) => `<table class="tb" style="margin:6px auto"><tbody>${[0, 1, 2].map((i) => `<tr>${[i, i + 3].map((j) => `<td style="text-align:right;color:var(--ink2);padding-right:6px;white-space:nowrap" lang="de">${Z.PESV[j][0].split(",")[0]}</td><td lang="de" style="text-align:left;font-size:18px;font-weight:700;white-space:nowrap" data-c="${j}">${fs[j]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const bloco = (tit, corpo, sub) => `<div style="flex:1 1 auto;min-width:230px;border:1px solid var(--line);border-radius:10px;padding:6px 8px"><p style="margin:2px 0;text-align:center;font-weight:700">${tit}</p>${corpo}${sub ? `<p style="margin:2px 0;text-align:center;font-size:13px;color:var(--ink2)">${sub}</p>` : ""}</div>`;
  const um = (f) => `<p style="text-align:center;margin:10px 0;font-size:20px;font-weight:700;white-space:nowrap" lang="de">${f}</p>`;
  const linhaBt = (rot, lista, w) => `<span style="align-self:center;color:var(--ink2)">${rot}</span>` + lista.filter(Z.pv).map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");

  /* nome: "As três formas do verbo: infinitivo, pretérito e particípio" · matéria: Alemão · tema: DG11 */
  SIM.dePaTabela = (el, F) => { let w = "machen";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="a"></div></div><div class="ctrls"><div class="bts" data-v="b"></div></div><div class="ctrls"><div class="bts" data-v="c"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.pv(w), g = Z.paGrupo(w);
      q("[data-v=a]").innerHTML = linhaBt("fracos:", BT.fraco, w); q("[data-v=b]").innerHTML = linhaBt("fortes:", BT.forte, w); q("[data-v=c]").innerHTML = linhaBt("outros:", BT.misto, w);
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)} · ${cor(V.pret[2][0])} · ${cor(V.part2[0])}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(V.pt)} · infinitivo, pretérito (er) e particípio</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        ${bloco("Präteritum", tb6(V.pret.map((x) => esc(x.join(" ou ")))), "uma palavra só" + (V.sep ? " (e a partícula no fim)" : ""))}
        ${bloco("particípio II", um(V.part2.map(esc).join(" ou ")), `termina em -${Z.partFim(w)}`)}
        ${bloco("Perfekt", tb6(V.pres.map((x, i) => V.aux.map((a) => esc(Z.pv(a).pres[i][0]) + " … " + cor(V.part2[0])).join("<br>"))), `auxiliar no dicionário: ${V.aux.join(" ou ")}`)}</div></div>`;
      q("[data-v=st]").textContent = `${w}: no dicionário, "${V.classe}" (grupo do site: ${Z.paGrupoNome(g)}). Pretérito de ich e de er: ${V.pret[0][0]} e ${V.pret[2][0]}. O Perfekt é montado pelo site com o presente do auxiliar que o dicionário dá e o particípio; as outras casas são as da tabela do verbete.`; };
    SIM.dePaTabela._ult = { poe: (x) => { w = x; desenha(); }, est: () => { const V = Z.pv(w); return { w, grupo: Z.paGrupo(w), pret: V.pret.map((x) => x[0]), part2: V.part2, aux: V.aux, blocos: el.querySelectorAll("[data-v=lt] table").length, perf: Z.perfekt(w, 0) }; } }; desenha(); };

  /* nome: "Monte o passado do verbo fraco" · matéria: Alemão · tema: DG11 */
  SIM.dePaMonta = (el, F) => { let w = "machen", i = 2; const VS = ["machen", "kaufen", "arbeiten", "öffnen", "rechnen", "atmen", "warten", "reisen", "studieren", "besuchen", "einkaufen", "aufmachen", "sammeln"].filter((x) => Z.pv(x) && Z.paGrupo(x) === "fraco");
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="ctrls"><div class="bts" data-v="ps"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), ok = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "igual" : "diferente"}</td>`;
    const desenha = () => { const V = Z.pv(w), p = Z.pretPassos(w), r = Z.pretRegra(w), c = Z.pretConfere(w), t = Z.partTipo(w), pr = Z.partRegra(w), B = V.sep ? Z.pv(V.base) : V, p3 = B.pres[2][0];
      q("[data-v=vs]").innerHTML = VS.map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
      q("[data-v=ps]").innerHTML = Z.PRONV.map((x, k) => `<button class="bt peq" lang="de" data-p="${k}" aria-pressed="${k === i}">${x}</button>`).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); })); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { i = +b.dataset.p; desenha(); }));
      const pecasPret = `${esc(p.st)}${p.e ? " + " + cor("e") : ""} + ${cor("te")}${Z.PA_FINS[i] ? " + " + esc(Z.PA_FINS[i]) : ""}${p.sep ? " … " + esc(p.pre) : ""}`;
      const pecasPart = t === "sep" ? `${esc(V.pre)} + ${cor("ge")} + ${esc(p3)}` : t === "ge" ? `${cor("ge")} + ${esc(p3)}` : `${esc(p3)} (sem ge-)`;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span> <span style="color:var(--ink2)">${esc(V.pt)} · radical ${esc(p.st)}-${p.sep ? ` (do verbo-base ${esc(p.inf)})` : ""} · 3ª do singular do presente: ${esc(p3)}</span></p>
        <table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th>forma</th><th>peças</th><th>montado</th><th>dicionário</th><th></th></tr></thead><tbody>
        <tr data-l="pret"><th style="text-align:left">Präteritum, ${Z.PRONV[i]}</th><td lang="de">${pecasPret}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(r[i])}</td><td lang="de" style="font-size:17px">${esc(V.pret[i].join(" ou "))}</td>${ok(c.ok[i])}</tr>
        <tr data-l="part"><th style="text-align:left">particípio II</th><td lang="de">${pecasPart}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(pr)}</td><td lang="de" style="font-size:17px">${esc(V.part2.join(" ou "))}</td>${ok(V.part2.includes(pr))}</tr>
        <tr data-l="perf"><th style="text-align:left">Perfekt, ${Z.PRONV[i]}</th><td lang="de">${esc(V.aux[0])} + particípio</td><td lang="de" style="font-size:17px;font-weight:700" colspan="2">${esc(Z.PRONV[i])} ${esc(Z.pv(V.aux[0]).pres[i][0])} … ${esc(V.part2[0])}</td><td></td></tr></tbody></table></div>`;
      q("[data-v=st]").textContent = `${p.e ? `O radical termina em -${p.fim}, que está na lista da fonte: entra um -e- antes do -te. ` : "O radical não termina em nenhum dos grupos da lista da fonte: o -te entra direto. "}${t === "sep" ? "Separável: o ge- fica entre a partícula e o verbo, e no Präteritum a partícula vai para o fim." : t === "ins" ? "Prefixo fixo: o particípio não leva ge-." : t === "ieren" ? "Verbo em -ieren: o particípio não leva ge-." : "Particípio: ge- + a 3ª do singular do presente."} Tudo comparado com a tabela do verbete.`; };
    SIM.dePaMonta._ult = { poe: (x, k) => { w = x; if (k !== undefined) i = k; desenha(); }, lista: () => VS, est: () => ({ w, i, passos: Z.pretPassos(w), r: Z.pretRegra(w), c: Z.pretConfere(w), part: Z.partRegra(w), tipo: Z.partTipo(w), linhas: el.querySelectorAll("[data-l]").length, iguais: [...el.querySelectorAll("[data-l] td:last-child")].filter((x) => x.textContent === "igual").length }) }; desenha(); };

  /* nome: "As regras do passado contra o dicionário" · matéria: Alemão · tema: DG11 */
  SIM.dePaRegra = (el, F) => { let modo = "pret"; const MS = [["pret", "pretérito dos fracos"], ["part", "particípio dos fracos"], ["forte", "terminações dos fortes"], ["fins", "-t ou -en, por grupo"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), tab = (cab, linhas) => `<div style="width:100%;max-height:420px;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
    const desenha = () => {
      if (modo === "pret") { const p = Z.placarPret(), s = Z.placarPret(false);
        q("[data-v=lt]").innerHTML = tab(["verbo", "radical", "-e-?", "regra (er)", "dicionário (er)", "seis casas iguais?"], Z.paDoGrupo("fraco").map((w) => { const a = Z.pretPassos(w), c = Z.pretConfere(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${esc(a.st)}-</td><td>${a.e ? "sim (-" + a.fim + ")" : "não"}</td><td lang="de">${esc(c.r[2])}</td><td lang="de">${esc(Z.pv(w).pret[2].join(" ou "))}</td>${sn(c.n === 6)}</tr>`; }).join(""));
        q("[data-v=st]").textContent = `Radical + (e) + te + terminação, nos ${p.verbos} verbos que o dicionário chama de "weak": ${p.ok} de ${p.n} casas. Sem a lista do -e- da fonte: ${s.ok} de ${s.n} (erram ${s.erram.length} verbos: ${s.erram.join(", ")}). Medido agora.`; }
      else if (modo === "part") { const p = Z.placarPartFraco(), f = Z.placarPartFraco("fonte"), NT = { ge: "ge- + 3ª pessoa", sep: "partícula + ge- + 3ª pessoa", ins: "prefixo fixo: sem ge-", ieren: "-ieren: sem ge-" };
        q("[data-v=lt]").innerHTML = tab(["verbo", "er … (presente)", "caso", "regra", "dicionário", "igual?"], Z.paDoGrupo("fraco").map((w) => { const V = Z.pv(w), r = Z.partRegra(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${esc(V.pres[2][0])}</td><td>${NT[Z.partTipo(w)]}</td><td lang="de">${esc(r || "?")}</td><td lang="de">${esc(V.part2.join(" ou "))}</td>${sn(V.part2.includes(r))}</tr>`; }).join(""));
        q("[data-v=st]").textContent = `Particípio dos fracos: ${p.ok} de ${p.n} com os quatro casos (${p.tipos.map((t) => NT[t[0]] + ": " + t[1]).join("; ")}). Só com "ge- + 3ª pessoa", sem olhar o prefixo: ${f.ok} de ${f.n}. Medido agora.`; }
      else if (modo === "forte") { const p = Z.placarForteV(), s = Z.placarForteV(false);
        q("[data-v=lt]").innerHTML = tab(["verbo", "ich", "du (regra)", "du (dicionário)", "ihr (regra)", "ihr (dicionário)", "seis casas iguais?"], Z.paDoGrupo("forte").map((w) => { const V = Z.pv(w), r = Z.forteRegra(w), c = r.every((f, i) => V.pret[i].includes(f)); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de" style="font-weight:700">${esc(V.pret[0][0])}</td><td lang="de">${esc(r[1])}</td><td lang="de">${esc(V.pret[1].join(" ou "))}</td><td lang="de">${esc(r[4])}</td><td lang="de">${esc(V.pret[4].join(" ou "))}</td>${sn(c)}</tr>`; }).join(""));
        q("[data-v=st]").textContent = `Fortes: a forma de ich não leva terminação e vem do dicionário; as outras cinco saem dela (+st, igual, +en, +t, +en). Com o -e- depois de t, d, s, ß, z (ajuste do site): ${p.ok} de ${p.n} casas. Sem o ajuste: ${s.ok} de ${s.n}. "Igual" quer dizer: é uma das formas que o dicionário dá na casa.`; }
      else { const L = Z.placarFins();
        q("[data-v=lt]").innerHTML = tab(["grupo (do site)", "verbos", "particípio em -t", "particípio em -en", "outro fim", "pretérito em -te", "pretérito sem -te"], L.filter((x) => x.n).map((x) => `<tr data-w="${x.g}"><th style="text-align:left">${x.nome}</th><td>${x.n}</td><td>${x.t.length}</td><td>${x.en.length}</td><td lang="de">${x.outro.map((w) => Z.pv(w).part2[0]).join(", ") || "0"}</td><td>${x.te.length}</td><td>${x.semTe.length}</td></tr>`).join(""));
        const ie = Z.placarIchEr(); q("[data-v=st]").textContent = `Contado agora nos ${ie.n} verbos do banco. No pretérito, ich e er têm a mesma forma em ${ie.pret} de ${ie.n}; no presente, isso só acontece em ${ie.pres.length} (${ie.pres.join(", ")}). Os grupos são agrupamento do site sobre o rótulo do dicionário.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.dePaRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, naos: [...el.querySelectorAll("[data-v=lt] td")].filter((x) => x.textContent === "não" && x.style.fontWeight === "700").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "A vogal dos fortes: infinitivo, pretérito, particípio" · matéria: Alemão · tema: DG11 */
  SIM.dePaVogal = (el, F) => { let k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ps" style="justify-content:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const P = Z.placarVogais(), x = P.pads[k];
      q("[data-v=ps]").innerHTML = P.pads.map((p, j) => `<button class="bt peq" lang="de" data-k="${j}" aria-pressed="${j === k}">${esc(p.k)} <span style="color:var(--ink2)">(${p.vs.length})</span></button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.k; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(x.k)}</span></p>
        <table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th>infinitivo</th><th>pretérito (ich, er)</th><th>particípio</th><th>tradução</th></tr></thead><tbody>${x.vs.map((w) => { const V = Z.pv(w); return `<tr data-w="${w}"><td lang="de" style="font-size:17px">${esc(w)}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(V.pret[0][0])}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(V.part2[0])}</td><td style="color:var(--ink2)">${esc(Z.pvPt(w))}</td></tr>`; }).join("")}</tbody></table></div>`;
      q("[data-v=st]").textContent = `Nos ${P.n} verbos fortes sem prefixo do banco aparecem ${P.pads.length} sequências de vogal; ${P.sos} delas têm um verbo só. Em ${P.partIgualInf.length} verbos o particípio volta à vogal do infinitivo; em ${P.tresDif.length} as três vogais são diferentes. A sequência é lida pelo site nas letras (o primeiro grupo de vogal de cada forma); as formas são as do dicionário.`; };
    SIM.dePaVogal._ult = { poe: (j) => { k = j; desenha(); }, est: () => { const P = Z.placarVogais(); return { k, pad: P.pads[k].k, vs: P.pads[k].vs, n: P.n, pads: P.pads.length, linhas: el.querySelectorAll("[data-w]").length, botoes: el.querySelectorAll("[data-k]").length }; } }; desenha(); };

  /* nome: "haben ou sein? O auxiliar que o dicionário dá" · matéria: Alemão · tema: DG11 */
  SIM.dePaAux = (el, F) => { let r = rng(1), w = null, res = null, certos = 0, feitos = 0; const OPS = ["haben", "sein", "os dois"];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outro</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const pool = () => { const P = Z.placarAux(), g = pick(r, ["haben", "sein", "sein", "dois"]); return P[g]; };
    const prox = () => { let x; do { x = pick(r, pool()); } while (x === w); w = x; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === Z.paAux(w)) certos++; desenha(); };
    const porque = () => { const V = Z.pv(w); return `No dicionário, o auxiliar de ${w} é ${V.aux.join(" ou ")}: ${V.aux.map((a) => "er " + Z.pv(a).pres[2][0] + " … " + V.part2[0]).join(" / ")}.`; };
    const desenha = () => { const V = Z.pv(w), t = Z.paAux(w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(V.pt)} · particípio: <span lang="de">${esc(V.part2[0])}</span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">No Perfekt, este verbo vai com haben, com sein, ou o dicionário dá os dois?</p>` : fb(res === t, esc(t)) + `<p style="text-align:center;margin:4px 0" lang="de">${esc(porque())}</p>`}</div>`;
      q("[data-v=ops]").innerHTML = OPS.map((x) => `<button class="bt" data-o="${x}" ${res !== null ? "disabled" : ""} style="${res !== null && x === t ? "border-color:var(--ok)" : ""}">${x}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const P = Z.placarAux(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. No banco (${P.n} verbos): só haben ${P.haben.length}; só sein ${P.sein.length}; os dois ${P.dois.length}. O sorteio puxa de propósito mais verbos de sein do que a proporção do banco. A resposta é a linha "auxiliary" da tabela do verbete.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePaAux._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (x) => { w = x; res = null; desenha(); }, responde, est: () => ({ w, aux: Z.paAux(w), res, certos, feitos, porque: porque() }) }; prox(); };

  /* nome: "Nas frases da fonte: clique no verbo inteiro do passado" · matéria: Alemão · tema: DG11 */
  SIM.dePaFrase = (el, F) => { const FS = Z.paFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.sepAlvo(FS[k]);
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique em todas as palavras que formam o verbo no passado (uma, no Präteritum; auxiliar e particípio, no Perfekt) e confira.</p>` : fb(res, `<span lang="de">${esc(f.p.map((p) => p.t).join(" … "))}</span> · ${Z.paTempoNome(f.tipo)}`) + `<p style="text-align:center;margin:4px 0">${esc(Z.paPorque(f))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes; o gerador conferiu cada auxiliar, cada particípio e cada pretérito contra a tabela do dicionário. Um infinitivo que acompanhe um modal (machen, erschrecken) não conta.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePaFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "Perfekt, Präteritum ou Plusquamperfekt?" · matéria: Alemão · tema: DG11 */
  SIM.dePaTempo = (el, F) => { const FS = Z.paFrases(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { const t = pick(r, ["perf", "pret", "pret", "plus"]), L = FS.map((f, i) => i).filter((i) => FS[i].tipo === t && i !== k); k = pick(r, L); res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === FS[k].tipo) certos++; desenha(); };
    const desenha = () => { const f = FS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0">${res === null ? `<span lang="de" style="font-size:22px;font-weight:600">${esc(f.f)}</span>` : Z.paFraseHtml(f, 22)}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Em que tempo está o verbo desta frase?</p>` : fb(res === f.tipo, Z.paTempoNome(f.tipo)) + `<p style="text-align:center;margin:4px 0">${esc(Z.paPorque(f))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.PA_TEMPOS.map((x) => `<button class="bt" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === f.tipo ? "border-color:var(--ok)" : ""}">${x[1]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. No banco: ${Z.paFrases(["perf"]).length} frases no Perfekt, ${Z.paFrases(["pret"]).length} no Präteritum e ${Z.paFrases(["plus"]).length} no Plusquamperfekt. Atenção: war e hatte sozinhos são Präteritum; com um particípio no fim, são o auxiliar do Plusquamperfekt.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePaTempo._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => FS.length, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, res, certos, feitos }) }; prox(); };

  /* nome: "Escreva: pretérito, particípio e Perfekt" · matéria: Alemão · tema: DG11 */
  SIM.dePaEscreve = (el, F) => { const MS = [["pret", "Präteritum"], ["part", "particípio"], ["perf", "Perfekt"]], GS = [["fraco", "fracos"], ["forte", "fortes"], ["todos", "todos"]]; let modo = "pret", grupo = "fraco", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div><div class="bts">${GS.map((x) => `<button class="bt peq" data-g="${x[0]}" aria-pressed="${x[0] === grupo}">${x[1]}</button>`).join("")}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const pool = () => (grupo === "todos" ? Z.pvTodos() : Z.paDoGrupo(grupo)).filter((w) => modo !== "pret" || !Z.pv(w).sep);
    const certa = () => { const V = Z.pv(it.w); return modo === "pret" ? V.pret[it.i] : modo === "part" ? V.part2 : [].concat(...V.aux.map((a) => V.part2.map((p) => Z.pv(a).pres[it.i][0] + " " + p))); };
    const pede = () => (modo === "pret" ? `${Z.PRONV[it.i]} ____ (Präteritum)` : modo === "part" ? "____ (particípio II)" : `${Z.PRONV[it.i]} ____ … ____ (Perfekt)`);
    const prox = () => { it = { w: pick(r, pool()), i: Math.floor(r() * 6) }; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().replace(/\s+/g, " ").normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const V = Z.pv(it.w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(pede())}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(V.pt)}) · ${Z.paGrupoNome(Z.paGrupo(it.w))}${modo === "perf" ? "" : ` · presente: er ${esc(V.pres[2][0])}`}</p>${res === null ? "" : fb(res, `<span lang="de">${esc(certa().join(" ou "))}</span>`) + (res ? "" : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">Você escreveu: <span lang="de">${esc(inp.value)}</span></p>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${modo === "pret" ? "Uma palavra só (os separáveis ficam fora deste modo)." : modo === "part" ? "Uma palavra só: com ge-, com ge- no meio, ou sem ge-." : "Duas palavras, com um espaço: o auxiliar conjugado e o particípio (o que ficaria no meio da frase não se escreve)."} As respostas são as casas da tabela do dicionário.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => { grupo = b.dataset.g; el.querySelectorAll("[data-g]").forEach((c) => c.setAttribute("aria-pressed", c === b)); prox(); }));
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.dePaEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m, g) => { modo = m; if (g) grupo = g; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === grupo)); prox(); }, poe: (w, i) => { it = { w, i: i || 0 }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, modo, grupo, certa: certa(), res, certos, feitos, pool: pool() }) }; prox(); };
})();
