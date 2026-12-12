/* Alemão · verbos separáveis e inseparáveis (núcleo em SIM.de e os laboratórios do DG10).
   Dados (GERADOS): SIM.DE.VERB e SIM.DE.VERB2 (a tabela "Conjugation of …" de cada verbete do Wiktionary em inglês; nos separáveis, também a
   tabela "Subordinate-clause forms", em dep, e a casa do infinitivo com zu; pre e base = o corte que a ETIMOLOGIA do verbete dá, "an- + fangen");
   SIM.DE.SEPS: os sete prefixos fixos, os pares e as frases da Wikipedia em inglês ("German verbs" e "Separable verb"), a tabela de legen, as
   frases das fontes com o verbo marcado e os dois verbos que o dicionário traz em duas entradas (umfahren, übersetzen).
   O tipo de cada verbo vem do dicionário, nunca das letras: separável = o presente da tabela vem em duas palavras; prefixo fixo = a etimologia
   corta a palavra num dos sete prefixos da fonte (ou a fonte a lista: beginnen); "sem corte" = começa por um dos sete, tem a tônica fora do
   começo, mas o verbete não corta (vergessen): fica fora dos sorteios.
   O que se MEDE aqui, na hora, contra as tabelas do dicionário:
     · as quatro formas do separável montadas com as peças (SIM.de.sepRegra, SIM.de.placarSep): presente = presente da base + partícula;
       fim de oração = partícula + presente da base; com zu = partícula + zu + base; particípio = partícula + particípio da base;
     · o particípio do verbo de prefixo fixo = prefixo + particípio da base sem o ge- (SIM.de.placarInsPart);
     · "começa por um dos sete prefixos" como teste só de letras (SIM.de.placarLetras): quantos alarmes falsos;
     · a tônica da transcrição do dicionário: no começo nos separáveis, fora do começo nos de prefixo fixo (SIM.de.placarTonica);
     · nas frases das fontes, a partícula solta é a última palavra (SIM.de.placarFim).
   A fonte NÃO dá lista das partículas separáveis nem regra para o sentido: o site não inventa. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const cor = (s) => `<span style="color:var(--materia)">${esc(s)}</span>`;

  /* ---------- núcleo ---------- */
  Z.sv = (w) => DE().VERB[w] || DE().VERB2[w];
  Z.svTodos = () => Object.keys(DE().VERB).concat(Object.keys(DE().VERB2));
  Z.svPt = (w) => Z.sv(w).pt.split(/[,;(]/)[0].trim();
  Z.sepDuplo = (w, tipo) => (DE().SEPS.duplos[w] || {})[tipo];
  Z.sepDuplos = () => Object.keys(DE().SEPS.duplos);
  Z.insPref = () => DE().SEPS.insPref;
  /* teste só de letras: a palavra começa por um dos sete prefixos fixos da fonte? (o mais comprido primeiro: emp antes de er) */
  Z.sepLetras = (w) => Z.insPref().slice().sort((a, b) => b.length - a.length).find((p) => w.startsWith(p) && w.length > p.length + 2) || null;
  /* a transcrição começa pela marca da tônica? (null = a transcrição não marca a tônica) */
  Z.sepTonIni = (ipa) => (/ˈ/.test(ipa || "") ? /^[\[\/]ʔ?ˈ/.test(ipa) : null);
  Z.sepTipo = (w) => { const V = Z.sv(w); if (V.sep) return "sep"; if ((V.pre && Z.insPref().includes(V.pre)) || DE().SEPS.insPares.some((x) => x.v === w)) return "ins";
    return Z.sepLetras(w) && Z.sepTonIni(V.ipa) === false ? "indef" : "simples"; };
  Z.SEP_TIPOS = [["sep", "separável"], ["ins", "prefixo fixo"], ["simples", "sem prefixo"]];
  Z.seps = () => Z.svTodos().filter((w) => Z.sepTipo(w) === "sep");
  Z.inss = () => Z.svTodos().filter((w) => Z.sepTipo(w) === "ins");
  Z.simplesV = () => Z.svTodos().filter((w) => Z.sepTipo(w) === "simples");
  Z.sepBase = (w) => { const V = Z.sv(w); return V.base && Z.sv(V.base) ? Z.sv(V.base) : null; };
  const semGe = (p) => (p.startsWith("ge") ? p.slice(2) : p);
  /* as formas montadas só com as peças: partícula ou prefixo (pre) e as formas do verbo-base */
  Z.sepRegra = (w) => { const V = Z.sv(w), B = Z.sepBase(w); if (!B || !V.pre) return null; const pre = V.pre;
    if (V.sep) return { pres: B.pres.map((x) => x[0] + " " + pre), dep: B.pres.map((x) => pre + x[0]), zu: pre + "zu" + V.base, part: pre + B.part2[0] };
    return { pres: B.pres.map((x) => pre + x[0]), part: pre + semGe(B.part2[0]) }; };
  Z.sepConfere = (w) => { const V = Z.sv(w), r = Z.sepRegra(w); if (!r) return null; const pres = r.pres.map((f, i) => V.pres[i].includes(f)), o = { r, pres, part: V.part2.includes(r.part) };
    if (V.sep) { o.dep = r.dep.map((f, i) => V.dep[i].includes(f)); o.zu = V.zu.includes(r.zu); } return o; };
  Z.placarSep = (lista) => { const L = lista || Z.seps(), o = { verbos: L.length, pres: 0, dep: 0, casas: 0, zu: 0, part: 0, erram: [] };
    L.forEach((w) => { const c = Z.sepConfere(w); if (!c) { o.erram.push(w); return; } o.casas += 6; o.pres += c.pres.filter(Boolean).length; o.dep += c.dep.filter(Boolean).length; o.zu += c.zu ? 1 : 0; o.part += c.part ? 1 : 0;
      if (c.pres.concat(c.dep).some((x) => !x) || !c.zu || !c.part) o.erram.push(w); }); return o; };
  Z.placarInsPart = (lista) => { const L = lista || Z.inss(), com = L.filter((w) => Z.sepRegra(w)), certos = com.filter((w) => Z.sepConfere(w).part);
    return { n: com.length, ok: certos.length, erram: com.filter((w) => !certos.includes(w)), semBase: L.filter((w) => !com.includes(w)), pres: com.filter((w) => Z.sepConfere(w).pres.every(Boolean)).length }; };
  /* o ge- do particípio: no meio nos separáveis (partícula + ge…), ausente nos de prefixo fixo */
  Z.placarGe = () => { const S = Z.seps(), I = Z.inss(), geMeio = S.filter((w) => { const V = Z.sv(w); return V.part2.some((p) => p.startsWith(V.pre + "ge")); }),
      semGeI = I.filter((w) => { const V = Z.sv(w), pre = V.pre || Z.sepLetras(w); return V.part2.every((p) => p.startsWith(pre) && !p.startsWith("ge" + pre)); });
    return { sep: S.length, geMeio: geMeio.length, ins: I.length, semGe: semGeI.length, igualInf: I.filter((w) => Z.sv(w).part2.includes(w)) }; };
  Z.placarLetras = () => { const T = Z.svTodos().filter((w) => !Z.sv(w).sep), com = T.filter(Z.sepLetras), ins = com.filter((w) => Z.sepTipo(w) === "ins");
    return { n: T.length, com, ins, falsos: com.filter((w) => Z.sepTipo(w) === "simples"), indef: com.filter((w) => Z.sepTipo(w) === "indef"), fora: Z.inss().filter((w) => !com.includes(w)),
      etim: ins.filter((w) => Z.sv(w).pre), semEtim: ins.filter((w) => !Z.sv(w).pre) }; };
  Z.placarTonica = () => { const S = Z.seps(), I = Z.inss(), t = (w) => Z.sepTonIni(Z.sv(w).ipa);
    return { sep: S.length, sepIni: S.filter((w) => t(w) === true), sepFora: S.filter((w) => t(w) !== true), ins: I.length, insFora: I.filter((w) => t(w) === false), insIni: I.filter((w) => t(w) !== false) }; };
  /* frases das fontes */
  Z.sepFrases = () => DE().SEPS.frases;
  Z.sepTokens = (f) => { const l = []; let pos = 0; f.f.split(" ").forEach((t) => { l.push({ t, i: pos, limpo: t.replace(/[.,!?;:]/g, "") }); pos += t.length + 1; }); return l; };
  Z.sepAlvo = (f) => { const T = Z.sepTokens(f); return f.p.map((p) => T.findIndex((t) => t.i === p.i && t.limpo === p.t)); };
  Z.placarFim = () => { const L = Z.sepFrases().filter((f) => f.tipo === "sep" || f.tipo === "imp"), ok = L.filter((f) => { const T = Z.sepTokens(f), a = Z.sepAlvo(f); return a[a.length - 1] === T.length - 1 && f.p[f.p.length - 1].k === "prefixo"; });
    return { n: L.length, ok: ok.length, seg: L.filter((f) => f.tipo === "sep" && Z.sepAlvo(f)[0] === 1).length, sep: L.filter((f) => f.tipo === "sep").length }; };
  Z.sepFraseHtml = (f, tam, lacuna) => { let h = "", pos = 0; f.p.forEach((p) => { h += esc(f.f.slice(pos, p.i)) + (lacuna ? `<span style="color:var(--materia)">____</span>` : `<b style="color:var(--materia)">${esc(p.t)}</b>`); pos = p.i + p.t.length; });
    return `<span lang="de" style="font-size:${tam || 18}px;font-weight:600">${h + esc(f.f.slice(pos))}</span>`; };
  Z.SEP_FR = { sep: "frase comum: o verbo conjugado fica na segunda posição e a partícula vai para o fim", imp: "imperativo: o verbo abre a frase e a partícula vai para o fim", fim: "o verbo inteiro está no fim da oração: partícula e verbo ficam juntos",
    inf: "há outro verbo conjugado: o separável fica no infinitivo, inteiro, no fim", part: "particípio: o ge- entra entre a partícula e o verbo", zu: "infinitivo com zu: o zu entra entre a partícula e o verbo",
    ins: "prefixo fixo: o verbo nunca se parte", partins: "particípio de verbo de prefixo fixo: sem ge-" };
  Z.sepPorque = (f) => `${f.p.map((p) => p.t).join(" … ")}${f.v ? `: do verbo ${f.v} (${f.tipo === "ins" || f.tipo === "partins" ? (Z.sepDuplo(f.v, "ins") || Z.sv(f.v)).pt : (Z.sepDuplo(f.v, "sep") || Z.sv(f.v)).pt})` : ""}. ${Z.SEP_FR[f.tipo][0].toUpperCase() + Z.SEP_FR[f.tipo].slice(1)}`;

  /* ---------- laboratórios ---------- */
  const SEP_BT = ["anfangen", "ankommen", "aufstehen", "einkaufen", "anrufen", "aussehen", "einladen", "mitbringen", "zurückkommen"], INS_BT = ["verstehen", "bekommen", "besuchen", "erzählen", "gefallen", "bezahlen", "entstehen"];
  const tb6 = (fs, marca) => `<table class="tb" style="margin:6px auto"><tbody>${[0, 1, 2].map((i) => `<tr>${[i, i + 3].map((j) => `<td style="text-align:right;color:var(--ink2);padding-right:6px;white-space:nowrap" lang="de">${marca && marca.antes ? esc(marca.antes) + " " : ""}${Z.PESV[j][0].split(",")[0]}</td><td lang="de" style="text-align:left;font-size:18px;font-weight:700;white-space:nowrap" data-c="${j}">${fs[j]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const partePre = (f, pre, fim) => (fim ? (f.endsWith(" " + pre) ? esc(f.slice(0, -pre.length)) + cor(pre) : esc(f)) : f.startsWith(pre) ? cor(pre) + esc(f.slice(pre.length)) : esc(f));
  const bloco = (tit, corpo, sub) => `<div style="flex:1 1 auto;min-width:230px;border:1px solid var(--line);border-radius:10px;padding:6px 8px"><p style="margin:2px 0;text-align:center;font-weight:700">${tit}</p>${corpo}${sub ? `<p style="margin:2px 0;text-align:center;font-size:13px;color:var(--ink2)">${sub}</p>` : ""}</div>`;
  const um = (f) => `<p style="text-align:center;margin:10px 0;font-size:20px;font-weight:700" lang="de">${f}</p>`;

  /* nome: "O verbo que se parte: as formas no dicionário" · matéria: Alemão · tema: DG10 */
  SIM.deSepTabela = (el, F) => { let w = "anfangen";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="s"></div></div><div class="ctrls"><div class="bts" data-v="i"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.sv(w), tipo = Z.sepTipo(w), pre = V.pre || Z.sepLetras(w);
      q("[data-v=s]").innerHTML = `<span style="align-self:center;color:var(--ink2)">separáveis:</span>` + SEP_BT.filter(Z.sv).map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
      q("[data-v=i]").innerHTML = `<span style="align-self:center;color:var(--ink2)">prefixo fixo:</span>` + INS_BT.filter(Z.sv).map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); }));
      const sep = tipo === "sep";
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${cor(pre)}${esc(w.slice(pre.length))}</span> <span style="color:var(--ink2)">${esc(V.pt)} · ${esc(V.ipa)}</span></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        ${bloco("presente", tb6(V.pres.map((x) => partePre(x[0], pre, sep))), sep ? "a partícula vai para o fim" : "o prefixo não sai do lugar")}
        ${sep ? bloco("no fim da oração", tb6(V.dep.map((x) => partePre(x[0], pre)), { antes: "dass" }), "verbo no fim: tudo junto") : ""}
        ${bloco("infinitivo com zu", um(sep ? cor(pre) + "zu" + esc(V.base) : "zu " + cor(pre) + esc(w.slice(pre.length))), sep ? "da tabela do dicionário" : "pela frase da fonte: zu antes do prefixo fixo")}
        ${bloco("particípio", um(V.part2.map((p) => partePre(p, pre)).join(" ou ")), sep ? "o ge- fica no meio" : "sem ge-")}</div></div>`;
      q("[data-v=st]").textContent = `${w}: ${sep ? "separável" : "de prefixo fixo"}. No dicionário: ${V.classe}; a etimologia do verbete corta a palavra em ${V.pre ? V.pre + "- + " + V.base : "(sem corte)"}. Em cor, a partícula ou o prefixo. As formas são as da tabela do verbete.`; };
    SIM.deSepTabela._ult = { poe: (x) => { w = x; desenha(); }, est: () => { const V = Z.sv(w); return { w, tipo: Z.sepTipo(w), pres: V.pres.map((x) => x[0]), dep: (V.dep || []).map((x) => x[0]), zu: V.zu, part2: V.part2, blocos: el.querySelectorAll("[data-v=lt] table").length }; } }; desenha(); };

  /* nome: "Monte as formas com as peças" · matéria: Alemão · tema: DG10 */
  SIM.deSepMonta = (el, F) => { let w = "anfangen", i = 2; const VS = SEP_BT.concat(["mitnehmen", "abfahren", "verstehen", "bekommen", "gefallen", "besprechen"]).filter((x) => Z.sv(x) && Z.sepRegra(x));
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="ctrls"><div class="bts" data-v="ps"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.sv(w), B = Z.sepBase(w), r = Z.sepRegra(w), c = Z.sepConfere(w), sep = V.sep, pre = V.pre, ok = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "igual" : "diferente"}</td>`;
      q("[data-v=vs]").innerHTML = VS.map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("");
      q("[data-v=ps]").innerHTML = Z.PRONV.map((x, k) => `<button class="bt peq" lang="de" data-p="${k}" aria-pressed="${k === i}">${x}</button>`).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); })); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { i = +b.dataset.p; desenha(); }));
      const L = sep ? [["frase comum", `${esc(B.pres[i][0])} … ${cor(pre)}`, r.pres[i], V.pres[i][0], c.pres[i]], ["fim de oração", `${cor(pre)} + ${esc(B.pres[i][0])}`, r.dep[i], V.dep[i][0], c.dep[i]], ["com zu", `${cor(pre)} + zu + ${esc(V.base)}`, r.zu, V.zu[0], c.zu], ["particípio", `${cor(pre)} + ${esc(B.part2[0])}`, r.part, V.part2.join(" ou "), c.part]]
        : [["presente", `${cor(pre)} + ${esc(B.pres[i][0])}`, r.pres[i], V.pres[i][0], c.pres[i]], ["particípio", `${cor(pre)} + ${esc(B.part2[0])} sem ge-`, r.part, V.part2.join(" ou "), c.part]];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${cor(pre)} + ${esc(V.base)}</span> <span style="color:var(--ink2)">${esc(w)}: ${esc(V.pt)} · peças: ${sep ? "partícula" : "prefixo fixo"} ${esc(pre)}- e o verbo ${esc(V.base)} (${esc(Z.svPt(V.base))})</span></p>
        <table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th>forma</th><th>peças</th><th>montado</th><th>dicionário</th><th></th></tr></thead><tbody>${L.map((x, k) => `<tr data-l="${k}"><th style="text-align:left">${x[0]}</th><td lang="de">${x[1]}</td><td lang="de" style="font-size:17px;font-weight:700">${esc(x[2])}</td><td lang="de" style="font-size:17px">${esc(x[3])}</td>${ok(x[4])}</tr>`).join("")}</tbody></table></div>`;
      q("[data-v=st]").textContent = `Pessoa: ${Z.PRONV[i]}. As peças vêm da tabela do verbo-base (${V.base}); o resultado é comparado com a tabela do próprio ${w}. ${sep ? "Separável: quatro formas." : "Prefixo fixo: o verbo não se parte; só o particípio muda de receita (perde o ge-)."}`; };
    SIM.deSepMonta._ult = { poe: (x, k) => { w = x; if (k !== undefined) i = k; desenha(); }, est: () => ({ w, i, r: Z.sepRegra(w), c: Z.sepConfere(w), linhas: el.querySelectorAll("[data-l]").length }) }; desenha(); };

  /* nome: "As peças contra o dicionário" · matéria: Alemão · tema: DG10 */
  SIM.deSepRegra = (el, F) => { let modo = "sep"; const MS = [["sep", "separáveis"], ["ins", "prefixo fixo"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), sn = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "sim" : "não"}</td>`;
    const desenha = () => { if (modo === "sep") { const L = Z.seps(), p = Z.placarSep();
        q("[data-v=lt]").innerHTML = `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>verbo</th><th>peças</th><th>er …</th><th>presente</th><th>fim de oração</th><th>com zu</th><th>particípio</th></tr></thead><tbody>${L.map((w) => { const V = Z.sv(w), c = Z.sepConfere(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${cor(V.pre)} + ${esc(V.base)}</td><td lang="de">${esc(V.pres[2][0])}</td><td>${c.pres.filter(Boolean).length} de 6</td><td>${c.dep.filter(Boolean).length} de 6</td>${sn(c.zu)}${sn(c.part)}</tr>`; }).join("")}</tbody></table></div>`;
        q("[data-v=st]").textContent = `Montando com as peças, nos ${p.verbos} separáveis do banco: presente ${p.pres} de ${p.casas} casas; fim de oração ${p.dep} de ${p.casas}; infinitivo com zu ${p.zu} de ${p.verbos}; particípio ${p.part} de ${p.verbos}. Medido agora, contra as tabelas do dicionário.`; }
      else { const p = Z.placarInsPart(), L = Z.inss();
        q("[data-v=lt]").innerHTML = `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>verbo</th><th>peças</th><th>particípio da base</th><th>montado</th><th>dicionário</th><th>igual?</th></tr></thead><tbody>${L.map((w) => { const V = Z.sv(w), r = Z.sepRegra(w), B = Z.sepBase(w); return `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th>${r ? `<td lang="de">${cor(V.pre)} + ${esc(V.base)}</td><td lang="de">${esc(B.part2[0])}</td><td lang="de">${esc(r.part)}</td><td lang="de">${esc(V.part2.join(" ou "))}</td>${sn(V.part2.includes(r.part))}` : `<td colspan="2" style="color:var(--ink2)">${V.base ? `a base ${esc(V.base)} não está no banco` : "o verbete não corta a palavra"}</td><td>—</td><td lang="de">${esc(V.part2.join(" ou "))}</td><td>—</td>`}</tr>`; }).join("")}</tbody></table></div>`;
        q("[data-v=st]").textContent = `Prefixo + particípio da base sem o ge-: ${p.ok} de ${p.n} (os ${p.semBase.length} restantes não têm a base no banco ou não têm corte no verbete). Presente = prefixo + presente da base, nas seis casas: ${p.pres} de ${p.n} verbos. Medido agora.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deSepRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Separável, prefixo fixo ou sem prefixo?" · matéria: Alemão · tema: DG10 */
  SIM.deSepTipo = (el, F) => { let r = rng(1), w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outro</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const pool = () => { const g = pick(r, ["sep", "ins", "simples"]); return g === "sep" ? Z.seps() : g === "ins" ? Z.inss() : Z.placarLetras().falsos.concat(Z.simplesV().slice(0, 30), Z.placarLetras().falsos); };
    const prox = () => { let x; do { x = pick(r, pool()); } while (x === w); w = x; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === Z.sepTipo(w)) certos++; desenha(); };
    const porque = () => { const V = Z.sv(w), t = Z.sepTipo(w); return t === "sep" ? `O dicionário dá o presente em duas palavras: er ${V.pres[2][0]}. A partícula é ${V.pre}-, e a tônica cai nela: ${V.ipa}.` : t === "ins" ? `O dicionário dá o presente numa palavra só (er ${V.pres[2][0]}) e ${V.pre ? `corta o verbo em ${V.pre}- + ${V.base}` : "a fonte o lista entre os de prefixo fixo"}. A tônica não cai no prefixo: ${V.ipa}.` : `O presente vem numa palavra só (er ${V.pres[2][0]}) e o verbete não corta a palavra em prefixo + verbo.${Z.sepLetras(w) ? ` Começa por ${Z.sepLetras(w)}, mas a tônica está na primeira sílaba (${V.ipa}): aqui essas letras são do próprio radical.` : ""}`; };
    const desenha = () => { const V = Z.sv(w), t = Z.sepTipo(w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(V.pt)}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Este verbo se parte na frase, tem um prefixo que nunca sai, ou não tem prefixo?</p>` : fb(res === t, Z.SEP_TIPOS.find((x) => x[0] === t)[1]) + `<p style="text-align:center;margin:4px 0">${esc(porque())}</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.SEP_TIPOS.map((x) => `<button class="bt" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === t ? "border-color:var(--ok)" : ""}">${x[1]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. A resposta vem do dicionário (presente em duas palavras; corte da etimologia), não das letras. Os verbos com as duas leituras (${Z.sepDuplos().join(", ")}) ficam fora deste sorteio.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deSepTipo._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (x) => { w = x; res = null; desenha(); }, responde, est: () => ({ w, tipo: Z.sepTipo(w), res, certos, feitos, porque: porque() }) }; prox(); };

  /* nome: "Nas frases da fonte: clique no verbo inteiro" · matéria: Alemão · tema: DG10 */
  SIM.deSepFrase = (el, F) => { const FS = Z.sepFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.sepAlvo(FS[k]);
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique em todas as palavras que fazem parte do verbo principal (podem ser uma ou duas) e confira.</p>` : fb(res, `<span lang="de">${esc(f.p.map((p) => p.t).join(" … "))}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(Z.sepPorque(f))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes; o gerador conferiu cada verbo marcado contra a tabela do dicionário. O verbo auxiliar (habe, wird, kannst) não conta: clique só no verbo que carrega o sentido.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deSepFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "Um verbo, dois sentidos: umfahren e übersetzen" · matéria: Alemão · tema: DG10 */
  SIM.deSepDuplo = (el, F) => { let w = Z.sepDuplos()[0], tipo = "ins"; const TS = [["ins", "prefixo fixo"], ["sep", "separável"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${Z.sepDuplos().map((x) => `<button class="bt peq" lang="de" data-w="${x}" aria-pressed="${x === w}">${x}</button>`).join("")}</div><div class="bts">${botoes(TS, "m", tipo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const frases = () => { const S = DE().SEPS, l = S.ex.filter((x) => x.v === w && x.tipo === tipo).concat(w === "umfahren" ? S.umf.filter((x) => x.tipo === tipo) : [], S.frases.filter((x) => x.v === w && x.tipo === tipo)), v = []; return l.filter((x) => (v.includes(x.f) ? false : v.push(x.f))); };
    const desenha = () => { const V = Z.sepDuplo(w, tipo), sep = tipo === "sep", pre = V.pre;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${cor(pre)}${esc(w.slice(pre.length))}</span> <span style="color:var(--ink2)">${esc(V.ipa)}</span></p><p style="text-align:center;margin:2px 0"><b>${esc(V.pt)}</b> <span style="color:var(--ink2)" lang="en">(${esc(V.en)})</span></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${bloco("presente", tb6(V.pres.map((x) => partePre(x[0], pre, sep))))}${bloco("particípio", um(V.part2.map((p) => partePre(p, pre)).join(" ou ")), sep ? "com ge- no meio" : "sem ge-")}${bloco("com zu", um(sep ? esc(V.zu[0]) : "zu " + esc(w)), sep ? "da tabela do dicionário" : "pela frase da fonte")}</div>
        ${frases().map((x) => `<p style="text-align:center;margin:6px 0"><span lang="de" style="font-size:17px;font-weight:600">${esc(x.f)}</span><br><span style="color:var(--ink2)">${esc(x.pt)}</span></p>`).join("")}</div>`;
      q("[data-v=st]").textContent = `O dicionário traz ${w} em duas entradas, cada uma com a sua tabela e a sua pronúncia: tônica ${sep ? "na partícula (no começo)" : "no verbo (fora do começo)"} nesta. Escritos no infinitivo, os dois são iguais.`; };
    el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.w; el.querySelectorAll("[data-w]").forEach((c) => c.setAttribute("aria-pressed", c === b)); desenha(); })); liga(el, "m", (m) => { tipo = m; desenha(); });
    SIM.deSepDuplo._ult = { poe: (x, t) => { w = x; tipo = t; el.querySelectorAll("[data-w]").forEach((c) => c.setAttribute("aria-pressed", c.dataset.w === w)); el.querySelectorAll("[data-m]").forEach((c) => c.setAttribute("aria-pressed", c.dataset.m === t)); desenha(); }, est: () => { const V = Z.sepDuplo(w, tipo); return { w, tipo, pres: V.pres.map((x) => x[0]), part2: V.part2, ipa: V.ipa, frases: frases().map((x) => x.f) }; } }; desenha(); };

  /* nome: "Um verbo, muitos prefixos: legen" · matéria: Alemão · tema: DG10 */
  SIM.deSepLegen = (el, F) => { const L = DE().SEPS.legen, GS = [...new Set(L.map((x) => x.grupo))]; let g = GS[0], sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(GS.map((x) => [x, x]), "m", g)}</div></div><div class="bts" data-v="ps" style="justify-content:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), lista = () => L.filter((x) => x.grupo === g);
    const desenha = () => { const R = lista(), x = R[Math.min(sel, R.length - 1)], pre = x.pre.replace(/-$/, "");
      q("[data-v=ps]").innerHTML = R.map((y, k) => `<button class="bt peq" lang="de" data-k="${k}" aria-pressed="${y === x}" style="${y.ins ? "border-style:dashed" : ""}">${esc(y.pre.replace(/-$/, ""))}-</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.k; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${cor(pre)}${esc(x.v)}</span></p>
        <p style="text-align:center;margin:4px 0">ao pé da letra, na fonte: <span lang="en">${x.lit ? esc(x.lit) : "(a fonte deixa em branco)"}</span></p><p style="text-align:center;margin:4px 0">sentido, na fonte: <b lang="en">${esc(x.en)}</b></p>
        <p style="text-align:center;margin:6px 0;color:var(--ink2)">${x.ins ? `${esc(pre)}- está na lista dos sete prefixos fixos da fonte.` : `${esc(pre)}- não está na lista dos sete prefixos fixos; a tabela da fonte não diz, linha a linha, se o verbo se parte.`}</p></div>`;
      q("[data-v=st]").textContent = `Tabela da Wikipedia em inglês ("German verbs"): ${L.length} linhas com legen, em ${GS.length} grupos; os nomes dos grupos são tradução do site, e os sentidos ficam em inglês, como na fonte. Borda tracejada: prefixo da lista dos sete fixos (${L.filter((y) => y.ins).length} linhas).`; };
    liga(el, "m", (m) => { g = m; sel = 0; desenha(); });
    SIM.deSepLegen._ult = { poe: (grupo, k) => { g = grupo; sel = k || 0; el.querySelectorAll("[data-m]").forEach((c) => c.setAttribute("aria-pressed", c.dataset.m === g)); desenha(); }, grupos: () => GS, est: () => ({ g, sel, n: lista().length, total: L.length, x: lista()[Math.min(sel, lista().length - 1)] }) }; desenha(); };

  /* nome: "Escreva a forma: presente, fim de oração, zu e particípio" · matéria: Alemão · tema: DG10 */
  SIM.deSepEscreve = (el, F) => { const MS = [["pres", "presente"], ["dep", "fim de oração"], ["zu", "com zu"], ["part", "particípio"]]; let modo = "pres", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const pool = () => (modo === "part" ? Z.seps().concat(Z.inss()) : Z.seps());
    const certa = () => { const V = Z.sv(it.w); return modo === "pres" ? V.pres[it.i] : modo === "dep" ? V.dep[it.i] : modo === "zu" ? V.zu : V.part2; };
    const pede = () => (modo === "pres" ? `${Z.PRONV[it.i]} ____ ____` : modo === "dep" ? `…, dass ${Z.PRONV[it.i]} ____` : modo === "zu" ? "____ (com zu)" : "____ (particípio)");
    const prox = () => { it = { w: pick(r, pool()), i: Math.floor(r() * 6) }; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().replace(/\s+/g, " ").normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const V = Z.sv(it.w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(pede())}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(V.pt)}) · ${Z.sepTipo(it.w) === "sep" ? "separável" : "prefixo fixo"}${V.pre && Z.sepBase(it.w) ? ` · base ${esc(V.base)}: er ${esc(Z.sepBase(it.w).pres[2][0])}, particípio ${esc(Z.sepBase(it.w).part2[0])}` : ""}</p>${res === null ? "" : fb(res, `<span lang="de">${certa().map(esc).join(" ou ")}</span>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${modo === "pres" ? "Escreva as duas palavras, com um espaço: o verbo e a partícula." : modo === "dep" ? "No fim da oração o verbo vem inteiro: uma palavra só." : modo === "zu" ? "Uma palavra só: partícula, zu e verbo." : "Uma palavra só. Separável: ge- no meio; prefixo fixo: sem ge-."} As respostas são as casas da tabela do dicionário.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deSepEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); prox(); }, poe: (w, i) => { it = { w, i: i || 0 }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, modo, certa: certa(), res, certos, feitos, pool: pool() }) }; prox(); };
})();
