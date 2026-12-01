/* Sânscrito · particípios e outras formas não finitas (SG12).
   Dados (GERADOS por tools/sanscrito/gera-sanscrito.py): SIM.SA.VERB[].part (particípios do presente: ativo, médio, passivo, da tabela "Present" do verbete do
   Wiktionary), .partx (particípios do futuro e do perfeito, dos verbetes desses tempos), SIM.SA.PP (particípios passados: verbetes com a definição
   "past participle of <raiz>" e as tabelas do masculino, do feminino e do neutro), SIM.SA.FR_PART (as cinco frases de exemplo da Wikipedia "Sanskrit verbs",
   com a tradução inglesa da fonte e a do site) e SIM.SA.NAOFIN (gerundivos, infinitivos, gerúndios e exemplos de particípio que a Wikipedia lista).
   Nenhuma forma é escrita aqui. Regras da fonte, MEDIDAS contra o dicionário (SIM.sa.placarPart):
     pres. ativo  = 3ª do plural do presente sem o -i (forma forte em -ant-; a fraca, que é a do dicionário, em -at-);
     pres. médio  = tema temático + -māna-; tema atemático fraco + -āna- (com o n → ṇ);
     pres. passivo = tema da passiva (a 3ª do singular sem -te) + -māna-  (regra do site, por analogia com a anterior: dito na tela);
     fut. ativo   = 3ª do plural do futuro sem o -i; fut. médio = tema do futuro + -māna-;
     o particípio passado se declina como deva (m), senā (f) e phala (n).
   O particípio passado em si NÃO tem regra aqui (a fonte: sufixo -ta ou -na na raiz em grau fraco): vem do dicionário.
   Laboratórios: SIM.saPartVerbo, SIM.saPartTabela, SIM.saPartConcorda, SIM.saPartFrases, SIM.saPartTipo. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const dvg = (t, px = 46, cor = "var(--ink)") => `<span lang="sa" style="font:500 ${px}px/1.35 ${DEVA};color:${cor}">${t}</span>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const rng = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  Z.pp = (w) => (typeof w === "string" ? S().PP.find((x) => x.id === w || x.d === w || x.raiz.iast === w) || null : w);
  Z.PARTN = { pa: "particípio presente ativo", pm: "particípio presente médio", pp: "particípio presente passivo", fa: "particípio futuro ativo", fm: "particípio futuro médio" };
  /* a forma que o dicionário dá para cada particípio de um verbo (ou null) */
  Z.partDic = (V, tipo) => { V = Z.verbo(V); const l = tipo === "pa" ? V.part.act : tipo === "pm" ? V.part.mid : tipo === "pp" ? V.part.pass : tipo === "fa" ? ((V.partx || {}).fut || {}).act : ((V.partx || {}).fut || {}).mid; return l && l.length ? l : null; };
  const p3 = (V, t, voz) => (Z.vf(V, t, voz, "3", 2)[0] || {}).iast;
  /* as regras. Devolvem a forma em IAST ou null quando a regra não se aplica ao verbo */
  Z.partRegra = (V, tipo, cru) => { V = Z.verbo(V); const nt = cru ? (x) => x : Z.nati;
    if (tipo === "pa") { const f = p3(V, "pres", "act"); if (!f || !/i$/.test(f)) return null; const s = f.slice(0, -1); return /ant$/.test(s) ? s.slice(0, -3) + "at" : s; }
    if (tipo === "pm") { if (Z.tematico(V)) return nt(Z.temaPres(V) + "māna"); const f = p3(V, "pres", "mid"); return f && /ate$/.test(f) ? nt(f.slice(0, -3) + "āna") : null; }
    if (tipo === "pp") return V.pass3 ? nt(V.pass3.iast.replace(/te$/, "") + "māna") : null;
    if (tipo === "fa") { const f = V.t.fut && p3(V, "fut", "act"); if (!f) return null; const s = f.slice(0, -1); return /ant$/.test(s) ? s.slice(0, -3) + "at" : s; }
    if (tipo === "fm") { const t = Z.temaFut(V); return t ? nt(t + "māna") : null; }
    return null; };
  Z.placarPart = (tipo, cru) => { const out = { ok: 0, n: 0, ruins: [] }; S().VERB.forEach((V) => { const dic = Z.partDic(V, tipo), r = Z.partRegra(V, tipo, cru); if (!dic || r === null) return; out.n++; if (dic.some((f) => f.iast === r)) out.ok++; else out.ruins.push({ v: V.iast, regra: r, fonte: dic.map((f) => f.iast).join("/") }); }); return out; };
  /* o particípio passado se declina como deva (m), senā (f), phala (n): raiz do tema + terminações da palavra-modelo */
  const MODG = { m: "a|m", f: "ā|f", n: "a|n" };
  Z.ppDeclina = (P, g, c, k) => { P = Z.pp(P); const T = Z.terminacoes(MODG[g]); if (!T || !T[c] || T[c][k] === null) return null; return Z.nati(P.iast.slice(0, -1) + T[c][k]); };
  Z.placarPP = () => { const out = { ok: 0, n: 0, ruins: [] }; S().PP.forEach((P) => ["m", "f", "n"].forEach((g) => S().CASOS.forEach((c) => [0, 1, 2].forEach((k) => { const real = ((P.gens[g][c.id] || [])[k] || []).filter((f) => !f.ved).map((f) => f.iast), r = Z.ppDeclina(P, g, c.id, k); if (!real.length || r === null) return; out.n++; if (real.includes(r)) out.ok++; else out.ruins.push({ p: P.iast, g, caso: c.id, ni: k, regra: r, fonte: real.join("/") }); })))); return out; };
  /* todas as formas não finitas conhecidas, com o tipo: para o laboratório de classificar. Só entram formas que as fontes dão */
  Z.naoFinitas = () => { const out = [], D = S(), poe = (f, tipo, de) => { if (f && !out.some((x) => x.f === f)) out.push({ f, tipo, de }); };
    D.VERB.forEach((V) => { (V.part.act || []).forEach((x) => poe(x.iast, "particípio presente ativo", V.iast)); (Z.vozes(V).includes("mid") ? V.part.mid || [] : []).forEach((x) => poe(x.iast, "particípio presente médio", V.iast)); (V.part.pass || []).forEach((x) => poe(x.iast, "particípio presente passivo", V.iast)); (((V.partx || {}).fut || {}).act || []).forEach((x) => poe(x.iast, "particípio futuro", V.iast)); });
    D.PP.forEach((P) => poe(P.iast, "particípio passado", "√" + P.raiz.iast)); D.NAOFIN.gdv.forEach((x) => poe(x.replace(/-$/, ""), "gerundivo", "")); D.NAOFIN.inf.forEach((x) => poe(x.forma, "infinitivo", "√" + x.raiz)); D.NAOFIN.ger.forEach((x) => poe(x.tva, "gerúndio", "√" + x.raiz));
    return out; };
  Z.TIPOS_NF = ["particípio presente ativo", "particípio presente médio", "particípio presente passivo", "particípio futuro", "particípio passado", "gerundivo", "infinitivo", "gerúndio"];

  /* nome: "Os particípios de um verbo: a regra contra o dicionário" · matéria: Sânscrito · tema: SG12 */
  SIM.saPartVerbo = (el, F) => { const LS = S().VERB; let iv = Math.max(0, LS.findIndex((V) => V.iast === "karoti"));
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">verbo: ${LS.map((V, i) => `<button class="bt peq" data-p="${i}">${V.iast}</button>`).join("")}</div>`);
    const linhas = (V) => ["pa", "pm", "pp", "fa", "fm"].map((t) => ({ t, dic: Z.partDic(V, t), regra: Z.partRegra(V, t) })).filter((x) => x.dic);
    const est = () => { const V = LS[iv], ls = linhas(V), pp = Z.pp(V.raiz.iast); return { verbo: V.iast, linhas: ls.map((x) => x.t + ":" + x.regra + "=" + x.dic.map((f) => f.iast).join("/")), bate: ls.filter((x) => x.regra !== null).every((x) => x.dic.some((f) => f.iast === x.regra)), pp: pp ? pp.iast : null, placares: ["pa", "pm", "pp", "fa", "fm"].map((t) => { const p = Z.placarPart(t); return p.ok + "/" + p.n; }).join() }; };
    const desenha = () => { const V = LS[iv], ls = linhas(V), pp = Z.pp(V.raiz.iast), DE = { pa: `3ª do plural <i>${p3(V, "pres", "act") || "—"}</i> sem o <i>-i</i>`, pm: Z.tematico(V) ? `tema <i>${Z.temaPres(V)}-</i> + <i>-māna</i>` : `tema fraco (de <i>${p3(V, "pres", "mid") || "—"}</i>) + <i>-āna</i>`, pp: V.pass3 ? `passiva <i>${V.pass3.iast}</i>: tema + <i>-māna</i>` : "", fa: V.t.fut ? `3ª do plural do futuro <i>${p3(V, "fut", "act")}</i> sem o <i>-i</i>` : "", fm: V.t.fut ? `tema do futuro <i>${Z.temaFut(V)}-</i> + <i>-māna</i>` : "" };
      el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === iv));
      q("[data-v=pal]").innerHTML = `<div style="font:600 16px var(--f-text);color:var(--ink2);margin-bottom:8px">${Z.dv(V.d)} <b style="color:var(--ink)">${V.iast}</b> (${V.pt}), raiz ${Z.dv(V.raiz.d)} <i>${V.raiz.iast}</i>, classe ${V.classe}</div><table class="tb" style="font-size:14.5px;text-align:left"><tr><th>particípio</th><th>como se faz</th><th>regra</th><th>dicionário</th></tr>${ls.map((x) => { const ok = x.regra !== null && x.dic.some((f) => f.iast === x.regra); return `<tr data-l="${x.t}" data-ok="${ok}"><th>${Z.PARTN[x.t].replace("particípio ", "")}</th><td>${DE[x.t]}</td><td>${x.regra === null ? `<span style="color:var(--ink3)">sem regra aqui</span>` : `<b>${x.regra}</b> ${ok ? `<span style="color:var(--ok,#3fb27f)">✓</span>` : `<span style="color:var(--mSA)">✗</span>`}`}</td><td>${x.dic.map((f) => `<span lang="sa" style="font:500 18px ${DEVA}">${f.d}</span> ${f.iast}`).join(" · ")}</td></tr>`; }).join("")}<tr data-l="ppp"><th>passado</th><td>${pp ? "do dicionário (sufixo <i>-ta</i> ou <i>-na</i> na raiz)" : ""}</td><td><span style="color:var(--ink3)">sem regra aqui</span></td><td>${pp ? `<span lang="sa" style="font:500 18px ${DEVA}">${pp.d}</span> ${pp.iast} <small style="color:var(--ink3)">(${pp.pt})</small>` : `<span style="color:var(--ink3)">verbete não baixado</span>`}</td></tr></table>`;
      const e = est().placares.split(",");
      q("[data-v=lt]").innerHTML = ["pa", "pm", "pp", "fa", "fm"].map((t, i) => vis(Z.PARTN[t].replace("particípio ", ""), e[i].replace("/", " de "))).join("");
      q("[data-v=st]").innerHTML = `As formas do dicionário são temas (sem terminação de caso): o particípio é um adjetivo e ainda se declina. O ativo aparece na forma fraca, em <i>-at</i>; a forte, em <i>-ant</i>, é a que a regra da fonte dá primeiro. Embaixo, o placar de cada regra em todos os verbos do banco para os quais o dicionário traz a forma, calculado agora. A regra do particípio passivo (tema da passiva + <i>-māna</i>) é do site, por analogia com a do médio; as outras são as da fonte.${Z.vozes(V).includes("mid") ? "" : ` O dicionário marca <i>${V.iast}</i> como verbo só de voz ativa: o particípio médio está na tabela do verbete, mas não é a voz deste verbo.`}`; };
    const poe = (o) => { if (o.verbo !== undefined) { const i = typeof o.verbo === "number" ? o.verbo : LS.findIndex((V) => V.iast === o.verbo); if (i >= 0) iv = i; } desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ verbo: +b.dataset.p })));
    SIM.saPartVerbo._ult = { poe, est }; desenha(); };

  /* nome: "A tabela de um particípio passado: três gêneros" · matéria: Sânscrito · tema: SG12 */
  SIM.saPartTabela = (el, F, op = {}) => { SIM.saPronTabela(el, F, { ids: (op.ids || S().PP.map((x) => x.id)), inicio: op.inicio || "kṛta", part: true }); SIM.saPartTabela._ult = SIM.saPronTabela._ult; };

  /* nome: "O particípio concorda com o substantivo" · matéria: Sânscrito · tema: SG12 */
  SIM.saPartConcorda = (el, F, op = {}) => { SIM.saPronConcorda(el, F, { ids: op.ids || S().PP.map((x) => x.id), lemas: op.lemas }); SIM.saPartConcorda._ult = SIM.saPronConcorda._ult; };

  /* nome: "Cinco frases da fonte: ache o particípio" · matéria: Sânscrito · tema: SG12 */
  SIM.saPartFrases = (el, F) => { const FR = S().FR_PART; let k = 0, ver = false;
    const q = base(el, `<div class="bts"><button class="bt peq" data-a="ant">← anterior</button><button class="bt peq" data-a="prox">próxima →</button><button class="bt" data-a="ver">analisar</button></div>`);
    const analise = (x) => (x.pp ? Z.pronAnalisa(x.base, [x.pp]) : []);
    const est = () => { const x = FR[k]; return { k, n: FR.length, forma: x.forma, pp: x.pp || null, casas: analise(x).map((a) => a.g + a.caso + a.ni).join(), visto: ver }; };
    const desenha = () => { const x = FR[k], an = analise(x), P = x.pp ? Z.pp(x.pp) : null, marca = x.sa.split(" ").map((w) => (w === x.forma && ver ? `<b style="color:var(--mSA)">${w}</b>` : w)).join(" ");
      q("[data-v=pal]").innerHTML = `<div lang="sa" style="font:500 30px/1.6 ${DEVA}">${Z.deva(x.sa.replace(/-/g, ""))}</div><div style="font:600 21px var(--f-text);margin-top:4px">${marca}</div>`;
      q("[data-v=lt]").innerHTML = vis("frase", `${k + 1} de ${FR.length}`) + vis("o particípio", ver ? x.forma : "?") + vis("de que raiz", ver ? (P ? `√${P.raiz.iast} (${P.iast}: ${P.pt})` : "sem verbete no banco") : "?") + vis("caso, número, gênero", ver ? (an.length ? an.map(Z.pronCasaG).join(" ou ") : "não analisado") : "?");
      q("[data-v=st]").innerHTML = !ver ? `Frase de exemplo da fonte (Wikipedia, "Sanskrit verbs"), escrita aqui sem os acentos. Antes de clicar em "analisar": qual das palavras é o particípio, e com que palavra ele concorda?` : `Tradução da fonte: "<i>${x.en}</i>". Tradução do site, feita da inglesa: <b>${x.pt}</b>${P ? ` O particípio <b>${x.forma}</b>${x.base !== x.forma ? ` (antes de pausa, <i>${x.base}</i>; o <i>ṃ</i> é o <i>-m</i> final antes de consoante)` : ""} está na tabela de <i>${P.iast}</i> como ${an.map((a) => `<b>${Z.pronCasaG(a)}</b>`).join(" ou ")}; o substantivo da frase decide.` : ` <b>${x.forma}</b> é o particípio passado ativo: o particípio passado com o sufixo <i>-vant</i>, aqui no nominativo singular masculino. O banco deste site não tem a tabela dele.`}`; };
    const poe = (o) => { if (o.k !== undefined) { k = ((+o.k % FR.length) + FR.length) % FR.length; ver = false; } if (o.visto !== undefined) ver = !!o.visto; desenha(); };
    el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { const a = b.dataset.a; if (a === "ant") poe({ k: k - 1 }); else if (a === "prox") poe({ k: k + 1 }); else poe({ visto: true }); }));
    SIM.saPartFrases._ult = { poe, est }; desenha(); };

  /* nome: "Que forma é esta? Particípio, gerúndio, infinitivo" · matéria: Sânscrito · tema: SG12 */
  SIM.saPartTipo = (el, F) => { const TODAS = Z.naoFinitas(), TIPOS = Z.TIPOS_NF.filter((t) => TODAS.some((x) => x.tipo === t)); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">${TIPOS.map((t, i) => `<button class="bt peq" data-t="${i}" aria-pressed="false">${t}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outra forma</button></div>`);
    const nova = () => { const t = TIPOS[Math.floor(rnd() * TIPOS.length)], l = TODAS.filter((x) => x.tipo === t); at = l[Math.floor(rnd() * l.length)]; feito = false; esc = null; desenha(); };
    const est = () => ({ forma: at.f, tipo: at.tipo, de: at.de, certas, total, feito, tipos: TIPOS.length, n: TODAS.length });
    const DICA = { "particípio presente ativo": "termina em -at (forte: -ant), feito do tema do presente", "particípio presente médio": "termina em -māna ou em -āna", "particípio presente passivo": "tem -ya- antes de -māna", "particípio futuro": "tem -sya- ou -iṣya- antes de -at", "particípio passado": "termina em -ta (ou -na), direto na raiz", "gerundivo": "termina em -ya, -tavya ou -anīya", "infinitivo": "termina em -tum", "gerúndio": "termina em -tvā" };
    const desenha = (msg) => { el.querySelectorAll("[data-t]").forEach((b) => { b.setAttribute("aria-pressed", TIPOS[+b.dataset.t] === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(at.f), 60)}</div><div style="font:700 26px var(--f-text)">${at.f}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("de onde vem", feito ? at.de || "exemplo da fonte" : "?");
      q("[data-v=st]").innerHTML = msg || `Que tipo de forma é esta? Olhe o fim da palavra. Todas as formas deste laboratório estão nas fontes (tabelas do dicionário ou listas da Wikipedia); são temas ou formas sem flexão, como as fontes as dão.`; };
    const escolhe = (i) => { if (feito || !TIPOS[i]) return; feito = true; esc = TIPOS[i]; total++; const ok = TIPOS[i] === at.tipo; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu ${TIPOS[i]}).`} <i>${at.f}</i> é <b>${at.tipo}</b>${at.de ? `, de <i>${at.de}</i>` : ""}: ${DICA[at.tipo]}.`); };
    el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => escolhe(+b.dataset.t))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saPartTipo._ult = { est, nova, escolhe, tipos: () => TIPOS.slice(), semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };
})();
