/* Tela inicial do projeto (rota #/home): título, ilustração girando, um botão por matéria (lidos de assets/materias.js)
   e o campo de pergunta (β 4.2: busca do Jarvis, sem IA, em assets/jarvis-busca.js; sem o código fica "em breve"). Não mexe em nada do site de física: o botão Física só leva para #/inicio. */
(function () {
  "use strict";
  const J = (window.JARVIS = {});
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const ICONE = {
    atomo: `<svg class="ic-atomo" viewBox="0 0 32 32" fill="none" stroke-width="1.6" aria-hidden="true"><g class="ic-orb"><g><ellipse cx="16" cy="16" rx="13" ry="5" style="stroke:var(--mC)"/><circle class="ic-el" cx="29" cy="16" r="1.4" style="fill:var(--mC)"/></g><g transform="rotate(60 16 16)"><ellipse cx="16" cy="16" rx="13" ry="5" style="stroke:var(--mA)"/><circle class="ic-el" cx="3" cy="16" r="1.4" style="fill:var(--mA)"/></g><g transform="rotate(120 16 16)"><ellipse cx="16" cy="16" rx="13" ry="5" style="stroke:var(--mU)"/><circle class="ic-el" cx="29" cy="16" r="1.4" style="fill:var(--mU)"/></g></g><circle class="ic-nuc" cx="16" cy="16" r="2.4" fill="currentColor"/></svg>`,
    frasco: `<svg class="ic-frasco" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><g class="ic-vidro"><path d="M12 4h8M13.5 4v8L6 25.5A2 2 0 0 0 7.8 28.5h16.4a2 2 0 0 0 1.8-3L18.5 12V4"/><path class="ic-liq" d="M9.5 20h13" style="stroke:var(--mN)"/><circle class="ic-bol b1" cx="14" cy="23.5" r="1.3" style="fill:var(--mN);stroke:none"/><circle class="ic-bol b2" cx="18.5" cy="24.5" r="1" style="fill:var(--mN);stroke:none"/><circle class="ic-bol b3" cx="16.2" cy="25.6" r=".8" style="fill:var(--mN);stroke:none"/></g></svg>`,
    integral: `<svg class="ic-integral" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path class="ic-int" pathLength="1" d="M19.5 4.5c-2 0-2.6 1.8-2.9 4L14.4 23.5c-.3 2.2-.9 4-2.9 4" style="stroke:var(--mK2)" stroke-width="2.2" stroke-linecap="round"/><g class="ic-x"><path d="M21 13l6 6M27 13l-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></g></svg>`,
    /* β 4.2: portão de Brandemburgo com a quadriga (de frente) e ॐ dentro do lótus aberto; traço luminoso como o átomo */
    portao: `<svg viewBox="0 0 32 32" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" style="filter:drop-shadow(0 0 1.4px var(--mDE))"><path d="M3.5 28.5h25M5 14h22M5.5 12h21l-1.2-2.3H6.7z" style="stroke:var(--mDE)" stroke-width="1.3"/><path d="M7 14v14.5M10.5 14v14.5M14 14v14.5M18 14v14.5M21.5 14v14.5M25 14v14.5" style="stroke:currentColor" stroke-width="1.25"/><path d="M11.2 9.7V7.4M13.2 9.7V7.4M18.8 9.7V7.4M20.8 9.7V7.4" style="stroke:var(--mDE)" stroke-width="1.3"/><circle cx="11.2" cy="6.6" r=".85" style="fill:var(--mDE)"/><circle cx="13.2" cy="6.6" r=".85" style="fill:var(--mDE)"/><circle cx="18.8" cy="6.6" r=".85" style="fill:var(--mDE)"/><circle cx="20.8" cy="6.6" r=".85" style="fill:var(--mDE)"/><path d="M14.6 9.7L16 6.2l1.4 3.5M16 6.2V2.4M14.6 3.4h2.8" style="stroke:var(--mDE)" stroke-width="1.1"/><circle cx="16" cy="1.9" r=".75" style="stroke:var(--mDE)" stroke-width=".9"/></svg>`,
    om: `<svg viewBox="0 0 32 32" fill="none" stroke-linejoin="round" aria-hidden="true" style="filter:drop-shadow(0 0 1.4px var(--mSA))"><g style="stroke:var(--mSA);fill:color-mix(in srgb,var(--mSA) 10%,transparent)" stroke-width="1.15"><path d="M16 29.5C5.5 29 1.6 23.5 1.2 16.8C7 18 12.8 22 16 29.5Z"/><path d="M16 29.5C26.5 29 30.4 23.5 30.8 16.8C25 18 19.2 22 16 29.5Z"/><path d="M16 29.5C7.4 26.6 4.6 18.6 6.2 9.6C11.4 12.8 15.2 19.6 16 29.5Z"/><path d="M16 29.5C24.6 26.6 27.4 18.6 25.8 9.6C20.6 12.8 16.8 19.6 16 29.5Z"/><path d="M16 29.5C10.2 23.6 10.2 11.4 16 3.6C21.8 11.4 21.8 23.6 16 29.5Z"/></g><text x="16" y="23.2" text-anchor="middle" style="font:700 13px 'Noto Sans Devanagari','Nirmala UI','Mangal',sans-serif;fill:currentColor;stroke:var(--card);stroke-width:2.2px;paint-order:stroke">ॐ</text></svg>`,
    livro: `<svg class="ic-livro" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="lv-fechado"><path d="M9 5.5h14.5a1 1 0 0 1 1 1v19a1 1 0 0 1-1 1H9a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2z"/><path d="M10.5 5.5v21"/><path d="M14 11h7M14 14.5h5"/></g><g class="lv-aberto"><path d="M16 9.5c-2.6-1.9-5.9-2.6-10-2.5v16.5c4.1-.1 7.4.6 10 2.5 2.6-1.9 5.9-2.6 10-2.5V7c-4.1-.1-7.4.6-10 2.5z"/><path d="M16 9.5V26"/><path d="M9.5 12.2c1.4.1 2.6.4 3.6.9M9.5 16.2c1.4.1 2.6.4 3.6.9M22.5 12.2c-1.4.1-2.6.4-3.6.9M22.5 16.2c-1.4.1-2.6.4-3.6.9"/><path class="lv-folha" d="M16 9.5c2.6-1.9 5.9-2.6 10-2.5v16.5c-4.1-.1-7.4.6-10 2.5z" style="fill:var(--card)"/></g></svg>`,
    torii: `<svg viewBox="0 0 32 32" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" style="filter:drop-shadow(0 0 1.4px var(--mJA))"><path d="M3 8.5C9 10.4 23 10.4 29 8.5M5.5 13.5h21M9.5 10v18.5M22.5 10v18.5M16 10v3.5" style="stroke:var(--mJA)" stroke-width="1.7"/></svg>`,
    cirilico: `<svg viewBox="0 0 32 32" aria-hidden="true"><text x="16" y="23" text-anchor="middle" style="font:700 19px var(--f-text);fill:currentColor">Я</text><path d="M6 27h20" style="stroke:var(--mR)" stroke-width="2" stroke-linecap="round"/></svg>`,
  };
  /* figura central (β 3.9): o desenho escolhido no painel da engrenagem, com cor e velocidade. Cadastro em assets/figuras.js.
     Guardada em jarvis:figura = { id, hue (null = acompanha a cor do tema), vel (0 = parado … 2) }; entra no exportar/importar. */
  const CHAVE_FIG = "jarvis:figura";
  const lerFig = () => { try { const o = JSON.parse(localStorage.getItem(CHAVE_FIG)); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  J.figuraCfg = () => { const o = window.ACESSO && !window.ACESSO.engrenagem("figura") ? {} : lerFig(), F = window.FIGURAS; /* sem acesso: a figura padrão */
    let id = F ? F.porId(o.id).id : "planeta"; if (window.ACESSO && !window.ACESSO.figura(id)) id = "planeta"; /* β 4.3: o buraco negro é só do ADM (salvo antes por um ADM que voltou a visitante → planeta) */
    return { id, hue: typeof o.hue === "number" ? o.hue : null, vel: typeof o.vel === "number" ? Math.max(0, Math.min(2, o.vel)) : 1 }; };
  const tons = (h) => [`hsl(${h - 12}, 85%, 66%)`, `hsl(${h}, 80%, 60%)`, `hsl(${h + 14}, 88%, 56%)`]; /* os mesmos três tons do título */
  J.corFigura = (el, hue) => { if (hue === null) ["--fg1", "--fg2", "--fg3", "--fg-hue"].forEach((v) => el.style.removeProperty(v)); else { tons(hue).forEach((c, k) => el.style.setProperty(`--fg${k + 1}`, c)); el.style.setProperty("--fg-hue", hue); } }; /* --fg-hue: o buraco negro (cores fixas) gira o matiz */
  let est = null, velAtual = 1;
  const reduz = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  function laco(agora) {
    const e = est; if (!e || !e.sv.isConnected) { est = null; return; }
    const dt = e.ult == null ? 0 : Math.min(0.1, (agora - e.ult) / 1000); e.ult = agora; e.t += dt * velAtual; e.fig.quadro(e.sv, e.t);
    if (velAtual > 0 && !reduz()) requestAnimationFrame(laco); else e.rodando = false; /* parado: desenha uma vez e desliga o laço */
  }
  const liga = () => { if (est && !est.rodando) { est.rodando = true; est.ult = null; requestAnimationFrame(laco); } };
  J.desenhaFigura = (ilu) => {
    if (!ilu || !window.FIGURAS) return;
    const cfg = J.figuraCfg(), fig = window.FIGURAS.porId(cfg.id);
    ilu.innerHTML = fig.svg("c"); J.corFigura(ilu, cfg.hue); velAtual = cfg.vel;
    est = { sv: ilu.querySelector("svg"), fig, t: est && est.fig === fig ? est.t : 2, ult: null, rodando: false };
    fig.quadro(est.sv, est.t); liga();
  };
  /* muda a escolha (só o que vier em parcial) e aplica na hora */
  J.figura = (parcial) => {
    const atual = J.figuraCfg(), novo = Object.assign({}, atual, parcial);
    try { localStorage.setItem(CHAVE_FIG, JSON.stringify(novo)); } catch (e) {}
    const ilu = document.querySelector(".jv-ilu"); if (!ilu) return novo;
    if (novo.id !== atual.id) J.desenhaFigura(ilu);
    if (novo.hue !== atual.hue) J.corFigura(ilu, novo.hue);
    if (novo.vel !== atual.vel) { velAtual = novo.vel; if (est) est.fig.quadro(est.sv, est.t); liga(); }
    return novo;
  };

  /* cor do Jarvis: o título e o planeta mudam juntos. Guardada em jarvis:cor (docs/MODELO_DE_DADOS.md, seção 5). */
  const CHAVE_COR = "jarvis:cor", MATIZ_MAX = 285; /* 0 = vermelho … 285 = lilás */
  /* β 4.3: além do número (matiz), jarvis:cor pode valer "dourado" (efeito exclusivo do ADM; para os outros vale a cor original) */
  /* β 4.5: e "esmeralda" (exclusiva do beta tester; o ADM também tem) */
  const lerCor = () => { try { const v = JSON.parse(localStorage.getItem(CHAVE_COR)), A = window.ACESSO; return typeof v === "number" ? v : v === "dourado" && A && A.tituloDourado() ? "dourado" : v === "esmeralda" && A && A.tituloEsmeralda() ? "esmeralda" : null; } catch (e) { return null; } };
  const gravarCor = (h) => { try { if (h === null) localStorage.removeItem(CHAVE_COR); else localStorage.setItem(CHAVE_COR, JSON.stringify(h)); } catch (e) {} };
  function aplicaCor(raiz, h) {
    raiz.classList.toggle("dourado", h === "dourado"); raiz.classList.toggle("esmeralda", h === "esmeralda"); raiz.style.removeProperty("--fg-hue");
    if (window.BURACO && BURACO.troca) BURACO.troca(h === "dourado"); /* β 4.6: o buraco negro realista é só do título dourado; fora dele, volta o de arame (com animação) */
    if (h === "dourado") { ["--jv1", "--jv2", "--jv3"].forEach((v) => raiz.style.removeProperty(v)); raiz.classList.remove("cor-propria"); J.ouroTitulo(raiz, "dourado"); return; }
    if (h === "esmeralda") { /* título E figura central: as variáveis do título são as que a figura segue ("acompanhar a cor do tema") */
      raiz.style.setProperty("--jv1", "#7dffb2"); raiz.style.setProperty("--jv2", "#2ee59d"); raiz.style.setProperty("--jv3", "#14c8a8"); raiz.style.setProperty("--fg-hue", "150"); raiz.classList.add("cor-propria"); J.ouroTitulo(raiz, "esmeralda"); return; }
    if (h === null) { ["--jv1", "--jv2", "--jv3"].forEach((v) => raiz.style.removeProperty(v)); raiz.classList.remove("cor-propria"); return; }
    /* degradê com três tons vizinhos da cor escolhida */
    raiz.style.setProperty("--jv1", `hsl(${h - 12}, 85%, 66%)`);
    raiz.style.setProperty("--jv2", `hsl(${h}, 80%, 60%)`);
    raiz.style.setProperty("--jv3", `hsl(${h + 14}, 88%, 56%)`);
    raiz.classList.add("cor-propria");
  }
  J._aplicaCor = aplicaCor;
  /* β 4.3 · título dourado (só ADM): o degradê anda pelas letras (CSS) e, de dentro de "Jarvis", sobem símbolos pequenininhos.
     Leve: no máximo 7 de cada vez, um a cada ~0,45 s, cada um some sozinho; para quando sai da tela inicial ou da opção. */
  const ESM_SIMB = ["0", "1", "2", "3", "5", "7", "8", "9", "α", "β", "γ", "δ", "θ", "λ", "μ", "π", "σ", "φ", "ψ", "ω", "Σ", "Δ", "Ω", "∫", "∂", "∇", "∞", "√", "≈", "∑"];
  const OURO_SIMB = ["∫", "∮", "∑", "∂", "∇", "E=mc²", "F=ma", "pV=nRT", "ħω", "λ=h/p", "H₂O", "CO₂", "NaCl", "CH₄", "Я", "Ж", "Ф", "Щ", "ॐ", "क", "स", "ज्ञ", "α", "β", "λ", "Ω", "π", "φ", "Δ"];
  J.ouroTitulo = (raiz, modo = "dourado") => {
    raiz._ouroModo = modo; if (raiz._ouro) return; const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduz) return;
    const tit = raiz.querySelector(".jv-titulo"), h1 = tit && tit.querySelector("h1"); if (!h1) return;
    raiz._ouro = setInterval(() => {
      if (!document.body.contains(raiz) || !raiz.classList.contains(raiz._ouroModo)) { clearInterval(raiz._ouro); raiz._ouro = null; return; }
      if (document.hidden || tit.querySelectorAll(".jv-ouro-p").length >= 7) return;
      const txt = h1.querySelector(".jv-letras") || [...h1.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (!txt) return; /* α 8.5: as letras podem estar em .jv-letras */
      const rg = document.createRange(); rg.selectNodeContents(txt); const r = rg.getBoundingClientRect(), b = tit.getBoundingClientRect();
      const L = raiz._ouroModo === "esmeralda" ? ESM_SIMB : OURO_SIMB, s = document.createElement("span"); s.className = "jv-ouro-p" + (raiz._ouroModo === "esmeralda" ? " esm" : ""); s.setAttribute("aria-hidden", "true"); s.textContent = L[Math.floor(Math.random() * L.length)];
      s.style.left = (r.left - b.left + r.width * (0.06 + 0.88 * Math.random())).toFixed(1) + "px"; s.style.top = (r.top - b.top + r.height * (0.35 + 0.4 * Math.random())).toFixed(1) + "px";
      s.style.setProperty("--dx", ((Math.random() - 0.5) * 16).toFixed(1) + "px"); s.style.fontSize = (9 + Math.random() * 3).toFixed(1) + "px";
      s.addEventListener("animationend", () => s.remove()); tit.appendChild(s);
    }, 450);
  };
  function seletorCor(raiz) {
    const t = raiz.querySelector(".jv-titulo"), inp = raiz.querySelector(".jv-cor input"), bt = raiz.querySelector(".jv-cor button:not(.jv-ouro-bt)");
    const A = window.ACESSO, livre = !A || A.engrenagem("corTitulo"); /* acesso (β 4.1): sem ele, a cor original e sem seletor */
    const exclusivas = A ? [["dourado", "dourado ✦", "Título dourado (só do ADM)", A.tituloDourado()], ["esmeralda", "esmeralda ✦", "Jarvis esmeralda (do beta tester)", A.tituloEsmeralda()]].filter((x) => x[3]) : [];
    if (!livre && !exclusivas.length) { const c = raiz.querySelector(".jv-cor"); if (c) c.remove(); aplicaCor(raiz, null); return; }
    if (!livre) { const l = raiz.querySelector(".jv-cor label"); if (l) l.remove(); } /* β 4.5: o tester não tem o arco-íris (é do código de configurações), só a cor exclusiva dele */
    const h0 = lerCor(); if (typeof h0 === "number" && livre) inp.value = h0;
    let depois = bt; exclusivas.forEach(([id, txt, tit]) => { const ob = document.createElement("button"); ob.type = "button"; ob.className = "jv-ouro-bt jv-excl-" + id; ob.dataset.cor = id; ob.textContent = txt; ob.title = tit; depois.after(ob); depois = ob; ob.addEventListener("click", () => { aplicaCor(raiz, id); gravarCor(id); }); });
    aplicaCor(raiz, typeof h0 === "number" && !livre ? null : h0);
    if (inp && livre) inp.addEventListener("input", () => { const h = +inp.value; aplicaCor(raiz, h); gravarCor(h); });
    bt.addEventListener("click", () => { aplicaCor(raiz, null); gravarCor(null); if (inp) inp.value = 50; });
    /* no celular não há "passar o mouse": tocar no título abre e fecha o seletor */
    t.querySelector("h1").addEventListener("click", () => t.classList.toggle("aberto"));
  }
  /* tocar fora do título fecha o seletor (um ouvinte só, para a página toda) */
  document.addEventListener("click", (ev) => { const t = document.querySelector(".jv-titulo.aberto"); if (t && !t.contains(ev.target)) t.classList.remove("aberto"); });
  const AC = () => window.ACESSO;
  const pode = (f, x) => !AC() || AC()[f](x); /* sem o motor de acesso carregado, tudo aberto (como antes da β 4.1) */
  /* línguas (α 8.0): um cartão só, "Línguas", com um livrinho; passar o mouse, focar ou clicar abre o menu lateral com os idiomas
     (matérias com idioma: true). α 8.3 (pedido do autor): o menu mostra SÓ os idiomas que a pessoa pode abrir, com ou sem o seletor.
     Sem nenhum, o cartão fica trancado como os outros. Os cartões mostram só o desenho e o nome (o texto de baixo saiu na α 8.3). A chave antiga jarvis:lingua não é mais usada (nem apagada). */
  const IDIOMAS = () => (window.MATERIAS || []).filter((m) => m.idioma);
  function cartaoLinguas() {
    const L = window.LINGUAS || { nome: "Línguas", icone: "livro", cor: "--acc" }, itens = IDIOMAS().filter((m) => pode("materia", m.id));
    const miolo = `<span class="jv-ic" style="color:var(${esc(L.cor)})">${ICONE[L.icone] || ""}</span><span class="jv-nome">${esc(L.nome)}</span>`;
    if (!itens.length) return `<a class="jv-mat sem-acesso" href="#/codigos" style="--cor:var(${esc(L.cor)})" data-materia="linguas">${miolo}<span class="jv-tranca">${AC().CADEADO}</span></a>`;
    return `<div class="jv-mat-idioma"><button type="button" class="jv-mat jv-ling-bt" style="--cor:var(${esc(L.cor)})" data-materia="linguas" aria-haspopup="true" aria-expanded="false" aria-controls="jv-ling-menu">${miolo}</button>
      <div class="jv-ling-menu" id="jv-ling-menu" role="group" aria-label="Escolha um idioma">${itens.map((m) => `<a class="jv-ling-item" href="${esc(m.rota)}" data-lingua="${esc(m.id)}" style="--cor:var(${esc(m.cor)})" title="${esc(m.nome)}"><span class="jv-ling-letra">${esc(m.letra || m.nome[0])}</span><span class="jv-ling-nome">${esc(m.nome)}</span></a>`).join("")}</div></div>`;
  }
  function cartao(m) {
    const livre = pode("materia", m.id);
    const conteudo = `<span class="jv-ic" style="color:var(${esc(m.cor)})">${ICONE[m.icone] || ""}</span><span class="jv-nome">${esc(m.nome)}</span>${m.pronta ? "" : `<span class="jv-breve">em breve</span>`}${livre ? "" : `<span class="jv-tranca">${AC().CADEADO}</span>`}`;
    return m.pronta
      ? `<a class="jv-mat${livre ? "" : " sem-acesso"}" href="${esc(m.rota)}" style="--cor:var(${esc(m.cor)})" data-materia="${esc(m.id)}">${conteudo}</a>`
      : `<div class="jv-mat desativada" aria-disabled="true" title="${esc(m.nome)}: em breve" style="--cor:var(${esc(m.cor)})" data-materia="${esc(m.id)}">${conteudo}</div>`;
  }
  J.home = (el) => {
    const jarvisLivre = !!(AC() && AC().jarvis() && J.busca); /* β 4.2: busca do Jarvis só com o código (ou ADM) */
    const P = window.PROJETO || { nome: "Jarvis" }, mats = (window.MATERIAS || []).filter((m) => !m.idioma && !m.oculta), suf = AC() ? AC().sufixo() : "";
    el.innerHTML = `<div class="jv">
      <header class="jv-cab"><div class="jv-titulo" tabindex="-1"><h1 title="Passe o mouse para mudar a cor">${esc(P.nome)}${window.VERSAO ? `<span class="jv-ver">${esc(window.VERSAO)}<span class="jv-suf${suf === ".ADM" ? " adm" : suf === ".tester" ? " tester" : ""}">${esc(suf)}</span></span>` : ""}</h1>
        <div class="jv-cor" role="group" aria-label="Cor do ${esc(P.nome)}"><label>cor<input type="range" min="0" max="${MATIZ_MAX}" step="1" value="50" aria-label="Cor, do vermelho ao lilás"></label><button type="button">voltar à cor original</button></div></div></header>
      <nav class="jv-materias" aria-label="Matérias">${mats.map(cartao).join("")}${IDIOMAS().length ? cartaoLinguas() : ""}</nav>
      <div class="jv-ilu"></div>
      <div class="jv-linha">${AC() ? `<a class="jv-cadeado" href="#/codigos" aria-label="Códigos de acesso" title="Códigos de acesso">${AC().CADEADO}</a>` : ""}${J.botaoAdesivos ? J.botaoAdesivos() : ""}${jarvisLivre ? `<form class="jv-pergunta jv-busca-ativa" role="search" aria-label="Buscar no ${esc(P.nome)}">
        <span class="jv-simb">${J.simboloJarvis ? J.simboloJarvis() : ""}</span><input type="text" placeholder="Perguntar algo ao ${esc(P.nome)}…" aria-label="Buscar no ${esc(P.nome)}" autocomplete="off" spellcheck="false"><kbd class="jv-atalho" title="atalho em qualquer página">Ctrl K</kbd>
        <button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button>
      </form>` : `<form class="jv-pergunta" onsubmit="return false" aria-label="Perguntar ao ${esc(P.nome)} (em breve)">
        <input type="text" disabled placeholder="Perguntar algo ao ${esc(P.nome)}…" aria-label="Pergunta (em breve)">
        <button type="submit" disabled aria-label="Enviar (em breve)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button>
        <span class="jv-breve">em breve</span>
      </form>`}</div>
      <p class="jv-cred"><a href="#/creditos">Créditos e licenças</a></p>
    </div>`;
    seletorCor(el.querySelector(".jv"));
    J.desenhaFigura(el.querySelector(".jv-ilu"));
    if (J.adesivos) J.adesivos(el); /* adesivos (β 3.6): camada atrás da interface + painel da engrenagem */
    /* acesso (β 4.1): matérias e engrenagem trancadas mostram o aviso e o duplo clique leva aos códigos */
    if (AC()) { el.querySelectorAll(".jv-mat.sem-acesso").forEach(AC().trancar); if (!pode("engrenagem", "painel")) AC().trancar(el.querySelector(".jv-engrenagem")); }
    { const cx = el.querySelector(".jv-mat-idioma"), bt = cx && cx.querySelector(".jv-ling-bt"); /* menu das línguas: o mouse e o foco abrem pelo CSS; o clique prende aberto */
      if (bt) { const poe = (v) => { cx.classList.toggle("aberto", v); bt.setAttribute("aria-expanded", String(v)); };
        bt.addEventListener("click", () => poe(!cx.classList.contains("aberto")));
        const fora = (e) => { if (!document.body.contains(cx)) { document.removeEventListener("click", fora); document.removeEventListener("keydown", tecla); return; } if (!cx.contains(e.target)) poe(false); };
        const tecla = (e) => { if (e.key === "Escape" && document.body.contains(cx)) { poe(false); if (cx.contains(document.activeElement)) document.activeElement.blur(); } };
        cx.addEventListener("mouseleave", () => { if (!cx.classList.contains("aberto") && cx.contains(document.activeElement)) document.activeElement.blur(); }); /* sem isso, o foco de um clique segura o menu aberto */
        document.addEventListener("click", fora); document.addEventListener("keydown", tecla); } }
    if (jarvisLivre) J.busca.monta(el.querySelector(".jv-pergunta"), "home");
    if (J.perfilBotao) J.perfilBotao(el.querySelector(".jv")); if (J.ultimate) J.ultimate.botao(el); /* modo Ultimate: botão ao lado do perfil, só do ADM */ { const pf = J.perfil && J.perfil.atual ? J.perfil.atual() : null, cab = el.querySelector(".jv-cab"); if (pf && cab && J.perfil.saudacao) { const o = document.createElement("p"); o.className = "jv-ola"; o.textContent = J.perfil.saudacao() + ", " + pf + "."; cab.appendChild(o); } } /* α 8.5, ideia 4: saudação pela hora, só com perfil aberto */
    if (J.bonus) J.bonus(el.querySelector(".jv")); { const jv = el.querySelector(".jv"); if (J.letrasTitulo) J.letrasTitulo(jv); if (J.inclinaCartoes) J.inclinaCartoes(jv); if (J.ondaNomes) J.ondaNomes(jv); if (J.livroAnima) J.livroAnima(jv); if (J.ceu) J.ceu(jv); if (J.natal) J.natal.enfeita(jv); if (J.seloVersao) J.seloVersao(jv); if (J.comemoraAbertura) setTimeout(() => { if (document.body.contains(jv)) J.comemoraAbertura(jv); }, 700); } /* α 10.0: assets/comemora.js */ /* α 8.5: assets/animacoes.js */ /* α 8.3: perfil (assets/perfil.js), canto de cima à esquerda */
  };
  /* rota de uma matéria registrada que ainda não existe (ex.: #/quimica/inicio): nunca tela em branco */
  J.emBreve = (el, m) => {
    el.innerHTML = `<div class="jv jv-so"><span class="jv-ic grande" style="color:var(${esc(m.cor)})">${ICONE[m.icone] || ""}</span><h1>${esc(m.nome)}</h1><p class="jv-breve">em breve</p><p class="jv-volta"><a href="#/home">← voltar para a tela inicial</a></p></div>`;
  };
  J.materia = (id) => (window.MATERIAS || []).find((m) => m.id === id);
})();
