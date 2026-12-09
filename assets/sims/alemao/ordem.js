/* Alemão · ordem das palavras e a posição do verbo (DG16). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.ORDEM
     · frases: frases da Wikipedia ("German sentence structure", seção "Independent clauses") e de exemplos dos verbetes do Wiktionary,
       cada uma dividida em campos: conj (conjunção coordenativa), top (elemento topicalizado), pre (campo inicial), v (verbo conjugado),
       suj (sujeito depois do verbo), meio, fim (particípio, infinitivo ou partícula separável). A divisão é marcada à mão no gerador, que
       confere nas tabelas: o verbo conjugado é forma finita do verbo dito e da pessoa do sujeito; o fim é particípio, infinitivo ou
       partícula; em cada tipo de frase a ordem dos campos é a que a fonte descreve;
     · conj: as sete conjunções que a fonte lista como as que não ocupam o campo inicial;
     · pares: pares da fonte (a mesma frase com outra parte na frente).
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md):
     · em que palavra da oração cai o verbo conjugado, por tipo de frase (placarOr);
     · o que ocupa o campo inicial e onde fica o sujeito quando não é ele (placarOr);
     · a mesma pergunta feita num banco que NÃO foi dividido em campos: as frases do DG09, em que só o verbo está marcado (placarOrBanco).
   O que é do site e é dito na tela: as frases com outra parte na frente (orFrente) e as perguntas de sim ou não (orPergunta), montadas
   com os campos de uma frase da fonte; as traduções; os nomes em português dos campos.
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const Mai = (s) => s[0].toUpperCase() + s.slice(1), nPal = (t) => t.split(" ").length;

  /* ---------- núcleo ---------- */
  Z.orFrases = () => DE().ORDEM.frases;
  Z.orConj = () => DE().ORDEM.conj;
  Z.OR_TIPOS = { decl: "afirmação", sn: "pergunta de sim ou não", wh: "pergunta com palavra de pergunta", imp: "ordem" };
  Z.OR_CAMPOS = { conj: "conjunção", top: "elemento destacado", pre: "campo inicial", v: "verbo conjugado", suj: "sujeito", meio: "meio", fim: "fim" };
  Z.OR_PRE = { suj: "o sujeito", obj: "um objeto", adv: "tempo, lugar ou modo", pred: "o predicativo", part: "o particípio", w: "a palavra de pergunta", wsuj: "a palavra de pergunta, que é o sujeito" };
  Z.OR_FIM = { part: "particípio", inf: "infinitivo", sep: "partícula separável" };
  Z.orCor = (c) => ({ pre: "var(--materia)", v: "var(--acc)", suj: "var(--ok)", fim: "var(--warn)", conj: "var(--ink3)", top: "var(--ink3)", meio: "var(--ink)" }[c]);
  // as orações de uma frase: cada conjunção coordenativa abre outra
  Z.orClausulas = (f) => { const n = Math.max(...f.p.map((s) => s.cl)), out = [];
    for (let k = 0; k <= n; k++) { const C = f.p.filter((s) => s.cl === k); if (!C.length) continue; const nuc = C.filter((s) => s.c !== "conj" && s.c !== "top"), iv = nuc.findIndex((s) => s.c === "v");
      const pre = nuc.find((s) => s.c === "pre") || null, suj = nuc.find((s) => s.c === "suj" || (s.c === "pre" && (s.x === "suj" || s.x === "wsuj"))) || null, fim = nuc.find((s) => s.c === "fim") || null;
      out.push({ f, segs: C, nuc, v: nuc[iv], iv, pre, suj, fim, conj: C.find((s) => s.c === "conj") || null, top: C.find((s) => s.c === "top") || null,
        vPal: nuc.slice(0, iv).reduce((a, s) => a + nPal(s.t), 0) + 1, sujColado: !!suj && suj.c === "suj" && nuc[iv + 1] === suj, fimUltimo: !!fim && nuc[nuc.length - 1] === fim }); }
    return out; };
  Z.orTodas = () => Z.orFrases().flatMap((f) => Z.orClausulas(f));
  // a frase com os campos em cor; so = só estes campos; lacuna = índice do trecho escondido
  Z.orFraseHtml = (f, tam, o) => { o = o || {}; let h = "", pos = 0;
    f.p.forEach((s, j) => { h += esc(f.f.slice(pos, s.i)); const mostra = !o.so || o.so.includes(s.c);
      h += o.lacuna === j ? `<span style="color:var(--materia)">____</span>` : mostra && s.c !== "meio" ? `<span data-c="${s.c}" style="color:${Z.orCor(s.c)};${s.c === "v" ? "border-bottom:2px solid " + Z.orCor("v") + ";" : ""}">${esc(s.t)}</span>` : esc(s.t); pos = s.i + s.t.length; });
    return `<span lang="de" style="font-size:${tam || 19}px;font-weight:600">${h}${esc(f.f.slice(pos))}</span>`; };
  // linha de campos, um embaixo do outro: usada no laboratório dos campos e nas tabelas do tema
  Z.orCamposHtml = (f) => tab(f.p.map((s) => `<span style="color:${Z.orCor(s.c)}">${Z.OR_CAMPOS[s.c]}</span>`), `<tr>${f.p.map((s) => `<td lang="de" data-c="${s.c}" style="font-weight:700;font-size:18px;color:${Z.orCor(s.c)}">${esc(s.t)}</td>`).join("")}</tr><tr>${f.p.map((s) => `<td style="font-size:12.5px;color:var(--ink3)">${s.c === "pre" ? Z.OR_PRE[s.x] : s.c === "v" ? "de " + s.x : s.c === "fim" ? Z.OR_FIM[s.x] : ""}</td>`).join("")}</tr>`);
  Z.orPorque = (c) => { const t = c.f.tipo, v = `<span lang="de">${esc(c.v.t)}</span>`;
    return (t === "decl" ? `afirmação: uma parte só antes do verbo (${c.pre ? `<span lang="de">${esc(c.pre.t)}</span>, ${Z.OR_PRE[c.pre.x]}` : ""}), e ${v} em seguida` : t === "wh" ? `pergunta com palavra de pergunta: <span lang="de">${esc(c.pre.t)}</span> na frente e ${v} logo depois` : t === "sn" ? `pergunta de sim ou não: ${v} abre a oração, não há campo inicial` : `ordem: ${v}, no imperativo, abre a oração`)
      + (c.suj && c.suj.c === "suj" ? `; o sujeito <span lang="de">${esc(c.suj.t)}</span> vem depois do verbo` : "") + (c.fim ? `; no fim, <span lang="de">${esc(c.fim.t)}</span> (${Z.OR_FIM[c.fim.x]})` : "") + (c.conj ? `; <span lang="de">${esc(c.conj.t)}</span> é conjunção e não conta como campo inicial` : "") + (c.top ? `; <span lang="de">${esc(c.top.t)}</span> é elemento destacado antes da oração` : ""); };
  Z.placarOr = () => { const C = Z.orTodas(), de = (t) => C.filter((c) => c.f.tipo === t), D = de("decl"), W = de("wh"), V1 = de("sn").concat(de("imp")), INV = D.concat(W).filter((c) => c.suj && c.suj.c === "suj"), FM = C.filter((c) => c.fim), porPre = {};
    D.forEach((c) => { porPre[c.pre.x] = (porPre[c.pre.x] || 0) + 1; });
    return { frases: Z.orFrases().length, clausulas: C.length, wp: Z.orFrases().filter((f) => f.wp).length, tipos: { decl: D.length, sn: de("sn").length, wh: W.length, imp: de("imp").length },
      decl: { n: D.length, preSuj: porPre.suj || 0, preOutro: D.length - (porPre.suj || 0), porPre, v2pal: D.filter((c) => c.vPal === 2).length, preLongo: D.filter((c) => c.vPal > 2).map((c) => c.pre.t), umCampo: D.filter((c) => c.iv === 1).length },
      wh: { n: W.length, logo: W.filter((c) => c.iv === 1).length, wsuj: W.filter((c) => c.pre.x === "wsuj").length },
      v1: { n: V1.length, primeiro: V1.filter((c) => c.vPal === 1).length, sn: de("sn").length, imp: de("imp").length, impSemSuj: de("imp").filter((c) => !c.suj).length },
      inv: { n: INV.length, colado: INV.filter((c) => c.sujColado).length },
      fim: { n: FM.length, part: FM.filter((c) => c.fim.x === "part").length, inf: FM.filter((c) => c.fim.x === "inf").length, sep: FM.filter((c) => c.fim.x === "sep").length, ultimo: FM.filter((c) => c.fimUltimo).length },
      conj: C.filter((c) => c.conj).length, top: C.filter((c) => c.top).length }; };
  // a mesma pergunta num banco que não foi dividido em campos: nas frases do DG09 só o verbo no presente está marcado
  Z.OR_PRON = ["ich", "du", "er", "sie", "es", "wir", "ihr", "man"];
  Z.OR_W = ["was", "wer", "wen", "wem", "wann", "wie", "wo", "wohin", "woher", "warum"];
  Z.placarOrBanco = () => { const FS = DE().VERBS.frases.filter((f) => f.p.length), pos = (f) => Z.sepTokens(f).findIndex((t) => t.i === f.p[0].i), prim = (f) => f.f.split(" ")[0].toLowerCase();
    const P = FS.filter((f) => Z.OR_PRON.includes(prim(f)) && !/\?$/.test(f.f)), Q = FS.filter((f) => /\?$/.test(f.f)), temW = (f) => f.f.toLowerCase().replace(/[?.,]/g, "").split(" ").slice(0, pos(f)).some((w) => Z.OR_W.includes(w));
    return { n: FS.length, pron: P.length, pron2: P.filter((f) => pos(f) === 1).length, perg: Q.length, perg1: Q.filter((f) => pos(f) === 0).length, pergW: Q.filter((f) => pos(f) > 0 && temW(f)).length, pergOutra: Q.filter((f) => pos(f) > 0 && !temW(f)).map((f) => f.f) }; };

  /* ---------- frases montadas pelo site ---------- */
  const PRONS = ["mir", "dir", "mich", "dich", "es", "ihn", "ihm", "ihr", "uns", "euch", "sich"], ADV_OK = ["morgen", "gestern", "bald", "jetzt", "draußen", "schnell", "dann", "hier"];
  // a primeira palavra da frase perde a maiúscula quando sai da frente, se a mesma palavra aparece em minúscula no meio de alguma frase das fontes
  let _minus = null;
  const minus = () => { if (!_minus) { _minus = new Set(Z.OR_PRON.concat(PRONS, ADV_OK, ["wunderschön", "gelaufen", "damit", "ohne", "im", "am", "das", "der", "die", "den", "dieses", "diese", "ein", "mein", "ihr"])); [DE().ORDEM.frases, DE().VERBS.frases, DE().PASS.frases, DE().RFX.frases, DE().PREPS.frases].forEach((B) => B.forEach((f) => f.f.split(" ").slice(1).forEach((w) => { w = w.replace(/[.,!?;:]/g, ""); if (w && w === w.toLowerCase()) _minus.add(w); }))); } return _minus; };
  const baixa = (t) => { const w = t.split(" ")[0]; return minus().has(w.toLowerCase()) ? w.toLowerCase() + t.slice(w.length) : t; };
  // fora das montagens: frase com sujeito que não é pronome e pronome no meio (a fonte diz que os pronomes costumam vir logo depois do verbo,
  // e o site não decide quem vem primeiro, o pronome ou o sujeito)
  Z.orSimples = (f) => { if (f.tipo !== "decl" || Z.orClausulas(f).length !== 1 || f.p.some((s) => s.c === "conj" || s.c === "top")) return false; const c = Z.orClausulas(f)[0];
    return Z.OR_PRON.includes(c.suj.t.toLowerCase()) || !c.nuc.some((s) => s.c === "meio" && PRONS.includes(s.t.toLowerCase())); };
  // que partes podem ir para a frente no laboratório: o sujeito, as partes de duas palavras ou mais e os advérbios que as fontes mostram na frente
  Z.orPodeFrente = (f) => (Z.orSimples(f) ? f.p.map((s, j) => j).filter((j) => { const s = f.p[j]; return s.c === "suj" || s.c === "pre" || (s.c === "meio" && (nPal(s.t) >= 2 && !/^(noch )?nicht$/.test(s.t) || ADV_OK.includes(s.t.toLowerCase()))); }) : []);
  // a ordem depois do verbo: sujeito, depois o resto como na fonte; o antigo campo inicial volta para logo depois dos pronomes
  Z.orFrente = (f, j) => { if (!Z.orPodeFrente(f).includes(j)) return null; const c = Z.orClausulas(f)[0], novo = f.p[j], resto = [];
    const meio = c.nuc.filter((s) => s !== novo && s !== c.v && s !== c.fim && s !== c.suj && s !== c.pre), velho = c.pre !== novo && c.pre !== c.suj ? c.pre : null;
    if (c.suj && c.suj !== novo) resto.push(c.suj);
    if (velho && velho.x !== "part") { let k = 0; if (!PRONS.includes(velho.t.toLowerCase())) while (k < meio.length && PRONS.includes(meio[k].t.toLowerCase())) k++; meio.splice(k, 0, velho); }
    const fim = c.fim ? [c.fim] : velho && velho.x === "part" ? [velho] : [], ordem = [novo, c.v].concat(resto, meio, fim);
    const partes = ordem.map((s, i) => (i === 0 ? Mai(s.t) : s === c.pre ? baixa(s.t) : s.t)), txt = partes.join(" ") + ".";
    return { txt, ordem, partes, campos: ordem.map((s, i) => (i === 0 ? "pre" : s === c.v ? "v" : s === c.suj ? "suj" : fim.includes(s) ? "fim" : "meio")), igual: txt.replace(/[.!]$/, "") === f.f.replace(/[.!]$/, "") }; };
  Z.orOrdens = (f) => Z.orPodeFrente(f).map((j) => Z.orFrente(f, j));
  // pergunta de sim ou não: o verbo abre, o sujeito vem em seguida
  Z.orPergunta = (f) => { if (!Z.orSimples(f)) return null; const c = Z.orClausulas(f)[0]; if (!c.suj) return null; const n = Z.orFrente(f, f.p.indexOf(c.suj)); if (!n) return null;
    const o = [n.ordem[1], n.ordem[0]].concat(n.ordem.slice(2)); return { txt: o.map((s, i) => (i === 0 ? Mai(s.t) : s === c.pre ? baixa(s.t) : s.t)).join(" ") + "?", ordem: o }; };

  // da pergunta de sim ou não à afirmação que começa pelo sujeito
  Z.orAfirma = (f) => { if (f.tipo !== "sn" || f.p.some((s) => s.c === "conj" || s.c === "top")) return null; const c = Z.orClausulas(f)[0], o = [c.suj, c.v].concat(c.nuc.filter((s) => s !== c.suj && s !== c.v));
    return { txt: o.map((s, i) => (i === 0 ? Mai(s.t) : s === c.v ? s.t.toLowerCase() : s.t)).join(" ") + ".", ordem: o }; };

  /* ---------- laboratórios ---------- */
  /* nome: "Os campos da frase: antes do verbo, verbo, meio e fim" · matéria: Alemão · tema: DG16 */
  SIM.deOrCampos = (el, F) => { const FS = Z.orFrases(); let tipo = "decl", k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(Object.keys(Z.OR_TIPOS).map((t) => [t, Z.OR_TIPOS[t]]), "m", tipo)}</div></div><div style="padding:0 18px"><div class="bts" data-v="fs" style="margin:4px 0;max-height:150px;overflow:auto"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), doTipo = () => FS.map((f, i) => i).filter((i) => FS[i].tipo === tipo);
    const desenha = () => { const f = FS[k];
      q("[data-v=fs]").innerHTML = doTipo().map((i) => `<button class="bt peq" lang="de" data-f="${i}" aria-pressed="${i === k}">${esc(FS[i].f)}</button>`).join("");
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.f; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.orFraseHtml(f, 24)}</p>${Z.orCamposHtml(f)}${Z.orClausulas(f).map((c) => `<p style="text-align:center;margin:4px 0">${Mai(Z.orPorque(c))}.</p>`).join("")}${creditoFrase(f)}</div>`;
      const P = Z.placarOr(); q("[data-v=st]").textContent = `${P.frases} frases (${P.wp} da Wikipedia, as outras dos verbetes do Wiktionary), ${P.clausulas} orações: ${P.tipos.decl} afirmações, ${P.tipos.sn} perguntas de sim ou não, ${P.tipos.wh} com palavra de pergunta e ${P.tipos.imp} ordens. A divisão em campos é do site; o gerador confere nas tabelas o verbo conjugado, a pessoa do sujeito e o que está no fim.`; };
    liga(el, "m", (m) => { tipo = m; k = doTipo()[0]; desenha(); });
    SIM.deOrCampos._ult = { tipo: (t) => { tipo = t; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === t)); k = doTipo()[0]; desenha(); }, poe: (i) => { k = i; tipo = FS[i].tipo; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === tipo)); desenha(); }, n: () => FS.length, est: () => ({ f: FS[k].f, tipo, lista: doTipo().length, campos: [...el.querySelectorAll("[data-v=lt] td[data-c]")].map((t) => t.dataset.c + ":" + t.textContent) }) }; desenha(); };

  /* nome: "A posição do verbo em números" · matéria: Alemão · tema: DG16 */
  SIM.deOrRegra = (el, F) => { let modo = "tipos";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["tipos", "por tipo de frase"], ["pre", "o campo inicial"], ["fim", "o fim da oração"], ["banco", "em outro banco"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
    const desenha = () => { const P = Z.placarOr(), B = Z.placarOrBanco();
      if (modo === "tipos") { q("[data-v=lt]").innerHTML = tab(["tipo de frase", "orações", "onde está o verbo conjugado", "quantas"], L(["afirmação", P.decl.n, "depois de um campo só", P.decl.umCampo + " de " + P.decl.n]) + L(["com palavra de pergunta", P.wh.n, "logo depois da palavra de pergunta", P.wh.logo + " de " + P.wh.n]) + L(["pergunta de sim ou não", P.v1.sn, "primeira palavra da oração", Z.orTodas().filter((c) => c.f.tipo === "sn" && c.vPal === 1).length + " de " + P.v1.sn]) + L(["ordem", P.v1.imp, "primeira palavra da oração", Z.orTodas().filter((c) => c.f.tipo === "imp" && c.vPal === 1).length + " de " + P.v1.imp]));
        q("[data-v=st]").textContent = `Nas ${P.decl.n} afirmações, o verbo é a segunda PALAVRA em ${P.decl.v2pal}; nas outras ${P.decl.n - P.decl.v2pal} o campo inicial tem mais de uma palavra (${P.decl.preLongo.slice(0, 6).join("; ")}…). Segundo lugar quer dizer segundo campo, não segunda palavra. ${P.conj} orações começam por conjunção e ${P.top} por elemento destacado: esses não contam.`; }
      else if (modo === "pre") { q("[data-v=lt]").innerHTML = tab(["o que está no campo inicial", "afirmações"], Object.keys(Z.OR_PRE).filter((x) => P.decl.porPre[x]).map((x) => L([Z.OR_PRE[x], P.decl.porPre[x]])).join(""));
        q("[data-v=st]").textContent = `Em ${P.decl.preSuj} de ${P.decl.n} afirmações o campo inicial é o sujeito; em ${P.decl.preOutro}, outra coisa. Quando o sujeito não está na frente (${P.inv.n} orações, contando as perguntas com palavra de pergunta), ele vem logo depois do verbo em ${P.inv.colado}.`; }
      else if (modo === "fim") { q("[data-v=lt]").innerHTML = tab(["o que está no fim", "orações"], ["part", "inf", "sep"].map((x) => L([Z.OR_FIM[x], P.fim[x]])).join(""));
        q("[data-v=st]").textContent = `${P.fim.n} orações têm uma parte do verbo no fim; em ${P.fim.ultimo} ela é o último campo. O verbo conjugado fica no começo (segundo ou primeiro lugar) e o resto do verbo fecha a oração.`; }
      else { q("[data-v=lt]").innerHTML = tab(["frases do DG09 (só o verbo marcado)", "quantas", "verbo na posição esperada"], L(["começam por pronome sujeito (ich, du, er…), sem ser pergunta", B.pron, B.pron2 + " de " + B.pron + " na 2ª palavra"]) + L(["perguntas (terminam em ?)", B.perg, B.perg1 + " com o verbo na 1ª palavra; " + B.pergW + " com palavra de pergunta antes dele"]));
        q("[data-v=st]").textContent = `Conferência independente: as ${B.n} frases do DG09 não foram divididas em campos; nelas só o verbo no presente está marcado. Perguntas que não se encaixam em nenhum dos dois casos: ${B.pergOutra.length}${B.pergOutra.length ? " (" + B.pergOutra.join("; ") + ")" : ""}.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deOrRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; desenha(); };

  // base dos laboratórios de pergunta e resposta com botões
  const quiz = (el, o) => { let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center">${o.ops.map(([c, n]) => `<button class="bt" data-o="${c}">${n}</button>`).join("")}</div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), I = o.itens;
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === o.certa(I[k])) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${o.mostra(I[k], res)}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res !== null && b.dataset.o === o.certa(I[k]) ? "var(--ok)" : ""; });
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${o.rodape}`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); q("[data-v=prox]").addEventListener("click", prox);
    const U = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => I.length, itens: () => I, est: () => ({ k, certa: o.certa(I[k]), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); return U; };

  /* nome: "Que tipo de frase é? Olhe a posição do verbo" · matéria: Alemão · tema: DG16 */
  SIM.deOrTipo = (el, F) => { const I = Z.orFrases().filter((f) => Z.orClausulas(f).length === 1);
    SIM.deOrTipo._ult = quiz(el, { itens: I, ops: Object.keys(Z.OR_TIPOS).map((t) => [t, Z.OR_TIPOS[t]]), certa: (f) => f.tipo, rodape: `${I.length} frases de uma oração só, mostradas sem o ponto final. A afirmação tem um campo antes do verbo; a pergunta com palavra de pergunta também, e o campo é a palavra de pergunta; na pergunta de sim ou não e na ordem o verbo abre a oração (na ordem, no imperativo e sem sujeito).`,
      mostra: (f, res) => (res === null ? `<p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:24px;font-weight:600">${esc(f.f.replace(/[.!?]$/, ""))}</span></p><p style="text-align:center;margin:6px 0">Sem o ponto final: que tipo de frase é?</p>` : `<p style="text-align:center;margin:12px 0">${Z.orFraseHtml(f, 24)}</p>` + fb(res === f.tipo, Z.OR_TIPOS[f.tipo]) + `<p style="text-align:center;margin:4px 0">${Mai(Z.orPorque(Z.orClausulas(f)[0]))}.</p>` + creditoFrase(f)) }); };

  /* nome: "O que fecha a oração: particípio, infinitivo ou partícula?" · matéria: Alemão · tema: DG16 */
  SIM.deOrFim = (el, F) => { const I = Z.orTodas().filter((c) => c.fim);
    SIM.deOrFim._ult = quiz(el, { itens: I, ops: ["part", "inf", "sep"].map((t) => [t, Z.OR_FIM[t]]), certa: (c) => c.fim.x, rodape: `${I.length} orações das fontes com uma parte do verbo no fim. O gerador confere cada uma: o particípio e o infinitivo nas tabelas do verbo; a partícula, com o verbo conjugado, tem de formar uma forma do verbo separável.`,
      mostra: (c, res) => `<p style="text-align:center;margin:12px 0">${Z.orFraseHtml(c.f, 24, { so: res === null ? ["fim"] : ["v", "fim"] })}</p>` + (res === null ? `<p style="text-align:center;margin:6px 0">A palavra em cor fecha a oração. O que ela é?</p>` : fb(res === c.fim.x, `${Z.OR_FIM[c.fim.x]} de <span lang="de">${esc(c.fim.lema)}</span>`) + `<p style="text-align:center;margin:4px 0">O verbo conjugado é <span lang="de">${esc(c.v.t)}</span> (de <span lang="de">${esc(c.v.x)}</span>)${c.fim.x === "sep" ? `; com a partícula: <span lang="de">${esc(c.v.t.toLowerCase() + " " + c.fim.t)}</span>` : ""}.</p>` + creditoFrase(c.f)) }); };

  /* nome: "Clique no verbo conjugado" · matéria: Alemão · tema: DG16 */
  SIM.deOrVerbo = (el, F) => { const FS = Z.orFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => { const f = FS[k], a = []; Z.sepTokens(f).forEach((t, j) => { if (f.p.some((s) => s.c === "v" && s.i === t.i)) a.push(j); }); return a; };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique ${a.length === 1 ? "no verbo conjugado" : "nos " + a.length + " verbos conjugados (são " + a.length + " orações)"}: a forma que concorda com o sujeito, não o particípio nem o infinitivo. Depois confira.</p>` : fb(res, a.map((j) => `<span lang="de">${esc(T[j].limpo)}</span>`).join(" e ")) + Z.orClausulas(f).map((c) => `<p style="text-align:center;margin:4px 0">${Mai(Z.orPorque(c))}.</p>`).join("") + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${FS.length} frases das fontes. Em cada oração há um verbo conjugado só; particípio, infinitivo e partícula ficam no fim.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deOrVerbo._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  const simples = () => Z.orFrases().map((f, i) => i).filter((i) => Z.orPodeFrente(Z.orFrases()[i]).length >= 2);
  /* nome: "Ponha outra parte na frente: o verbo não sai do lugar" · matéria: Alemão · tema: DG16 */
  SIM.deOrFrente = (el, F) => { const FS = Z.orFrases(), L = simples(); let k = L[0], j = null;
    el.insertAdjacentHTML("beforeend", `<div style="padding:10px 18px 0"><div class="bts" data-v="fs" style="margin:4px 0;max-height:120px;overflow:auto">${L.map((i) => `<button class="bt peq" lang="de" data-f="${i}">${esc(FS[i].f)}</button>`).join("")}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = FS[k], pode = Z.orPodeFrente(f); if (j === null || !pode.includes(j)) j = f.p.findIndex((s) => s.c === "pre"); const n = Z.orFrente(f, j);
      el.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.f === k));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0;color:var(--ink2)">Frase da fonte: ${Z.orFraseHtml(f, 18)}</p><p style="text-align:center;margin:6px 0">Que parte vai para a frente?</p><div class="bts" style="justify-content:center">${pode.map((i) => `<button class="bt" lang="de" data-j="${i}" aria-pressed="${i === j}">${esc(f.p[i].t)}</button>`).join("")}</div>
        <p style="text-align:center;margin:14px 0" data-v="res">${n.ordem.map((s, i) => `<span lang="de" style="font-size:24px;font-weight:700;color:${Z.orCor(n.campos[i])};${n.campos[i] === "v" ? "border-bottom:2px solid " + Z.orCor("v") : ""}">${esc(n.partes[i])}</span>`).join(" ")}<span style="font-size:24px;font-weight:700">.</span></p>
        <p style="text-align:center;margin:4px 0">${n.igual ? "É a própria frase da fonte." : "Frase montada pelo site com os campos da frase da fonte (não é citação)."} O verbo <span lang="de" style="color:${Z.orCor("v")};font-weight:700">${esc(Z.orClausulas(f)[0].v.t)}</span> continua em segundo lugar${n.campos.includes("suj") ? ", e o sujeito passa para logo depois dele" : ""}${n.campos.includes("fim") ? "; o fim continua no fim" : ""}.</p>${creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-j]").forEach((b) => b.addEventListener("click", () => { j = +b.dataset.j; desenha(); }));
      q("[data-v=st]").textContent = `${L.length} afirmações de uma oração só. O laboratório só leva para a frente o sujeito, as partes de duas palavras ou mais e os advérbios que as fontes mostram na frente; depois do verbo, põe o sujeito e mantém o resto na ordem da fonte. A fonte diz que a ordem do meio é muito variável: esta é uma das ordens possíveis, não a única.`; };
    el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.f; j = null; desenha(); }));
    SIM.deOrFrente._ult = { poe: (i, jj) => { k = i; j = jj === undefined ? null : jj; desenha(); }, lista: () => L, est: () => ({ f: FS[k].f, j, txt: Z.orFrente(FS[k], j).txt, tela: q("[data-v=res]").textContent.replace(/\s+/g, " ").trim(), pode: Z.orPodeFrente(FS[k]) }) }; desenha(); };

  /* nome: "Monte a frase: ponha as partes em ordem" · matéria: Alemão · tema: DG16 */
  SIM.deOrMonta = (el, F) => { const FS = Z.orFrases(), L = simples(); let r = rng(1), k = L[0], pecas = [], sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="limpa">recomeçar</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), c0 = () => Z.orClausulas(FS[k])[0], txtDe = (ord) => ord.map((i) => FS[k].p[i].t.toLowerCase()).join(" ");
    const aceitas = () => [FS[k].p.map((s) => s.t.toLowerCase()).join(" ")].concat(Z.orOrdens(FS[k]).map((n) => n.ordem.map((s) => s.t.toLowerCase()).join(" ")));
    const monta = () => { pecas = Z.emb(FS[k].p.map((s, i) => i), r); if (pecas.join() === FS[k].p.map((s, i) => i).join()) pecas.reverse(); sel = []; res = null; desenha(); };
    const prox = () => { let n; do { n = L[Math.floor(r() * L.length)]; } while (n === k); k = n; monta(); };
    const clica = (i) => { if (res !== null) return; i = +i; if (!sel.includes(i)) sel.push(i); desenha(); };
    const porque = () => { const c = c0(), iv = sel.indexOf(FS[k].p.indexOf(c.v)); return iv !== 1 ? "o verbo conjugado tem de ser o segundo campo" : c.fim && sel[sel.length - 1] !== FS[k].p.indexOf(c.fim) ? "a parte do verbo que fecha a oração tem de ser o último campo" : "as duas regras fixas estão cumpridas (verbo em segundo, fim no fim), mas o laboratório só aceita a ordem da fonte e as que ele mesmo sabe montar; o meio é variável e o site não julga as outras ordens"; };
    const confere = () => { if (res !== null || sel.length !== FS[k].p.length) return; res = aceitas().includes(txtDe(sel)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:6px 0">${esc(f.pt)}</p><div class="bts" style="justify-content:center;margin:8px 0">${pecas.map((i) => `<button class="bt" lang="de" data-p="${i}" ${sel.includes(i) || res !== null ? "disabled" : ""} style="font-size:18px">${esc(i === 0 ? baixa(f.p[i].t) : f.p[i].t)}</button>`).join("")}</div>
        <p style="text-align:center;margin:12px 0;min-height:34px" data-v="res"><span lang="de" style="font-size:22px;font-weight:700">${sel.length ? esc(sel.map((i, n) => (n === 0 ? Mai(f.p[i].t) : i === 0 ? baixa(f.p[i].t) : f.p[i].t)).join(" ")) + (sel.length === f.p.length ? "." : " …") : "…"}</span></p>
        ${res === null ? `<p style="text-align:center;margin:4px 0">Clique nas partes na ordem da frase (afirmação). Mais de uma ordem pode estar certa.</p>` : fb(res, res ? "é uma ordem que o laboratório aceita" : porque()) + `<p style="text-align:center;margin:4px 0">Na fonte: ${Z.orFraseHtml(f, 18)}</p>` + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.p)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${L.length} afirmações. O laboratório aceita a ordem da fonte e as ordens que o site monta levando outra parte para a frente (as do laboratório anterior).`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); q("[data-v=limpa]").addEventListener("click", () => { if (res === null) { sel = []; desenha(); } });
    SIM.deOrMonta._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; monta(); }, clica, confere, lista: () => L, est: () => ({ f: FS[k].f, pecas: pecas.slice(), sel: sel.slice(), res, certos, feitos, aceitas: aceitas(), n: FS[k].p.length }) }; monta(); };

  /* nome: "Da afirmação à pergunta de sim ou não" · matéria: Alemão · tema: DG16 */
  SIM.deOrPergunta = (el, F) => { const FS = Z.orFrases(), L = FS.map((f, i) => i).filter((i) => Z.orPergunta(FS[i]) && Z.orClausulas(FS[i])[0].pre.x === "suj"); let r = rng(1), k = L[0], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:19px;padding:6px 10px;width:380px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), certa = () => Z.orPergunta(FS[k]).txt;
    const prox = () => { let n; do { n = L[Math.floor(r() * L.length)]; } while (n === k); k = n; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; const t = inp.value.trim().replace(/\s+/g, " ").replace(/[?.!]$/, "").normalize("NFC"); res = t === certa().replace(/\?$/, ""); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], c = Z.orClausulas(f)[0];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.orFraseHtml(f, 24, { so: ["v"] })}</p>
        ${res === null ? `<p style="text-align:center;margin:6px 0">Escreva a pergunta de sim ou não com as mesmas palavras (o ponto de interrogação é opcional; as maiúsculas contam).</p>` : fb(res, `<span lang="de">${esc(certa())}</span>`) + `<p style="text-align:center;margin:4px 0">O verbo <span lang="de">${esc(c.v.t)}</span> abre a oração e o sujeito <span lang="de">${esc(c.suj.t)}</span> vem logo depois; ${c.fim ? `<span lang="de">${esc(c.fim.t)}</span> continua no fim` : "o resto fica na mesma ordem"}. Pergunta montada pelo site com os campos da frase da fonte (não é citação).</p>` + creditoFrase(f)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${L.length} afirmações das fontes que começam pelo sujeito. A regra é a da fonte: na pergunta de sim ou não o verbo conjugado ocupa o primeiro lugar e não há campo inicial.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deOrPergunta._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, lista: () => L, est: () => ({ f: FS[k].f, certa: certa(), res, certos, feitos }) }; desenha(); };
})();
