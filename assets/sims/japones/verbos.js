/* Japonês · verbos: grupos e formas (JG09 em diante).
   Tudo sai de SIM.JA.VERBS (GERADO): os verbos de que as fontes dão o grupo e a forma de dicionário com a leitura, e as formas
   conjugadas que as fontes escrevem (tabela de conjugação da "Japanese grammar", tabela "Verb groups" da "Japanese conjugation",
   tabela de comparação da "Japanese godan and ichidan verbs").
   Do site, e medido contra as formas das fontes (o placar é calculado na hora):
     · a regra de montar (trocar o último kana pela linha certa da tabela do kana, ou tirar o る, e juntar a terminação);
     · a classificação pelo negativo e a estratégia ingênua de três passos, que são da fonte, aplicadas pelo site ao banco;
     · as heurísticas de escrita (só hiragana, 1 ou 2 okurigana), também da fonte, aplicadas ao banco.
   Os dois irregulares (する, 来る) nunca passam pela regra: as formas deles vêm da tabela. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const um = (a) => [...new Set(a)];

  Z.vbs = () => J().VERBS.lista;
  Z.vb = (k, r) => Z.vbs().find((v) => v.k === k && (!r || v.r === r)) || null;
  Z.VB_GRUPO = { godan: "grupo 1 (godan, cinco linhas)", ichidan: "grupo 2 (ichidan, uma linha)", suru: "irregular (grupo sa)", kuru: "irregular (grupo ka)" };
  Z.VB_CURTO = { godan: "grupo 1", ichidan: "grupo 2", suru: "irregular", kuru: "irregular" };
  Z.vbIrreg = (v) => v.grupo === "suru" || v.grupo === "kuru";
  Z.vbTxt = (v) => `${v.k} (${v.r})`;
  Z.vbHtml = (v, tam) => `${jp(v.k, tam || 20)} <i>${v.r}</i>`;
  Z.VB_VOG = ["a", "i", "u", "e", "o"];
  /* o kana da mesma linha da tabela, na coluna da vogal pedida; う na coluna do a dá わ (nota 2 da tabela das formas-radical da fonte) */
  Z.vbKana = (kana, vogal) => { const e = J().KANA.find((x) => x.h === kana && x.h.length === 1); if (!e) return null; const col = Z.VB_VOG.indexOf(vogal);
    if (e.h === "う" && vogal === "a") return J().KANA.find((x) => x.h === "わ");
    return J().KANA.find((x) => x.tipo === e.tipo && x.lin === e.lin && x.col === col && x.h.length === 1) || null; };
  /* forma-radical pela regra: { k, r, passos } ou null (irregulares) */
  Z.vbRadical = (v, vogal) => { if (Z.vbIrreg(v)) return null; const ult = v.k.slice(-1);
    if (v.grupo === "ichidan") { if (ult !== "る" || !v.r.endsWith("ru")) return null; return { k: v.k.slice(0, -1), r: v.r.slice(0, -2), sai: "る", entra: "" }; }
    const a = J().KANA.find((x) => x.h === ult && x.h.length === 1), n = Z.vbKana(ult, vogal); if (!a || !n || !v.r.endsWith(a.r)) return null;
    return { k: v.k.slice(0, -1) + n.h, r: v.r.slice(0, -a.r.length) + n.r, sai: ult, entra: n.h }; };
  /* formas que a regra do site monta: forma → [vogal da forma-radical no grupo 1, terminação em kana, terminação em letras] */
  Z.VB_REGRA = { masu: ["i", "ます", "masu"], nai: ["a", "ない", "nai"] };
  Z.vbRegra = (v, forma) => { const R = Z.VB_REGRA[forma]; if (!R) return null; const b = Z.vbRadical(v, R[0]); return b ? { k: b.k + R[1], r: b.r + R[2], base: b, fim: R } : null; };
  Z.vbFonte = (v, forma) => (v.f[forma] ? v.f[forma] : null);
  Z.vbBate = (v, forma) => { const f = Z.vbFonte(v, forma), g = Z.vbRegra(v, forma); return !!f && !!g && g.r === f.r && (g.k === f.k || f.var.includes(g.k)); };
  Z.placarVb = (forma) => { const o = { total: 0, bate: 0, foge: [], irreg: 0 }; Z.vbs().forEach((v) => { if (!v.f[forma]) return; if (Z.vbIrreg(v)) { o.irreg++; return; } o.total++; if (Z.vbBate(v, forma)) o.bate++; else o.foge.push(Z.vbTxt(v)); }); return o; };
  Z.vbCom = (forma) => Z.vbs().filter((v) => v.f[forma]);
  /* classificação pelo negativo (da fonte): com o que rima o som logo antes de ない. Lê-se na LEITURA (em 見ない o som "mi" está dentro do kanji) */
  Z.vbPeloNeg = (neg, r) => { if (!neg.endsWith("ない") || !r.endsWith("nai")) return null; const u = neg.slice(-3, -2), vg = r.slice(-4, -3);
    return { ult: u, vogal: Z.VB_VOG.includes(vg) ? vg : null, grupo: vg === "a" ? "godan" : vg === "i" || vg === "e" ? "ichidan" : null }; };
  Z.placarVbNeg = () => { const o = { total: 0, bate: 0, foge: [], irreg: [] }; const um1 = (k, r, g) => { const p = Z.vbPeloNeg(k, r); o.total++; if (p && p.grupo === g) o.bate++; else o.foge.push(k); };
    J().VERBS.classe.forEach((c) => um1(c.k, c.r, c.grupo)); Z.vbs().forEach((v) => { if (!v.f.nai) return; if (Z.vbIrreg(v)) { o.irreg.push(v.f.nai.k); return; } um1(v.f.nai.k, v.f.nai.r, v.grupo); }); return o; };
  /* estratégia ingênua de três passos (da fonte), a partir da forma de dicionário */
  Z.vbIngenua = (v) => { if (J().VERBS.excecoes.some((x) => x.k === v.k && x.r === v.r)) return { passo: 1, grupo: "godan" }; if (/[ie]ru$/.test(v.r)) return { passo: 2, grupo: "ichidan" };
    if (v.k === "する" || v.k === "来る") return { passo: 3, grupo: v.k === "する" ? "suru" : "kuru" }; return { passo: 3, grupo: "godan" }; };
  Z.placarVbIng = () => { const o = { total: 0, bate: 0, foge: [] }; Z.vbs().forEach((v) => { o.total++; if (Z.vbIngenua(v).grupo === v.grupo) o.bate++; else o.foge.push(Z.vbTxt(v)); }); return o; };
  /* heurísticas de escrita da fonte, só para verbos em -iru e -eru */
  Z.vbSilabas = (r) => (r.match(/[aiueoāīūēō]/g) || []).length;
  Z.vbHeur = (v) => { if (!/[ie]ru$/.test(v.r)) return null; const kan = [...v.k].filter((c) => !Z.ehKana(c)).length, oku = [...v.k].length - kan;
    if (kan === 0) return { regra: "só hiragana", grupo: "godan" }; if (Z.vbSilabas(v.r) === 2) return { regra: "kanji e 2 sílabas", grupo: null };
    if (oku === 1 && Z.vbSilabas(v.r) >= 3) return { regra: "kanji, 1 okurigana, 3 sílabas ou mais", grupo: "godan" }; if (oku === 2) return { regra: "kanji e 2 okurigana", grupo: "ichidan" }; return { regra: "nenhuma das quatro", grupo: null }; };
  Z.placarVbHeur = () => { const o = { total: 0, decide: 0, bate: 0, foge: [], indec: [] }; Z.vbs().forEach((v) => { const h = Z.vbHeur(v); if (!h) return; o.total++; if (!h.grupo) { o.indec.push(Z.vbTxt(v)); return; } o.decide++; if (h.grupo === v.grupo) o.bate++; else o.foge.push(Z.vbTxt(v)); }); return o; };
  Z.vbPassos = (v, forma) => { const g = Z.vbRegra(v, forma), R = Z.VB_REGRA[forma]; if (!g) return null;
    return v.grupo === "ichidan" ? [`Grupo 2: tire o る do fim. ${v.k} → ${g.base.k}`, `Junte ${R[1]}: ${g.k} (${g.r}).`] : [`Grupo 1: troque o último kana, ${g.base.sai}, pelo da mesma linha na coluna do ${R[0]}: ${g.base.entra}. ${v.k} → ${g.base.k}`, `Junte ${R[1]}: ${g.k} (${g.r}).`]; };

  /* nome: "Os verbos das fontes, um por um" · matéria: Japonês · tema: JG09 */
  SIM.jaVbBanco = (el, F) => { const V = Z.vbs(), FP = J().VERBS.formaPt; let sel = 0, filtro = "todos";
    el.insertAdjacentHTML("beforeend", `<div class="bts">${["todos", "godan", "ichidan", "irregular"].map((g) => `<button class="bt peq" data-g="${g}">${g === "todos" ? "todos" : g === "irregular" ? "irregulares" : Z.VB_CURTO[g]}</button>`).join("")}</div><div class="palco" data-v="pal" style="padding:10px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), cabe = (v) => filtro === "todos" || (filtro === "irregular" ? Z.vbIrreg(v) : v.grupo === filtro);
    const est = () => ({ sel, k: V[sel].k, r: V[sel].r, grupo: V[sel].grupo, filtro, botoes: el.querySelectorAll("[data-c]").length, formas: Object.keys(V[sel].f).length, n: V.length });
    const desenha = () => { if (!cabe(V[sel])) sel = V.findIndex(cabe); const v = V[sel]; el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.g === filtro)));
      q("[data-v=pal]").innerHTML = `<div class="bts" style="flex-wrap:wrap;justify-content:center">${V.map((x, i) => (cabe(x) ? `<button class="bt" data-c="${i}" aria-pressed="${i === sel}" style="white-space:nowrap">${jp(x.k, 18)} <small><i>${x.r}</i></small></button>` : "")).join("")}</div>${Object.keys(v.f).length ? `<table class="tb" style="margin:12px auto 0"><tr><th>forma</th><th>como a fonte escreve</th><th>leitura</th></tr>${Object.keys(v.f).map((f) => `<tr><td>${FP[f]}</td><td>${jp(v.f[f].k, 18)}</td><td><i>${v.f[f].r}</i></td></tr>`).join("")}</table>` : `<p style="text-align:center;margin:12px 0 0"><small>As fontes dão o grupo deste verbo, mas não escrevem nenhuma forma conjugada dele.</small></p>`}`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.c; desenha(); }));
      q("[data-v=lt]").innerHTML = vis("verbo", jp(v.k, 20)) + vis("leitura", v.r) + vis("grupo", Z.VB_GRUPO[v.grupo]) + vis("sentido (tradução do site)", v.pt) + `<div class="vis">${Z.btOuvir(v.k)}</div>`; Z.ligaOuvir(el, q("[data-v=st]"));
      q("[data-v=st]").innerHTML = `Na fonte: <span lang="en">"${v.en}"</span>. De onde vem o grupo: ${v.onde.join("; ")}.`; };
    el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => { filtro = b.dataset.g; desenha(); }));
    SIM.jaVbBanco._ult = { est, poe: (x) => { if (x.filtro) filtro = x.filtro; if (V[x.sel]) sel = x.sel; desenha(); } }; desenha(); };

  /* nome: "Que grupo? A estratégia de três passos contra a fonte" · matéria: Japonês · tema: JG09 */
  SIM.jaVbGrupoQuiz = (el, F) => { const V = Z.vbs(), OPS = [["godan", "grupo 1 (godan)"], ["ichidan", "grupo 2 (ichidan)"], ["irreg", "irregular"]]; let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outro verbo</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), gr = (v) => (Z.vbIrreg(v) ? "irreg" : v.grupo), pl = Z.placarVbIng();
    const est = () => ({ k: V[k].k, r: V[k].r, certa: OPS.findIndex((o) => o[0] === gr(V[k])), feito, certas, total, n: V.length });
    const desenha = (msg) => { const v = V[k];
      q("[data-v=pal]").innerHTML = `<div style="margin-bottom:10px">${jp(v.k, 40)}<br><i>${v.r}</i> · ${v.pt}</div><div class="bts" style="justify-content:center">${OPS.map((o, j) => `<button class="bt" data-o="${j}">${o[1]}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (OPS[+b.dataset.o][0] === gr(v)) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("a estratégia de três passos, no banco", `${pl.bate} de ${pl.total}`);
      q("[data-v=st]").innerHTML = msg || "Passo 1: é uma das sete exceções comuns? Passo 2: rima com -iru ou -eru? Passo 3: é する ou 来る? O banco tem de propósito os verbos que a fonte cita como armadilha."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * V.length); } while (n === k); k = n; feito = false; resp = -1; desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const v = V[k], ok = OPS[j][0] === gr(v), g = Z.vbIngenua(v), bate = g.grupo === v.grupo; if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${Z.vbHtml(v)}: ${Z.VB_GRUPO[v.grupo]} (${v.onde.join("; ")}). A estratégia de três passos para no passo ${g.passo} e diz "${Z.VB_CURTO[g.grupo]}": ${bate ? "bate com a fonte" : "<b>erra</b>; é um dos verbos que rimam com -iru ou -eru e são do grupo 1"}.`); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaVbGrupoQuiz._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Monte a forma, passo a passo" · matéria: Japonês · tema: JG09 */
  SIM.jaVbMonta = (el, F, o) => { o = o || {}; const formas = o.formas || ["masu"], V = Z.vbs(), FP = J().VERBS.formaPt; let forma = formas[0], sel = V.findIndex((v) => v.f[forma] && !Z.vbIrreg(v)), passo = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts">${formas.length > 1 ? formas.map((f) => `<button class="bt peq" data-f="${f}">${FP[f]}</button>`).join("") : ""}<button class="bt peq" data-a="passo">próximo passo</button><button class="bt peq" data-a="tudo">mostrar tudo</button></div><div class="palco" data-v="pal" style="padding:10px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const v = V[sel], g = Z.vbRegra(v, forma), f = Z.vbFonte(v, forma); return { sel, k: v.k, r: v.r, forma, passo, regra: g ? g.k : null, regraR: g ? g.r : null, fonte: f ? f.k : null, fonteR: f ? f.r : null, bate: Z.vbBate(v, forma), irreg: Z.vbIrreg(v), placar: Z.placarVb(forma) }; };
    const desenha = () => { const v = V[sel], g = Z.vbRegra(v, forma), f = Z.vbFonte(v, forma), P = Z.vbPassos(v, forma), pl = Z.placarVb(forma); el.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === forma)));
      q("[data-v=pal]").innerHTML = `<div class="bts" style="flex-wrap:wrap;justify-content:center">${V.map((x, i) => `<button class="bt peq" data-c="${i}" aria-pressed="${i === sel}" style="white-space:nowrap${x.f[forma] ? "" : ";opacity:.6"}">${jp(x.k, 16)}</button>`).join("")}</div><div style="margin:12px auto 0;max-width:620px">${Z.vbIrreg(v) ? `<p><b>Irregular.</b> A regra não se aplica a ${jp(v.k, 18)}: a forma vem direto da tabela da fonte.</p>` : `<ol>${P.map((t, i) => `<li style="${i < passo ? "" : "visibility:hidden"}">${t.replace(/([\u3040-\u30ff\u4e00-\u9fff]+)/g, (m) => jp(m, 18))}</li>`).join("")}</ol>`}</div>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.c; passo = 0; desenha(); }));
      const fim = Z.vbIrreg(v) || passo >= 2;
      q("[data-v=lt]").innerHTML = vis("verbo", `${jp(v.k, 20)} <i>${v.r}</i>`) + vis("grupo", Z.VB_CURTO[v.grupo]) + vis("pela regra", fim && g ? `${jp(g.k, 20)} <i>${g.r}</i>` : Z.vbIrreg(v) ? "—" : "?") + vis("na fonte", fim ? (f ? `${jp(f.k, 20)} <i>${f.r}</i>` : "não escreve") : "?") + vis("regra × fonte, no banco", `${pl.bate} de ${pl.total}`);
      q("[data-v=st]").innerHTML = !fim ? `Forma: ${FP[forma]}. Na fonte, a receita é "${J().VERBS.regraF[forma].join("; ")}". Clique em "próximo passo".` : Z.vbIrreg(v) ? `Os dois irregulares ficam fora da regra e do placar (${pl.irreg} formas vêm só da tabela).` : f ? (Z.vbBate(v, forma) ? `A regra do site dá a mesma forma que a fonte escreve (${f.onde.join("; ")}).${f.var.length ? ` A fonte também a escreve em kana: ${f.var.join(", ")}.` : ""}` : "<b>A regra não dá a forma da fonte.</b> Vale a da fonte.") : "A fonte não escreve esta forma deste verbo: o resultado acima é só da regra do site, sem conferência."; };
    el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { forma = b.dataset.f; passo = 0; desenha(); }));
    q("[data-a=passo]").addEventListener("click", () => { passo = Math.min(2, passo + 1); desenha(); }); q("[data-a=tudo]").addEventListener("click", () => { passo = 2; desenha(); });
    SIM.jaVbMonta._ult = { est, poe: (x) => { if (x.forma && formas.includes(x.forma)) forma = x.forma; if (V[x.sel]) sel = x.sel; passo = x.passo === undefined ? 0 : x.passo; desenha(); } }; desenha(); };

  /* nome: "Escreva a forma do verbo" · matéria: Japonês · tema: JG09, JG10, JG12, JG13 */
  SIM.jaVbEscreve = (el, F, o) => { o = o || {}; const formas = o.formas || ["masu"], FP = J().VERBS.formaPt, P = formas.flatMap((f) => Z.vbCom(f).map((v) => ({ v, f }))); let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="bts" style="justify-content:center"><input data-v="in" type="text" autocomplete="off" spellcheck="false" style="width:220px" aria-label="leitura em letras latinas"><button class="bt" data-a="ok">conferir</button><button class="bt peq" data-a="prox">outro</button></div><div data-v="tec"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"); Z.teclado(inp, q("[data-v=tec]"));
    const est = () => ({ k: P[k].v.k, r: P[k].v.r, forma: P[k].f, certa: P[k].v.f[P[k].f].r, feito, certas, total, n: P.length });
    const desenha = (msg) => { const x = P[k]; q("[data-v=pal]").innerHTML = `${jp(x.v.k, 36)}<br><i>${x.v.r}</i> · ${x.v.pt} · ${Z.VB_CURTO[x.v.grupo]}<br><small>Escreva, em letras latinas, a forma <b>${FP[x.f]}</b>.</small>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("formas das fontes no sorteio", P.length); q("[data-v=st]").innerHTML = msg || "A resposta aceita é a leitura que a fonte escreve."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k && P.length > 1); k = n; feito = false; inp.value = ""; desenha(); };
    const norm = (t) => Z.normLeitura(t).replace(/ou/g, "ō");
    const confere = (t) => { if (feito) return; if (t !== undefined) inp.value = t; const x = P[k], f = x.v.f[x.f]; if (!inp.value.trim()) return; feito = true; total++; const ok = norm(inp.value) === norm(f.r); if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(f.k)} <i>${f.r}</i> (${f.onde.join("; ")}).`); };
    q("[data-a=ok]").addEventListener("click", () => confere()); inp.addEventListener("keydown", (e) => { if (e.key === "Enter") confere(); }); q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaVbEscreve._ult = { est, nova, confere, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Mesma leitura, grupos diferentes" · matéria: Japonês · tema: JG09 */
  SIM.jaVbPares = (el, F) => { const PR = J().VERBS.pares, FP = J().VERBS.formaPt; let sel = 1, rnd = Math.random, perg = null, feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts">${PR.map((p, i) => `<button class="bt peq" data-p="${i}"><i>${p.r}</i></button>`).join("")}<button class="bt peq" data-a="perg">pergunta</button></div><div class="palco" data-v="pal" style="padding:10px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), dois = (p) => [Z.vb(p.godan.k, p.r), Z.vb(p.ichidan.k, p.r)];
    /* perguntas: formas que a fonte escreve e que não são iguais nos dois verbos do par */
    const PERG = PR.flatMap((p) => { const [a, b] = dois(p); return Object.keys(a.f).filter((f) => b.f[f] && a.f[f].r !== b.f[f].r).flatMap((f) => [{ p, f, v: a, o: b }, { p, f, v: b, o: a }]); });
    const est = () => ({ sel, r: PR[sel].r, perg: perg ? { r: perg.v.f[perg.f].r, certa: perg.v.k, forma: perg.f } : null, feito, certas, total, nPerg: PERG.length, nPares: PR.length });
    const desenha = (msg) => { const p = PR[sel], [a, b] = dois(p), fs = um(Object.keys(a.f).concat(Object.keys(b.f))); el.querySelectorAll("[data-p]").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.p === sel && !perg)));
      if (perg) { const x = perg; q("[data-v=pal]").innerHTML = `<div style="text-align:center"><div style="font-size:26px;margin-bottom:8px"><i>${x.v.f[x.f].r}</i></div><p>De qual verbo é esta forma (${FP[x.f]})?</p><div class="bts" style="justify-content:center">${perg.ops.map((v, j) => `<button class="bt" data-o="${j}">${jp(v.k, 20)} ${v.pt} · ${Z.VB_CURTO[v.grupo]}</button>`).join("")}</div></div>`;
        el.querySelectorAll("[data-o]").forEach((bt) => { bt.addEventListener("click", () => responde(+bt.dataset.o)); if (feito) { if (perg.ops[+bt.dataset.o] === x.v) bt.style.borderColor = "var(--ok)"; else if (+bt.dataset.o === resp) bt.style.borderColor = "var(--bad)"; } }); }
      else q("[data-v=pal]").innerHTML = `<table class="tb" style="margin:0 auto"><tr><th></th><th>${jp(a.k, 20)} <i>${a.r}</i><br><small>${a.pt} · ${Z.VB_CURTO[a.grupo]}</small></th><th>${jp(b.k, 20)} <i>${b.r}</i><br><small>${b.pt} · ${Z.VB_CURTO[b.grupo]}</small></th></tr>${fs.length ? fs.map((f) => `<tr><th style="text-align:left">${FP[f]}</th>${[a, b].map((v) => `<td>${v.f[f] ? `${jp(v.f[f].k, 18)} <i>${v.f[f].r}</i>` : "—"}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="3"><small>A fonte só dá a forma de dicionário e o sentido deste par.</small></td></tr>`}</table>`;
      q("[data-v=lt]").innerHTML = vis("pares na tabela da fonte", PR.length) + vis("acertos nesta sessão", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = msg || (perg ? "Olhe o que vem antes da terminação: o grupo 1 guarda o r (kiri-, kaeri-); o grupo 2 perde o ru inteiro." : `Na forma de dicionário os dois se leem <i>${p.r}</i>. ${J().NOTAS.gi_amb.pt}`); };
    const pergunta = () => { let n; do { n = PERG[Math.floor(rnd() * PERG.length)]; } while (perg && n.v === perg.v && n.f === perg.f && PERG.length > 1); perg = { ...n, ops: rnd() < 0.5 ? [n.v, n.o] : [n.o, n.v] }; feito = false; resp = -1; sel = PR.indexOf(n.p); desenha(); };
    const responde = (j) => { if (feito || !perg) return; feito = true; total++; resp = j; const ok = perg.ops[j] === perg.v; if (ok) certas++; const x = perg; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} <i>${x.v.f[x.f].r}</i> = ${jp(x.v.f[x.f].k)}, de ${Z.vbHtml(x.v)} (${Z.VB_CURTO[x.v.grupo]}). O outro verbo daria <i>${x.o.f[x.f].r}</i>.`); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.p; perg = null; desenha(); })); q("[data-a=perg]").addEventListener("click", pergunta);
    SIM.jaVbPares._ult = { est, pergunta, responde, poe: (x) => { if (PR[x.sel]) { sel = x.sel; perg = null; desenha(); } }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; perg = null; pergunta(); } }; desenha(); };

  /* nome: "Classifique pelo negativo" · matéria: Japonês · tema: JG09 */
  SIM.jaVbNegLab = (el, F) => { const IT = J().VERBS.classe.map((c) => ({ k: c.k, r: c.r, grupo: c.grupo, pt: c.pt, onde: "tabela de classificação" })).concat(Z.vbCom("nai").map((v) => ({ k: v.f.nai.k, r: v.f.nai.r, grupo: v.grupo, pt: "não " + v.pt, onde: v.f.nai.onde.join("; ") }))); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:10px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), pl = Z.placarVbNeg();
    const est = () => { const x = IT[sel], p = Z.vbPeloNeg(x.k, x.r); return { sel, k: x.k, grupo: x.grupo, ult: p.ult, vogal: p.vogal, diz: p.grupo, n: IT.length, placar: pl }; };
    const desenha = () => { const x = IT[sel], p = Z.vbPeloNeg(x.k, x.r), irreg = x.grupo === "suru" || x.grupo === "kuru", pos = x.k.length - 3;
      q("[data-v=pal]").innerHTML = `<div class="bts" style="flex-wrap:wrap;justify-content:center">${IT.map((y, i) => `<button class="bt peq" data-c="${i}" aria-pressed="${i === sel}" style="white-space:nowrap">${jp(y.k, 16)}</button>`).join("")}</div><div style="text-align:center;margin-top:14px">${[...x.k].map((c, i) => `<span lang="ja" style="font:500 40px/1.2 ${JA};${i === pos ? "color:var(--mod);border-bottom:3px solid var(--mod)" : i > pos ? "opacity:.45" : ""}">${c}</span>`).join("")}<br><i>${x.r}</i> · ${x.pt}</div>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.c; desenha(); }));
      q("[data-v=lt]").innerHTML = vis("antes de ない", `${jp(p.ult, 20)} <i>${(x.r.slice(0, -3).match(/(sh|ch|ts|[kgsztdnhbpmyrw])?[aiueo]$/) || [""])[0]}</i>`) + vis("rima com", p.vogal ? "-" + p.vogal : "?") + vis("a regra diz", p.grupo ? Z.VB_CURTO[p.grupo] : "não decide") + vis("a fonte diz", Z.VB_CURTO[x.grupo]) + vis("regra × fonte", `${pl.bate} de ${pl.total}`);
      q("[data-v=st]").innerHTML = irreg ? `<b>Exceção que a fonte avisa.</b> ${J().NOTAS.gi_exc.pt}` : `Rima com -a: grupo 1. Rima com -i ou -e: grupo 2. (${x.onde}.) Os dois irregulares, ${pl.irreg.join(" e ")}, ficam fora da conta, como a fonte manda.`; };
    SIM.jaVbNegLab._ult = { est, poe: (x) => { if (IT[x.sel]) { sel = x.sel; desenha(); } } }; desenha(); };
})();
