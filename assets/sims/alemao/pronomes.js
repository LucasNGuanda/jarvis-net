/* Alemão · pronomes (núcleo em SIM.de e os laboratórios do DG08).
   Dados: SIM.DE.PRONS (GERADO): os oito grupos da página "German pronouns" da Wikipedia; o possessivo de cada pessoa (tabela "Uninflected
   forms" da página); a tabela do possessivo de cortesia Ihr (verbete do Wiktionary); os reflexivos (frases da página: na 1ª e na 2ª pessoa,
   os pronomes comuns; na 3ª, sich); a tabela do pronome demonstrativo der (página); wer e was com as formas que os verbetes definem; seis
   indefinidos com a definição do verbete; e frases das fontes com cada pronome conferido pelo gerador. Os pronomes pessoais nos quatro casos
   continuam em SIM.DE.CASOS.pron (verbete ich) e os possessivos em SIM.DE.DET.
   O que se MEDE aqui, na hora: "as terminações do possessivo são as de ein" (frase da fonte) contra as tabelas do dicionário
   (SIM.de.placarPoss); em quantas casas o reflexivo é igual ao pronome pessoal (SIM.de.placarRefl); em quantas o pronome der difere do
   artigo der (SIM.de.demDifere).
   Substantivo trocado por pronome e possessivo + substantivo, fora das frases da fonte, são combinações MONTADAS PELO SITE com as tabelas,
   e a tela diz isso. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 34px/1.2 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const K4 = ["nom", "acc", "dat", "gen"], pick = (r, l) => l[Math.floor(r() * l.length)];

  /* ---------- núcleo ---------- */
  Z.prons = () => DE().PRONS;
  Z.PRON_TIPOS = [["pes", "pessoal"], ["poss", "possessivo"], ["refl", "reflexivo"], ["dem", "demonstrativo"], ["int", "interrogativo"], ["ind", "indefinido"]];
  Z.pronTipoNome = (t) => Z.PRON_TIPOS.find((x) => x[0] === t)[1];
  /* a coluna do pronome de 3ª pessoa que retoma um substantivo: masculino er (2), feminino sie (3), neutro es (4), plural sie (7) */
  Z.pronCol3 = (g, num) => (num === "pl" ? 7 : [2, 3, 4]["mfn".indexOf(g)]);
  Z.pronDe = (w, caso, num) => { const s = Z.sintagma("der", w, caso, num || "sg"); if (!s) return null; const col = Z.pronCol3(Z.pal(w).g, num || "sg"); return { col, f: Z.pronTab()[caso][col], sint: s.txt, caso, num: num || "sg" }; };
  Z.PRON3 = (casos) => [...new Set((casos || ["nom", "acc", "dat"]).flatMap((k) => [2, 3, 4, 7].map((i) => Z.pronTab()[k][i])))];
  /* possessivos: de quem é (coluna do pronome pessoal) → possessivo (tabela da Wikipedia) → forma (tabela do dicionário) */
  Z.possLista = () => Z.prons().poss;
  Z.possDe = (col) => Z.possLista().find((x) => x.col === col);
  Z.possIds = () => [...new Set(Z.possLista().map((x) => x.poss))];
  Z.possTab = (id) => (id === "Ihr" ? Z.prons().ihr : Z.det(id));
  Z.possForma = (id, caso, col) => Z.possTab(id).t[caso][col];
  Z.possVar = (id, caso, col) => (Z.possTab(id).var || {})[caso + "." + "mfnp"[col]] || [];
  Z.possDistintas = (id) => [...new Set(K4.flatMap((k) => Z.possTab(id).t[k]))];
  Z.possSintagma = (colDono, w, caso, num) => { const x = Z.possDe(colDono), n = Z.formaCaso(w, caso, num || "sg"); if (!x || !n) return null; const col = num === "pl" ? 3 : "mfn".indexOf(Z.pal(w).g), p = Z.possForma(x.poss, caso, col);
    return { dono: x.dono, id: x.poss, poss: p, nome: n.f, col, txt: p + " " + n.f, lac: "____ " + n.f, aceitas: n.todas.map((f) => p + " " + f) }; };
  /* a frase da fonte: "as terminações são idênticas às do artigo indefinido ein", medida contra as tabelas do dicionário */
  Z.possRegra = (id, caso, col) => id + (DE().ART.tab.termEin[caso][col] || "").replace(/^-/, "");
  Z.placarPoss = () => { const por = Z.possIds().map((id) => { let ok = 0, comVar = 0; const falhas = []; for (const k of K4) for (let i = 0; i < 4; i++) { const r = Z.possRegra(id, k, i), f = Z.possForma(id, k, i); if (r === f) { ok++; comVar++; } else { const v = Z.possVar(id, k, i).includes(r); if (v) comVar++; falhas.push({ caso: k, col: i, regra: r, dic: f, variante: v }); } } return { id, n: 16, ok, comVar, falhas }; });
    return { por, n: por.length * 16, ok: por.reduce((s, p) => s + p.ok, 0), comVar: por.reduce((s, p) => s + p.comVar, 0), inteiros: por.filter((p) => p.ok === 16).map((p) => p.id), erram: por.filter((p) => p.ok < 16).map((p) => p.id) }; };
  /* genitivo do pronome pessoal ao lado do possessivo (a fonte diz que um se forma do outro; o site só põe lado a lado) */
  Z.possGen = () => Z.possLista().map((x) => { const g = Z.pronTab().gen[x.col]; return { ...x, gen: g, igual: g === x.poss, semEr: g.replace(/er$/, "") === x.poss }; });
  /* reflexivos */
  Z.reflForma = (col, caso) => Z.prons().refl[caso][col];
  Z.REFL_OPS = () => [...new Set(["acc", "dat"].flatMap((k) => Z.prons().refl[k]).filter(Boolean))];
  Z.placarRefl = () => { const R = Z.prons().refl, T = Z.pronTab(), r = { n: 0, iguais: 0, sich: 0, semFonte: 0, dic: 0, lista: [] };
    for (const k of ["acc", "dat"]) for (let i = 0; i < 9; i++) { const f = R[k][i]; if (!f) { r.semFonte++; continue; } r.n++; if (f === T[k][i]) r.iguais++; if (f === "sich") r.sich++; if (R.dic[k][i]) r.dic++; else r.lista.push(f); } return r; };
  /* o pronome der contra o artigo der */
  Z.demForma = (caso, col) => Z.prons().dem.t[caso][col];
  Z.demDifere = () => { const l = []; for (const k of K4) for (let i = 0; i < 4; i++) if (Z.demForma(k, i) !== Z.detForma("der", k, i)) l.push({ caso: k, col: i, art: Z.detForma("der", k, i), pron: Z.demForma(k, i) }); return l; };
  /* frases das fontes */
  Z.pronFrases = (tipos) => Z.prons().frases.filter((f) => !tipos || f.p.some((p) => tipos.includes(p.tipo)));
  Z.pronItens = (tipos) => { const l = []; Z.prons().frases.forEach((f, fi) => f.p.forEach((p, pi) => { if (!tipos || tipos.includes(p.tipo)) l.push({ fi, pi }); })); return l; };
  Z.pronFraseHtml = (f, tam, so) => { let h = "", pos = 0; f.p.forEach((p, k) => { const on = so === undefined || so === null || so === k; h += esc(f.f.slice(pos, p.i)) + (on ? `<span style="color:var(--materia);border-bottom:3px solid var(--materia);padding-bottom:1px">${esc(p.t)}</span>` : esc(p.t)); pos = p.i + p.t.length; }); return `<span lang="de" style="font-size:${tam || 20}px;font-weight:600">${h + esc(f.f.slice(pos))}</span>`; };
  Z.pronPorque = (p) => { const T = Z.pronTab();
    if (p.tipo === "pes") return `${p.f} é o ${Z.casoNome(p.caso)} de ${T.nom[p.col]} (${T.cols[p.col][1]}), na tabela do dicionário`;
    if (p.tipo === "refl") return `${p.f} é o reflexivo de ${T.nom[p.col]} (${T.cols[p.col][1]}), no ${Z.casoNome(p.caso)}: o sujeito e o objeto são a mesma pessoa`;
    if (p.tipo === "poss") return `${p.f} é uma forma do possessivo ${p.id}, que diz de quem é: ${Z.possLista().filter((x) => x.poss === p.id).map((x) => x.pt).join("; ")}`;
    if (p.tipo === "dem") return `${p.f} é uma forma do pronome demonstrativo der (isto, isso, esse), que aponta para algo já dito ou mostrado`;
    if (p.tipo === "int") return `${p.f} é um interrogativo${p.id === "welcher" ? " (forma de welcher, qual)" : ` (forma de ${p.id}, ${Z.prons().int[p.id].pt})`}: faz a pergunta`;
    return `${p.f} é um indefinido (${Z.prons().ind.find((x) => x.w === p.f).pt}): não diz quem nem o quê`; };

  /* ---------- laboratórios ---------- */
  const NOMES_T = () => Z.nomesDecl().filter((w) => "mfn".includes(Z.pal(w).g));
  const sortNome = (r, casos, pl) => { const L = NOMES_T(); for (let t = 0; t < 200; t++) { const w = pick(r, L), caso = pick(r, casos), num = pl && r() < 0.25 ? "pl" : "sg"; if (Z.sintagma("der", w, caso, num) && !Z.genConflito(w, caso)) return { w, caso, num }; } return { w: "Hund", caso: "acc", num: "sg" }; };
  const pt1 = (w) => Z.pal(w).pt.split(/[,;(]/)[0].trim();

  /* nome: "Troque o substantivo pelo pronome" · matéria: Alemão · tema: DG08 */
  SIM.dePronTroca = (el, F) => { const CS = ["nom", "acc", "dat"]; let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.pronDe(it.w, it.caso, it.num);
    const prox = () => { it = sortNome(r, CS, true); res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (f === certa().f) certos++; desenha(); };
    const desenha = () => { const c = certa(), g = Z.pal(it.w).g, T = Z.pronTab();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(c.sint)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(pt1(it.w))} · ${Z.casoNome(it.caso)} · ${it.num === "pl" ? "plural" : Z.GEN[g]}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que pronome fica no lugar destas palavras?</p>` : fb(res === c.f, `<span lang="de">${esc(c.sint)} → ${esc(c.f)}</span>`) + `<p style="text-align:center;margin:4px 0">${it.num === "pl" ? "Plural" : `${esc(Z.derDieDas(it.w))} é ${Z.GEN[g]}`}: o pronome é ${esc(T.nom[c.col])}; no ${Z.casoNome(it.caso)}, ${esc(c.f)}. O pronome copia o gênero, o número e o caso do substantivo, mesmo quando é uma coisa.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.PRON3(CS).map((f) => `<button class="bt" lang="de" data-o="${f}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:66px;${res !== null && f === c.f ? "border-color:var(--ok)" : ""}">${f}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Artigo e substantivo vêm das tabelas do dicionário; o pronome, da tabela do verbete ich. A troca é montada pelo site.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePronTroca._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (w, caso, num) => { it = { w, caso, num: num || "sg" }; res = null; desenha(); }, responde, est: () => ({ ...it, f: certa().f, col: certa().col, sint: certa().sint, res, certos, feitos }) }; prox(); };

  /* nome: "De quem é? Monte o possessivo" · matéria: Alemão · tema: DG08 */
  SIM.dePossMonta = (el, F) => { const NS = ["Hund", "Katze", "Haus", "Buch", "Freund", "Schwester"].filter((w) => Z.pal(w) && Z.formaCaso(w, "nom", "sg")); let dono = 0, w = NS[0], caso = "nom", num = "sg";
    const T = Z.pronTab();
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">de quem é</p><div class="bts">${botoes(T.cols.map((c, i) => [i, `<span lang="de">${c[0]}</span>${i === 3 ? " (ela)" : i === 7 ? " (eles)" : ""}`]), "d", dono)}</div></div></div>
      <div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">a coisa</p><div class="bts">${botoes(NS.map((n) => [n, `<span lang="de">${Z.derDieDas(n)}</span>`]), "w", w)}</div></div><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">caso</p><div class="bts">${botoes(Z.CASOS, "k", caso)}</div></div><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">número</p><div class="bts">${botoes([["sg", "singular"], ["pl", "plural"]], "n", num)}</div></div></div>
      <div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const s = Z.possSintagma(dono, w, caso, num), x = Z.possDe(dono), g = Z.pal(w).g, fim = s ? s.poss.slice(x.poss.length) : "", reg = s ? Z.possRegra(x.poss, caso, s.col) : "";
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${s ? `<p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(s.poss.startsWith(x.poss) ? x.poss : s.poss)}${s.poss.startsWith(x.poss) ? `<span style="color:var(--materia)">${esc(fim)}</span>` : ""} ${esc(s.nome)}</span></p>
        <p style="text-align:center;margin:4px 0">(i) Dono: <b lang="de">${esc(x.dono)}</b> (${T.cols[dono][1]}). Na tabela da fonte, o possessivo é <b lang="de">${esc(x.poss)}</b> (${x.pt}).</p>
        <p style="text-align:center;margin:4px 0">(ii) A coisa: ${esc(Z.derDieDas(w))} (${esc(pt1(w))}), ${num === "pl" ? "no plural" : Z.GEN[g]}, no ${Z.casoNome(caso)}. A terminação segue a COISA, não o dono.</p>
        <p style="text-align:center;margin:4px 0">(iii) Na tabela do dicionário para ${esc(x.poss)}: <b lang="de">${esc(s.poss)}</b>${fim ? "" : " (sem terminação)"}. ${reg === s.poss ? "É o que a regra \"possessivo + terminação de ein\" daria." : `A regra "possessivo + terminação de ein" daria ${esc(reg)}${Z.possVar(x.poss, caso, s.col).includes(reg) ? ", que o dicionário também aceita" : ""}: a fonte avisa que euer perde o e.`}</p>` : `<p style="text-align:center">O dicionário não dá esta forma.</p>`}</div>`;
      const p = Z.placarPoss(); q("[data-v=st]").textContent = `"Possessivo + terminação de ein" contra as tabelas do dicionário: ${p.ok} de ${p.n} casas (${p.inteiros.join(", ")} inteiros; erra em ${p.erram.join(", ") || "nenhum"}); contando as variantes que o dicionário aceita, ${p.comVar}. Contado agora. Possessivo + substantivo é combinação montada pelo site.`; };
    liga(el, "d", (v) => { dono = +v; desenha(); }); liga(el, "w", (v) => { w = v; desenha(); }); liga(el, "k", (v) => { caso = v; desenha(); }); liga(el, "n", (v) => { num = v; desenha(); });
    SIM.dePossMonta._ult = { poe: (d, w2, k, n) => { dono = d; w = w2; caso = k; num = n || "sg"; desenha(); }, nomes: NS, est: () => { const s = Z.possSintagma(dono, w, caso, num); return { dono, w, caso, num, txt: s && s.txt, poss: s && s.poss, id: s && s.id }; } }; desenha(); };

  /* nome: "Qual é a forma do possessivo?" · matéria: Alemão · tema: DG08 */
  SIM.dePossQuiz = (el, F) => { let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.possSintagma(it.dono, it.w, it.caso, it.num), T = Z.pronTab();
    const prox = () => { const n = sortNome(r, K4, true); it = { dono: Math.floor(r() * 9), ...n }; res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (f === certa().poss) certos++; desenha(); };
    const desenha = () => { const c = certa(), g = Z.pal(it.w).g;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(res === null ? c.lac : c.txt)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">dono: <b lang="de">${esc(c.dono)}</b> (${T.cols[it.dono][1]}) · ${esc(pt1(it.w))} · ${Z.casoNome(it.caso)} · ${it.num === "pl" ? "plural" : Z.GEN[g]}</p>
        ${res === null ? "" : fb(res === c.poss, `<span lang="de">${esc(c.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">Dono ${esc(c.dono)}: possessivo ${esc(c.id)}. ${it.num === "pl" ? "Plural" : `${esc(Z.derDieDas(it.w))} é ${Z.GEN[g]}`}, ${Z.casoNome(it.caso)}: na tabela do dicionário, ${esc(c.poss)}.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.possDistintas(c.id).map((f) => `<button class="bt" lang="de" data-o="${f}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:80px;${res !== null && f === c.poss ? "border-color:var(--ok)" : ""}">${f}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. O possessivo de cada pessoa vem da tabela da Wikipedia; as formas, das tabelas do dicionário. A combinação é montada pelo site.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePossQuiz._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (dono, w, caso, num) => { it = { dono, w, caso, num: num || "sg" }; res = null; desenha(); }, responde, est: () => ({ ...it, poss: certa().poss, id: certa().id, txt: certa().txt, ops: Z.possDistintas(certa().id), res, certos, feitos }) }; prox(); };

  /* nome: "Reflexivo: mich, dich ou sich?" · matéria: Alemão · tema: DG08 */
  SIM.deReflLab = (el, F) => { let r = rng(1), it = null, res = null, certos = 0, feitos = 0; const T = Z.pronTab(), R = Z.prons().refl, COLS = [0, 1, 2, 3, 4, 5, 6, 7];
    el.insertAdjacentHTML("beforeend", `<div data-v="tb" style="overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { it = { col: pick(r, COLS), caso: pick(r, ["acc", "dat"]) }; res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (f === Z.reflForma(it.col, it.caso)) certos++; desenha(); };
    const desenha = () => { const c = Z.reflForma(it.col, it.caso), pl = Z.placarRefl();
      q("[data-v=tb]").innerHTML = `<table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th></th>${T.cols.map((x, i) => `<th lang="de">${x[0]}${i === 3 ? "<br><small>ela</small>" : i === 7 ? "<br><small>eles</small>" : ""}</th>`).join("")}</tr></thead><tbody>${["acc", "dat"].map((k) => `<tr><th style="text-align:left">pessoal, ${Z.casoNome(k)}</th>${T.cols.map((x, i) => `<td lang="de" style="color:var(--ink2)">${esc(T[k][i])}</td>`).join("")}</tr><tr><th style="text-align:left">reflexivo, ${Z.casoNome(k)}</th>${T.cols.map((x, i) => { const f = R[k][i], esconde = res === null && it.col === i && it.caso === k; return `<td lang="de" style="font-weight:700;${f && f !== T[k][i] ? "color:var(--warn)" : ""}">${esconde ? "?" : f ? esc(f) : "<small>a fonte não diz</small>"}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0">Sujeito <b lang="de" style="font-size:22px">${esc(T.nom[it.col])}</b> (${T.cols[it.col][1]}): qual é o reflexivo no <b>${Z.casoNome(it.caso)}</b>?</p>${res === null ? "" : fb(res === c, `<span lang="de">${esc(T.nom[it.col])} → ${esc(c)}</span>`) + `<p style="text-align:center;margin:4px 0">${c === "sich" ? "Terceira pessoa: o reflexivo é sich, no acusativo e no dativo, no singular e no plural." : `Primeira ou segunda pessoa: o reflexivo é o próprio pronome pessoal no ${Z.casoNome(it.caso)}.`}</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.REFL_OPS().map((f) => `<button class="bt" lang="de" data-o="${f}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:66px;${res !== null && f === c ? "border-color:var(--ok)" : ""}">${f}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Das ${pl.n} casas da tabela, ${pl.iguais} são iguais ao pronome pessoal e ${pl.sich} são sich (em cor: as que diferem). Contado agora. A tabela é montada pelo site com as duas frases da fonte; para o Sie de cortesia, as fontes baixadas não dizem o reflexivo.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deReflLab._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (col, caso) => { it = { col, caso }; res = null; desenha(); }, responde, est: () => ({ ...it, f: Z.reflForma(it.col, it.caso), res, certos, feitos }) }; prox(); };

  /* nome: "Nas frases da fonte: que pronome é este?" · matéria: Alemão · tema: DG08 */
  SIM.dePronFrase = (el, F) => { const FS = Z.prons().frases, IT = Z.pronItens(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), at = () => ({ f: FS[IT[k].fi], p: FS[IT[k].fi].p[IT[k].pi] });
    /* sorteia primeiro o tipo, para os seis grupos aparecerem com a mesma frequência (os pessoais são a maioria das marcas) */
    const prox = () => { const t = pick(r, Z.PRON_TIPOS)[0], l = IT.map((x, i) => i).filter((i) => FS[IT[i].fi].p[IT[i].pi].tipo === t && i !== k); k = pick(r, l); res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === at().p.tipo) certos++; desenha(); };
    const desenha = () => { const { f, p } = at();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.pronFraseHtml(f, 24, IT[k].pi)}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">A palavra em cor é um pronome de que grupo?</p>` : fb(res === p.tipo, Z.pronTipoNome(p.tipo)) + `<p style="text-align:center;margin:4px 0">${esc(Z.pronPorque(p))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.PRON_TIPOS.map(([v, nome]) => `<button class="bt" data-o="${v}" ${res !== null ? "disabled" : ""} style="${res !== null && v === p.tipo ? "border-color:var(--ok)" : ""}">${nome}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes, com ${IT.length} pronomes marcados; o gerador conferiu cada um contra as tabelas.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePronFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => IT.length, est: () => ({ f: at().f.f, t: at().p.t, tipo: at().p.tipo, res, certos, feitos }) }; desenha(); };

  /* nome: "O artigo der e o pronome der: onde diferem" · matéria: Alemão · tema: DG08 */
  SIM.deDemTabela = (el, F) => { let modo = "der";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["der", "artigo der × pronome der"], ["wer", "wer e was"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const dif = Z.demDifere(), I = Z.prons().int, v = Z.prons().dem.var || {};
      if (modo === "der") { const tab = (titulo, forma, marca) => `<div><p style="text-align:center;margin:4px 0;font-weight:700">${titulo}</p><table class="tb" style="margin:4px auto;text-align:center"><thead><tr><th></th>${Z.COLS.map((c) => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>${K4.map((k) => `<tr><th style="text-align:left">${Z.casoNome(k)}</th>${[0, 1, 2, 3].map((i) => `<td lang="de" style="font-size:17px;${marca && dif.some((d) => d.caso === k && d.col === i) ? "color:var(--warn);font-weight:700" : ""}">${esc(forma(k, i))}${marca && v[k + "." + "mfnp"[i]] ? ` <small>(${esc(v[k + "." + "mfnp"[i]].join(", "))})</small>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        q("[data-v=lt]").innerHTML = `<div style="width:100%;display:flex;gap:24px;justify-content:center;flex-wrap:wrap">${tab("o artigo (com substantivo)", (k, i) => Z.detForma("der", k, i), false)}${tab("o pronome (sozinho)", Z.demForma, true)}</div>`;
        q("[data-v=st]").textContent = `Das 16 casas, o pronome difere do artigo em ${dif.length}: ${dif.map((d) => `${Z.casoNome(d.caso)} ${Z.COLS[d.col][1]} (${d.art} → ${d.pron})`).join(", ")}. Contado agora: tabela da Wikipedia contra a do dicionário. É a mesma tabela do pronome relativo.`; }
      else { q("[data-v=lt]").innerHTML = `<div style="width:100%"><table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th></th>${Object.keys(I).map((id) => `<th lang="de" style="font-size:17px">${id}<br><small>${I[id].pt}</small></th>`).join("")}</tr></thead><tbody>${K4.map((k) => `<tr><th style="text-align:left">${Z.casoNome(k)}</th>${Object.keys(I).map((id) => `<td lang="de" style="font-size:18px;font-weight:700">${I[id][k] ? esc(I[id][k]) : "<small style=\"font-weight:400\">sem verbete</small>"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        q("[data-v=st]").textContent = `Cada forma vem da definição do seu verbete no dicionário ("accusative of wer", "dative of wer", "genitive of wer", "genitive of was"). Para o acusativo e o dativo de was, os verbetes baixados não dão forma. Compare wer, wen, wem com der, den, dem.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deDemTabela._ult = { modo: (m) => { modo = m; desenha(); }, est: () => ({ modo, dif: Z.demDifere() }) }; desenha(); };

  /* nome: "Escreva o pronome" · matéria: Alemão · tema: DG08 */
  SIM.dePronEscreve = (el, F) => { const MS = [["pes", "pessoal"], ["poss", "possessivo"], ["refl", "reflexivo"]]; let modo = "pes", r = rng(1), it = null, res = null, certos = 0, feitos = 0; const T = Z.pronTab();
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:240px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const sorteia = () => { if (modo === "pes") return { modo, col: Math.floor(r() * 9), caso: pick(r, ["acc", "dat"]) }; if (modo === "refl") return { modo, col: Math.floor(r() * 8), caso: pick(r, ["acc", "dat"]) }; return { modo, dono: Math.floor(r() * 9), ...sortNome(r, K4, false) }; };
    const certa = () => (it.modo === "pes" ? [T[it.caso][it.col]] : it.modo === "refl" ? [Z.reflForma(it.col, it.caso)] : (() => { const s = Z.possSintagma(it.dono, it.w, it.caso, it.num); return [s.poss].concat(Z.possVar(s.id, it.caso, s.col)); })());
    const pede = () => (it.modo === "poss" ? (() => { const s = Z.possSintagma(it.dono, it.w, it.caso, it.num); return `<p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(res === null ? s.lac : s.txt)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">dono: <b lang="de">${esc(s.dono)}</b> (${T.cols[it.dono][1]}) · ${esc(Z.derDieDas(it.w))} · ${Z.casoNome(it.caso)}</p>`; })()
      : `<p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(T.nom[it.col])}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${T.cols[it.col][1]} · escreva o ${it.modo === "refl" ? "reflexivo" : "pronome"} no <b>${Z.casoNome(it.caso)}</b></p>`);
    const prox = () => { it = sorteia(); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${pede()}${res === null ? "" : fb(res, `<span lang="de">${esc(certa().join(" ou "))}</span>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. As maiúsculas contam (Sie, Ihnen e Ihr de cortesia levam maiúscula). As respostas são as casas das tabelas das fontes.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.dePronEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); prox(); }, poe: (x) => { it = { modo, ...x }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, certa: certa(), res, certos, feitos }) }; prox(); };
})();
