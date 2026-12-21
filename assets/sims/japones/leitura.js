/* Japonês · aba Leitura: frases do Tatoeba (JL01, JL02, JL03, JL06, JL07). Núcleo, laboratórios e a página comum.
   Frases: SIM.JA.LEIT.frases (Tatoeba, licença CC BY 2.0 FR ou CC0 lida em cada frase, com o número, o autor, a tradução inglesa DIRETA
   e a furigana revisada por um usuário do Tatoeba). A escolha das frases e a tradução para o português são do site (lista LT_PT do
   gerador, que exige um trecho da tradução inglesa da fonte).
   Tudo o que se diz de um pedaço da frase vem do leitor (leitor.js): ele corta a frase pelas tabelas do site e mostra as leituras
   possíveis; a leitura em kana é a furigana da fonte, não do leitor.
   Técnicas de treino: ler clicando, escolher a tradução, a partícula que a fonte usa, remontar a frase. Placar só da sessão. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.6 ${JA}">${t}</span>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KJ = /[\u4e00-\u9fff\u3005]/;

  /* ---------- núcleo ---------- */
  Z.ltJa = (tema) => J().LEIT.frases.filter((f) => !tema || f.tema === tema || (Array.isArray(tema) && tema.includes(f.tema)));
  Z.ltPecas = (f) => Z.lxFrase(f).filter((t) => t.tipo !== "pont");
  Z.LT_G = ["partícula", "verbo", "adjetivo", "cópula", "outra palavra"];
  Z.ltGrupo = (cl) => (cl === "partícula" ? "partícula" : cl === "verbo" || cl === "terminação polida" ? "verbo" : cl === "adjetivo" ? "adjetivo" : cl === "cópula" ? "cópula" : "outra palavra");
  // grupo do pedaço: só quando todas as leituras do leitor caem no mesmo grupo
  Z.ltGrupoPeca = (t) => { if (t.tipo !== "banco") return null; const g = [...new Set(t.L.map((x) => Z.ltGrupo(x.cl)))]; return g.length === 1 ? g[0] : null; };
  Z.ltKanji = (f) => (f.jp.match(/[\u4e00-\u9fff\u3005]/g) || []).length;
  Z.ltKata = (f) => /[\u30a1-\u30fa]/.test(f.jp);
  // furigana da fonte em HTML; m = {i, n} marca as letras de i a i+n-1; lac = true troca essas letras por um traço
  Z.ltRuby = (f, tam, m, lac) => { let pos = 0, h = ""; (f.seg || []).flatMap((g) => (g[1] == null ? [...g[0]].map((c) => [c, null]) : [g])).forEach((g) => { const b = g[0], i0 = pos; pos += b.length; const dentro = m && i0 < m.i + m.n && pos > m.i;
      let x = g[1] == null ? esc(b) : `<ruby>${esc(b)}<rt>${esc(g[1])}</rt></ruby>`; if (dentro && lac) x = i0 <= m.i ? `<span style="border-bottom:2px solid var(--materia);padding:0 .6em">&nbsp;</span>` : ""; else if (dentro) x = `<b style="color:var(--materia)">${x}</b>`; h += x; });
    return `<span lang="ja" style="font:500 ${tam || 24}px/2 ${JA}">${h}</span>`; };
  Z.ltSemFuri = (f, tam, m) => { const s = f.jp; return jp(m ? esc(s.slice(0, m.i)) + `<b style="color:var(--materia)">${esc(s.slice(m.i, m.i + m.n))}</b>` + esc(s.slice(m.i + m.n)) : esc(s), tam); };
  Z.ltResumo = (t) => (t.tipo === "banco" ? [...new Set(t.L.map((x) => Z.lxComo(x) + (x.lema && x.lema !== t.t ? " · de " + x.lema : "") + (x.bate ? " · a furigana confirma" : "")))].join("<br>") :
    t.tipo === "kanji" && t.junto ? `${t.t.length} kanji que a furigana da fonte lê de uma vez só${t.kana ? ", " + t.kana : ""}: a leitura não se reparte letra por letra. Na tabela do site: ${t.Ks.map((K, i) => K ? `${t.t[i]} (${K.pt})` : `${t.t[i]} (fora dos 80)`).join(", ")}` :
    t.tipo === "kanji" ? `kanji do primeiro ano (${t.K.pt}): leituras on ${(t.K.on || []).map((l) => l.kana || l.r).join(", ") || "—"}; kun ${(t.K.kun || []).map((l) => l.kana || l.r).join(", ") || "—"}${t.kana ? `; a furigana da fonte diz ${t.kana}${t.bateOn ? " (leitura on)" : t.bateKun ? " (leitura kun)" : " (que não está na tabela de leituras do site)"}` : ""}` :
    "sem leitura nas tabelas do site" + (t.kana ? ` (a furigana da fonte diz ${t.kana})` : ""));
  // medidas de um conjunto de frases (calculadas na hora)
  Z.ltMedidas = (L) => { const c = Z.lxCobertura(L), o = { n: L.length, letras: c.n, banco: c.b, kjSolto: c.k, fora: c.f, foraLista: Object.keys(c.fora), inteiras: L.filter(Z.lxInteira).length, kanji: 0, on: 0, kun: 0, nem: 0, kata: L.filter(Z.ltKata).length, pecas: 0, part: 0 };
    L.forEach((f) => { o.kanji += Z.ltKanji(f); Z.ltPecas(f).forEach((t) => { o.pecas++; if (Z.ltGrupoPeca(t) === "partícula") o.part++; }); });
    // leitura de cada kanji do primeiro ano que a furigana da fonte lê sozinho: on, kun ou nenhuma das duas
    L.forEach((f) => { const P = Z.lxKanaPorLetra(f); P.forEach((x) => { if (!KJ.test(x.c) || x.k == null || x.k === "" || x.grupo > 1) return; const K = Z.lxKanji(x.c); if (!K) return;
      const on = (K.on || []).some((l) => l.kana === x.k), kun = (K.kun || []).some((l) => l.kana === x.k || (l.corte && l.corte.split("-")[0] === x.k)); if (on) o.on++; else if (kun) o.kun++; else o.nem++; }); });
    return o; };
  // leitura de cada kanji (com furigana só dele) conforme o lugar: vizinho de outro kanji, ou sozinho entre kana
  Z.ltOnKunCtx = (L) => { const o = { junto: { on: 0, kun: 0, nem: 0 }, so: { on: 0, kun: 0, nem: 0 }, nem: [] };
    L.forEach((f) => { const P = Z.lxKanaPorLetra(f); P.forEach((x, i) => { if (!KJ.test(x.c) || x.k == null || x.k === "" || x.grupo > 1) return; const K = Z.lxKanji(x.c); if (!K) return;
      const viz = (P[i - 1] && KJ.test(P[i - 1].c)) || (P[i + 1] && KJ.test(P[i + 1].c)), g = viz ? o.junto : o.so;
      const on = (K.on || []).some((l) => l.kana === x.k), kun = (K.kun || []).some((l) => l.kana === x.k || (l.corte && l.corte.split("-")[0] === x.k));
      if (on) g.on++; else if (kun) g.kun++; else { g.nem++; o.nem.push({ c: x.c, k: x.k, f, K }); } }); });
    return o; };
  // pedaços que servem a cada exercício
  Z.ltItens = (L) => L.flatMap((f) => Z.ltPecas(f).map((t) => Object.assign({ f }, t)));
  const PART = { "は": "wa", "が": "ga", "を": "o", "の": "no", "も": "mo", "に": "ni", "へ": "e", "で": "de", "と": "to", "や": "ya", "から": "kara", "まで": "made" };
  Z.LT_PART = PART;
  Z.ltLacunas = (L) => Z.ltItens(L).filter((x) => x.tipo === "banco" && x.L.every((a) => a.cl === "partícula") && PART[x.t] && Z.ltPecas(x.f).filter((y) => y.t === x.t).length === 1);
  Z.ltPartOps = (k) => { const r = PART[k], fora = (Z.PU_NAO || {})[r] || []; return Object.keys(PART).filter((y) => y !== k && !fora.includes(PART[y]) && !((Z.PU_NAO || {})[PART[y]] || []).includes(r)); };

  /* ---------- laboratórios ---------- */
  /* nome: "Leitor: clique no pedaço e veja de onde ele vem" · matéria: Japonês · tema: JL01, JL02, JL03, JL06, JL07 */
  SIM.jaLeitor = (el, F, op = {}) => { const L = op.frases || []; let k = 0, furi = true, rom = false, trad = false, sel = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center;flex-wrap:wrap"><button class="bt peq" data-a="ant">◀ anterior</button><button class="bt peq" data-a="prox">próxima ▶</button><button class="bt peq" data-a="furi" aria-pressed="true">furigana</button><button class="bt peq" data-a="rom" aria-pressed="false">romaji</button><button class="bt peq" data-a="trad" aria-pressed="false">tradução</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = L[k], P = Z.ltPecas(f), t = P[sel];
      q("[data-v=pal]").innerHTML = `<p>${furi ? Z.ltRuby(f, 28, t ? { i: t.i, n: t.t.length } : null) : Z.ltSemFuri(f, 28, t ? { i: t.i, n: t.t.length } : null)}</p>${rom ? `<p><i>${esc(Z.lxRomaji(f))}</i> <small>(romaji montado pelo site a partir da furigana)</small></p>` : ""}${trad ? `<p>${esc(f.pt)} <small>(tradução do site)</small><br><small lang="en">"${esc(f.en)}"</small> <small>(tradução da fonte)</small></p>` : ""}<p><small>Tatoeba nº ${f.id} · ${esc(f.autor)} · ${f.lic}</small></p>`;
      q("[data-v=ps]").innerHTML = P.map((y, i) => `<button class="bt" data-i="${i}" aria-pressed="${i === sel}" style="${y.tipo === "fora" ? "border-style:dashed;opacity:.7" : y.tipo === "kanji" ? "border-style:dotted" : ""}">${jp(esc(y.t), 20)}</button>`).join("");
      const m = Z.ltMedidas([f]);
      q("[data-v=lt]").innerHTML = vis("frase", `${k + 1} de ${L.length}`) + vis("letras lidas pelas tabelas", `${m.banco} de ${m.letras}`) + vis("kanji soltos", m.kjSolto) + vis("sem leitura", m.fora);
      q("[data-v=st]").innerHTML = t ? `${jp(esc(t.t), 20)} ${t.kana ? `<i>${esc(t.kana)}</i> ` : ""}<br>${Z.ltResumo(t)}` : "Clique num pedaço. Borda cheia: palavra das tabelas do site; pontilhada: kanji solto; tracejada: sem leitura nas tabelas. O corte é do leitor do site."; };
    const vai = (n) => { k = ((n % L.length) + L.length) % L.length; sel = -1; desenha(); };
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const a = b.dataset.a;
      if (b.dataset.i !== undefined) { sel = +b.dataset.i === sel ? -1 : +b.dataset.i; desenha(); } else if (a === "ant") vai(k - 1); else if (a === "prox") vai(k + 1);
      else if (a === "furi" || a === "rom" || a === "trad") { if (a === "furi") furi = !furi; if (a === "rom") rom = !rom; if (a === "trad") trad = !trad; b.setAttribute("aria-pressed", String(a === "furi" ? furi : a === "rom" ? rom : trad)); desenha(); } });
    SIM.jaLeitor._ult = { est: () => ({ k, id: L[k].id, sel, furi, rom, trad, pecas: Z.ltPecas(L[k]).map((t) => t.t) }), poe: (n) => vai(n), clica: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Qual é a tradução? Leia e escolha" · matéria: Japonês · tema: JL01, JL02, JL03, JL06, JL07 */
  SIM.jaLeTraduz = (el, F, op = {}) => { const L = op.frases || [], pts = [...new Set(L.map((f) => f.pt))];
    Z.quiz(el, L, (f) => ({ id: f.id, pal: `<p>${Z.ltRuby(f, 28)}</p><small>Qual é a tradução?</small>`, certa: { v: f.pt, h: esc(f.pt) }, erradas: pts.filter((p) => p !== f.pt).map((p) => ({ v: p, h: esc(p) })),
      dica: "Ache primeiro o verbo, o adjetivo ou a cópula: ficam no fim da frase.", porque: `${esc(f.pt)} <small>(tradução do site)</small> · <span lang="en">"${esc(f.en)}"</span> <small>(Tatoeba nº ${f.id})</small>` }), "jaLeTraduz"); };

  /* nome: "Que partícula a fonte usa aqui?" · matéria: Japonês · tema: JL01, JL02, JL03, JL06, JL07 */
  SIM.jaLeParticula = (el, F, op = {}) => { const P = Z.ltLacunas(op.frases || []);
    Z.quiz(el, P, (x) => ({ id: x.f.id + ":" + x.i, pal: `<p>${Z.ltRuby(x.f, 28, { i: x.i, n: x.t.length }, true)}</p><p>${esc(x.f.pt)} <small>(tradução do site)</small></p><small>Que partícula a frase da fonte tem no lugar do traço?</small>`,
      certa: { v: x.t, h: jp(x.t, 22) }, erradas: Z.ltPartOps(x.t).map((y) => ({ v: y, h: jp(y, 22) })),
      dica: "As opções nunca trazem uma partícula que também daria uma frase possível ali (lista do site, a mesma do JG06 e do JG07).", porque: `A fonte escreve ${jp(x.t, 18)} (${PART[x.t]}): ${Z.ltSemFuri(x.f, 18, { i: x.i, n: x.t.length })}` }), "jaLeParticula"); };

  /* nome: "Remonte a frase: ponha os pedaços na ordem da fonte" · matéria: Japonês · tema: JL02 */
  // blocos para remontar: pedaços do leitor, com os kanji soltos vizinhos juntos (a ordem das letras de uma palavra não é o treino)
  Z.ltBlocos = (f) => { const out = []; Z.ltPecas(f).forEach((t) => { const u = out[out.length - 1]; if (u && u.kj && t.tipo === "kanji") u.t += t.t; else out.push({ t: t.t, kj: t.tipo === "kanji" }); }); return out.map((x) => x.t); };
  /* nome: "Remonte a frase: ponha os pedaços na ordem da fonte" · matéria: Japonês · tema: JL01, JL02, JL03, JL06, JL07 */
  SIM.jaLeMonta = (el, F, op = {}) => { const L = (op.frases || []).filter((f) => { const n = Z.ltBlocos(f).length; return n >= 3 && n <= 8; }); let rnd = Math.random, k = 0, pecas = [], feitas = [], certas = 0, total = 0, fim = false;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:6px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="apaga">desfazer</button><button class="bt peq" data-a="prox">outra frase</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.ltBlocos(L[k]);
    const nova = (n) => { k = n === undefined ? Math.floor(rnd() * L.length) : n; pecas = emb(alvo().map((t, i) => ({ t, i })), rnd); feitas = []; fim = false; desenha(); };
    const desenha = (msg) => { const f = L[k];
      q("[data-v=pal]").innerHTML = `<p>Monte, na ordem do japonês: <b>${esc(f.pt)}</b></p><p style="min-height:44px">${feitas.map((p) => jp(esc(p.t), 24)).join(" ") || "<small>clique nos pedaços</small>"}</p>`;
      q("[data-v=ps]").innerHTML = pecas.map((p, j) => `<button class="bt" data-j="${j}"${feitas.includes(p) || fim ? " disabled" : ""}>${jp(esc(p.t), 20)}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("montadas certas nesta sessão", `${certas} de ${total}`) + vis("frases que servem", L.length);
      q("[data-v=st]").innerHTML = msg || "O verbo, o adjetivo ou a cópula fecham a frase; a partícula vem DEPOIS da palavra que ela marca. Os pedaços são o corte do leitor do site, com os kanji soltos vizinhos juntos."; };
    const clica = (j) => { if (fim) return; const p = pecas[j]; if (!p || feitas.includes(p)) return; feitas.push(p);
      if (feitas.length === pecas.length) { fim = true; total++; const ok = feitas.map((x) => x.t).join("") === alvo().join(""); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Na fonte: ${Z.ltRuby(L[k], 20)}`); } else desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.j !== undefined) clica(+t.dataset.j); else if (t.dataset.a === "apaga" && !fim) { feitas.pop(); desenha(); } else if (t.dataset.a === "prox") nova(); });
    SIM.jaLeMonta._ult = { est: () => ({ k, id: L[k].id, alvo: alvo(), feitas: feitas.map((p) => p.t), fim, certas, total, n: L.length, pecas: pecas.map((p) => p.t) }), poe: (n) => nova(n), clica, semente: (n) => { rnd = gera(n); certas = 0; total = 0; nova(); } }; nova(0); };

  /* ---------- página comum ---------- */
  SIM.jaPaginaLeitura = (F, D, cfg) => { const R = String.raw, L = Z.ltJa(cfg.tema), M = Z.ltMedidas(L), I = Z.ltItens(L), por = (id) => L.find((f) => f.id === id);
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const cart = (f, sub, m) => { const txt = f.jp, t = Math.min(34, Math.floor(520 / Math.max(txt.length, 6))), h = sub ? 104 : 84;
      const ch = [...txt].map((c, i) => `<tspan${m && i >= m.i && i < m.i + m.n ? ` style="fill:var(--materia)"` : ""}>${esc(m && m.lac && i >= m.i && i < m.i + m.n ? "＿" : c)}</tspan>`).join("");
      return D.svg(600, h, `<rect x="20" y="8" width="560" height="64" rx="12" style="fill:var(--card2);stroke:var(--line)"/><text x="300" y="${40 + t * 0.36}" text-anchor="middle" lang="ja" style="font:500 ${t}px ${JA};fill:var(--ink)">${ch}</text>` + (sub ? D.txt(300, h - 8, sub, "tx2", "middle") : ""), "figura"); };
    const pick = (A, p, off) => SIM.pega(A, p, off);
    const umaG = I.filter((x) => Z.ltGrupoPeca(x)), umSent = I.filter((x) => x.tipo === "banco" && new Set(x.L.map((a) => a.pt)).size === 1 && x.L[0].pt && x.L[0].cl !== "partícula" && x.L[0].cl !== "cópula" && x.L[0].cl !== "terminação polida");
    const ptsTodos = [...new Set(umSent.map((x) => cap(x.L[0].pt)))];
    const comLema = I.filter((x) => x.tipo === "banco" && new Set(x.L.map((a) => a.lema)).size === 1 && x.L[0].lema !== x.t && ["verbo", "adjetivo"].includes(x.L[0].cl));
    const lemas = [...new Set(I.filter((x) => x.tipo === "banco" && ["verbo", "adjetivo"].includes(x.L[0].cl)).map((x) => x.L[0].lema))];
    const romOk = I.filter((x) => x.tipo === "banco" && x.r && /^[a-z]{2,}$/.test(x.r) && Z.ltGrupoPeca(x) !== "partícula");
    const kjUm = L.flatMap((f) => Z.lxKanaPorLetra(f).map((x, i) => ({ f, i, c: x.c, k: x.k, g: x.grupo })).filter((x) => KJ.test(x.c) && x.k && x.g === 1 && Z.lxKanji(x.c))).map((x) => { const K = Z.lxKanji(x.c), on = (K.on || []).some((l) => l.kana === x.k), kun = (K.kun || []).some((l) => l.kana === x.k || (l.corte && l.corte.split("-")[0] === x.k)); return Object.assign(x, { K, on, kun }); });
    const kjOnKun = kjUm.filter((x) => x.on !== x.kun), kjLeit = kjUm.filter((x) => { const t = [...(x.K.on || []), ...(x.K.kun || [])].map((l) => l.kana).filter(Boolean); return new Set(t).size >= 3; });
    const lac = Z.ltLacunas(L), curtas = L.filter((f) => f.jp.length <= 14), autores = [...new Set(L.map((f) => f.autor))];
    const pecasTxt = (f) => Z.ltPecas(f).map((t, i) => R`<p>(${["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"][i] || i + 1}) ${jp(esc(t.t), 18)}${t.kana && t.kana !== t.t ? ` <i>${esc(t.kana)}</i>` : ""}: ${Z.ltResumo(t)}</p>`);
    const marca = (x) => ({ i: x.i, n: x.t.length });

    const exemplos = F.exemplo({ titulo: "Da frase ao sentido", casos: [
      { nome: "Fácil: pedaço por pedaço", gerar: (p) => { const f = p ? por(cfg.ex1) || L[0] : F.escolha(curtas.length ? curtas : L);
        return { enun: R`<p>Leia e traduza: ${Z.ltRuby(f, 22)}</p>`, fig: cart(f, "Tatoeba nº " + f.id), passos: [...pecasTxt(f), R`<p><b>Juntando:</b> "${esc(f.pt)}"</p>`], resp: f.pt }; } },
      (comLema.length ? { nome: "Médio: o fim da frase", gerar: (p) => { const x = p ? comLema.find((y) => y.f.id === cfg.ex2) || comLema[0] : F.escolha(comLema), a = x.L[0];
        return { enun: R`<p>Em ${Z.ltRuby(x.f, 20)}, de que palavra é ${jp(esc(x.t), 20)}, e que forma é essa?</p>`, fig: cart(x.f, "o pedaço marcado", marca(x)), passos: [R`<p>(i) O leitor acha ${jp(esc(x.t), 18)} nas tabelas como forma de ${jp(esc(a.lema), 18)} (${esc(a.pt)}).</p>`, R`<p>(ii) Que forma: ${esc(a.como)}${a.tema ? ` (tema ${a.tema})` : ""}.</p>`, R`<p>(iii) Com isso a frase fecha: "${esc(x.f.pt)}"</p>`], resp: a.lema + ", " + a.como }; } } : { nome: "Médio: o fim da frase", gerar: (p) => { const C = I.filter((x) => x.tipo === "banco" && ["cópula", "partícula"].includes(x.L[0].cl) && x.i + x.t.length >= x.f.jp.replace(/[。！？、]+$/, "").length), x = p ? C.find((y) => y.f.id === cfg.ex2) || C[0] : F.escolha(C), a = x.L[0];
        return { enun: R`<p>Em ${Z.ltRuby(x.f, 20)}, o que faz ${jp(esc(x.t), 20)}, no fim da frase?</p>`, fig: cart(x.f, "o fim da frase", marca(x)), passos: [R`<p>(i) O leitor acha ${jp(esc(x.t), 18)} nas tabelas: ${a.cl}${a.pt ? ` (${esc(a.pt)})` : ""}, do tema ${F.ret("japones/" + a.tema)}.</p>`, R`<p>(ii) A frase inteira: ${Z.ltPecas(x.f).map((t) => jp(esc(t.t), 16)).join(" · ")}.</p>`, R`<p>(iii) "${esc(x.f.pt)}"</p>`], resp: `${a.cl}` }; } }),
      (kjOnKun.length ? { nome: "Difícil: a leitura do kanji", gerar: (p) => { const x = p ? kjOnKun[0] : F.escolha(kjOnKun), K = x.K;
        return { enun: R`<p>Em ${Z.ltRuby(x.f, 20)}, a furigana da fonte lê ${jp(x.c, 20)} como ${jp(x.k, 20)}. É leitura on ou kun?</p>`, fig: cart(x.f, "o kanji marcado", { i: x.i, n: 1 }), passos: [R`<p>(i) Na tabela do site, ${jp(x.c, 18)} (${esc(K.pt)}) tem as leituras on ${(K.on || []).map((l) => jp(l.kana || l.r, 16)).join(", ") || "—"} e kun ${(K.kun || []).map((l) => jp(l.kana || l.r, 16)).join(", ") || "—"}.</p>`, R`<p>(ii) ${jp(x.k, 18)} está na lista ${x.on ? "on" : "kun"}.</p>`, R`<p>(iii) ${x.on ? "A leitura on veio do chinês; costuma aparecer em palavras de dois ou mais kanji." : "A leitura kun é a palavra japonesa; costuma aparecer com o kanji sozinho ou com okurigana."} (Tema ${F.ret("japones/JG04")}.)</p>`], resp: x.on ? "on" : "kun" }; } } : { nome: "Difícil: onde acaba cada palavra", gerar: (p) => { const lg = L.slice().sort((a, b) => Z.ltPecas(b).length - Z.ltPecas(a).length || b.jp.length - a.jp.length), f = p ? lg[0] : F.escolha(lg.slice(0, 5));
        return { enun: R`<p>${Z.ltSemFuri(f, 22)} não tem espaço entre as palavras. Onde acaba cada uma?</p>`, fig: cart(f, "onde cortar?"), passos: [...pecasTxt(f), R`<p><b>Em romaji:</b> <i>${esc(Z.lxRomaji(f))}</i>. <b>Tradução:</b> "${esc(f.pt)}"</p>`], resp: Z.ltPecas(f).map((t) => t.t).join(" · ") }; } })] });

    const exTrad = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const f = pick(L, p, off), a5 = SIM.alt5(f.pt, [...new Set(L.filter((y) => y.pt !== f.pt).map((y) => y.pt))], p); return { enun: R`<p>Qual é a tradução?</p><p style="text-align:center">${Z.ltRuby(f, 24)}</p>`, fig: cart(f, "frase"), ...a5, resp: f.pt, dicas: [R`<p>Comece pelo fim: verbo, adjetivo ou cópula.</p>`, R`<p>O leitor corta assim: ${Z.ltPecas(f).map((t) => jp(esc(t.t), 16)).join(" · ")}.</p>`], sol: R`<p><b>${esc(f.pt)}</b></p><p>Tradução inglesa da fonte: <span lang="en">"${esc(f.en)}"</span> (Tatoeba nº ${f.id}).</p>` }; } });
    const exQual = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const f = pick(curtas.length >= 5 ? curtas : L, p, off), A = (curtas.length >= 5 ? curtas : L), a5 = SIM.alt5(f.jp, [...new Set(A.filter((y) => y.jp !== f.jp).map((y) => y.jp))], p); return { enun: R`<p>Qual frase quer dizer "<b>${esc(f.pt)}</b>"?</p>`, fig: D.svg(600, 60, D.txt(300, 36, "ache a frase", "tx2", "middle"), "figura"), ...a5, resp: f.jp, dicas: [R`<p>Procure uma palavra que você reconhece.</p>`, R`<p>Tradução inglesa da fonte: <span lang="en">"${esc(f.en)}"</span>.</p>`], sol: R`<p>${Z.ltRuby(f, 20)}</p>` }; } });
    const exCl = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(umaG, p, off), g = Z.ltGrupoPeca(x); return { enun: R`<p>O pedaço marcado é de que tipo, nas tabelas do site?</p><p style="text-align:center">${Z.ltRuby(x.f, 22, marca(x))}</p>`, fig: cart(x.f, "tipo do pedaço", marca(x)), alts: Z.LT_G.map((y) => cap(y) + "."), certa: "ABCDE"[Z.LT_G.indexOf(g)], resp: g, dicas: [R`<p>Tradução da frase: "${esc(x.f.pt)}"</p>`, R`<p>Partícula vem logo depois da palavra que marca; verbo e adjetivo flexionam.</p>`], sol: R`<p>${jp(esc(x.t), 18)}: <b>${g}</b>. ${Z.ltResumo(x)}.</p>` }; } });
    const exSent = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(umSent, p, off), c = cap(x.L[0].pt), a5 = SIM.alt5(c, ptsTodos.filter((y) => y !== c), p); return { enun: R`<p>O que quer dizer o pedaço marcado?</p><p style="text-align:center">${Z.ltRuby(x.f, 22, marca(x))}</p>`, fig: cart(x.f, "sentido do pedaço", marca(x)), ...a5, resp: x.L[0].pt, dicas: [R`<p>Tipo: ${esc(x.L[0].cl)}.</p>`, R`<p>Tradução da frase: "${esc(x.f.pt)}"</p>`], sol: R`<p>${jp(esc(x.t), 18)} = <b>${esc(x.L[0].pt)}</b> (${esc(Z.lxComo(x.L[0]))}).</p>` }; } });
    const exRom = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(romOk, p, off); return { enun: R`<p>Escreva em romaji (sem traço longo nem apóstrofo) a leitura do pedaço marcado, como a furigana da fonte manda ler.</p><p style="text-align:center">${Z.ltRuby(x.f, 22, marca(x))}</p>`, fig: cart(x.f, "leitura do pedaço", marca(x)), txt: { v: [x.r], rot: "romaji" }, resp: x.r, dicas: [R`<p>A furigana diz ${jp(esc(x.kana), 18)}.</p>`, R`<p>Tem ${x.r.length} letras latinas e começa por ${x.r[0]}.</p>`], sol: R`<p>${jp(esc(x.t), 18)} → ${jp(esc(x.kana), 18)} → <b>${x.r}</b> (tabela do kana, ${F.ret("japones/JG01")}).</p>` }; } });
    const exConta = (n, off, nv, tipo) => F.exercicio({ n, nivel: nv, gerar: (p) => { const f = pick(L.filter((y) => tipo !== "kanji" || Z.ltKanji(y)), p, off), v = tipo === "kanji" ? Z.ltKanji(f) : Z.ltPecas(f).filter((t) => Z.ltGrupoPeca(t) === "partícula").length;
      return { enun: R`<p>${tipo === "kanji" ? "Quantos kanji tem esta frase?" : "Quantos pedaços desta frase o leitor do site lê como partícula?"}</p><p style="text-align:center">${Z.ltRuby(f, 24)}</p>`, fig: cart(f, tipo === "kanji" ? "conte os kanji" : "conte as partículas"), num: { v, tol: 0.001, un: "", abs: 0.001 }, py: `${v}`, resp: String(v), dicas: [R`<p>${tipo === "kanji" ? "Os kanji são as letras com furigana em cima." : "Partícula é curta, em hiragana, e vem logo depois de uma palavra."}</p>`, R`<p>Tradução: "${esc(f.pt)}"</p>`], sol: R`<p><b>${v}</b>. ${tipo === "kanji" ? "Kanji: " + ((f.jp.match(/[\u4e00-\u9fff\u3005]/g) || []).join(", ") || "nenhum") : "Partículas: " + (Z.ltPecas(f).filter((t) => Z.ltGrupoPeca(t) === "partícula").map((t) => t.t).join(", ") || "nenhuma")}.</p>` }; } });
    const exPart = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(lac, p, off), a5 = SIM.alt5(x.t, Z.ltPartOps(x.t), p); return { enun: R`<p>Que partícula a frase da fonte tem no lugar do traço? Tradução: "${esc(x.f.pt)}"</p><p style="text-align:center">${Z.ltRuby(x.f, 24, marca(x), true)}</p>`, fig: cart(x.f, "a partícula que falta", Object.assign({ lac: true }, marca(x))), ...a5, resp: x.t, dicas: [R`<p>Olhe a palavra logo antes do traço e o verbo do fim.</p>`, R`<p>As opções nunca trazem uma partícula que também daria frase possível aí (temas ${F.ret("japones/JG06")} e ${F.ret("japones/JG07")}).</p>`], sol: R`<p>${Z.ltRuby(x.f, 20, marca(x))}: <b>${x.t}</b> (${PART[x.t]}).</p>` }; } });
    const exLema = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(comLema, p, off), lm = x.L[0].lema, a5 = SIM.alt5(lm, lemas.filter((y) => y !== lm), p); return { enun: R`<p>Qual é a forma de dicionário do pedaço marcado?</p><p style="text-align:center">${Z.ltRuby(x.f, 22, marca(x))}</p>`, fig: cart(x.f, "forma de dicionário?", marca(x)), ...a5, resp: lm, dicas: [R`<p>${x.L[0].cl === "verbo" ? "É verbo: a forma de dicionário termina em u (る, う, く, す…)." : "É adjetivo: a forma de dicionário termina em い (ou é a forma em -na)."}</p>`, R`<p>Tradução da frase: "${esc(x.f.pt)}"</p>`], sol: R`<p>${jp(esc(x.t), 18)} → <b>${jp(esc(lm), 18)}</b> (${esc(x.L[0].pt)}; ${esc(x.L[0].como)}).</p>` }; } });
    const OK4 = ["On.", "Kun.", "Nenhuma das duas: a leitura não está na tabela do site.", "As duas: a mesma leitura está nas duas listas."], ok4 = (x) => (x.on && x.kun ? 3 : x.on ? 0 : x.kun ? 1 : 2);
    const exOnKun = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = pick(kjUm, p, off), c = ok4(x); return { enun: R`<p>Na frase, a furigana lê o kanji marcado como ${jp(x.k, 20)}. Pela tabela do site, essa leitura é on ou kun?</p><p style="text-align:center">${Z.ltRuby(x.f, 22, { i: x.i, n: 1 })}</p>`, fig: cart(x.f, "on ou kun?", { i: x.i, n: 1 }), alts: OK4, certa: "ABCD"[c], resp: OK4[c], dicas: [R`<p>${jp(x.c, 18)} quer dizer "${esc(x.K.pt)}".</p>`, R`<p>Kanji sozinho ou com okurigana costuma ter leitura kun; em palavra de vários kanji, on. Mas confira na tabela: às vezes a leitura muda.</p>`], sol: R`<p>${jp(x.c, 18)}: on ${(x.K.on || []).map((l) => l.kana || l.r).join(", ") || "—"}; kun ${(x.K.kun || []).map((l) => l.kana || l.r).join(", ") || "—"}. ${jp(x.k, 18)}: <b>${OK4[c]}</b></p>` }; } });
    const exLeKj = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const A = kjLeit.length ? kjLeit : kjUm, x = pick(A, p, off), outras = [...new Set([...(x.K.on || []), ...(x.K.kun || [])].map((l) => l.kana).filter((k) => k && k !== x.k && !(x.K.kun || []).some((l) => l.corte && l.corte.split("-")[0] === k && x.k === k)))], a5 = SIM.alt5(x.k, outras.length >= 4 ? outras : outras.concat(["はく", "せい", "もく", "ちゅう", "じん"].filter((y) => y !== x.k && !outras.includes(y))), p);
      return { enun: R`<p>Como a furigana da fonte lê o kanji marcado nesta frase? (Tradução: "${esc(x.f.pt)}")</p><p style="text-align:center">${Z.ltSemFuri(x.f, 24, { i: x.i, n: 1 })}</p>`, fig: cart(x.f, "leitura do kanji", { i: x.i, n: 1 }), ...a5, resp: x.k, dicas: [R`<p>${jp(x.c, 18)} = "${esc(x.K.pt)}".</p>`, R`<p>${x.on ? "Aqui vale uma leitura on." : x.kun ? "Aqui vale uma leitura kun." : "Esta leitura não está na tabela do site: pense na palavra inteira."}</p>`], sol: R`<p>${Z.ltRuby(x.f, 20, { i: x.i, n: 1 })}: <b>${jp(x.k, 18)}</b>.</p>` }; } });
    const quem = (A, B) => (A.length >= 3 ? A : B);
    const base = [
      () => exTrad(1, 0, "Físico"), () => exQual(2, 3, "Físico"), () => exCl(3, 2, "Físico"), () => exSent(4, 1, "Físico"),
      () => (romOk.length >= 3 ? exRom(5, 4, "Físico") : exTrad(5, 5, "Físico")), () => (lac.length >= 3 ? exPart(6, 0, "Físico") : exCl(6, 7, "Físico")), () => exConta(7, 1, "Máximo", "part"),
      () => (comLema.length >= 3 ? exLema(8, 0, "Máximo") : exSent(8, 6, "Máximo")), () => exTrad(9, 7, "Físico"), () => (kjUm.length >= 3 ? exOnKun(10, 1, "Máximo") : exQual(10, 8, "Máximo")),
      () => (kjUm.length >= 3 ? exLeKj(11, 2, "Máximo") : exSent(11, 9, "Máximo")), () => (L.some(Z.ltKanji) ? exConta(12, 3, "Físico", "kanji") : exCl(12, 9, "Físico")), () => exSent(13, 11, "Máximo"),
      () => (lac.length >= 3 ? exPart(14, 3, "Máximo") : exTrad(14, 11, "Máximo")), () => exCl(15, 13, "Máximo"), () => (romOk.length >= 3 ? exRom(16, 9, "Máximo") : exQual(16, 12, "Máximo")),
    ];
    const exs = base.map((f, i) => (cfg.troca && cfg.troca[i + 1]) || f());
    const CH = (cfg.chefao || []).map(por).filter(Boolean), mCh = Z.ltMedidas(CH);
    const chefao = F.chefao({ titulo: "Três frases, pedaço por pedaço", enun: R`<p>${CH.map((f) => Z.ltSemFuri(f, 20)).join("<br>")}</p><p>(a) Leia em voz alta (em romaji) e traduza, sem olhar a furigana. (b) Corte cada frase em pedaços e diga o tipo de cada um. (c) Quantas das ${mCh.letras} letras o leitor do site lê como palavras das tabelas? (d) O leitor não traduz sozinho: por quê? Dê um exemplo, nas frases do tema, de pedaço com mais de uma leitura.</p>`,
      fig: cart(CH[0] || L[0], "três frases do Tatoeba"),
      dicas: [R`<p>(a) A furigana está no leitor: confira depois de tentar.</p>`, R`<p>(d) Clique, no leitor, num pedaço como ${jp("は", 16)} ou num kanji solto e veja quantas leituras aparecem.</p>`],
      sol: R`<p><b>(a)</b></p><ul>${CH.map((f) => `<li>${Z.ltRuby(f, 18)} <i>${esc(Z.lxRomaji(f))}</i>: ${esc(f.pt)}</li>`).join("")}</ul><p><b>(b)</b></p><ul>${CH.map((f) => `<li>${Z.ltPecas(f).map((t) => `${jp(esc(t.t), 16)} (${t.tipo === "banco" ? [...new Set(t.L.map((x) => x.cl))].join(" ou ") : t.tipo === "kanji" ? "kanji solto" : "sem leitura"})`).join(" · ")}</li>`).join("")}</ul><p><b>(c)</b> ${mCh.banco} de ${mCh.letras}${mCh.kjSolto ? `; ${mCh.kjSolto} ficam como kanji soltos` : ""}${mCh.fora ? `; ${mCh.fora} sem leitura` : ""}.</p><p><b>(d)</b> Porque ele só compara letras com as tabelas e não sabe o sentido da frase. Uma mesma forma pode estar em mais de uma tabela (${jp("で", 16)} é partícula e também forma da cópula; um kanji solto tem várias leituras), e quem decide é a frase. Por isso o site usa a furigana da fonte para marcar a leitura certa.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Leitura e tradução</div><div class="q">${cfg.pergunta}</div>${cfg.abertura}</div>
        ${F.chute(cfg.chute)}`),
      F.secao("laboratorio", "Laboratório: o leitor", R`<p>Escolha uma frase, leia, e clique em qualquer pedaço para ver de onde ele vem. A furigana pode ser escondida; o romaji e a tradução só aparecem se você pedir.</p><div id="lab-leitor"></div>`),
      F.secao("metodo", "Como ler: a regra deste tema", R`${F.demo(cfg.demoTitulo, cfg.demo)}
        ${F.caixa("ideia", R`<p>O japonês não separa as palavras com espaço. O leitor do site corta a frase procurando, a cada ponto, as formas que as tabelas da gramática já têm, e escolhe o corte que deixa menos letras sem leitura (regra do site). A leitura em kana não é dele: é a furigana da fonte, que ele usa para marcar, entre as leituras possíveis, a que a frase confirma. Nas ${M.n} frases deste tema, ele lê <b>${M.banco} de ${M.letras}</b> letras como palavras das tabelas${M.kjSolto ? `; ${M.kjSolto} ficam como kanji soltos (ele dá as leituras da tabela, sem decidir)` : ""}${M.fora ? `; ${M.fora} ficam sem leitura` : ""} (conta feita agora). ${M.inteiras} das ${M.n} frases saem inteiras.</p>`, "O que o leitor faz e o que não faz")}
        ${F.formula(R`\text{fim da frase (verbo, adjetivo, cópula)} \;\to\; \text{partículas} \;\to\; \text{o que cada partícula marca}`, "a ordem de ataque")}
        ${F.formula(R`\text{kanji} \;+\; \text{furigana} \;\to\; \text{leitura on ou kun} \;\to\; \text{palavra}`, "o que a furigana dá")}
        ${cfg.extra || ""}`),
      F.secao("traduz", "Treino 1: escolher a tradução", R`<p>Leia a frase inteira antes de olhar as opções.</p><div id="lab-quiz"></div>`),
      F.secao("particula", "Treino 2: a partícula que falta", R`<p>A tradução está na tela; falta uma partícula na frase japonesa. As opções nunca trazem outra partícula que também daria uma frase possível ali.</p><div id="lab-part"></div>`),
      F.secao("monta", "Treino 3: remontar a frase", R`<p>Os pedaços (o corte do leitor, com os kanji soltos vizinhos juntos) estão embaralhados. Ponha-os na ordem da fonte.</p><div id="lab-monta"></div>`),
      cfg.secoes || "",
      F.secao("caixas", "Olho vivo", R`
        ${F.caixa("fisico", cfg.pense, "Pense como leitor")}
        ${F.caixa("pegadinha", cfg.pegadinha)}
        ${F.caixa("olimpiada", cfg.olimpiada)}
        ${F.caixa("ponte", cfg.ponte)}`),
      F.secao("mapa", "Mapa mental do tema", R`${F.fig(SIM.ruMapaSvg(cfg.mapa, Array(40).fill(true)).svg, cfg.mapaLeg)}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("lembrar", "Para lembrar", R`${cfg.lembrar}
        <p style="font-size:13px;color:var(--ink3)">Frases e furigana: Tatoeba (tatoeba.org), licença CC BY 2.0 FR${L.some((f) => f.lic !== "CC BY 2.0 FR") ? " ou CC0" : ""}, cada uma com o número no leitor. Autores das ${L.length} frases deste tema: ${autores.map(esc).join(", ")}. A escolha das frases e a tradução para o português são do site; a tradução inglesa é a da fonte.</p>`),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  };
})();
