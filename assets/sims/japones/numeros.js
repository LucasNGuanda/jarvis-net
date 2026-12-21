/* Japonês · numerais e contadores (JG14).
   Tudo sai de SIM.JA.NUMS (GERADO), tirado de "Japanese numerals" (tabela dos números com as leituras on, kun e a preferida;
   centenas e milhares; exemplos de números compostos) e "Japanese counter word" (números tradicionais, contadores comuns por
   categoria, tabela das mudanças de som, tabela das exceções, frases de exemplo).
   Do site, e medido (os placares são calculados na hora):
   - o leitor de números de 1 a 999.999.999.999 (do maior para o menor, zeros subentendidos, ichi antes de man e, quando sen vem
     colado num 万 ou 億, issen: frases da fonte); centenas e milhares vêm da tabela da fonte, ou, com { soRegra: true }, da regra
     das mudanças de som aplicada a 百 e 千 como contadores;
   - a regra "número + contador": a forma da tabela das mudanças de som quando a linha do número e a coluna da primeira consoante
     do contador têm forma; senão, número + contador sem mudança. Medida contra as células preenchidas
     da tabela das exceções (colunas 分, 百, 千, 歳, 階), as tabelas de centenas e milhares e os exemplos 一回 e 六匹. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const N = () => J().NUMS;
  const sem = (r) => String(r).replace(/[-\s]/g, "");

  /* leitura preferida de 1 a 10 e das potências (tabela da fonte) */
  Z.nmLinha = (n) => N().tab.find((x) => x.n === n) || null;
  Z.nmPref = (n) => { const x = Z.nmLinha(n); return x ? { k: x.pref.k, r: sem(x.pref.r), kj: x.k[0] } : null; };
  Z.NM_DIG = "〇一二三四五六七八九";
  /* número (1 a 10, 100, 1000, 10000 ou "何") na forma que entra antes do contador */
  Z.nmAntes = (n) => (n === "何" ? { k: "なん", r: "nan", kj: "何" } : Z.nmPref(n));

  /* coluna da tabela das mudanças de som pela primeira consoante do contador */
  Z.ctCol = (r) => { if (/^ch|^ts/.test(r)) return "t"; if (/^sh/.test(r)) return "s"; const c = r[0]; return "kstfhpw".includes(c) ? c : null; };
  Z.ctLinhaEuf = (n) => N().euf.find((e) => e.num === String(n)) || null;
  const KS = () => J().KANA.filter((x) => x.h.length === 1);
  /* troca a primeira letra do contador pela linha da última letra do prefixo (ex.: は + ぱ → ぱ; ひゃ + ぱ → ぴゃ) */
  Z.ctKana = (prefKana, contKana) => { const u = KS().find((x) => x.h === prefKana.slice(-1)), c = KS().find((x) => x.h === contKana[0]);
    if (!u || !c) return null; const t = KS().find((x) => x.tipo === u.tipo && x.lin === u.lin && x.col === c.col); return t ? prefKana.slice(0, -1) + t.h + contKana.slice(1) : null; };
  /* a regra: lista de formas { k, r, via } */
  Z.ctLe = (n, cont, o) => { o = o || {}; const a = Z.nmAntes(n); if (!a) return []; const simples = [{ k: a.k + cont.k, r: a.r + cont.r, via: "simples" }];
    if (o.semTabela) return simples; const col = Z.ctCol(cont.r), lin = Z.ctLinhaEuf(n); if (!col || !lin || !lin.cols[col].length) return simples;
    return lin.cols[col].map((p) => ({ k: Z.ctKana(p.kana, cont.k), r: /^ch/.test(cont.r) ? p.r.slice(0, -1) + cont.r : p.r + cont.r.slice(1), via: "tabela", pref: p.r })); };
  Z.ctAceita = (formas, r) => formas.some((f) => f.r === sem(r));
  /* os casos da fonte para medir a regra */
  Z.CT_COL = { fun: { k: "ふん", r: "fun", kj: "分" }, hyaku: { k: "ひゃく", r: "hyaku", kj: "百" }, sen: { k: "せん", r: "sen", kj: "千" }, sai: { k: "さい", r: "sai", kj: "歳" }, kai: { k: "かい", r: "kai", kj: "階" } };
  Z.ctNum = (s) => (s === "何" ? "何" : +s);
  Z.ctCasos = () => { const out = [], vist = {}; const poe = (n, c, r, onde) => { const ch = n + "|" + c.r + "|" + sem(r); if (vist[ch]) return; vist[ch] = 1; out.push({ n, cont: c, r: sem(r), onde }); };
    N().exc.forEach((l) => { const n = Z.ctNum(l.num); if (!(n === "何" || n <= 10)) return; Object.keys(Z.CT_COL).forEach((col) => { if (l.c[col]) poe(n, Z.CT_COL[col], l.c[col], "tabela das exceções"); }); });
    ["100", "1000"].forEach((lin) => N().mult[lin].forEach((cel, i) => { if (i === 0) return; cel.forEach((x) => poe(i + 1, Z.CT_COL[lin === "100" ? "hyaku" : "sen"], x.r, "tabela das centenas e milhares")); }));
    poe(1, { k: "かい", r: "kai", kj: "回" }, "ikkai", "frase da fonte"); poe(6, { k: "ひき", r: "hiki", kj: "匹" }, "roppiki", "frase da fonte"); return out; };
  Z.placarCt = (o) => { const p = { total: 0, bate: 0, foge: [] }; Z.ctCasos().forEach((c) => { p.total++; if (Z.ctAceita(Z.ctLe(c.n, c.cont, o), c.r)) p.bate++; else p.foge.push(`${c.n === "何" ? "何" : c.n}${c.cont.kj} ${c.r}`); }); return p; };

  /* leitor de números (até 999.999.999.999) */
  const UN = [null, "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const parte = (kj, k, r, de) => ({ kj, k, r, de });
  const centMil = (d, qual, o) => { const lin = qual === "100" ? "hyaku" : "sen", c = Z.CT_COL[lin];
    if (o.soRegra) { const f = Z.ctLe(d, c)[0]; return parte(UN[d] + c.kj, f.k, f.r, f.via === "tabela" ? "regra (tabela das mudanças)" : "regra (sem mudança)"); }
    const x = N().mult[qual][d - 1][0]; return parte(UN[d] + c.kj, x.k, x.r, "tabela da fonte"); };
  const grupo = (g, antesDePotencia, o) => { const P = [], t = Math.floor(g / 1000), h = Math.floor(g / 100) % 10, d = Math.floor(g / 10) % 10, u = g % 10;
    if (t === 1) P.push(antesDePotencia && !h && !d && !u ? parte("一千", "いっせん", "issen", "frase da fonte (issen antes de 万)") : parte("千", "せん", "sen", "tabela da fonte"));
    else if (t > 1) P.push(centMil(t, "1000", o));
    if (h === 1) P.push(parte("百", "ひゃく", "hyaku", "tabela da fonte")); else if (h > 1) P.push(centMil(h, "100", o));
    if (d === 1) P.push(parte("十", "じゅう", "jū", "tabela da fonte")); else if (d > 1) { const a = Z.nmPref(d); P.push(parte(UN[d] + "十", a.k + "じゅう", a.r + "jū", "dígito + jū (frase da fonte)")); }
    if (u) { const a = Z.nmPref(u); P.push(parte(UN[u], a.k, a.r, "tabela da fonte")); } return P; };
  Z.nmPartes = (n, o) => { o = o || {}; n = Math.floor(n); if (!(n >= 1 && n < 1e12)) return null; const ok = Math.floor(n / 1e8), mn = Math.floor(n / 1e4) % 1e4, um = n % 1e4, P = [];
    if (ok) { P.push(...grupo(ok, true, o)); P.push(parte("億", "おく", "oku", "tabela da fonte")); }
    if (mn) { P.push(...grupo(mn, true, o)); P.push(parte("万", "まん", "man", "tabela da fonte")); }
    if (um) P.push(...grupo(um, false, o)); return P; };
  Z.nmLe = (n, o) => { const P = Z.nmPartes(n, o); return P ? { kj: P.map((x) => x.kj).join(""), k: P.map((x) => x.k).join(""), r: P.map((x) => x.r).join(" "), partes: P } : null; };
  /* os números que a fonte escreve com a leitura */
  Z.nmFonte = () => { const out = []; N().tab.forEach((x) => { if (x.n >= 1 && x.n < 10000) out.push({ n: x.n, r: [sem(x.pref.r)], onde: "tabela dos números" }); });
    ["100", "1000"].forEach((l) => N().mult[l].forEach((c, i) => out.push({ n: (i + 1) * +l, r: c.map((x) => x.r), onde: "tabela das centenas e milhares" })));
    N().ex.forEach((x) => out.push({ n: x.n, r: x.r.map(sem), onde: "exemplos da fonte" })); out.push({ n: 10000, r: ["ichiman"], onde: "frase da fonte" }); out.push({ n: 10000000, r: ["issenman"], onde: "frase da fonte" });
    out.push({ n: 15000000, r: ["sengohyakuman", "issengohyakuman"], onde: "frase da fonte" }); out.push({ n: 1500, r: ["sengohyaku", "issengohyaku"], onde: "frase da fonte" });
    const v = {}; return out.filter((x) => { const c = x.n + "|" + x.r.join(); if (v[c]) return false; v[c] = 1; return true; }); };
  Z.placarNm = (o) => { const p = { total: 0, bate: 0, foge: [] }; Z.nmFonte().forEach((x) => { p.total++; const l = Z.nmLe(x.n, o); if (l && x.r.includes(sem(l.r))) p.bate++; else p.foge.push(`${x.n} ${x.r.join("/")} × ${l && sem(l.r)}`); }); return p; };
  /* opções erradas para a leitura de um número */
  Z.nmErradas = (n) => { const certo = Z.nmLe(n), out = []; const poe = (r) => { r = sem(r); if (r && r !== sem(certo.r) && !out.includes(r) && !Z.nmFonte().some((x) => x.n === n && x.r.includes(r))) out.push(r); };
    poe(Z.nmLe(n, { soRegra: true }).r); const r = sem(certo.r);
    poe(r.replace("yon", "shi")); poe(r.replace("nana", "shichi")); poe(r.replace("kyū", "ku")); poe(r.replace(/^man/, "ichiman").replace(/^ichiman/, "man"));
    poe(r.replace("byaku", "hyaku").replace("ppyaku", "kuhyaku")); poe(r.replace("zen", "sen")); poe(r.replace("ssen", "chisen")); poe(r.replace(/^hyaku/, "ichihyaku")); poe(r.replace(/^sen/, "ichisen"));
    [n + 1, n * 10, n + 10, Math.max(1, n - 1)].forEach((m) => { const l = Z.nmLe(m); if (l) poe(l.r); }); return out; };

  /* contadores */
  Z.ctLista = () => N().cont;
  Z.ctDe = (kj, r) => Z.ctLista().find((c) => c.k[0] === kj && (!r || c.r[0] === r)) || null;
  /* itens de leitura: as células preenchidas da tabela das exceções (sem as colunas de tempo, que são do JG15) */
  Z.CT_QUIZ = { tsu: { kj: "つ" }, nin: { kj: "人" }, hyaku: { kj: "百" }, sen: { kj: "千" }, sai: { kj: "歳" }, kai: { kj: "階" } };
  Z.ctItens = () => { const out = []; N().exc.forEach((l) => { const n = Z.ctNum(l.num); if (!(n === "何" || n <= 10)) return;
    Object.keys(Z.CT_QUIZ).forEach((col) => { if (l.c[col]) out.push({ n, col, r: sem(l.c[col]), kj: n === 10 && col === "tsu" ? "十" : (n === "何" ? "何" : n === 10 ? "十" : UN[n]) + Z.CT_QUIZ[col].kj }); }); }); return out; };
  /* aceitas: a célula, e, em 階 e 千, também a forma da regra (a fonte diz que nem todos seguem a diferença) */
  Z.ctItemAceitas = (it) => { const a = [it.r]; if ((it.col === "kai" || it.col === "sen") && Z.CT_COL[it.col]) Z.ctLe(it.n, Z.CT_COL[it.col]).forEach((f) => a.push(f.r)); return a; };
  Z.ctErradas = (it) => { const ok = Z.ctItemAceitas(it), out = []; const poe = (r) => { if (r && !ok.includes(r) && !out.includes(r)) out.push(r); };
    const c = Z.CT_COL[it.col] || (it.col === "nin" ? { r: "nin" } : { r: "tsu" }), a = Z.nmAntes(it.n === 10 ? 10 : it.n);
    const voz = { k: "g", h: "b", s: "z", t: "d", f: "b" }, cr = c.r;
    if (a) { poe(a.r + cr); if (voz[cr[0]] && cr[0] !== "t") poe(a.r + voz[cr[0]] + cr.slice(1)); if ("hf".includes(cr[0])) poe(a.r + "p" + cr.slice(1));
      if (/(chi|ku)$/.test(a.r) && "kst".includes(cr[0])) poe(a.r.replace(/(chi|ku)$/, "") + cr[0] + cr); }
    if (it.col === "tsu" || it.col === "nin") { const alt = { 4: "shi", 7: "nana", 9: "ku", 1: "ichi", 2: "ni" }; if (alt[it.n]) poe(alt[it.n] + (it.col === "nin" ? "nin" : "tsu")); }
    Z.ctItens().filter((x) => x.col === it.col && x.n !== it.n).forEach((x) => poe(x.r)); return out; };
  /* nome: "Leia um número" · matéria: Japonês · tema: JG14 */
  SIM.jaNmLeitor = (el, F) => { let n = 2025, soRegra = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center;flex-wrap:wrap"><input data-v="in" type="text" inputmode="numeric" autocomplete="off" style="width:160px" aria-label="número" value="2025"><button class="bt" data-a="ler">ler</button>${[302, 469, 800, 3000, 10000, 15000000, 123456789].map((x) => `<button class="bt peq" data-n="${x}">${x.toLocaleString("pt-BR")}</button>`).join("")}</div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="regra" aria-pressed="false">centenas e milhares só pela regra das mudanças</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const l = Z.nmLe(n, { soRegra }); return { n, soRegra, kj: l && l.kj, k: l && l.k, r: l && l.r, partes: l ? l.partes.length : 0 }; };
    const desenha = () => { const l = Z.nmLe(n, { soRegra }), p = Z.placarNm({ soRegra }), f = Z.nmFonte().find((x) => x.n === n);
      if (!l) { q("[data-v=pal]").textContent = "Escreva um número inteiro de 1 a 999.999.999.999."; q("[data-v=lt]").innerHTML = ""; q("[data-v=st]").innerHTML = ""; return; }
      q("[data-v=pal]").innerHTML = `<p>${n.toLocaleString("pt-BR")}</p><p>${jp(l.kj, 30)}</p><p>${jp(l.k, 20)}<br><i>${l.r}</i></p><table class="tb" style="margin:0 auto"><tr><th>pedaço</th><th>leitura</th><th>de onde vem</th></tr>${l.partes.map((x) => `<tr><td>${jp(x.kj, 18)}</td><td>${jp(x.k, 16)} <i>${x.r}</i></td><td><small>${x.de}</small></td></tr>`).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("pedaços", l.partes.length) + vis("números da fonte que o leitor refaz", `${p.bate} de ${p.total}`) + vis("este número na fonte", f ? f.r.join(" / ") : "não escreve");
      q("[data-v=st]").innerHTML = soRegra ? `Só pela regra das mudanças de som, o leitor erra ${p.foge.length}: ${p.foge.join("; ")}.` : "Do maior para o menor, com os zeros subentendidos (frase da fonte). A leitura de um número que a fonte não escreve é montagem do site."; };
    const ler = () => { const v = q("[data-v=in]").value.replace(/[^0-9]/g, ""); n = v ? +v : 0; desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.n) { n = +t.dataset.n; q("[data-v=in]").value = String(n); desenha(); } else if (t.dataset.a === "ler") ler(); else if (t.dataset.a === "regra") { soRegra = !soRegra; t.setAttribute("aria-pressed", String(soRegra)); desenha(); } });
    q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") ler(); });
    SIM.jaNmLeitor._ult = { est, poe: (x) => { n = x; q("[data-v=in]").value = String(x); desenha(); }, regra: (b) => { soRegra = b; desenha(); } }; desenha(); };

  /* nome: "Como se lê este número?" · matéria: Japonês · tema: JG14 */
  SIM.jaNmQuiz = (el, F) => { const P = Z.nmFonte().filter((x) => x.n > 10 && Z.nmErradas(x.n).length >= 3);
    Z.quiz(el, P, (x) => { const l = Z.nmLe(x.n); return { id: x.n, pal: `<p style="font-size:26px">${x.n.toLocaleString("pt-BR")}</p><p>${jp(l.kj, 26)}</p><small>Como se lê? (${x.onde})</small>`,
      certa: { v: sem(l.r), h: `<i>${l.r}</i>` }, erradas: Z.nmErradas(x.n).map((r) => ({ v: r, h: `<i>${r}</i>` })),
      dica: "Do maior para o menor. Cuidado com 300, 600, 800, 3000 e 8000: o som muda.", porque: `${jp(l.k, 18)} <i>${l.r}</i>: ${l.partes.map((p) => `${p.kj} = ${p.r}`).join(", ")}.` }; }, "jaNmQuiz"); };

  /* nome: "Número + contador: as mudanças de som" · matéria: Japonês · tema: JG14 */
  SIM.jaCtSom = (el, F) => { const NS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 1000, 10000, "何"], CS = Z.ctLista().filter((c) => c.r[0] !== "ri").map((c) => ({ k: c.kana[0], r: c.r[0], kj: c.k[0], nome: c.nome }))
      .concat([{ k: "ひゃく", r: "hyaku", kj: "百", nome: "cem" }, { k: "せん", r: "sen", kj: "千", nome: "mil" }]); let n = 1, c = CS.findIndex((x) => x.kj === "本");
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ns" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" data-v="cs" style="justify-content:center;flex-wrap:wrap;gap:4px;margin-top:6px"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), kjN = (x) => (x === "何" ? "何" : Z.nmLe(x).kj);
    const est = () => { const f = Z.ctLe(n, CS[c]); return { n, cont: CS[c].kj, r: f.map((x) => x.r), k: f.map((x) => x.k), via: f[0].via, placar: Z.placarCt() }; };
    const desenha = () => { const cc = CS[c], f = Z.ctLe(n, cc), a = Z.nmAntes(n), col = Z.ctCol(cc.r), lin = Z.ctLinhaEuf(n), p = Z.placarCt(), p0 = Z.placarCt({ semTabela: true });
      const caso = Z.ctCasos().find((x) => x.n === n && x.cont.kj === cc.kj);
      q("[data-v=ns]").innerHTML = NS.map((x) => `<button class="bt peq" data-n="${x}" aria-pressed="${x === n}">${x === "何" ? jp("何", 16) : x.toLocaleString("pt-BR")}</button>`).join("");
      q("[data-v=cs]").innerHTML = CS.map((x, i) => `<button class="bt peq" data-c="${i}" aria-pressed="${i === c}" lang="ja" style="font-family:${JA}">${x.kj}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${jp(kjN(n) + cc.kj, 34)}</p><p>${jp(a.k)} <i>${a.r}</i> + ${jp(cc.k)} <i>${cc.r}</i> (${cc.nome})</p>` +
        `<p>${f.map((x) => `<b>${jp(x.k, 26)}</b> <i>${x.r}</i>`).join(" ou ")}</p><p><small>${f[0].via === "tabela" ? `Linha ${n === "何" ? "何" : n} × coluna ${col}- da tabela das mudanças de som: ${f.map((x) => x.pref + "-").join(", ")}.` : col && lin ? `A linha ${n} da tabela não muda a coluna ${col}-: fica sem mudança.` : `Sem mudança: ${lin ? `o contador começa com "${cc.r[0]}", que não está nas colunas da tabela` : `a tabela não tem linha para ${n}`}.`}</small></p>` +
        (caso ? `<p><small>A fonte escreve <b>${caso.r}</b> (${caso.onde}): ${Z.ctAceita(f, caso.r) ? "a regra bate." : "<b>a regra não dá essa forma.</b>"}</small></p>` : "");
      q("[data-v=lt]").innerHTML = vis("formas", f.length) + vis("casos da fonte que a regra refaz", `${p.bate} de ${p.total}`) + vis("sem a tabela das mudanças", `${p0.bate} de ${p0.total}`);
      q("[data-v=st]").innerHTML = `A regra erra ${p.foge.join(", ")}: são justamente os que a fonte diz que são "um pouco diferentes" (階 e 千). Uma leitura que a fonte não escreve é montagem do site.`; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.n) { n = t.dataset.n === "何" ? "何" : +t.dataset.n; desenha(); } else if (t.dataset.c !== undefined) { c = +t.dataset.c; desenha(); } });
    SIM.jaCtSom._ult = { est, poe: (nn, kj) => { n = nn; const i = CS.findIndex((x) => x.kj === kj); if (i >= 0) c = i; desenha(); } }; desenha(); };

  /* nome: "Que contador se usa?" · matéria: Japonês · tema: JG14 */
  SIM.jaCtQual = (el, F) => { const C = Z.ctLista().filter((c) => c.r[0] !== "ri");
    Z.quiz(el, C, (c) => ({ id: c.k[0] + "/" + c.r[0], pal: `<p>${c.pt} <small>(tradução do site)</small></p><small>Que contador a fonte dá para isso?</small>`,
      certa: { v: c.k[0] + "/" + c.r[0], h: `${jp(c.k[0], 20)} <i>${c.r[0]}</i>` }, erradas: C.filter((x) => x !== c).map((x) => ({ v: x.k[0] + "/" + x.r[0], h: `${jp(x.k[0], 20)} <i>${x.r[0]}</i>` })),
      dica: "Pense na forma da coisa: comprida, plana, pequena, máquina, animal…", porque: `Na fonte: ${c.k[0]} ${c.r[0]}, "${c.uso}".` }), "jaCtQual"); };

  /* nome: "Como se lê este número com contador?" · matéria: Japonês · tema: JG14 */
  SIM.jaCtQuiz = (el, F) => { const P = Z.ctItens();
    Z.quiz(el, P, (it) => ({ id: it.kj, pal: `<p>${jp(it.kj, 34)}</p><small>Como se lê, segundo a tabela das exceções da fonte?</small>`,
      certa: { v: it.r, h: `<i>${it.r}</i>` }, erradas: Z.ctErradas(it).map((r) => ({ v: r, h: `<i>${r}</i>` })),
      dica: it.col === "tsu" || it.col === "nin" ? "Aqui entram os números nativos (hito-, futa-, mit-…) ou uma forma própria da tabela." : "Olhe a linha do número e a primeira consoante do contador na tabela das mudanças de som.",
      porque: `A tabela das exceções escreve ${it.r}.${(it.col === "kai" || it.col === "sen") && Z.ctItemAceitas(it).length > 1 ? ` A fonte avisa que nem todos seguem a diferença de 階 e 千: ${Z.ctItemAceitas(it).slice(1).join(", ")} também se ouve.` : ""}` }), "jaCtQuiz"); };
})();
