/* Japonês · aba Leitura: vocabulário (JL04 matemática, JL05 física). Núcleo, laboratórios e a página comum.
   Palavras: SIM.JA.VOCM e SIM.JA.VOCF (verbetes do Wiktionary em inglês: leitura do cabeçalho, definição, tabela de kanji com a
   leitura de cada kanji, etimologia). A tradução e a divisão em grupos são do site (listas VM_PT e VF_PT do gerador).
   Medida (calculada na hora): a leitura da palavra é a soma das leituras que a tabela do verbete dá a cada kanji? Quando não é, o site
   só COMPARA as letras (uma letra ganhou a marca ゛ ou ゜; uma letra virou o っ pequeno; outra diferença) e não explica a mudança: as
   fontes baixadas não tratam dela (como no JG04).
   Técnicas de treino: cartões, jogo de pares, a leitura certa, a soma das partes. Nada disso é repetição espaçada: placar só da sessão. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.5 ${JA}">${t}</span>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KJ = /[\u4e00-\u9fff\u3005]/;
  const rom = (k) => { try { return Z.leitura(Z.paraHira(k)).r; } catch (e) { return ""; } };

  /* ---------- núcleo ---------- */
  Z.vcRom = (x) => rom(x.kana);
  // soma das leituras da tabela do verbete, kanji por kanji (o kana da palavra fica como está)
  Z.vcSoma = (x) => {
    // percorre a palavra: cada parte (de uma ou mais letras) põe a sua leitura; o kana do meio fica como está
    const P = x.partes || [], w = [...x.k];
    if (!P.length) return null;
    let i = 0, j = 0, out = "";
    while (i < w.length) {
      if (j < P.length) {
        const pk = [...P[j][0]];
        if (w.slice(i, i + pk.length).join("") === P[j][0]) { out += P[j][1]; i += pk.length; j++; continue; }
      }
      if (KJ.test(w[i])) return null;
      out += w[i]; i++;
    }
    return j === P.length ? out : null;
  };
  // comparação de letras entre a soma e a leitura do verbete
  const MARCA = (c) => c.normalize("NFD").replace(/[\u3099\u309a]/g, "");
  Z.vcMuda = (x) => { const s = Z.vcSoma(x); if (s == null) return null; if (s === x.kana) return "igual";
    if (s.length === x.kana.length) { const d = [...s].map((c, i) => [c, x.kana[i]]).filter((p) => p[0] !== p[1]);
      if (d.length === 1 && MARCA(d[0][0]) === MARCA(d[0][1])) return "marca"; if (d.length === 1 && d[0][1] === "っ") return "tsu"; }
    return "outra"; };
  Z.VC_MUDA = { igual: "a leitura é a soma das partes", marca: "uma letra ganhou a marca ゛ ou ゜", tsu: "uma letra virou o っ pequeno", outra: "outra diferença" };
  Z.vcK80 = (x) => [...x.k].filter((c) => Z.lxKanji(c));
  Z.placarVc = (L) => { const o = { n: L.length, soma: 0, igual: 0, marca: 0, tsu: 0, outra: 0, rot: L.filter((x) => (x.rot || []).length).length, kanji: 0, k80: 0, kata: L.filter((x) => !/[\u4e00-\u9fff]/.test(x.k)).length, verbo: 0 };
    L.forEach((x) => { const m = Z.vcMuda(x); if (m) { o.soma++; o[m]++; } o.kanji += [...x.k].filter((c) => KJ.test(c)).length; o.k80 += Z.vcK80(x).length; }); return o; };
  Z.vcGrupos = (L) => [...new Set(L.map((x) => x.grupo))];
  Z.vcPartesHtml = (x, tam) => (x.partes || []).map((p) => `${jp(p[0], tam || 18)} <i>${p[1]}</i>`).join(" + ");

  /* ---------- laboratórios ---------- */
  /* nome: "Cartões: o termo, a leitura e o sentido" · matéria: Japonês · tema: JL04, JL05 */
  SIM.jaVocCartoes = (el, F, op = {}) => { const L = op.lista || [], G = Z.vcGrupos(L); let rnd = Math.random, grp = "", fila = [], x = null, ver = false, sabia = 0, vistos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="gs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:14px;text-align:center;min-height:150px"></div><div class="bts" style="justify-content:center"><button class="bt" data-a="mostra">mostrar</button><button class="bt" data-a="sabia">eu sabia</button><button class="bt" data-a="nao">não sabia</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const nova = () => { if (!fila.length) fila = emb(L.filter((y) => !grp || y.grupo === grp), rnd); x = fila.pop(); ver = false; desenha(); };
    const desenha = () => { q("[data-v=gs]").innerHTML = [""].concat(G).map((g) => `<button class="bt peq" data-g="${esc(g)}" aria-pressed="${g === grp}">${g || "todos"}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${jp(esc(x.k), 40)}</p>` + (ver ? `<p>${jp(esc(x.kana), 22)} <i>${esc(Z.vcRom(x))}</i></p><p><b>${esc(x.pt)}</b> <small>(tradução do site)</small><br><small lang="en">"${esc(x.en)}"</small> <small>(definição do Wiktionary)</small></p>${(x.partes || []).length ? `<p><small>partes, pela tabela do verbete: ${Z.vcPartesHtml(x, 16)}</small></p>` : ""}` : `<p><small>Diga a leitura e o sentido; depois clique em "mostrar".</small></p>`);
      q("[data-v=lt]").innerHTML = vis("sabia", `${sabia} de ${vistos}`) + vis("grupo", grp || "todos") + vis("termos", L.filter((y) => !grp || y.grupo === grp).length);
      q("[data-v=st]").innerHTML = "Treino na hora, sem repetição espaçada: o placar some quando a página fecha. Para guardar de verdade, use o Anki."; };
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.g !== undefined) { grp = b.dataset.g; fila = []; nova(); return; }
      const a = b.dataset.a; if (a === "mostra") { ver = true; desenha(); } else if (a === "sabia" || a === "nao") { vistos++; if (a === "sabia") sabia++; nova(); } });
    SIM.jaVocCartoes._ult = { est: () => ({ k: x.k, ver, sabia, vistos, grp }), semente: (n) => { rnd = gera(n); fila = []; sabia = 0; vistos = 0; nova(); } }; nova(); };

  /* nome: "Jogo de pares: termo e sentido" · matéria: Japonês · tema: JL04, JL05 */
  SIM.jaVocPares = (el, F, op = {}) => { const L = op.lista || [], N = 5; let rnd = Math.random, esq = [], dir = [], selE = null, selD = null, feitos = new Set(), tent = 0, erro = null;
    el.insertAdjacentHTML("beforeend", `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="bts" data-v="e" style="flex-direction:column;align-items:stretch"></div><div class="bts" data-v="d" style="flex-direction:column;align-items:stretch"></div></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="nova">nova rodada</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const nova = () => { const pts = new Set(), A = []; emb(L, rnd).forEach((x) => { if (A.length < N && !pts.has(x.pt)) { pts.add(x.pt); A.push(x); } }); esq = A; dir = emb(A, rnd); selE = selD = null; feitos = new Set(); tent = 0; erro = null; desenha(); };
    const desenha = () => { q("[data-v=e]").innerHTML = esq.map((x, i) => `<button class="bt" data-e="${i}" aria-pressed="${selE === i}"${feitos.has(x.k) ? " disabled" : ""}>${jp(esc(x.k), 22)}</button>`).join("");
      q("[data-v=d]").innerHTML = dir.map((x, i) => `<button class="bt" data-d="${i}" aria-pressed="${selD === i}"${feitos.has(x.k) ? " disabled" : ""}>${esc(x.pt)}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("pares feitos", `${feitos.size} de ${esq.length}`) + vis("tentativas", tent);
      q("[data-v=st]").innerHTML = erro || (feitos.size === esq.length ? "<b>Rodada completa.</b>" : "Clique num termo e no sentido dele."); };
    const tenta = () => { if (selE === null || selD === null) return desenha(); tent++; const a = esq[selE], b = dir[selD]; if (a.k === b.k) { feitos.add(a.k); erro = null; } else erro = `${jp(esc(a.k), 16)} não é "${esc(b.pt)}".`; selE = selD = null; desenha(); };
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.e !== undefined) { selE = +b.dataset.e; tenta(); } else if (b.dataset.d !== undefined) { selD = +b.dataset.d; tenta(); } else if (b.dataset.a === "nova") nova(); });
    SIM.jaVocPares._ult = { est: () => ({ esq: esq.map((x) => x.k), dir: dir.map((x) => x.k), feitos: [...feitos], tent }), semente: (n) => { rnd = gera(n); nova(); } }; nova(); };

  /* nome: "Qual é a leitura deste termo?" · matéria: Japonês · tema: JL04, JL05 */
  SIM.jaVocLeitura = (el, F, op = {}) => { const L = op.lista || [];
    Z.quiz(el, L, (x) => { const s = Z.vcSoma(x), outras = L.filter((y) => y.kana !== x.kana).map((y) => y.kana), err = [...new Set([s && s !== x.kana ? s : null].concat(outras.filter((k) => Math.abs(k.length - x.kana.length) <= 1), outras))].filter(Boolean);
      return { id: x.k, pal: `<p>${jp(esc(x.k), 40)}</p><p>${esc(x.pt)}</p><small>Qual é a leitura que o verbete dá?</small>`, certa: { v: x.kana, h: jp(x.kana, 20) }, erradas: err.map((k) => ({ v: k, h: jp(k, 20) })),
        dica: (x.partes || []).length ? "Pense na leitura de cada kanji; às vezes a palavra muda uma letra." : "É palavra em katakana: leia letra por letra.", porque: `${jp(esc(x.k), 18)} = ${jp(x.kana, 18)} <i>${esc(Z.vcRom(x))}</i>${s ? `. Soma das partes: ${jp(s, 16)} (${Z.VC_MUDA[Z.vcMuda(x)]}).` : "."}` }; }, "jaVocLeitura"); };

  /* nome: "A soma das partes: kanji por kanji" · matéria: Japonês · tema: JL04, JL05 */
  SIM.jaVocSoma = (el, F, op = {}) => { const L = (op.lista || []).filter((x) => Z.vcSoma(x)); let sel = 0, filtro = "";
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="fs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" data-v="ws" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), vis_ = () => L.filter((x) => !filtro || Z.vcMuda(x) === filtro);
    const desenha = () => { const V = vis_(), x = V[Math.min(sel, V.length - 1)], P = Z.placarVc(L);
      q("[data-v=fs]").innerHTML = [""].concat(Object.keys(Z.VC_MUDA)).map((f) => `<button class="bt peq" data-f="${f}" aria-pressed="${f === filtro}">${f ? Z.VC_MUDA[f] + " (" + P[f] + ")" : "todos (" + L.length + ")"}</button>`).join("");
      q("[data-v=ws]").innerHTML = V.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${y === x}">${jp(esc(y.k), 16)}</button>`).join("");
      q("[data-v=pal]").innerHTML = x ? `<p>${jp(esc(x.k), 36)} · ${esc(x.pt)}</p><p>${Z.vcPartesHtml(x, 22)}</p><p>soma: ${jp(Z.vcSoma(x), 22)} · verbete: ${jp(x.kana, 22)}</p><p><b>${Z.VC_MUDA[Z.vcMuda(x)]}</b></p>` : "<p>nenhum termo neste filtro</p>";
      q("[data-v=lt]").innerHTML = vis("soma = leitura", `${P.igual} de ${P.soma}`) + vis("ganhou ゛ ou ゜", P.marca) + vis("virou っ", P.tsu) + vis("outra", P.outra);
      q("[data-v=st]").innerHTML = "As partes são as da tabela de kanji do verbete (ou da etimologia). O site compara as letras e não explica a mudança: as fontes baixadas não tratam dela."; };
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.f !== undefined) { filtro = b.dataset.f; sel = 0; desenha(); } else if (b.dataset.i !== undefined) { sel = +b.dataset.i; desenha(); } });
    SIM.jaVocSoma._ult = { est: () => { const V = vis_(), x = V[Math.min(sel, V.length - 1)]; return { k: x ? x.k : null, soma: x ? Z.vcSoma(x) : null, muda: x ? Z.vcMuda(x) : null, filtro, n: V.length }; }, filtra: (f) => { filtro = f; sel = 0; desenha(); } }; desenha(); };

  /* ---------- página comum ---------- */
  SIM.jaPaginaVocab = (F, D, cfg) => { const R = String.raw, L = cfg.lista, P = Z.placarVc(L), G = Z.vcGrupos(L), W = (k) => L.find((x) => x.k === k), cap = (s) => s[0].toUpperCase() + s.slice(1);
    const cart = (txt, sub) => { const t = Math.min(40, Math.floor(480 / Math.max(String(txt).length, 3))); return D.svg(600, sub ? 100 : 80, `<rect x="20" y="8" width="560" height="60" rx="12" style="fill:var(--card2);stroke:var(--line)"/><text x="300" y="${40 + t * 0.36}" text-anchor="middle" lang="ja" style="font:500 ${t}px ${JA};fill:var(--ink)">${esc(txt)}</text>` + (sub ? D.txt(300, 92, sub, "tx2", "middle") : ""), "figura"); };
    const curto = (s) => s.split(/[,(]/)[0].trim();
    const pts = [...new Set(L.map((x) => cap(curto(x.pt))))], unico = L.filter((x) => L.filter((y) => curto(y.pt) === curto(x.pt)).length === 1);
    const comSoma = L.filter((x) => Z.vcSoma(x)), romOk = L.filter((x) => /^[a-z]+$/.test(Z.vcRom(x))), MUDA = ["igual", "marca", "tsu", "outra"], ALT_M = ["Sim: é a soma das partes, letra por letra.", "Não: uma letra ganhou a marca ゛ ou ゜.", "Não: uma letra virou o っ pequeno.", "Não: outra diferença."];
    const tabela = (g) => { const T = L.filter((x) => x.grupo === g); return `<h3 style="margin:18px 0 6px">${cap(g)} (${T.length})</h3><table class="tb"><thead><tr><th>termo</th><th>leitura</th><th>sentido</th><th>partes (tabela do verbete)</th><th>rótulo no dicionário</th></tr></thead><tbody>${T.map((x) => `<tr><td>${jp(esc(x.k), 18)}</td><td>${jp(esc(x.kana), 15)} <i>${esc(Z.vcRom(x))}</i></td><td>${esc(x.pt)}</td><td>${Z.vcPartesHtml(x, 15) || "—"}</td><td>${esc((x.rot || []).join(", ")) || "—"}</td></tr>`).join("")}</tbody></table>`; };
    const mapa = SIM.ruMapaSvg({ centro: cfg.mapaCentro, sub: L.length + " termos", ramos: G.slice(0, 6).map((g) => ({ nome: g, sub: L.filter((x) => x.grupo === g).length + " termos", folhas: L.filter((x) => x.grupo === g).slice(0, 2).map((x) => ({ rot: "", forma: x.k })) })) }, Array(40).fill(true)).svg;

    const exemplos = F.exemplo({ titulo: "Do termo à leitura", casos: [
      { nome: "Fácil: o que guardar de um termo", gerar: (p) => { const x = p ? W(cfg.ex1) : F.escolha(L);
        return { enun: R`<p>O que você precisa saber de ${jp(esc(x.k), 20)} para reconhecê-lo num texto?</p>`, fig: cart(x.k, "termo"), passos: [R`<p>(i) <b>Leitura:</b> ${jp(x.kana, 18)} <i>${esc(Z.vcRom(x))}</i>, a do cabeçalho do verbete.</p>`, R`<p>(ii) <b>Sentido:</b> ${esc(x.pt)}. A definição usada é <span lang="en">"${esc(x.en)}"</span>${(x.rot || []).length ? `, com o rótulo "${esc(x.rot.join(", "))}"` : ", sem rótulo de domínio"}.</p>`, R`<p>(iii) <b>Partes:</b> ${(x.partes || []).length ? Z.vcPartesHtml(x, 16) : "palavra sem kanji"}.</p>`], resp: x.kana + ", " + x.pt }; } },
      { nome: "Médio: somar as partes", gerar: (p) => { const x = p ? W(cfg.ex2) : F.escolha(comSoma), m = Z.vcMuda(x);
        return { enun: R`<p>A tabela do verbete dá a leitura de cada kanji de ${jp(esc(x.k), 20)}. A leitura da palavra é a soma delas?</p>`, fig: cart(x.k, "soma das partes?"), passos: [R`<p>(i) Partes: ${Z.vcPartesHtml(x, 16)}.</p>`, R`<p>(ii) Soma: ${jp(Z.vcSoma(x), 16)}; leitura do verbete: ${jp(x.kana, 16)}.</p>`, R`<p>(iii) ${cap(Z.VC_MUDA[m])}.${m !== "igual" ? " O site só compara as letras; não explica a mudança." : ""}</p>`], resp: Z.VC_MUDA[m] }; } },
      { nome: "Difícil: o mesmo kanji em termos diferentes", gerar: (p) => { const c = cfg.ex3, T = L.filter((x) => x.k.includes(c));
        return { enun: R`<p>O kanji ${jp(c, 20)} aparece em ${T.length} termos da lista. Ele tem a mesma leitura em todos?</p>`, fig: cart(T.map((x) => x.k).join("・"), "o mesmo kanji"), passos: [...T.map((x) => R`<p>${jp(esc(x.k), 16)} (${esc(x.pt)}): na tabela do verbete, ${jp(c, 16)} = ${jp(((x.partes || []).find((q) => q[0] === c) || [c, "?"])[1], 16)}; a palavra se lê ${jp(x.kana, 16)} (${Z.VC_MUDA[Z.vcMuda(x)] || "sem soma"}).</p>`), R`<p>A tabela de cada verbete dá a mesma leitura para o kanji; a palavra inteira, às vezes, muda uma letra. Quem decide a leitura é o verbete da palavra, não o kanji sozinho.</p>`], resp: T.map((x) => x.kana).join(", ") }; } }] });

    const exSent = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(unico, p, off), c = cap(curto(x.pt)), a5 = SIM.alt5(c, pts.filter((y) => y !== c), p); return { enun: R`<p>O que quer dizer este termo?</p>`, fig: cart(x.k, "sentido"), ...a5, resp: x.pt, dicas: [R`<p>Grupo: ${esc(x.grupo)}.</p>`, R`<p>Leitura: ${jp(x.kana, 16)}.</p>`], sol: R`<p>${jp(esc(x.k), 18)}: <b>${esc(x.pt)}</b>. Definição do Wiktionary: <span lang="en">"${esc(x.en)}"</span>.</p>` }; } });
    const exPal = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(unico, p, off), a5 = SIM.alt5(x.k, unico.filter((y) => y.k !== x.k).map((y) => y.k), p); return { enun: R`<p>Qual termo japonês quer dizer "<b>${esc(x.pt)}</b>"?</p>`, fig: cart("?", cap(x.grupo)), ...a5, resp: x.k, dicas: [R`<p>Tem ${[...x.k].length} letras.</p>`, R`<p>Leitura: ${jp(x.kana, 16)}.</p>`], sol: R`<p>${jp(esc(x.k), 18)} ${jp(x.kana, 16)}: ${esc(x.pt)}.</p>` }; } });
    const exLe = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(comSoma.length >= 5 ? comSoma : L, p, off), s = Z.vcSoma(x), err = [...new Set([s && s !== x.kana ? s : null].concat(L.filter((y) => y.kana !== x.kana).map((y) => y.kana)))].filter(Boolean), a5 = SIM.alt5(x.kana, err, p); return { enun: R`<p>Qual é a leitura deste termo, segundo o verbete?</p>`, fig: cart(x.k, esc(curto(x.pt))), ...a5, resp: x.kana, dicas: [R`<p>${(x.partes || []).length ? "Partes: " + x.partes.map((q) => jp(q[0], 16)).join(" + ") + "." : "É katakana: leia letra por letra."}</p>`, R`<p>Tem ${x.kana.length} letras em kana.</p>`], sol: R`<p>${jp(esc(x.k), 18)} = <b>${jp(x.kana, 18)}</b> <i>${esc(Z.vcRom(x))}</i>.${s ? ` Soma das partes: ${jp(s, 16)} (${Z.VC_MUDA[Z.vcMuda(x)]}).` : ""}</p>` }; } });
    const exRom = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(romOk, p, off), r = Z.vcRom(x); return { enun: R`<p>Escreva a leitura em romaji (letras latinas, sem traço longo).</p>`, fig: cart(x.k, esc(curto(x.pt))), txt: { v: [r], rot: "romaji" }, resp: r, dicas: [R`<p>Em kana: ${jp(x.kana, 16)}.</p>`, R`<p>Tem ${r.length} letras e começa por ${r[0]}.</p>`], sol: R`<p>${jp(esc(x.k), 18)} → ${jp(x.kana, 18)} → <b>${r}</b>.</p>` }; } });
    const exMuda = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(comSoma, p, off), m = Z.vcMuda(x); return { enun: R`<p>Pela tabela do verbete, as partes de ${jp(esc(x.k), 20)} são ${Z.vcPartesHtml(x, 18)}. A leitura da palavra, ${jp(x.kana, 18)}, é a soma delas?</p>`, fig: cart(x.k, "soma das partes?"), alts: ALT_M, certa: "ABCD"[MUDA.indexOf(m)], resp: Z.VC_MUDA[m], dicas: [R`<p>Junte as partes na ordem: ${jp(Z.vcSoma(x), 16)}.</p>`, R`<p>Compare letra por letra com ${jp(x.kana, 16)}.</p>`], sol: R`<p>Soma ${jp(Z.vcSoma(x), 16)} × verbete ${jp(x.kana, 16)}: <b>${Z.VC_MUDA[m]}</b>.</p>` }; } });
    const exGrp = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const x = SIM.pega(L, p, off), GG = G.slice(0, 5), A = GG.includes(x.grupo) ? GG : GG.slice(0, 4).concat([x.grupo]); return { enun: R`<p>Em que grupo da lista está este termo?</p>`, fig: cart(x.k, esc(curto(x.pt))), alts: A.map((g) => cap(g) + "."), certa: "ABCDE"[A.indexOf(x.grupo)], resp: x.grupo, dicas: [R`<p>Sentido: ${esc(x.pt)}.</p>`, R`<p>Leitura: ${jp(x.kana, 16)}.</p>`], sol: R`<p>${jp(esc(x.k), 18)} está em <b>${esc(x.grupo)}</b>. A divisão em grupos é do site.</p>` }; } });
    const exK = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const base = p ? L.slice(off, off + 5) : SIM.emb(L).slice(0, 5), v = base.reduce((s, x) => s + Z.vcK80(x).length, 0); return { enun: R`<p>Quantas letras destes cinco termos são kanji do primeiro ano (os 80 da aba Kanji)?</p><p style="text-align:center">${base.map((x) => jp(esc(x.k), 20)).join(" · ")}</p>`, fig: cart(base.map((x) => x.k).join("・"), "conte os kanji do primeiro ano"), num: { v, tol: 0.001, un: "", abs: 0.001 }, py: `${v}`, resp: String(v), dicas: [R`<p>Os do primeiro ano incluem os números (一 a 十), 大, 小, 学, 生, 先, 力, 円…</p>`, R`<p>Conte também os repetidos.</p>`], sol: R`<p><b>${v}</b>: ${base.map((x) => `${esc(x.k)} (${Z.vcK80(x).join(", ") || "nenhum"})`).join("; ")}.</p>` }; } });
    const exs = [
      () => exSent(1, 0, "Físico"), () => exPal(2, 3, "Físico"), () => exLe(3, 1, "Físico"), () => exRom(4, 2, "Físico"), () => exMuda(5, 0, "Físico"), () => exGrp(6, 4, "Físico"), () => exK(7, 0, "Máximo"),
      () => exSent(8, 7, "Físico"), () => exPal(9, 11, "Máximo"), () => exLe(10, 6, "Máximo"), () => exRom(11, 9, "Máximo"), () => exMuda(12, 3, "Máximo"), () => exSent(13, 15, "Máximo"), () => exLe(14, 12, "Máximo"),
      () => exMuda(15, 6, "Máximo"), () => exK(16, 10, "Máximo"),
    ].map((f, i) => (cfg.troca && cfg.troca[i + 1]) || f());
    const CH = cfg.chefao.map(W).filter(Boolean);
    const chefao = F.chefao({ titulo: "Oito termos, tudo de uma vez", enun: R`<p>${CH.map((x) => jp(esc(x.k), 22)).join(" · ")}</p><p>(a) Leia (em romaji) e traduza os oito. (b) Para os que têm kanji, dê a leitura de cada parte pela tabela do verbete e diga se a leitura da palavra é a soma delas. (c) ${cfg.chefaoF}</p>`, fig: cart(CH.slice(0, 4).map((x) => x.k).join("・") + "…", "oito termos"),
      dicas: [R`<p>(b) Abra o laboratório da soma das partes e procure o termo.</p>`, R`<p>(c) A lista inteira, por grupo, está mais abaixo na página.</p>`],
      sol: R`<ul>${CH.map((x) => `<li>${jp(esc(x.k), 16)} ${jp(x.kana, 15)} <i>${esc(Z.vcRom(x))}</i>: ${esc(x.pt)}${Z.vcSoma(x) ? ` · ${Z.vcPartesHtml(x, 15)} → ${jp(Z.vcSoma(x), 15)} (${Z.VC_MUDA[Z.vcMuda(x)]})` : ""}</li>`).join("")}</ul><p><b>(c)</b> ${cfg.chefaoFsol}</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Leitura e tradução</div><div class="q">${cfg.pergunta}</div>${cfg.abertura}</div>
        ${F.chute(cfg.chute)}`),
      F.secao("laboratorio", "Laboratório: os cartões", R`<p>Um termo por vez. Diga a leitura e o sentido antes de mostrar.</p><div id="lab-cartoes"></div>`),
      F.secao("metodo", "Como aprender um termo", R`${F.demo(cfg.demoTitulo, cfg.demo)}
        ${F.caixa("ideia", R`<p>São <b>${L.length}</b> termos de ${cfg.area}, todos com verbete no Wiktionary. Em <b>${P.rot}</b> deles a definição usada traz um rótulo de domínio no dicionário; nos outros, o sentido técnico é o sentido geral da palavra. Das ${P.kanji} letras em kanji, ${P.k80} são kanji do primeiro ano (os da aba Kanji).</p>`, "A lista em números")}
        ${F.formula(R`\text{termo} \;=\; \text{kanji} \;+\; \text{leitura (kana)} \;+\; \text{sentido}`, "o que guardar")}
        ${F.formula(R`\text{leitura} \;\overset{?}{=}\; \text{leitura do 1º kanji} \;+\; \text{leitura do 2º kanji} \;+\; \dots`, "a soma das partes")}
        <p><b>Medida: a soma das partes.</b> Em ${P.soma} termos o verbete dá a leitura de cada kanji. Em <b>${P.igual}</b> a leitura da palavra é a soma delas; em ${P.marca}, uma letra ganhou a marca ゛ ou ゜; em ${P.tsu}, uma letra virou o っ pequeno; em ${P.outra}, outra diferença. A comparação é do site, letra por letra; as fontes baixadas não explicam a mudança.</p>`),
      ...(cfg.extra || []),
      F.secao("pares", "Treino 1: jogo de pares", R`<div id="lab-pares"></div>`),
      F.secao("leitura", "Treino 2: a leitura certa", R`<div id="lab-leitura"></div>`),
      F.secao("soma", "Treino 3: a soma das partes", R`<div id="lab-soma"></div>`),
      F.secao("lista", "A lista inteira, por grupo", R`<p>Leitura do cabeçalho do verbete; partes pela tabela de kanji do verbete (ou pela etimologia); a última coluna diz se a definição usada tem rótulo de domínio no dicionário.</p>${G.map(tabela).join("")}`),
      F.secao("caixas", "Olho vivo", R`
        ${F.caixa("fisico", cfg.pense, cfg.penseTit)}
        ${F.caixa("pegadinha", cfg.pegadinha)}
        ${F.caixa("olimpiada", cfg.olimpiada)}
        ${F.caixa("ponte", cfg.ponte)}`),
      F.secao("mapa", "Mapa mental do vocabulário", R`${F.fig(mapa, "Os grupos da lista, com dois termos de cada.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Termo se guarda com a leitura e o sentido; o kanji ajuda a lembrar o sentido.</li><li>A leitura de um termo de vários kanji costuma ser a soma das leituras das partes, mas nem sempre: vale a do verbete.</li><li>O sentido técnico muitas vezes é o sentido comum da palavra, usado com precisão.</li><li>Vocabulário se fixa com repetição ao longo de dias: isso é trabalho do Anki. Aqui o treino é na hora, e o placar some quando a página fecha.</li></ul>
        <p style="font-size:13px;color:var(--ink3)">Termos, leituras, partes, definições e rótulos: Wiktionary em inglês (CC BY-SA 4.0), um verbete por termo. Tradução para o português e divisão em grupos: do site.</p>`),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  };
})();
