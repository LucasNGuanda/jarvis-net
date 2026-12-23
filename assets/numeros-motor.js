/* Capítulo dos números de 1 a 100 (aba "Números" de cada idioma; pedido do autor, 23/12/2026: "adicione 1 capítulo em cada
   idioma ensinando os números de 1 a 100 ... começa pelo russo e depois o japonês ... deixe animadinho bonitinho").
   "Capítulo" = aba, como o autor usou no Ábaco. Este arquivo é o MOTOR comum (window.NUMMOTOR); cada idioma passa só o que é
   dele (assets/sims/russo/numeros-cap.js, assets/sims/japones/numeros-cap.js): as palavras, como cada número se monta, os
   textos de cada etapa, a voz, o teclado e a comparação das respostas. O motor não traz palavra estrangeira nenhuma.
   Etapas: (1) os tijolos, 1 a 10; (2) de 11 a 19; (3) as dezenas e o 100; (4) juntando, 21 a 99, com o montador animado;
   (5) o tabuleiro de 1 a 100, com a ficha de cada número; (6) o treino (quatro modos e o chefão: 10 seguidas sem errar).
   Placar só da sessão (nada de XP). Guarda em "<pre>:numeros" só a etapa, a faixa do treino e a data em que o chefão foi
   vencido. Tudo o que vem do idioma diz na tela se é palavra da fonte ou montagem do site.
   Com "reduzir movimento" do sistema, nada se mexe. Para os testes: window[L.global] (estado, etapa, semente, modo,
   faixa, pergunta, responde, ficha). */
