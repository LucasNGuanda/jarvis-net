/* Animações do site (α 8.5, ideias escolhidas pelo autor na noite de 21/12/2026). Tudo leve, nada clicável fica por baixo,
   e com "reduzir movimento" do sistema nada se mexe (cada parte diz o que faz nesse caso).
   (2)  céu de estrelinhas atrás da tela inicial, que fogem do mouse e voltam devagar (canvas com pointer-events:none);
   (3)  as letras do título "Jarvis" pulam em onda quando o mouse entra no título;
   (5)  os cartões da tela inicial inclinam em 3D seguindo o mouse (só os que a pessoa pode abrir);
   (8)  tela de abertura com o nome desenhado enquanto o site carrega (index.html; some sozinha mesmo se um script falhar);
   (14) confete quando o chefão destrava e quando a pessoa marca que venceu o chefão (JARVIS.confete);
   (28) a página nova entra com um esmaecer curto ao trocar de rota (só opacidade no contêiner, para não mexer em nada fixo);
   O resto (dicas que abrem suaves, letras do menu que pulam) é só CSS, no fim de assets/estilo.css. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const reduz = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- (2) céu de estrelinhas ---------- */
  J.ceu = (onde) => {
    if (!onde || onde.querySelector(".jv-ceu")) return;
    const cv = document.createElement("canvas"); cv.className = "jv-ceu"; cv.setAttribute("aria-hidden", "true"); onde.prepend(cv);
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let W = 0, H = 0, dpr = 1, est = [], mx = -1e4, my = -1e4, raf = 0, cor = "#9aa4b8";
    const semente = (n) => () => ((n = (n * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    function monta() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = semente(7), n = Math.round(Math.min(110, Math.max(40, (W * H) / 13000)));
      est = Array.from({ length: n }, () => { const x = r() * W, y = r() * H; return { hx: x, hy: y, x, y, vx: 0, vy: 0, t: r() * 6.28, s: 0.5 + r() * 1.3, a: 0.25 + r() * 0.5 }; });
      cor = getComputedStyle(document.documentElement).getPropertyValue("--ink3").trim() || cor;
    }
    function desenha(tt) {
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = cor;
      for (const e of est) {
        const brilho = e.a * (0.65 + 0.35 * Math.sin(e.t + tt * 0.0012 * e.s));
        ctx.globalAlpha = brilho; ctx.beginPath(); ctx.arc(e.x, e.y, e.s, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function passo(tt) {
      if (!document.body.contains(cv)) { cancelAnimationFrame(raf); window.removeEventListener("resize", onRes); window.removeEventListener("pointermove", onMov); return; }
      if (document.querySelector(".anim-acesso.cheia")) { raf = requestAnimationFrame(passo); return; } /* animação de tela cheia (ADM, tester) cobre o céu: ele para, para não roubar quadros dela */
      for (const e of est) {
        const dx = e.x - mx, dy = e.y - my, d2 = dx * dx + dy * dy, R = 120;
        if (d2 < R * R && d2 > 0.01) { const d = Math.sqrt(d2), f = (1 - d / R) * 2.4; e.vx += (dx / d) * f; e.vy += (dy / d) * f; }
        e.vx += (e.hx - e.x) * 0.012; e.vy += (e.hy - e.y) * 0.012; e.vx *= 0.86; e.vy *= 0.86; e.x += e.vx; e.y += e.vy;
      }
      desenha(tt); raf = requestAnimationFrame(passo);
    }
    const onRes = () => { monta(); if (reduz()) desenha(0); };
    const onMov = (ev) => { mx = ev.clientX; my = ev.clientY; };
    monta(); window.addEventListener("resize", onRes);
    if (reduz()) { desenha(0); return; } /* reduzir movimento: estrelas paradas, sem fugir do mouse */
    window.addEventListener("pointermove", onMov, { passive: true }); document.addEventListener("pointerleave", () => { mx = my = -1e4; });
    raf = requestAnimationFrame(passo);
  };

  /* ---------- (3) letras do título ---------- */
  J.letrasTitulo = (raiz) => {
    const h1 = raiz && raiz.querySelector(".jv-titulo h1"); if (!h1 || h1.querySelector(".jv-letras")) return;
    const txt = [...h1.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (!txt) return;
    const sp = document.createElement("span"); sp.className = "jv-letras";
    [...txt.textContent].forEach((c, i) => { const l = document.createElement("span"); l.className = "jv-l"; l.style.setProperty("--i", i); l.textContent = c; sp.appendChild(l); });
    h1.replaceChild(sp, txt);
    h1.addEventListener("pointerenter", () => { if (reduz()) return; sp.classList.remove("pula"); void sp.offsetWidth; sp.classList.add("pula"); });
    sp.addEventListener("animationend", (e) => { if (e.target === sp.lastChild) sp.classList.remove("pula"); });
  };

  /* ---------- (5) cartões em 3D ---------- */
  J.inclinaCartoes = (raiz) => {
    if (!raiz) return;
    const pode = (c) => c && !c.classList.contains("sem-acesso") && !c.classList.contains("desativada") && !c.classList.contains("trancado");
    raiz.querySelectorAll(".jv-materias .jv-mat").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        if (reduz() || e.pointerType === "touch" || !pode(c)) return;
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.setProperty("--ry", ((px - 0.5) * 14).toFixed(2) + "deg"); c.style.setProperty("--rx", ((0.5 - py) * 12).toFixed(2) + "deg");
        c.style.setProperty("--mx", (px * 100).toFixed(1) + "%"); c.style.setProperty("--my", (py * 100).toFixed(1) + "%"); c.classList.add("inclina");
      });
      c.addEventListener("pointerleave", () => { c.classList.remove("inclina"); ["--rx", "--ry", "--mx", "--my"].forEach((v) => c.style.removeProperty(v)); });
    });
  };

  /* ---------- (14) confete ---------- */
  J.confete = (x, y) => {
    if (reduz()) return false;
    const cv = document.createElement("canvas"); cv.className = "jv-confete"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
    const W = window.innerWidth, H = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d"); if (!ctx) { cv.remove(); return false; } ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement), cores = ["--mA", "--mC", "--mN", "--mK2", "--acc", "--warn", "--ok"].map((v) => css.getPropertyValue(v).trim()).filter(Boolean);
    const ox = x === undefined ? W / 2 : x, oy = y === undefined ? H * 0.4 : y;
    const ps = Array.from({ length: 140 }, () => { const a = Math.random() * 6.2832, v = 4 + Math.random() * 9; return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, c: cores[Math.floor(Math.random() * cores.length)] || "#f5c542" }; });
    const t0 = performance.now(), DUR = 1700;
    (function q(t) {
      const k = (t - t0) / DUR; ctx.clearRect(0, 0, W, H);
      if (k >= 1 || !document.body.contains(cv)) { cv.remove(); return; }
      for (const p of ps) { p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.globalAlpha = Math.min(1, (1 - k) * 1.6); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); ctx.restore(); }
      requestAnimationFrame(q);
    })(t0);
    return true;
  };

  /* ---------- (8) tela de abertura: some quando o site termina de carregar ---------- */
  function tiraAbertura() {
    const ab = document.getElementById("jv-abertura"); if (!ab) return;
    if (reduz()) { ab.remove(); return; }
    ab.classList.add("sai"); setTimeout(() => ab.remove(), 520);
  }
  if (document.readyState === "complete") setTimeout(tiraAbertura, 60); else window.addEventListener("load", () => setTimeout(tiraAbertura, 60));

  /* ---------- (28) troca de página ---------- */
  J.entraPagina = (pag) => {
    if (!pag || reduz()) return;
    pag.classList.remove("entra"); void pag.offsetWidth; pag.classList.add("entra");
  };
  document.addEventListener("animationend", (e) => { if (e.target && e.target.id === "pagina") e.target.classList.remove("entra"); });

  /* α 8.6 (autor: "ficou meio travada a animação do livro abrindo ... coloca mais frames"): a página que vira no livro das Línguas
     agora é desenhada quadro a quadro (requestAnimationFrame, na taxa da tela), com a borda da página subindo e se curvando no meio
     da volta. Antes era uma animação de CSS com só três poses (parada, virando, parada) e um salto de volta ao começo a cada página.
     A página tem as próprias linhas de texto e, nos dois extremos, cobre exatamente uma das metades do livro aberto: por isso o
     recomeço não aparece. Com "reduzir movimento", nada vira (o CSS já mostra o livro aberto parado). */
  const LV = { volta: 820, pausa: 380 };
  const lvCaminho = (t) => { /* t de 0 (página à direita) a 1 (à esquerda) */
    const th = Math.PI * t, d = 10 * Math.cos(th), L = 2.4 * Math.sin(th), x = (f) => (16 + f * d).toFixed(2), y = (v) => v.toFixed(2);
    const pg = `M16 9.5C${x(0.26)} ${y(7.6 - 0.5 * L)} ${x(0.59)} ${y(6.9 - 0.9 * L)} ${x(1)} ${y(7 - L)}L${x(1)} ${y(23.5 - L)}C${x(0.59)} ${y(23.4 - 0.9 * L)} ${x(0.26)} ${y(24.1 - 0.5 * L)} 16 26Z`;
    const li = (y0) => `M${x(0.65)} ${y(y0 - 0.6 * L)}C${x(0.51)} ${y(y0 + 0.1 - 0.55 * L)} ${x(0.39)} ${y(y0 + 0.4 - 0.5 * L)} ${x(0.29)} ${y(y0 + 0.9 - 0.45 * L)}`;
    return { pg, li: li(12.2) + li(16.2), brilho: Math.sin(th) };
  };
  J.livroPagina = lvCaminho;
  J.livroAnima = (raiz) => {
    const cx = raiz && raiz.querySelector(".jv-mat-idioma"), svg = cx && cx.querySelector(".ic-livro"), velha = svg && svg.querySelector(".lv-folha");
    if (!svg || !velha) return;
    const NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"), pg = document.createElementNS(NS, "path"), li = document.createElementNS(NS, "path");
    g.setAttribute("class", "lv-pagina"); pg.setAttribute("class", "lv-pg"); li.setAttribute("class", "lv-li"); g.appendChild(pg); g.appendChild(li);
    velha.replaceWith(g);
    let raf = 0, ini = 0, quadros = 0, ultimoAtivo = 0;
    const ativo = () => cx.matches(":hover, .aberto, :focus-within");
    const desenha = (t) => { const c = lvCaminho(t); pg.setAttribute("d", c.pg); li.setAttribute("d", c.li); g.style.setProperty("--lv-b", (c.brilho * 22).toFixed(1) + "%"); };
    const passo = (agora) => {
      if (!document.body.contains(cx)) { raf = 0; return; }
      if (ativo()) ultimoAtivo = agora;
      else if (agora - ultimoAtivo > 450) { raf = 0; desenha(0); g.classList.remove("on"); return; } /* espera o livro fechar antes de parar */
      const ciclo = LV.volta + LV.pausa, k = Math.max(0, agora - ini - 420) % ciclo, u = Math.min(1, k / LV.volta);
      desenha(u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); quadros++;
      raf = requestAnimationFrame(passo);
    };
    const liga = () => { if (raf || reduz()) return; ini = ultimoAtivo = performance.now(); g.classList.add("on"); raf = requestAnimationFrame(passo); };
    desenha(0);
    ["mouseenter", "focusin", "click"].forEach((ev) => cx.addEventListener(ev, liga));
    cx._livro = { quadros: () => quadros, rodando: () => !!raf, desenha };
  };

  /* α 8.6 (autor: "quando você passa o mouse em cima do nome, matemática, ele dá uma animação para não ficar estático"):
     as letras do nome do cartão sobem em onda, uma depois da outra, e um traço na cor da matéria se desenha embaixo.
     O texto continua o mesmo (cada letra vira um span; o textContent não muda). Cartão trancado não se mexe. */
  J.ondaNomes = (raiz) => {
    if (!raiz) return;
    raiz.querySelectorAll(".jv-mat .jv-nome").forEach((n) => {
      if (n.querySelector(".jv-nl")) return;
      const txt = n.textContent; n.textContent = "";
      [...txt].forEach((ch, i) => { const s = document.createElement("span"); s.className = "jv-nl"; s.style.setProperty("--i", i); s.textContent = ch; n.appendChild(s); });
      n.classList.add("onda");
    });
  };
})();
