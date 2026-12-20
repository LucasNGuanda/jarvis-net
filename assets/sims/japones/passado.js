/* Japonês · passado e negativo (JG10).
   Tudo sai de SIM.JA.PASS (GERADO): as tabelas do perfectivo (-ta) e do negativo (-nai) das páginas de conjugação da Wikipedia,
   o par 無い → 無かった, os pares de polidez da seção "Politeness stylization" e as frases de exemplo com a leitura.
   Do site, e medido contra essas tabelas (o placar é calculado na hora):
     · a regra do -ta: pegar a forma continuativa (o último kana na coluna do i), aplicar a mudança de som da tabela "onbin"
       (SIM.JA.VERBS.onbin) e juntar た, ou だ quando a tabela diz que o t fica sonoro; no grupo 2, tirar o る e juntar た;
     · a regra do -nai: a regra do JG09 (último kana na coluna do a, ou tirar o る) + ない;
     · -nakatta = -nai com ない trocado por なかった; os polidos = ます trocado por ません, ました, ませんでした.
   Na leitura em letras latinas, o site escreve a vogal longa final ū como uu antes de aplicar a regra (言う yū → yuu). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const um = (a) => [...new Set(a)];

  Z.paTab = (forma) => J().PASS[forma];
  Z.PA_FORMA = { ta: "passado (-ta)", nai: "negativo (-nai)", nakatta: "passado negativo (-nakatta)" };
  const kanaDe = (c) => J().KANA.find((x) => x.h === c && x.h.length === 1) || null;
  const longa = (r) => r.replace(/ū$/, "uu");
  Z.paIrreg = (x) => x.grupo === "suru" || x.grupo === "kuru";
  /* regra do -ta: devolve { k, r, passos } ou null (irregulares) */
  Z.paTaRegra = (x, o) => { o = o || {}; if (Z.paIrreg(x)) return null; const r0 = longa(x.r);
    if (x.grupo === "ichidan") { if (!x.k.endsWith("る") || !r0.endsWith("ru")) return null; return { k: x.k.slice(0, -1) + "た", r: r0.slice(0, -2) + "ta", passos: ["grupo 2: tira o る", "junta た (ta)"] }; }
    if (x.k === "行く" && !o.semExc) return { k: "行った", r: "itta", passos: ["行く é a exceção da fonte: a forma continuativa 行き vira 行っ", "junta た (ta)"], exc: true };
    const ult = x.k.slice(-1), a = kanaDe(ult), i = Z.vbKana(ult, "i"); if (!a || !i || !r0.endsWith(a.r)) return null;
    const base = x.k.slice(0, -1), rb = r0.slice(0, -a.r.length), on = J().VERBS.onbin.find((b) => b.fins.some((f) => f[0] === i.h));
    if (!on) return { k: base + i.h + "た", r: rb + i.r + "ta", passos: [`continuativa: ${ult} → ${i.h} (${i.r})`, `${i.h} não está na tabela das mudanças de som: fica como está`, "junta た (ta)"] };
    const vira = on.ex[0].k.slice(-2, -1), d = on.voz ? "だ" : "た", rd = on.voz ? "da" : "ta";
    const rv = vira === "っ" ? "t" : vira === "ん" ? "n" : "i", rf = vira === "っ" ? "tta" : rv + rd;
    return { k: base + vira + d, r: rb + rf, passos: [`continuativa: ${ult} → ${i.h} (${i.r})`, `mudança de som: ${i.h} ${on.pt}`, `junta ${d} (${rd})`] }; };
  /* regra do -nai (a do JG09) */
  Z.paNaiRegra = (x) => { if (Z.paIrreg(x)) return null; const g = Z.vbRegra({ k: x.k, r: longa(x.r), grupo: x.grupo }, "nai"); if (!g) return null;
    return { k: g.k, r: g.r, passos: x.grupo === "ichidan" ? ["grupo 2: tira o る", "junta ない (nai)"] : [`irrealis: ${g.base.sai} → ${g.base.entra} (coluna do a)`, "junta ない (nai)"] }; };
  Z.paRegra = (x, forma, o) => (forma === "ta" ? Z.paTaRegra(x, o) : Z.paNaiRegra(x));
  /* compara com a tabela: "pri" (a forma com glosa da fonte), "var" (uma das outras formas da mesma linha) ou "nao" */
  Z.paBate = (x, forma, o) => { const g = Z.paRegra(x, forma, o); if (!g) return null; if (g.k === x.f.k && x.f.rs.includes(g.r)) return "pri";
    return x.var.some((v) => v.k === g.k && v.r.split("/").includes(g.r)) ? "var" : "nao"; };
  Z.placarPa = (forma, o) => { const L = Z.paTab(forma), p = { total: 0, pri: 0, var: 0, nao: [], irreg: [], varLista: [] };
    L.forEach((x) => { const b = Z.paBate(x, forma, o); if (b === null) { p.irreg.push(x.k); return; } p.total++; if (b === "pri") p.pri++; else if (b === "var") { p.var++; p.varLista.push(x.k); } else p.nao.push(x.k); }); return p; };
  /* -nakatta e os polidos: troca de terminação, medida contra o que as fontes escrevem */
  /* a fonte diz que -nai é gramaticalmente um adjetivo e que o passado dele é -nakatta (← -naku + atta): o site troca o い final por かった */
  Z.paNakatta = (k, r) => (k.endsWith("い") && r.endsWith("ai") ? { k: k.slice(0, -1) + "かった", r: r.slice(0, -1) + "katta" } : null);
  Z.placarNakatta = () => { const o = { total: 0, bate: 0, foge: [] }; const um1 = (nk, nr, fk, fr) => { const g = Z.paNakatta(nk, nr); o.total++; if (g && g.k === fk && g.r === fr) o.bate++; else o.foge.push(nk); };
    Z.vbs().forEach((v) => { if (v.f.nai && v.f.nakatta) um1(v.f.nai.k, v.f.nai.r, v.f.nakatta.k, v.f.nakatta.r); });
    const n = J().PASS.nakatta; um1(n.k, n.r, n.f.k, n.f.r); return o; };
  Z.PA_POL = { masen: ["masu", "ません", "masen"], mashita: ["masu", "ました", "mashita"], masendeshita: ["masu", "ませんでした", "masen deshita"] };
  Z.paPolido = (r, t) => { const R = Z.PA_POL[t]; return R && r.endsWith("masu") ? r.slice(0, -4) + R[2] : null; };
  Z.placarPol = () => { const P = J().PASS.pol, masu = {}; P.filter((p) => p.t === "masu").forEach((p) => { masu[p.de] = p.para; });
    const sim = { kakanai: "kaku", kakanakatta: "kaku", kaita: "kaku", nai: "aru", nakatta: "aru", atta: "aru" }, o = { total: 0, bate: 0, foge: [] };
    P.filter((p) => p.t !== "masu").forEach((p) => { const base = masu[sim[p.de]]; const g = base ? Z.paPolido(base, p.t) : null; o.total++; if (g === p.para) o.bate++; else o.foge.push(p.de); }); return o; };
  /* banco das oito formas: cada casa vem da fonte (onde) ou da regra do site (regra: true) */
  Z.PA_CASAS = [["dic", "afirmativo", "não passado", "simples"], ["nai", "negativo", "não passado", "simples"], ["ta", "afirmativo", "passado", "simples"], ["nakatta", "negativo", "passado", "simples"],
    ["masu", "afirmativo", "não passado", "polido"], ["masen", "negativo", "não passado", "polido"], ["mashita", "afirmativo", "passado", "polido"], ["masendeshita", "negativo", "passado", "polido"]];
  Z.paVerbos = () => { const M = new Map(), poe = (k, r, grupo, pt) => { const ch = k + "|" + r; if (!M.has(ch)) M.set(ch, { k, r, grupo, pt }); return M.get(ch); };
    Z.vbs().forEach((v) => { if (v.f.ta || v.f.nai) poe(v.k, v.r, v.grupo, v.pt); });
    ["ta", "nai"].forEach((f) => Z.paTab(f).forEach((x) => poe(x.k, x.r, x.grupo, x.pt))); return [...M.values()]; };
  Z.paCasas = (v) => { const c = { dic: { k: v.k, r: v.r, onde: "forma de dicionário" } }, b = Z.vb(v.k, v.r), fonte = (f, x) => { if (x) c[f] = { k: x.k, r: x.r, onde: "fonte" }; };
    fonte("nai", b && b.f.nai); fonte("ta", b && b.f.ta); fonte("nakatta", b && b.f.nakatta); fonte("masu", b && b.f.masu);
    ["ta", "nai"].forEach((f) => { const x = Z.paTab(f).find((y) => y.k === v.k && y.r === v.r); if (x && !c[f]) c[f] = { k: x.f.k, r: x.f.r, onde: "fonte" }; });
    if (v.k === "書く") J().PASS.pol.forEach((p) => { if (p.de === "kaku" || p.de === "kakanai" || p.de === "kaita" || p.de === "kakanakatta") { const t = p.t; if (!c[t]) c[t] = { k: null, r: p.para, onde: "fonte" }; } });
    const x = { k: v.k, r: v.r, grupo: v.grupo };
    if (!c.nai) { const g = Z.paNaiRegra(x); if (g) c.nai = { k: g.k, r: g.r, regra: true }; }
    if (!c.ta) { const g = Z.paTaRegra(x); if (g) c.ta = { k: g.k, r: g.r, regra: true }; }
    if (!c.nakatta && c.nai) { const g = Z.paNakatta(c.nai.k, c.nai.r); if (g) c.nakatta = { k: g.k, r: g.r, regra: true }; }
    if (!c.masu) { const g = Z.paIrreg(x) ? null : Z.vbRegra({ k: v.k, r: longa(v.r), grupo: v.grupo }, "masu"); if (g) c.masu = { k: g.k, r: g.r, regra: true }; }
    if (c.masu) ["masen", "mashita", "masendeshita"].forEach((t) => { const R = Z.PA_POL[t]; const r = Z.paPolido(c.masu.r, t);
      if (!r) return; const k = c.masu.k && c.masu.k.endsWith("ます") ? c.masu.k.slice(0, -2) + R[1] : null;
      if (!c[t]) c[t] = { k, r, regra: true }; else if (!c[t].k) c[t].k = k; });
    return c; };
  /* opções erradas de uma forma: as outras terminações possíveis (todas as mudanças de som, a regra do outro grupo), sem nenhuma forma que a fonte aceite */
  Z.paErradas = (x, forma) => { const r0 = longa(x.r), err = [];
    if (forma === "ta") { const st = x.k.slice(0, -1), rs = r0.replace(/(tsu|ru|u|ku|gu|mu|bu|nu|su)$/, "");
      [["った", "tta"], ["んだ", "nda"], ["いた", "ita"], ["いだ", "ida"], ["した", "shita"], ["った", "tta"]].forEach(([a, b]) => err.push({ k: st + a, r: rs + b }));
      if (x.k.endsWith("る")) err.push({ k: x.k.slice(0, -1) + "た", r: r0.slice(0, -2) + "ta" }); err.push({ k: x.k + "た", r: r0 + "ta" }); }
    else { const st = x.k.slice(0, -1), rs = r0.replace(/(tsu|ru|u|ku|gu|mu|bu|nu|su)$/, "");
      if (x.k.endsWith("る")) { err.push({ k: st + "らない", r: r0.slice(0, -2) + "ranai" }); err.push({ k: st + "ない", r: r0.slice(0, -2) + "nai" }); }
      err.push({ k: x.k.slice(0, -1) + "ない", r: rs + "nai" }); err.push({ k: x.k + "ない", r: r0 + "nai" });
      const i = Z.vbKana(x.k.slice(-1), "i"); if (i) err.push({ k: st + i.h + "ない", r: rs + i.r + "nai" }); }
    const aceitas = [x.f.k, ...x.var.map((v) => v.k)];
    const vistas = new Set(); return err.filter((e) => { if (aceitas.includes(e.k) || vistas.has(e.k)) return false; vistas.add(e.k); return true; }); };
  Z.paSorteaveis = (forma) => Z.paTab(forma).filter((x) => !Z.paIrreg(x) && Z.paErradas(x, forma).length >= 3);
  /* frases da fonte */
  Z.paFrases = (tipo) => J().PASS.frases.filter((f) => !tipo || f.tipo === tipo);
  Z.paTokens = (f) => { const ts = f.ro.split(/\s+/).filter(Boolean), marca = new Array(ts.length).fill(false), lim = (t) => t.replace(/[^A-Za-zāīūēō'-]/g, "").toLowerCase();
    const alvo = f.tipo === "ta" ? /(ta|da)$/ : /(nai|nakatta|masen)$/;
    f.bro.forEach((b) => { const ps = b.split(/\s+/).map(lim); for (let i = 0; i + ps.length <= ts.length; i++) { if (ps.every((p, j) => lim(ts[i + j]) === p)) { for (let j = 0; j < ps.length; j++) if (alvo.test(ps[j])) marca[i + j] = true; } } });
    return ts.map((t, i) => ({ t, m: marca[i] })); };
  Z.paFraseHtml = (f, tam) => { let j = f.jp; f.bjp.forEach((b) => { j = j.replace(b, `<b style="color:var(--materia)">${b}</b>`); }); return jp(j, tam || 22); };

  /* nome: "O passado e o negativo pela regra, contra a tabela da fonte" · matéria: Japonês · tema: JG10 */
  SIM.jaPaRegra = (el, F) => { let forma = "ta", sel = 0, semExc = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="fm" style="justify-content:center"><button class="bt" data-f="ta" aria-pressed="true">passado (-ta)</button><button class="bt" data-f="nai">negativo (-nai)</button><button class="bt peq" data-a="exc" aria-pressed="false">sem a exceção de 行く</button></div><div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:10px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), L = () => Z.paTab(forma);
    const est = () => { const x = L()[sel], g = Z.paRegra(x, forma, { semExc }); return { forma, k: x.k, regra: g ? g.k : null, regraR: g ? g.r : null, fonte: x.f.k, bate: Z.paBate(x, forma, { semExc }), placar: Z.placarPa(forma, { semExc }), semExc }; };
    const desenha = () => { const x = L()[sel], g = Z.paRegra(x, forma, { semExc }), b = Z.paBate(x, forma, { semExc }), p = Z.placarPa(forma, { semExc });
      q("[data-v=vs]").innerHTML = L().map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      const vs = x.var.length ? `<br><small>outras formas na mesma linha da tabela: ${x.var.map((v) => `${jp(v.k, 16)} <i>${v.r}</i>`).join(" · ")}</small>` : "";
      q("[data-v=pal]").innerHTML = `${jp(x.k, 34)} <i>${x.rs.join(" / ")}</i> · ${x.pt} · ${Z.VB_CURTO[x.grupo]}<br>` + (g ? `<ol style="text-align:left;display:inline-block;margin:6px 0">${g.passos.map((s) => `<li>${s}</li>`).join("")}</ol><br>regra do site: ${jp(g.k, 24)} <i>${g.r}</i>` : `<small>Irregular: a forma vem da tabela, sem regra.</small>`) +
        `<br>tabela da fonte: ${jp(x.f.k, 24)} <i>${x.f.rs.join(" / ")}</i> ("${x.f.en}")${vs}`;
      q("[data-v=lt]").innerHTML = vis("a regra dá a forma com glosa", `${p.pri} de ${p.total}`) + vis("dá outra forma da mesma linha", p.var) + vis("não bate", p.nao.length ? p.nao.join(" ") : "nenhum") + vis("irregulares, fora da regra", p.irreg.join(" "));
      q("[data-v=st]").innerHTML = b === null ? "する e 来る não passam pela regra." : b === "pri" ? "<b>Bate</b> com a forma que a tabela dá com a glosa." : b === "var" ? "A regra dá uma forma que a tabela traz na mesma linha, mas a forma com glosa é outra." : "<b>Não bate.</b>"; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.f) { forma = t.dataset.f; sel = 0; q("[data-v=fm]").querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(b === t))); desenha(); }
      else if (t.dataset.a === "exc") { semExc = !semExc; t.setAttribute("aria-pressed", String(semExc)); desenha(); }
      else if (t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaPaRegra._ult = { est, poe: (f, i) => { forma = f; sel = i; desenha(); }, exc: (v) => { semExc = !!v; desenha(); } }; desenha(); };

  /* nome: "As oito formas de um verbo" · matéria: Japonês · tema: JG10 */
  SIM.jaPaGrade = (el, F) => { const V = Z.paVerbos(); let sel = V.findIndex((v) => v.k === "書く"); if (sel < 0) sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const cel = (c) => !c ? `<td><small>sem dado</small></td>` : `<td>${c.k ? jp(c.k, 18) + "<br>" : ""}<i>${c.r}</i><br><small>${c.regra ? "montada pelo site" : "fonte"}</small></td>`;
    const est = () => { const c = Z.paCasas(V[sel]); const o = {}; Object.keys(c).forEach((k) => { o[k] = { k: c[k].k, r: c[k].r, regra: !!c[k].regra }; }); return { k: V[sel].k, casas: o, n: V.length }; };
    const desenha = () => { const v = V[sel], c = Z.paCasas(v);
      q("[data-v=vs]").innerHTML = V.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      const C = (f) => cel(c[f]);
      q("[data-v=pal]").innerHTML = `${jp(v.k, 30)} <i>${v.r}</i> · ${v.pt} · ${Z.VB_CURTO[v.grupo]}<table class="tb" style="margin:8px auto;text-align:center"><tr><th></th><th>não passado</th><th>passado</th></tr>` +
        `<tr><th>simples, afirmativo</th>${C("dic")}${C("ta")}</tr><tr><th>simples, negativo</th>${C("nai")}${C("nakatta")}</tr><tr><th>polido, afirmativo</th>${C("masu")}${C("mashita")}</tr><tr><th>polido, negativo</th>${C("masen")}${C("masendeshita")}</tr></table>`;
      const n = Object.values(c).filter((x) => x.regra).length;
      q("[data-v=st]").innerHTML = n ? `${n} das casas foram montadas pela regra do site (a fonte não escreve essas formas deste verbo).` : "Todas as casas vêm das fontes."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("[data-i]"); if (t) { sel = +t.dataset.i; desenha(); } });
    SIM.jaPaGrade._ult = { est, poe: (k) => { const i = V.findIndex((v) => v.k === k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* nome: "Qual é a forma? Passado e negativo" · matéria: Japonês · tema: JG10 */
  SIM.jaPaQuiz = (el, F) => { let forma = "ta", rnd = Math.random, k = -1, feito = false, certas = 0, total = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="fm" style="justify-content:center"><button class="bt" data-f="ta" aria-pressed="true">passado (-ta)</button><button class="bt" data-f="nai">negativo (-nai)</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ops" style="justify-content:center;flex-wrap:wrap"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), P = () => Z.paSorteaveis(forma);
    const est = () => { const x = P()[k]; return { forma, k: x.k, certa: x.f.k, ops: ops.map((o) => o.k), feito, certas, total, n: P().length }; };
    const desenha = (msg) => { const x = P()[k];
      q("[data-v=pal]").innerHTML = `${jp(x.k, 36)} <i>${x.rs.join(" / ")}</i> · ${x.pt} · ${Z.VB_CURTO[x.grupo]}<br><small>Qual é a forma <b>${Z.PA_FORMA[forma]}</b> que a tabela da fonte dá com a glosa?</small>`;
      q("[data-v=ops]").innerHTML = ops.map((o, i) => `<button class="bt" data-o="${i}"${feito ? " disabled" : ""}>${jp(o.k, 20)} <i>${o.r}</i></button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("verbos no sorteio", P().length);
      q("[data-v=st]").innerHTML = msg || "As opções erradas são as outras terminações que uma regra mal aplicada daria."; };
    const nova = () => { const L = P(); let n; do { n = Math.floor(rnd() * L.length); } while (n === k && L.length > 1); k = n; feito = false; const x = L[k];
      ops = emb([{ k: x.f.k, r: x.f.r, ok: true }].concat(emb(Z.paErradas(x, forma), rnd).slice(0, 3)), rnd); desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const o = ops[i], x = P()[k]; if (o.ok) certas++; const g = Z.paRegra(x, forma);
      desenha(`${o.ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} A tabela dá ${jp(x.f.k)} <i>${x.f.r}</i>.` + (g ? ` Pela regra: ${g.passos.join("; ")}.` : "")); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.f) { forma = t.dataset.f; k = -1; q("[data-v=fm]").querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(b === t))); nova(); }
      else if (t.dataset.o !== undefined) responde(+t.dataset.o); else if (t.dataset.a === "prox") nova(); });
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt peq" data-a="prox">outro verbo</button></div>`);
    SIM.jaPaQuiz._ult = { est, nova, responde, forma: (f) => { forma = f; k = -1; nova(); }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Do simples ao polido" · matéria: Japonês · tema: JG10 */
  SIM.jaPaPolido = (el, F) => { const P = J().PASS.pol.filter((p) => p.t !== "masu"), M = J().PASS.pol.filter((p) => p.t === "masu"); let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="tab" style="padding:8px;overflow-x:auto"></div><div class="palco" data-v="pal" style="padding:10px;text-align:center"></div><div class="bts" data-v="ops" style="justify-content:center;flex-wrap:wrap"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="prox">outro par</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), T = { masu: "-masu", masen: "-masen", mashita: "-mashita", masendeshita: "-masen deshita" };
    q("[data-v=tab]").innerHTML = `<table class="tb" style="margin:auto"><tr><th>simples</th><th>polido</th><th>sentido</th><th>terminação</th></tr>${J().PASS.pol.map((p) => `<tr><td><i>${p.de}</i></td><td><i>${p.para}</i></td><td>${p.pt}</td><td>${T[p.t]}</td></tr>`).join("")}</table>`;
    const est = () => ({ de: P[k].de, certa: P[k].para, ops: ops.slice(), feito, certas, total, placar: Z.placarPol() });
    const desenha = (msg) => { const p = P[k], pl = Z.placarPol();
      q("[data-v=pal]").innerHTML = `Forma simples: <b><i>${p.de}</i></b> ("${p.pt}").<br><small>Qual é a forma polida que a fonte dá? (A tabela acima está aberta de propósito: o treino é ler a regra nela.)</small>`;
      q("[data-v=ops]").innerHTML = ops.map((o, i) => `<button class="bt" data-o="${i}"${feito ? " disabled" : ""}><i>${o}</i></button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("regra ます → ません, ました, ませんでした", `${pl.bate} de ${pl.total} pares da fonte`);
      q("[data-v=st]").innerHTML = msg || "Os pares são todos da fonte (kaku e aru)."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k && P.length > 1); k = n; feito = false; const p = P[k];
      const outros = um(P.map((x) => x.para).concat(M.map((x) => x.para)).filter((x) => x !== p.para)); ops = emb([p.para].concat(emb(outros, rnd).slice(0, 3)), rnd); desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const ok = ops[i] === P[k].para; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} <i>${P[k].de}</i> → <i>${P[k].para}</i>.`); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.o !== undefined) responde(+t.dataset.o); else if (t.dataset.a === "prox") nova(); });
    SIM.jaPaPolido._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Ache a forma na frase da fonte" · matéria: Japonês · tema: JG10 */
  SIM.jaPaFrase = (el, F) => { const FR = Z.paFrases(); let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ts" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="prox">outra frase</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const f = FR[k]; return { jp: f.jp, tipo: f.tipo, tokens: Z.paTokens(f), feito, certas, total, n: FR.length }; };
    const desenha = (msg) => { const f = FR[k], ts = Z.paTokens(f);
      q("[data-v=pal]").innerHTML = (feito ? Z.paFraseHtml(f, 22) : jp(f.jp, 22)) + `<br><small>Clique na palavra que está ${f.tipo === "ta" ? "na forma em <b>-ta</b> (ou -da)" : "na forma <b>negativa</b>"}. Depois da resposta, a frase mostra o trecho que a fonte marca.</small>`;
      q("[data-v=ts]").innerHTML = ts.map((t, i) => `<button class="bt peq" data-t="${i}"${feito ? " disabled" : ""}${feito && t.m ? ' aria-pressed="true"' : ""}><i>${t.t}</i></button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("frases da fonte", FR.length);
      q("[data-v=st]").innerHTML = msg || "A leitura em letras latinas é a da fonte."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * FR.length); } while (n === k && FR.length > 1); k = n; feito = false; desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const f = FR[k], ok = Z.paTokens(f)[i].m; if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} A fonte marca: <i>${f.bro.join(" · ")}</i>. Função, segundo a fonte: <b>${f.fnpt}</b>.<br>Tradução do site: ${f.pt}<br><small lang="en">Na fonte: "${f.en}"</small>`); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.t !== undefined) responde(+t.dataset.t); else if (t.dataset.a === "prox") nova(); });
    SIM.jaPaFrase._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
