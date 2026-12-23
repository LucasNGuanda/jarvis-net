/* Comemoração da α 10.0, a centésima versão da alfa (pedido do autor, 23/12/2026: "pode fazer todos ... lembra que já teve mais de 100 versões").
   Os números (216 versões: 116 beta + 100 alfa, a primeira em 13/11/2026) vêm de assets/versoes-dados.js, GERADO do histórico do Git por
   tools/gera-versoes.py: nada aqui é escrito à mão.
   - J.fogos(host, opções): fogos de artifício num canvas (abertura e modo Ultimate). Com "reduzir movimento", não desenha nada.
   - J.comemoraAbertura(jv): na primeira vez que o navegador abre a tela inicial numa versão α 10.x, o "10.0" se monta com faíscas e explode
     em fogos nas cores das matérias (~5 s). Pulável (botão e Esc); a camada não segura cliques (pointer-events: none, menos os botões e o cartão);
     fecha sozinha em 12 s, ao trocar de página ou quando começa uma animação de código.
     Guarda jarvis:comemora-10. Com "reduzir movimento", aparece só o cartão parado, com o X.
   - J.seloVersao(jv): enquanto a versão for α 10.x, a versão ao lado de "Jarvis" brilha (estrela só no CSS, fora do texto) e leva à linha do tempo.
   - J.comemoraUlt(ov): no modo Ultimate (só ADM), a primeira entrada numa α 10.x solta fogos dourados e devolve a frase da comemoração.
   - J.cem(x, y): confete (com o "plim", se os sons estiverem ligados). */
