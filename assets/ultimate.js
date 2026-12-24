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
  /* temas de cor (o principal = esfera, o de destaque = raios e detalhes); trocar o tema troca as duas variáveis e as do CSS */
  const TEMAS = { dourado: { n: "dourado", o: [255, 196, 92], a: [96, 196, 255] }, azul: { n: "azul elétrico", o: [92, 200, 255], a: [176, 132, 255] }, vermelho: { n: "vermelho e dourado", o: [255, 196, 92], a: [255, 70, 62] }, verde: { n: "verde", o: [112, 255, 170], a: [80, 214, 255] } };
  let OURO = TEMAS.dourado.o, AZUL = TEMAS.dourado.a;
  const luz = (c, k) => c.map((x) => Math.round(x + (255 - x) * k));
  const ENTRADAS = ["constelação", "espiral", "grade", "chuva", "vórtice duplo", "explosão reversa", "anéis"]; /* uma por dia da semana, de domingo a sábado */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const INTRO = 6.2;
  /* gerador com semente (para o teste) */
  let semente = 1; const R = () => { semente = (semente * 1664525 + 1013904223) >>> 0; return semente / 4294967296; };

  /* ---------- configuração do modo (jarvis:ultimate-cfg): nome falado, voz, cidade do clima, sons, música ----------
     O nome que a voz fala é digitado pelo ADM e fica só neste navegador (nenhum nome no código do site). */
  const CFG = "jarvis:ultimate-cfg", CLIMA = "jarvis:ultimate-clima", NOME_PADRAO = "chefe", SP = { n: "São Paulo, São Paulo, Brasil", lat: -23.5475, lon: -46.63611 };
  const cfg = () => { let o = {}; try { o = JSON.parse(localStorage.getItem(CFG)) || {}; } catch (e) {} if (typeof o !== "object" || !o) o = {};
    /* padrão (pedido do autor): o Jarvis chama de "chefe" e o clima é o de São Paulo (coordenadas da busca de cidades da Open-Meteo); cidade: null = sem clima */
    if (o.cidade === undefined) o.cidade = SP;
    const c = o.cidade && typeof o.cidade === "object" && isFinite(o.cidade.lat) && isFinite(o.cidade.lon) && typeof o.cidade.n === "string" ? { n: o.cidade.n.slice(0, 60), lat: +o.cidade.lat, lon: +o.cidade.lon } : null;
    return { nome: typeof o.nome === "string" ? o.nome.slice(0, 24) : "", tema: TEMAS[o.tema] ? o.tema : "dourado", vozNome: typeof o.vozNome === "string" ? o.vozNome.slice(0, 120) : "", vel: typeof o.vel === "number" && o.vel >= 0.7 && o.vel <= 1.4 ? o.vel : 1, protetor: o.protetor !== false, protetorMin: [2, 5, 10].includes(o.protetorMin) ? o.protetorMin : 5, voz: o.voz !== false, sons: o.sons === true, cidade: c, musica: typeof o.musica === "string" ? o.musica : "", musicaAuto: o.musicaAuto !== false }; };
  const poeCfg = (patch) => { const n = Object.assign(cfg(), patch); try { localStorage.setItem(CFG, JSON.stringify(n)); } catch (e) {} return n; };
  /* Spotify: só links de open.spotify.com dos tipos que a documentação de "Embeds" lista; nada mais vai para o iframe */
  const spotify = (url) => { const m = String(url || "").trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}(?:-[a-zA-Z]{2})?\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]{10,40})(?:[/?#].*)?$/); return m ? { tipo: m[1], id: m[2], uri: `spotify:${m[1]}:${m[2]}`, src: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0` } : null; };
  /* clima de verdade: Open-Meteo (uso pessoal não comercial, sem chave; dados CC BY 4.0, com link ao lado). Guardado 30 min. */
  async function clima(forcar) { const c = cfg().cidade; if (!c) return null; let cache = null; try { cache = JSON.parse(localStorage.getItem(CLIMA)); } catch (e) {}
    if (!forcar && cache && Array.isArray(cache.dias) && cache.lat === c.lat && cache.lon === c.lon && Date.now() - cache.em < 30 * 60 * 1000) return cache;
    try { const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`); if (!r.ok) return null; const j = await r.json(), dl = j.daily || {}, ok = (x) => typeof x === "number" && isFinite(x);
      /* α 9.2: a previsão dos próximos dias (até 7), para "vai chover amanhã?" e "quantos graus no sábado?"; dia sem número da fonte fica de fora */
      const dias = (dl.temperature_2m_max || []).map((mx, i) => ({ d: dl.time && dl.time[i] || null, max: mx, min: dl.temperature_2m_min && dl.temperature_2m_min[i], chuva: dl.precipitation_probability_max && ok(dl.precipitation_probability_max[i]) ? dl.precipitation_probability_max[i] : null }));
      let fim = dias.findIndex((x) => !ok(x.max) || !ok(x.min)); if (fim >= 0) dias.length = fim;
      const v = { lat: c.lat, lon: c.lon, cidade: c.n, agora: j.current && j.current.temperature_2m, max: dl.temperature_2m_max && dl.temperature_2m_max[0], min: dl.temperature_2m_min && dl.temperature_2m_min[0], chuva: dl.precipitation_probability_max ? dl.precipitation_probability_max[0] : null, dias, em: Date.now() };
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
  /* a voz é a do aparelho: o site escolhe a melhor em português (as "Natural", "Neural" e "Online" costumam soar menos robóticas), ou a que o ADM escolheu no painel */
  const vozesPt = () => (window.speechSynthesis ? speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang)) : []);
  const nota = (v) => (/natural|neural/i.test(v.name) ? 4 : 0) + (/online/i.test(v.name) ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0) + (/BR/i.test(v.lang) ? 1 : 0) + (v.localService === false ? 0.5 : 0) + (/enhanced|premium|melhorad|aprimorad/i.test(v.name) ? 2 : 0) - (/espeak|compact/i.test(v.name) ? 3 : 0);
  function vozPt() { const vs = vozesPt(), esc = cfg().vozNome, e = esc && vs.find((v) => v.name === esc); return e || vs.sort((a, b) => nota(b) - nota(a))[0] || null; }
  /* frases curtas: o Chrome trava ou corta texto comprido falado de uma vez */
  const partesFala = (txt) => { const fr = (String(txt).match(/[^.!?]+[.!?]*\s*/g) || [txt]).map((x) => x.trim()).filter(Boolean), L = []; const fr2 = []; fr.forEach((f) => { if (f.length <= 150) return fr2.push(f); let cur = ""; f.split(/(?<=,)\s+/).forEach((q) => { if (cur && (cur + " " + q).length > 120) { fr2.push(cur); cur = q; } else cur = cur ? cur + " " + q : q; }); if (cur) fr2.push(cur); });
    fr2.forEach((f) => { if (L.length && (L[L.length - 1] + " " + f).length < 120) L[L.length - 1] += " " + f; else L.push(f); }); return L.length ? L : [String(txt)]; };
  /* fala (se houver voz em português) e mostra a legenda; sem voz, só a legenda. Sem nenhuma interação ainda na página (recarregou), espera o primeiro clique. */
  /* O navegador NÃO entrega o som da voz sintetizada ao site: o movimento do núcleo enquanto o Jarvis fala é estimado pelas sílabas do texto
     (cada sílaba é um pulso; ponto e vírgula fazem pausa; palavra com "!" ou em maiúsculas pulsa mais forte), sincronizado com as palavras
     quando o navegador avisa (onboundary). O que é medido de verdade é o microfone, enquanto o Jarvis ouve um comando (ver micLiga). */
  const silabas = (w) => { const m = w.toLowerCase().match(/[aeiouáéíóúâêôãõàüy]+/g); return m ? m.length : 1; };
  function envelope(txt, rate) { const L = [], ini = []; let t = 0, pos = 0; const sd = 0.2 / rate;
    txt.split(/(\s+)/).forEach((w) => { if (!w.trim()) { pos += w.length; return; } ini.push({ c: pos, t }); pos += w.length; const n = silabas(w), forte = /!/.test(w) || (w.length > 2 && w === w.toUpperCase() && /[A-ZÁÉÍÓÚ]/.test(w)) ? 1.4 : 1;
      for (let k = 0; k < n; k++) { L.push({ t, d: sd * 0.72, a: (0.55 + 0.45 * Math.random()) * forte * (k === n - 1 ? 1 : 0.82) }); t += sd; }
      t += /[.!?]$/.test(w) ? 0.45 / rate : /[,;:]$/.test(w) ? 0.24 / rate : 0.05; });
    return { L, ini, dur: t }; }
  function vozComeca(txt, rate) { VOZ.env = envelope(txt, rate || 1); VOZ.t0 = performance.now() / 1000; VOZ.ativo = true; VOZ.i = 0; }
  function vozPalavra(ch) { const E = VOZ.env; if (!E || !VOZ.ativo) return; let w = null; for (const x of E.ini) { if (x.c <= ch) w = x; else break; } if (w) VOZ.t0 = performance.now() / 1000 - w.t; }
  function nivelFala() { if (!VOZ.ativo || !VOZ.env) return 0; const s = performance.now() / 1000 - VOZ.t0, E = VOZ.env; if (s > E.dur + 0.3) { VOZ.ativo = false; return 0; }
    let v = 0; for (const x of E.L) { if (x.t > s) break; const k = (s - x.t) / x.d; if (k <= 1) v = Math.max(v, x.a * Math.pow(Math.sin(Math.PI * k), 0.7)); } return v; }
  const VOZ = { env: null, t0: 0, ativo: false };
  function fala(txt, despedida) { if (!U) return; const leg = U.ov.querySelector(".ult-fala"); leg.textContent = ""; leg.classList.add("on"); let k = 0; clearInterval(U.digita); U.digita = setInterval(() => { if (!U) return; k += 2; leg.textContent = txt.slice(0, k); if (k >= txt.length) clearInterval(U.digita); }, 28);
    U.falou = txt; U.despedida = !!despedida; if (!cfg().voz || !window.speechSynthesis || !window.SpeechSynthesisUtterance) vozComeca(txt, 1); U.ov.classList.add("ult-falando"); clearTimeout(U.tiraFala); U.tiraFala = setTimeout(() => { if (U) { U.ov.classList.remove("ult-falando"); leg.classList.remove("on"); } }, 4000 + txt.length * 65); if (!cfg().voz || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const vai = () => { const v = vozPt(); if (!v) { if (U) U.semVoz = true; vozComeca(txt, 1); return; } const rate = cfg().vel, P = partesFala(txt); let algum = false;
      const fazer = () => { try { P.forEach((pt, i) => { const u = new SpeechSynthesisUtterance(pt); try { u.voice = v; } catch (x) {} u.lang = v.lang; u.rate = rate; u.pitch = 1; u.jarvisTexto = txt; u.jarvisParte = i;
          let comecou = false; const inicio = () => { if (!comecou) { comecou = true; algum = true; vozComeca(pt, rate); } }; u.onstart = inicio; u.onboundary = (e) => { inicio(); vozPalavra(e.charIndex || 0); }; u.onend = () => { if (i === P.length - 1) VOZ.ativo = false; };
          speechSynthesis.speak(u); }); setTimeout(() => { if (!algum) vozComeca(txt, rate); }, 1200); if (U) U.vozUsada = v.name; } catch (e) {} };
      /* cortar e falar de novo no mesmo instante faz a voz engasgar: espera um pouco depois de cortar */
      if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(fazer, 90); } else fazer(); };
    const ativo = !navigator.userActivation || navigator.userActivation.hasBeenActive; if (ativo) { if (speechSynthesis.getVoices().length) vai(); else speechSynthesis.addEventListener("voiceschanged", vai, { once: true }); }
    else { const um = () => { document.removeEventListener("pointerdown", um, true); document.removeEventListener("keydown", um, true); vai(); }; document.addEventListener("pointerdown", um, true); document.addEventListener("keydown", um, true); } }
  async function saudacao() { if (!U) return; const c = cfg(), nome = c.nome || NOME_PADRAO, cl = await clima(false); if (!U) return; U.clima = cl; pintaClima();
    const L = frases(cl, dadosReais()), i = typeof J._ultFrase === "number" ? J._ultFrase : (Math.random() * L.length) | 0; U.frase = i; const fe = J.comemoraUlt ? J.comemoraUlt(U.ov) : null; /* α 10.0: fogos dourados e a frase da centésima versão, uma vez */ fala(`Bem-vindo de volta, ${nome}. ${fe || L[i]}`); }
  function pintaClima() { if (!U) return; const b = U.ov.querySelector(".ult-clima"), cl = U.clima; b.hidden = !cl; setTimeout(() => { if (U) { mede(); U.raios = []; } }, 0); if (!cl) return; b.querySelector("b").textContent = graus(cl.agora); b.querySelector("span").textContent = `${cl.cidade.split(",")[0]} · máx. ${Math.round(cl.max)}° · mín. ${Math.round(cl.min)}°${typeof cl.chuva === "number" ? ` · chuva ${cl.chuva}%` : ""}`; }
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
  /* painel a mais, depois das matérias: o "Progresso" abre a linha do tempo das versões (página aberta a todos) */
  function progressoPn() { return J.versoes ? [{ id: "progresso", nome: "Progresso", rota: "#/versoes", cor: "--acc", letra: "✦", extra: true }] : []; }
  function entra(rapido, opt) {
    if (!pode() || aberto()) return;
    if (!(opt && opt.protetor)) grava(true); semente = 7; document.querySelectorAll(".ult-tchau").forEach((x) => x.remove());
    const ref = document.querySelector(".jv-ult-bt"), rr = ref ? ref.getBoundingClientRect() : { left: 18, top: 16 };
    const ov = document.createElement("div"); ov.className = "ult"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Modo Ultimate");
    const nome = (J.perfil && J.perfil.atual && J.perfil.atual()) || "ADM", P = paineis().concat(progressoPn()), D = dadosReais(), C0 = cfg(), chama = C0.nome || NOME_PADRAO, prot = !!(opt && opt.protetor);
    aplicaTema(C0.tema, null); const ent = typeof J._ultEntrada === "number" ? J._ultEntrada : new Date().getDay();
    ov.innerHTML = `<canvas class="ult-cv" aria-hidden="true"></canvas>
      <button type="button" class="ult-sair" style="left:${Math.round(rr.left)}px;top:${Math.round(rr.top)}px">${ICO}<span>Sair do modo Ultimate</span></button>
      <button type="button" class="ult-pular">pular ⏭</button>
      <div class="ult-tit" aria-live="polite"><div class="ult-nome">J.A.R.V.I.S.</div><div class="ult-sub"></div></div>
      <button type="button" class="ult-nucleo" aria-label="Núcleo: abrir os painéis" aria-expanded="false"></button>
      <div class="ult-dica">clique no núcleo · arraste para girar</div>
      <div class="ult-pns">${P.map((p, i) => `<a class="ult-pn" href="${esc(p.rota)}" data-i="${i}" style="--c:var(${esc(p.cor)})"><b class="ult-pn-l"><canvas width="88" height="88" aria-hidden="true"></canvas><span></span></b><span class="ult-pn-n"></span><small class="ult-pn-d"></small><i class="ult-pn-scan"></i></a>`).join("")}</div>
      <div class="ult-hud ult-hud-e"><div class="ult-rot">SISTEMA</div><div class="ult-lin"><span>versão</span><b class="ult-ver"></b></div><div class="ult-lin"><span>usuário</span><b class="ult-usu"></b></div><div class="ult-lin"><span>matérias abertas</span><b>${P.filter((p) => !p.extra).length}</b></div><div class="ult-lin"><span>entrada de hoje</span><b class="ult-ent"></b></div><div class="ult-lin"><span>tema</span><b class="ult-tema-n"></b></div></div>
      <div class="ult-ondas" aria-hidden="true"></div><div class="ult-prot" aria-hidden="true"><div class="ult-prot-h"></div><div class="ult-prot-d"></div><div class="ult-prot-m">mexa o mouse ou aperte uma tecla para voltar</div></div>
      <div class="ult-hud ult-hud-d"><div class="ult-rot">AGORA</div><div class="ult-relogio">--:--:--</div><div class="ult-data"></div><div class="ult-lin"><span>temas feitos</span><b>${D.feitos}</b></div><div class="ult-lin"><span>dias estudados</span><b>${D.dias}</b></div><div class="ult-clima" hidden><b></b><span></span><a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a></div></div>
      <form class="jv-pergunta jv-busca-ativa ult-busca" role="search" aria-label="Perguntar ao Jarvis"><input type="text" placeholder="Pergunte ao Jarvis: o que estudar, onde parei, vai chover…" aria-label="Perguntar algo ao Jarvis" autocomplete="off" spellcheck="false"><button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></form>
      <div class="ult-fala" aria-live="polite"></div><div class="ult-resp" hidden></div>
      <div class="ult-bts"><button type="button" class="ult-mic-bt" title="Comando de voz: fale depois de apertar">🎤 comando de voz</button><button type="button" class="ult-mus-bt" aria-expanded="false" hidden>♪ música</button><button type="button" class="ult-cfg-bt" aria-expanded="false" aria-controls="ult-cfg" title="Voz, clima, sons e música">⚙ voz, clima e música</button></div>
      <div class="ult-cfg" id="ult-cfg" hidden>
        <label>Como o Jarvis te chama <input type="text" class="ult-c-nome" maxlength="24" autocomplete="off" spellcheck="false"></label>
        <div class="ult-c-rot">Tema de cor</div><div class="ult-c-temas">${Object.keys(TEMAS).map((k) => `<button type="button" class="ult-c-tema" data-tema="${k}" aria-pressed="false" style="--t1:${TEMAS[k].o.join(",")};--t2:${TEMAS[k].a.join(",")}"><i></i>${esc(TEMAS[k].n)}</button>`).join("")}</div>
        <label class="ult-ck"><input type="checkbox" class="ult-c-prot"> protetor de tela depois de <select class="ult-c-protmin"><option value="2">2</option><option value="5">5</option><option value="10">10</option></select> minutos parado</label>
        <label class="ult-ck"><input type="checkbox" class="ult-c-voz"> falar ao abrir (voz em português do computador)</label>
        <label>Voz do Jarvis <select class="ult-c-vozes"><option value="">automática (a melhor deste aparelho)</option></select></label>
        <label>Velocidade da voz <span class="ult-c-linha"><input type="range" class="ult-c-vel" min="0.8" max="1.3" step="0.05"><b class="ult-c-veln"></b><button type="button" class="ult-c-testa">testar voz</button></span></label>
        <label class="ult-ck"><input type="checkbox" class="ult-c-sons"> sons (zumbido ao ligar, estalo dos raios)</label>
        <label>Cidade do clima <span class="ult-c-linha"><input type="text" class="ult-c-cid" maxlength="60" autocomplete="off" spellcheck="false" placeholder="ex.: São Paulo"><button type="button" class="ult-c-busca">usar</button><button type="button" class="ult-c-tira" title="não usar clima">×</button></span></label>
        <p class="ult-c-msg" aria-live="polite"></p>
        <label>Música do Spotify (link de faixa, playlist, álbum, artista ou podcast) <span class="ult-c-linha"><input type="url" class="ult-c-mus" autocomplete="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…"><button type="button" class="ult-c-musok">pôr</button><button type="button" class="ult-c-mustira" title="tirar a música">×</button></span></label>
        <label class="ult-ck"><input type="checkbox" class="ult-c-musauto"> a música começa sozinha quando o Jarvis abre</label>
        <button type="button" class="ult-c-ouvir">ouvir a saudação de novo</button>
        <div class="ult-c-rot">Perguntas que eu não entendi <button type="button" class="ult-c-naocopia">copiar</button><button type="button" class="ult-c-naolimpa">limpar</button></div><p class="ult-c-naovazio">Nenhuma ainda.</p><ul class="ult-c-nao"></ul>
        <p class="ult-c-nota">Eu entendo por palavras-chave, sem IA. Para eu entender uma pergunta nova, ponha a palavra-chave no arquivo assets/ultimate-respostas.js (o começo dele explica como).</p>
        <p class="ult-c-nota">A cidade é enviada à Open-Meteo só para buscar o clima; o nome e as escolhas ficam só neste navegador. No comando de voz, o Chrome manda o áudio do que você fala para o reconhecimento de voz do Google; o site recebe só o texto. Diga "ajuda" para ver os comandos.</p>
      </div>
      <div class="ult-mus"><div class="ult-mus-cx"></div><p class="ult-mus-msg" hidden></p></div>
      <div class="ult-cantos" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
    ov.querySelector(".ult-ver").textContent = window.VERSAO || ""; ov.querySelector(".ult-usu").textContent = nome; ov.querySelector(".ult-ent").textContent = ENTRADAS[ent];
    ov.querySelectorAll(".ult-pn").forEach((a) => { const p = P[+a.dataset.i]; a.querySelector(".ult-pn-l span").textContent = p.letra; a.querySelector(".ult-pn-n").textContent = p.nome; a.querySelector(".ult-pn-d").textContent = p.id === "progresso" ? ((window.VERSOES && window.VERSOES.total) || 0) + " versões" : (D.mats[p.id] || 0) + " temas feitos"; });
    document.body.appendChild(ov); document.body.classList.add("ult-on"); aplicaTema(C0.tema, ov); if (prot) ov.classList.add("ult-protetor");
    if (window.ACESSO && window.ACESSO.jarvis && window.ACESSO.jarvis() && J.busca) J.busca.monta(ov.querySelector(".ult-busca"), "home");
    ov.addEventListener("submit", (e) => { const f = e.target; if (!f.classList || !f.classList.contains("ult-busca") || !U) return; const i = f.querySelector("input"), q = i.value.trim(); if (!q) return;
      if (/^(procura|procurar|pesquisa|pesquisar|busca|buscar|acha|achar)\b/i.test(q)) return; const r = comando(q, { digitado: true }); if (r && r.acao && r.acao !== "busca") { e.preventDefault(); e.stopPropagation(); i.value = ""; const pn = f.querySelector(".jb-painel"); if (pn) pn.hidden = true; } }, true);
    const cv = ov.querySelector("canvas"), g = cv.getContext("2d");
    U = { ov, cv, g, t: 0, t0: performance.now(), fase: rapido || prot || calmo() ? "idle" : "intro", nome, chama, ent, protetor: prot ? "so" : false, P, quadros: 0, amp: 0, ampV: 0, barras: new Float32Array(72), rastro: [], glitchT: 4 + Math.random() * 5, varreT: 2.5, ultPico: -9, espec: null,
      yaw: 0.4, pitch: -0.18, vy: 0, mx: -9999, my: -9999, mIn: false, tiltX: 0, tiltY: 0, arr: null, burst: 0, burstT: -9, aberto: false, ondas: [], faiscas: [], raios: [], raioT: 0, saindo: -1 };
    construir(); mede(); if (U.fase === "idle") { U.t = INTRO; pronto(true); }
    liga(); U.raf = requestAnimationFrame(quadro); pintaCfg(); if (!prot) { const C1 = cfg(); musica(C1.musicaAuto && !!spotify(C1.musica)); }
    if (prot) { /* protetor de tela: sem saudação, sem som */ } else if (U.fase === "intro") somLiga(); else setTimeout(saudacao, 350);
    if (U.fase === "intro") ov.querySelector(".ult-pular").focus({ preventScroll: true }); else ov.querySelector(".ult-nucleo").focus({ preventScroll: true });
  }
  /* pontos da esfera (espiral de Fibonacci), poeira em volta, arame e anéis */
  function construir() {
    const N = 950, pts = [];
    for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, f: R() * 6.28, s: 0.6 + R() * 1.4, dx: 0, dy: 0 }); }
    const poeira = []; for (let i = 0; i < 260; i++) { const a = R() * 6.283, b = Math.acos(2 * R() - 1), rr = 1.18 + R() * 0.55; poeira.push({ x: Math.sin(b) * Math.cos(a) * rr, y: Math.cos(b) * rr, z: Math.sin(b) * Math.sin(a) * rr, f: R() * 6.28 }); }
    /* faíscas da entrada: saem da borda e caem em espiral até um ponto da esfera */
    const W = innerWidth, H = innerHeight, chegada = [], v = U.ent, cx = W / 2, cy = H * 0.43, estrelas = [], dg = Math.hypot(W, H);
    if (v === 0) for (let k = 0; k < 28; k++) estrelas.push({ x: 40 + R() * (W - 80), y: 30 + R() * (H - 60), t: 0.1 + k * 0.035 });
    for (let i = 0; i < 900; i++) { const alvo = pts[(R() * N) | 0]; let x, y, t0 = 0.25 + R() * 1.25, d = 0.9 + R() * 0.6, giro = 0, trilha = 0.022;
      if (v === 1) { const lado = R() * 4 | 0, u = R(); x = lado === 0 ? u * W : lado === 1 ? W + 20 : lado === 2 ? u * W : -20; y = lado === 0 ? -20 : lado === 1 ? u * H : lado === 2 ? H + 20 : u * H; giro = (R() < 0.5 ? -1 : 1) * (1.2 + R() * 1.6); }
      else if (v === 0) { const e = estrelas[i % estrelas.length]; x = e.x + (R() - 0.5) * 30; y = e.y + (R() - 0.5) * 30; t0 = e.t + 0.6 + R() * 0.5; }
      else if (v === 2) { x = cx % 48 + Math.round((R() * W) / 48) * 48; y = cy % 48 + Math.round((R() * H) / 48) * 48; t0 = 0.25 + (1 - Math.hypot(x - cx, y - cy) / (dg * 0.6)) * 0.9 + R() * 0.12; }
      else if (v === 3) { x = cx + (R() - 0.5) * W * 0.95; y = -30 - R() * H * 0.7; t0 = 0.2 + R() * 1.1; d = 0.8 + R() * 0.5; trilha = 0.06; }
      else if (v === 4) { const esq = i % 2 === 0; x = esq ? -20 : W + 20; y = R() * H; giro = esq ? 2.6 : -2.6; }
      else if (v === 5) { const a = R() * 6.2832, r = dg * 0.56; x = cx + Math.cos(a) * r; y = cy + Math.sin(a) * r; t0 = 0.45 + R() * 0.18; d = 1.15 + R() * 0.25; }
      else { const k = i % 3, a = R() * 6.2832, r = Math.min(W, H) * (0.95 - k * 0.2); x = cx + Math.cos(a) * r; y = cy + Math.sin(a) * r * 0.62; t0 = 0.3 + k * 0.38 + R() * 0.2; giro = (k % 2 ? -1 : 1) * 1.5; }
      chegada.push({ x0: x, y0: y, alvo, t0, d, giro, trilha }); }
    U.estrelas = estrelas;
    const ANEIS = [{ r: 1.42, ax: 1.25, az: 0.1, v: 0.32, tipo: "traco" }, { r: 1.6, ax: 0.35, az: 0.9, v: -0.21, tipo: "pontos" }, { r: 1.28, ax: -0.6, az: -0.4, v: 0.55, tipo: "arcos" }, { r: 1.78, ax: 1.5, az: -0.15, v: -0.12, tipo: "marcas" }];
    Object.assign(U, { pts, poeira, chegada, ANEIS });
  }
  function mede() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75), W = innerWidth, H = innerHeight;
    U.cv.width = Math.round(W * dpr); U.cv.height = Math.round(H * dpr); U.cv.style.width = W + "px"; U.cv.style.height = H + "px"; U.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    U.W = W; U.H = H; U.cx = W / 2; U.cy = H * 0.43; U.R = Math.min(W, H) * 0.165;
    const nc = U.ov.querySelector(".ult-nucleo"), rn = U.R * 0.62; Object.assign(nc.style, { left: U.cx - rn + "px", top: U.cy - rn + "px", width: rn * 2 + "px", height: rn * 2 + "px" });
    const yt = Math.min(H - 150, U.cy + U.R * 2.32); U.ov.querySelector(".ult-tit").style.top = yt + "px"; U.ov.querySelector(".ult-dica").style.top = Math.max(14, U.cy - U.R * 2.62) + "px"; U.ov.querySelector(".ult-fala").style.top = Math.max(14, U.cy - U.R * 2.62) + "px"; /* a legenda da fala aparece no lugar da dica e some depois */
    U.ov.querySelector(".ult-busca").style.top = Math.min(H - 64, yt + 74) + "px"; U.ov.querySelector(".ult-resp").style.top = Math.max(14, U.cy - U.R * 2.62) + 74 + "px";
    /* painéis numa elipse em volta, sem o alto (título do canto) nem o centro de baixo (busca) */
    const n = U.P.length, rx = Math.min(W * 0.38, U.R * 3.1), ry = Math.min(H * 0.36, U.R * 2.05); U.alvos = [];
    for (let i = 0; i < n; i++) { const ang = Math.PI * 0.86 + (i / Math.max(1, n - 1)) * Math.PI * 1.28; /* do lado de baixo à esquerda, por cima, ao de baixo à direita */
      const x = U.cx + Math.cos(ang) * rx, y = U.cy + Math.sin(ang) * ry; U.alvos.push({ x: clamp(x, 100, W - 100), y: clamp(y, 70, H - 120) }); }
    /* os painéis desviam dos quadros dos cantos (o da direita cresce quando o clima chega) */
    const huds = [...U.ov.querySelectorAll(".ult-hud")].map((e) => ({ l: e.offsetLeft - 8, t: e.offsetTop - 8, r: e.offsetLeft + e.offsetWidth + 8, b: e.offsetTop + e.offsetHeight + 8 }));
    const bate = (A, h) => A.x - 84 < h.r && A.x + 84 > h.l && A.y - 46 < h.b && A.y + 23 > h.t, outros = (A) => U.alvos.some((B) => B !== A && Math.abs(B.x - A.x) < 176 && Math.abs(B.y - A.y) < 77);
    U.alvos.forEach((A) => { for (const h of huds) { if (!bate(A, h)) continue; const x0 = A.x, y0 = A.y; A.x = A.x > W / 2 ? h.l - 86 : h.r + 86; /* primeiro para o lado, em direção ao centro */
      if (outros(A) || bate(A, h)) { A.x = x0; A.y = h.t < H / 2 ? h.b + 46 : h.t - 23; if (outros(A)) A.y = y0; } } A.y = clamp(A.y, 70, H - 120); });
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
    /* nível de voz: o microfone (medido) enquanto ouve um comando; a fala estimada enquanto o Jarvis fala */
    const nm = micNivel(), nf = nivelFala(), alvoA = Math.max(nm, nf); U.amp = lerp(U.amp, alvoA, alvoA > U.amp ? 0.5 : 0.3); const A = parado ? 0 : U.amp;
    if (A > 0.82 && t - U.ultPico > 0.28) { U.ultPico = t; U.ondas.push({ x: cx, y: cy, t, r: U.R * (2.2 + A), c: A > 1 ? OURO : AZUL }); if (A > 1) for (let i = 0; i < 18; i++) { const a = R() * 6.283, v2 = 160 + R() * 260; U.faiscas.push({ x: cx, y: cy, vx: Math.cos(a) * v2, vy: Math.sin(a) * v2, t, d: 0.5 + R() * 0.4, c: OURO }); } }
    if (U.fase === "intro" && t >= INTRO) { U.fase = "idle"; pronto(false); saudacao(); }
    if (U.fase === "intro") intro(t);
    /* rotação: sozinha + arrasto com inércia + o mouse inclina */
    if (!parado) { U.yaw += dt * (U.protetor ? 0.1 : 0.22) + U.vy * dt + A * dt * 0.6; U.vy *= Math.pow(0.12, dt); }
    const alvoTX = U.mIn ? ((U.my - cy) / H) * 0.7 : 0, alvoTY = U.mIn ? ((U.mx - cx) / W) * 0.8 : 0; U.tiltX = lerp(U.tiltX, alvoTX, 0.06); U.tiltY = lerp(U.tiltY, alvoTY, 0.06);
    const yaw = U.yaw + U.tiltY, pitch = U.pitch + U.tiltX;
    const sai = U.saindo >= 0 ? ease((t - U.saindo) / 0.85) : 0, escala = 1 - sai;
    g.clearRect(0, 0, W, H);
    /* fundo: grade azul e a linha de varredura */
    const apar = U.fase === "intro" ? ease((t - 0.05) / 0.7) : 1;
    g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(3,7,14,${0.94 * apar + 0.06})`; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    g.strokeStyle = cor(AZUL, 0.05 * apar * escala); g.lineWidth = 1; g.beginPath(); for (let x = (cx % 48); x < W; x += 48) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = (cy % 48); y < H; y += 48) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
    dadosFundo(t, apar * escala);
    const vy = ((t * 0.18) % 1.2) * H; const gv = g.createLinearGradient(0, vy - 80, 0, vy); gv.addColorStop(0, cor(AZUL, 0)); gv.addColorStop(1, cor(AZUL, 0.06 * apar)); g.fillStyle = gv; g.fillRect(0, vy - 80, W, 80);
    /* esfera: quanto já se formou */
    const forma = U.fase === "intro" ? ease((t - 1.1) / 1.7) : 1, arame = U.fase === "intro" ? ease((t - 1.6) / 1.5) : 1;
    const hov = U.mIn && Math.hypot(U.mx - cx, U.my - cy) < U.R * 0.62, pulso = 0.5 + 0.5 * Math.sin(t * 2.4);
    /* halo do núcleo */
    const nucleo = (U.fase === "intro" ? ease((t - 3.3) / 0.4) : 1) * escala, rh = U.R * (1.25 + 0.08 * pulso + (hov ? 0.18 : 0) + U.burst * 0.4 + A * 0.55);
    if (nucleo > 0) { const gh = g.createRadialGradient(cx, cy, 0, cx, cy, rh); gh.addColorStop(0, cor(luz(OURO, 0.6), 0.55 * nucleo)); gh.addColorStop(0.18, cor(OURO, 0.32 * nucleo)); gh.addColorStop(0.55, cor(OURO, 0.07 * nucleo)); gh.addColorStop(1, cor(OURO, 0)); g.fillStyle = gh; g.fillRect(cx - rh, cy - rh, rh * 2, rh * 2); }
    /* arame: paralelos e meridianos, mais fortes na frente */
    if (arame > 0) { g.lineWidth = 1;
      const linha = (fn, n) => { const L = []; for (let k = 0; k <= n; k++) L.push(proj(gira(fn(k / n), yaw, pitch), escala)); const m = Math.max(1, Math.floor(L.length * arame)); for (let k = 1; k < m; k++) { const a = L[k - 1], b = L[k], fr = (b.z + a.z) / 2; g.strokeStyle = cor(OURO, (fr < 0 ? 0.42 : 0.12) * escala); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } };
      for (let la = -60; la <= 60; la += 20) { const y = Math.sin((la * Math.PI) / 180), r = Math.cos((la * Math.PI) / 180); linha((u) => ({ x: Math.cos(u * 6.2832) * r, y, z: Math.sin(u * 6.2832) * r }), 56); }
      for (let lo = 0; lo < 12; lo++) { const a = (lo / 12) * Math.PI; linha((u) => { const b = u * Math.PI; return { x: Math.sin(b) * Math.cos(a), y: Math.cos(b), z: Math.sin(b) * Math.sin(a) }; }, 40); } }
    /* pontos da esfera: brilham, piscam e fogem do mouse */
    if (forma > 0) { const raioM = 120;
      for (const p of U.pts) { const onda = A > 0.01 ? A * (0.035 + 0.06 * Math.sin(p.y * 9 + t * 15 + p.f)) : 0, q = proj(gira(p, yaw, pitch), escala * (1 + U.burst * 0.05 + onda)); let ox = 0, oy = 0;
        if (U.mIn) { const dx = q.x - U.mx, dy = q.y - U.my, d = Math.hypot(dx, dy); if (d < raioM && d > 0.1) { const f = Math.pow(1 - d / raioM, 2) * 30; ox = (dx / d) * f; oy = (dy / d) * f; } }
        p.dx = lerp(p.dx, ox, 0.18); p.dy = lerp(p.dy, oy, 0.18);
        const frente = q.z < 0, br = (frente ? 0.85 : 0.28) * (0.65 + 0.35 * Math.sin(t * 3 + p.f)) * forma, s = p.s * q.k * (frente ? 1.3 : 0.9);
        g.fillStyle = cor(OURO, br); g.fillRect(q.x + p.dx - s / 2, q.y + p.dy - s / 2, s, s); }
      for (const p of U.poeira) { const q = proj(gira(p, -yaw * 0.6, pitch * 0.6), escala); const a = (0.18 + 0.15 * Math.sin(t * 1.7 + p.f)) * forma; g.fillStyle = cor(OURO, a); g.fillRect(q.x, q.y, 1.4, 1.4); } }
    /* anéis */
    U.ANEIS.forEach((A, i) => { const ap = U.fase === "intro" ? ease((t - 2.0 - i * 0.28) / 0.8) : 1; if (ap <= 0) return; const rot = t * A.v * (parado ? 0 : 1), n = 120, L = [];
      for (let k = 0; k <= n * ap; k++) { const u = (k / n) * 6.2832 + rot; let p = { x: Math.cos(u) * A.r, y: 0, z: Math.sin(u) * A.r }; const ca = Math.cos(A.ax), sa = Math.sin(A.ax); p = { x: p.x, y: p.y * ca - p.z * sa, z: p.y * sa + p.z * ca }; const cz = Math.cos(A.az), sz = Math.sin(A.az); p = { x: p.x * cz - p.y * sz, y: p.x * sz + p.y * cz, z: p.z }; L.push(proj(gira(p, yaw * 0.5, pitch), escala)); }
      g.lineWidth = A.tipo === "traco" ? 1.6 : 1.1;
      if (L.length > 20 && ap >= 1) { const j = Math.floor(((t * 0.09 * (i + 1)) % 1) * (L.length - 1)), s = L[j]; for (let k = 0; k < 8; k++) { const q = L[(j - k + L.length) % L.length]; g.fillStyle = cor(luz(AZUL, 0.5), (0.7 - k * 0.08) * (s.z < 0 ? 1 : 0.4) * escala); g.fillRect(q.x - 1.5, q.y - 1.5, 3, 3); } }
      for (let k = 1; k < L.length; k++) { const a = L[k - 1], b = L[k]; const on = A.tipo === "traco" ? (k % 10 < 7) : A.tipo === "arcos" ? (k % 40 < 22) : A.tipo === "pontos" ? (k % 3 === 0) : (k % 6 === 0); if (!on) continue; g.strokeStyle = cor(OURO, (b.z < 0 ? 0.6 : 0.2) * escala); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        if (A.tipo === "marcas" && k % 12 === 0) { const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy) || 1; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + (dx / d) * 7, b.y + (dy / d) * 7); g.stroke(); } } });
    /* anel de HUD plano, com marcas, em volta de tudo */
    { const ap = U.fase === "intro" ? ease((t - 3.0) / 0.9) : 1; if (ap > 0) { const r1 = U.R * 2.15 * escala; g.strokeStyle = cor(OURO, 0.22 * ap); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r1, -Math.PI / 2, -Math.PI / 2 + 6.2832 * ap); g.stroke();
      for (let k = 0; k < 72 * ap; k++) { const a = (k / 72) * 6.2832 - (parado ? 0 : t * 0.05), l = k % 6 === 0 ? 9 : 4; g.beginPath(); g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.lineTo(cx + Math.cos(a) * (r1 + l), cy + Math.sin(a) * (r1 + l)); g.stroke(); }
      g.strokeStyle = cor(AZUL, 0.35 * ap); g.lineWidth = 2; const a0 = (parado ? 0 : t * 0.4); g.beginPath(); g.arc(cx, cy, r1 + 16, a0, a0 + 0.7); g.stroke(); g.beginPath(); g.arc(cx, cy, r1 + 16, a0 + Math.PI, a0 + Math.PI + 0.7); g.stroke(); } }
    /* núcleo */
    barrasVoz(t, A, nucleo); hexagono(t, nucleo, A, parado);
    if (nucleo > 0) { const rc = U.R * (0.16 + 0.03 * pulso + (hov ? 0.05 : 0) + A * 0.12) ; const gc = g.createRadialGradient(cx, cy, 0, cx, cy, rc * 2.2); gc.addColorStop(0, cor(luz(OURO, 0.88), 0.95 * nucleo)); gc.addColorStop(0.35, cor(luz(OURO, 0.3), 0.7 * nucleo)); gc.addColorStop(1, cor(OURO, 0)); g.fillStyle = gc; g.beginPath(); g.arc(cx, cy, rc * 2.2, 0, 6.2832); g.fill();
      g.strokeStyle = cor(AZUL, (0.35 + 0.5 * U.burst) * nucleo); g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, rc * 1.25, 0, 6.2832); g.stroke(); }
    /* raios azuis até os painéis */
    raios(t);
    /* faíscas da entrada */
    if (U.fase === "intro") faiscas(t, yaw, pitch);
    /* ondas de clique e faíscas soltas */
    U.ondas = U.ondas.filter((o) => t - o.t < 0.9); U.ondas.forEach((o) => { const k = (t - o.t) / 0.9; g.strokeStyle = cor(o.c, o.dentro ? 0.6 * k : 0.5 * (1 - k)); g.lineWidth = o.dentro ? 2.2 : 1.5; g.beginPath(); g.arc(o.x, o.y, o.dentro ? Math.max(4, o.r * (1 - ease(k))) : 6 + k * o.r, 0, 6.2832); g.stroke(); });
    if (U.implode !== undefined && t - U.implode > 0.55 && t - U.implode < 0.95) { const k = (t - U.implode - 0.55) / 0.4, rr = U.R * (0.5 + 1.4 * k); const gi = g.createRadialGradient(cx, cy, 0, cx, cy, rr); gi.addColorStop(0, cor(luz(AZUL, 0.6), 0.5 * (1 - k))); gi.addColorStop(1, cor(AZUL, 0)); g.fillStyle = gi; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); }
    U.faiscas = U.faiscas.filter((f) => t - f.t < f.d); U.faiscas.forEach((f) => { const k = Math.max(0, (t - f.t) / f.d), x = f.x + f.vx * (f.puxa ? ease(k) : k), y = f.y + f.vy * (f.puxa ? ease(k) : k) + (f.puxa ? 0 : 40 * k * k); g.fillStyle = cor(f.c, 0.9 * (1 - k)); g.fillRect(x - 1, y - 1, 2.2, 2.2); });
    /* explosão da entrada: clarão e onda de choque */
    if (U.fase === "intro" && t > 3.45) { const k = t - 3.45; const fl = Math.exp(-k * 5); g.fillStyle = cor(luz(OURO, 0.55), 0.55 * fl); g.fillRect(0, 0, W, H); const rs = k * Math.max(W, H) * 0.85; g.strokeStyle = cor(OURO, 0.6 * Math.exp(-k * 1.6)); g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rs, 0, 6.2832); g.stroke(); g.strokeStyle = cor(AZUL, 0.4 * Math.exp(-k * 1.6)); g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, rs * 0.82, 0, 6.2832); g.stroke(); }
    rastroMouse(t, parado);
    varredura(t, dt, parado);
    /* mira do cursor */
    if (U.mIn && !parado && U.fase === "idle" && !U.protetor) { const s = hov ? 20 : 13, a = t * 1.6; g.strokeStyle = cor(hov ? AZUL : OURO, 0.75); g.lineWidth = 1.3; for (let k = 0; k < 4; k++) { const b = a + (k * Math.PI) / 2; g.beginPath(); g.arc(U.mx, U.my, s, b, b + 0.8); g.stroke(); } }
    if (U.aberto) miniEsferas(t, parado);
    U.burst = Math.max(0, U.burst - dt * 1.4);
    if (U.saindo >= 0 && t - U.saindo > 0.9) remove();
  }
  /* anel de barras em volta do núcleo: com o microfone, o espectro de verdade; com a fala, barras puxadas pelo nível estimado */
  function barrasVoz(t, A, nucleo) { const g = U.g, n = U.barras.length, r0 = U.R * 0.5, cx = U.cx, cy = U.cy;
    for (let k = 0; k < n; k++) { let alvo; if (U.espec) { const m = k < n / 2 ? k : n - 1 - k, j = Math.min(U.espec.length - 1, Math.floor(Math.pow(m / (n / 2), 1.6) * U.espec.length * 0.55) + 1); alvo = (U.espec[j] / 255) * 1.3 * Math.min(1.4, 0.4 + U.amp); }
      else alvo = A * (0.45 + 0.55 * Math.abs(Math.sin(k * 1.7 + t * 9) * Math.cos(k * 0.6 - t * 5))); U.barras[k] = lerp(U.barras[k], alvo, 0.35); }
    let soma = 0; for (let k = 0; k < n; k++) soma += U.barras[k]; if (soma < 0.4 || nucleo <= 0) return;
    g.lineWidth = 2.2; for (let k = 0; k < n; k++) { const b = U.barras[k]; if (b < 0.02) continue; const a = (k / n) * 6.2832 - Math.PI / 2, h = U.R * 0.55 * b; g.strokeStyle = cor(k % 2 ? AZUL : OURO, Math.min(0.9, 0.25 + b) * nucleo); g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * (r0 + h), cy + Math.sin(a) * (r0 + h)); g.stroke(); } }
  /* moldura hexagonal que gira em volta do núcleo */
  function hexagono(t, nucleo, A, parado) { if (nucleo <= 0) return; const g = U.g, r = U.R * (0.7 + A * 0.08); for (const [s, v, al] of [[1, 0.25, 0.32], [-1, 0.4, 0.18]]) { const a0 = parado ? 0 : t * v * s; g.strokeStyle = cor(AZUL, (al + A * 0.3) * nucleo); g.lineWidth = 1; g.beginPath();
    for (let k = 0; k <= 6; k++) { const a = a0 + (k * Math.PI) / 3, rr = r * (s > 0 ? 1 : 1.12); const x = U.cx + Math.cos(a) * rr, y = U.cy + Math.sin(a) * rr; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
  /* colunas de dados que descem nas laterais (letras do próprio sistema) */
  const DADOS = "0123456789ABCDEFΣΔΩλπ∫";
  function dadosFundo(t, al) { if (al <= 0 || calmo()) return; const g = U.g; g.font = "11px ui-monospace, Menlo, monospace"; g.textAlign = "center";
    for (let c = 0; c < 8; c++) { const x = c < 4 ? 30 + c * 22 : U.W - 30 - (c - 4) * 22, vel = 26 + c * 7, off = (t * vel + c * 97) % (U.H + 200);
      for (let k = 0; k < 16; k++) { const y = off - k * 15; if (y < -15 || y > U.H) continue; const ch = DADOS[(c * 7 + k * 3 + Math.floor(t * 3 + c)) % DADOS.length]; g.fillStyle = cor(k === 0 ? luz(AZUL, 0.6) : AZUL, (k === 0 ? 0.5 : 0.22 * (1 - k / 16)) * al); g.fillText(ch, x, y); } } }
  /* rastro do mouse: partículas que seguem o cursor */
  function rastroMouse(t, parado) { if (parado || U.protetor) return; const g = U.g; U.rastro = U.rastro.filter((p) => t - p.t < 0.55);
    for (let k = 1; k < U.rastro.length; k++) { const a = U.rastro[k - 1], b = U.rastro[k], vida = 1 - (t - b.t) / 0.55; g.strokeStyle = cor(luz(OURO, 0.3), 0.5 * vida); g.lineWidth = 2.4 * vida; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
  /* varredura de tempos em tempos e falhas de holograma de leve */
  function varredura(t, dt, parado) { if (parado) return; const g = U.g, { W, H } = U;
    if (U.fase === "idle") { const per = 9, k = ((t - U.varreT) % per) / 1.4; if (t > U.varreT && k <= 1) { const y = ease(k) * H; const gv = g.createLinearGradient(0, y - 46, 0, y + 2); gv.addColorStop(0, cor(AZUL, 0)); gv.addColorStop(1, cor(luz(AZUL, 0.5), 0.22)); g.fillStyle = gv; g.fillRect(0, y - 46, W, 48); g.fillStyle = cor(luz(AZUL, 0.7), 0.5); g.fillRect(0, y, W, 1.2); } }
    if (U.fase === "idle" && t > U.glitchT) { if (!U.glitch) { U.glitch = { t0: t, n: 3 + ((R() * 3) | 0), s: [] }; for (let i = 0; i < U.glitch.n; i++) U.glitch.s.push({ y: R() * H, h: 6 + R() * 26, dx: (R() - 0.5) * 50 }); U.ov.classList.add("ult-glitch"); }
      if (t - U.glitch.t0 < 0.16) { const dpr = U.cv.width / W; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; for (const s of U.glitch.s) { try { g.drawImage(U.cv, 0, s.y * dpr, U.cv.width, s.h * dpr, s.dx * dpr, s.y * dpr, U.cv.width, s.h * dpr); } catch (e) {} } g.restore(); g.fillStyle = cor(AZUL, 0.06); for (const s of U.glitch.s) g.fillRect(0, s.y, W, s.h); }
      else { U.glitch = null; U.glitchT = t + 7 + R() * 7; U.ov.classList.remove("ult-glitch"); } } }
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
    sub.textContent = t > 4.7 ? "modo Ultimate · bem-vindo de volta, " + U.chama : "";
    if (t > 5.0) ov.classList.add("ult-hud-on");
  }
  /* o que cada entrada desenha além das faíscas */
  function extraEntrada(t) { const g = U.g, v = U.ent, { W, H, cx, cy } = U, some = clamp(1 - (t - 2.6) / 0.8, 0, 1); if (some <= 0) return;
    if (v === 0) { for (let k = 0; k < U.estrelas.length; k++) { const e = U.estrelas[k], a = clamp((t - e.t) / 0.3, 0, 1) * some; if (a <= 0) continue; g.fillStyle = cor(luz(OURO, 0.6), a); g.beginPath(); g.arc(e.x, e.y, 2.4, 0, 6.2832); g.fill(); const n = U.estrelas[k + 1]; if (n && t > n.t) { g.strokeStyle = cor(AZUL, 0.35 * a); g.lineWidth = 1; g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(n.x, n.y); g.stroke(); } } }
    else if (v === 2) { const a = 0.22 * Math.sin(clamp(t / 2, 0, 1) * Math.PI) * some; g.strokeStyle = cor(AZUL, a); g.lineWidth = 1; g.beginPath(); for (let x = cx % 48; x < W; x += 48) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = cy % 48; y < H; y += 48) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); }
    else if (v === 5) { const k = clamp((t - 0.3) / 1.3, 0, 1), r = Math.hypot(W, H) * 0.56 * (1 - ease(k)) + U.R * ease(k); g.strokeStyle = cor(AZUL, 0.7 * (1 - k * 0.6) * some); g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, r, 0, 6.2832); g.stroke(); }
    else if (v === 6) { for (let k = 0; k < 3; k++) { const a = clamp((t - 0.1 - k * 0.3) / 0.4, 0, 1) * clamp(1 - (t - 0.6 - k * 0.38) / 1.2, 0, 1); if (a <= 0) continue; const r = Math.min(W, H) * (0.95 - k * 0.2); g.strokeStyle = cor(k % 2 ? AZUL : OURO, 0.35 * a); g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy, r, r * 0.62, 0, 0, 6.2832); g.stroke(); } }
    else if (v === 4) { const a = 0.3 * clamp(1 - Math.abs(t - 1.2) / 1.2, 0, 1); g.strokeStyle = cor(AZUL, a); g.lineWidth = 1.2; for (const s of [-1, 1]) { g.beginPath(); for (let k = 0; k <= 80; k++) { const u = k / 80, r = U.R * (1 + u * 5), an = s * (u * 7 - t * 2); const x = cx + Math.cos(an) * r * s, y = cy + Math.sin(an) * r * 0.7; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } } }
  function faiscas(t, yaw, pitch) { const g = U.g; extraEntrada(t);
    for (const c of U.chegada) { const k = (t - c.t0) / c.d; if (k <= 0 || k >= 1.08) continue; const e = ease(Math.min(1, k)), q = proj(gira(c.alvo, yaw, pitch)), ang = (1 - e) * c.giro;
      const bx = lerp(c.x0, q.x, e) - U.cx, by = lerp(c.y0, q.y, e) - U.cy, x = U.cx + bx * Math.cos(ang) - by * Math.sin(ang), y = U.cy + bx * Math.sin(ang) + by * Math.cos(ang);
      const e2 = ease(Math.max(0, k - c.trilha)), bx2 = lerp(c.x0, q.x, e2) - U.cx, by2 = lerp(c.y0, q.y, e2) - U.cy, a2 = (1 - e2) * c.giro, x2 = U.cx + bx2 * Math.cos(a2) - by2 * Math.sin(a2), y2 = U.cy + bx2 * Math.sin(a2) + by2 * Math.cos(a2);
      const al = k < 1 ? 1 : (1.08 - k) / 0.08; g.strokeStyle = cor(OURO, 0.55 * al); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke();
      g.fillStyle = cor(luz(OURO, 0.7), 0.95 * al); g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6); g.fillStyle = cor(OURO, 0.18 * al); g.fillRect(x - 4, y - 4, 8, 8); } }
  function raios(t) { const g = U.g; if (!U.aberto && U.burst <= 0) return;
    if (t - U.raioT > (calmo() ? 9e9 : 0.07) || !U.raios.length) { U.raioT = t; U.raios = [];
      U.P.forEach((p, i) => { const c = centroPn(i); if (!c) return; const a = Math.atan2(c.y - U.cy, c.x - U.cx), x0 = U.cx + Math.cos(a) * U.R * 0.3, y0 = U.cy + Math.sin(a) * U.R * 0.3; const seg = []; raio(x0, y0, c.x, c.y, Math.hypot(c.x - x0, c.y - y0) * 0.18, 6, seg); U.raios.push({ seg, i }); }); }
    const forte = clamp(U.burst * 1.2 + 0.3 + (Math.sin(t * 7) > 0.96 ? 0.5 : 0), 0, 1.4);
    for (const r of U.raios) { g.strokeStyle = cor(AZUL, 0.16 * forte); g.lineWidth = 5; g.beginPath(); r.seg.forEach((s) => { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); }); g.stroke();
      g.strokeStyle = cor(luz(AZUL, 0.5), 0.75 * forte); g.lineWidth = 1.2; g.beginPath(); r.seg.forEach((s) => { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); }); g.stroke(); } }
  /* fim da entrada: título, painel de cima e de baixo */
  function pronto(direto) { const ov = U.ov; ov.classList.add("ult-tit-on", "ult-hud-on", "ult-pronto"); ov.querySelector(".ult-nome").textContent = "J.A.R.V.I.S."; ov.querySelector(".ult-sub").textContent = "modo Ultimate · bem-vindo de volta, " + U.chama; ov.querySelector(".ult-pular").hidden = true; if (direto) ov.classList.add("ult-direto"); }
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
    U.move = (e) => { if (!U) return; U.mx = e.clientX; U.my = e.clientY; U.mIn = true; const ul = U.rastro[U.rastro.length - 1]; if (!ul || Math.hypot(ul.x - e.clientX, ul.y - e.clientY) > 4) { U.rastro.push({ x: e.clientX, y: e.clientY, t: U.t }); if (U.rastro.length > 40) U.rastro.shift(); if (R() < 0.25 && !calmo()) U.faiscas.push({ x: e.clientX, y: e.clientY, vx: (R() - 0.5) * 60, vy: (R() - 0.5) * 60 - 20, t: U.t, d: 0.45, c: R() < 0.5 ? OURO : AZUL }); } if (U.arr) { const dx = e.clientX - U.arr.x; U.arr.x = e.clientX; U.arr.mov += Math.abs(dx); U.yaw += dx * 0.006; U.vy = dx * 0.35; } };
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
  function pintaCfg() { if (!U) return; const c = cfg(), q = (s) => U.ov.querySelector(s); q(".ult-c-nome").value = c.nome; q(".ult-c-nome").placeholder = U.nome; q(".ult-c-voz").checked = c.voz; listaVozes(); q(".ult-c-vel").value = String(c.vel); q(".ult-c-veln").textContent = c.vel.toFixed(2).replace(".", ",") + "×"; q(".ult-c-prot").checked = c.protetor; q(".ult-c-protmin").value = String(c.protetorMin); U.ov.querySelectorAll(".ult-c-tema").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tema === c.tema))); q(".ult-c-sons").checked = c.sons; q(".ult-c-cid").value = c.cidade ? c.cidade.n : ""; q(".ult-c-mus").value = c.musica; q(".ult-c-musauto").checked = c.musicaAuto; pintaNao(); }
  function listaVozes() { if (!U) return; const sel = U.ov.querySelector(".ult-c-vozes"), vs = vozesPt().sort((a, b) => nota(b) - nota(a)), esc = cfg().vozNome; while (sel.options.length > 1) sel.remove(1);
    vs.forEach((v) => { const o = document.createElement("option"); o.value = v.name; o.textContent = `${v.name} (${v.lang})`; sel.appendChild(o); }); sel.value = vs.some((v) => v.name === esc) ? esc : ""; }
  /* Spotify: o reprodutor oficial com a API deles (open.spotify.com/embed/iframe-api/v1), que permite mandar tocar (play).
     A documentação avisa que tocar sem interação "pode não funcionar em todos os navegadores": o site confere se tocou de verdade
     (evento playback_update) e, se não, toca no primeiro clique. Se a API não carregar, fica o reprodutor simples (sem tocar sozinho). */
  let SPAPI = null, spEspera = [];
  const spSolta = (api) => { const L = spEspera; spEspera = []; L.forEach((f) => f(api)); };
  function apiSpotify(cb) { if (SPAPI) return cb(SPAPI); spEspera.push(cb); if (document.getElementById("ult-sp-api")) return;
    const antes = window.onSpotifyIframeApiReady; window.onSpotifyIframeApiReady = (api) => { SPAPI = api; if (typeof antes === "function") try { antes(api); } catch (e) {} spSolta(api); };
    const sc = document.createElement("script"); sc.id = "ult-sp-api"; sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true; sc.onerror = () => { sc.remove(); spSolta(null); }; document.body.appendChild(sc);
    setTimeout(() => { if (!SPAPI) spSolta(null); }, 7000); }
  function msgMusica(t) { if (!U) return; const e = U.ov.querySelector(".ult-mus-msg"); e.textContent = t; e.hidden = !t; }
  function spDestroi(u) { u = u || U; if (u && u.sp) { clearTimeout(u.sp.conf); if (u.sp.um) { removeEventListener("pointerdown", u.sp.um, true); removeEventListener("keydown", u.sp.um, true); } if (u.sp.ctrl) try { u.sp.ctrl.destroy(); } catch (e) {} u.sp = null; } }
  function tocaMusica() { if (!U || !U.sp) return; const S = U.sp; S.querTocar = true; if (!S.ctrl || !S.pronto) return; S.pedidos++; try { S.ctrl.play(); } catch (e) {}
    clearTimeout(S.conf); S.conf = setTimeout(() => { if (!U || U.sp !== S || S.tocando || S.um) return;
      msgMusica("O navegador não deixou a música começar sozinha: ela começa no seu próximo clique (ou aperte o play aqui)."); gaveta(true);
      S.um = () => { removeEventListener("pointerdown", S.um, true); removeEventListener("keydown", S.um, true); S.um = null; if (U && U.sp === S && !S.tocando) { S.pedidos++; try { S.ctrl.play(); } catch (e) {} } };
      addEventListener("pointerdown", S.um, true); addEventListener("keydown", S.um, true); }, 3000); }
  function iframeSimples(dentro, m) { dentro.textContent = ""; const fr = document.createElement("iframe"); fr.src = m.src; fr.dataset.src = m.src; fr.title = "Spotify"; fr.loading = "lazy"; fr.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"; fr.height = m.tipo === "track" || m.tipo === "episode" ? "152" : "232"; dentro.appendChild(fr); }
  function musica(tocar) { if (!U) return; const m = spotify(cfg().musica), cx = U.ov.querySelector(".ult-mus"), dentro = cx.querySelector(".ult-mus-cx"), bm = U.ov.querySelector(".ult-mus-bt"); bm.hidden = !m; if (!m) { spDestroi(); dentro.textContent = ""; msgMusica(""); gaveta(false); return; }
    if (U.sp && U.sp.uri === m.uri) { if (tocar) tocaMusica(); return; }
    spDestroi(); dentro.textContent = ""; msgMusica(""); const alvo = document.createElement("div"); dentro.appendChild(alvo); const eu = U, h = m.tipo === "track" || m.tipo === "episode" ? "152" : "232";
    U.sp = { uri: m.uri, ctrl: null, pronto: false, tocando: false, pedidos: 0, querTocar: false }; const S = U.sp;
    apiSpotify((api) => { if (U !== eu || U.sp !== S) return; const plano = () => { S.semApi = true; iframeSimples(dentro, m); if (S.querTocar) msgMusica("O reprodutor do Spotify não deixou o site dar o play: aperte o play aqui."); };
      if (!api) return plano();
      try { api.createController(alvo, { uri: m.uri, width: "100%", height: h }, (ctrl) => { if (U !== eu || U.sp !== S) { try { ctrl.destroy(); } catch (e) {} return; } S.ctrl = ctrl;
        ctrl.addListener("playback_update", (e) => { if (!e || !e.data || U !== eu || U.sp !== S) return; S.tocando = !e.data.isPaused; bm.textContent = S.tocando ? "♪ tocando" : "♪ música"; if (S.tocando) msgMusica(""); });
        ctrl.addListener("ready", () => { if (U !== eu || U.sp !== S) return; S.pronto = true; if (S.querTocar) tocaMusica(); }); }); } catch (e) { plano(); } });
    if (tocar) tocaMusica(); }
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
    q(".ult-c-musok").addEventListener("click", () => { const v = q(".ult-c-mus").value.trim(); if (!spotify(v)) { msg.textContent = "Esse link não é de open.spotify.com (faixa, playlist, álbum, artista, podcast ou episódio)."; return; } poeCfg({ musica: v }); musica(true); gaveta(true); msg.textContent = "Música posta. Aperte o play no reprodutor; o botão ♪ abre e fecha a gaveta."; });
    q(".ult-c-musauto").addEventListener("change", (e) => poeCfg({ musicaAuto: e.target.checked }));
    q(".ult-c-mustira").addEventListener("click", () => { poeCfg({ musica: "" }); q(".ult-c-mus").value = ""; musica(); msg.textContent = "Música tirada."; });
    q(".ult-c-ouvir").addEventListener("click", () => saudacao());
    q(".ult-c-naocopia").addEventListener("click", async () => { const t = naoLista().map((x) => x.t).join("\n"); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {}
      if (!ok) { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); }
      msg.textContent = ok ? "Lista copiada: cole no chat para ensinar as palavras que faltam." : "Não consegui copiar; mande um print da lista."; });
    q(".ult-c-naolimpa").addEventListener("click", () => { try { localStorage.removeItem(NAO); } catch (e) {} pintaNao(); });
    q(".ult-c-vozes").addEventListener("change", (e) => poeCfg({ vozNome: e.target.value }));
    q(".ult-c-vel").addEventListener("input", (e) => { const v = +e.target.value; poeCfg({ vel: v }); q(".ult-c-veln").textContent = v.toFixed(2).replace(".", ",") + "×"; });
    q(".ult-c-testa").addEventListener("click", () => fala(`Olá, ${cfg().nome || NOME_PADRAO}. Esta é a minha voz. Todos os sistemas prontos.`));
    if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", listaVozes);
    U.ov.querySelectorAll(".ult-c-tema").forEach((b) => b.addEventListener("click", () => tema(b.dataset.tema)));
    q(".ult-c-prot").addEventListener("change", (e) => poeCfg({ protetor: e.target.checked })); q(".ult-c-protmin").addEventListener("change", (e) => poeCfg({ protetorMin: +e.target.value }));
    q(".ult-mic-bt").addEventListener("click", () => ouve());
    q(".ult-mus-bt").addEventListener("click", () => gaveta(!q(".ult-mus").classList.contains("on"))); }
  function relogio() { if (!U) return; const d = new Date(), z = (n) => String(n).padStart(2, "0"); U.ov.querySelector(".ult-relogio").textContent = `${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`; U.ov.querySelector(".ult-prot-h").textContent = `${z(d.getHours())}:${z(d.getMinutes())}`; U.ov.querySelector(".ult-prot-d").textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); U.ov.querySelector(".ult-data").textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); }
  /* sair: tudo se recolhe para o núcleo (0,9 s) e o modo desliga */
  function despedida() { const nome = cfg().nome || NOME_PADRAO, d = new Date(), k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); let x = null; try { x = (JSON.parse(localStorage.getItem("jarvis:dias") || "{}") || {})[k]; } catch (e) {}
    const f = x && x.f > 0 ? Math.floor(x.f / 60) : 0, a = x && x.a > 0 ? x.a : 0;
    if (f >= 1) return `Até logo, ${nome}. Hoje você estudou ${f} ${f === 1 ? "minuto" : "minutos"} no modo foco${a ? ` e abriu ${a} ${a === 1 ? "tema" : "temas"}` : ""}.`;
    if (a) return `Até logo, ${nome}. Hoje você abriu ${a} ${a === 1 ? "tema" : "temas"}.`; return `Até logo, ${nome}. Sistemas em espera.`; }
  function tchau(txt) { const b = document.createElement("div"); b.className = "ult-tchau"; b.setAttribute("role", "status"); b.textContent = txt; document.body.appendChild(b); setTimeout(() => b.classList.add("fora"), 4200); setTimeout(() => b.remove(), 5000); }
  function sai(semAnim) { if (!U) return; grava(false); if (U.protetor !== "so") { const t = despedida(); fala(t, true); tchau(t); } if (semAnim || calmo()) return remove(); if (U.saindo >= 0) return; abrePaineis(false); U.ov.classList.add("ult-saindo"); U.saindo = U.t; U.burst = 1; }
  function remove() { if (!U) return; const u = U; U = null; cancelAnimationFrame(u.raf); clearInterval(u.hora); clearInterval(u.digita); try { if (window.speechSynthesis && u.falou && !u.despedida) speechSynthesis.cancel(); } catch (e) {} micDesliga(u); spDestroi(u); if (u.rec) try { u.rec.abort(); } catch (e) {} document.removeEventListener("keydown", u.tecla); document.removeEventListener("pointerup", u.solta); removeEventListener("resize", u.rsz); u.ov.remove(); document.body.classList.remove("ult-on");
    const b = document.querySelector(".jv-ult-bt"); if (b && !ligado()) b.focus({ preventScroll: true }); }
  function aplicaTema(k, ov) { const T = TEMAS[k] || TEMAS.dourado; OURO = T.o; AZUL = T.a; if (ov) { ov.dataset.tema = TEMAS[k] ? k : "dourado"; const q = ov.querySelector(".ult-tema-n"); if (q) q.textContent = T.n; } }
  function tema(k) { if (!TEMAS[k]) return false; poeCfg({ tema: k }); if (U) { aplicaTema(k, U.ov); U.minis = null; pintaCfg(); U.burst = 1; U.ondas.push({ x: U.cx, y: U.cy, t: U.t, r: U.R * 3, c: AZUL }); } return true; }

  /* ---------- comandos de voz (Web Speech: no Chrome o áudio vai para o reconhecimento do Google; o site recebe só o texto) ---------- */
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\b(jarvis|por favor|pfv|pf|ai|ae)\b/g, " ").replace(/\s+/g, " ").trim();
  const SIN = { matematica: ["matematica", "mat"], fisica: ["fisica"], quimica: ["quimica"], russo: ["russo"], alemao: ["alemao"], sanscrito: ["sanscrito"], japones: ["japones"], abaco: ["abaco"] };
  const AJUDA = "Perguntas: o que eu estudo agora, onde parei, onde mais errei, quantos erros, meu acerto, quantos temas faltam, meu progresso, quanto estudei hoje, vai chover amanhã, quantos graus no sábado, que dia é amanhã. Comandos: modo conversação (e o idioma), abrir progresso (a linha do tempo das versões), abrir física (ou outra matéria), abrir os painéis, fechar os painéis, que horas são, que dia é hoje, como está o clima, procurar e o que buscar, tema azul, vermelho, verde ou dourado, música, protetor de tela e sair.";
  /* ---------- modo conversação: "modo conversação" → "de qual idioma?"; russo, japonês, alemão e sânscrito têm conversação
     (abas Conversação). Idioma do site que a pessoa não pode abrir → "não está disponível"; idioma que o site não tem → "não entendi". ---------- */
  let convAguarda = 0, convErros = 0;
  const CONV_RE = /(^| )(modo (de )?conversa(cao)?|conversacao|conversar|conversa)( |$)/;
  const IDIOMAS_SITE = { russo: /(^| )(russo|russa|russian|ruso)( |$)/, alemao: /(^| )(alemao|alema|german|deutsch)( |$)/, japones: /(^| )(japones|japonesa|japanese)( |$)/, sanscrito: /(^| )(sanscrito|sanskrit)( |$)/ };
  const IDIOMA_NOME = { alemao: "alemão", japones: "japonês", sanscrito: "sânscrito" };
  function conversaIdioma(n) {
    if (/(^| )(cancela|cancelar|esquece|deixa pra la|nao quero|depois)( |$)/.test(n)) { convAguarda = 0; return { acao: "conversa:cancela", r: diz("conversa.cancela") || "Tudo bem." }; }
    const id = Object.keys(IDIOMAS_SITE).find((k) => IDIOMAS_SITE[k].test(n));
    /* idioma → [rota, chave da sessão, caso das frases]; todos os idiomas do site têm conversação desde 22/12/2026 */
    const ROTA = { russo: ["#/russo-conversa", "jarvis:conv-ultimate"], japones: ["#/japones-conversa", "jarvis:conv-ultimate-ja"], alemao: ["#/alemao-conversa", "jarvis:conv-ultimate-de"], sanscrito: ["#/sanscrito-conversa", "jarvis:conv-ultimate-sa"] };
    const pode = (k) => !(window.ACESSO && ACESSO.materia && !ACESSO.materia(k));
    if (id && ROTA[id] && pode(id)) { convAguarda = 0; const [rota, ses] = ROTA[id]; try { sessionStorage.setItem(ses, "1"); } catch (e) {} setTimeout(() => { location.hash = rota; }, 1400); const nm = id === "russo" ? "russo" : IDIOMA_NOME[id]; return { acao: "conversa:" + id, r: diz("conversa." + id) || `Entrando no modo conversação em ${nm}.` }; }
    if (id) { convAguarda = Date.now(); const idioma = id === "russo" ? "russo" : IDIOMA_NOME[id]; return { acao: "conversa:indisponivel", r: diz("conversa.indisponivel", { idioma }) || `O modo conversação em ${idioma} ainda não está disponível.` }; }
    if (++convErros >= 3) convAguarda = 0; else convAguarda = Date.now();
    return { acao: "conversa:naoEntendi", r: diz("conversa.naoEntendi") || "Não entendi o idioma." };
  }
  function comando(txt, opt) { const n = norm(txt), d = new Date(), dig = !!(opt && opt.digitado); let r = null, acao = null, est = null;
    const T = { dourado: /\b(dourad|ouro|amarel)/, azul: /\bazul/, vermelho: /\bvermelh/, verde: /\bverde/ };
    const busca = String(txt).trim().match(/^(?:jarvis[, ]*)?(?:procura|procurar|pesquisa|pesquisar|busca|buscar|acha|achar)\s+(?:por\s+)?(.+)$/i);
    if (!n) r = "Não ouvi nada.";
    else if ((convAguarda && Date.now() - convAguarda < 90000) || CONV_RE.test(n)) { const pede = CONV_RE.test(n), temIdioma = Object.keys(IDIOMAS_SITE).some((k) => IDIOMAS_SITE[k].test(n));
      if (pede && !temIdioma) { convAguarda = Date.now(); convErros = 0; acao = "conversa:pergunta"; r = diz("conversa.pergunta") || "Você quer entrar no modo conversação de qual idioma?"; }
      else { const c = conversaIdioma(n); acao = c.acao; r = c.r; } }
    else if (busca) { const q = busca[1].replace(/[.!?]+$/, "").slice(0, 80); acao = "busca"; r = `Procurando ${q}.`; if (U) { const f = U.ov.querySelector(".ult-busca"), i = f && f.querySelector("input"); if (i) { i.value = q; i.dispatchEvent(new Event("input", { bubbles: true })); i.focus({ preventScroll: true }); } } }
    else if (/\b(sai|sair|desliga|desligar|encerra|encerrar|tchau)\b/.test(n) || /fecha(r)? o modo/.test(n)) { acao = "sair"; setTimeout(() => sai(false), 50); return { acao, r: despedida() }; }
    else if (/\b(tema|cor|muda|mudar|troca|trocar|fica|deixa)\b/.test(n) && Object.keys(T).some((k) => T[k].test(n))) { const k = Object.keys(T).find((k) => T[k].test(n)); tema(k); acao = "tema"; r = `Tema ${TEMAS[k].n}.`; }
    else if (/(fecha|fechar|recolhe|recolher|esconde|esconder|guarda|guardar)/.test(n)) { acao = "fecha"; if (U && U.aberto) abrePaineis(false); r = "Painéis recolhidos."; }
    else if (J.versoes && !/\bmeu progresso\b/.test(n) && (/\b(linha do tempo|versoes)\b/.test(n) || /\b(abr|abre|abrir|mostra|mostrar|ver|vai|leva)\w*\b.*\bprogresso\b/.test(n) || /\bpainel (do |de )?progresso\b/.test(n))) { acao = "abrir:progresso"; r = "Abrindo o progresso: a linha do tempo das versões."; setTimeout(() => { location.hash = "#/versoes"; }, 900); }
    else if (/(paineis|painel|mostra tudo|mostrar tudo|abre tudo|abrir tudo)/.test(n)) { acao = "abre"; if (U && !U.aberto) abrePaineis(true); r = "Painéis abertos."; }
    else if ((est = perguntaEstudo(n))) { acao = est.acao; r = est.r; linkResposta(est.link); }
    else if (/^horas?$|(^| )(que horas?|horas? sao|qual (e )?a hora|hora (e essa|certa|agora)|(me )?(diz|fala|fale) (a|as) horas?|horario agora)( |$)/.test(n)) { const h = d.getHours(), m = d.getMinutes(); acao = "hora"; r = `São ${h} ${h === 1 ? "hora" : "horas"}${m ? ` e ${m} ${m === 1 ? "minuto" : "minutos"}` : ""}.`; }
    else if (/(musica|spotify|toca)/.test(n)) { acao = "musica"; if (U && spotify(cfg().musica)) { musica(true); r = "Tocando a sua música."; } else r = "Ainda não tem música: cole um link do Spotify no painel de configurações."; }
    else if (/(protetor|descansa|descansar|modo espera|dormir)/.test(n)) { acao = "protetor"; setTimeout(protetor, 1600); r = "Protetor de tela em instantes."; }
    else if (/(ajuda|comandos|o que voce faz|o que voce sabe)/.test(n)) { acao = "ajuda"; r = AJUDA; }
    else if (/(obrigad|valeu)/.test(n)) { acao = "obrigado"; r = `Às ordens, ${cfg().nome || NOME_PADRAO}.`; }
    else if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(n)) { acao = "oi"; r = `Olá, ${cfg().nome || NOME_PADRAO}. Estou ouvindo.`; }
    else { const m = paineis().find((p) => (SIN[p.id] || [norm(p.nome)]).some((w) => new RegExp("\\b" + w + "\\b").test(n))); if (m) { acao = "abrir:" + m.id; r = `Abrindo ${m.nome}.`; setTimeout(() => { location.hash = m.rota; }, 900); }
      else { if (!dig || pareceP(String(txt).trim(), n)) anotaNao(txt); if (dig) return { acao: null, r: null }; r = diz("naoEntendi", { texto: String(txt).slice(0, 60) }) || `Não entendi "${String(txt).slice(0, 60)}". Diga ajuda para ver os comandos.`; } }
    if (U && r) { fala(r); if (!est) linkResposta(null); } return { acao, r, link: est && est.link }; }
  /* ---------- perguntas sobre o estudo: respostas com os dados do próprio site (regras do site, sem IA; nada inventado) ---------- */
  const FM = () => window.F, nomeTema = (cod, mat) => { try { const t = FM().achar(cod, mat); return t && t.nome ? t.nome : cod; } catch (e) { return cod; } }, hrefTema = (cod, mat) => { try { return FM().href(cod, mat); } catch (e) { return "#/home"; } };
  const hojeK = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const diasJson = () => { try { const d = JSON.parse(localStorage.getItem("jarvis:dias") || "{}"); return d && typeof d === "object" ? d : {}; } catch (e) { return {}; } };
  const pl = (n, um, varios) => n + " " + (n === 1 ? um : varios);
  function matDe(n) { return paineis().find((p) => (SIN[p.id] || [norm(p.nome)]).some((w) => new RegExp("\\b" + w + "\\b").test(n))) || null; }
  /* ---------- perguntas por palavras-chave (α 9.2): a lista de palavras e as frases ficam em assets/ultimate-respostas.js (o autor edita) ---------- */
  const RESP = () => { const R = window.ULT_RESP; return R && Array.isArray(R.perguntas) && R.respostas ? R : { perguntas: [], respostas: {} }; };
  const NAO = "jarvis:ultimate-naoentendi";
  function casaW(n, w) { w = String(w); const pre = /\*\s*$/.test(w), t = norm(w.replace(/\*\s*$/, "")); if (!t) return false; return new RegExp("(^| )" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (pre ? "" : "( |$)")).test(n); }
  function entende(n) { let best = null; RESP().perguntas.forEach((q, i) => { if (!q || !FAZ[q.faz] || !Array.isArray(q.palavras) || !q.palavras.length) return; let pts = 0;
      for (const g of q.palavras) { const k = (Array.isArray(g) ? g : [g]).filter((w) => casaW(n, w)).length; if (!k) return; pts += k; }
      if (Array.isArray(q.nao) && q.nao.some((w) => casaW(n, w))) return; if (!best || pts > best.pts) best = { q, pts, i }; }); return best ? best.q : null; }
  const maius = (t) => t ? t[0].toUpperCase() + t.slice(1) : t;
  const ultVar = {};
  /* escolhe uma frase do caso (sem repetir a última) e põe os dados; frase com dado que o caso não tem é pulada */
  function diz(caso, v) { const nome = cfg().nome || NOME_PADRAO, V = Object.assign({ nome, Nome: maius(nome) }, v || {}); if (typeof V.quando === "string") V.Quando = maius(V.quando);
    const R = RESP().respostas, base = caso.split(".")[0], L0 = (Array.isArray(R[caso]) ? R[caso] : Array.isArray(R[base]) ? R[base] : []).filter((t) => typeof t === "string"),
      L = L0.filter((t) => (t.match(/\{(\w+)\}/g) || []).every((k) => V[k.slice(1, -1)] !== undefined && V[k.slice(1, -1)] !== null));
    if (!L.length) return null; let i; if (typeof J._ultVar === "number") i = J._ultVar % L.length; else { i = (Math.random() * L.length) | 0; if (L.length > 1 && i === ultVar[caso]) i = (i + 1) % L.length; } ultVar[caso] = i;
    return L[i].replace(/\{(\w+)\}/g, (m, k) => String(V[k])); }
  /* quando: hoje, amanhã, depois de amanhã ou um dia da semana (o próximo; o de hoje é hoje) */
  const SEMANA = [["domingo", "no domingo"], ["segunda", "na segunda"], ["terca", "na terça"], ["quarta", "na quarta"], ["quinta", "na quinta"], ["sexta", "na sexta"], ["sabado", "no sábado"]];
  function quando(n) { if (/(^| )depois de amanha( |$)/.test(n)) return { i: 2, txt: "depois de amanhã" }; if (/(^| )amanha( |$)/.test(n)) return { i: 1, txt: "amanhã" };
    const hoje = new Date().getDay(); for (let k = 0; k < 7; k++) if (new RegExp("(^| )" + SEMANA[k][0] + "( |$)").test(n)) { const i = (k - hoje + 7) % 7; return i === 0 ? { i: 0, txt: "hoje" } : i === 1 ? { i: 1, txt: "amanhã" } : { i, txt: SEMANA[k][1] }; }
    return { i: 0, txt: "hoje" }; }
  const diaTxt = (i) => { const d = new Date(); d.setDate(d.getDate() + i); return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); };
  const MATS = () => (J.perfilDados ? J.perfilDados().mats : []);
  function totalTemas(mid) { const C = window.CATALOGO || [], vistos = new Set(); C.forEach((m) => (m.temas || []).forEach((t) => { if (t && t[3] && !vistos.has(t[0]) && J.podeTema && J.podeTema(t[0], mid)) vistos.add(t[0]); })); return vistos.size; }
  function topErro(mat) { let top = null; MATS().filter((m) => !mat || m.id === mat.id).forEach((m) => Object.entries(m.temasErro || {}).forEach(([cod, k]) => { if (!top || k > top.k) top = { cod, k, mat: m.id, matNome: m.nome }; })); return top; }
  /* cada "faz": a conta de verdade e o caso da resposta */
  const FAZ = {
    chuva(n) { const cl = U && U.clima, q = quando(n); if (!cl) return { caso: "clima.sem" }; const dia = q.i === 0 ? { chuva: cl.chuva } : cl.dias && cl.dias[q.i];
      if (!dia || typeof dia.chuva !== "number") return { caso: "clima.semDia", v: { quando: q.txt, ultimo: cl.dias && cl.dias.length ? diaTxt(cl.dias.length - 1) : "hoje" } };
      return { caso: "chuva." + (dia.chuva >= 60 ? "alta" : dia.chuva >= 30 ? "media" : "baixa"), v: { quando: q.txt, cidade: cl.cidade.split(",")[0], chuva: dia.chuva, agoraFrase: q.i === 0 && typeof cl.agora === "number" ? ` Agora faz ${graus(cl.agora)}.` : "" } }; },
    clima(n) { const cl = U && U.clima, q = quando(n); if (!cl) return { caso: "clima.sem" }; const dia = q.i === 0 ? { max: cl.max, min: cl.min, chuva: cl.chuva } : cl.dias && cl.dias[q.i];
      if (!dia) return { caso: "clima.semDia", v: { quando: q.txt, ultimo: cl.dias && cl.dias.length ? diaTxt(cl.dias.length - 1) : "hoje" } };
      return { caso: q.i === 0 ? "clima.hoje" : "clima.dia", v: { quando: q.txt, cidade: cl.cidade.split(",")[0], max: graus(dia.max), min: graus(dia.min), agora: q.i === 0 && typeof cl.agora === "number" ? graus(cl.agora) : null, chuvaFrase: typeof dia.chuva === "number" ? `, e ${dia.chuva}% de chance de chuva` : "" } }; },
    data(n) { const q = quando(n), d = new Date(); d.setDate(d.getDate() + q.i); const data = d.toLocaleDateString("pt-BR", q.i === 0 ? { weekday: "long", day: "numeric", month: "long", year: "numeric" } : { weekday: "long", day: "numeric", month: "long" });
      return { caso: q.i === 0 ? "data.hoje" : "data.dia", v: { quando: q.txt, data } }; },
    recomenda(n, mat) { return recomendaCaso(mat); },
    continuar(n, mat) { const C = (J.bonusContinuar ? J.bonusContinuar() : []).filter((x) => !mat || x.mat === mat.id); if (!C.length) return { caso: "continuar.nada" }; const x = C[0];
      return { caso: "continuar", v: { tema: x.nome, mat: x.matNome }, link: { href: hrefTema(x.cod, x.mat), txt: `continuar ${x.cod} · ${x.nome}` } }; },
    erros(n, mat) { const D = MATS().filter((m) => !mat || m.id === mat.id), er = D.reduce((a, m) => a + m.errado, 0), ce = D.reduce((a, m) => a + m.certo, 0), E = (J.bonusErros ? J.bonusErros() : []).filter((x) => !mat || x.mat === mat.id);
      if (!er && !ce) return { caso: "erros.nada" }; const rc = recomendaCaso(mat); return { caso: "erros", v: { acertos: pl(ce, "acerto", "acertos"), erros: pl(er, "erro", "erros"), certezaFrase: E.length ? `; ${pl(E.length, "erro foi", "erros foram")} com certeza ●, os mais graves` : "" }, link: rc.link }; },
    maisErrou(n, mat) { const t = topErro(mat); if (!t) return { caso: "maisErrou.nada" }; const nm = nomeTema(t.cod, t.mat); return { caso: "maisErrou", v: { tema: nm, mat: t.matNome, qtd: pl(t.k, "erro", "erros") }, link: { href: hrefTema(t.cod, t.mat), txt: `abrir ${t.cod} · ${nm}` } }; },
    acerto(n, mat) { const D = MATS().filter((m) => !mat || m.id === mat.id), er = D.reduce((a, m) => a + m.errado, 0), ce = D.reduce((a, m) => a + m.certo, 0); if (!er && !ce) return { caso: "acerto.nada" };
      return { caso: "acerto", v: { pct: Math.round((100 * ce) / (ce + er)), certo: ce, total: ce + er } }; },
    faltam(n, mat) { const D = MATS().filter((m) => !mat || m.id === mat.id); let feitos = 0, total = 0; D.forEach((m) => { const t = totalTemas(m.id); total += t; feitos += Math.min(m.feitos, t); });
      return { caso: mat ? "faltam" : "faltam.todas", v: { mat: mat ? mat.nome : null, feitos, total, faltam: Math.max(0, total - feitos) } }; },
    progresso(n, mat) { const D = MATS().filter((m) => !mat || m.id === mat.id), t = D.reduce((a, m) => a + m.feitos, 0), dest = D.filter((m) => m.feitos).sort((a, b) => b.feitos - a.feitos).slice(0, 3).map((m) => `${m.nome} ${m.feitos}`);
      return { caso: "progresso", v: { temas: pl(t, "tema feito", "temas feitos"), destaque: dest.length ? `: ${dest.join(", ")}` : "" } }; },
    dias() { const d = diasJson(), x = d[hojeK()] || {}, dias = Object.keys(d).filter((k) => d[k] && (d[k].a || d[k].m || (d[k].f || 0) >= 60)).length;
      return { caso: "dias", v: { foco: pl(Math.floor((x.f || 0) / 60), "minuto", "minutos"), abertos: pl(x.a || 0, "tema aberto", "temas abertos"), dias: pl(dias, "dia estudado", "dias estudados") } }; },
    quem() { return { caso: "quem" }; },
    comoVai() { return { caso: "comoVai" }; }
  };
  /* recomendação: regra fixa do site, nesta ordem: erros com ●, tema com mais erros, continuar o último, matéria com menos temas */
  function recomendaCaso(mat) { const so = (x) => !mat || x.mat === mat.id || x.id === mat.id;
    const E = (J.bonusErros ? J.bonusErros() : []).filter(so); if (E.length) { const x = E[0]; return { caso: "recomenda.certeza", v: { qtd: pl(E.length, "exercício errado com ●", "exercícios errados com ●"), ondeMats: mat ? "" : ` em ${[...new Set(E.map((e) => e.matNome))].join(", ")}`, tema: x.nome, mat: x.matNome }, link: { href: hrefTema(x.cod, x.mat), txt: `abrir ${x.cod} · ${x.nome}` } }; }
    const top = topErro(mat); if (top) { const nm = nomeTema(top.cod, top.mat); return { caso: "recomenda.maisErros", v: { tema: nm, mat: top.matNome, qtd: pl(top.k, "exercício", "exercícios") }, link: { href: hrefTema(top.cod, top.mat), txt: `abrir ${top.cod} · ${nm}` } }; }
    const C = (J.bonusContinuar ? J.bonusContinuar() : []).filter(so); if (C.length) { const x = C[0]; return { caso: "recomenda.continuar", v: { tema: x.nome, mat: x.matNome }, link: { href: hrefTema(x.cod, x.mat), txt: `continuar ${x.cod} · ${x.nome}` } }; }
    const L = MATS().filter((m) => !mat || m.id === mat.id).sort((a, b) => a.feitos - b.feitos); if (L.length) { const m = L[0], pn = paineis().find((p) => p.id === m.id); return { caso: "recomenda.menos", v: { mat: m.nome, feitos: m.feitos }, link: pn ? { href: pn.rota, txt: `abrir ${m.nome}` } : null }; }
    return { caso: "recomenda.nada" }; }
  function recomenda(mat) { const c = recomendaCaso(mat); return { r: diz(c.caso, c.v) || "", link: c.link || null }; }
  /* tempo livre dito na pergunta ("1 hora", "uma hora e meia", "meia hora", "20 minutos"): só o que a pessoa disse, nada estimado */
  const NUMP = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, dez: 10, quinze: 15, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50 };
  function tempoLivre(n) { if (/(^| )meia hora( |$)/.test(n) && !/(\d+|um|uma|duas|dois|tres) hora(s)? e meia/.test(n)) return "meia hora";
    const m = n.match(/(^| )(\d{1,3}|um|uma|dois|duas|tres|quatro|cinco|dez|quinze|vinte|trinta|quarenta|cinquenta) (horas?|horinhas?|minutos?|minutinhos?|min)( e meia)?( |$)/); if (!m) return null;
    const k = /^\d+$/.test(m[2]) ? +m[2] : NUMP[m[2]]; if (!k) return null; const h = /^hor/.test(m[3]);
    return h ? `${k} ${k === 1 ? "hora" : "horas"}${m[4] ? " e meia" : ""}` : `${k} ${k === 1 ? "minuto" : "minutos"}`; }
  function perguntaEstudo(n) { const q = entende(n); if (!q) return null; const c = FAZ[q.faz](n, matDe(n)); if (!c) return null; let r = diz(c.caso, c.v); if (!r) return null;
    const tl = q.faz === "recomenda" ? tempoLivre(n) : null; if (tl) { const pre = diz("recomenda.tempo", { tempo: tl, Tempo: maius(tl), livre: /^(1 |meia )/.test(tl) ? "livre" : "livres" }); if (pre) r = pre + " " + r; }
    return { acao: q.faz, r, link: c.link || null, caso: c.caso }; }
  /* perguntas que ele não entendeu (só as que parecem pergunta): ficam no painel para o autor ver que palavra falta ensinar */
  const pareceP = (t, n) => /\?\s*$/.test(t) || /^(qual|quais|quanto|quantos|quantas|quando|como|onde|o que|oque|que|por que|porque|quem|vai|sera|tem|voce|me diz|me fala)( |$)/.test(n);
  function anotaNao(t) { let L = []; try { L = JSON.parse(localStorage.getItem(NAO) || "[]"); } catch (e) {} if (!Array.isArray(L)) L = []; t = String(t).trim().slice(0, 120); if (!t) return; L = L.filter((x) => x && x.t !== t); L.unshift({ t, em: Date.now() }); try { localStorage.setItem(NAO, JSON.stringify(L.slice(0, 30))); } catch (e) {} pintaNao(); }
  function naoLista() { try { const L = JSON.parse(localStorage.getItem(NAO) || "[]"); return Array.isArray(L) ? L.filter((x) => x && typeof x.t === "string") : []; } catch (e) { return []; } }
  function pintaNao() { if (!U) return; const ul = U.ov.querySelector(".ult-c-nao"); if (!ul) return; ul.textContent = ""; const L = naoLista(); U.ov.querySelector(".ult-c-naovazio").hidden = !!L.length; U.ov.querySelector(".ult-c-naolimpa").hidden = !L.length; U.ov.querySelector(".ult-c-naocopia").hidden = !L.length; L.forEach((x) => { const li = document.createElement("li"); li.textContent = x.t; ul.appendChild(li); }); }
  /* mostra um link da resposta (abrir o tema recomendado), perto da busca */
  function linkResposta(l) { if (!U) return; const e = U.ov.querySelector(".ult-resp"); e.textContent = ""; if (!l) { e.hidden = true; return; } const a = document.createElement("a"); a.href = l.href; a.textContent = l.txt + " →"; e.appendChild(a); e.hidden = false; clearTimeout(U.tiraResp); U.tiraResp = setTimeout(() => { if (U) e.hidden = true; }, 20000); }
  const Rec = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  function ouve() { if (!U) return; const RC = Rec(); if (!RC) { fala("Este navegador não tem reconhecimento de voz. No Chrome funciona."); return; } if (U.rec) { try { U.rec.stop(); } catch (e) {} return; }
    const r = new RC(); r.lang = "pt-BR"; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false; U.rec = r; U.ouviu = false; U.ov.classList.add("ult-ouvindo"); U.ov.querySelector(".ult-mic-bt").textContent = "🎤 ouvindo… (aperte para parar)"; micLiga();
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {} VOZ.ativo = false;
    const leg = U.ov.querySelector(".ult-fala");
    r.onresult = (e) => { if (!U) return; let fim = null, parcial = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) fim = x; else parcial += x[0].transcript; }
      if (parcial) { leg.textContent = "“" + parcial + "”"; leg.classList.add("on"); U.ov.classList.add("ult-falando"); }
      if (fim) { U.ouviu = true; const alts = [...fim].map((a) => a.transcript); U.ultimoOuvido = alts[0]; leg.textContent = "“" + alts[0] + "”"; micDesliga(); setTimeout(() => comando(alts[0]), 350); } };
    r.onerror = (e) => { if (!U) return; const m = { "not-allowed": "O microfone foi bloqueado. Libere o microfone para este site no navegador.", "service-not-allowed": "O reconhecimento de voz foi bloqueado neste navegador.", "no-speech": "Não ouvi nada.", network: "O reconhecimento de voz precisa de internet.", "audio-capture": "Não achei um microfone." }[e.error]; if (m) { U.ouviu = true; fala(m); } };
    r.onend = () => { if (!U) return; U.rec = null; U.ov.classList.remove("ult-ouvindo"); U.ov.querySelector(".ult-mic-bt").textContent = "🎤 comando de voz"; micDesliga(); if (!U.ouviu) fala("Não ouvi nada."); };
    try { r.start(); } catch (e) { U.rec = null; U.ov.classList.remove("ult-ouvindo"); micDesliga(); } }
  /* microfone: nível e espectro de verdade (só enquanto ouve um comando; desliga logo depois) */
  async function micLiga() { if (!U || U.mic || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return; const eu = U;
    try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (U !== eu || !U.rec) { st.getTracks().forEach((x) => x.stop()); return; }
      const ctx = new (window.AudioContext || window.webkitAudioContext)(), src = ctx.createMediaStreamSource(st), an = ctx.createAnalyser(); an.fftSize = 512; an.smoothingTimeConstant = 0.5; src.connect(an);
      U.mic = { st, ctx, an, td: new Float32Array(an.fftSize), fr: new Uint8Array(an.frequencyBinCount) }; } catch (e) { /* sem permissão: o comando funciona sem o núcleo medir a voz */ } }
  function micDesliga(u) { u = u || U; if (!u || !u.mic) return; try { u.mic.st.getTracks().forEach((x) => x.stop()); u.mic.ctx.close(); } catch (e) {} u.mic = null; u.espec = null; }
  function micNivel() { if (!U || !U.mic) return 0; const m = U.mic; m.an.getFloatTimeDomainData(m.td); let s = 0; for (let i = 0; i < m.td.length; i++) s += m.td[i] * m.td[i]; const rms = Math.sqrt(s / m.td.length), db = 20 * Math.log10(rms + 1e-9);
    m.an.getByteFrequencyData(m.fr); U.espec = m.fr; U.micDb = db; return clamp((db + 52) / 40, 0, 1.35); }

  /* ---------- protetor de tela (só ADM): depois de alguns minutos parado, a esfera ocupa a tela; qualquer movimento volta ---------- */
  let parado0 = Date.now();
  function ativo() { parado0 = Date.now(); if (U && U.protetor) acorda(); }
  ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach((ev) => addEventListener(ev, ativo, { passive: true, capture: true }));
  function protetor() { if (!pode()) return; if (U) { if (U.protetor) return; U.protetor = "dentro"; if (U.aberto) abrePaineis(false); U.ov.querySelector(".ult-cfg").hidden = true; U.ov.classList.add("ult-protetor"); relogio(); return; } entra(true, { protetor: true }); relogio(); }
  function acorda() { if (!U || !U.protetor) return; if (Date.now() - (U.protIni || 0) < 600) return; if (U.protetor === "so") remove(); else { U.protetor = false; U.ov.classList.remove("ult-protetor"); } }
  setInterval(() => { if (!pode() || !cfg().protetor || document.hidden) { parado0 = Date.now(); return; } if (U && U.protetor) return; if ((J.tour && J.tour.aberto && J.tour.aberto()) || (window.speechSynthesis && speechSynthesis.speaking) || (U && U.rec)) { parado0 = Date.now(); return; }
    const lim = typeof J._ultProtetorMs === "number" ? J._ultProtetorMs : cfg().protetorMin * 60000; if (Date.now() - parado0 >= lim) { protetor(); if (U) U.protIni = Date.now(); } }, 500);
  /* sair da tela inicial (abrir uma matéria pelo painel ou pela busca) tira a cena e mantém o modo ligado; voltar a põe de novo */
  addEventListener("hashchange", () => { parado0 = Date.now(); if (U && U.protetor === "so") return remove(); if (U && !naHome()) remove(); });
  /* atalho: Ctrl + Shift + U liga e desliga (de qualquer página: leva à tela inicial e faz a entrada longa) */
  document.addEventListener("keydown", (e) => { if (!(e.ctrlKey && e.shiftKey && (e.key === "U" || e.key === "u" || e.code === "KeyU")) || !pode()) return; e.preventDefault();
    if (aberto() && U.protetor === "so") remove(); if (aberto()) return sai(false); grava(true); if (naHome()) return entra(false); try { sessionStorage.setItem("jarvis:ultimate-pede", "1"); } catch (x) {} location.hash = "#/home"; });
  J.ultimate = { pode, ligado, botao, entra, sai: () => sai(false), aberto, spotify, frases, cfg, comando, conversa: () => ({ aguarda: !!(convAguarda && Date.now() - convAguarda < 90000) }), tema, TEMAS, ENTRADAS, despedida, protetor, envelope, nivel: () => (U ? U.amp : 0), sons: () => SONS.n, recomenda: (m) => recomenda(m ? paineis().find((p) => p.id === m) : null), entende: (t) => { const q = entende(norm(t)); return q ? q.faz : null; }, quando: (t) => quando(norm(t)), tempoLivre: (t) => tempoLivre(norm(t)), naoEntendi: naoLista, musicaEstado: () => (U && U.sp ? { uri: U.sp.uri, pronto: U.sp.pronto, tocando: U.sp.tocando, pedidos: U.sp.pedidos, semApi: !!U.sp.semApi } : null), estado: () => U && { fase: U.fase, ent: U.ent, protetor: U.protetor, tema: U.ov.dataset.tema, micDb: U.micDb, ouvindo: !!U.rec, falou: U.falou || "", frase: U.frase, vozUsada: U.vozUsada || "", clima: U.clima || null, t: U.t, yaw: U.yaw, aberto: U.aberto, quadros: U.quadros, paineis: U.P.map((p) => p.id), R: U.R, cx: U.cx, cy: U.cy } };
})();
