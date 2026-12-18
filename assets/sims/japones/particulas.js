/* Japonês · partículas (JG06 e JG07): os usos de cada partícula, com os exemplos da fonte.
   Tudo sai de SIM.JA (GERADO): PUSOS (tabela "Meaning and usage" da Wikipedia "Japanese particles": descrição, rótulo de cada uso,
   exemplo, leitura e tradução inglesa), PCONTR (frases da seção "Contrast"), ELEF (o par do elefante, da "Japanese grammar") e
   FRASES. O site não escreve frase japonesa: mostra as da fonte, destaca a partícula e, nos treinos, a esconde.
   Do site, e dito na tela: a tradução para o português, o rótulo curto de cada uso e a lista de trocas que os treinos evitam
   (PU_NAO: pares em que outra partícula também daria uma frase possível, de modo que a pergunta não teria resposta única). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const um = (a) => [...new Set(a)];

  Z.pu = (r) => J().PUSOS[r] || null;
  Z.puDe = (tema) => Object.values(J().PUSOS).filter((p) => !tema || p.tema === tema);
  Z.puTodas = () => Object.values(J().PUSOS);
  Z.puRotulos = (p) => um(p.usos.map((u) => u.elPt));
  Z.puItens = (tema) => Z.puDe(tema).flatMap((p) => p.usos.map((u) => ({ p, u })));
  /* trocas que os treinos evitam oferecer como opção errada: com elas a frase também seria possível */
  Z.PU_NAO = { wa: ["ga", "mo"], ga: ["wa", "mo", "o", "no"], o: ["ga", "wa", "mo"], no: ["ga"], mo: ["wa", "ga"], ni: ["e", "de", "made"], e: ["ni", "made"], de: ["ni"], to: ["ya"], ya: ["to"], kara: ["made"], made: ["ni", "e", "kara"] };
  Z.puOpcoes = (r, rnd, tema) => { const fora = Z.PU_NAO[r] || [], todos = Z.puTodas().map((p) => p.r).filter((x) => x !== r && !fora.includes(x)), perto = todos.filter((x) => Z.pu(x).tema === tema), longe = todos.filter((x) => Z.pu(x).tema !== tema);
    return emb(emb(perto, rnd).concat(emb(longe, rnd)).slice(0, 3).concat([r]), rnd); };
  Z.puRot = (r) => `${Z.pu(r).k} ${r}`;
  /* a frase com os trechos marcados em destaque, ou trocados por um traço (lacuna) */
  Z.puMarca = (texto, marcas, o = {}) => { let s = "", i = 0; marcas.slice().sort((a, b) => a[0] - b[0]).forEach(([a, n]) => { s += texto.slice(i, a) + (o.lacuna ? `<span style="color:var(--acc);font-weight:700">＿</span>` : `<b style="color:var(--acc)">${texto.slice(a, a + n)}</b>`); i = a + n; }); return jp(s + texto.slice(i), o.tam || 26); };
  Z.puHtml = (p, u, o = {}) => Z.puMarca(u.jp, [[u.pos, p.k.length]], o);
  Z.puLacunaTxt = (p, u) => u.jp.slice(0, u.pos) + "＿" + u.jp.slice(u.pos + p.k.length);
  /* a leitura da fonte sem a partícula (para não entregar a resposta da lacuna): troca a palavra igual à leitura por um traço */
  Z.puRoLacuna = (p, u) => { let feito = false; return u.ro.split(" ").map((w) => { const l = w.toLowerCase().replace(/[.,!?「」"]/g, ""); if (!feito && l === p.r) { feito = true; return w.toLowerCase().replace(p.r, "＿"); } return w; }).join(" "); };
  Z.placarPu = (tema) => { const ps = Z.puDe(tema), o = { particulas: ps.length, usos: 0, exemplos: 0, depois: 0, foge: [] }; ps.forEach((p) => { o.usos += Z.puRotulos(p).length; p.usos.forEach((u) => { o.exemplos++; if (u.pos > 0) o.depois++; }); if (p.regra !== p.r) o.foge.push(p.r); }); return o; };
  Z.contrDe = (tema, grupo) => J().PCONTR.concat(J().ELEF).filter((c) => (!tema || c.tema === tema) && (!grupo || c.grupo === grupo));
  Z.CONTR_GRUPOS = { elefante: ["は, が e の: o elefante", ["pa_elef"]], querer: ["が × を com \"querer\"", ["pc_gao"]], lugar: ["lugar: に × で", ["pc_nide", "pc_ni", "pc_de"]], direcao: ["direção: に × へ", ["pc_nie"]], tempo: ["tempo: に", ["pc_dia"]] };

  /* nome: "Os usos de cada partícula, com os exemplos da fonte" · matéria: Japonês · tema: JG06, JG07 */
  SIM.jaPartUsos = (el, F, o = {}) => { const P = Z.puDe(o.tema); let k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="bs"></div><div class="palco" data-v="pal" style="padding:10px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const p = P[k]; return { r: p.r, k: p.k, n: P.length, usos: p.usos.length, rotulos: Z.puRotulos(p), linhas: el.querySelectorAll("[data-v=pal] tr[data-u]").length }; };
    const desenha = () => { const p = P[k]; q("[data-v=bs]").innerHTML = P.map((x, i) => `<button class="bt peq" data-k="${i}" aria-pressed="${i === k}">${jp(x.k, 18)} ${x.r}</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.k; desenha(); }));
      q("[data-v=pal]").innerHTML = `<div style="margin:0 8px 10px">${p.infoPt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${p.info}"</small></div>` + (p.usos.length ? `<table class="tb" style="margin:0 auto"><tr><th>uso (rótulo do site)</th><th>exemplo da fonte</th><th>tradução do site</th></tr>${p.usos.map((u) => `<tr data-u="${u.i}"><td>${u.elPt}<br><small lang="en" style="color:var(--ink3)">${u.el}</small></td><td>${Z.puHtml(p, u, { tam: 22 })}<br><i>${u.ro}</i> ${Z.btOuvir(u.jp)}</td><td>${u.pt}<br><small lang="en" style="color:var(--ink3)">${u.en}</small></td></tr>`).join("")}</table>` : `<div style="text-align:center;color:var(--ink3)">A tabela da fonte não traz linha de exemplo para esta partícula; os exemplos dela estão nas frases do tema.</div>`);
      Z.ligaOuvir(el, q("[data-v=st]"));
      q("[data-v=lt]").innerHTML = vis("partícula", jp(p.k, 20)) + vis("leitura", p.r) + vis("pela tabela do kana", p.regra) + vis("exemplos na tabela", p.usos.length);
      q("[data-v=st]").innerHTML = `Tabela "Meaning and usage" da fonte. A leitura em letras latinas é a que ela escreve (nem sempre com o traço da vogal longa). O rótulo curto de cada uso e a tradução para o português são do site; o inglês da fonte vai ao lado.${p.regra !== p.r ? ` <b>${p.k}</b>: pela tabela do kana seria <i>${p.regra}</i>; como partícula, lê-se <i>${p.r}</i>.` : ""}`; };
    SIM.jaPartUsos._ult = { est, poe: (x) => { const i = P.findIndex((p) => p.r === x.r); if (i >= 0) { k = i; desenha(); } } }; desenha(); };

  /* nome: "Que partícula falta?" · matéria: Japonês · tema: JG06, JG07 */
  SIM.jaPartLacuna = (el, F, o = {}) => { const P = Z.puItens(o.tema); let rnd = Math.random, k = -1, ops = [], feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ r: P[k].p.r, i: P[k].u.i, jp: P[k].u.jp, ops: ops.slice(), certa: ops.indexOf(P[k].p.r), feito, certas, total, n: P.length });
    const desenha = (msg) => { const { p, u } = P[k];
      q("[data-v=pal]").innerHTML = `<div>${Z.puHtml(p, u, { lacuna: !feito, tam: 30 })}</div><div style="margin:6px 0 12px"><b>${u.pt}</b>${feito ? `<br><i>${u.ro}</i>` : ""}</div><div class="bts" style="justify-content:center">${ops.map((r, j) => `<button class="bt" data-o="${j}">${jp(Z.pu(r).k, 20)} <small>${r}</small></button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (ops[+b.dataset.o] === p.r) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("exemplos no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "Que partícula a fonte escreve no lugar do traço, para a frase ter o sentido da tradução? As opções erradas nunca são uma partícula que também daria uma frase possível ali (a lista dessas trocas é do site)."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; feito = false; resp = -1; ops = Z.puOpcoes(P[k].p.r, rnd, o.tema); desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const { p, u } = P[k], ok = ops[j] === p.r; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} A fonte escreve ${jp(p.k)} <i>${p.r}</i>: ${u.elPt}.`); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaPartLacuna._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Que uso da partícula é este?" · matéria: Japonês · tema: JG06, JG07 */
  SIM.jaPartUsoQuiz = (el, F, o = {}) => { const P = Z.puItens(o.tema).filter((x) => Z.puRotulos(x.p).length >= 3); let rnd = Math.random, k = -1, ops = [], feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outro</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ r: P[k].p.r, i: P[k].u.i, ops: ops.slice(), certa: ops.indexOf(P[k].u.elPt), feito, certas, total, n: P.length });
    const desenha = (msg) => { const { p, u } = P[k];
      q("[data-v=pal]").innerHTML = `<div>${Z.puHtml(p, u, { tam: 30 })}</div><div style="margin:6px 0 12px"><i>${u.ro}</i><br><b>${u.pt}</b></div><div class="bts" style="justify-content:center;flex-wrap:wrap">${ops.map((r, j) => `<button class="bt" data-o="${j}">${r}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (ops[+b.dataset.o] === u.elPt) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("exemplos no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "A mesma partícula faz trabalhos diferentes. Que uso a tabela da fonte dá a ela neste exemplo? (As opções são os usos dessa mesma partícula.)"; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; feito = false; resp = -1; const { p, u } = P[k]; ops = emb(emb(Z.puRotulos(p).filter((x) => x !== u.elPt), rnd).slice(0, 3).concat([u.elPt]), rnd); desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const { p, u } = P[k], ok = ops[j] === u.elPt; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Na fonte: <span lang="en">"${u.el}"</span>, isto é, <b>${u.elPt}</b>.`); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaPartUsoQuiz._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Lado a lado: os contrastes da fonte" · matéria: Japonês · tema: JG06, JG07 */
  SIM.jaPartContr = (el, F, o = {}) => { const G = Object.keys(Z.CONTR_GRUPOS).filter((g) => Z.contrDe(o.tema, g).length); let k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="bs"></div><div class="palco" data-v="pal" style="padding:12px 6px"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const L = Z.contrDe(o.tema, G[k]); return { grupo: G[k], grupos: G.slice(), n: L.length, frases: L.map((c) => c.jp), marcadas: L.map((c) => c.marcas.map((m) => c.jp.slice(m[0], m[0] + m[1])).join("")), destaques: el.querySelectorAll("[data-v=pal] b[style]").length }; };
    const desenha = () => { const L = Z.contrDe(o.tema, G[k]), N = J().NOTAS; q("[data-v=bs]").innerHTML = G.map((g, i) => `<button class="bt peq" data-k="${i}" aria-pressed="${i === k}">${Z.CONTR_GRUPOS[g][0]}</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.k; desenha(); }));
      q("[data-v=pal]").innerHTML = `<table class="tb" style="margin:0 auto"><tr><th>frase da fonte</th><th>leitura da fonte</th><th>tradução do site</th></tr>${L.map((c) => `<tr><td>${Z.puMarca(c.jp, c.marcas, { tam: 22 })}</td><td><i>${c.ro}</i></td><td>${c.pt}<br><small lang="en" style="color:var(--ink3)">${c.en}</small></td></tr>`).join("")}</table>`;
      q("[data-v=st]").innerHTML = Z.CONTR_GRUPOS[G[k]][1].map((n) => `${N[n].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[n].en}"</small>`).join("<br>") + "<br>As partículas em destaque foram marcadas pelo site, e a marca é conferida contra a leitura da fonte."; };
    SIM.jaPartContr._ult = { est, poe: (x) => { const i = G.indexOf(x.grupo); if (i >= 0) { k = i; desenha(); } } }; desenha(); };

  /* ---------- base comum dos temas de partículas: exemplos e nove exercícios que saem dos dados ---------- */
  SIM.jaTemaPart = (F, D, cfg) => { const R = String.raw, tema = cfg.tema, esc = F.escolha, zjp = Z.jp, N = J().NOTAS;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const PS = Z.puDe(tema), IT = Z.puItens(tema), FR = Z.frases(tema).filter((f) => !Z.frAgrupada(f)), TODAS = Z.puTodas();
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const rom = (f) => f.ro.join(" "), jap = (f, tam) => f.jp.map((w) => zjp(w, tam)).join(" ");
    const figU = (p, u, lac) => Z.cartao(lac ? Z.puLacunaTxt(p, u) : u.jp, lac ? "" : u.ro, D), figF = (f, o = {}) => Z.casas(f.jp.map(Z.frLimpo), D, { leit: o.semLeit ? f.jp.map(() => "") : f.ro, marca: o.marca });
    const tabF = (ids) => `<table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>tradução do site</th></tr>${ids.map((id) => { const f = Z.frase(id); return `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.pt}</td></tr>`; }).join("")}</table>`;
    const tabU = (r, so) => { const p = Z.pu(r), us = p.usos.filter((u) => !so || so.includes(u.i)); return `<table class="tb"><tr><th>uso</th><th>exemplo da fonte</th><th>leitura da fonte</th><th>tradução do site</th></tr>${us.map((u) => `<tr><td>${u.elPt}</td><td>${Z.puHtml(p, u, { tam: 20 })}</td><td><i>${u.ro}</i></td><td>${u.pt}</td></tr>`).join("")}</table>`; };
    const tabC = (grupo) => `<table class="tb"><tr><th>frase da fonte</th><th>leitura da fonte</th><th>tradução do site</th></tr>${Z.contrDe(tema, grupo).map((c) => `<tr><td>${Z.puMarca(c.jp, c.marcas, { tam: 20 })}</td><td><i>${c.ro}</i></td><td>${c.pt}</td></tr>`).join("")}</table>`;
    const resumo = `<table class="tb"><tr><th>partícula</th><th>leitura</th><th>o que a fonte diz dela (tradução do site)</th><th>usos na tabela</th></tr>${PS.map((p) => `<tr><td>${zjp(p.k, "1.3em")}</td><td><i>${p.r}</i></td><td>${p.infoPt}</td><td>${Z.puRotulos(p).join("; ") || "—"}</td></tr>`).join("")}</table>`;
    const rot = (r) => `${zjp(Z.pu(r).k)} ${r}`, semR = (r) => { const rnd = gera(r.length * 7 + r.charCodeAt(0)); return Z.puOpcoes(r, rnd, tema).filter((x) => x !== r); };
    const errR = (r) => um(semR(r).concat(TODAS.map((p) => p.r).filter((x) => x !== r && !(Z.PU_NAO[r] || []).includes(x)))).map(rot);
    const muitos = IT.filter((x) => Z.puRotulos(x.p).length >= 3), comTipo = PS.filter((p) => Z.partTipos(p.k).length), TIPOS = J().PARTS.tipos;
    const KANA_TROCA = { は: ["わ", "ば", "ほ"], を: ["お", "わ", "も"], へ: ["え", "べ", "て"] };
    const frPart = FR.flatMap((f) => Z.frTok(f).filter((t) => t.tipo === "part" && Z.puTodas().some((p) => p.k === t.limpo && p.r === Z.frLimpo(t.ro).toLowerCase() && p.tema === tema)).map((t) => ({ f, t })));
    const nPart = (f) => Z.frTok(f).filter((t) => t.tipo === "part").length;

    const exemplos = F.exemplo({ titulo: "Três jeitos de olhar uma partícula", casos: [
      { nome: "Achar a partícula que falta", gerar: (p) => { const x = pg(IT, p, cfg.ex1 || 0), P = x.p, u = x.u;
        return { enun: R`<p>Falta uma partícula em ${Z.jp(Z.puLacunaTxt(P, u), "1.4em")}, que quer dizer "${u.pt}". Qual é?</p>`, fig: figU(P, u, true),
          passos: [R`<p>(i) Veja o que vem <b>antes</b> do traço: ${Z.jp(u.jp.slice(u.ini, u.pos) || u.jp.slice(0, u.pos))}. A partícula vai dizer o papel desse pedaço.</p>`,
            R`<p>(ii) Pela tradução, o papel é: <b>${u.elPt}</b>.</p>`, R`<p>(iii) Na tabela da fonte, quem faz esse papel é ${Z.jp(P.k)} (<i>${P.r}</i>).</p>`,
            R`<p>(iv) Frase inteira: ${Z.puHtml(P, u, { tam: 22 })}, <i>${u.ro}</i>.</p>`], resp: R`${Z.jp(P.k)} ${P.r}` }; } },
      { nome: "Dizer o uso", gerar: (p) => { const x = pg(muitos, p, cfg.ex2 || 2), P = x.p, u = x.u, rs = Z.puRotulos(P);
        return { enun: R`<p>Em ${Z.puHtml(P, u, { tam: 24 })} (<i>${u.ro}</i>), que trabalho a partícula ${Z.jp(P.k)} está fazendo?</p>`, fig: figU(P, u),
          passos: [R`<p>(i) A tabela da fonte dá a ${Z.jp(P.k)} estes usos: ${rs.join("; ")}.</p>`, R`<p>(ii) Olhe o que vem antes dela (${Z.jp(u.jp.slice(0, u.pos))}) e o que vem depois (${Z.jp(u.jp.slice(u.pos + P.k.length)) || "nada"}).</p>`,
            R`<p>(iii) A tradução é "${u.pt}".</p>`, R`<p>(iv) Logo, o uso é <b>${u.elPt}</b> (na fonte: <span lang="en">${u.el}</span>).</p>`], resp: u.elPt }; } },
      { nome: "Cortar uma frase em blocos", gerar: (p) => { const f = pg(FR.filter((x) => x.jp.length >= 4 && x.jp.length <= 7 && nPart(x) >= 2 && Z.frCompleta(x)), p, cfg.ex3 || 1), T = Z.frTok(f), ps = T.filter((t) => t.tipo === "part");
        return { enun: R`<p>Corte em blocos a frase ${jap(f, "1.3em")} (<i>${rom(f)}</i>) e traduza.</p>`, fig: figF(f),
          passos: [R`<p>(i) Partículas: ${ps.map((t) => `${Z.jp(t.limpo)} <i>${Z.frLimpo(t.ro)}</i>`).join(", ")}.</p>`, R`<p>(ii) Cada uma fecha um bloco com o que vem antes: ${ps.map((t) => `[${T.slice(Math.max(0, t.i - 1), t.i + 1).map((y) => Z.jp(y.limpo)).join(" ")}]`).join(" ")}.</p>`,
            R`<p>(iii) O que sobra no fim, ${Z.jp(T[T.length - 1].limpo)}, é o núcleo da frase.</p>`, R`<p>(iv) Tradução do site: <b>${f.pt}</b></p>`], resp: f.pt }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(IT, p, 1), P = x.p, u = x.u; return { enun: R`<p>${Z.jp(Z.puLacunaTxt(P, u), "1.4em")} quer dizer "${u.pt}". Que partícula a fonte escreve no lugar do traço?</p>`, fig: figU(P, u, true), ...Z.alts(rot(P.r), errR(P.r), p), resp: R`${Z.jp(P.k)} ${P.r}`,
        dicas: [R`<p>O papel do pedaço antes do traço é: ${u.elPt}.</p>`, R`<p>${P.infoPt}</p>`], sol: R`<p><b>${Z.jp(P.k)} ${P.r}</b>: ${Z.puHtml(P, u, { tam: 22 })}, <i>${u.ro}</i>. Uso: ${u.elPt}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(muitos, p, 4), P = x.p, u = x.u; return { enun: R`<p>${Z.puHtml(P, u, { tam: 26 })} (<i>${u.ro}</i>): "${u.pt}". Que uso a tabela da fonte dá a ${Z.jp(P.k)} aqui?</p>`, fig: figU(P, u), ...Z.alts(u.elPt, Z.puRotulos(P).concat(PS.flatMap(Z.puRotulos)), p), resp: u.elPt,
        dicas: [R`<p>Os usos de ${Z.jp(P.k)} na tabela: ${Z.puRotulos(P).join("; ")}.</p>`, R`<p>Olhe o que vem logo antes e logo depois da partícula.</p>`], sol: R`<p><b>${u.elPt}</b> (na fonte: <span lang="en">${u.el}</span>).</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const P = pg(PS, p, 2); return { enun: R`<p>De qual partícula a fonte diz isto (tradução do site)?</p><blockquote>${P.infoPt.replace(new RegExp("(^|[^a-zA-Z])" + P.r + "([^a-zA-Z]|$)", "gi"), "$1＿$2").replace(new RegExp(P.k, "g"), "＿")}</blockquote>`, fig: Z.cartao("？", "", D), ...Z.alts(rot(P.r), TODAS.filter((x) => x.r !== P.r).map((x) => rot(x.r)), p), resp: R`${Z.jp(P.k)} ${P.r}`,
        dicas: [R`<p>Abra o laboratório dos usos e leia a descrição de cada partícula do tema.</p>`, R`<p>As deste tema: ${PS.map((x) => rot(x.r)).join(", ")}.</p>`], sol: R`<p><b>${Z.jp(P.k)} ${P.r}</b>. Na fonte: <span lang="en">"${P.info}"</span></p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const P = pg(PS, p, 0), er = (KANA_TROCA[P.k] || []).concat(TODAS.filter((x) => x.k !== P.k).map((x) => x.k)); return { enun: R`<p>Como se escreve, em kana, a partícula que se lê <b><i>${P.r}</i></b>?</p>`, fig: Z.cartao(P.r, "partícula", D), ...Z.alts(P.k, er, p), resp: P.k,
        dicas: [P.regra !== P.r ? R`<p>Cuidado: esta é uma das partículas em que a letra e a pronúncia não combinam.</p>` : R`<p>Aqui a escrita segue a tabela do kana.</p>`, R`<p>${N.pa_leit.pt}</p>`], sol: R`<p><b>${Z.jp(P.k)}</b>. ${P.regra !== P.r ? `Pela tabela do kana essa letra seria <i>${P.regra}</i>; como partícula, lê-se <i>${P.r}</i>.` : `Pela tabela do kana: <i>${P.regra}</i>, igual à leitura.`}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const P = pg(comTipo, p, 1), ts = Z.partTipos(P.k), t = pg(ts, p, 0); return { enun: R`<p>A fonte separa as partículas em oito listas. Em qual destas está ${Z.jp(P.k, "1.3em")} (<i>${P.r}</i>)?</p>`, fig: Z.cartao(P.k, P.r, D), ...Z.alts(t.pt, TIPOS.filter((x) => !ts.includes(x)).map((x) => x.pt), p), resp: t.pt,
        dicas: [R`<p>A tabela das oito listas está no tema JG05, na seção das partículas.</p>`, R`<p>${ts.length > 1 ? `Ela aparece em ${ts.length} listas; só uma delas está entre as opções.` : "Ela aparece em uma lista só."}</p>`], sol: R`<p><b>${t.pt}</b> (na fonte: <span lang="en">${t.en}</span>).${ts.length > 1 ? ` Ela está também em: ${ts.filter((x) => x !== t).map((x) => x.pt).join("; ")}.` : ""}</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const f = pg(FR.filter((x) => x.jp.length >= 4), p, 3), n = nPart(f); return { enun: R`<p>Quantas partículas tem a frase ${jap(f, "1.3em")} (<i>${rom(f)}</i>)?</p>`, fig: figF(f, { semLeit: true }), ...Z.alts(String(n), [n - 2, n - 1, n + 1, n + 2, f.jp.length, 0].filter((x) => x >= 0).map(String), p), resp: String(n),
        dicas: [R`<p>Partícula: palavrinha depois de outra palavra, que está numa das listas da fonte. A cópula não conta.</p>`, R`<p>A frase tem ${f.jp.length} palavras.</p>`], sol: R`<p><b>${n}</b>: ${Z.frTok(f).filter((t) => t.tipo === "part").map((t) => `${Z.jp(t.limpo)} <i>${Z.frLimpo(t.ro)}</i>`).join(", ")}. "${f.pt}"</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const x = pg(frPart, p, 5), f = x.f, t = x.t, r = Z.frLimpo(t.ro).toLowerCase(); return { enun: R`<p>${f.jp.map((w, i) => Z.jp(i === t.i ? w.replace(t.limpo, "＿") : w, "1.3em")).join(" ")} quer dizer "${f.pt}". Que partícula a fonte escreve no lugar do traço?</p>`, fig: Z.casas(f.jp.map((w, i) => (i === t.i ? "＿" : Z.frLimpo(w))), D, { marca: [t.i] }), ...Z.alts(rot(r), errR(r), p), resp: R`${Z.jp(t.limpo)} ${r}`,
        dicas: [R`<p>Que papel tem, na tradução, a palavra que vem antes do traço (${Z.jp(Z.frLimpo(f.jp[t.i - 1]))})?</p>`, R`<p>${Z.pu(r).infoPt}</p>`], sol: R`<p><b>${Z.jp(t.limpo)} ${r}</b>: ${jap(f)} (<i>${rom(f)}</i>).</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const x = pg(IT, p, 6), P = x.p, u = x.u; return { enun: R`<p>Escreva, em letras latinas, como se lê a partícula em destaque: ${Z.puHtml(P, u, { tam: 26 })}</p>`, fig: figU(P, u, false).replace(u.ro, ""), txt: { v: [P.r], rot: "leitura" }, resp: P.r,
        dicas: [P.regra !== P.r ? R`<p>Não é a leitura da tabela do kana.</p>` : R`<p>É a leitura da tabela do kana.</p>`, R`<p>A frase inteira: <i>${Z.puRoLacuna(P, u)}</i>.</p>`], sol: R`<p>${Z.jp(P.k)} = <b>${P.r}</b>. <i>${u.ro}</i>: "${u.pt}"</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const P = pg(PS.filter((x) => Z.puRotulos(x).length >= 3), p, 0), meus = Z.puRotulos(P), de = TODAS.filter((x) => x.r !== P.r).flatMap(Z.puRotulos).filter((x) => !meus.includes(x)), c = pg(um(de), p, 3); return { enun: R`<p>Qual destes usos a tabela da fonte <b>não</b> dá à partícula ${Z.jp(P.k, "1.3em")} (<i>${P.r}</i>)?</p>`, fig: Z.cartao(P.k, P.r, D), ...Z.alts(c, meus, p), resp: c,
        dicas: [R`<p>Liste os usos de ${Z.jp(P.k)} no laboratório dos usos.</p>`, R`<p>São ${meus.length}: ${meus.slice(0, 2).join("; ")}…</p>`], sol: R`<p><b>${c}</b> é uso de ${TODAS.filter((x) => Z.puRotulos(x).includes(c)).map((x) => `${Z.jp(x.k)} ${x.r}`).join(", ")}. Os de ${Z.jp(P.k)}: ${meus.join("; ")}.</p>` }; } }),
    ];
    return { exemplos, exs, nota, tabF, tabU, tabC, resumo, rot, jap, rom, figF, figU, pg, PS, IT, FR, placar: Z.placarPu(tema), errR };
  };
})();
