/* Alemão · adjetivos: declinação forte, fraca e mista (núcleo em SIM.de e os laboratórios do DG07).
   Dados: SIM.DE.ADJ (GERADO): 49 adjetivos, cada um com a tabela "Positive forms" do verbete do Wiktionary (três declinações, quatro casos,
   masculino, feminino, neutro e plural) e o comparativo e o superlativo do cabeçalho; SIM.DE.ADJS: a tabela das terminações, as listas
   "usa-se depois de", os exemplos por extenso e os da comparação, da página "German adjectives" da Wikipedia, e frases dos verbetes com o
   adjetivo conferido pelo gerador (palavra da frente, declinação, caso, gênero e número: tudo tem de bater com as tabelas).
   O que se MEDE aqui, na hora, contra as tabelas do dicionário: "forma do predicativo + terminação da fonte" (SIM.de.placarAdj); a mesma conta
   com o radical que o dicionário mostra; as três frases da fonte sobre a fraca, a mista e a forte; e a regra do comparativo e do superlativo.
   Palavra da frente + adjetivo + substantivo fora das frases da fonte é combinação MONTADA PELO SITE com as três tabelas, e a tela diz isso. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, emb = Z.emb, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 34px/1.2 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const K4 = ["nom", "acc", "dat", "gen"];

  /* ---------- núcleo ---------- */
  Z.adjs = () => Object.keys(DE().ADJ);
  Z.adj = (w) => DE().ADJ[w];
  Z.ADJ_TIPOS = [["forte", "forte"], ["fraca", "fraca"], ["mista", "mista"]];
  Z.ADJ_QUANDO = { forte: "sem artigo", fraca: "depois do artigo definido", mista: "depois de ein, kein ou possessivo" };
  Z.adjForma = (w, tipo, caso, col) => Z.adj(w).t[tipo][caso][col];
  /* a fonte dá UMA letra por casa (r, e, s, n, m): a terminação é -e ou -e mais a letra */
  Z.adjLetra = (tipo, caso, col) => DE().ADJS.fins[tipo][caso][col];
  Z.adjFim = (tipo, caso, col) => { const l = Z.adjLetra(tipo, caso, col); return l === "e" ? "e" : "e" + l; };
  Z.ADJ_FINS = ["e", "en", "er", "es", "em"];
  /* radical que o dicionário mostra: a forma forte do nominativo feminino sem o -e */
  Z.adjRaiz = (w) => Z.adjForma(w, "forte", "nom", 1).slice(0, -1);
  Z.adjFimDe = (w, tipo, caso, col) => Z.adjForma(w, tipo, caso, col).slice(Z.adjRaiz(w).length);
  /* regra ingênua: forma do predicativo (a do dicionário) + terminação */
  Z.adjRegra = (w, tipo, caso, col) => w + Z.adjFim(tipo, caso, col);
  Z.adjCasas = () => { const l = []; for (const [tipo] of Z.ADJ_TIPOS) for (const caso of K4) for (let col = 0; col < 4; col++) l.push({ tipo, caso, col }); return l; };
  Z.placarAdj = () => { const C = Z.adjCasas(), ws = Z.adjs(), certos = [], erra = []; let casas = 0, ok = 0, okRaiz = 0;
    ws.forEach((w) => { let n = 0; C.forEach((c) => { casas++; if (Z.adjRegra(w, c.tipo, c.caso, c.col) === Z.adjForma(w, c.tipo, c.caso, c.col)) { n++; ok++; } if (Z.adjRaiz(w) + Z.adjFim(c.tipo, c.caso, c.col) === Z.adjForma(w, c.tipo, c.caso, c.col)) okRaiz++; }); (n === C.length ? certos : erra).push(w); });
    return { n: ws.length, porAdj: C.length, casas, ok, okRaiz, certos, erra }; };
  /* as três frases da fonte, medidas adjetivo por adjetivo */
  const fimEm = (w, tipo, caso, col, f) => Z.adjFimDe(w, tipo, caso, col) === f;
  const CINCO = [["nom", 0], ["nom", 1], ["nom", 2], ["acc", 1], ["acc", 2]], ehCinco = (caso, col) => CINCO.some((c) => c[0] === caso && c[1] === col);
  Z.placarFraca = () => { const ws = Z.adjs(), ok = ws.filter((w) => K4.every((k) => [0, 1, 2, 3].every((i) => fimEm(w, "fraca", k, i, ehCinco(k, i) ? "e" : "en")))); return { n: ws.length, ok, cinco: CINCO.length, resto: 16 - CINCO.length }; };
  const SEIS = (caso, col) => (caso === "nom" || caso === "acc") && col < 3;
  Z.placarMista = () => { const ws = Z.adjs(), ok = ws.filter((w) => K4.every((k) => [0, 1, 2, 3].every((i) => (SEIS(k, i) ? Z.adjForma(w, "mista", k, i) === Z.adjForma(w, "forte", k, i) : fimEm(w, "mista", k, i, "en"))))); return { n: ws.length, ok, iguais: 6, en: 10 }; };
  /* forte × artigo: a terminação do adjetivo comparada com a de dieser (radical dies-), casa por casa */
  Z.forteDifere = (w) => { const l = []; K4.forEach((k) => [0, 1, 2, 3].forEach((i) => { if (Z.adjFimDe(w, "forte", k, i) !== Z.detForma("dieser", k, i).slice(4)) l.push({ caso: k, col: i }); })); return l; };
  Z.placarForte = () => { const ws = Z.adjs(), ok = ws.filter((w) => { const d = Z.forteDifere(w); return d.length === 2 && d.every((c) => c.caso === "gen" && (c.col === 0 || c.col === 2)); }); return { n: ws.length, ok }; };
  /* casas em que a palavra da frente do tipo de ein fica sem terminação: é lá que a mista usa a terminação forte que não é -e nem -en */
  Z.einSemFim = () => { const l = []; K4.forEach((k) => [0, 1, 2].forEach((i) => { if (Z.detForma("ein", k, i) === "ein") l.push({ caso: k, col: i }); })); return l; };
  Z.adjTipoDet = (id) => (!id ? "forte" : ["def", "der"].includes(Z.det(id).tipo) ? "fraca" : "mista");
  /* palavra da frente (ou nada) + adjetivo + substantivo, com as três tabelas */
  Z.adjSintagma = (id, a, w, caso, num) => { const col = num === "pl" ? 3 : "mfn".indexOf(Z.pal(w).g), n = Z.formaCaso(w, caso, num), det = id ? Z.detForma(id, caso, col) : "", tipo = Z.adjTipoDet(id);
    if (!n || (id && !det) || col < 0) return null; const f = Z.adjForma(a, tipo, caso, col), junta = (x) => (det ? det + " " : "") + f + " " + x;
    return { det, adj: f, fim: Z.adjFimDe(a, tipo, caso, col), nome: n.f, tipo, col, txt: junta(n.f), aceitas: n.todas.map(junta), lac: (det ? det + " " : "") + Z.adjRaiz(a) + "___ " + n.f }; };
  /* comparação: a regra da fonte (radical + -er; am + radical + -sten), aplicada à forma do dicionário */
  const semTrema = (s) => s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
  Z.compRegra = (w) => w + "er"; Z.supRegra = (w) => "am " + w + "sten";
  Z.placarComp = () => { const ws = Z.adjs().filter((w) => Z.adj(w).comp.length && Z.adj(w).sup.length), cOk = [], cTrema = [], cOutro = [], sOk = [], sEst = [], sOutro = [];
    ws.forEach((w) => { const x = Z.adj(w);
      if (x.comp.includes(Z.compRegra(w))) cOk.push(w); else if (x.comp.some((c) => semTrema(c) === Z.compRegra(w))) cTrema.push(w); else cOutro.push(w);
      if (x.sup.includes(Z.supRegra(w))) sOk.push(w); else if (x.sup.some((c) => [w + "sten", w + "esten"].includes(semTrema(c).slice(3)))) sEst.push(w); else sOutro.push(w); });
    return { n: ws.length, cOk, cTrema, cOutro, sOk, sEst, sOutro }; };
  Z.adjFrases = (tipo) => DE().ADJS.frases.filter((f) => !tipo || f.p.some((p) => p.tipo === tipo));
  Z.adjFraseHtml = (f, t) => { let h = "", pos = 0; f.p.forEach((p) => { h += esc(f.f.slice(pos, p.i)) + `<b style="color:var(--materia)">${esc(p.t)}</b>`; pos = p.i + p.t.length; }); return `<span lang="de" style="font-size:${t || 19}px;font-weight:600">${h + esc(f.f.slice(pos))}</span>`; };
  Z.adjPorque = (p) => { const quem = p.frente || (p.det ? p.t.split(" ")[0] : ""), cs = p.casos.map(Z.casoNome).join(" ou ");
    return `${quem ? `vem depois de ${quem} (palavra do tipo de ${p.tipo === "fraca" ? "der" : "ein"}): declinação ${p.tipo}` : "não há palavra da frente: declinação forte"}; ${p.forma} é, na tabela de ${p.adj}, ${cs} ${p.num === "pl" ? "plural" : Z.GEN[p.g]} (${p.lema})`; };

  /* sorteio de palavra da frente, adjetivo, substantivo, caso e número */
  const FRENTES = { fraca: ["der", "dieser"], mista: ["ein", "kein", "mein"], forte: [null] };
  const MODOS = [["fraca", "depois de der"], ["mista", "depois de ein"], ["forte", "sem artigo"], ["todos", "misturado"]];
  const sorteia = (r, modo) => { const ws = Z.nomesDecl(), as = Z.adjs(); for (let t = 0; t < 300; t++) { const tp = modo === "todos" ? ["fraca", "mista", "forte"][Math.floor(r() * 3)] : modo, ids = FRENTES[tp], id = ids[Math.floor(r() * ids.length)];
      const w = ws[Math.floor(r() * ws.length)], a = as[Math.floor(r() * as.length)], caso = K4[Math.floor(r() * 4)], num = r() < 0.25 ? "pl" : "sg";
      if (!Z.genConflito(w, caso) && Z.adjSintagma(id, a, w, caso, num)) return { id, a, w, caso, num }; } return { id: "der", a: "neu", w: "Tisch", caso: "acc", num: "sg" }; };
  const pede = (it, c) => { const p = Z.pal(it.w); return `<div lang="de" style="${GRANDE};text-align:center">${esc(c.lac)}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${esc(it.a)} = ${esc(Z.adj(it.a).pt)} · ${esc(Z.derDieDas(it.w))} = ${esc(p.pt)} (${Z.GEN[p.g]})</p><p style="text-align:center;margin:8px 0;font-size:18px"><b>${Z.casoNome(it.caso)}</b> ${it.num === "pl" ? "<b>plural</b>" : "singular"}${it.id ? "" : ", sem artigo"}</p>`; };
  const explica = (it, c) => `Declinação ${c.tipo} (${Z.ADJ_QUANDO[c.tipo]}); na tabela de ${esc(it.a)}: ${Z.casoNome(it.caso)}, coluna do ${Z.COLS[c.col][1]} → <b lang="de">${esc(c.adj)}</b>. Combinação montada pelo site com as tabelas.`;

  /* nome: "A tabela do adjetivo: forte, fraca e mista" · matéria: Alemão · tema: DG07 */
  SIM.deAdjTabela = (el, F) => { let w = "neu", tipo = "fraca", r = rng(1); const FIXOS = ["neu", "gut", "klein", "alt", "groß", "schön"].filter((x) => Z.adj(x));
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">declinação</p><div class="bts">${botoes(Z.ADJ_TIPOS, "t", tipo)}</div></div><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">adjetivo</p><div class="bts" data-v="adjs"></div></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const frente = (k, i) => (tipo === "forte" ? "" : tipo === "fraca" ? Z.detForma("der", k, i) : i < 3 ? Z.detForma("ein", k, i) : Z.detForma("kein", k, 3));
    const celulas = () => K4.map((k) => [0, 1, 2, 3].map((i) => (frente(k, i) ? frente(k, i) + " " : "") + Z.adjForma(w, tipo, k, i)));
    const desenha = () => { const raiz = Z.adjRaiz(w), fins = {}; K4.forEach((k) => [0, 1, 2, 3].forEach((i) => { const f = Z.adjFimDe(w, tipo, k, i); fins[f] = (fins[f] || 0) + 1; }));
      q("[data-v=adjs]").innerHTML = FIXOS.concat(FIXOS.includes(w) ? [] : [w]).map((x) => `<button class="bt peq" lang="de" data-a="${esc(x)}" aria-pressed="${x === w}">${esc(x)}</button>`).join("") + `<button class="bt peq" data-a="?">outro</button>`;
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.a === "?") { const as = Z.adjs().filter((x) => x !== w); w = as[Math.floor(r() * as.length)]; } else w = b.dataset.a; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0"><b lang="de" style="font-size:22px">${esc(w)}</b> · ${esc(Z.adj(w).pt)} · declinação ${tipo} (${Z.ADJ_QUANDO[tipo]})</p><table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th></th>${Z.COLS.map((c) => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>${K4.map((k) => `<tr><th style="text-align:left">${Z.casoNome(k)}</th>${[0, 1, 2, 3].map((i) => { const f = Z.adjForma(w, tipo, k, i), fim = Z.adjFimDe(w, tipo, k, i), fr = frente(k, i);
        return `<td lang="de" style="font-size:17px">${fr ? `<span style="color:var(--ink3)">${esc(fr)}</span> ` : ""}${esc(f.slice(0, f.length - fim.length))}<b style="color:${fim === "e" || fim === "en" ? "var(--ink)" : "var(--materia)"}">${esc(fim)}</b></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`;
      q("[data-v=st]").innerHTML = `Tabela do dicionário para <span lang="de">${esc(w)}</span> (radical nas formas declinadas: <span lang="de">${esc(raiz)}-</span>). Nesta declinação, as 16 casas têm ${Object.keys(fins).length} terminações diferentes: ${Object.keys(fins).sort().map((f) => `-${f} (${fins[f]})`).join(", ")}. Em cor, as que não são -e nem -en.${tipo === "mista" ? " No plural a palavra da frente é kein, porque ein não tem plural (o dicionário escreve assim)." : ""} Contado agora.`; };
    liga(el, "t", (k) => { tipo = k; desenha(); });
    SIM.deAdjTabela._ult = { poe: (a, t) => { w = a; tipo = t || tipo; el.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === tipo)); desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ w, tipo, celulas: celulas(), raiz: Z.adjRaiz(w) }) }; desenha(); };

  /* nome: "Forte, fraca ou mista? A palavra da frente decide" · matéria: Alemão · tema: DG07 */
  SIM.deAdjTipo = (el, F) => { const QS = DE().ADJS.quando; let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n = k; while (QS.length > 1 && n === k) n = Math.floor(r() * QS.length); k = n; res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === QS[k][1]) certos++; desenha(); };
    const desenha = () => { const x = QS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div lang="de" style="${GRANDE};text-align:center">${esc(x[0])} <span style="color:var(--ink3)">+ adjetivo + substantivo</span></div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${esc(x[2])}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que declinação o adjetivo usa depois disto?</p>` : fb(res === x[1], "declinação " + x[1]) + `<p style="text-align:center;margin:4px 0">Na lista da fonte para a declinação ${x[1]}: <q lang="en">${esc(x[3])}</q></p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.ADJ_TIPOS.map(([v, nome]) => `<button class="bt" data-o="${v}" ${res !== null ? "disabled" : ""} style="${res !== null && v === x[1] ? "border-color:var(--ok)" : ""}">${nome}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${QS.length} casos, todos tirados das listas da fonte: ${QS.filter((y) => y[1] === "forte").length} de forte, ${QS.filter((y) => y[1] === "fraca").length} de fraca e ${QS.filter((y) => y[1] === "mista").length} de mista. O hífen marca palavra que ainda leva terminação.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deAdjTipo._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => QS.length, est: () => ({ pal: QS[k][0], tipo: QS[k][1], res, certos, feitos }) }; desenha(); };

  /* nome: "Predicativo mais terminação: a regra contra o dicionário" · matéria: Alemão · tema: DG07 */
  SIM.deAdjRegra = (el, F) => { let modo = "erra", r = rng(1), ini = 0; const N = 8, MS = [["erra", "a regra erra"], ["certos", "a regra acerta as 48 casas"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}<button class="bt peq" data-v="prox">outros</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lista = () => { const l = Z.placarAdj()[modo]; return l.length <= N ? l : Array.from({ length: N }, (x, i) => l[(ini + i) % l.length]); };
    const desenha = () => { const p = Z.placarAdj(), l = lista();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${l.length ? `<table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>predicativo</th><th>radical no dicionário</th><th>a regra diz (fraca, nom. masc.)</th><th>o dicionário dá</th><th>casas certas</th><th>sentido</th></tr></thead><tbody>${l.map((w) => { const reg = Z.adjRegra(w, "fraca", "nom", 0), dic = Z.adjForma(w, "fraca", "nom", 0), n = Z.adjCasas().filter((c) => Z.adjRegra(w, c.tipo, c.caso, c.col) === Z.adjForma(w, c.tipo, c.caso, c.col)).length;
        return `<tr><td lang="de"><b>${esc(w)}</b></td><td lang="de">${esc(Z.adjRaiz(w))}-</td><td lang="de" style="color:${reg === dic ? "var(--ok)" : "var(--warn)"}">der ${esc(reg)}</td><td lang="de"><b>der ${esc(dic)}</b></td><td>${n} de ${p.porAdj}</td><td>${esc(Z.adj(w).pt)}</td></tr>`; }).join("")}</tbody></table>` : `<p style="text-align:center;color:var(--ink2)">Nenhum adjetivo do banco cai aqui.</p>`}</div>`;
      q("[data-v=st]").innerHTML = `Regra ingênua: a forma do predicativo (a do dicionário) mais a terminação da tabela da fonte. Nos ${p.n} adjetivos do banco, ela acerta as ${p.porAdj} casas em <b>${p.certos.length}</b> e erra em ${p.erra.length}: <b>${p.ok}</b> de ${p.casas} casas. Trocando o predicativo pelo radical que o dicionário mostra nas formas declinadas, a mesma tabela de terminações acerta <b>${p.okRaiz}</b> de ${p.casas}. Contado agora.`; };
    liga(el, "m", (k) => { modo = k; ini = 0; desenha(); }); q("[data-v=prox]").addEventListener("click", () => { const t = Z.placarAdj()[modo].length; ini = t ? Math.floor(r() * t) : 0; desenha(); });
    SIM.deAdjRegra._ult = { modo: (k) => { modo = k; ini = 0; desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ modo, lista: lista(), placar: Z.placarAdj() }) }; desenha(); };

  /* nome: "Qual é a terminação do adjetivo?" · matéria: Alemão · tema: DG07 */
  SIM.deAdjQuiz = (el, F) => { let modo = "fraca", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MODOS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.adjSintagma(it.id, it.a, it.w, it.caso, it.num);
    const prox = () => { it = sorteia(r, modo); res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (f === certa().fim) certos++; desenha(); };
    const desenha = () => { const c = certa();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${pede(it, c)}${res === null ? "" : fb(res === c.fim, `<span lang="de">${esc(c.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">${explica(it, c)}</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.ADJ_FINS.map((f) => `<button class="bt" lang="de" data-o="${f}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:70px;${res !== null && f === c.fim ? "border-color:var(--ok)" : ""}">-${f}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. A palavra da frente vem da tabela do artigo; o adjetivo e o substantivo, das tabelas do dicionário.`; };
    q("[data-v=prox]").addEventListener("click", prox); liga(el, "m", (m) => { modo = m; prox(); });
    SIM.deAdjQuiz._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; prox(); }, poe: (id, a, w, caso, num) => { it = { id, a, w, caso, num }; res = null; desenha(); }, responde, est: () => ({ ...it, fim: certa().fim, txt: certa().txt, tipo: certa().tipo, res, certos, feitos }) }; prox(); };

  /* nome: "Escreva o adjetivo com a terminação" · matéria: Alemão · tema: DG07 */
  SIM.deAdjEscreve = (el, F) => { let modo = "fraca", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MODOS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:240px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), certa = () => Z.adjSintagma(it.id, it.a, it.w, it.caso, it.num);
    const prox = () => { it = sorteia(r, modo); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = inp.value.trim().normalize("NFC") === certa().adj; feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const c = certa();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${pede(it, c)}<p style="text-align:center;margin:4px 0;color:var(--ink2)">Escreva só o adjetivo, inteiro, em minúsculas.</p>${res === null ? "" : fb(res, `<span lang="de">${esc(c.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">${explica(it, c)}</p>`}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Atenção aos adjetivos em que o radical muda nas formas declinadas (o dicionário é quem diz).`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deAdjEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; prox(); }, poe: (id, a, w, caso, num) => { it = { id, a, w, caso, num }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, adj: certa().adj, txt: certa().txt, res, certos, feitos }) }; prox(); };

  /* nome: "Nas frases da fonte: que declinação é esta?" · matéria: Alemão · tema: DG07 */
  SIM.deAdjFrase = (el, F) => { const FS = DE().ADJS.frases; let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n = k; while (FS.length > 1 && n === k) n = Math.floor(r() * FS.length); k = n; res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === FS[k].p[0].tipo) certos++; desenha(); };
    const desenha = () => { const f = FS[k], p = f.p[0];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.adjFraseHtml(f, 24)}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">No pedaço em cor, que declinação o adjetivo usa?</p>` : fb(res === p.tipo, "declinação " + p.tipo) + `<p style="text-align:center;margin:4px 0">${esc(Z.adjPorque(p))}.</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.ADJ_TIPOS.map(([v, nome]) => `<button class="bt" data-o="${v}" ${res !== null ? "disabled" : ""} style="${res !== null && v === p.tipo ? "border-color:var(--ok)" : ""}">${nome}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas dos verbetes do dicionário; em cada uma o gerador conferiu a palavra da frente, o adjetivo e o substantivo contra as três tabelas.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deAdjFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => FS.length, est: () => ({ f: FS[k].f, tipo: FS[k].p[0].tipo, t: FS[k].p[0].t, res, certos, feitos }) }; desenha(); };

  /* nome: "Comparativo e superlativo: a regra contra o dicionário" · matéria: Alemão · tema: DG07 */
  SIM.deAdjComp = (el, F) => { let modo = "cOk", r = rng(1), ini = 0; const N = 8, MS = [["cOk", "comparativo: a regra acerta"], ["cTrema", "com trema"], ["cOutro", "outro radical"], ["sEst", "superlativo em -esten"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}<button class="bt peq" data-v="prox">outros</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lista = () => { const l = Z.placarComp()[modo]; return l.length <= N ? l : Array.from({ length: N }, (x, i) => l[(ini + i) % l.length]); };
    const cor = (bom) => (bom ? "var(--ok)" : "var(--warn)");
    const desenha = () => { const p = Z.placarComp(), l = lista();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${l.length ? `<table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>adjetivo</th><th>a regra: -er</th><th>comparativo (dicionário)</th><th>a regra: am …sten</th><th>superlativo (dicionário)</th><th>sentido</th></tr></thead><tbody>${l.map((w) => { const x = Z.adj(w);
        return `<tr><td lang="de"><b>${esc(w)}</b></td><td lang="de" style="color:${cor(x.comp.includes(Z.compRegra(w)))}">${esc(Z.compRegra(w))}</td><td lang="de"><b>${esc(x.comp.join(" ou "))}</b></td><td lang="de" style="color:${cor(x.sup.includes(Z.supRegra(w)))}">${esc(Z.supRegra(w))}</td><td lang="de"><b>${esc(x.sup.join(" ou "))}</b></td><td>${esc(x.pt)}</td></tr>`; }).join("")}</tbody></table>` : `<p style="text-align:center;color:var(--ink2)">Nenhum adjetivo do banco cai aqui.</p>`}</div>`;
      q("[data-v=st]").innerHTML = `Regra da fonte: comparativo = radical + -er; superlativo = am + radical + -st + -en. Aplicada à forma do dicionário, nos ${p.n} adjetivos do banco: o comparativo sai certo em <b>${p.cOk.length}</b>; em ${p.cTrema.length} o dicionário dá a mesma forma com trema na vogal; em ${p.cOutro.length}, outro radical. O superlativo sai certo em <b>${p.sOk.length}</b>; em ${p.sEst.length} o dicionário dá -esten ou trema (ou os dois); em ${p.sOutro.length}, outra forma. "Com trema" e "-esten" são comparação de letras feita pelo site, não regra da fonte. Contado agora.`; };
    liga(el, "m", (k) => { modo = k; ini = 0; desenha(); }); q("[data-v=prox]").addEventListener("click", () => { const t = Z.placarComp()[modo].length; ini = t ? Math.floor(r() * t) : 0; desenha(); });
    SIM.deAdjComp._ult = { modo: (k) => { modo = k; ini = 0; desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ modo, lista: lista(), placar: Z.placarComp() }) }; desenha(); };
})();
