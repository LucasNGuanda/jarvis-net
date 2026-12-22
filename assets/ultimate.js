/* Modo Ultimate (22/12/2026, pedido do autor, com fotos de inspiração: "a atualização mais audaciosa ... somente disponível para o
   usuário ADM ... fica bem no lugar onde eu coloquei a foto [ao lado do botão do perfil] ... quando ativa faz uma mega animação ...
   essa coisa amarela vai ficar rodando; quando clicar nela no meio ela vai soltar os raios azuis e vai cada coisa para um lado ... o
   Jarvis amarelão fica no meio e embaixo dele o negócio de perguntar ... para sair é só clicar 'sair do modo Ultimate', que vai ficar no
   mesmo lugar ... tudo mais interativo e responsivo ao mouse").
   - SÓ DO ADM, fixo no motor de acesso (ACESSO.ultimate = ACESSO.adm), de propósito fora do acesso-config.js: nenhum código libera.
   - Desenho original do site (esfera holográfica de partículas e arame, anéis, raios), feito na hora num canvas: nenhuma imagem.
   - Entrada: animação de ~6 s, pulável (botão "pular" e Esc); com "reduzir movimento", vai direto ao fim e nada gira.
   - Ligado fica salvo em jarvis:ultimate; ao voltar à tela inicial (ou recarregar), o modo volta sem a animação longa.
   - Os painéis levam às matérias que o ADM abre; os números deles e dos cantos são dados reais do navegador (temas feitos, dias
     estudados, relógio), nada inventado.
   - A busca de baixo é a mesma busca do Jarvis da tela inicial (J.busca.monta). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const CH = "jarvis:ultimate";
  const pode = () => !!(window.ACESSO && window.ACESSO.ultimate && window.ACESSO.ultimate());
  const ligado = () => { try { return localStorage.getItem(CH) === "1"; } catch (e) { return false; } };
  const grava = (v) => { try { if (v) localStorage.setItem(CH, "1"); else localStorage.removeItem(CH); } catch (e) {} };
  const calmo = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const naHome = () => { const h = location.hash.replace(/^#\/?/, "").split("/")[0]; return h === "" || h === "home"; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3), lerp = (a, b, t) => a + (b - a) * t;
  const OURO = [255, 196, 92], AZUL = [96, 196, 255], esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const INTRO = 6.2;
  /* gerador com semente (para o teste) */
  let semente = 1; const R = () => { semente = (semente * 1664525 + 1013904223) >>> 0; return semente / 4294967296; };

  /* ---------- configuração do modo (jarvis:ultimate-cfg): nome falado, voz, cidade do clima, sons, música ----------
     O nome que a voz fala é digitado pelo ADM e fica só neste navegador (nenhum nome no código do site). */
  const CFG = "jarvis:ultimate-cfg", CLIMA = "jarvis:ultimate-clima";
  const cfg = () => { let o = {}; try { o = JSON.parse(localStorage.getItem(CFG)) || {}; } catch (e) {} if (typeof o !== "object" || !o) o = {};
    const c = o.cidade && typeof o.cidade === "object" && isFinite(o.cidade.lat) && isFinite(o.cidade.lon) && typeof o.cidade.n === "string" ? { n: o.cidade.n.slice(0, 60), lat: +o.cidade.lat, lon: +o.cidade.lon } : null;
    return { nome: typeof o.nome === "string" ? o.nome.slice(0, 24) : "", voz: o.voz !== false, sons: o.sons === true, cidade: c, musica: typeof o.musica === "string" ? o.musica : "" }; };
  const poeCfg = (patch) => { const n = Object.assign(cfg(), patch); try { localStorage.setItem(CFG, JSON.stringify(n)); } catch (e) {} return n; };
  /* Spotify: só links de open.spotify.com dos tipos que a documentação de "Embeds" lista; nada mais vai para o iframe */
  const spotify = (url) => { const m = String(url || "").trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}(?:-[a-zA-Z]{2})?\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]{10,40})(?:[/?#].*)?$/); return m ? { tipo: m[1], id: m[2], src: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0` } : null; };
  /* clima de verdade: Open-Meteo (uso pessoal não comercial, sem chave; dados CC BY 4.0, com link ao lado). Guardado 30 min. */
  async function clima(forcar) { const c = cfg().cidade; if (!c) return null; let cache = null; try { cache = JSON.parse(localStorage.getItem(CLIMA)); } catch (e) {}
    if (!forcar && cache && cache.lat === c.lat && cache.lon === c.lon && Date.now() - cache.em < 30 * 60 * 1000) return cache;
    try { const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`); if (!r.ok) return null; const j = await r.json();
      const v = { lat: c.lat, lon: c.lon, cidade: c.n, agora: j.current && j.current.temperature_2m, max: j.daily && j.daily.temperature_2m_max && j.daily.temperature_2m_max[0], min: j.daily && j.daily.temperature_2m_min && j.daily.temperature_2m_min[0], chuva: j.daily && j.daily.precipitation_probability_max ? j.daily.precipitation_probability_max[0] : null, em: Date.now() };
      if (![v.agora, v.max, v.min].every((x) => typeof x === "number" && isFinite(x))) return null; try { localStorage.setItem(CLIMA, JSON.stringify(v)); } catch (e) {} return v; } catch (e) { return null; } }
  async function procuraCidade(nome) { try { const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nome)}&count=1&language=pt`); if (!r.ok) return null; const j = await r.json(), x = j.results && j.results[0]; return x ? { n: [x.name, x.admin1, x.country].filter(Boolean).join(", ").slice(0, 60), lat: +x.latitude, lon: +x.longitude } : null; } catch (e) { return null; } }
  const graus = (x) => Math.round(x) + (Math.round(x) === 1 || Math.round(x) === -1 ? " grau" : " graus");
  /* as frases (uma sorteada a cada entrada, sempre depois de "Bem-vindo de volta, <nome>."); o clima só entra se veio da fonte */
  function frases(cl, D) { const d = new Date(), sem = d.toLocaleDateString("pt-BR", { weekday: "long" }), dia = d.getDate(), mes = d.toLocaleDateString("pt-BR", { month: "long" }), h = d.getHours(), mi = d.getMinutes();
    const tc = cl ? `Agora faz ${graus(cl.agora)} em ${cl.cidade.split(",")[0]}, com máxima de ${graus(cl.max)} e mínima de ${graus(cl.min)}${typeof cl.chuva === "number" ? `, e ${cl.chuva}% de chance de chuva` : ""}.` : "";
    const quente = cl && cl.max >= 30 ? " Hoje está quente: beba água." : cl && cl.max <= 15 ? " Hoje está frio: um casaco vai bem." : "";
    const L = [`Quais são os planos para hoje?`, `Hoje é ${sem}, ${dia} de ${mes}. ${tc}${quente} Quais são os planos para hoje?`, `São ${h} ${h === 1 ? "hora" : "horas"}${mi ? ` e ${mi} ${mi === 1 ? "minuto" : "minutos"}` : ""}. ${tc || "Todos os sistemas prontos."} No que vamos trabalhar?`,
      `${tc ? tc + " " : ""}Você já marcou ${D.feitos} ${D.feitos === 1 ? "tema feito" : "temas feitos"} e estudou em ${D.dias} ${D.dias === 1 ? "dia" : "dias"}. Vamos continuar?`, `Sistemas prontos. Hoje é ${dia} de ${mes}.${quente || (tc ? " " + tc : "")} O que vamos estudar agora?`];
    return L.map((x) => x.replace(/\s+/g, " ").trim()); }
  function vozPt() { const vs = window.speechSynthesis ? speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang)) : []; const boa = (v) => /natural|online|neural|google/i.test(v.name); return vs.sort((a, b) => (boa(b) - boa(a)) || (/BR/i.test(b.lang) - /BR/i.test(a.lang)))[0] || null; }
  /* fala (se houver voz em português) e mostra a legenda; sem voz, só a legenda. Sem nenhuma interação ainda na página (recarregou), espera o primeiro clique. */
  function fala(txt) { if (!U) return; const leg = U.ov.querySelector(".ult-fala"); leg.textContent = ""; leg.classList.add("on"); let k = 0; clearInterval(U.digita); U.digita = setInterval(() => { if (!U) return; k += 2; leg.textContent = txt.slice(0, k); if (k >= txt.length) clearInterval(U.digita); }, 28);
    U.falou = txt; U.ov.classList.add("ult-falando"); clearTimeout(U.tiraFala); U.tiraFala = setTimeout(() => { if (U) { U.ov.classList.remove("ult-falando"); leg.classList.remove("on"); } }, 4000 + txt.length * 65); if (!cfg().voz || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const vai = () => { const v = vozPt(); if (!v) { U && (U.semVoz = true); return; } try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); try { u.voice = v; } catch (x) {} u.lang = v.lang; u.rate = 1.02; u.pitch = 0.92; speechSynthesis.speak(u); if (U) U.vozUsada = v.name; } catch (e) {} };
    const ativo = !navigator.userActivation || navigator.userActivation.hasBeenActive; if (ativo) { if (speechSynthesis.getVoices().length) vai(); else speechSynthesis.addEventListener("voiceschanged", vai, { once: true }); }
    else { const um = () => { document.removeEventListener("pointerdown", um, true); document.removeEventListener("keydown", um, true); vai(); }; document.addEventListener("pointerdown", um, true); document.addEventListener("keydown", um, true); } }
  async function saudacao() { if (!U) return; const c = cfg(), nome = c.nome || U.nome, cl = await clima(false); if (!U) return; U.clima = cl; pintaClima();
    const L = frases(cl, dadosReais()), i = typeof J._ultFrase === "number" ? J._ultFrase : (Math.random() * L.length) | 0; U.frase = i; fala(`Bem-vindo de volta, ${nome}. ${L[i]}`); }
  function pintaClima() { if (!U) return; const b = U.ov.querySelector(".ult-clima"), cl = U.clima; b.hidden = !cl; if (!cl) return; b.querySelector("b").textContent = graus(cl.agora); b.querySelector("span").textContent = `${cl.cidade.split(",")[0]} · máx. ${Math.round(cl.max)}° · mín. ${Math.round(cl.min)}°${typeof cl.chuva === "number" ? ` · chuva ${cl.chuva}%` : ""}`; }
  /* sons (desligados de começo): feitos na hora pelo Web Audio, sem arquivo. Nunca ouvidos por quem escreveu isto. */
  let AC = null; const ac = () => { if (!cfg().sons) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; } catch (e) { return null; } };
  const SONS = { n: 0 };
  function somLiga() { const a = ac(); if (!a) return; SONS.n++; const t = a.currentTime, o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(); o.type = "sawtooth"; o2.type = "sine"; o.frequency.setValueAtTime(40, t); o.frequency.exponentialRampToValueAtTime(110, t + 3.4); o2.frequency.setValueAtTime(80, t); o2.frequency.exponentialRampToValueAtTime(440, t + 3.5);
    f.type = "lowpass"; f.frequency.setValueAtTime(200, t); f.frequency.exponentialRampToValueAtTime(2400, t + 3.5); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 3.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.4); o.connect(f); o2.connect(f); f.connect(g); g.connect(a.destination); o.start(t); o2.start(t); o.stop(t + 4.5); o2.stop(t + 4.5); }
  function somRaio(forca) { const a = ac(); if (!a) return; SONS.n++; const t = a.currentTime, n = a.sampleRate * 0.35, buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5) * (Math.random() < 0.3 ? 1 : 0.4);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf; f.type = "bandpass"; f.frequency.value = 1800 + Math.random() * 1500; f.Q.value = 0.9; g.gain.value = 0.22 * (forca || 1); s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); }
  function somBip() { const a = ac(); if (!a) return; SONS.n++; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.setValueAtTime(1320, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.08); g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.13); }

  /* ---------- botão ao lado do perfil ---------- */
  const ICO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.6" stroke-dasharray="3 2.4"/><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6"/></svg>`;
  function botao(el) {
    const cx = el && el.querySelector(".jv-perfil"); if (!cx || !pode()) return;
    if (cx.querySelector(".jv-ult-bt")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "jv-ult-bt"; b.innerHTML = `${ICO}<span>Modo Ultimate</span>`; b.title = "Modo Ultimate (só do ADM)";
    b.addEventListener("click", () => entra(false)); cx.appendChild(b);
    if (ligado() && !aberto()) { let longa = false; try { longa = sessionStorage.getItem("jarvis:ultimate-pede") === "1"; sessionStorage.removeItem("jarvis:ultimate-pede"); } catch (e) {} entra(!longa); }
  }

  /* ---------- a cena ---------- */
  let U = null; /* estado do modo aberto */
  const aberto = () => !!U;
  function dadosReais() {
    let feitos = 0, dias = 0; const mats = {};
    try { const D = J.perfilDados ? J.perfilDados() : null; if (D) D.mats.forEach((m) => { mats[m.id] = m.feitos; feitos += m.feitos; }); } catch (e) {}
    try { const d = JSON.parse(localStorage.getItem("jarvis:dias") || "{}"); dias = Object.keys(d).filter((k) => d[k] && (d[k].a || d[k].m || d[k].f)).length; } catch (e) {}
    return { feitos, dias, mats };
  }
  function paineis() {
    const A = window.ACESSO, L = [];
    (window.MATERIAS || []).forEach((m) => { if (m.id === "abaco") { if (J.abacoLigado && J.abacoLigado()) L.push(m); return; } if (!A || A.materia(m.id)) L.push(m); });
    return L.map((m) => ({ id: m.id, nome: m.nome, rota: m.rota, cor: m.cor, letra: m.letra || { fisica: "Φ", quimica: "⚗", matematica: "∫", abaco: "珠" }[m.id] || m.nome[0] }));
  }
  function entra(rapido) {
    if (!pode() || aberto()) return;
    grava(true); semente = 7;
    const ref = document.querySelector(".jv-ult-bt"), rr = ref ? ref.getBoundingClientRect() : { left: 18, top: 16 };
    const ov = document.createElement("div"); ov.className = "ult"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Modo Ultimate");
    const nome = (J.perfil && J.perfil.atual && J.perfil.atual()) || "ADM", P = paineis(), D = dadosReais();
    ov.innerHTML = `<canvas class="ult-cv" aria-hidden="true"></canvas>
      <button type="button" class="ult-sair" style="left:${Math.round(rr.left)}px;top:${Math.round(rr.top)}px">${ICO}<span>Sair do modo Ultimate</span></button>
      <button type="button" class="ult-pular">pular ⏭</button>
      <div class="ult-tit" aria-live="polite"><div class="ult-nome">J.A.R.V.I.S.</div><div class="ult-sub"></div></div>
      <button type="button" class="ult-nucleo" aria-label="Núcleo: abrir os painéis" aria-expanded="false"></button>
      <div class="ult-dica">clique no núcleo · arraste para girar</div>
      <div class="ult-pns">${P.map((p, i) => `<a class="ult-pn" href="${esc(p.rota)}" data-i="${i}" style="--c:var(${esc(p.cor)})"><b class="ult-pn-l"><canvas width="88" height="88" aria-hidden="true"></canvas><span></span></b><span class="ult-pn-n"></span><small class="ult-pn-d"></small><i class="ult-pn-scan"></i></a>`).join("")}</div>
      <div class="ult-hud ult-hud-e"><div class="ult-rot">SISTEMA</div><div class="ult-lin"><span>versão</span><b class="ult-ver"></b></div><div class="ult-lin"><span>usuário</span><b class="ult-usu"></b></div><div class="ult-lin"><span>matérias abertas</span><b>${P.length}</b></div></div>
      <div class="ult-hud ult-hud-d"><div class="ult-rot">AGORA</div><div class="ult-relogio">--:--:--</div><div class="ult-data"></div><div class="ult-lin"><span>temas feitos</span><b>${D.feitos}</b></div><div class="ult-lin"><span>dias estudados</span><b>${D.dias}</b></div><div class="ult-clima" hidden><b></b><span></span><a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a></div></div>
      <form class="jv-pergunta jv-busca-ativa ult-busca" role="search" aria-label="Perguntar ao Jarvis"><input type="text" placeholder="Perguntar algo ao Jarvis…" aria-label="Perguntar algo ao Jarvis" autocomplete="off" spellcheck="false"><button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></form>
      <div class="ult-fala" aria-live="polite"></div>
      <div class="ult-bts"><button type="button" class="ult-mus-bt" aria-expanded="false" hidden>♪ música</button><button type="button" class="ult-cfg-bt" aria-expanded="false" aria-controls="ult-cfg" title="Voz, clima, sons e música">⚙ voz, clima e música</button></div>
      <div class="ult-cfg" id="ult-cfg" hidden>
        <label>Como o Jarvis te chama <input type="text" class="ult-c-nome" maxlength="24" autocomplete="off" spellcheck="false"></label>
        <label class="ult-ck"><input type="checkbox" class="ult-c-voz"> falar ao abrir (voz em português do computador)</label>
        <label class="ult-ck"><input type="checkbox" class="ult-c-sons"> sons (zumbido ao ligar, estalo dos raios)</label>
        <label>Cidade do clima <span class="ult-c-linha"><input type="text" class="ult-c-cid" maxlength="60" autocomplete="off" spellcheck="false" placeholder="ex.: São Paulo"><button type="button" class="ult-c-busca">usar</button><button type="button" class="ult-c-tira" title="não usar clima">×</button></span></label>
        <p class="ult-c-msg" aria-live="polite"></p>
        <label>Música do Spotify (link de faixa, playlist, álbum, artista ou podcast) <span class="ult-c-linha"><input type="url" class="ult-c-mus" autocomplete="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…"><button type="button" class="ult-c-musok">pôr</button><button type="button" class="ult-c-mustira" title="tirar a música">×</button></span></label>
        <button type="button" class="ult-c-ouvir">ouvir a saudação de novo</button>
        <p class="ult-c-nota">A cidade é enviada à Open-Meteo só para buscar o clima; o nome e as escolhas ficam só neste navegador.</p>
      </div>
      <div class="ult-mus"><div class="ult-mus-cx"></div></div>
      <div class="ult-cantos" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
    ov.querySelector(".ult-ver").textContent = window.VERSAO || ""; ov.querySelector(".ult-usu").textContent = nome;
    ov.querySelectorAll(".ult-pn").forEach((a) => { const p = P[+a.dataset.i]; a.querySelector(".ult-pn-l span").textContent = p.letra; a.querySelector(".ult-pn-n").textContent = p.nome; a.querySelector(".ult-pn-d").textContent = (D.mats[p.id] || 0) + " temas feitos"; });
    document.body.appendChild(ov); document.body.classList.add("ult-on");
    if (window.ACESSO && window.ACESSO.jarvis && window.ACESSO.jarvis() && J.busca) J.busca.monta(ov.querySelector(".ult-busca"), "home");
    const cv = ov.querySelector("canvas"), g = cv.getContext("2d");
    U = { ov, cv, g, t: 0, t0: performance.now(), fase: rapido || calmo() ? "idle" : "intro", nome, P, quadros: 0,
      yaw: 0.4, pitch: -0.18, vy: 0, mx: -9999, my: -9999, mIn: false, tiltX: 0, tiltY: 0, arr: null, burst: 0, burstT: -9, aberto: false, ondas: [], faiscas: [], raios: [], raioT: 0, saindo: -1 };
    construir(); mede(); if (U.fase === "idle") { U.t = INTRO; pronto(true); }
    liga(); U.raf = requestAnimationFrame(quadro); pintaCfg(); musica();
    if (U.fase === "intro") somLiga(); else setTimeout(saudacao, 350);
    if (U.fase === "intro") ov.querySelector(".ult-pular").focus({ preventScroll: true }); else ov.querySelector(".ult-nucleo").focus({ preventScroll: true });
  }
  /* pontos da esfera (espiral de Fibonacci), poeira em volta, arame e anéis */
  function construir() {
    const N = 950, pts = [];
    for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, f: R() * 6.28, s: 0.6 + R() * 1.4, dx: 0, dy: 0 }); }
    const poeira = []; for (let i = 0; i < 260; i++) { const a = R() * 6.283, b = Math.acos(2 * R() - 1), rr = 1.18 + R() * 0.55; poeira.push({ x: Math.sin(b) * Math.cos(a) * rr, y: Math.cos(b) * rr, z: Math.sin(b) * Math.sin(a) * rr, f: R() * 6.28 }); }
    /* faíscas da entrada: saem da borda e caem em espiral até um ponto da esfera */
    const W = innerWidth, H = innerHeight, chegada = [];
    for (let i = 0; i < 900; i++) { const lado = R() * 4 | 0, u = R(); const x = lado === 0 ? u * W : lado === 1 ? W + 20 : lado === 2 ? u * W : -20, y = lado === 0 ? -20 : lado === 1 ? u * H : lado === 2 ? H + 20 : u * H;
      chegada.push({ x0: x, y0: y, alvo: pts[(R() * N) | 0], t0: 0.25 + R() * 1.25, d: 0.9 + R() * 0.6, giro: (R() < 0.5 ? -1 : 1) * (1.2 + R() * 1.6) }); }
    const ANEIS = [{ r: 1.42, ax: 1.25, az: 0.1, v: 0.32, tipo: "traco" }, { r: 1.6, ax: 0.35, az: 0.9, v: -0.21, tipo: "pontos" }, { r: 1.28, ax: -0.6, az: -0.4, v: 0.55, tipo: "arcos" }, { r: 1.78, ax: 1.5, az: -0.15, v: -0.12, tipo: "marcas" }];
    Object.assign(U, { pts, poeira, chegada, ANEIS });
  }
  function mede() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75), W = innerWidth, H = innerHeight;
    U.cv.width = Math.round(W * dpr); U.cv.height = Math.round(H * dpr); U.cv.style.width = W + "px"; U.cv.style.height = H + "px"; U.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    U.W = W; U.H = H; U.cx = W / 2; U.cy = H * 0.43; U.R = Math.min(W, H) * 0.165;
    const nc = U.ov.querySelector(".ult-nucleo"), rn = U.R * 0.62; Object.assign(nc.style, { left: U.cx - rn + "px", top: U.cy - rn + "px", width: rn * 2 + "px", height: rn * 2 + "px" });
    const yt = Math.min(H - 150, U.cy + U.R * 2.32); U.ov.querySelector(".ult-tit").style.top = yt + "px"; U.ov.querySelector(".ult-dica").style.top = Math.max(14, U.cy - U.R * 2.62) + "px"; U.ov.querySelector(".ult-fala").style.top = Math.max(14, U.cy - U.R * 2.62) + "px"; /* a legenda da fala aparece no lugar da dica e some depois */
    U.ov.querySelector(".ult-busca").style.top = Math.min(H - 64, yt + 74) + "px";
    /* painéis numa elipse em volta, sem o alto (título do canto) nem o centro de baixo (busca) */
    const n = U.P.length, rx = Math.min(W * 0.38, U.R * 3.1), ry = Math.min(H * 0.36, U.R * 2.05); U.alvos = [];
    for (let i = 0; i < n; i++) { const ang = Math.PI * 0.86 + (i / Math.max(1, n - 1)) * Math.PI * 1.28; /* do lado de baixo à esquerda, por cima, ao de baixo à direita */
      const x = U.cx + Math.cos(ang) * rx, y = U.cy + Math.sin(ang) * ry; U.alvos.push({ x: clamp(x, 100, W - 100), y: clamp(y, 70, H - 120) }); }
    U.ov.querySelectorAll(".ult-pn").forEach((p, i) => { const A = U.alvos[i]; p.style.setProperty("--x", A.x - U.cx + "px"); p.style.setProperty("--y", A.y - U.cy + "px"); p.style.left = U.cx + "px"; p.style.top = U.cy + "px"; p.style.setProperty("--atraso", i * 45 + "ms"); });
  }
  /* rotações e projeção */
  function gira(p, yaw, pitch) { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); const x = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy; return { x, y: p.y * cp - z1 * sp, z: p.y * sp + z1 * cp }; }
  function proj(q, esc) { const f = 3.2, k = f / (f + q.z), r = U.R * (esc === undefined ? 1 : esc); return { x: U.cx + q.x * k * r, y: U.cy + q.y * k * r, k, z: q.z }; }
  const cor = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  /* raio azul: deslocamento do ponto médio, com galhos */
  function raio(x1, y1, x2, y2, des, prof, out) { if (prof <= 0) { out.push([x1, y1, x2, y2]); return; } const mx = (x1 + x2) / 2 + (R() - 0.5) * des, my = (y1 + y2) / 2 + (R() - 0.5) * des;
    raio(x1, y1, mx, my, des / 2, prof - 1, out); raio(mx, my, x2, y2, des / 2, prof - 1, out); if (prof >= 4 && R() < 0.28) { const a = Math.atan2(y2 - y1, x2 - x1) + (R() - 0.5) * 1.6, l = Math.hypot(x2 - x1, y2 - y1) * 0.35; raio(mx, my, mx + Math.cos(a) * l, my + Math.sin(a) * l, des / 3, prof - 2, out); } }
  function centroPn(i) { const p = U.ov.querySelectorAll(".ult-pn")[i]; if (!p) return null; const r = p.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  function quadro(agora) {
    if (!U) return; U.raf = requestAnimationFrame(quadro); U.quadros++;
    const dt = Math.min(0.05, (agora - (U.ult || agora)) / 1000); U.ult = agora; if (U.fase === "intro") U.t = (agora - U.t0) / 1000; else U.t += dt;
    const { g, W, H, cx, cy } = U, t = U.t, parado = calmo();
    if (U.fase === "intro" && t >= INTRO) { U.fase = "idle"; pronto(false); saudacao(); }
    if (U.fase === "intro") intro(t);
    /* rotação: sozinha + arrasto com inércia + o mouse inclina */
    if (!parado) { U.yaw += dt * 0.22 + U.vy * dt; U.vy *= Math.pow(0.12, dt); }
    const alvoTX = U.mIn ? ((U.my - cy) / H) * 0.7 : 0, alvoTY = U.mIn ? ((U.mx - cx) / W) * 0.8 : 0; U.tiltX = lerp(U.tiltX, alvoTX, 0.06); U.tiltY = lerp(U.tiltY, alvoTY, 0.06);
    const yaw = U.yaw + U.tiltY, pitch = U.pitch + U.tiltX;
    const sai = U.saindo >= 0 ? ease((t - U.saindo) / 0.85) : 0, escala = 1 - sai;
    g.clearRect(0, 0, W, H);
    /* fundo: grade azul e a linha de varredura */
    const apar = U.fase === "intro" ? ease((t - 0.05) / 0.7) : 1;
    g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(3,7,14,${0.94 * apar + 0.06})`; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    g.strokeStyle = cor(AZUL, 0.05 * apar * escala); g.lineWidth = 1; g.beginPath(); for (let x = (cx % 48); x < W; x += 48) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = (cy % 48); y < H; y += 48) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
    const vy = ((t * 0.18) % 1.2) * H; const gv = g.createLinearGradient(0, vy - 80, 0, vy); gv.addColorStop(0, cor(AZUL, 0)); gv.addColorStop(1, cor(AZUL, 0.06 * apar)); g.fillStyle = gv; g.fillRect(0, vy - 80, W, 80);
    /* esfera: quanto já se formou */
    const forma = U.fase === "intro" ? ease((t - 1.1) / 1.7) : 1, arame = U.fase === "intro" ? ease((t - 1.6) / 1.5) : 1;
    const hov = U.mIn && Math.hypot(U.mx - cx, U.my - cy) < U.R * 0.62, pulso = 0.5 + 0.5 * Math.sin(t * 2.4);
    /* halo do núcleo */
    const nucleo = (U.fase === "intro" ? ease((t - 3.3) / 0.4) : 1) * escala, rh = U.R * (1.25 + 0.08 * pulso + (hov ? 0.18 : 0) + U.burst * 0.4);
    if (nucleo > 0) { const gh = g.createRadialGradient(cx, cy, 0, cx, cy, rh); gh.addColorStop(0, cor([255, 236, 190], 0.55 * nucleo)); gh.addColorStop(0.18, cor(OURO, 0.32 * nucleo)); gh.addColorStop(0.55, cor(OURO, 0.07 * nucleo)); gh.addColorStop(1, cor(OURO, 0)); g.fillStyle = gh; g.fillRect(cx - rh, cy - rh, rh * 2, rh * 2); }
    /* arame: paralelos e meridianos, mais fortes na frente */
    if (arame > 0) { g.lineWidth = 1;
      const linha = (fn, n) => { const L = []; for (let k = 0; k <= n; k++) L.push(proj(gira(fn(k / n), yaw, pitch), escala)); const m = Math.max(1, Math.floor(L.length * arame)); for (let k = 1; k < m; k++) { const a = L[k - 1], b = L[k], fr = (b.z + a.z) / 2; g.strokeStyle = cor(OURO, (fr < 0 ? 0.42 : 0.12) * escala); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } };
      for (let la = -60; la <= 60; la += 20) { const y = Math.sin((la * Math.PI) / 180), r = Math.cos((la * Math.PI) / 180); linha((u) => ({ x: Math.cos(u * 6.2832) * r, y, z: Math.sin(u * 6.2832) * r }), 56); }
      for (let lo = 0; lo < 12; lo++) { const a = (lo / 12) * Math.PI; linha((u) => { const b = u * Math.PI; return { x: Math.sin(b) * Math.cos(a), y: Math.cos(b), z: Math.sin(b) * Math.sin(a) }; }, 40); } }
    /* pontos da esfera: brilham, piscam e fogem do mouse */
    if (forma > 0) { const raioM = 120;
      for (const p of U.pts) { const q = proj(gira(p, yaw, pitch), escala * (1 + U.burst * 0.05)); let ox = 0, oy = 0;
        if (U.mIn) { const dx = q.x - U.mx, dy = q.y - U.my, d = Math.hypot(dx, dy); if (d < raioM && d > 0.1) { const f = Math.pow(1 - d / raioM, 2) * 30; ox = (dx / d) * f; oy = (dy / d) * f; } }
        p.dx = lerp(p.dx, ox, 0.18); p.dy = lerp(p.dy, oy, 0.18);
        const frente = q.z < 0, br = (frente ? 0.85 : 0.28) * (0.65 + 0.35 * Math.sin(t * 3 + p.f)) * forma, s = p.s * q.k * (frente ? 1.3 : 0.9);
        g.fillStyle = cor(OURO, br); g.fillRect(q.x + p.dx - s / 2, q.y + p.dy - s / 2, s, s); }
      for (const p of U.poeira) { const q = proj(gira(p, -yaw * 0.6, pitch * 0.6), escala); const a = (0.18 + 0.15 * Math.sin(t * 1.7 + p.f)) * forma; g.fillStyle = cor(OURO, a); g.fillRect(q.x, q.y, 1.4, 1.4); } }
    /* anéis */
    U.ANEIS.forEach((A, i) => { const ap = U.fase === "intro" ? ease((t - 2.0 - i * 0.28) / 0.8) : 1; if (ap <= 0) return; const rot = t * A.v * (parado ? 0 : 1), n = 120, L = [];
      for (let k = 0; k <= n * ap; k++) { const u = (k / n) * 6.2832 + rot; let p = { x: Math.cos(u) * A.r, y: 0, z: Math.sin(u) * A.r }; const ca = Math.cos(A.ax), sa = Math.sin(A.ax); p = { x: p.x, y: p.y * ca - p.z * sa, z: p.y * sa + p.z * ca }; const cz = Math.cos(A.az), sz = Math.sin(A.az); p = { x: p.x * cz - p.y * sz, y: p.x * sz + p.y * cz, z: p.z }; L.push(proj(gira(p, yaw * 0.5, pitch), escala)); }
      g.lineWidth = A.tipo === "traco" ? 1.6 : 1.1;
      for (let k = 1; k < L.length; k++) { const a = L[k - 1], b = L[k]; const on = A.tipo === "traco" ? (k % 10 < 7) : A.tipo === "arcos" ? (k % 40 < 22) : A.tipo === "pontos" ? (k % 3 === 0) : (k % 6 === 0); if (!on) continue; g.strokeStyle = cor(OURO, (b.z < 0 ? 0.6 : 0.2) * escala); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        if (A.tipo === "marcas" && k % 12 === 0) { const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy) || 1; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + (dx / d) * 7, b.y + (dy / d) * 7); g.stroke(); } } });
    /* anel de HUD plano, com marcas, em volta de tudo */
    { const ap = U.fase === "intro" ? ease((t - 3.0) / 0.9) : 1; if (ap > 0) { const r1 = U.R * 2.15 * escala; g.strokeStyle = cor(OURO, 0.22 * ap); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r1, -Math.PI / 2, -Math.PI / 2 + 6.2832 * ap); g.stroke();
      for (let k = 0; k < 72 * ap; k++) { const a = (k / 72) * 6.2832 - (parado ? 0 : t * 0.05), l = k % 6 === 0 ? 9 : 4; g.beginPath(); g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.lineTo(cx + Math.cos(a) * (r1 + l), cy + Math.sin(a) * (r1 + l)); g.stroke(); }
      g.strokeStyle = cor(AZUL, 0.35 * ap); g.lineWidth = 2; const a0 = (parado ? 0 : t * 0.4); g.beginPath(); g.arc(cx, cy, r1 + 16, a0, a0 + 0.7); g.stroke(); g.beginPath(); g.arc(cx, cy, r1 + 16, a0 + Math.PI, a0 + Math.PI + 0.7); g.stroke(); } }
    /* núcleo */
    if (nucleo > 0) { const rc = U.R * (0.16 + 0.03 * pulso + (hov ? 0.05 : 0)) ; const gc = g.createRadialGradient(cx, cy, 0, cx, cy, rc * 2.2); gc.addColorStop(0, cor([255, 250, 230], 0.95 * nucleo)); gc.addColorStop(0.35, cor([255, 214, 130], 0.7 * nucleo)); gc.addColorStop(1, cor(OURO, 0)); g.fillStyle = gc; g.beginPath(); g.arc(cx, cy, rc * 2.2, 0, 6.2832); g.fill();
      g.strokeStyle = cor(AZUL, (0.35 + 0.5 * U.burst) * nucleo); g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, rc * 1.25, 0, 6.2832); g.stroke(); }
    /* raios azuis até os painéis */
    raios(t);
    /* faíscas da entrada */
    if (U.fase === "intro") faiscas(t, yaw, pitch);
    /* ondas de clique e faíscas soltas */
    U.ondas = U.ondas.filter((o) => t - o.t < 0.9); U.ondas.forEach((o) => { const k = (t - o.t) / 0.9; g.strokeStyle = cor(o.c, o.dentro ? 0.6 * k : 0.5 * (1 - k)); g.lineWidth = o.dentro ? 2.2 : 1.5; g.beginPath(); g.arc(o.x, o.y, o.dentro ? Math.max(4, o.r * (1 - ease(k))) : 6 + k * o.r, 0, 6.2832); g.stroke(); });
    if (U.implode !== undefined && t - U.implode > 0.55 && t - U.implode < 0.95) { const k = (t - U.implode - 0.55) / 0.4, rr = U.R * (0.5 + 1.4 * k); const gi = g.createRadialGradient(cx, cy, 0, cx, cy, rr); gi.addColorStop(0, cor([220, 240, 255], 0.5 * (1 - k))); gi.addColorStop(1, cor(AZUL, 0)); g.fillStyle = gi; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); }
    U.faiscas = U.faiscas.filter((f) => t - f.t < f.d); U.faiscas.forEach((f) => { const k = Math.max(0, (t - f.t) / f.d), x = f.x + f.vx * (f.puxa ? ease(k) : k), y = f.y + f.vy * (f.puxa ? ease(k) : k) + (f.puxa ? 0 : 40 * k * k); g.fillStyle = cor(f.c, 0.9 * (1 - k)); g.fillRect(x - 1, y - 1, 2.2, 2.2); });
    /* explosão da entrada: clarão e onda de choque */
    if (U.fase === "intro" && t > 3.45) { const k = t - 3.45; const fl = Math.exp(-k * 5); g.fillStyle = cor([255, 230, 180], 0.55 * fl); g.fillRect(0, 0, W, H); const rs = k * Math.max(W, H) * 0.85; g.strokeStyle = cor(OURO, 0.6 * Math.exp(-k * 1.6)); g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rs, 0, 6.2832); g.stroke(); g.strokeStyle = cor(AZUL, 0.4 * Math.exp(-k * 1.6)); g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, rs * 0.82, 0, 6.2832); g.stroke(); }
    /* mira do cursor */
    if (U.mIn && !parado && U.fase === "idle") { const s = hov ? 20 : 13, a = t * 1.6; g.strokeStyle = cor(hov ? AZUL : OURO, 0.75); g.lineWidth = 1.3; for (let k = 0; k < 4; k++) { const b = a + (k * Math.PI) / 2; g.beginPath(); g.arc(U.mx, U.my, s, b, b + 0.8); g.stroke(); } }
    if (U.aberto) miniEsferas(t, parado);
    U.burst = Math.max(0, U.burst - dt * 1.4);
    if (U.saindo >= 0 && t - U.saindo > 0.9) remove();
  }
  /* mini-esfera holográfica em cada painel: pontos e anel girando, cada uma num ritmo, com a letra da matéria no meio */
  function miniEsferas(t, parado) { if (!U.minis) U.minis = [...U.ov.querySelectorAll(".ult-pn-l canvas")].map((c, i) => ({ c, g: c.getContext("2d"), v: 0.6 + (i % 3) * 0.25, f: i * 1.3 }));
    for (const m of U.minis) { const g = m.g, W = 88, r = 30, a = (parado ? 0 : t * m.v) + m.f; g.clearRect(0, 0, W, W); g.globalCompositeOperation = "lighter";
      for (let k = 0; k < 140; k++) { const y = 1 - (2 * (k + 0.5)) / 140, rr = Math.sqrt(1 - y * y), th = k * 2.399963 + a, x = Math.cos(th) * rr, z = Math.sin(th) * rr, fr = z < 0; g.fillStyle = cor(OURO, fr ? 0.85 : 0.25); const s = fr ? 2 : 1.4; g.fillRect(44 + x * r - s / 2, 44 + y * r * 0.98 - s / 2, s, s); }
      g.strokeStyle = cor(AZUL, 0.7); g.lineWidth = 1.4; g.beginPath(); g.ellipse(44, 44, r * 1.32, r * 0.38, -0.35, a * 0.7, a * 0.7 + 4.2); g.stroke(); } }
  function intro(t) {
    const ov = U.ov, sub = ov.querySelector(".ult-sub"), nm = ov.querySelector(".ult-nome");
    if (t > 3.9) { ov.classList.add("ult-tit-on"); const alvo = "J.A.R.V.I.S.", k = clamp((t - 3.9) / 0.9, 0, 1), n = Math.floor(alvo.length * k), SIMB = "01ΣΔΩ∫λπ#<>/∞";
      let s = alvo.slice(0, n); for (let i = n; i < alvo.length; i++) s += alvo[i] === "." ? "." : SIMB[(Math.random() * SIMB.length) | 0]; nm.textContent = s; }
    else nm.textContent = "";
    sub.textContent = t > 4.7 ? "modo Ultimate · bem-vindo de volta, " + U.nome : "";
    if (t > 5.0) ov.classList.add("ult-hud-on");
  }
  function faiscas(t, yaw, pitch) { const g = U.g;
    for (const c of U.chegada) { const k = (t - c.t0) / c.d; if (k <= 0 || k >= 1.08) continue; const e = ease(Math.min(1, k)), q = proj(gira(c.alvo, yaw, pitch)), ang = (1 - e) * c.giro;
      const bx = lerp(c.x0, q.x, e) - U.cx, by = lerp(c.y0, q.y, e) - U.cy, x = U.cx + bx * Math.cos(ang) - by * Math.sin(ang), y = U.cy + bx * Math.sin(ang) + by * Math.cos(ang);
      const e2 = ease(Math.max(0, k - 0.022)), bx2 = lerp(c.x0, q.x, e2) - U.cx, by2 = lerp(c.y0, q.y, e2) - U.cy, a2 = (1 - e2) * c.giro, x2 = U.cx + bx2 * Math.cos(a2) - by2 * Math.sin(a2), y2 = U.cy + bx2 * Math.sin(a2) + by2 * Math.cos(a2);
      const al = k < 1 ? 1 : (1.08 - k) / 0.08; g.strokeStyle = cor(OURO, 0.55 * al); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke();
      g.fillStyle = cor([255, 240, 200], 0.95 * al); g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6); g.fillStyle = cor(OURO, 0.18 * al); g.fillRect(x - 4, y - 4, 8, 8); } }
  function raios(t) { const g = U.g; if (!U.aberto && U.burst <= 0) return;
    if (t - U.raioT > (calmo() ? 9e9 : 0.07) || !U.raios.length) { U.raioT = t; U.raios = [];
      U.P.forEach((p, i) => { const c = centroPn(i); if (!c) return; const a = Math.atan2(c.y - U.cy, c.x - U.cx), x0 = U.cx + Math.cos(a) * U.R * 0.3, y0 = U.cy + Math.sin(a) * U.R * 0.3; const seg = []; raio(x0, y0, c.x, c.y, Math.hypot(c.x - x0, c.y - y0) * 0.18, 6, seg); U.raios.push({ seg, i }); }); }
    const forte = clamp(U.burst * 1.2 + 0.3 + (Math.sin(t * 7) > 0.96 ? 0.5 : 0), 0, 1.4);
    for (const r of U.raios) { g.strokeStyle = cor(AZUL, 0.16 * forte); g.lineWidth = 5; g.beginPath(); r.seg.forEach((s) => { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); }); g.stroke();
      g.strokeStyle = cor([200, 236, 255], 0.75 * forte); g.lineWidth = 1.2; g.beginPath(); r.seg.forEach((s) => { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); }); g.stroke(); } }
  /* fim da entrada: título, painel de cima e de baixo */
  function pronto(direto) { const ov = U.ov; ov.classList.add("ult-tit-on", "ult-hud-on", "ult-pronto"); ov.querySelector(".ult-nome").textContent = "J.A.R.V.I.S."; ov.querySelector(".ult-sub").textContent = "modo Ultimate · bem-vindo de volta, " + U.nome; ov.querySelector(".ult-pular").hidden = true; if (direto) ov.classList.add("ult-direto"); }
  function abrePaineis(v) { if (!U) return; U.aberto = v; U.ov.classList.toggle("ult-aberto", v); U.ov.querySelector(".ult-nucleo").setAttribute("aria-expanded", String(v)); U.ov.querySelector(".ult-nucleo").setAttribute("aria-label", v ? "Núcleo: recolher os painéis" : "Núcleo: abrir os painéis");
    U.burstT = U.t; U.raios = [];
    if (v) { U.burst = 1; somRaio(1); for (let i = 0; i < 60; i++) { const a = R() * 6.283, v2 = 120 + R() * 260; U.faiscas.push({ x: U.cx, y: U.cy, vx: Math.cos(a) * v2, vy: Math.sin(a) * v2, t: U.t, d: 0.6 + R() * 0.5, c: R() < 0.6 ? AZUL : OURO }); } U.ondas.push({ x: U.cx, y: U.cy, t: U.t, r: U.R * 2.4, c: AZUL }); }
    else { /* implosão: os painéis voltam para dentro do núcleo, puxando faíscas; a onda se fecha sobre ele e ele pisca */
      U.burst = 0.7; U.implode = U.t; somRaio(0.6); U.P.forEach((p, i) => { const c = centroPn(i); if (!c) return; for (let k = 0; k < 9; k++) U.faiscas.push({ x: c.x + (R() - 0.5) * 60, y: c.y + (R() - 0.5) * 30, vx: (U.cx - c.x) * 0.95, vy: (U.cy - c.y) * 0.95 - 20, t: U.t + R() * 0.15, d: 0.55, c: R() < 0.7 ? AZUL : OURO, puxa: true }); });
      U.ondas.push({ x: U.cx, y: U.cy, t: U.t, r: U.R * 2.6, c: AZUL, dentro: true }); } }
  function liga() {
    const ov = U.ov, cv = U.cv;
    U.tecla = (e) => { if (!U) return; if (e.key === "Escape") { if (!U.ov.querySelector(".ult-cfg").hidden) { U.ov.querySelector(".ult-cfg").hidden = true; U.ov.querySelector(".ult-cfg-bt").setAttribute("aria-expanded", "false"); return; } if (U.fase === "intro") { e.preventDefault(); U.fase = "idle"; U.t = INTRO; pronto(false); saudacao(); } else if (U.aberto) abrePaineis(false); } };
    document.addEventListener("keydown", U.tecla);
    U.move = (e) => { if (!U) return; U.mx = e.clientX; U.my = e.clientY; U.mIn = true; if (U.arr) { const dx = e.clientX - U.arr.x; U.arr.x = e.clientX; U.arr.mov += Math.abs(dx); U.yaw += dx * 0.006; U.vy = dx * 0.35; } };
    ov.addEventListener("pointermove", U.move); ov.addEventListener("pointerleave", () => { if (U) U.mIn = false; });
    cv.addEventListener("pointerdown", (e) => { U.arr = { x: e.clientX, mov: 0 }; });
    U.solta = (e) => { if (!U || !U.arr) return; const a = U.arr; U.arr = null; if (a.mov < 5 && e.target === cv && U.fase === "idle") { U.ondas.push({ x: e.clientX, y: e.clientY, t: U.t, r: 60, c: OURO }); for (let i = 0; i < 14; i++) { const an = R() * 6.283, v = 40 + R() * 120; U.faiscas.push({ x: e.clientX, y: e.clientY, vx: Math.cos(an) * v, vy: Math.sin(an) * v, t: U.t, d: 0.5 + R() * 0.4, c: OURO }); } } };
    document.addEventListener("pointerup", U.solta);
    ov.querySelector(".ult-nucleo").addEventListener("click", () => { if (U.fase !== "idle") return; abrePaineis(!U.aberto); });
    ov.querySelector(".ult-pular").addEventListener("click", () => { U.fase = "idle"; U.t = INTRO; pronto(false); saudacao(); ov.querySelector(".ult-nucleo").focus({ preventScroll: true }); });
    ov.querySelector(".ult-sair").addEventListener("click", () => sai(false));
    /* painéis: inclinam seguindo o mouse */
    ov.querySelectorAll(".ult-pn").forEach((p) => { p.addEventListener("pointermove", (e) => { const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; p.style.setProperty("--rx", (-y * 18).toFixed(1) + "deg"); p.style.setProperty("--ry", (x * 22).toFixed(1) + "deg"); p.style.setProperty("--gx", (x + 0.5) * 100 + "%"); p.style.setProperty("--gy", (y + 0.5) * 100 + "%"); });
      p.addEventListener("pointerleave", () => { p.style.setProperty("--rx", "0deg"); p.style.setProperty("--ry", "0deg"); });
      p.addEventListener("mouseenter", () => { const i = +p.dataset.i; U.raioT = -9; U.burst = Math.max(U.burst, 0.6); U.foco = i; if (U.aberto) somBip(); }); });
    ligaCfg();
    U.rsz = () => { if (U) { mede(); U.raios = []; } }; addEventListener("resize", U.rsz);
    U.hora = setInterval(relogio, 1000); relogio();
  }
  function pintaCfg() { if (!U) return; const c = cfg(), q = (s) => U.ov.querySelector(s); q(".ult-c-nome").value = c.nome; q(".ult-c-nome").placeholder = U.nome; q(".ult-c-voz").checked = c.voz; q(".ult-c-sons").checked = c.sons; q(".ult-c-cid").value = c.cidade ? c.cidade.n : ""; q(".ult-c-mus").value = c.musica; }
  function musica() { if (!U) return; const m = spotify(cfg().musica), cx = U.ov.querySelector(".ult-mus"), dentro = cx.querySelector(".ult-mus-cx"), bm = U.ov.querySelector(".ult-mus-bt"); bm.hidden = !m; if (!m) { dentro.textContent = ""; gaveta(false); return; } const f = dentro.querySelector("iframe");
    if (f && f.dataset.src === m.src) return; dentro.textContent = ""; const fr = document.createElement("iframe"); fr.src = m.src; fr.dataset.src = m.src; fr.title = "Spotify"; fr.loading = "lazy"; fr.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"; fr.height = m.tipo === "track" || m.tipo === "episode" ? "152" : "232"; dentro.appendChild(fr); }
  /* a gaveta da música não usa display:none (a música continua tocando com ela fechada) */
  function gaveta(v) { if (!U) return; U.ov.querySelector(".ult-mus").classList.toggle("on", v); U.ov.querySelector(".ult-mus-bt").setAttribute("aria-expanded", String(v)); }
  function ligaCfg() { const q = (s) => U.ov.querySelector(s), bt = q(".ult-cfg-bt"), pn = q(".ult-cfg"), msg = q(".ult-c-msg");
    bt.addEventListener("click", () => { pn.hidden = !pn.hidden; bt.setAttribute("aria-expanded", String(!pn.hidden)); if (!pn.hidden) pintaCfg(); });
    q(".ult-c-nome").addEventListener("input", (e) => poeCfg({ nome: e.target.value.trim() }));
    q(".ult-c-voz").addEventListener("change", (e) => { poeCfg({ voz: e.target.checked }); if (!e.target.checked && window.speechSynthesis) speechSynthesis.cancel(); });
    q(".ult-c-sons").addEventListener("change", (e) => { poeCfg({ sons: e.target.checked }); if (e.target.checked) somBip(); });
    q(".ult-c-busca").addEventListener("click", async () => { const n = q(".ult-c-cid").value.trim(); if (!n) return; msg.textContent = "procurando…"; const c = await procuraCidade(n); if (!U) return;
      if (!c) { msg.textContent = "Não achei essa cidade (ou o serviço não respondeu)."; return; } poeCfg({ cidade: c }); q(".ult-c-cid").value = c.n; msg.textContent = "Buscando o clima de " + c.n + "…"; U.clima = await clima(true); if (!U) return; pintaClima(); msg.textContent = U.clima ? "Pronto: clima de " + c.n + "." : "Cidade guardada, mas o clima não veio agora."; });
    q(".ult-c-tira").addEventListener("click", () => { poeCfg({ cidade: null }); try { localStorage.removeItem(CLIMA); } catch (e) {} U.clima = null; pintaClima(); q(".ult-c-cid").value = ""; msg.textContent = "Clima desligado."; });
    q(".ult-c-musok").addEventListener("click", () => { const v = q(".ult-c-mus").value.trim(); if (!spotify(v)) { msg.textContent = "Esse link não é de open.spotify.com (faixa, playlist, álbum, artista, podcast ou episódio)."; return; } poeCfg({ musica: v }); musica(); gaveta(true); msg.textContent = "Música posta. Aperte o play no reprodutor; o botão ♪ abre e fecha a gaveta."; });
    q(".ult-c-mustira").addEventListener("click", () => { poeCfg({ musica: "" }); q(".ult-c-mus").value = ""; musica(); msg.textContent = "Música tirada."; });
    q(".ult-c-ouvir").addEventListener("click", () => saudacao());
    q(".ult-mus-bt").addEventListener("click", () => gaveta(!q(".ult-mus").classList.contains("on"))); }
  function relogio() { if (!U) return; const d = new Date(), z = (n) => String(n).padStart(2, "0"); U.ov.querySelector(".ult-relogio").textContent = `${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`; U.ov.querySelector(".ult-data").textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); }
  /* sair: tudo se recolhe para o núcleo (0,9 s) e o modo desliga */
  function sai(semAnim) { if (!U) return; grava(false); if (semAnim || calmo()) return remove(); if (U.saindo >= 0) return; abrePaineis(false); U.ov.classList.add("ult-saindo"); U.saindo = U.t; U.burst = 1; }
  function remove() { if (!U) return; const u = U; U = null; cancelAnimationFrame(u.raf); clearInterval(u.hora); clearInterval(u.digita); try { if (window.speechSynthesis && u.falou) speechSynthesis.cancel(); } catch (e) {} document.removeEventListener("keydown", u.tecla); document.removeEventListener("pointerup", u.solta); removeEventListener("resize", u.rsz); u.ov.remove(); document.body.classList.remove("ult-on");
    const b = document.querySelector(".jv-ult-bt"); if (b && !ligado()) b.focus({ preventScroll: true }); }
  /* sair da tela inicial (abrir uma matéria pelo painel ou pela busca) tira a cena e mantém o modo ligado; voltar a põe de novo */
  addEventListener("hashchange", () => { if (U && !naHome()) remove(); });
  /* atalho: Ctrl + Shift + U liga e desliga (de qualquer página: leva à tela inicial e faz a entrada longa) */
  document.addEventListener("keydown", (e) => { if (!(e.ctrlKey && e.shiftKey && (e.key === "U" || e.key === "u" || e.code === "KeyU")) || !pode()) return; e.preventDefault();
    if (aberto()) return sai(false); grava(true); if (naHome()) return entra(false); try { sessionStorage.setItem("jarvis:ultimate-pede", "1"); } catch (x) {} location.hash = "#/home"; });
  J.ultimate = { pode, ligado, botao, entra, sai: () => sai(false), aberto, spotify, frases, cfg, sons: () => SONS.n, estado: () => U && { fase: U.fase, falou: U.falou || "", frase: U.frase, vozUsada: U.vozUsada || "", clima: U.clima || null, t: U.t, yaw: U.yaw, aberto: U.aberto, quadros: U.quadros, paineis: U.P.map((p) => p.id), R: U.R, cx: U.cx, cy: U.cy } };
})();
