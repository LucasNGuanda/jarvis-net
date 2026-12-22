/* Ferramentas de estudo dentro de cada tema (α 8.5, ideias 13, 16, 17, 20 e 21 do autor).
   - Barra de leitura (13): faixa fina no alto da tela que enche conforme o tema é lido.
   - Favorito (20): estrela no cabeçalho do tema; salva em favoritos = { COD: data } no prefixo da matéria.
   - Notas (20): caixa de texto do próprio autor por tema; salva em nota:COD (texto puro, até 5000 letras), sem botão de salvar.
   - Marca-texto (21): com o modo ligado, o trecho selecionado dentro de um parágrafo vira <mark>; clicar numa marca a tira.
     Salva em grifo:COD = [{ s: id da seção, t: texto, i: ocorrência do texto na seção }]. Só vale para trecho dentro de um mesmo
     pedaço de texto, fora de fórmula e de figura (a tela diz isso). Tema que mudar de texto pode perder uma marca: ela é ignorada.
   - Modo foco (16): esconde o menu lateral e o topo e mostra um relógio de foco (25 ou 50 min). O tempo de foco entra no
     calendário da barra Bônus (jarvis:dias, campo f, em segundos). Esc ou o botão saem do modo foco.
   - Modo simulado (17): relógio de tempo, sem dicas, sem resolução e sem correção até "Terminar". A resposta escolhida fica
     guardada só na memória; no fim aparece o cartão no formato do autor (1C● 2AX 3D/ …), com início, fim e duração, a correção
     cruzada com a marca (erro com ● em vermelho, acerto com X ou / em amarelo) e a primeira tentativa entra no mapa de erros
     (só se ainda não havia uma, como no resto do site). As marcas ● X / são as do próprio exercício.
   Chaves de favorito, nota e marca-texto são de progresso: trocam com o perfil (assets/perfil.js). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const F = window.F || (window.F = {});
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doisD = (n) => String(n).padStart(2, "0");
  const hora = (d) => `${doisD(d.getHours())}:${doisD(d.getMinutes())}`;
  const dur = (ms) => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}h${doisD(m)}` : `${m}:${doisD(x)}`; };
  const MAX_NOTA = 5000;

  /* ---------- barra de leitura ---------- */
  function barraLeitura() {
    let b = $("#leitura-barra");
    if (!b) { b = document.createElement("div"); b.id = "leitura-barra"; b.setAttribute("aria-hidden", "true"); b.innerHTML = "<i></i>"; document.body.appendChild(b); }
    const i = b.firstChild, pinta = () => { const pag = $("#pagina"); if (!pag) return; const r = pag.getBoundingClientRect(), tot = Math.max(1, r.height - innerHeight); i.style.width = (100 * Math.min(1, Math.max(0, -r.top / tot))).toFixed(1) + "%"; };
    b.hidden = false; pinta();
    addEventListener("scroll", pinta, { passive: true }); addEventListener("resize", pinta);
    if (F.aoSair) F.aoSair(() => { removeEventListener("scroll", pinta); removeEventListener("resize", pinta); b.hidden = true; i.style.width = "0"; });
  }

  /* ---------- marca-texto ---------- */
  const proibido = (n) => { for (let e = n.parentElement; e; e = e.parentElement) { if (e.matches(".katex, svg, button, input, textarea, .lab, .ex-fb, .est-barra, .est-nota, script, style")) return true; if (e.classList.contains("secao")) return false; } return true; };
  const textos = (sec) => { const w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT), o = []; let t, pos = 0; while ((t = w.nextNode())) { if (proibido(t)) continue; o.push({ n: t, a: pos }); pos += t.nodeValue.length; } return { o, txt: o.map((x) => x.n.nodeValue).join("") }; };
  function embrulha(no, ini, fim) {
    const r = document.createRange(); r.setStart(no, ini); r.setEnd(no, fim);
    const m = document.createElement("mark"); m.className = "grifo"; r.surroundContents(m); return m;
  }
  function aplicaGrifo(g) {
    const sec = document.getElementById(g.s); if (!sec || !g.t) return false;
    const { o, txt } = textos(sec); let p = -1;
    for (let k = 0; k <= g.i; k++) { p = txt.indexOf(g.t, p + 1); if (p < 0) return false; }
    const x = o.find((y) => p >= y.a && p + g.t.length <= y.a + y.n.nodeValue.length); if (!x) return false;
    embrulha(x.n, p - x.a, p - x.a + g.t.length); return true;
  }

  /* ---------- relógio flutuante (foco e simulado dividem o mesmo lugar) ---------- */
  let relogio = null;
  function caixaRelogio() {
    if (relogio && document.body.contains(relogio)) return relogio;
    relogio = document.createElement("div"); relogio.className = "est-relogio"; relogio.setAttribute("role", "region"); relogio.setAttribute("aria-label", "Relógio de estudo"); relogio.hidden = true;
    document.body.appendChild(relogio); return relogio;
  }

  /* modo foco: estado vive na memória da página (sobrevive à troca de tema, não ao recarregar) */
  const foco = { on: false, fim: 0, resta: 25 * 60 * 1000, total: 25 * 60 * 1000, rodando: false, t: null, ult: 0 };
  let acumulado = 0; /* milissegundos de foco ainda não gravados: grava de segundo em segundo (gravar a cada 0,25 s arredondava tudo para zero) */
  const somaFoco = (ms, flush) => { if (ms > 0) acumulado += ms; const seg = flush ? Math.round(acumulado / 1000) : Math.floor(acumulado / 1000); if (seg <= 0) { if (flush) acumulado = 0; return; } acumulado = flush ? 0 : acumulado - seg * 1000; try { const k = "jarvis:dias", d = JSON.parse(localStorage.getItem(k) || "{}") || {}, h = J.hojeChave ? J.hojeChave() : new Date().toISOString().slice(0, 10), e = d[h] || {}; e.f = (e.f || 0) + seg; d[h] = e; localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} };
  function focoPinta() {
    const r = caixaRelogio(); if (!foco.on) { r.hidden = true; r.classList.remove("foco"); return; }
    r.hidden = false; r.classList.add("foco"); r.classList.remove("sim");
    const resta = foco.rodando ? Math.max(0, foco.fim - Date.now()) : foco.resta, acabou = resta === 0;
    r.innerHTML = `<div class="er-tit">Modo foco</div><div class="er-tempo${acabou ? " fim" : ""}">${acabou ? "Pausa!" : dur(resta)}</div>
      <div class="er-arco" style="--p:${(1 - resta / foco.total).toFixed(3)}"></div>
      <div class="er-bts"><button type="button" data-f="vai">${foco.rodando ? "Pausar" : acabou ? "De novo" : "Começar"}</button><button type="button" data-f="25" aria-pressed="${foco.total === 25 * 60000}">25 min</button><button type="button" data-f="50" aria-pressed="${foco.total === 50 * 60000}">50 min</button><button type="button" data-f="sai">Sair do foco</button></div>
      ${acabou ? `<p class="er-msg">${foco.total / 60000} min de foco. Levanta, bebe água e olha para longe.</p>` : ""}`;
    r.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => focoAcao(b.dataset.f)));
  }
  function focoTique() {
    if (!foco.rodando) return; const agora = Date.now(); somaFoco(Math.min(agora, foco.fim) - foco.ult); foco.ult = agora;
    if (agora >= foco.fim) { somaFoco(0, true); foco.rodando = false; foco.resta = 0; clearInterval(foco.t); focoPinta(); if (J.confete && !calmo()) { const r = relogio.getBoundingClientRect(); J.confete(r.left + r.width / 2, r.top); } return; }
    const el = relogio && relogio.querySelector(".er-tempo"), arco = relogio && relogio.querySelector(".er-arco"), resta = foco.fim - agora;
    if (el) el.textContent = dur(resta); if (arco) arco.style.setProperty("--p", (1 - resta / foco.total).toFixed(3));
  }
  function focoAcao(a) {
    if (a === "sai") { if (foco.rodando) focoTique(); somaFoco(0, true); foco.rodando = false; clearInterval(foco.t); foco.on = false; document.body.classList.remove("modo-foco"); focoPinta(); pintaBotoes(); return; }
    if (a === "25" || a === "50") { if (foco.rodando) focoTique(); somaFoco(0, true); foco.rodando = false; clearInterval(foco.t); foco.total = foco.resta = +a * 60000; focoPinta(); return; }
    if (a === "vai") {
      if (foco.rodando) { focoTique(); somaFoco(0, true); foco.resta = Math.max(0, foco.fim - Date.now()); foco.rodando = false; clearInterval(foco.t); }
      else { if (foco.resta === 0) foco.resta = foco.total; foco.fim = Date.now() + foco.resta; foco.ult = Date.now(); foco.rodando = true; clearInterval(foco.t); foco.t = setInterval(focoTique, 250); }
      focoPinta();
    }
  }
  J.foco = { estado: () => Object.assign({}, foco, { t: undefined }), acao: focoAcao, liga() { if (simu.on) return false; foco.on = true; document.body.classList.add("modo-foco"); focoPinta(); pintaBotoes(); return true; } };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && foco.on && !e.defaultPrevented) focoAcao("sai"); });

  /* ---------- modo simulado ---------- */
  const simu = { on: false, ini: 0, cod: null, resp: {}, t: null };
  const numEx = (ex) => { const t = (ex.querySelector(".ex-cab .num") || {}).textContent || ""; const m = t.match(/\.(\d+)\s*$/); return m ? +m[1] : null; };
  const autoEx = (ex) => !!(ex._d && (ex._d.certa || ex._d.num || ex._d.txt));
  function simPinta() {
    const r = caixaRelogio(); if (!simu.on) { r.hidden = true; r.classList.remove("sim"); return; }
    r.hidden = false; r.classList.add("sim"); r.classList.remove("foco");
    const n = Object.keys(simu.resp).length, tot = $$("#pagina .ex").filter(autoEx).length;
    r.innerHTML = `<div class="er-tit">Simulado · ${simu.cod}</div><div class="er-tempo">${dur(Date.now() - simu.ini)}</div>
      <div class="er-info">início ${hora(new Date(simu.ini))} · ${n} de ${tot} respondidas</div>
      <div class="er-bts"><button type="button" data-s="fim" class="pri">Terminar e corrigir</button><button type="button" data-s="cancela">Cancelar</button></div>`;
    r.querySelector("[data-s=fim]").addEventListener("click", simTermina);
    r.querySelector("[data-s=cancela]").addEventListener("click", () => simSai(true));
  }
  /* durante o simulado, nada corrige: as respostas são guardadas e a alternativa escolhida fica só destacada */
  function simIntercepta(ev) {
    if (!simu.on) return;
    const ex = ev.target.closest && ev.target.closest("#pagina .ex"); if (!ex) return;
    if (ev.target.closest(".rev-bt, .ex-par")) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
    const n = numEx(ex); if (n == null) return;
    const alt = ev.target.closest(".alt");
    if (alt) { ev.preventDefault(); ev.stopImmediatePropagation(); $$(".alt", ex).forEach((x) => x.classList.toggle("sim-escolha", x === alt)); simu.resp[n] = { tipo: "alt", v: alt.dataset.l }; simPinta(); return; }
    const bt = ev.target.closest(".ex-num button, .ex-txt button");
    if (bt) { ev.preventDefault(); ev.stopImmediatePropagation(); const inp = bt.parentElement.querySelector("input") || ex.querySelector(".ex-num input, .ex-txt input"); simGuardaCampo(ex, n, inp); }
  }
  function simGuardaCampo(ex, n, inp) {
    if (!inp || !inp.value.trim()) return;
    simu.resp[n] = { tipo: inp.closest(".ex-num") ? "num" : "txt", v: inp.value.trim() };
    const fb = ex.querySelector(".ex-fb"); if (fb) { fb.className = "ex-fb"; fb.textContent = "Resposta guardada para o fim do simulado."; }
    simPinta();
  }
  function simTecla(ev) {
    if (!simu.on || ev.key !== "Enter") return;
    const inp = ev.target.closest && ev.target.closest("#pagina .ex .ex-num input, #pagina .ex .ex-txt input"); if (!inp) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); const ex = inp.closest(".ex"), n = numEx(ex); if (n != null) simGuardaCampo(ex, n, inp);
  }
  document.addEventListener("click", simIntercepta, true);
  document.addEventListener("keydown", simTecla, true);
  function corrige(ex, r) {
    const d = ex._d; if (!d || !r) return null;
    if (r.tipo === "alt" && d.certa) return r.v === d.certa;
    if (r.tipo === "num" && d.num && F.lerNumero) { const v = F.lerNumero(r.v); if (isNaN(v)) return false; const tol = d.num.tol ?? 0.02, a = d.num.v; return a === 0 ? Math.abs(v) <= (d.num.abs ?? 1e-9) : Math.abs(v - a) <= tol * Math.abs(a); }
    if (r.tipo === "txt" && d.txt) { const nrm = d.txt.caixa ? (x) => String(x || "").normalize("NFC").trim().replace(/\s+/g, " ") : F.normTxt || ((x) => String(x).trim().toLowerCase()); return [].concat(d.txt.v).map(nrm).includes(nrm(r.v)); }
    return null;
  }
  J.simulado = { estado: () => ({ on: simu.on, cod: simu.cod, resp: Object.assign({}, simu.resp), ini: simu.ini }) };
  function simComeca(cod) {
    if (foco.on) focoAcao("sai");
    simu.on = true; simu.ini = Date.now(); simu.cod = cod; simu.resp = {};
    document.body.classList.add("modo-sim"); const old = $("#pagina .sim-cartao"); if (old) old.remove();
    clearInterval(simu.t); simu.t = setInterval(() => { const e = relogio && relogio.querySelector(".er-tempo"); if (e && simu.on) e.textContent = dur(Date.now() - simu.ini); }, 500);
    simPinta(); pintaBotoes();
    const ex = $("#pagina .ex"); if (ex) ex.scrollIntoView({ behavior: calmo() ? "auto" : "smooth", block: "start" });
  }
  function simSai(cancelou) {
    simu.on = false; clearInterval(simu.t); document.body.classList.remove("modo-sim");
    if (cancelou) $$("#pagina .sim-escolha").forEach((x) => x.classList.remove("sim-escolha"));
    simPinta(); pintaBotoes();
  }
  function simTermina() {
    const fim = Date.now(), ini = simu.ini, exs = $$("#pagina .ex").filter(autoEx), linhas = [];
    exs.forEach((ex) => {
      const n = numEx(ex), r = simu.resp[n], marca = F.store ? F.store.get(`marca:${simu.cod}-${n}`, "") : "", ok = corrige(ex, r);
      linhas.push({ n, r, marca, ok, certa: ex._d.certa || (ex._d.num ? String(ex._d.num.v).replace(".", ",") : [].concat((ex._d.txt || {}).v)[0]) });
      const treino = /sorteada/i.test((ex.querySelector(".ex-prim") || {}).textContent || "");
      if (r && ok !== null && !treino && F.store && !F.store.get(`resultado:${simu.cod}-${n}`, null)) F.store.set(`resultado:${simu.cod}-${n}`, { r: ok ? "certo" : "errado", dada: r.v, sim: 1 });
      if (r && r.tipo === "alt") $$(".alt", ex).forEach((b) => { b.classList.remove("sim-escolha", "certa", "errada"); if (b.dataset.l === r.v) b.classList.add(ok ? "certa" : "errada"); });
    });
    const cod = simu.cod; simSai(false);
    const cart = linhas.map((l) => `${l.n}${l.r ? (l.r.tipo === "alt" ? l.r.v : "=" + l.r.v) : "—"}${l.marca || ""}`).join(" ");
    const certos = linhas.filter((l) => l.ok).length, graves = linhas.filter((l) => l.ok === false && l.marca === "●").length, frageis = linhas.filter((l) => l.ok && (l.marca === "X" || l.marca === "/")).length;
    const caixa = document.createElement("section"); caixa.className = "sim-cartao"; caixa.setAttribute("aria-label", "Resultado do simulado");
    caixa.innerHTML = `<h2>Resultado do simulado · ${cod}</h2>
      <p class="sim-tempo">início ${hora(new Date(ini))} · fim ${hora(new Date(fim))} · ${dur(fim - ini)}</p>
      <p class="sim-nota"><b>${certos}</b> de ${linhas.length} certas${graves ? ` · <span class="g">${graves} ${graves === 1 ? "erro" : "erros"} com ●</span>` : ""}${frageis ? ` · <span class="f">${frageis} ${frageis === 1 ? "acerto" : "acertos"} com X ou /</span>` : ""}</p>
      <label class="sim-linha">Cartão (no seu formato)<input type="text" readonly></label>
      <table class="sim-tab"><thead><tr><th>questão</th><th>sua resposta</th><th>marca</th><th>certa</th><th></th></tr></thead><tbody></tbody></table>
      <p class="sim-obs">Erro com ● é o mais grave (conceito errado ou conta na pressa); acerto com X ou / é ponto frágil. Agora as dicas e as resoluções voltaram.</p>`;
    caixa.querySelector("input").value = cart;
    const tb = caixa.querySelector("tbody");
    linhas.forEach((l) => {
      const tr = document.createElement("tr"); tr.className = l.ok === false && l.marca === "●" ? "grave" : l.ok && (l.marca === "X" || l.marca === "/") ? "fragil" : l.ok ? "ok" : l.r ? "erro" : "branco";
      [l.n, l.r ? l.r.v : "em branco", l.marca || "—", l.certa == null ? "—" : l.certa, l.ok ? "certo" : l.r ? "errado" : "—"].forEach((v) => { const td = document.createElement("td"); td.textContent = String(v); tr.appendChild(td); });
      tb.appendChild(tr);
    });
    const ond = $("#pagina .fim") || $("#pagina"); ond.parentNode.insertBefore(caixa, ond);
    caixa.scrollIntoView({ behavior: calmo() ? "auto" : "smooth", block: "start" });
    if (J.confete && certos === linhas.length && linhas.length) { const r = caixa.getBoundingClientRect(); J.confete(innerWidth / 2, Math.max(60, r.top + 30)); }
  }

  /* ---------- barra de ferramentas do tema ---------- */
  let botoes = null;
  function pintaBotoes() {
    if (!botoes || !document.body.contains(botoes)) return;
    const b = (k) => botoes.querySelector(`[data-e=${k}]`);
    if (b("foco")) b("foco").setAttribute("aria-pressed", String(foco.on));
    if (b("sim")) { b("sim").setAttribute("aria-pressed", String(simu.on)); b("sim").lastChild.textContent = simu.on ? " Simulado em andamento" : " Modo simulado"; }
  }
  const IC = {
    fav: `<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>`,
    nota: `<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h6"/>`,
    grifo: `<path d="M14.5 4.5l5 5-8.5 8.5H6v-5z"/><path d="M4 20.5h16" opacity=".6"/>`,
    foco: `<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>`,
    sim: `<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>`,
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

  J.estudo = (el, info) => {
    if (!el || !info || !F.store) return;
    const cab = el.querySelector(".cab-tema"); if (!cab) return;
    const cod = info.cod, kNota = "nota:" + cod, kGrifo = "grifo:" + cod;
    if (simu.on && simu.cod !== cod) simSai(true); /* trocou de tema no meio do simulado: ele é cancelado */
    barraLeitura();
    botoes = document.createElement("div"); botoes.className = "est-barra"; botoes.setAttribute("role", "toolbar"); botoes.setAttribute("aria-label", "Ferramentas de estudo");
    const temAuto = $$(".ex", el).some(autoEx);
    botoes.innerHTML = `<button type="button" data-e="fav">${ic("fav")}<span></span></button><button type="button" data-e="nota" aria-expanded="false">${ic("nota")}<span>Notas</span></button><button type="button" data-e="grifo" aria-pressed="false">${ic("grifo")}<span>Marca-texto</span></button><button type="button" data-e="foco" aria-pressed="false">${ic("foco")}<span>Modo foco</span></button>${temAuto ? `<button type="button" data-e="sim" aria-pressed="false">${ic("sim")}<span> Modo simulado</span></button>` : ""}<span class="est-aviso" aria-live="polite"></span>`;
    const indice = cab.querySelector(".indice"); cab.insertBefore(botoes, indice);
    const aviso = (t) => { const a = botoes.querySelector(".est-aviso"); a.textContent = t; clearTimeout(aviso.t); aviso.t = setTimeout(() => { a.textContent = ""; }, 3500); };

    /* favorito */
    const bFav = botoes.querySelector("[data-e=fav]");
    const pintaFav = () => { const f = F.store.get("favoritos", {}) || {}, on = !!f[cod]; bFav.setAttribute("aria-pressed", String(on)); bFav.querySelector("span").textContent = on ? "Favorito" : "Favoritar"; bFav.classList.toggle("on", on); };
    bFav.addEventListener("click", () => { let f = F.store.get("favoritos", {}); if (!f || typeof f !== "object" || Array.isArray(f)) f = {}; if (f[cod]) delete f[cod]; else f[cod] = Date.now(); F.store.set("favoritos", f); pintaFav(); if (f[cod]) { bFav.classList.remove("pulo"); void bFav.offsetWidth; bFav.classList.add("pulo"); } });
    pintaFav();

    /* notas */
    const bNota = botoes.querySelector("[data-e=nota]"), caixaN = document.createElement("div");
    caixaN.className = "est-nota"; caixaN.hidden = true;
    caixaN.innerHTML = `<label>Minhas notas deste tema<textarea maxlength="${MAX_NOTA}" rows="5" spellcheck="true"></textarea></label><div class="est-nota-rod"><span class="est-salvo" aria-live="polite"></span><span class="est-conta"></span></div>`;
    cab.insertBefore(caixaN, indice);
    const ta = caixaN.querySelector("textarea"), salvo = caixaN.querySelector(".est-salvo"), conta = caixaN.querySelector(".est-conta");
    const nota0 = F.store.get(kNota, ""); ta.value = typeof nota0 === "string" ? nota0.slice(0, MAX_NOTA) : "";
    const pintaNota = () => { conta.textContent = `${ta.value.length} / ${MAX_NOTA}`; bNota.classList.toggle("tem", !!ta.value.trim()); };
    let pend = null;
    ta.addEventListener("input", () => { pintaNota(); salvo.textContent = "salvando…"; clearTimeout(pend); pend = setTimeout(() => { const v = ta.value.slice(0, MAX_NOTA); if (v.trim()) F.store.set(kNota, v); else { try { localStorage.removeItem(F.pfx() + kNota); } catch (e) {} } salvo.textContent = "salvo"; }, 400); });
    bNota.addEventListener("click", () => { caixaN.hidden = !caixaN.hidden; bNota.setAttribute("aria-expanded", String(!caixaN.hidden)); if (!caixaN.hidden) ta.focus(); });
    pintaNota(); if (ta.value.trim()) { caixaN.hidden = false; bNota.setAttribute("aria-expanded", "true"); }

    /* marca-texto */
    const bGr = botoes.querySelector("[data-e=grifo]");
    const lerG = () => { const g = F.store.get(kGrifo, []); return Array.isArray(g) ? g.filter((x) => x && typeof x.s === "string" && typeof x.t === "string" && Number.isInteger(x.i)) : []; };
    lerG().forEach(aplicaGrifo);
    let modoG = false;
    bGr.addEventListener("click", () => { modoG = !modoG; bGr.setAttribute("aria-pressed", String(modoG)); el.classList.toggle("grifando", modoG); aviso(modoG ? "Selecione um trecho do texto para marcar. Clique numa marca para tirar." : ""); });
    el.addEventListener("mouseup", () => {
      if (!modoG) return; const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return;
      const r = s.getRangeAt(0), no = r.startContainer;
      if (no !== r.endContainer || no.nodeType !== 3 || proibido(no)) { aviso("Só dá para marcar dentro de um mesmo trecho de texto, fora de fórmula e de figura."); return; }
      const sec = no.parentElement.closest(".secao"); if (!sec || !sec.id) return;
      const t = no.nodeValue.slice(r.startOffset, r.endOffset); if (!t.trim() || t.length > 600) return;
      const { o, txt } = textos(sec), x = o.find((y) => y.n === no); if (!x) return;
      const pos = x.a + r.startOffset; let i = 0, p = -1; while ((p = txt.indexOf(t, p + 1)) >= 0 && p < pos) i++;
      const g = lerG(); g.push({ s: sec.id, t, i }); F.store.set(kGrifo, g.slice(-200));
      embrulha(no, r.startOffset, r.endOffset); s.removeAllRanges();
    });
    el.addEventListener("click", (ev) => {
      const m = ev.target.closest && ev.target.closest("mark.grifo"); if (!m || !modoG) return;
      const sec = m.closest(".secao"); if (!sec) return;
      /* acha qual marca salva é esta: mesmo texto, mesma seção, mesma ocorrência */
      const t = m.textContent, antes = document.createRange(); antes.setStart(sec, 0); antes.setEndBefore(m);
      const { txt } = textos(sec); const fr = antes.cloneContents(); fr.querySelectorAll(".katex, svg, button, input, textarea, .lab, .ex-fb, .est-barra, .est-nota, script, style").forEach((x) => x.remove());
      const pos = fr.textContent.length; let i = 0, p = -1; while ((p = txt.indexOf(t, p + 1)) >= 0 && p < pos) i++;
      const g = lerG(), k = g.findIndex((x) => x.s === sec.id && x.t === t && x.i === i);
      if (k >= 0) g.splice(k, 1); F.store.set(kGrifo, g);
      m.replaceWith(document.createTextNode(t)); sec.normalize();
    });

    /* foco e simulado */
    botoes.querySelector("[data-e=foco]").addEventListener("click", () => { if (foco.on) focoAcao("sai"); else if (!J.foco.liga()) aviso("Termine o simulado antes de ligar o modo foco."); });
    const bSim = botoes.querySelector("[data-e=sim]");
    if (bSim) bSim.addEventListener("click", () => { if (simu.on) simTermina(); else simComeca(cod); });
    pintaBotoes(); if (foco.on) focoPinta(); if (simu.on) simPinta();
  };
  J.grifosAplica = aplicaGrifo;
})();
