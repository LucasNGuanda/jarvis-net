/* Alemão · verbos no presente (núcleo em SIM.de e os laboratórios do DG09).
   Dados: SIM.DE.VERB (GERADO): a tabela "Conjugation of …" de cada verbete do Wiktionary em inglês (presente, pretérito, os dois
   subjuntivos, imperativo, particípios, auxiliar e a classe que o dicionário dá no título da tabela); SIM.DE.VERBS: as linhas do presente
   dos onze verbos-modelo da Wikipedia em inglês ("German conjugation"), os três padrões de troca de vogal que ela lista, a lista de
   pessoas e as frases das fontes com o verbo marcado. Cada casa pode trazer mais de uma forma (o dicionário dá variantes): a primeira é
   a mostrada; todas são aceitas.
   O que se MEDE aqui, na hora, contra as tabelas do dicionário:
     · a regra da fonte para o presente, só a partir do infinitivo (SIM.de.presRegra, SIM.de.placarPres), em três versões: só as
       terminações; com os três ajustes que a fonte enuncia (-e- depois de radical em -t; -st vira -t depois de s, ß, z, x; -n em vez de
       -en nos radicais em -el e -er); e com um ajuste a mais, que é COMPARAÇÃO DE LETRAS DO SITE (a fonte não o enuncia): -e- também
       depois de -d e de consoante + m ou n;
     · a troca de vogal na 2ª e na 3ª pessoa do singular (SIM.de.vogalTroca, SIM.de.placarVogal): que padrão cada verbo segue e quantos
       ficam dentro dos três padrões da fonte. A fonte NÃO diz como saber quais verbos trocam: isso vem do dicionário;
     · "a 1ª e a 3ª do plural são iguais em todo verbo e todo tempo" (SIM.de.placarIguais).
   Os verbos separáveis (fange an) ficam no banco, mas fora deste tema e das medidas: são do DG10. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 34px/1.2 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];

  /* ---------- núcleo ---------- */
  Z.PESV = [["ich", "eu"], ["du", "tu, você"], ["er, sie, es", "ele, ela"], ["wir", "nós"], ["ihr", "vocês"], ["sie, Sie", "eles, elas; o senhor, a senhora"]];
  Z.PRONV = ["ich", "du", "er", "wir", "ihr", "sie"];
  Z.verbo = (w) => DE().VERB[w];
  Z.verbosTodos = () => Object.keys(DE().VERB);
  Z.verbos = () => Z.verbosTodos().filter((w) => !DE().VERB[w].sep);
  Z.vPres = (w, i) => DE().VERB[w].pres[i][0];
  Z.vPresTodas = (w, i) => DE().VERB[w].pres[i];
  Z.vLinha = (w) => [0, 1, 2, 3, 4, 5].map((i) => Z.vPres(w, i));
  Z.vDistintas = (w) => [...new Set(Z.vLinha(w))];
  Z.vQuem = (w, forma) => [0, 1, 2, 3, 4, 5].filter((i) => Z.vPresTodas(w, i).includes(forma));
  Z.vModal = (w) => DE().VERB[w].classe === "preterite-present";
  Z.vPt = (w) => DE().VERB[w].pt.split(/[,;(]/)[0].trim();
  /* radical e terminação do infinitivo, como a fonte diz: tira-se o -(e)n */
  Z.vRadical = (inf) => (/e[lr]n$/.test(inf) ? { st: inf.slice(0, -1), fim: "n" } : /en$/.test(inf) ? { st: inf.slice(0, -2), fim: "en" } : { st: inf.slice(0, -1), fim: "n" });
  Z.V_FINS = ["e", "st", "t", "en", "t", "en"];
  Z.V_NIVEIS = [["base", "só as terminações"], ["fonte", "com os ajustes da fonte"], ["site", "com o -e- depois de d e de consoante + m, n"]];
  /* os ajustes: que -e- de ligação entra, e se o -st perde o s */
  Z.vPedeE = (st, nivel) => nivel !== "base" && (/t$/.test(st) || (nivel === "site" && (/d$/.test(st) || /(?:[^aeiou\u00e4\u00f6\u00fclrmnh]|ch)[mn]$/.test(st))));
  Z.vSibilante = (st) => /(s|ß|z|x)$/.test(st);
  Z.presRegra = (inf, nivel) => { nivel = nivel || "fonte"; const { st, fim } = Z.vRadical(inf), e = Z.vPedeE(st, nivel) ? "e" : "", sib = nivel !== "base" && Z.vSibilante(st);
    return [st + "e", st + e + (sib && !e ? "t" : "st"), st + e + "t", st + (nivel === "base" ? "en" : fim), st + e + "t", st + (nivel === "base" ? "en" : fim)]; };
  Z.presPassos = (inf, i, nivel) => { nivel = nivel || "fonte"; const { st, fim } = Z.vRadical(inf), e = Z.vPedeE(st, nivel), sib = Z.vSibilante(st), l = [];
    if (fim === "n" && /e[lr]$/.test(st)) l.push("radical em -el ou -er: o infinitivo termina em -n, e não em -en");
    if (e && (i === 1 || i === 2 || i === 4)) l.push(/t$/.test(st) ? "radical em -t: entra um -e- antes da terminação" : "radical em -d ou em consoante + m, n: entra um -e- (ajuste do site)");
    if (sib && !e && i === 1) l.push("radical em s, ß, z ou x: o -st vira -t");
    return l; };
  Z.presConfere = (w, nivel) => { const r = Z.presRegra(w, nivel), ok = r.map((f, i) => Z.vPresTodas(w, i).includes(f)); return { r, ok, n: ok.filter(Boolean).length }; };
  Z.placarPres = (nivel, lista) => { const L = lista || Z.verbos(), por = L.map((w) => ({ w, ...Z.presConfere(w, nivel) }));
    return { nivel: nivel || "fonte", verbos: L.length, n: L.length * 6, ok: por.reduce((s, p) => s + p.n, 0), inteiros: por.filter((p) => p.n === 6).map((p) => p.w), erram: por.filter((p) => p.n < 6).map((p) => p.w), por }; };
  /* troca de vogal: compara, grupo de vogal por grupo de vogal, a forma de ich com a de er (primeira forma do dicionário) */
  const vog = (s) => s.match(/[aeiouäöü]+/g) || [];
  Z.vogalTroca = (w) => { if (Z.vModal(w) || DE().VERB[w].sep) return null; const rs = Z.presRegra(w, "site"); if (Z.vPresTodas(w, 1).includes(rs[1]) && Z.vPresTodas(w, 2).includes(rs[2]) && Z.vPres(w, 2) === rs[2]) return null; const a = vog(Z.vPres(w, 0)), b = vog(Z.vPres(w, 2)), c = vog(Z.vPres(w, 1));
    for (let k = 0; k < Math.min(a.length, b.length); k++) if (a[k] !== b[k]) return { de: a[k], para: b[k], padrao: a[k] + " → " + b[k], du: c[k] === b[k] };
    return null; };
  Z.vogalAplica = (forma, de, para) => { let feito = false, n = 0; const alvo = vog(forma).findIndex((g, k, l) => g === de && k === (l.length > 1 && /^(ge|be|ver|er|ent|zer)/.test(forma) ? 1 : 0)); if (alvo < 0) return null;
    return forma.replace(/[aeiouäöü]+/g, (g) => (n++ === alvo && !feito ? ((feito = true), para) : g)); };
  Z.placarVogal = (lista) => { const P3 = DE().VERBS.padroes, L = lista || Z.verbos(), com = L.map((w) => ({ w, ...(Z.vogalTroca(w) || {}) })).filter((x) => x.padrao), por = {};
    com.forEach((x) => (por[x.padrao] = por[x.padrao] || []).push(x.w));
    /* com a vogal trocada, o resto é a regra? (radical com a vogal nova + terminação, com os ajustes da fonte) */
    const resto = com.map((x) => { const r = Z.presRegra(x.w, "fonte"), du = Z.vogalAplica(r[1], x.de, x.para), er = Z.vogalAplica(r[2], x.de, x.para); return { w: x.w, du, er, ok: Z.vPresTodas(x.w, 1).includes(du) && Z.vPresTodas(x.w, 2).includes(er) }; });
    return { n: L.length, com: com.map((x) => x.w), por, padroes: Object.keys(por), dentro: com.filter((x) => P3.includes(x.padrao)).map((x) => x.w), fora: com.filter((x) => !P3.includes(x.padrao)).map((x) => x.w + " (" + x.padrao + ")"), resto, restoOk: resto.filter((x) => x.ok).map((x) => x.w), restoErra: resto.filter((x) => !x.ok).map((x) => x.w) }; };
  /* por que a regra falha em cada verbo: uma etiqueta por verbo */
  Z.presClasse = (w) => { if (Z.presConfere(w, "fonte").n === 6) return "regular"; if (Z.vModal(w)) return "modal"; if (Z.presConfere(w, "site").n === 6) return "e"; if (Z.vogalTroca(w)) return "vogal"; return "outro"; };
  Z.PRES_CLASSES = [["regular", "a regra acerta"], ["e", "-e- que a fonte não cita"], ["vogal", "troca de vogal"], ["modal", "modais e wissen"], ["outro", "outros"]];
  Z.placarClasses = () => { const r = {}; Z.PRES_CLASSES.forEach(([k]) => (r[k] = [])); Z.verbos().forEach((w) => r[Z.presClasse(w)].push(w)); return r; };
  /* a frase da fonte: 1ª e 3ª do plural iguais em todo verbo e todo tempo; e, no presente, iguais ao infinitivo? */
  Z.placarIguais = () => { const V = DE().VERB, L = Object.keys(V), T = ["pres", "pret", "sub1", "sub2"]; let n = 0, ok = 0; const dif = [], inf = [];
    for (const w of L) { for (const t of T) { n++; if (V[w][t][3][0] === V[w][t][5][0]) ok++; else dif.push(w + " " + t); } if (!V[w].sep && V[w].pres[3][0] !== w) inf.push(w); }
    return { verbos: L.length, n, ok, dif, naoInf: inf, simples: Z.verbos().length }; };
  /* frases das fontes */
  Z.verbFrases = () => DE().VERBS.frases;
  Z.verbItens = () => { const l = []; Z.verbFrases().forEach((f, fi) => f.p.forEach((p, pi) => l.push({ fi, pi }))); return l; };
  Z.verbFraseHtml = (f, tam, so, lacuna) => { let h = "", pos = 0; f.p.forEach((p, k) => { const on = so === undefined || so === null || so === k; h += esc(f.f.slice(pos, p.i)) + (on ? `<span style="color:var(--materia);border-bottom:3px solid var(--materia);padding-bottom:1px">${lacuna ? "____" : esc(p.t)}</span>` : esc(p.t)); pos = p.i + p.t.length; }); return `<span lang="de" style="font-size:${tam || 20}px;font-weight:600">${h + esc(f.f.slice(pos))}</span>`; };
  Z.verbPorque = (p) => `${p.t} é o presente de ${p.v} (${Z.vPt(p.v)}) na pessoa de ${p.pessoas.map((i) => Z.PRONV[i]).join(", ")}`;
  /* ---------- laboratórios ---------- */
  const ALGUNS = ["machen", "arbeiten", "reisen", "sammeln", "fahren", "geben", "sehen", "nehmen", "sein", "haben", "werden", "wissen"];
  const corta = (w, f) => { const st = Z.vRadical(w).st; return f.startsWith(st) ? [st, f.slice(st.length)] : null; };
  const tabela = (w, nivel, esconde) => { const r = Z.presRegra(w, nivel || "fonte"), cel = (i) => { const fs = Z.vPresTodas(w, i), f = fs[0], okk = fs.includes(r[i]), c = corta(w, f);
      return `<td style="text-align:right;color:var(--ink2);padding-right:6px" lang="de">${Z.PESV[i][0]}</td><td lang="de" style="text-align:left;font-size:19px;font-weight:700;${okk ? "" : "color:var(--warn)"}" data-c="${i}">${esconde ? "?" : c && okk ? `${esc(c[0])}<span style="color:var(--materia)">${esc(c[1])}</span>` : esc(f)}${!esconde && fs.length > 1 ? ` <small style="font-weight:400;color:var(--ink3)">(${fs.slice(1).map(esc).join(", ")})</small>` : ""}</td>`; };
    return `<table class="tb" style="margin:8px auto"><thead><tr><th colspan="2">singular</th><th colspan="2">plural</th></tr></thead><tbody>${[0, 1, 2].map((i) => `<tr>${cel(i)}${cel(i + 3)}</tr>`).join("")}</tbody></table>`; };

  /* nome: "A tabela do presente" · matéria: Alemão · tema: DG09 */
  SIM.deVerbTabela = (el, F) => { let w = "machen", r = rng(1), esconde = false;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="ctrls"><div class="bts"><button class="bt peq" data-v="esc">esconder e lembrar</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.verbo(w), c = Z.presConfere(w, "fonte"), tr = Z.vogalTroca(w);
      q("[data-v=vs]").innerHTML = ALGUNS.concat(ALGUNS.includes(w) ? [] : [w]).map((x) => `<button class="bt peq" lang="de" data-a="${x}" aria-pressed="${x === w}">${x}</button>`).join("") + `<button class="bt peq" data-a="?">outro</button>`;
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a === "?" ? pick(r, Z.verbos().filter((x) => x !== w)) : b.dataset.a; esconde = false; desenha(); }));
      q("[data-v=esc]").textContent = esconde ? "mostrar" : "esconder e lembrar";
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span> <span style="color:var(--ink2)">${esc(V.pt)}</span></p>${tabela(w, "fonte", esconde)}
        <p style="text-align:center;margin:4px 0;color:var(--ink2)">radical ${esc(Z.vRadical(w).st)}- · em cor da matéria, a terminação; em laranja, a casa em que a regra da fonte, só com o infinitivo, não dá a forma do dicionário${tr ? ` · troca de vogal ${tr.padrao}` : ""}</p></div>`;
      q("[data-v=st]").textContent = `No dicionário: ${V.classe} (${{ weak: "fraco: regular" }[V.classe] || (V.classe === "preterite-present" ? "pretérito-presente: os modais e wissen" : /strong/.test(V.classe) ? "forte" : V.classe)}). A regra acerta ${c.n} das 6 casas deste verbo. As formas são as da tabela do verbete; entre parênteses, as variantes que o dicionário dá na mesma casa.`; };
    q("[data-v=esc]").addEventListener("click", () => { esconde = !esconde; desenha(); });
    SIM.deVerbTabela._ult = { poe: (x) => { w = x; esconde = false; desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ w, esconde, linha: Z.vLinha(w), n: Z.presConfere(w, "fonte").n }) }; desenha(); };

  /* nome: "Monte o presente: radical mais terminação" · matéria: Alemão · tema: DG09 */
  SIM.deVerbMonta = (el, F) => { const VS = ["machen", "lernen", "arbeiten", "warten", "reisen", "heißen", "tanzen", "sammeln", "wandern", "finden", "öffnen", "geben", "fahren"].filter((x) => Z.verbo(x)); let w = VS[0], i = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="rot">o verbo</div><div class="bts">${botoes(VS.map((x) => [x, x]), "w", w)}</div></div></div><div class="ctrls"><div><div class="rot">a pessoa</div><div class="bts">${botoes(Z.PESV.map((x, k) => [String(k), x[0]]), "p", "0")}</div></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const rd = Z.vRadical(w), r = Z.presRegra(w, "fonte"), base = Z.presRegra(w, "base"), ps = Z.presPassos(w, i, "fonte"), fs = Z.vPresTodas(w, i), okk = fs.includes(r[i]), tr = Z.vogalTroca(w), cls = Z.presClasse(w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(Z.PRONV[i])} ${okk ? esc(r[i]) : `<s style="color:var(--ink3)">${esc(r[i])}</s> <span style="color:var(--warn)">${esc(fs[0])}</span>`}</span></p>
        <p style="margin:4px 0">(i) Infinitivo <b lang="de">${esc(w)}</b> (${esc(Z.verbo(w).pt)}): tirando o -${rd.fim}, o radical é <b lang="de">${esc(rd.st)}-</b>.</p>
        <p style="margin:4px 0">(ii) Terminação de <span lang="de">${esc(Z.PESV[i][0])}</span>: <b>-${Z.V_FINS[i]}</b>. Sem ajuste nenhum: <span lang="de">${esc(base[i])}</span>.</p>
        <p style="margin:4px 0">(iii) Ajustes da fonte: ${ps.length ? ps.join("; ") + `. Fica <b lang="de">${esc(r[i])}</b>.` : "nenhum nesta casa."}</p>
        <p style="margin:4px 0">(iv) No dicionário: <b lang="de">${fs.map(esc).join(", ")}</b>. ${okk ? "A regra acerta." : cls === "vogal" && (i === 1 || i === 2) ? `A regra não acerta: este verbo troca a vogal (${tr.padrao}) na 2ª e na 3ª do singular, e isso o infinitivo não mostra.` : cls === "e" ? "A regra da fonte não acerta: o dicionário põe um -e- que a fonte só enuncia para radical em -t." : "A regra não acerta esta casa."}</p></div>`;
      const pl = Z.placarPres("fonte"); q("[data-v=st]").textContent = `A regra (radical + terminação, com os três ajustes da fonte) contra o dicionário: ${pl.ok} de ${pl.n} casas em ${pl.verbos} verbos; ${pl.inteiros.length} verbos inteiros. Contado agora.`; };
    liga(el, "w", (x) => { w = x; desenha(); }); liga(el, "p", (x) => { i = +x; desenha(); });
    SIM.deVerbMonta._ult = { poe: (x, k) => { w = x; i = k; el.querySelectorAll("[data-w]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.w === w)); el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === i)); desenha(); }, verbos: VS, est: () => ({ w, i, regra: Z.presRegra(w, "fonte")[i], dic: Z.vPresTodas(w, i), passos: Z.presPassos(w, i, "fonte") }) }; desenha(); };

  /* nome: "A regra do presente contra o dicionário" · matéria: Alemão · tema: DG09 */
  SIM.deVerbRegra = (el, F) => { let modo = "regular", pag = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(Z.PRES_CLASSES, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="mais">outros</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lista = () => Z.placarClasses()[modo], vis = () => { const L = lista(); return L.length <= 8 ? L : [0, 1, 2, 3, 4, 5, 6, 7].map((k) => L[(pag * 8 + k) % L.length]); };
    const desenha = () => { const L = lista();
      q("[data-v=lt]").innerHTML = `<div style="width:100%;overflow-x:auto"><table class="tb" style="margin:8px auto"><thead><tr><th>verbo</th><th>du: regra</th><th>du: dicionário</th><th>er: regra</th><th>er: dicionário</th><th>acertos</th></tr></thead><tbody>${vis().map((w) => { const c = Z.presConfere(w, "fonte"); return `<tr><td lang="de"><b>${esc(w)}</b> <small style="color:var(--ink2)">${esc(Z.vPt(w))}</small></td>${[1, 2].map((i) => `<td lang="de" style="${c.ok[i] ? "" : "color:var(--ink3);text-decoration:line-through"}">${esc(c.r[i])}</td><td lang="de" style="font-weight:700;${c.ok[i] ? "" : "color:var(--warn)"}">${esc(Z.vPres(w, i))}</td>`).join("")}<td>${c.n} de 6</td></tr>`; }).join("")}</tbody></table></div>`;
      q("[data-v=mais]").style.display = L.length > 8 ? "" : "none";
      const pb = Z.placarPres("base"), pf = Z.placarPres("fonte"), ps = Z.placarPres("site");
      q("[data-v=st]").innerHTML = `Neste grupo: <b>${L.length}</b> de ${pf.verbos} verbos. A regra, só a partir do infinitivo: só as terminações, <b>${pb.ok}</b> de ${pb.n} casas (${pb.inteiros.length} verbos inteiros); com os três ajustes da fonte, <b>${pf.ok}</b> (${pf.inteiros.length}); com o -e- também depois de d e de consoante + m, n (comparação de letras do site, a fonte não enuncia), <b>${ps.ok}</b> (${ps.inteiros.length}). Contado agora nas tabelas do dicionário. O banco tem de propósito os irregulares mais comuns.`; };
    liga(el, "m", (m) => { modo = m; pag = 0; desenha(); }); q("[data-v=mais]").addEventListener("click", () => { pag++; desenha(); });
    SIM.deVerbRegra._ult = { modo: (m) => { modo = m; pag = 0; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, lista: lista(), vis: vis() }) }; desenha(); };

  /* nome: "Troca de vogal: du e er" · matéria: Alemão · tema: DG09 */
  SIM.deVerbVogal = (el, F) => { let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outro</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const POOL = () => { const c = Z.placarClasses(); return c.vogal.concat(c.regular.filter((w) => /^[^aeiouäöü]*(e|a)[^aeiouäöü]/.test(w) && !/^(ge|be|ver|er|ent)/.test(w))); };
    const ops = () => { const reg = Z.presRegra(it.w, "site")[it.i], l = [reg]; for (const p of DE().VERBS.padroes) { const [de, para] = p.split(" → "), f = Z.vogalAplica(reg, de, para); if (f && !l.includes(f)) l.push(f); } const c = Z.vPres(it.w, it.i); if (!l.includes(c)) l.push(c); return l.sort(); };
    const prox = () => { const P = POOL(), troca = r() < 0.6, L = P.filter((w) => !!Z.vogalTroca(w) === troca); it = { w: pick(r, L.length ? L : P), i: r() < 0.5 ? 1 : 2 }; res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (Z.vPresTodas(it.w, it.i).includes(f)) certos++; desenha(); };
    const desenha = () => { const tr = Z.vogalTroca(it.w), c = Z.vPres(it.w, it.i), okk = res !== null && Z.vPresTodas(it.w, it.i).includes(res);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(it.w)}</span> <span style="color:var(--ink2)">${esc(Z.verbo(it.w).pt)}</span></p><p style="text-align:center;margin:4px 0"><span lang="de" style="font-size:20px">ich ${esc(Z.vPres(it.w, 0))} · ${Z.PRONV[it.i]} <b>${res === null ? "____" : esc(c)}</b></span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Qual é a forma de <b lang="de">${Z.PRONV[it.i]}</b>? Alguns verbos trocam a vogal; outros, não.</p>` : fb(okk, `<span lang="de">${Z.PRONV[it.i]} ${esc(c)}</span>`) + `<p style="text-align:center;margin:4px 0">${tr ? `Este verbo troca a vogal na 2ª e na 3ª do singular: ${tr.padrao}${DE().VERBS.padroes.includes(tr.padrao) ? " (um dos três padrões da fonte)" : " (fora dos três padrões da fonte)"}. No dicionário: du ${esc(Z.vPres(it.w, 1))}, er ${esc(Z.vPres(it.w, 2))}.` : `Este verbo não troca a vogal: du ${esc(Z.vPres(it.w, 1))}, er ${esc(Z.vPres(it.w, 2))}.`} A classe no dicionário: ${esc(Z.verbo(it.w).classe)}.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = ops().map((f) => `<button class="bt" lang="de" data-o="${esc(f)}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:80px;${res !== null && f === c ? "border-color:var(--ok)" : ""}">${esc(f)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const pv = Z.placarVogal(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. No banco, ${pv.com.length} de ${pv.n} verbos trocam a vogal; ${pv.dentro.length} seguem um dos três padrões da fonte (${DE().VERBS.padroes.join(", ")}). A fonte não dá um jeito de saber quais verbos trocam: isso vem do dicionário. Contado agora.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deVerbVogal._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (w, i) => { it = { w, i }; res = null; desenha(); }, responde, pool: POOL, est: () => ({ ...it, certa: Z.vPres(it.w, it.i), ops: ops(), troca: Z.vogalTroca(it.w), res, certos, feitos }) }; prox(); };

  /* nome: "Quem fala? Da forma para a pessoa" · matéria: Alemão · tema: DG09 */
  SIM.deVerbQuem = (el, F) => { let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), quem = () => Z.vQuem(it.w, it.f);
    const prox = () => { const w = pick(r, Z.verbos()), i = Math.floor(r() * 6); it = { w, f: Z.vPres(w, i) }; res = null; desenha(); };
    const responde = (i) => { if (res !== null) return; res = +i; feitos++; if (quem().includes(res)) certos++; desenha(); };
    const desenha = () => { const Q = quem();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">____ ${esc(it.f)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(Z.verbo(it.w).pt)}), presente</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que pronome pode ser o sujeito desta forma?</p>` : fb(Q.includes(res), `<span lang="de">${Q.map((i) => Z.PRONV[i] + " " + esc(it.f)).join(" · ")}</span>`) + `<p style="text-align:center;margin:4px 0">${Q.length > 1 ? `Esta forma serve a ${Q.length} pessoas: ${Q.map((i) => Z.PESV[i][0]).join("; ")}. Qualquer uma delas está certa.` : `Só ${Z.PESV[Q[0]][0]} tem esta forma.`}</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.PESV.map((x, i) => `<button class="bt" lang="de" data-o="${i}" ${res !== null ? "disabled" : ""} style="font-size:17px;${res !== null && Q.includes(i) ? "border-color:var(--ok)" : ""}">${x[0]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Formas das tabelas do dicionário. A forma de wir é sempre a de sie (plural) e Sie; a de er e a de ihr coincidem em muitos verbos.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deVerbQuem._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (w, f) => { it = { w, f }; res = null; desenha(); }, responde, est: () => ({ ...it, quem: quem(), res, certos, feitos }) }; prox(); };

  /* nome: "Nas frases da fonte: complete o verbo" · matéria: Alemão · tema: DG09 */
  SIM.deVerbFrase = (el, F) => { const FS = Z.verbFrases(), IT = Z.verbItens(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), at = () => ({ f: FS[IT[k].fi], p: FS[IT[k].fi].p[IT[k].pi] });
    const mai = (f) => (at().p.t[0] !== at().p.f[0] ? f[0].toUpperCase() + f.slice(1) : f);
    const prox = () => { let n; do { n = Math.floor(r() * IT.length); } while (n === k && IT.length > 1); k = n; res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === at().p.f) certos++; desenha(); };
    const desenha = () => { const { f, p } = at();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.verbFraseHtml(f, 24, IT[k].pi, res === null)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo: <b lang="de">${esc(p.v)}</b> (${esc(Z.verbo(p.v).pt)})</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que forma do verbo completa a frase?</p>` : fb(res === p.f, `<span lang="de">${esc(p.t)}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(Z.verbPorque(p))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.vDistintas(p.v).map((x) => `<button class="bt" lang="de" data-o="${esc(x)}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:70px;${res !== null && x === p.f ? "border-color:var(--ok)" : ""}">${esc(mai(x))}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes, com ${IT.length} verbos no presente marcados; o gerador conferiu cada forma contra a tabela do verbo.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deVerbFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => IT.length, est: () => ({ f: at().f.f, t: at().p.t, forma: at().p.f, v: at().p.v, ops: Z.vDistintas(at().p.v), res, certos, feitos }) }; desenha(); };

  /* nome: "Escreva a forma do presente" · matéria: Alemão · tema: DG09 */
  SIM.deVerbEscreve = (el, F) => { const MS = [["regular", "a regra acerta"], ["vogal", "com troca de vogal"], ["tres", "sein, haben, werden"], ["todos", "todos"]]; let modo = "regular", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:240px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const pool = () => { const c = Z.placarClasses(); return modo === "regular" ? c.regular : modo === "vogal" ? c.vogal : modo === "tres" ? ["sein", "haben", "werden"] : Z.verbos(); };
    const certa = () => Z.vPresTodas(it.w, it.i);
    const prox = () => { it = { w: pick(r, pool()), i: modo === "vogal" ? pick(r, [1, 2, 1, 2, 0, 4]) : Math.floor(r() * 6) }; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(Z.PRONV[it.i])} ____</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(Z.verbo(it.w).pt)}) · ${Z.PESV[it.i][1]}</p>${res === null ? "" : fb(res, `<span lang="de">${esc(Z.PRONV[it.i])} ${certa().map(esc).join(" ou ")}</span>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Escreva só o verbo, com minúscula. As respostas são as casas da tabela do dicionário; onde ele dá variantes, todas são aceitas.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deVerbEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); prox(); }, poe: (w, i) => { it = { w, i }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, certa: certa(), res, certos, feitos, pool: pool() }) }; prox(); };
})();
