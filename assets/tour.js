/* Motor comum dos tutoriais que andam sozinhos pelo site (22/12/2026). Nasceu no tutorial do Japonês (assets/tutorial-ja.js) e
   foi separado para servir também ao tutorial da Maisa (assets/tutorial-maisa.js).
   J.tour.abre(PASSOS, { nome, aoEscolher(v), aoFechar(terminou) }) abre o tutorial; um só por vez.
   Cada passo: t = título; h = texto (HTML escrito no código do site, nunca texto digitado por alguém);
     rota = para onde ir (sem rota, fica onde está); sel = o que acender (sem sel, o cartão fica no meio da tela);
     antes() = o que preparar antes de procurar o alvo (ex.: abrir uma seção que começa fechada; nunca mexe no progresso);
       precisa = seletor que tem de existir antes de chamar antes() (sem ele, espera o próprio sel);
     espera() = verdadeiro quando a pessoa já fez o que o passo pede: enquanto for falso, o "Próximo" fica apagado e aparece
       "Fazer por mim", que chama faz();
     escolha = [{ rot, v }]: no lugar de Voltar/Próximo, botões de resposta; clicar chama aoEscolher(v) e fecha.
   O tutorial abre a página, rola até o alvo, desliza um ponteiro até ele, acende o lugar (o resto da tela escurece) e põe o
   cartão ao lado. O fundo não pega cliques: a pessoa pode clicar no lugar aceso. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const calmo = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* espera o alvo existir e ter tamanho (a página pode estar sendo desenhada) */
  const acha = (sel, ate) => new Promise((ok) => { const t0 = performance.now(); (function v() { const e = sel && document.querySelector(sel), r = e && e.getBoundingClientRect();
    if (e && r.width && r.height) return ok(e); if (!sel || performance.now() - t0 > ate) return ok(null); setTimeout(v, 80); })(); });
  /* espera a rolagem parar */
  const parou = () => new Promise((ok) => { let y = -1, n = 0; const t0 = performance.now(); (function v() { const a = scrollY; n = a === y ? n + 1 : 0; y = a; if (n >= 3 || performance.now() - t0 > 1500) return ok(); requestAnimationFrame(v); })(); });
  let tut = null, ctl = null;
  function fecha(terminou) { if (!tut) return; const t = tut, v = t._volta, cb = t._aoFechar; t._tira(); document.removeEventListener("keydown", t._tecla, true); clearInterval(t._relogio); t.remove(); tut = null; ctl = null;
    if (v && document.body.contains(v) && v.focus) v.focus({ preventScroll: true }); if (cb) cb(!!terminou); }
  function abre(PASSOS, opc) {
    opc = opc || {}; fecha(); let i = 0, vez = 0, alvo = null; const volta = document.activeElement;
    tut = document.createElement("div"); tut.className = "tj-fundo" + (opc.nome ? " tj-" + opc.nome : "");
    tut.innerHTML = `<div class="tj-sombra"></div><div class="tj-anel" hidden></div><div class="tj-dedo" hidden aria-hidden="true"></div><div class="tj-jan" role="dialog" aria-modal="false" aria-labelledby="tj-t"><div class="tj-cab"><span class="tj-n"></span><button type="button" class="tj-x" aria-label="Fechar o tutorial">×</button></div>
      <h3 id="tj-t"></h3><div class="tj-txt"></div><div class="tj-faz" hidden><span>Faça o que está aceso para continuar.</span><button type="button" class="bt peq" data-faz>Fazer por mim</button></div><div class="tj-pts" aria-hidden="true">${PASSOS.map(() => "<i></i>").join("")}</div>
      <div class="tj-bts"></div></div>`;
    const jan = tut.querySelector(".tj-jan"), anel = tut.querySelector(".tj-anel"), dedo = tut.querySelector(".tj-dedo"), sombra = tut.querySelector(".tj-sombra"), bts = tut.querySelector(".tj-bts"), faz = tut.querySelector(".tj-faz");
    /* põe o anel no alvo e o cartão ao lado (direita, esquerda, embaixo ou em cima: onde couber) */
    const encaixa = () => {
      if (!tut) return; const W = innerWidth, H = innerHeight, jw = jan.offsetWidth, jh = jan.offsetHeight, m = 14;
      const r = alvo && document.body.contains(alvo) && alvo.getBoundingClientRect();
      if (!r || !r.width) { anel.hidden = true; dedo.hidden = true; sombra.hidden = false; Object.assign(jan.style, { left: (W - jw) / 2 + "px", top: (H - jh) / 2 + "px" }); return; }
      sombra.hidden = true; anel.hidden = false; const a = { l: Math.max(4, r.left - 6), t: Math.max(4, r.top - 6) }; a.r = Math.min(W - 4, r.right + 6); a.b = Math.min(H - 4, r.bottom + 6);
      Object.assign(anel.style, { left: a.l + "px", top: a.t + "px", width: Math.max(0, a.r - a.l) + "px", height: Math.max(0, a.b - a.t) + "px" });
      let x, y; const cy = Math.min(Math.max(m, (a.t + a.b) / 2 - jh / 2), H - jh - m);
      /* sem espaço para o cartão inteiro ao lado, ele estreita (até 290 px) para caber à direita ou à esquerda do lugar */
      const ld = W - a.r - 2 * m, le = a.l - 2 * m, cabe = Math.max(ld, le);
      if (cabe < jw && cabe >= 290) { jan.style.width = Math.floor(cabe) + "px"; return encaixa(); }
      if (W - a.r >= jw + 2 * m) { x = a.r + m; y = cy; } else if (a.l >= jw + 2 * m) { x = a.l - jw - m; y = cy; }
      else if (H - a.b >= jh + 2 * m) { y = a.b + m; x = Math.min(Math.max(m, (a.l + a.r) / 2 - jw / 2), W - jw - m); }
      else if (a.t >= jh + 2 * m) { y = a.t - jh - m; x = Math.min(Math.max(m, (a.l + a.r) / 2 - jw / 2), W - jw - m); }
      else { x = W - jw - m; y = H - jh - m; } /* alvo enorme: o cartão vai para o canto, por cima */
      Object.assign(jan.style, { left: x + "px", top: y + "px" });
      dedo.hidden = false; Object.assign(dedo.style, { left: Math.min(a.r - 18, a.l + Math.min(46, (a.r - a.l) / 2)) + "px", top: Math.min(a.b - 18, a.t + Math.min(40, (a.b - a.t) / 2)) + "px" });
    };
    /* botões de baixo: Voltar/Próximo ou as respostas da pergunta final */
    const pintaBts = () => { const P = PASSOS[i];
      if (P.escolha) { bts.innerHTML = P.escolha.map((e, k) => `<button type="button" class="bt${k ? "" : " pri"}" data-esc="${k}"></button>`).join(""); bts.querySelectorAll("[data-esc]").forEach((b) => { b.textContent = P.escolha[+b.dataset.esc].rot; }); return; }
      bts.innerHTML = `<button type="button" class="bt" data-n="-1">Voltar</button><button type="button" class="bt" data-n="1">${i === PASSOS.length - 1 ? "Terminar" : "Próximo"}</button>`;
      bts.querySelector("[data-n='-1']").disabled = i === 0; };
    /* passo que espera a pessoa fazer algo: o Próximo só acende quando espera() fica verdadeiro */
    const confere = () => { if (!tut) return; const P = PASSOS[i], nx = bts.querySelector("[data-n='1']"); if (!P.espera) { faz.hidden = true; if (nx) nx.disabled = false; return; }
      let feito = false; try { feito = !!P.espera(); } catch (e) {} faz.hidden = feito; if (nx) nx.disabled = !feito; faz.querySelector("[data-faz]").hidden = !P.faz;
      faz.querySelector("span").textContent = feito ? "" : P.pede || "Faça o que está aceso para continuar."; };
    const poe = async (k) => {
      i = Math.max(0, Math.min(PASSOS.length - 1, k)); const P = PASSOS[i], minha = ++vez;
      tut.querySelector(".tj-n").textContent = `${i + 1} de ${PASSOS.length}`; tut.querySelector("#tj-t").textContent = P.t; tut.querySelector(".tj-txt").innerHTML = P.h;
      tut.querySelectorAll(".tj-pts i").forEach((x, j) => x.classList.toggle("on", j === i)); pintaBts(); confere();
      if (!calmo()) { jan.classList.remove("troca"); void jan.offsetWidth; jan.classList.add("troca"); }
      tut.classList.add("indo");
      if (P.rota && location.hash !== P.rota) location.hash = P.rota;
      if (P.antes) { if (P.precisa || P.sel) await acha(P.precisa || P.sel, 5000); if (minha !== vez || !tut) return; try { P.antes(); } catch (e) {} }
      const e = await acha(P.sel, 5000); if (minha !== vez || !tut) return;
      alvo = e;
      const fora = (x) => { const r = x.getBoundingClientRect(); return r.top < 70 || r.bottom > innerHeight - 20 ? r : null; };
      if (e && fora(e)) { const r = fora(e), bl = r.height > innerHeight * 0.7 ? "start" : "center"; e.scrollIntoView({ block: bl, behavior: calmo() ? "auto" : "smooth" }); await parou(); if (minha !== vez || !tut) return;
        /* página longa: a rolagem suave pode não chegar (ou a página cresce no caminho); então vai direto */
        const r2 = e.getBoundingClientRect(); if (r2.bottom < 0 || r2.top > innerHeight) { e.scrollIntoView({ block: bl, behavior: "auto" }); await parou(); if (minha !== vez || !tut) return; } }
      tut.classList.remove("indo"); jan.style.width = ""; encaixa(); confere();
      const foco = bts.querySelector("[data-esc], [data-n='1']:not([disabled])"); if (foco && jan.contains(document.activeElement) === false && !P.espera) foco.focus({ preventScroll: true });
    };
    const re = () => { if (tut && !tut.classList.contains("indo")) { jan.style.width = ""; encaixa(); } };
    addEventListener("scroll", re, { passive: true }); addEventListener("resize", re);
    tut._tira = () => { removeEventListener("scroll", re); removeEventListener("resize", re); };
    /* o lugar aceso pode mudar de tamanho (painel abrindo) e a pessoa pode fazer o que o passo pede: confere de tempos em tempos */
    tut._relogio = setInterval(() => { if (!tut || tut.classList.contains("indo")) return; confere(); const PS = PASSOS[i]; if (PS.sel && (!alvo || !document.body.contains(alvo))) { const n = document.querySelector(PS.sel); if (n) alvo = n; } re(); }, 350);
    tut._aoFechar = opc.aoFechar;
    tut.addEventListener("click", (e) => {
      const n = e.target.closest("[data-n]"); if (n) { if (n.disabled) return; if (+n.dataset.n > 0 && i === PASSOS.length - 1) return fecha(true); return poe(i + +n.dataset.n); }
      const es = e.target.closest("[data-esc]"); if (es) { const v = PASSOS[i].escolha[+es.dataset.esc].v; if (opc.aoEscolher) opc.aoEscolher(v); return fecha(true); }
      if (e.target.closest("[data-faz]")) { const P = PASSOS[i]; if (P.faz) { try { P.faz(); } catch (x) {} setTimeout(confere, 60); } return; }
      if (e.target.closest(".tj-x")) fecha(false); });
    document.addEventListener("keydown", tut._tecla = (e) => { if (!tut) return; if (e.key === "Escape") { e.stopPropagation(); fecha(false); }
      else if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable=true]")) return;
      else if (e.key === "ArrowRight" && jan.contains(document.activeElement)) { const nx = bts.querySelector("[data-n='1']"); if (nx && !nx.disabled) poe(i + 1); }
      else if (e.key === "ArrowLeft" && jan.contains(document.activeElement)) poe(i - 1); }, true);
    document.body.appendChild(tut); tut._volta = volta; poe(0);
    const nx = bts.querySelector("[data-n='1']"); if (nx) nx.focus({ preventScroll: true });
    ctl = { passo: () => i, poe, total: PASSOS.length, alvo: () => alvo, pronto: () => !!tut && !tut.classList.contains("indo"), fecha: () => fecha(false) };
    return ctl;
  }
  J.tour = { abre, fecha: () => fecha(false), aberto: () => !!tut, atual: () => ctl };
})();