(function () {
  "use strict";
  const CSS = `
.nm{--nmc:var(--acc);position:relative}
.nm-hero{position:relative;overflow:hidden;border-radius:18px;border:1px solid var(--line);padding:26px 30px;margin:6px 0 16px;display:flex;align-items:center;gap:26px;flex-wrap:wrap;
  background:radial-gradient(120% 140% at 100% 0%,color-mix(in srgb,var(--nmc) 26%,transparent),transparent 60%),linear-gradient(135deg,var(--card),var(--card2))}
.nm-flut{position:absolute;inset:0;pointer-events:none}
.nm-flut span{position:absolute;font:700 var(--fz,22px)/1 var(--f-text,Inter),sans-serif;color:var(--nmc);opacity:.13;animation:nmFlut var(--dur,11s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
@keyframes nmFlut{from{transform:translateY(0) rotate(-6deg)}to{transform:translateY(-26px) rotate(6deg)}}
.nm-hero-txt{flex:1;min-width:260px;position:relative}
.nm-hero-txt h1{margin:0 0 6px;font-size:30px}
.nm-hero-txt p{margin:0;color:var(--ink2);max-width:560px}
.nm-cont{position:relative;min-width:250px;text-align:center;padding:14px 18px;border-radius:16px;background:color-mix(in srgb,var(--bg) 55%,transparent);border:1px solid color-mix(in srgb,var(--nmc) 45%,transparent);box-shadow:0 0 34px -10px var(--nmc)}
.nm-cont-n{font:800 64px/1 var(--f-text,Inter),sans-serif;color:var(--nmc);text-shadow:0 0 22px color-mix(in srgb,var(--nmc) 60%,transparent)}
.nm-cont-w{font-size:24px;font-weight:700;margin-top:6px;min-height:30px}
.nm-cont-s{font-size:14px;color:var(--ink2);min-height:18px}
.nm-troca{animation:nmSobe .55s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes nmSobe{from{opacity:0;transform:translateY(14px) scale(.92)}to{opacity:1;transform:none}}
.nm-passos{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.nm-passos button{border:1px solid var(--line);background:var(--card);color:var(--ink2);border-radius:999px;padding:7px 14px;font:600 14px var(--f-text,Inter),sans-serif;cursor:pointer;transition:background .25s,color .25s,transform .2s,border-color .25s}
.nm-passos button:hover{transform:translateY(-2px);border-color:var(--nmc)}
.nm-passos button[aria-current=step]{background:var(--nmc);color:var(--bg);border-color:var(--nmc)}
.nm-passos button b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:color-mix(in srgb,var(--nmc) 22%,transparent);margin-right:6px;font-size:12px}
.nm-passos button[aria-current=step] b{background:color-mix(in srgb,var(--bg) 30%,transparent)}
.nm-etapa{animation:nmSobe .45s ease both}
.nm-intro{max-width:820px}
.nm-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;margin:14px 0}
.nm-card{position:relative;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px 8px;text-align:center;cursor:pointer;color:var(--ink);
  animation:nmPop .5s cubic-bezier(.2,.9,.3,1.35) both;animation-delay:calc(var(--i,0) * 45ms);transition:transform .2s,box-shadow .2s,border-color .2s}
.nm-card:hover{transform:translateY(-4px);border-color:var(--nmc);box-shadow:0 10px 24px -14px var(--nmc)}
.nm-card .d{font:800 34px/1.05 var(--f-text,Inter),sans-serif;color:var(--nmc)}
.nm-card .w{font-size:17px;font-weight:700;margin-top:6px}
.nm-card .s{font-size:12px;color:var(--ink2);margin-top:2px}
.nm-card.toca{animation:nmToca .5s ease}
@keyframes nmPop{from{opacity:0;transform:translateY(16px) scale(.85)}to{opacity:1;transform:none}}
@keyframes nmToca{0%{transform:scale(1)}35%{transform:scale(1.08) rotate(-1.5deg)}70%{transform:scale(.97)}100%{transform:scale(1)}}
.nm-hl{color:var(--nmc);background:linear-gradient(var(--nmc),var(--nmc)) 0 100%/100% 2px no-repeat;padding-bottom:1px;animation:nmRisco .7s ease both;animation-delay:calc(var(--i,0) * 45ms + .25s)}
@keyframes nmRisco{from{background-size:0 2px}to{background-size:100% 2px}}
.nm-foge{position:absolute;top:6px;right:8px;font-size:10px;font-weight:700;color:var(--warn,#e0a64e);letter-spacing:.5px;text-transform:uppercase}
.nm-regra{border-left:3px solid var(--nmc);background:color-mix(in srgb,var(--nmc) 8%,var(--card));border-radius:0 12px 12px 0;padding:12px 16px;margin:12px 0;max-width:860px}
.nm-regra table{border-collapse:collapse;margin-top:8px;font-size:14px}
.nm-regra td,.nm-regra th{padding:3px 10px;border-bottom:1px solid var(--line);text-align:left}
.nm-ok{color:var(--ok,#4caf7a);font-weight:700}.nm-no{color:var(--bad,#e5533d);font-weight:700}
.nm-mont{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;min-height:96px;padding:14px;margin:10px 0;border-radius:14px;background:color-mix(in srgb,var(--bg) 50%,transparent);border:1px dashed color-mix(in srgb,var(--nmc) 50%,transparent)}
.nm-bloco{border-radius:12px;padding:8px 14px;background:var(--card2);border:1px solid color-mix(in srgb,var(--nmc) 55%,transparent);text-align:center;animation:nmEntraE .55s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--dl,0s)}
.nm-bloco:nth-child(4n+3){animation-name:nmEntraD}
.nm-bloco .v{font-size:12px;color:var(--ink2)}
.nm-bloco .w{font-size:22px;font-weight:700}
.nm-bloco .s{font-size:12px;color:var(--ink2)}
.nm-op{font:800 26px var(--f-text,Inter),sans-serif;color:var(--nmc);animation:nmPop .4s ease both;animation-delay:var(--dl,0s)}
.nm-res{border-radius:14px;padding:10px 18px;background:color-mix(in srgb,var(--nmc) 18%,var(--card));border:2px solid var(--nmc);text-align:center;animation:nmBrilha .7s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--dl,0s)}
.nm-res .w{font-size:28px;font-weight:800}
.nm-res .s{font-size:13px;color:var(--ink2)}
@keyframes nmEntraE{from{opacity:0;transform:translateX(-40px) scale(.9)}to{opacity:1;transform:none}}
@keyframes nmEntraD{from{opacity:0;transform:translateX(40px) scale(.9)}to{opacity:1;transform:none}}
@keyframes nmBrilha{0%{opacity:0;transform:scale(.6);box-shadow:0 0 0 0 var(--nmc)}60%{opacity:1;transform:scale(1.06);box-shadow:0 0 28px 4px color-mix(in srgb,var(--nmc) 60%,transparent)}100%{transform:none;box-shadow:0 0 14px 0 color-mix(in srgb,var(--nmc) 35%,transparent)}}
.nm-escolhe{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}
.nm-escolhe small{min-width:80px;color:var(--ink2)}
.nm-escolhe button{min-width:42px}
.nm-escolhe button[aria-pressed=true]{background:var(--nmc);color:var(--bg);border-color:var(--nmc)}
.nm-tab{display:grid;grid-template-columns:minmax(420px,560px) minmax(280px,1fr);gap:18px;align-items:start}
.nm-grade{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}
.nm-cel{aspect-ratio:1;border:1px solid var(--line);border-radius:10px;display:grid;place-items:center;font:700 16px var(--f-text,Inter),sans-serif;cursor:pointer;color:var(--ink);
  background:color-mix(in srgb,var(--nmc) calc(6% + var(--t,0) * 2.6%),var(--card));animation:nmPop .45s ease both;animation-delay:calc(var(--i,0) * 9ms);transition:transform .15s,box-shadow .15s}
.nm-cel:hover{transform:scale(1.12);z-index:2;box-shadow:0 6px 16px -6px var(--nmc)}
.nm-cel[aria-pressed=true]{outline:2px solid var(--nmc);outline-offset:1px;animation:nmPulsa 1.6s ease-in-out infinite}
@keyframes nmPulsa{50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--nmc) 22%,transparent)}}
.nm-ficha{position:sticky;top:76px;border:1px solid var(--line);border-radius:16px;background:var(--card);padding:16px 18px;animation:nmSobe .4s ease both}
.nm-f-n{font:800 54px/1 var(--f-text,Inter),sans-serif;color:var(--nmc)}
.nm-f-w{font-size:28px;font-weight:800;margin-top:4px}
.nm-f-s{color:var(--ink2);font-size:15px}
.nm-f-de{font-size:13px;color:var(--ink2);margin-top:6px}
.nm-f-x{font-size:14px;margin-top:8px}
.nm-treino{max-width:760px}
.nm-q{border:1px solid var(--line);border-radius:16px;background:var(--card);padding:20px;margin:10px 0;text-align:center;position:relative}
.nm-q .grande{font:800 58px/1.05 var(--f-text,Inter),sans-serif;color:var(--nmc)}
.nm-q .pal{font-size:30px;font-weight:800}
.nm-q .sub{color:var(--ink2);font-size:15px;margin-top:4px}
.nm-ops{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:14px}
.nm-ops button{font-size:19px;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--card2);color:var(--ink);cursor:pointer;transition:transform .15s,border-color .15s}
.nm-ops button:hover:not(:disabled){transform:translateY(-2px);border-color:var(--nmc)}
.nm-ops button.certa{background:color-mix(in srgb,var(--ok,#4caf7a) 30%,var(--card2));border-color:var(--ok,#4caf7a);animation:nmBrilha .6s ease}
.nm-ops button.errada{background:color-mix(in srgb,var(--bad,#e5533d) 25%,var(--card2));border-color:var(--bad,#e5533d);animation:nmTreme .45s ease}
.nm-q.treme{animation:nmTreme .45s ease}
@keyframes nmTreme{20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
.nm-fb{min-height:24px;margin-top:10px;font-weight:600}
.nm-fb.ok{color:var(--ok,#4caf7a)}.nm-fb.no{color:var(--bad,#e5533d)}
.nm-placar{display:flex;gap:14px;align-items:center;flex-wrap:wrap;color:var(--ink2);font-size:14px}
.nm-seq{display:flex;gap:5px}
.nm-seq i{width:14px;height:14px;border-radius:50%;border:1px solid var(--nmc);display:block;transition:background .3s,transform .3s}
.nm-seq i.on{background:var(--nmc);transform:scale(1.15)}
.nm-esc input{font-size:20px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);width:min(420px,100%)}
.nm-selo{display:inline-block;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--nmc) 25%,transparent);color:var(--ink);font-size:13px;font-weight:700;animation:nmPop .5s ease both}
.nm-cred{font-size:13px;color:var(--ink3);margin-top:26px;max-width:900px}
@media (max-width:1100px){.nm-tab{grid-template-columns:1fr}.nm-ficha{position:static}}
@media (prefers-reduced-motion:reduce){.nm *,.nm{animation:none !important;transition:none !important}}
`;
  /* gerador com semente (mulberry32), para o teste repetir o mesmo sorteio */
  const gera = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ETAPAS = [["tijolos", "Os tijolos"], ["teen", "11 a 19"], ["dezenas", "As dezenas"], ["juntar", "Juntando"], ["tabuleiro", "Tabuleiro 1–100"], ["treino", "Treino"]];
  const FAIXAS = { "10": [1, 10], "20": [1, 20], "100": [1, 100] };
  const HERO = [1, 2, 3, 5, 7, 10, 11, 15, 20, 23, 40, 47, 58, 72, 90, 99, 100];

  window.NUMMOTOR = function (L) {
    return function pagina(el, F) {
      if (!document.getElementById("nm-css")) { const s = document.createElement("style"); s.id = "nm-css"; s.textContent = CSS; document.head.appendChild(s); }
      document.body.classList.add("pg-ferramenta");
      if (!L.pronto()) { el.innerHTML = `<p>Os dados dos números deste idioma não carregaram.</p>`; return; }
      const K = L.pre + ":numeros";
      let cfg = {}; try { cfg = JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) { cfg = {}; }
      if (typeof cfg !== "object" || Array.isArray(cfg)) cfg = {};
      const salva = () => { try { localStorage.setItem(K, JSON.stringify(cfg)); } catch (e) {} };
      const st = {
        etapa: ETAPAS.some((x) => x[0] === cfg.etapa) ? cfg.etapa : "tijolos", sel: 47, dz: 40, un: 7,
        modo: "nw", faixa: FAIXAS[cfg.faixa] ? cfg.faixa : "100", rng: gera((Date.now() % 100000) + 11),
        q: null, feitas: 0, certas: 0, seq: 0, respondida: false,
      };
      const P = (n) => L.palavra(n);
      const temVoz = () => { try { return !!L.temVoz(); } catch (e) { return false; } };

      el.innerHTML = `<div class="nm" style="--nmc:var(${L.cor})">
        <div class="nm-hero"><div class="nm-flut" aria-hidden="true">${(L.flutua || []).map((t, i) => `<span style="left:${(i * 37) % 92 + 2}%;top:${(i * 53) % 78 + 6}%;--fz:${16 + (i * 7) % 22}px;--dur:${9 + (i % 5) * 2}s;--dl:-${i * 0.7}s">${esc(t)}</span>`).join("")}</div>
          <div class="nm-hero-txt"><h1>${L.titulo}</h1><p>${L.subtitulo}</p></div>
          <div class="nm-cont" aria-live="off"><div class="nm-cont-n" data-v="hn">1</div><div class="nm-cont-w" data-v="hw"></div><div class="nm-cont-s" data-v="hs"></div></div></div>
        <nav class="nm-passos" aria-label="Etapas do capítulo">${ETAPAS.map((e, i) => `<button type="button" data-etapa="${e[0]}"><b>${i + 1}</b>${e[1]}</button>`).join("")}</nav>
        <div data-v="etapa"></div>
        <p class="nm-voz" data-v="semvoz" style="color:var(--warn,#e0a64e);font-size:14px"></p>
        <p class="nm-cred">${L.creditos} <a href="#/creditos">Créditos e licenças</a>.</p></div>`;
      const q = (s) => el.querySelector(s);
      const aviso = (t) => { const a = q("[data-v=semvoz]"); if (a) a.textContent = t || ""; };
      const fala = (n) => { const ok = L.fala(P(n).voz); aviso(ok ? "" : L.avisoSemVoz); return ok; };

      /* ---------- heroi: o contador que troca sozinho ---------- */
      let hi = 0;
      const heroi = () => { const n = HERO[hi % HERO.length], p = P(n); hi++;
        const a = q("[data-v=hn]"), b = q("[data-v=hw]"), c = q("[data-v=hs]"); if (!a) return;
        a.textContent = n; b.innerHTML = p.html; c.innerHTML = p.sub || "";
        [a, b, c].forEach((x) => { x.classList.remove("nm-troca"); void x.offsetWidth; x.classList.add("nm-troca"); }); };
      heroi(); const tHero = setInterval(heroi, 1700);

      /* ---------- pedaços comuns ---------- */
      const card = (n, i, opt) => { const p = P(n), hl = opt && opt.realce ? L.realce(n) : p.html, foge = opt && opt.realce && L.foge && L.foge(n);
        return `<button type="button" class="nm-card" data-n="${n}" style="--i:${i}">${foge ? `<span class="nm-foge">foge</span>` : ""}<div class="d">${n}</div><div class="w">${hl}</div>${p.sub ? `<div class="s">${p.sub}</div>` : ""}</button>`; };
      const montagem = (n) => { const B = L.blocos(n), p = P(n); let d = 0, h = "";
        B.forEach((b) => { if (b.op) { h += `<span class="nm-op" style="--dl:${d}s">${esc(b.op)}</span>`; } else { h += `<div class="nm-bloco" style="--dl:${d}s"><div class="v">${b.v}</div><div class="w">${b.html}</div>${b.sub ? `<div class="s">${b.sub}</div>` : ""}</div>`; } d += 0.22; });
        if (B.filter((b) => !b.op).length > 1) h += `<span class="nm-op" style="--dl:${d}s">=</span><div class="nm-res" style="--dl:${d + 0.15}s"><div class="w">${p.html}</div>${p.sub ? `<div class="s">${p.sub}</div>` : ""}</div>`;
        return `<div class="nm-mont" data-v="mont" data-n="${n}">${h}</div>`; };
      const ficha = (n) => { const p = P(n);
        return `<div class="nm-ficha" data-v="ficha" data-n="${n}"><div class="nm-f-n">${n}</div><div class="nm-f-w">${p.html}</div>${p.sub ? `<div class="nm-f-s">${p.sub}</div>` : ""}
          ${montagem(n)}<div class="nm-f-de">${L.deTxt(n)}</div>${L.extra ? `<div class="nm-f-x">${L.extra(n) || ""}</div>` : ""}
          <div class="bts" style="margin-top:10px"><button class="bt" type="button" data-v="ouvirF">ouvir 🔊</button></div></div>`; };
      const ligaCards = (raiz) => raiz.querySelectorAll(".nm-card").forEach((b) => b.addEventListener("click", () => {
        const n = +b.dataset.n; b.classList.remove("toca"); void b.offsetWidth; b.classList.add("toca"); fala(n);
        const box = q("[data-v=det]"); if (box) { box.innerHTML = ficha(n); ligaFicha(box); } }));
      const ligaFicha = (raiz) => { const b = raiz.querySelector("[data-v=ouvirF]"); if (b) b.addEventListener("click", () => fala(+raiz.querySelector("[data-v=ficha]").dataset.n)); };

      /* ---------- etapas ---------- */
      const lista = (a, b, passo) => { const o = []; for (let n = a; n <= b; n += passo || 1) o.push(n); return o; };
      const proxBt = (i) => i < ETAPAS.length - 1 ? `<div class="bts" style="margin-top:16px"><button class="bt" type="button" data-prox="${ETAPAS[i + 1][0]}">Próxima etapa: ${ETAPAS[i + 1][1]} →</button></div>` : "";
      function desenha() {
        const box = q("[data-v=etapa]"), i = ETAPAS.findIndex((e) => e[0] === st.etapa);
        el.querySelectorAll("[data-etapa]").forEach((b) => b.setAttribute("aria-current", b.dataset.etapa === st.etapa ? "step" : "false"));
        let h = "";
        if (st.etapa === "tijolos") h = `<div class="nm-intro">${L.textos.tijolos}</div><div class="nm-cards">${lista(1, 10).map((n, k) => card(n, k)).join("")}</div><div data-v="det"></div>`;
        else if (st.etapa === "teen") h = `<div class="nm-intro">${L.textos.teen}</div><div class="nm-cards">${lista(11, 19).map((n, k) => card(n, k, { realce: true })).join("")}</div><div class="nm-regra">${L.regras.teen()}</div><div data-v="det"></div>`;
        else if (st.etapa === "dezenas") h = `<div class="nm-intro">${L.textos.dezenas}</div><div class="nm-cards">${lista(10, 100, 10).map((n, k) => card(n, k, { realce: true })).join("")}</div><div class="nm-regra">${L.regras.dezenas()}</div><div data-v="det"></div>`;
        else if (st.etapa === "juntar") h = `<div class="nm-intro">${L.textos.juntar}</div>
          <div class="cartao"><div class="nm-escolhe" data-v="edz"><small>dezena</small>${lista(20, 90, 10).map((d) => `<button class="bt peq" type="button" data-dz="${d}">${d}</button>`).join("")}</div>
          <div class="nm-escolhe" data-v="eun"><small>unidade</small>${lista(0, 9).map((u) => `<button class="bt peq" type="button" data-un="${u}">${u === 0 ? "—" : u}</button>`).join("")}</div>
          <div data-v="jmont"></div><div class="bts"><button class="bt" type="button" data-v="sorteia">sortear outro 🎲</button><button class="bt" type="button" data-v="ouvirJ">ouvir 🔊</button></div></div>
          <div class="nm-regra">${L.regras.juntar()}</div>`;
        else if (st.etapa === "tabuleiro") h = `<div class="nm-intro">${L.textos.tabuleiro}</div><div class="nm-tab"><div class="nm-grade" role="group" aria-label="números de 1 a 100">${lista(1, 100).map((n) => `<button type="button" class="nm-cel" data-cel="${n}" style="--i:${n};--t:${Math.floor((n - 1) / 10)}" aria-pressed="${n === st.sel}" title="${esc(P(n).txt)}">${n}</button>`).join("")}</div><div data-v="tfi">${ficha(st.sel)}</div></div>`;
        else h = treinoHtml();
        box.innerHTML = `<div class="nm-etapa">${h}${proxBt(i)}</div>`;
        ligaCards(box); const d = box.querySelector("[data-v=tfi]"); if (d) ligaFicha(d);
        box.querySelectorAll("[data-prox]").forEach((b) => b.addEventListener("click", () => irPara(b.dataset.prox)));
        if (st.etapa === "juntar") ligaJuntar(box);
        if (st.etapa === "tabuleiro") box.querySelectorAll("[data-cel]").forEach((b) => b.addEventListener("click", () => { st.sel = +b.dataset.cel; box.querySelectorAll("[data-cel]").forEach((c) => c.setAttribute("aria-pressed", String(+c.dataset.cel === st.sel))); const f = box.querySelector("[data-v=tfi]"); f.innerHTML = ficha(st.sel); ligaFicha(f); fala(st.sel); }));
        if (st.etapa === "treino") ligaTreino(box);
      }
      function irPara(e) { st.etapa = e; cfg.etapa = e; salva(); desenha(); try { q(".nm-passos").scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (x) {} }
      el.querySelectorAll("[data-etapa]").forEach((b) => b.addEventListener("click", () => irPara(b.dataset.etapa)));

      /* ---------- juntar ---------- */
      function ligaJuntar(box) {
        const pinta = () => { const n = st.dz + st.un;
          box.querySelectorAll("[data-dz]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.dz === st.dz)));
          box.querySelectorAll("[data-un]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.un === st.un)));
          box.querySelector("[data-v=jmont]").innerHTML = `<div style="text-align:center;font:800 40px var(--f-text,Inter),sans-serif;color:var(--nmc)" class="nm-troca">${n}</div>${montagem(n)}`; };
        box.querySelectorAll("[data-dz]").forEach((b) => b.addEventListener("click", () => { st.dz = +b.dataset.dz; pinta(); }));
        box.querySelectorAll("[data-un]").forEach((b) => b.addEventListener("click", () => { st.un = +b.dataset.un; pinta(); }));
        box.querySelector("[data-v=sorteia]").addEventListener("click", () => { st.dz = 20 + 10 * Math.floor(st.rng() * 8); st.un = 1 + Math.floor(st.rng() * 9); pinta(); fala(st.dz + st.un); });
        box.querySelector("[data-v=ouvirJ]").addEventListener("click", () => fala(st.dz + st.un));
        pinta();
      }

      /* ---------- treino ---------- */
      const MODOS = [["nw", "número → palavra"], ["wn", "palavra → número"], ["ouvir", "ouvir → número"], ["esc", "escrever"], ["chefao", "chefão 👑"]];
      function treinoHtml() {
        const v = temVoz();
        return `<div class="nm-treino"><div class="nm-intro">${L.textos.treino}</div>
          <div class="nm-escolhe"><small>modo</small>${MODOS.map((m) => `<button class="bt peq" type="button" data-modo="${m[0]}" aria-pressed="${st.modo === m[0]}" ${m[0] === "ouvir" && !v ? "disabled title=\"sem voz deste idioma no navegador\"" : ""}>${m[1]}</button>`).join("")}</div>
          <div class="nm-escolhe" ${st.modo === "chefao" ? 'style="display:none"' : ""}><small>números</small>${Object.keys(FAIXAS).map((f) => `<button class="bt peq" type="button" data-faixa="${f}" aria-pressed="${st.faixa === f}">1 a ${f}</button>`).join("")}</div>
          ${!v ? `<p style="font-size:13px;color:var(--ink2)">${L.avisoSemVoz}</p>` : ""}
          <div class="nm-q" data-v="q"></div>
          <div class="nm-placar" data-v="placar"></div></div>`;
      }
      const faixa = () => st.modo === "chefao" ? [1, 100] : FAIXAS[st.faixa];
      const sorteiaN = () => { const [a, b] = faixa(); let n; do { n = a + Math.floor(st.rng() * (b - a + 1)); } while (st.q && n === st.q.n && b > a); return n; };
      const vizinhos = (n) => { const [a, b] = faixa(), c = [n + 1, n - 1, n + 10, n - 10, n + 11, n - 9, n + 9, n - 11, n + 2, n - 2];
        if (n >= 10 && n < 100 && n % 10) c.unshift(+String(n).split("").reverse().join(""));
        const ok = [], usados = new Set([n]), pals = new Set([P(n).txt]);
        const poe = (k) => { if (k >= a && k <= b && !usados.has(k) && !pals.has(P(k).txt)) { usados.add(k); pals.add(P(k).txt); ok.push(k); } };
        c.forEach(poe); let t = 0; while (ok.length < 3 && t++ < 400) poe(a + Math.floor(st.rng() * (b - a + 1)));
        return ok.slice(0, 3); };
      function nova() {
        let modo = st.modo;
        if (modo === "chefao") { const ms = ["nw", "wn", "esc"].concat(temVoz() ? ["ouvir"] : []); modo = ms[Math.floor(st.rng() * ms.length)]; }
        if (modo === "ouvir" && !temVoz()) modo = "wn";
        const n = sorteiaN(), viz = vizinhos(n), ops = viz.concat([n]);
        for (let i = ops.length - 1; i > 0; i--) { const j = Math.floor(st.rng() * (i + 1)); [ops[i], ops[j]] = [ops[j], ops[i]]; }
        st.q = { n, modo, ops: modo === "esc" ? null : ops }; st.respondida = false; pintaQ();
        if (modo === "ouvir") fala(n);
      }
      function pintaQ() {
        const box = q("[data-v=q]"); if (!box) return; const x = st.q, p = P(x.n);
        let top = "";
        if (x.modo === "nw" || x.modo === "esc") top = `<div class="sub">${x.modo === "esc" ? L.escrever.pede : "Qual é a palavra deste número?"}</div><div class="grande nm-troca">${x.n}</div>`;
        else if (x.modo === "wn") top = `<div class="sub">Que número é este?</div><div class="pal nm-troca">${p.html}</div>${p.sub && L.subNoTreino ? `<div class="sub">${p.sub}</div>` : ""}`;
        else top = `<div class="sub">Ouça e escolha o número.</div><div class="bts" style="justify-content:center;margin-top:8px"><button class="bt" type="button" data-v="deNovo">ouvir de novo 🔊</button></div>`;
        let meio = "";
        if (x.modo === "esc") meio = `<div class="nm-esc" style="margin-top:12px"><input type="text" data-v="resp" autocomplete="off" spellcheck="false" lang="${L.lang}" placeholder="${esc(L.escrever.ph)}" aria-label="resposta"><div data-v="dig" style="font-size:13px;color:var(--ink2);min-height:18px;margin-top:4px"></div>${L.escrever.teclado ? L.escrever.teclado.html(F) : ""}<div class="bts" style="justify-content:center"><button class="bt" type="button" data-v="conf">conferir</button></div></div>`;
        else meio = `<div class="nm-ops">${x.ops.map((k) => `<button type="button" data-op="${k}">${x.modo === "nw" ? (L.opHtml ? L.opHtml(k) : P(k).html) : k}</button>`).join("")}</div>`;
        box.innerHTML = `${top}${meio}<div class="nm-fb" data-v="fb" aria-live="polite"></div><div data-v="depois"></div>`;
        box.querySelectorAll("[data-op]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.op)));
        const dn = box.querySelector("[data-v=deNovo]"); if (dn) dn.addEventListener("click", () => fala(x.n));
        const inp = box.querySelector("[data-v=resp]");
        if (inp) { inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (st.respondida) nova(); else responde(inp.value); } });
          inp.addEventListener("input", () => { if (L.escrever.aoDigitar) L.escrever.aoDigitar(inp.value, box.querySelector("[data-v=dig]")); });
          box.querySelector("[data-v=conf]").addEventListener("click", () => responde(inp.value));
          if (L.escrever.teclado) L.escrever.teclado.liga(box, inp, F); try { inp.focus({ preventScroll: true }); } catch (e) {} }
        pintaPlacar();
      }
      function pintaPlacar() {
        const b = q("[data-v=placar]"); if (!b) return;
        const selo = cfg.chefao ? `<span class="nm-selo">👑 chefão vencido em ${esc(cfg.chefao)}</span>` : "";
        b.innerHTML = st.modo === "chefao"
          ? `<span>10 seguidas sem errar:</span><span class="nm-seq">${Array.from({ length: 10 }, (_, i) => `<i class="${i < st.seq ? "on" : ""}"></i>`).join("")}</span><span>${st.seq}/10</span>${selo}`
          : `<span>nesta sessão: <b>${st.certas}</b> de <b>${st.feitas}</b></span>${selo}`;
      }
      function responde(v) {
        if (st.respondida || !st.q) return null; const x = st.q, box = q("[data-v=q]"); st.respondida = true;
        let certo;
        if (x.modo === "esc") { const t = L.escrever.norm(v); certo = !!t && P(x.n).aceita.some((a) => L.escrever.norm(a) === t); }
        else certo = +v === x.n;
        st.feitas++; if (certo) { st.certas++; st.seq++; } else st.seq = 0;
        if (box) {
          box.querySelectorAll("[data-op]").forEach((b) => { b.disabled = true; if (+b.dataset.op === x.n) b.classList.add("certa"); else if (+b.dataset.op === +v && !certo) b.classList.add("errada"); });
          const inp = box.querySelector("[data-v=resp]"); if (inp) inp.readOnly = true;
          if (!certo) { box.classList.remove("treme"); void box.offsetWidth; box.classList.add("treme"); }
          const fb = box.querySelector("[data-v=fb]"), p = P(x.n);
          fb.className = "nm-fb " + (certo ? "ok" : "no");
          fb.innerHTML = certo ? `Certo! ${x.n} = ${p.html}` : `Não foi dessa vez. ${x.n} = ${p.html}${p.sub ? ` <span style="color:var(--ink2);font-weight:400">(${p.sub})</span>` : ""}`;
          const venceu = st.modo === "chefao" && st.seq >= 10;
          box.querySelector("[data-v=depois]").innerHTML = `${certo ? "" : montagem(x.n)}${venceu ? `<p class="nm-selo" style="font-size:16px;margin-top:10px">👑 Chefão vencido: 10 seguidas!</p>` : ""}<div class="bts" style="justify-content:center;margin-top:10px"><button class="bt" type="button" data-v="prox">${venceu ? "de novo" : "próxima →"}</button></div>`;
          box.querySelector("[data-v=prox]").addEventListener("click", () => { if (venceu) st.seq = 0; nova(); });
          if (venceu) { const d = new Date(); cfg.chefao = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`; salva();
            try { const r = box.getBoundingClientRect(); if (window.JARVIS && JARVIS.confete) JARVIS.confete(r.left + r.width / 2, Math.max(60, r.top + 30)); } catch (e) {} }
        }
        pintaPlacar(); return certo;
      }
      function ligaTreino(box) {
        box.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; st.modo = b.dataset.modo; st.seq = 0; desenha(); }));
        box.querySelectorAll("[data-faixa]").forEach((b) => b.addEventListener("click", () => { st.faixa = b.dataset.faixa; cfg.faixa = st.faixa; salva(); desenha(); }));
        nova();
      }

      desenha();
      window[L.global] = {
        estado: () => ({ etapa: st.etapa, sel: st.sel, dz: st.dz, un: st.un, modo: st.modo, faixa: st.faixa, q: st.q ? { n: st.q.n, modo: st.q.modo, ops: st.q.ops && st.q.ops.slice() } : null, feitas: st.feitas, certas: st.certas, seq: st.seq, respondida: st.respondida, chefao: cfg.chefao || null }),
        etapa: (e) => irPara(e), semente: (n) => { st.rng = gera(n); st.q = null; if (st.etapa === "treino") nova(); },
        modo: (m) => { st.modo = m; st.seq = 0; if (st.etapa === "treino") desenha(); }, faixa: (f) => { st.faixa = f; if (st.etapa === "treino") desenha(); },
        nova: () => nova(), responde: (v) => responde(v), palavra: (n) => P(n), blocos: (n) => L.blocos(n),
      };
      F.aoSair(() => { clearInterval(tHero); document.body.classList.remove("pg-ferramenta"); delete window[L.global]; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} });
    };
  };
})();
