/* Japonês · forma -te (JG12).
   Tudo sai de SIM.JA.TE (GERADO), tirado da seção Gerund da "Japanese conjugation (ren'yōkei base)": a tabela do gerúndio
   (27 verbos, os mesmos da tabela do perfectivo do JG10, e as linhas de adjetivo), as frases de exemplo com a função que a fonte
   dá e a tabela dos verbos auxiliares (subsidiaries), da qual o site escolheu 12.
   Do site, e medido contra a tabela (o placar é calculado na hora): a regra "forma -te = forma do passado com た trocado por て
   (だ por で)", aplicada à regra do passado do JG10 (com a exceção de 行く); e, nos adjetivos, "tira o い e junta くて". */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;

  Z.teTab = () => J().TE.verbos;
  Z.teVerbo = (k) => Z.teTab().find((x) => x.k === k) || null;
  Z.teDoTa = (k, r) => { if (/た$/.test(k) && /ta$/.test(r)) return { k: k.slice(0, -1) + "て", r: r.slice(0, -2) + "te" }; if (/だ$/.test(k) && /da$/.test(r)) return { k: k.slice(0, -1) + "で", r: r.slice(0, -2) + "de" }; return null; };
  /* regra do site: a do passado (JG10) e depois た → て, だ → で */
  Z.teRegra = (x, o) => { const g = Z.paTaRegra(x, o); if (!g) return null; const t = Z.teDoTa(g.k, g.r); if (!t) return null;
    return { k: t.k, r: t.r, ta: g, passos: g.passos.slice(0, -1).concat([`junta ${t.k.endsWith("で") ? "で (de)" : "て (te)"}, no lugar do ${g.k.endsWith("だ") ? "だ" : "た"} do passado`]), exc: g.exc }; };
  Z.teBate = (x, o) => { const g = Z.teRegra(x, o); if (!g) return null; if (g.k === x.f.k && x.f.rs.includes(g.r)) return "pri";
    return x.var.some((v) => v.k === g.k && v.r.split("/").includes(g.r)) ? "var" : "nao"; };
  Z.placarTe = (o) => { const p = { total: 0, pri: 0, var: 0, nao: [], irreg: [], varLista: [] };
    Z.teTab().forEach((x) => { const b = Z.teBate(x, o); if (b === null) { p.irreg.push(x.k); return; } p.total++; if (b === "pri") p.pri++; else if (b === "var") { p.var++; p.varLista.push(x.k); } else p.nao.push(x.k); }); return p; };
  /* as duas tabelas da fonte, lado a lado: a forma da frente do gerúndio é a forma da frente do perfectivo com た → て? (sem regra nenhuma) */
  Z.placarTeTa = () => { const p = { total: 0, bate: 0, foge: [] }; Z.teTab().forEach((x) => { const y = Z.paTab("ta").find((z) => z.k === x.k); if (!y) return; p.total++;
    const t = Z.teDoTa(y.f.k, y.f.r); if (t && t.k === x.f.k && t.r === x.f.r) p.bate++; else p.foge.push(x.k); }); return p; };
  /* adjetivos: tira o い e junta くて (frase da fonte: "Adjectival gerunds end in -kute") */
  Z.teAdjRegra = (a) => { if (!a.k.endsWith("い")) return null; const r = a.r.endsWith("ii") && a.k.endsWith("いい") ? a.r.slice(0, -2) + "yo" : a.r.slice(0, -1); return { k: a.k.slice(0, -1) + "くて", r: r + "kute" }; };
  Z.placarTeAdj = () => { const p = { total: 0, bate: 0, foge: [] }; J().TE.adj.forEach((a) => { p.total++; const g = Z.teAdjRegra(a); if (g && g.k === a.f.k && g.r === a.f.r) p.bate++; else p.foge.push(a.k); }); return p; };
  /* opções erradas: a forma do passado, a continuativa + て, a mudança de som de outra linha */
  Z.teErradas = (x) => { const out = [], g = Z.teRegra(x) || { k: x.f.k, r: x.f.r }, ok = [x.f.k].concat(x.var.map((v) => v.k));
    const poe = (k, r) => { if (k && !ok.includes(k) && !out.some((y) => y.k === k)) out.push({ k, r }); };
    const ta = Z.paTab("ta").find((z) => z.k === x.k); if (ta) poe(ta.f.k, ta.f.r);
    const base = x.k.slice(0, -1), r0 = x.r.replace(/ū$/, "uu"), ult = Z.romaji(x.k.slice(-1)) || "", rb = r0.endsWith(ult) ? r0.slice(0, -ult.length) : null;
    const com = (suf) => { const t = Z.romaji(suf); return rb === null || !t ? null : rb + t; };
    const so = (suf) => { const r = com(suf); if (r) poe(base + suf, r); };
    if (x.grupo === "godan") { const i = Z.vbKana(x.k.slice(-1), "i"); if (i) so(i.h + "て"); ["って", "んで", "いて", "して"].forEach(so); }
    else { const r2 = x.r.slice(0, -2); poe(x.k + "て", x.r + "te"); ["って", "んで", "た"].forEach((suf) => poe(base + suf, r2 + Z.romaji(suf))); }
    return out.filter((y) => y.k !== g.k); };
  Z.teSorteaveis = () => Z.teTab().filter((x) => !Z.paIrreg(x) && Z.teBate(x) === "pri" && Z.teErradas(x).length >= 3);
  Z.teFrases = () => J().TE.frases;
  Z.teSubs = () => J().TE.subs;
  Z.teSub = (k) => Z.teSubs().find((s) => s.k === k) || null;
  Z.teSubFrases = () => Z.teSubs().flatMap((s) => s.frases.map((f) => Object.assign({ sub: s.k }, f)));
  Z.teFraseHtml = (f, tam) => { let j = f.jp; f.bjp.forEach((b) => { j = j.replace(b, `<b style="color:var(--materia)">${b}</b>`); }); return jp(j, tam || 22); };
  Z.teFuncoes = () => [...new Set(Z.teFrases().map((f) => f.fnpt))];

  /* nome: "Do passado à forma -te, contra a tabela da fonte" · matéria: Japonês · tema: JG12 */
  SIM.jaTeRegra = (el, F) => { const L = Z.teTab(); let sel = L.findIndex((x) => x.k === "書く"), semExc = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="exc" aria-pressed="false">sem a exceção de 行く</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const x = L[sel], g = Z.teRegra(x, { semExc }); return { k: x.k, regra: g ? g.k : null, regraR: g ? g.r : null, fonte: x.f.k, bate: Z.teBate(x, { semExc }), placar: Z.placarTe({ semExc }), semExc }; };
    const desenha = () => { const x = L[sel], g = Z.teRegra(x, { semExc }), b = Z.teBate(x, { semExc }), p = Z.placarTe({ semExc }), pt = Z.placarTeTa();
      q("[data-v=vs]").innerHTML = L.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      q("[data-v=pal]").innerHTML = `${jp(x.k, 30)} <i>${x.rs.join(" / ")}</i> · ${x.pt} · ${Z.VB_CURTO[x.grupo]}<br>` + (g ? `<p>passado pela regra: ${jp(g.ta.k)} <i>${g.ta.r}</i> → forma -te pela regra: <b>${jp(g.k, 26)}</b> <i>${g.r}</i></p><p><small>${g.passos.join(" · ")}</small></p>`
        : `<p>irregular: a forma vem da tabela, sem regra</p>`) + `<p>tabela da fonte: ${jp(x.f.k, 24)} <i>${x.f.rs.join(" / ")}</i> <small lang="en">"${x.f.en}"</small>${x.var.length ? `<br><small>outras formas na mesma linha: ${x.var.map((v) => `${jp(v.k, 16)} <i>${v.r}</i>`).join(", ")}</small>` : ""}</p>`;
      q("[data-v=lt]").innerHTML = vis("este verbo", b === null ? "da tabela" : b === "pri" ? "bate" : b === "var" ? "outra forma da linha" : "não bate") + vis("forma da frente", `${p.pri} de ${p.total}`) + vis("outra forma da linha", p.var) + vis("passado da fonte com た → て", `${pt.bate} de ${pt.total}`);
      q("[data-v=st]").innerHTML = semExc ? "Sem a exceção, 行く segue a tabela das mudanças de som e a regra erra." : "A regra é a do passado (JG10) com た trocado por て e だ por で; a última medida compara só as duas tabelas da fonte, sem regra nenhuma."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } else if (t.dataset.a === "exc") { semExc = !semExc; t.setAttribute("aria-pressed", String(semExc)); desenha(); } });
    SIM.jaTeRegra._ult = { est, poe: (k) => { const i = L.findIndex((x) => x.k === k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* treino de escolha: devolve o motor comum de perguntas (uma certa, três erradas, placar da sessão, semente) */
  const quiz = (el, P, monta, nome) => { let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ops" style="justify-content:center;flex-wrap:wrap"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="prox">outra pergunta</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s); let cur = null;
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = cur.pal; q("[data-v=ops]").innerHTML = ops.map((o, i) => `<button class="bt" data-o="${i}"${feito ? " disabled" : ""}>${o.h}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("perguntas possíveis", P.length); q("[data-v=st]").innerHTML = msg || cur.dica; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k && P.length > 1); k = n; feito = false; cur = monta(P[k], rnd); ops = emb([cur.certa].concat(emb(cur.erradas, rnd).slice(0, 3)), rnd); desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const ok = ops[i] === cur.certa; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${cur.porque}`); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.o !== undefined) responde(+t.dataset.o); else if (t.dataset.a === "prox") nova(); });
    SIM[nome]._ult = { est: () => ({ id: cur.id, certa: cur.certa.v, ops: ops.map((o) => o.v), feito, certas, total, n: P.length }), nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
  Z.quiz = quiz;

  /* nome: "Qual é a forma -te?" · matéria: Japonês · tema: JG12 */
  SIM.jaTeQuiz = (el, F) => { const P = Z.teSorteaveis();
    quiz(el, P, (x) => ({ id: x.k, pal: `${jp(x.k, 34)} <i>${x.rs.join(" / ")}</i> · ${x.pt} · ${Z.VB_CURTO[x.grupo]}<br><small>Qual é a forma -te que a tabela da fonte escreve?</small>`,
      certa: { v: x.f.k, h: `${jp(x.f.k, 18)} <i>${x.f.r}</i>` }, erradas: Z.teErradas(x).map((y) => ({ v: y.k, h: `${jp(y.k, 18)} <i>${y.r}</i>` })),
      dica: "Faça o passado de cabeça e troque た por て (だ por で).", porque: `${jp(x.f.k)} <i>${x.f.r}</i>. ${Z.teRegra(x).passos.join("; ")}.` }), "jaTeQuiz"); };

  /* nome: "Que função tem a forma -te nesta frase?" · matéria: Japonês · tema: JG12 */
  SIM.jaTeFuncao = (el, F) => { const P = Z.teFrases(), FN = Z.teFuncoes();
    quiz(el, P, (f) => ({ id: f.jp, pal: `<p>${Z.teFraseHtml(f, 22)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small></p><small>Que função a fonte dá à forma -te desta frase?</small>`,
      certa: { v: f.fnpt, h: f.fnpt }, erradas: FN.filter((n) => n !== f.fnpt).map((n) => ({ v: n, h: n })),
      dica: "A fonte avisa que os sentidos não são tão separados assim: aqui vale a classificação que ela deu a esta frase.", porque: `A fonte classifica esta frase como "${f.fn}".` }), "jaTeFuncao"); };

  /* nome: "Os verbos auxiliares depois da forma -te" · matéria: Japonês · tema: JG12 */
  SIM.jaTeAux = (el, F) => { const S = Z.teSubs(); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ss" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const s = S[sel];
      q("[data-v=ss]").innerHTML = S.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(s.k, 30)} <i>${s.r}</i><br>de ${jp(s.orig, 18)} (<i>${s.origR}</i>${s.origEn ? `, <span lang="en">"${s.origEn}"</span>` : ""}) · <b>${s.pt}</b> <small>(resumo do site)</small></p>` +
        s.frases.map((f) => `<p>${Z.teFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small><br><small>Função, segundo a fonte: <b>${f.fnpt}</b>.</small></p>`).join("");
      q("[data-v=lt]").innerHTML = vis("frases da fonte com este auxiliar", s.n) + vis("escolhidas pelo site", s.frases.length) + vis("auxiliares na tabela da fonte", J().TE.nSubs);
      q("[data-v=st]").innerHTML = "O auxiliar vem logo depois da forma -te e se escreve em hiragana."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaTeAux._ult = { est: () => ({ k: S[sel].k, n: S[sel].frases.length }), poe: (k) => { const i = S.findIndex((s) => s.k === k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* nome: "Que auxiliar está nesta frase?" · matéria: Japonês · tema: JG12 */
  SIM.jaTeAuxQuiz = (el, F) => { const P = Z.teSubFrases(), S = Z.teSubs();
    quiz(el, P, (f) => ({ id: f.jp, pal: `<p>${Z.teFraseHtml(f, 22)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small></p><small>Que verbo auxiliar está no trecho marcado?</small>`,
      certa: { v: f.sub, h: `${jp(f.sub, 18)} · ${Z.teSub(f.sub).pt}` }, erradas: S.filter((s) => s.k !== f.sub).map((s) => ({ v: s.k, h: `${jp(s.k, 18)} · ${s.pt}` })),
      dica: "Olhe o que vem depois do て ou do で; nas contrações (ちゃう, じゃう) ele está escondido.", porque: `A fonte põe esta frase na linha de ${jp(f.sub)}: "${f.fn}".` }), "jaTeAuxQuiz"); };
})();
