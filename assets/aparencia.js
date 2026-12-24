/* Aparência do site (α 8.5, ideias 22, 23, 26 e 27 do autor). Fica no painel "Personalizar" da engrenagem da tela inicial
   (parte "aparencia" de engrenagem em assets/acesso-config.js) e vale para o site inteiro.
   - Paleta (22): cores de fundo, cartão, linha, texto e destaque do tema ESCURO. O tema claro (engrenagem do topo) continua
     como está e, enquanto ele estiver ligado, a paleta não muda nada (as cores das matérias foram escolhidas para cada tema).
   - Fonte (23): Inter (padrão), Lora (serifada) ou Atkinson Hyperlegible (feita para leitura fácil). As três estão no próprio
     site, com licença OFL 1.1 em assets/fonts/. Devanágari, japonês e cirílico continuam com as fontes de sempre.
   - Tamanho do texto (23): 90 %, 100 %, 112 % ou 125 % do texto corrido dos temas (títulos e componentes não mudam).
   - Sons de clique (26): DESLIGADOS de começo. Som curto feito na hora pelo navegador (Web Audio, nenhum arquivo de som);
     um "plim" quando sai confete. O som nunca foi ouvido por quem escreveu isto (o navegador de teste não toca som).
   - Cursor (27): normal, anel (um círculo que segue o mouse e cresce em cima do que é clicável) ou rastro (pontinhos que
     somem). O cursor do sistema continua aparecendo. Sem efeito com toque e com "reduzir movimento".
   Salvo em jarvis:aparencia = { paleta, fonte, tam, som, cursor }. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const K = "jarvis:aparencia";
  const PALETAS = [
    { id: "padrao", nome: "Padrão", cores: ["#0d1117", "#161d28", "#7aa7ff"] },
    { id: "meianoite", nome: "Meia-noite", cores: ["#000000", "#0b0d12", "#8ab4ff"] },
    { id: "floresta", nome: "Floresta", cores: ["#0b120e", "#132019", "#6fd39a"] },
    { id: "oceano", nome: "Oceano", cores: ["#08121a", "#0f1f2c", "#4fc3e8"] },
    { id: "vinho", nome: "Vinho", cores: ["#140b12", "#22131e", "#f28bb5"] },
    { id: "grafite", nome: "Grafite", cores: ["#151515", "#202020", "#c9c9c9"] },
  ];
  const FONTES = [
    { id: "inter", nome: "Inter (padrão)" },
    { id: "lora", nome: "Lora (serifada)" },
    { id: "atkinson", nome: "Atkinson (leitura fácil)" },
  ];
  const TAMS = [0.9, 1, 1.12, 1.25];
  const CURSORES = [{ id: "normal", nome: "Normal" }, { id: "anel", nome: "Anel" }, { id: "rastro", nome: "Rastro" }];
  const PADRAO = { paleta: "padrao", fonte: "inter", tam: 1, som: false, cursor: "normal" };
  const ler = () => {
    let o = {}; try { const v = JSON.parse(localStorage.getItem(K)); if (v && typeof v === "object" && !Array.isArray(v)) o = v; } catch (e) {}
    return {
      paleta: PALETAS.some((p) => p.id === o.paleta) ? o.paleta : PADRAO.paleta,
      fonte: FONTES.some((f) => f.id === o.fonte) ? o.fonte : PADRAO.fonte,
      tam: TAMS.includes(o.tam) ? o.tam : PADRAO.tam,
      som: o.som === true,
      cursor: CURSORES.some((c) => c.id === o.cursor) ? o.cursor : PADRAO.cursor,
    };
  };
  const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = () => matchMedia("(hover: none)").matches;

  /* ---------- som ---------- */
  let ctx = null;
  const audio = () => { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ctx = new C(); } catch (e) { return null; } } if (ctx.state === "suspended") ctx.resume().catch(() => {}); return ctx; };
  const bip = (freq, dur, vol, tipo, depois) => { const a = audio(); if (!a) return false; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(freq, t); if (depois) o.frequency.exponentialRampToValueAtTime(depois, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02); J._sons = (J._sons || 0) + 1; return true; };
  const clique = (ev) => { if (!ler().som) return; const alvo = ev.target.closest && ev.target.closest("button, a[href], [role=button], .alt, summary"); if (!alvo || alvo.disabled) return; bip(660, 0.05, 0.035, "triangle", 520); };
  document.addEventListener("pointerdown", clique, true);
  J.somPlim = () => { if (!ler().som) return false; bip(880, 0.18, 0.04, "sine", 1320); setTimeout(() => bip(1320, 0.22, 0.03, "sine"), 90); return true; };
  /* confete com som: embrulha o J.confete das animações sem mexer nele */
  const embrulhaConfete = () => { if (!J.confete || J.confete._som) return; const orig = J.confete; J.confete = function () { const r = orig.apply(this, arguments); if (r !== false) J.somPlim(); return r; }; J.confete._som = true; };

  /* ---------- cursor ---------- */
  let cur = null, parar = null;
  function ligaCursor(tipo) {
    if (parar) { parar(); parar = null; }
    if (tipo === "normal" || calmo() || toque()) return;
    if (tipo === "anel") {
      cur = document.createElement("div"); cur.className = "ap-anel"; cur.setAttribute("aria-hidden", "true"); document.body.appendChild(cur);
      let x = -100, y = -100, ax = x, ay = y, raf = 0;
      const mov = (e) => { x = e.clientX; y = e.clientY; const sob = e.target.closest && e.target.closest("button, a[href], [role=button], .alt, input, select, textarea, label"); cur.classList.toggle("sobre", !!sob); };
      const passo = () => { ax += (x - ax) * 0.22; ay += (y - ay) * 0.22; cur.style.transform = `translate(${ax.toFixed(1)}px, ${ay.toFixed(1)}px)`; raf = requestAnimationFrame(passo); };
      addEventListener("pointermove", mov, { passive: true }); raf = requestAnimationFrame(passo);
      parar = () => { cancelAnimationFrame(raf); removeEventListener("pointermove", mov); cur.remove(); cur = null; };
    } else if (tipo === "rastro") {
      const cv = document.createElement("canvas"); cv.className = "ap-rastro"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv); cur = cv;
      const c = cv.getContext("2d"), pts = []; let raf = 0;
      const tam = () => { const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; c.setTransform(d, 0, 0, d, 0, 0); }; tam(); addEventListener("resize", tam);
      const cor = () => getComputedStyle(document.documentElement).getPropertyValue("--acc").trim() || "#7aa7ff";
      const mov = (e) => { pts.push({ x: e.clientX, y: e.clientY, v: 1 }); if (pts.length > 40) pts.shift(); };
      const passo = () => { c.clearRect(0, 0, innerWidth, innerHeight); const k = cor(); for (const p of pts) { p.v -= 0.045; if (p.v <= 0) continue; c.globalAlpha = p.v * 0.7; c.fillStyle = k; c.beginPath(); c.arc(p.x, p.y, 1.5 + 3 * p.v, 0, 7); c.fill(); } while (pts.length && pts[0].v <= 0) pts.shift(); raf = requestAnimationFrame(passo); };
      addEventListener("pointermove", mov, { passive: true }); raf = requestAnimationFrame(passo);
      parar = () => { cancelAnimationFrame(raf); removeEventListener("pointermove", mov); removeEventListener("resize", tam); cv.remove(); cur = null; };
    }
  }

  /* ---------- aplicar ---------- */
  function aplica() {
    const a = ler(), h = document.documentElement;
    if (a.paleta === "padrao") h.removeAttribute("data-paleta"); else h.setAttribute("data-paleta", a.paleta);
    if (a.fonte === "inter") h.removeAttribute("data-fonte"); else h.setAttribute("data-fonte", a.fonte);
    h.style.setProperty("--fs", String(a.tam));
    if (document.body) ligaCursor(a.cursor);
    embrulhaConfete();
  }
  J.aparencia = ler;
  J.poeAparencia = (campo, valor) => { const a = ler(); a[campo] = valor; try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) {} aplica(); return ler(); };
  J.APARENCIA = { PALETAS, FONTES, TAMS, CURSORES };
  aplica();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplica, { once: true });
  addEventListener("load", embrulhaConfete);

  /* ---------- seção do painel "Personalizar" ---------- */
  J.aparenciaPainel = (painel) => {
    if (!painel || (window.ACESSO && !window.ACESSO.engrenagem("aparencia"))) return;
    const a = ler(), sec = document.createElement("details"); sec.className = "jv-painel-cat ap-sec"; /* fechada de começo: o resto do painel (figura e adesivos) fica onde sempre esteve */
    const pct = (t) => Math.round(t * 100) + " %";
    sec.innerHTML = `<summary class="jv-painel-tit">Aparência do site <span class="ap-resumo"></span></summary>
      <div class="ap-rot">Paleta do tema escuro</div><div class="ap-paletas" role="group" aria-label="Paleta">${PALETAS.map((p) => `<button type="button" class="ap-pal" data-ap="paleta" data-v="${p.id}" aria-pressed="${a.paleta === p.id}" title="${p.nome}"><span style="background:${p.cores[0]}"></span><span style="background:${p.cores[1]}"></span><span style="background:${p.cores[2]}"></span><b>${p.nome}</b></button>`).join("")}</div>
      <p class="ap-nota" data-claro hidden>Com o tema claro ligado a paleta não muda nada.</p>
      <div class="ap-rot">Fonte</div><div class="ap-ops" role="group" aria-label="Fonte">${FONTES.map((f) => `<button type="button" class="bt peq ap-fonte-${f.id}" data-ap="fonte" data-v="${f.id}" aria-pressed="${a.fonte === f.id}">${f.nome}</button>`).join("")}</div>
      <div class="ap-rot">Tamanho do texto dos temas</div><div class="ap-ops" role="group" aria-label="Tamanho do texto">${TAMS.map((t) => `<button type="button" class="bt peq" data-ap="tam" data-v="${t}" aria-pressed="${a.tam === t}">${pct(t)}</button>`).join("")}</div>
      <div class="ap-rot">Cursor</div><div class="ap-ops" role="group" aria-label="Cursor">${CURSORES.map((c) => `<button type="button" class="bt peq" data-ap="cursor" data-v="${c.id}" aria-pressed="${a.cursor === c.id}">${c.nome}</button>`).join("")}</div>
      <p class="ap-nota" data-sem-cursor hidden>Com "reduzir movimento" ou tela de toque, o cursor fica o normal.</p>
      <label class="jv-painel-linha ap-som"><input type="checkbox" data-ap="som"${a.som ? " checked" : ""}> sons de clique</label>${J.natal && J.natal.epoca() ? `<label class="jv-painel-linha ap-natal"><input type="checkbox" data-natal${J.natal.desligado() ? "" : " checked"}> enfeites de Natal na tela inicial (até 6 de janeiro)</label>` : ""}`;
    const cab = painel.querySelector(".jv-painel-cab"); cab.after(sec);
    const pinta = () => { const b = ler(); sec.querySelector(".ap-resumo").textContent = "· " + [PALETAS.find((x) => x.id === b.paleta).nome, FONTES.find((x) => x.id === b.fonte).nome.replace(/ \(.*$/, ""), pct(b.tam)].join(", "); sec.querySelectorAll("button[data-ap]").forEach((x) => x.setAttribute("aria-pressed", String(String(b[x.dataset.ap]) === x.dataset.v))); sec.querySelector("[data-claro]").hidden = document.documentElement.dataset.tema !== "claro"; sec.querySelector("[data-sem-cursor]").hidden = !(calmo() || toque()); };
    sec.querySelectorAll("button[data-ap]").forEach((b) => b.addEventListener("click", () => { const c = b.dataset.ap; J.poeAparencia(c, c === "tam" ? +b.dataset.v : b.dataset.v); pinta(); }));
    { const n = sec.querySelector("input[data-natal]"); if (n) n.addEventListener("change", (e) => J.natal.poe(e.target.checked)); }
    sec.querySelector("input[data-ap=som]").addEventListener("change", (e) => { J.poeAparencia("som", e.target.checked); if (e.target.checked) J.somPlim(); });
    pinta();
  };
})();
