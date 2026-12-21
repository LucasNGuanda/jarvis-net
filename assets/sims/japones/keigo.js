/* Japonês · keigo, os níveis de polidez (JG20).
   Tudo sai de SIM.JA.KEIGO (GERADO: tabela dos verbos de forma própria, os três níveis com 待つ, a escala de よろしく, os títulos
   e os exemplos de bikago da "Honorific speech in Japanese"; frases sobre os títulos da "Japanese honorifics") e do banco de
   verbos do JG09.
   Do site, e medido (placares calculados na hora):
   - a coluna polida da tabela = a forma -masu pela regra do JG09, nos verbos que estão no banco (os irregulares pela tabela do JG09);
   - a regra produtiva que a fonte descreve (お + base da forma -masu + になる, respeitosa; お + base + する, humilde) aplicada aos
     verbos da tabela: a tabela é a das formas IRREGULARES (o título dela diz), então a regra deve errar quase sempre, e erra;
   - as formas que servem a mais de um verbo, contadas na tabela.
   Os treinos perguntam o que a TABELA da fonte escreve; uma forma da mesma linha nunca é oferecida como errada. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = () => J().KEIGO;

  Z.KG_COL = { dic: "forma de dicionário", pol: "polida (teineigo)", resp: "respeitosa (sonkeigo)", hum: "humilde (kenjōgo)" };
  Z.KG_CURTO = { dic: "dicionário", pol: "polida", resp: "respeitosa", hum: "humilde" };
  Z.kgVerbos = () => K().verbos;
  Z.kgLinha = (en) => K().verbos.find((v) => v.en === en) || null;

  /* ---------------- a coluna polida é a forma -masu do JG09? */
  Z.kgMasu = () => { const L = [];
    K().verbos.forEach((v) => v.dic.forEach((d, i) => { const p = v.pol[i]; if (!p) return; const b = Z.vbs().find((x) => x.k === d.k);
      if (!b) { L.push({ linha: v.en, k: d.k, tabela: p.k, banco: false }); return; }
      const g = Z.vbIrreg(b) ? Z.vbFonte(b, "masu") : Z.vbRegra(b, "masu");
      L.push({ linha: v.en, k: d.k, tabela: p.k, banco: true, regra: g ? g.k : null, via: Z.vbIrreg(b) ? "tabela do JG09" : "regra do JG09", bate: !!g && g.k === p.k }); }));
    return L; };
  Z.placarKgMasu = () => { const L = Z.kgMasu().filter((x) => x.banco); return { total: L.length, bate: L.filter((x) => x.bate).length, fora: Z.kgMasu().filter((x) => !x.banco).length }; };

  /* ---------------- a regra produtiva お〜になる / お〜する, aplicada à tabela das formas irregulares */
  Z.kgBase = (p) => (p && /ます$/.test(p.k) ? p.k.slice(0, -2) : null);
  Z.kgRegra = (v, i, col, o) => { const b = Z.kgBase(v.pol[i]); if (!b) return null; return ((o || {}).semO ? "" : "お") + b + (col === "resp" ? "になる" : "する"); };
  Z.kgRegraCasos = (col, o) => { const L = [];
    K().verbos.forEach((v) => { if (!v[col].length) return; v.dic.forEach((d, i) => { const g = Z.kgRegra(v, i, col, o); if (!g) return;
      L.push({ linha: v.en, pt: v.pt, k: d.k, regra: g, tabela: v[col].map((x) => x.k), bate: v[col].some((x) => x.k === g) }); }); });
    return L; };
  Z.placarKgRegra = (col, o) => { const L = Z.kgRegraCasos(col, o); return { total: L.length, bate: L.filter((x) => x.bate).length, quais: L.filter((x) => x.bate).map((x) => x.k) }; };

  /* ---------------- formas que servem a mais de um verbo */
  Z.kgMuitos = () => { const M = {};
    K().verbos.forEach((v) => ["resp", "hum"].forEach((c) => v[c].forEach((f) => { const k = c + "|" + f.k; (M[k] = M[k] || { col: c, k: f.k, r: f.r, linhas: [] }).linhas.push(v.pt); })));
    return Object.values(M).filter((x) => x.linhas.length > 1); };

  /* ---------------- treinos */
  Z.kgQuizItens = () => { const L = [];
    K().verbos.forEach((v) => ["resp", "hum"].forEach((c) => { if (v[c].length) L.push({ v, col: c, certas: v[c].map((x) => x.k) }); }));
    return L; };
  Z.kgErradas = (it) => { const proibidas = new Set([...it.v.dic, ...it.v.pol, ...it.v.resp, ...it.v.hum].map((x) => x.k).filter((k) => !it.certas.includes(k)));
    /* rodapé 1 da fonte: entre "existir (ser vivo)" e "vir / ir" a diferença se perde em algumas formas respeitosas; rodapé 2: as formas
       marcadas servem também a verbos parecidos. Essas nunca entram como erradas. */
    const out = []; K().verbos.forEach((w) => { if (w === it.v || (it.v.sup.includes("1") && w.sup.includes("1"))) return; w[it.col].forEach((f) => { if (!it.certas.includes(f.k) && !f.sup) out.push(f.k); }); });
    it.v[it.col === "resp" ? "hum" : "resp"].forEach((f) => { if (!it.certas.includes(f.k)) out.push(f.k); });
    it.v.dic.forEach((d, i) => { const g = Z.kgRegra(it.v, i, it.col); if (g && !it.certas.includes(g)) out.push(g); });
    /* uma forma que também é certa para este verbo nunca entra; formas da mesma linha em outra coluna entram (são de propósito) */
    return [...new Set(out)].filter((k) => !it.certas.includes(k) && (!proibidas.has(k) || it.v.resp.concat(it.v.hum).some((x) => x.k === k))); };
  Z.kgTipoItens = () => { const C = {}; K().verbos.forEach((v) => ["pol", "resp", "hum"].forEach((c) => v[c].forEach((f) => { (C[f.k] = C[f.k] || { k: f.k, r: f.r, cols: new Set(), linhas: [] }).cols.add(c); C[f.k].linhas.push(v.pt); })));
    return Object.values(C).filter((x) => x.cols.size === 1).map((x) => ({ k: x.k, r: x.r, col: [...x.cols][0], linhas: [...new Set(x.linhas)] })); };
  Z.kgPedidos = () => K().pedidos;
  Z.kgTitulos = () => K().titulos;

  /* nome: "A tabela dos verbos de forma própria" · matéria: Japonês · tema: JG20 */
  SIM.jaKgTabela = (el, F) => { const V = Z.kgVerbos(); let sel = 0, esconde = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt peq" data-a="esc" aria-pressed="false">esconder e lembrar (respeitosa e humilde)</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="palco" data-v="det" style="padding:10px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s); const vistos = new Set();
    const cel = (L, c, i) => (!L.length ? "<small>—</small>" : esconde && (c === "resp" || c === "hum") && !vistos.has(i + c) ? `<button class="bt peq" data-v2="${i}|${c}">mostrar</button>` : L.map((f) => `${jp(f.k, 16)}<br><small><i>${f.r}</i>${f.notaPt ? " · " + f.notaPt : ""}</small>`).join("<br>"));
    const est = () => ({ sel, linha: V[sel].en, masu: Z.placarKgMasu(), resp: Z.placarKgRegra("resp"), hum: Z.placarKgRegra("hum"), muitos: Z.kgMuitos().map((x) => x.k), esconde, vistos: vistos.size });
    const desenha = () => { q("[data-a=esc]").setAttribute("aria-pressed", String(esconde));
      q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>sentido</th><th>${Z.KG_CURTO.dic}</th><th>${Z.KG_CURTO.pol}</th><th>${Z.KG_CURTO.resp}</th><th>${Z.KG_CURTO.hum}</th></tr>${V.map((v, i) => `<tr${i === sel ? ' style="background:color-mix(in srgb,var(--mod) 14%,transparent)"' : ""}><td><button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${v.pt}</button>${v.sup.length ? "<sup>" + v.sup.join() + "</sup>" : ""}</td><td>${cel(v.dic, "dic", i)}</td><td>${cel(v.pol, "pol", i)}</td><td>${cel(v.resp, "resp", i)}</td><td>${cel(v.hum, "hum", i)}</td></tr>`).join("")}</table>` +
        K().rodape.map((r, j) => `<p><small><sup>${j + 1}</sup> ${r.pt} <span lang="en">(Na fonte: "${r.en}")</span></small></p>`).join("");
      const v = V[sel], R = v.dic.map((d, i) => [Z.kgRegra(v, i, "resp"), Z.kgRegra(v, i, "hum")]);
      q("[data-v=det]").innerHTML = `<p><b>${v.pt}</b> <small lang="en">("${v.en}")</small></p><p>pela regra お〜になる: ${R.map((r) => (r[0] ? jp(r[0], 17) : "—")).join(", ")} ${v.resp.length ? (v.resp.some((f) => R.some((r) => r[0] === f.k)) ? "· <b>a tabela escreve esta</b>" : "· a tabela escreve outra") : "· a tabela não dá forma respeitosa"}<br>pela regra お〜する: ${R.map((r) => (r[1] ? jp(r[1], 17) : "—")).join(", ")} ${v.hum.length ? (v.hum.some((f) => R.some((r) => r[1] === f.k)) ? "· <b>a tabela escreve esta</b>" : "· a tabela escreve outra") : "· a tabela não dá forma humilde"}</p>`;
      const e = est(); q("[data-v=lt]").innerHTML = vis("polida = -masu do JG09", `${e.masu.bate} de ${e.masu.total}`) + vis("お〜になる acerta a tabela", `${e.resp.bate} de ${e.resp.total}`) + vis("お〜する acerta a tabela", `${e.hum.bate} de ${e.hum.total}`) + vis("formas que servem a mais de um verbo", e.muitos.length);
      q("[data-v=st]").innerHTML = "A tabela da fonte se chama \"formas irregulares dos verbos respeitosos\": por isso a regra お〜になる quase nunca a refaz. A coluna polida, sim, é a forma -masu de sempre (conferida nos verbos que estão no banco do JG09)."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) sel = +t.dataset.i;
      else if (t.dataset.a === "esc") { esconde = !esconde; vistos.clear(); } else if (t.dataset.v2) { const [i, c] = t.dataset.v2.split("|"); vistos.add(i + c); } desenha(); });
    SIM.jaKgTabela._ult = { est, poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Qual é a forma respeitosa ou humilde?" · matéria: Japonês · tema: JG20 */
  SIM.jaKgQuiz = (el, F) => { const L = Z.kgQuizItens();
    Z.quiz(el, L, (it) => { const d = it.v.dic.map((x) => jp(x.k, 26)).join(" / ");
      return { id: it.v.en + it.col, pal: `<p>${d} · ${it.v.pt}</p><small>Que forma ${Z.KG_CURTO[it.col]} a tabela da fonte escreve?</small>`,
        certa: { v: it.certas[0], h: jp(it.certas[0], 20) }, erradas: Z.kgErradas(it).map((k) => ({ v: k, h: jp(k, 20) })),
        dica: it.col === "resp" ? "Respeitosa: para a ação de quem você respeita (cliente, professor)." : "Humilde: para a sua própria ação, feita para quem você respeita.",
        porque: `A tabela escreve ${it.v[it.col].map((f) => `${jp(f.k)} <i>${f.r}</i>${f.notaPt ? " (" + f.notaPt + ")" : ""}`).join(" e ")}. ${Z.kgRegra(it.v, 0, it.col) && !it.certas.includes(Z.kgRegra(it.v, 0, it.col)) ? `A regra お〜${it.col === "resp" ? "になる" : "する"} daria ${jp(Z.kgRegra(it.v, 0, it.col))}, mas este verbo está na tabela justamente por ter forma própria.` : ""}` }; }, "jaKgQuiz"); };

  /* nome: "Polida, respeitosa ou humilde?" · matéria: Japonês · tema: JG20 */
  SIM.jaKgTipo = (el, F) => { const L = Z.kgTipoItens(), T = ["pol", "resp", "hum"];
    Z.quiz(el, L, (x) => ({ id: x.k, pal: `<p>${jp(x.k, 30)} <i>${x.r}</i></p><small>Em que coluna da tabela da fonte está esta forma?</small>`,
      certa: { v: x.col, h: Z.KG_COL[x.col] }, erradas: T.filter((t) => t !== x.col).map((t) => ({ v: t, h: Z.KG_COL[t] })).concat([{ v: "dic", h: Z.KG_COL.dic }]),
      dica: "A polida termina em ます. Entre as outras duas: de quem é a ação?",
      porque: `${jp(x.k)} está na coluna ${Z.KG_COL[x.col]}, na linha "${x.linhas.join("; ")}".` }), "jaKgTipo"); };

  /* nome: "A escada de よろしく" · matéria: Japonês · tema: JG20 */
  SIM.jaKgEscada = (el, F) => { const P = Z.kgPedidos(); let rnd = Math.random, pecas = [], feitas = [], fim = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:6px;flex-direction:column;align-items:center"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="apaga">apagar</button><button class="bt peq" data-a="prox">embaralhar de novo</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const nova = () => { pecas = emb(P.map((p, i) => ({ p, i })), rnd); feitas = []; fim = false; desenha(); };
    const est = () => ({ pecas: pecas.map((x) => x.i), feitas: feitas.map((x) => x.i), fim, certas, total });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<p>Clique do <b>menos</b> polido para o <b>mais</b> polido.</p><ol style="text-align:left;display:inline-block">${feitas.map((x) => `<li>${jp(x.p.jp, 19)}${fim ? ` <small>· ${x.p.uso}</small>` : ""}</li>`).join("")}</ol>`;
      q("[data-v=ps]").innerHTML = pecas.map((x, j) => `<button class="bt" data-j="${j}"${feitas.includes(x) || fim ? " disabled" : ""}>${jp(x.p.jp, 18)}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("escadas certas nesta sessão", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = msg || "Todas querem dizer \"conto com você, por favor\": só o grau de polidez muda. A ordem é a da fonte."; };
    const clica = (j) => { if (fim) return; const x = pecas[j]; if (!x || feitas.includes(x)) return; feitas.push(x);
      if (feitas.length === pecas.length) { fim = true; total++; const ok = feitas.every((y, i) => y.i === i); if (ok) certas++; desenha(ok ? "<b>Certo.</b> É a ordem da fonte." : `<b>Ainda não.</b> A fonte sobe assim: ${P.map((p) => jp(p.jp, 15)).join(" → ")}.`); } else desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.j !== undefined) clica(+t.dataset.j); else if (t.dataset.a === "apaga" && !fim) { feitas.pop(); desenha(); } else if (t.dataset.a === "prox") nova(); });
    SIM.jaKgEscada._ult = { est, clica, nova, semente: (n) => { rnd = gera(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Que título vai depois do nome?" · matéria: Japonês · tema: JG20 */
  SIM.jaKgTitulos = (el, F) => { const T = Z.kgTitulos();
    Z.quiz(el, T, (t) => ({ id: t.r, pal: `<p>Usado para: <b>${t.usoPt}</b></p><p><small lang="en">Na fonte: "${t.uso}"</small></p><small>Que título a tabela da fonte dá para isso?</small>`,
      certa: { v: t.r, h: `${jp(t.ja[t.ja.length - 1], 18)} <i>${t.r}</i>` }, erradas: T.filter((x) => x !== t).map((x) => ({ v: x.r, h: `${jp(x.ja[x.ja.length - 1], 18)} <i>${x.r}</i>` })),
      dica: "Pense em quem fala com quem: de igual para igual, para cima ou para baixo?",
      porque: `${t.ja.map((k) => jp(k)).join(", ")} <i>${t.r}</i>: ${t.eqPt}.${t.nota ? " " + J().NOTAS[t.nota].pt : ""}` }), "jaKgTitulos"); };
})();