(function () {
  const J = (window.JARVIS = window.JARVIS || {});
  const K_AB = "jarvis:comemora-10", K_ULT = "jarvis:comemora-10-ult";
  const reduz = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const por = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const V = () => window.VERSOES || null;
  J.festaVersao = () => /^α 10\.\d+$/.test(String(window.VERSAO || "").trim());
  J.versoesResumo = () => { const v = V(); if (!v || !v.lista.length) return null;
    const pri = v.lista[0].d, dia = (s) => new Date(s + "T12:00:00"), hoje = new Date(); hoje.setHours(12, 0, 0, 0);
    return { total: v.total, beta: v.beta, alfa: v.alfa, primeira: pri, primeiraTxt: pri.split("-").reverse().join("/"), dias: Math.round((hoje - dia(pri)) / 864e5) + 1 }; };
  const cores = () => { const css = getComputedStyle(document.documentElement); return ["--mA", "--mN", "--mK2", "--mR", "--mDE", "--mSA", "--mJA", "--acc"].map((x) => css.getPropertyValue(x).trim()).filter(Boolean); };
  const OURO = ["#ffd24a", "#ffe9a3", "#f5b301", "#fff4cf", "#e8a317"];

  /* ---------- fogos: foguetes sobem, estouram em anéis de faíscas que caem e somem ---------- */
  J.fogos = (host, o) => {
    o = o || {}; if (reduz() || !host) return { para() {}, vivo: false };
    const cv = document.createElement("canvas"); cv.className = "cm-fogos"; cv.setAttribute("aria-hidden", "true"); host.appendChild(cv);
    const W = host.clientWidth || innerWidth, H = host.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext("2d"); if (!g) { cv.remove(); return { para() {}, vivo: false }; } g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = o.cores || cores(), DUR = o.dur || 5200, N = o.n || 9, t0 = performance.now(); let vivo = true, quadros = 0;
    const fog = Array.from({ length: N }, (_, i) => ({ sai: (i / N) * DUR * 0.62 + Math.random() * 180, x: W * (0.15 + 0.7 * Math.random()), alvo: H * (0.16 + 0.3 * Math.random()), c: pal[i % pal.length], estourou: false, y: H + 10 }));
    const fa = [];
    const estoura = (f) => { const n = 70 + ((Math.random() * 30) | 0); for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832, v = 2.2 + Math.random() * 2.6; fa.push({ x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, c: Math.random() < 0.25 ? "#fff" : f.c }); } };
    (function q(t) {
      if (!vivo || !document.body.contains(cv)) { cv.remove(); return; }
      const e = t - t0; quadros++; g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
      for (const f of fog) { if (e < f.sai || f.estourou) continue; const k = Math.min(1, (e - f.sai) / 900); f.y = H + 10 - (H + 10 - f.alvo) * (1 - Math.pow(1 - k, 3));
        g.fillStyle = f.c; g.beginPath(); g.arc(f.x, f.y, 2.2, 0, 6.2832); g.fill(); g.globalAlpha = 0.35; g.fillRect(f.x - 0.8, f.y, 1.6, 26); g.globalAlpha = 1;
        if (k >= 1) { f.estourou = true; estoura(f); } }
      for (const p of fa) { if (p.vida <= 0) continue; p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.vida -= 0.012;
        g.globalAlpha = Math.max(0, p.vida); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 1.6 + p.vida, 0, 6.2832); g.fill(); }
      g.globalAlpha = 1;
      if (e > DUR + 1600) { vivo = false; cv.remove(); return; }
      requestAnimationFrame(q);
    })(t0);
    return { para() { vivo = false; cv.remove(); }, get vivo() { return vivo; }, quadros: () => quadros, cv };
  };

  /* ---------- abertura: faíscas formam "10.0", estouram, e o cartão diz o que é ---------- */
  const pontosTexto = (txt, W, H) => { const c = document.createElement("canvas"), w = Math.min(760, W * 0.8), h = w * 0.36; c.width = w; c.height = h; const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.font = `800 ${Math.round(h * 0.92)}px Inter, system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + h * 0.04);
    const d = g.getImageData(0, 0, w, h).data, out = [], passo = Math.max(4, Math.round(w / 150));
    for (let y = 0; y < h; y += passo) for (let x = 0; x < w; x += passo) if (d[(y * w + x) * 4 + 3] > 128) out.push({ x: (W - w) / 2 + x, y: H * 0.36 - h / 2 + y });
    return out; };
  let aberta = null;
  J.comemoraAbertura = (jv, o) => {
    o = o || {}; if (!jv || aberta) return false;
    if (!o.forca && (!J.festaVersao() || ler(K_AB))) return false;
    if (document.querySelector(".ult") || document.querySelector(".anim-acesso")) return false;
    const R = J.versoesResumo(); if (!R) return false;
    por(K_AB, String(window.VERSAO || "").trim() || "α 10");
    const ov = document.createElement("div"); ov.className = "cm-ov" + (reduz() ? " parado" : ""); ov.setAttribute("role", "status");
    ov.innerHTML = `<canvas class="cm-cv" aria-hidden="true"></canvas>
      <button type="button" class="cm-pular">pular ⏭</button>
      <div class="cm-cartao"><button type="button" class="cm-x" aria-label="Fechar">×</button>
        <p class="cm-sobre">α 10.0</p><h2 class="cm-tit">A centésima versão da alfa</h2>
        <p class="cm-txt"><b>${R.total}</b> versões desde ${R.primeiraTxt}: <b>${R.beta}</b> da beta e <b>${R.alfa}</b> da alfa, em ${R.dias} dias.</p>
        <a class="cm-link" href="#/versoes">ver a linha do tempo →</a></div>`;
    document.body.appendChild(ov); aberta = ov;
    const fim = () => { if (aberta !== ov) return; document.removeEventListener("keydown", esc, true); removeEventListener("hashchange", fim); clearTimeout(auto); if (J._cmFogos) J._cmFogos.para(); ov.classList.add("sai"); setTimeout(() => ov.remove(), 450); aberta = null; };
    const esc = (e) => { if (e.key === "Escape") fim(); };
    document.addEventListener("keydown", esc, true); addEventListener("hashchange", fim); /* trocar de página fecha */
    const auto = setTimeout(fim, 12000); /* o cartão não fica para sempre na frente da tela inicial */
    ov.querySelector(".cm-x").addEventListener("click", fim); ov.querySelector(".cm-link").addEventListener("click", fim);
    ov.querySelector(".cm-pular").addEventListener("click", () => { ov.classList.add("pulado", "mostra"); ov.querySelector(".cm-cv").remove(); if (J._cmFogos) J._cmFogos.para(); });
    if (reduz()) { ov.classList.add("mostra"); ov.querySelector(".cm-cv").remove(); return true; }
    const cv = ov.querySelector(".cm-cv"), W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr;
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = cores(), alvo = pontosTexto("10.0", W, H);
    const ps = alvo.map((a, i) => { const ang = Math.random() * 6.2832, r = Math.max(W, H) * (0.6 + Math.random() * 0.3); return { x0: W / 2 + Math.cos(ang) * r, y0: H * 0.36 + Math.sin(ang) * r, ax: a.x, ay: a.y, c: pal[i % pal.length], vx: 0, vy: 0, d: Math.random() * 500 }; });
    const t0 = performance.now(), T_FORMA = 1700, T_BRILHO = 2500, T_EXPL = 2700, T_FIM = 5200; let estourou = false; J._cmQuadros = 0;
    (function q(t) {
      if (!document.body.contains(cv)) return; if (document.querySelector(".anim-acesso")) { fim(); return; } /* uma animação de código começou: a comemoração sai e não rouba quadros dela */ const e = t - t0; J._cmQuadros++; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
      if (e >= T_EXPL && !estourou) { estourou = true; for (const p of ps) { const a = Math.atan2(p.ay - H * 0.36, p.ax - W / 2) + (Math.random() - 0.5) * 0.9, v = 3 + Math.random() * 7; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 2; p.x = p.ax; p.y = p.ay; }
        J._cmFogos = J.fogos(ov, { dur: 2600, n: 7 }); ov.classList.add("mostra"); }
      for (const p of ps) {
        let x, y, al = 1;
        if (!estourou) { const k = Math.max(0, Math.min(1, (e - p.d) / (T_FORMA - 300))), s = 1 - Math.pow(1 - k, 3); x = p.x0 + (p.ax - p.x0) * s; y = p.y0 + (p.ay - p.y0) * s;
          if (e > T_FORMA) { const b = Math.sin(((e - T_FORMA) / (T_BRILHO - T_FORMA)) * Math.PI * 3) * 0.5 + 0.5; al = 0.7 + 0.3 * b; } }
        else { p.vy += 0.12; p.vx *= 0.98; p.x += p.vx; p.y += p.vy; x = p.x; y = p.y; al = Math.max(0, 1 - (e - T_EXPL) / 1800); }
        g.globalAlpha = al; g.fillStyle = p.c; g.beginPath(); g.arc(x, y, estourou ? 2 : 2.4, 0, 6.2832); g.fill(); }
      g.globalAlpha = 1; if (e < T_FIM) requestAnimationFrame(q); else cv.remove();
    })(t0);
    return true;
  };
  J._comemoraFecha = () => { if (aberta) { aberta.remove(); aberta = null; } };

  /* ---------- selo na versão ---------- */
  J.seloVersao = (jv) => {
    const v = jv && jv.querySelector(".jv-ver"); if (!v || !J.festaVersao() || v.classList.contains("festa")) return;
    const R = J.versoesResumo(); v.classList.add("festa"); v.setAttribute("role", "link"); v.tabIndex = 0;
    v.title = "Centésima versão da alfa" + (R ? ` · ${R.total} versões no total · ver a linha do tempo` : "");
    const vai = (e) => { e.preventDefault(); e.stopPropagation(); location.hash = "#/versoes"; };
    v.addEventListener("click", vai); v.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") vai(e); });
  };

  /* ---------- modo Ultimate (o motor do Ultimate só chama isto para o ADM) ---------- */
  J.comemoraUlt = (ov, o) => {
    o = o || {}; if (!ov || (!o.forca && (!J.festaVersao() || ler(K_ULT)))) return null;
    const R = J.versoesResumo(); if (!R) return null;
    por(K_ULT, "1"); setTimeout(() => { if (document.body.contains(ov)) J._ultFogos = J.fogos(ov, { cores: OURO, dur: 6500, n: 12 }); }, 400);
    return `Chegamos à centésima versão da alfa. São ${R.total} versões desde ${R.primeiraTxt}.`;
  };

  /* ---------- o "plim" com confete ---------- */
  J.cem = (x, y) => (J.confete ? J.confete(x, y) : false); /* o confete já toca o "plim" quando os sons estão ligados (assets/aparencia.js) */
})();
