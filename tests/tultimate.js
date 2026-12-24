/* 22/12/2026: modo Ultimate (assets/ultimate.js), só do ADM. Confere: botão ao lado do perfil só para o ADM (nenhum outro conjunto de
   códigos, nem a Maisa, nem com jarvis:ultimate gravado); entrada com animação, pulável por botão e por Esc, sem travar a página (mais
   de 40 quadros em 2 s no começo e depois); com "reduzir movimento" vai direto ao fim; arrastar gira a esfera; o núcleo abre e fecha os
   painéis (um por matéria liberada, dentro da tela, sem se encostarem nem cobrirem a busca e o título, com o número real de temas
   feitos); a busca funciona; abrir uma matéria pelo painel tira a cena e mantém o modo; voltar e recarregar trazem o modo de volta sem
   a animação longa; "Sair do modo Ultimate" fica no lugar do botão e desliga. Em 1280 × 720, 1440 × 860 e 1920 × 1080.
   Uso: node tests/tultimate.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0, n = 0; const conf = (c, m, x) => { n++; if (!c) { falhas++; console.log('FALHA ' + m + (x !== undefined ? ' → ' + x : '')); } };
const sobre = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const SPFALSO = `window.__sp = window.__sp || { play: 0, criados: [], bloq: !!window.__spBloq }; setTimeout(() => window.onSpotifyIframeApiReady({ createController(el, opt, cb) { const f = document.createElement('iframe'); f.src = 'about:blank'; f.dataset.uri = opt.uri; f.height = opt.height; el.replaceWith(f); const L = {}; const c = { addListener(n, h) { (L[n] = L[n] || []).push(h); }, play() { window.__sp.play++; if (!window.__spBloq) (L.playback_update || []).forEach((h) => h({ data: { isPaused: false, isBuffering: false, position: 0, duration: 1000, playingURI: opt.uri } })); }, destroy() { f.remove(); } }; window.__sp.criados.push(opt.uri); cb(c); setTimeout(() => (L.ready || []).forEach((h) => h({})), 30); } }), 10);`;
(async () => {
  const b = await chromium.launch(); const erros = [];
  const semeia = async (ctx, s) => ctx.addInitScript((s) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !localStorage.getItem('semeado')) { localStorage.setItem('semeado', '1'); Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, v)); } }), s);
  const BASE = { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:ultimate': '1' };
  /* ---------- quem NÃO é ADM não vê nada, nem com o modo gravado como ligado ---------- */
  const TUDO = ['fisica', 'matematica', 'quimica', 'idiomas', 'config', 'alemao', 'sanscrito', 'japones', 'jarvis'];
  for (const [rot, ch, extra] of [['visitante', null, {}], ['tester', ['tester'], {}], ['todos os avulsos', TUDO, {}], ['Maisa', TUDO, { 'jarvis:perfil': 'maisa', 'jarvis:tutorial-maisa': JSON.stringify('nunca') }]]) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); await semeia(ctx, Object.assign({}, BASE, ch ? { 'jarvis:acesso': JSON.stringify({ chaves: ch }) } : {}, extra));
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => { window.JARVIS.ultimate.entra(false); return { bt: !!document.querySelector('.jv-ult-bt'), ov: !!document.querySelector('.ult'), pode: window.ACESSO.ultimate() }; });
    conf(!r.bt && !r.ov && !r.pode, `${rot}: sem botão, sem modo Ultimate (nem chamando direto)`, JSON.stringify(r)); await ctx.close();
  }
  /* ---------- ADM ---------- */
  for (const [W, H] of [[1440, 860], [1280, 720], [1920, 1080]]) {
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') });
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1200);
    const tam = `${W}×${H}`;
    const bt = await p.evaluate(() => { const u = document.querySelector('.jv-ult-bt'), f = document.querySelector('.jv-pf-bt'); if (!u || !f) return null; const a = u.getBoundingClientRect(), c = f.getBoundingClientRect(); return { dir: a.left >= c.right && Math.abs(a.top + a.height / 2 - (c.top + c.height / 2)) < 4, txt: u.textContent, x: a.left, y: a.top }; });
    conf(bt && bt.dir && /Modo Ultimate/.test(bt.txt), `${tam}: ADM tem o botão "Modo Ultimate" logo à direita do perfil`, JSON.stringify(bt));
    await p.click('.jv-ult-bt'); await p.waitForTimeout(100);
    const q0 = await p.evaluate(() => window.JARVIS.ultimate.estado().quadros); await p.waitForTimeout(2000); const e1 = await p.evaluate(() => window.JARVIS.ultimate.estado());
    conf(e1.fase === 'intro' && e1.quadros - q0 > 40, `${tam}: a entrada anima sem travar (quadros em 2 s)`, e1.quadros - q0);
    conf(await p.isVisible('.ult-pular'), `${tam}: botão de pular na entrada`);
    if (W === 1440) { await p.waitForTimeout(4600); const e2 = await p.evaluate(() => window.JARVIS.ultimate.estado()); conf(e2.fase === 'idle' && (await p.textContent('.ult-nome')) === 'J.A.R.V.I.S.' && !(await p.isVisible('.ult-pular')), 'a entrada termina sozinha (~6 s) com o título e sem o botão de pular', JSON.stringify(e2)); }
    else { await p.keyboard.press('Escape'); await p.waitForTimeout(150); conf((await p.evaluate(() => window.JARVIS.ultimate.estado().fase)) === 'idle', `${tam}: Esc pula a entrada`); }
    await p.waitForTimeout(800);
    const s = await p.evaluate(() => { const r = document.querySelector('.ult-sair').getBoundingClientRect(); return { x: r.left, y: r.top, txt: document.querySelector('.ult-sair').textContent }; });
    conf(Math.abs(s.x - bt.x) < 2 && Math.abs(s.y - bt.y) < 2 && /Sair do modo Ultimate/.test(s.txt), `${tam}: "Sair do modo Ultimate" no mesmo lugar do botão`, JSON.stringify([s, bt]));
    const q1 = await p.evaluate(() => window.JARVIS.ultimate.estado().quadros); await p.waitForTimeout(2000); conf((await p.evaluate(() => window.JARVIS.ultimate.estado().quadros)) - q1 > 40, `${tam}: parado no modo, continua sem travar`);
    /* arrastar gira */
    const E = await p.evaluate(() => window.JARVIS.ultimate.estado()); const y0 = E.yaw;
    await p.mouse.move(E.cx + E.R * 2.6, E.cy + E.R * 0.4); await p.mouse.down(); await p.mouse.move(E.cx + E.R * 2.6 + 300, E.cy + E.R * 0.4, { steps: 12 }); await p.mouse.up();
    conf((await p.evaluate(() => window.JARVIS.ultimate.estado().yaw)) - y0 > 1.2, 'arrastar gira a esfera (mais que a rotação sozinha)');
    /* núcleo abre os painéis */
    await p.click('.ult-nucleo'); await p.waitForTimeout(1600);
    const L = await p.evaluate(() => { const r = (e) => { const q = e.getBoundingClientRect(); return { left: q.left, top: q.top, right: q.right, bottom: q.bottom }; };
      return { pn: [...document.querySelectorAll('.ult-pn')].map((a) => ({ r: r(a), op: +getComputedStyle(a).opacity, txt: a.textContent, href: a.getAttribute('href') })), busca: r(document.querySelector('.ult-busca')), tit: r(document.querySelector('.ult-nome')), sair: r(document.querySelector('.ult-sair')), hud: [...document.querySelectorAll('.ult-hud')].map(r), mats: (document.querySelector('.ult-hud-e').textContent.match(/matérias abertas\s*(\d+)/) || [])[1], W: innerWidth, H: innerHeight, est: window.JARVIS.ultimate.estado(), feitos: window.JARVIS.perfilDados().mats, vers: window.VERSOES.total }; });
    conf(L.est.aberto && L.pn.length === 8 && L.pn.every((x) => x.op > 0.95), `${tam}: o núcleo abre os 8 painéis (as 7 matérias que o ADM abre e o Progresso)`, L.pn.length);
    conf(L.pn.every((x) => x.r.left >= 0 && x.r.top >= 0 && x.r.right <= L.W && x.r.bottom <= L.H), `${tam}: painéis dentro da tela`);
    let enc = []; L.pn.forEach((a, i) => L.pn.forEach((c, j) => { if (i < j && sobre(a.r, c.r)) enc.push(i + '-' + j); }));
    conf(!enc.length, `${tam}: painéis não se encostam`, enc.join(' '));
    conf(L.pn.every((x) => !sobre(x.r, L.busca) && !sobre(x.r, L.tit) && !sobre(x.r, L.sair) && L.hud.every((h) => !sobre(x.r, h))), `${tam}: painéis não cobrem a busca, o título, o botão de sair nem os cantos`);
    conf(!sobre(L.busca, L.tit) && L.busca.bottom <= L.H, `${tam}: título e busca não se encostam e a busca cabe na tela`);
    conf(L.mats === '7', `${tam}: o canto conta 7 matérias abertas (o Progresso não é matéria)`, L.mats);
    const pr = L.pn.filter((x) => x.href === '#/versoes'); conf(pr.length === 1 && pr[0] === L.pn[L.pn.length - 1] && /Progresso/.test(pr[0].txt) && pr[0].txt.includes(L.vers + ' versões'), `${tam}: o último painel é o Progresso, leva à linha do tempo e mostra o número de versões`, pr.map((x) => x.txt).join('|'));
    conf(L.pn.filter((x) => x.href !== '#/versoes').every((x) => { const id = x.href.replace('#/', '').split('-')[0]; const m = L.feitos.find((f) => '#/' + f.id === x.href || (f.id === 'fisica' && x.href === '#/inicio')); return /temas feitos/.test(x.txt) && (!m || x.txt.includes(m.feitos + ' temas feitos')); }), `${tam}: cada painel mostra o número real de temas feitos`);
    if (W === 1440) {
      await p.keyboard.press('Escape'); await p.waitForTimeout(900); conf(!(await p.evaluate(() => window.JARVIS.ultimate.estado().aberto)), 'Esc recolhe os painéis');
      await p.focus('.ult-nucleo'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); conf(await p.evaluate(() => window.JARVIS.ultimate.estado().aberto), 'pelo teclado: Enter no núcleo abre os painéis');
      /* busca */
      await p.fill('.ult-busca input', 'dativo'); await p.waitForTimeout(900);
      conf(await p.evaluate(() => { const j = document.querySelector('.ult-busca .jb-painel'); return !!j && !j.hidden && /dativo/i.test(j.textContent); }), 'a busca do Jarvis funciona dentro do modo');
      await p.fill('.ult-busca input', '');
      /* painel leva à matéria e o modo continua ligado */
      await p.evaluate(() => { document.activeElement && document.activeElement.blur(); }); await p.click('.ult-pn[href="#/quimica"]'); await p.waitForTimeout(900);
      conf((await p.evaluate(() => location.hash)) === '#/quimica' && !(await p.$('.ult')) && (await p.evaluate(() => localStorage.getItem('jarvis:ultimate'))) === '1', 'o painel abre a Química, tira a cena e mantém o modo ligado');
      await p.evaluate(() => { location.hash = '#/home'; }); await p.waitForTimeout(1200);
      conf((await p.evaluate(() => window.JARVIS.ultimate.estado() && window.JARVIS.ultimate.estado().fase)) === 'idle', 'voltar à tela inicial traz o modo de volta, sem a entrada longa');
      await p.reload(); await p.waitForTimeout(1500);
      conf((await p.evaluate(() => window.JARVIS.ultimate.estado() && window.JARVIS.ultimate.estado().fase)) === 'idle', 'recarregar também');
      /* sair */
      await p.click('.ult-sair'); await p.waitForTimeout(1400);
      conf(!(await p.$('.ult')) && (await p.evaluate(() => localStorage.getItem('jarvis:ultimate'))) === null && !!(await p.$('.jv-ult-bt')), 'Sair do modo Ultimate desliga e volta à tela inicial normal');
      await p.reload(); await p.waitForTimeout(1300); conf(!(await p.$('.ult')), 'depois de sair, recarregar não liga de novo');
    }
    await ctx.close();
  }
  /* ---------- voz, clima, frases, sons, Spotify, implosão, mini-esferas e atalho ----------
     A voz, o clima e o Spotify são SIMULADOS aqui (vozes falsas e respostas prontas): o teste confere o que o site pede, não o som nem a rede. */
  { const ctx = await b.newContext({ viewport: { width: 1440, height: 860 } }); await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:ultimate-cfg': JSON.stringify({ nome: 'Teste' }) });
    await ctx.addInitScript(() => { window.__falas = []; const V = () => (window.__vozes || [{ name: 'Voz pt falsa', lang: 'pt-BR' }, { name: 'Voz en falsa', lang: 'en-US' }]);
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: V, speak: (u) => u.jarvisParte || window.__falas.push({ t: u.jarvisTexto || u.text, lang: u.lang, v: u.voice && u.voice.name }), cancel() {}, addEventListener() {} } }); });
    const pedidos = []; await ctx.route('**/*', (r) => { const u = r.request().url(); if (/open-meteo\.com/.test(u)) pedidos.push(u);
      if (/geocoding-api\.open-meteo\.com/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ results: [{ name: 'Cidade Falsa', admin1: 'Estado', country: 'País', latitude: -23.5, longitude: -46.6 }] }) });
      if (/api\.open-meteo\.com/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ current: { temperature_2m: 27.4 }, daily: { temperature_2m_max: [31.2], temperature_2m_min: [24.6], precipitation_probability_max: [40] } }) });
      if (/embed\/iframe-api/.test(u)) return r.fulfill({ contentType: 'application/javascript', body: SPFALSO });
      if (/open\.spotify\.com/.test(u)) return r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>spotify falso</title>' });
      return r.continue(); });
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1100);
    /* frases: com clima, as cinco; sem clima, nenhum número de temperatura inventado */
    const F = await p.evaluate(() => ({ com: window.JARVIS.ultimate.frases({ agora: 27.4, max: 31.2, min: 24.6, chuva: 40, cidade: 'Cidade Falsa, Estado' }, { feitos: 3, dias: 2 }), sem: window.JARVIS.ultimate.frases(null, { feitos: 0, dias: 1 }), dia: new Date().getDate() }));
    conf(F.com.length === 5 && F.com[0] === 'Quais são os planos para hoje?' && F.com[1].includes(F.dia + ' de ') && F.com[1].includes('máxima de 31 graus e mínima de 25 graus') && F.com[1].includes('40% de chance de chuva') && /beba água/.test(F.com[1]), 'cinco frases; a do dia traz data, máxima, mínima e chuva', JSON.stringify(F.com));
    conf(F.sem.every((x) => !/grau|chuva|máxima/.test(x)) && F.sem[3].includes('0 temas feitos') && F.sem[3].includes('1 dia'), 'sem clima, as frases não falam de temperatura (nada inventado)', JSON.stringify(F.sem));
    conf(pedidos.length === 0, 'sem cidade escolhida, o site não pede nada à Open-Meteo');
    /* saudação ao abrir */
    await p.evaluate(() => { window.JARVIS._ultFrase = 1; }); await p.click('.jv-ult-bt'); await p.waitForTimeout(300);
    conf((await p.evaluate(() => window.__falas.length)) === 0, 'durante a entrada, a voz ainda não fala'); await p.keyboard.press('Escape'); await p.waitForTimeout(900);
    let fl = await p.evaluate(() => window.__falas);
    conf(fl.length === 1 && /^Bem-vindo de volta, Teste\. Hoje é /.test(fl[0].t) && fl[0].lang === 'pt-BR' && fl[0].lang === 'pt-BR' && /Quais são os planos para hoje\?$/.test(fl[0].t), 'ao abrir, fala "Bem-vindo de volta, <nome>." e a frase, com a voz em português', JSON.stringify(fl));
    await p.waitForFunction((t) => document.querySelector('.ult-fala').textContent === t, fl[0].t, { timeout: 8000 }).catch(() => {}); { const lg = await p.textContent('.ult-fala'); conf(lg === fl[0].t, 'a legenda mostra o que a voz fala', JSON.stringify([lg, fl[0].t])); }
    conf(await p.evaluate(() => { const f = document.querySelector('.ult-fala').getBoundingClientRect(), b = document.querySelector('.ult-sair').getBoundingClientRect(), h = document.querySelector('.ult-hud-d').getBoundingClientRect(); return f.left > b.right && f.right < h.left; }), 'a legenda não encosta no botão de sair nem no quadro do canto');
    /* clima pela tela */
    await p.click('.ult-cfg-bt'); await p.fill('.ult-c-cid', 'qualquer'); await p.click('.ult-c-busca'); await p.waitForTimeout(800);
    conf((await p.textContent('.ult-clima b')) === '27 graus' && /máx\. 31° · mín\. 25° · chuva 40%/.test(await p.textContent('.ult-clima span')) && (await p.getAttribute('.ult-clima a', 'href')) === 'https://open-meteo.com/', 'cidade escolhida: o canto mostra o clima com o link da Open-Meteo', await p.textContent('.ult-clima'));
    conf(pedidos.some((u) => /latitude=-23\.5&longitude=-46\.6/.test(u)) && pedidos.every((u) => !/Teste/.test(u)), 'pede o clima só com as coordenadas da cidade (o nome não vai junto)');
    await p.evaluate(() => { window.__falas.length = 0; window.JARVIS._ultFrase = 1; }); await p.click('.ult-c-ouvir'); await p.waitForTimeout(300);
    fl = await p.evaluate(() => window.__falas); conf(fl.length === 1 && fl[0].t.includes('Agora faz 27 graus em Cidade Falsa, com máxima de 31 graus e mínima de 25 graus'), 'com o clima, a voz fala a temperatura de verdade', JSON.stringify(fl));
    /* voz desligada: só legenda; sem voz em português: nunca fala com outra */
    await p.uncheck('.ult-c-voz'); await p.evaluate(() => { window.__falas.length = 0; }); await p.click('.ult-c-ouvir'); await p.waitForTimeout(300);
    conf((await p.evaluate(() => window.__falas.length)) === 0, 'com a voz desligada, não fala'); await p.check('.ult-c-voz');
    await p.evaluate(() => { window.__vozes = [{ name: 'Voz en falsa', lang: 'en-US' }]; window.__falas.length = 0; }); await p.click('.ult-c-ouvir'); await p.waitForTimeout(300);
    conf((await p.evaluate(() => window.__falas.length)) === 0 && (await p.evaluate(() => document.querySelector('.ult-fala').textContent.length)) > 0, 'sem voz em português, não fala com voz de outra língua (fica a legenda)'); await p.evaluate(() => { window.__vozes = undefined; });
    /* Spotify */
    const sp = await p.evaluate(() => { const f = window.JARVIS.ultimate.spotify; return [f('https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc'), f('https://open.spotify.com/intl-pt/track/4uLU6hMCjMI75M1A2tKUQC'), f('https://evil.com/open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC'), f('javascript:alert(1)'), f('https://open.spotify.com/user/abc')].map((x) => x && x.src); });
    conf(sp[0] === 'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?theme=0' && sp[1] === 'https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC?theme=0' && !sp[2] && !sp[3] && !sp[4], 'Spotify: só links de open.spotify.com dos tipos permitidos viram reprodutor', JSON.stringify(sp));
    await p.fill('.ult-c-mus', 'https://evil.com/x'); await p.click('.ult-c-musok'); conf(!(await p.$('.ult-mus iframe')) && /não é de open\.spotify\.com/.test(await p.textContent('.ult-c-msg')), 'link de fora é recusado com aviso');
    await p.fill('.ult-c-mus', 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M'); await p.click('.ult-c-musok'); await p.waitForTimeout(300);
    conf((await p.getAttribute('.ult-mus iframe', 'data-uri')) === 'spotify:playlist:37i9dQZF1DXcBWIGoYBM5M' && await p.evaluate(() => document.querySelector('.ult-mus').classList.contains('on')) && await p.isVisible('.ult-mus-bt'), 'link do Spotify: o reprodutor aparece e a gaveta abre');
    await p.click('.ult-mus-bt'); conf(!(await p.evaluate(() => document.querySelector('.ult-mus').classList.contains('on'))) && !!(await p.$('.ult-mus iframe')), 'fechar a gaveta não tira o reprodutor (a música continua)');
    await p.keyboard.press('Escape'); await p.reload(); await p.waitForTimeout(1500);
    conf((await p.getAttribute('.ult-mus iframe', 'data-uri') || '') === 'spotify:playlist:37i9dQZF1DXcBWIGoYBM5M' && (await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:ultimate-cfg')).nome)) === 'Teste', 'depois de recarregar: a música e o nome continuam');
    /* sons: desligados de começo; ligados, o site pede o som */
    const n0 = await p.evaluate(() => window.JARVIS.ultimate.sons()); await p.click('.ult-nucleo'); await p.waitForTimeout(1300);
    conf((await p.evaluate(() => window.JARVIS.ultimate.sons())) === n0, 'sons desligados de começo: nenhum som pedido');
    conf(+(await p.evaluate(() => getComputedStyle(document.querySelector('.ult-fala')).opacity)) < 0.05, 'com os painéis abertos, a legenda some (não cobre o painel de cima)');
    /* mini-esferas desenhadas */
    conf(await p.evaluate(() => [...document.querySelectorAll('.ult-pn-l canvas')].every((c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n > 60; })), 'cada painel tem a mini-esfera desenhada');
    /* implosão: clicar de novo no núcleo traz os painéis de volta para dentro */
    await p.click('.ult-nucleo'); await p.waitForTimeout(1300);
    const vol = await p.evaluate(() => { const E = window.JARVIS.ultimate.estado(); return { ab: E.aberto, pn: [...document.querySelectorAll('.ult-pn')].map((a) => { const r = a.getBoundingClientRect(); return { d: Math.hypot(r.left + r.width / 2 - E.cx, r.top + r.height / 2 - E.cy), op: +getComputedStyle(a).opacity }; }) }; });
    conf(!vol.ab && vol.pn.every((x) => x.d < 40 && x.op < 0.05), 'clicar de novo no núcleo: os painéis voltam para dentro dele e somem', JSON.stringify(vol));
    await p.click('.ult-cfg-bt'); await p.check('.ult-c-sons'); await p.keyboard.press('Escape'); const n1 = await p.evaluate(() => window.JARVIS.ultimate.sons()); await p.click('.ult-nucleo'); await p.waitForTimeout(400);
    conf((await p.evaluate(() => window.JARVIS.ultimate.sons())) > n1, 'com os sons ligados, o site pede o estalo dos raios');
    /* atalho Ctrl + Shift + U */
    await p.keyboard.press('Control+Shift+U'); await p.waitForTimeout(1400); conf(!(await p.$('.ult')), 'Ctrl + Shift + U desliga o modo');
    await p.evaluate(() => { location.hash = '#/quimica'; }); await p.waitForTimeout(700); await p.keyboard.press('Control+Shift+U'); await p.waitForTimeout(1200);
    conf((await p.evaluate(() => location.hash)) === '#/home' && (await p.evaluate(() => window.JARVIS.ultimate.estado() && window.JARVIS.ultimate.estado().fase)) === 'intro', 'Ctrl + Shift + U de outra página: vai à tela inicial e faz a entrada longa');
    await ctx.close();
    const c2 = await b.newContext({ viewport: { width: 1280, height: 800 } }); await semeia(c2, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:acesso': JSON.stringify({ chaves: TUDO }) });
    const p2 = await c2.newPage(); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(900); await p2.keyboard.press('Control+Shift+U'); await p2.waitForTimeout(600);
    conf(!(await p2.$('.ult')), 'o atalho não faz nada para quem não é ADM'); await c2.close(); }
  /* ---------- música que toca sozinha quando o Jarvis abre (API do Spotify simulada, como a documentação descreve) ---------- */
  { const PL = 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M';
    const abre = async (cfgx, bloq, semApi) => { const ctx = await b.newContext({ viewport: { width: 1440, height: 860 } }); await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:ultimate-cfg': JSON.stringify(Object.assign({ cidade: null, voz: false, musica: PL }, cfgx || {})) });
      if (bloq) await ctx.addInitScript(() => { window.__spBloq = true; });
      await ctx.route(/open\.spotify\.com/, (r) => /iframe-api/.test(r.request().url()) ? (semApi ? r.abort() : r.fulfill({ contentType: 'application/javascript', body: SPFALSO })) : r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>spotify falso</title>' }));
      const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(800); await p.click('.jv-ult-bt'); await p.waitForTimeout(1500); return { ctx, p }; };
    let { ctx, p } = await abre(); let e = await p.evaluate(() => ({ sp: window.__sp, m: window.JARVIS.ultimate.musicaEstado(), bt: document.querySelector('.ult-mus-bt').textContent }));
    conf(e.sp && e.sp.play === 1 && e.sp.criados.join() === 'spotify:playlist:37i9dQZF1DXcBWIGoYBM5M' && e.m.tocando && e.bt === '♪ tocando', 'ao abrir o Jarvis, a playlist recebe o play uma vez e o botão mostra "tocando"', JSON.stringify(e));
    conf(!(await p.evaluate(() => document.querySelector('.ult-mus').classList.contains('on'))), 'tocando, a gaveta da música fica fechada (não cobre nada)');
    await p.evaluate(() => { location.hash = '#/fisica'; }); await p.waitForTimeout(400); conf(!(await p.$('.ult-mus iframe')), 'ao sair da tela inicial, o reprodutor sai junto'); await ctx.close();
    ({ ctx, p } = await abre(null, true)); await p.waitForTimeout(3300); e = await p.evaluate(() => ({ n: window.__sp.play, msg: document.querySelector('.ult-mus-msg').textContent, on: document.querySelector('.ult-mus').classList.contains('on') }));
    conf(e.n === 1 && /não deixou a música começar sozinha/.test(e.msg) && e.on, 'navegador bloqueou: avisa e abre o reprodutor', JSON.stringify(e));
    await p.mouse.click(700, 420); await p.waitForTimeout(300); conf((await p.evaluate(() => window.__sp.play)) === 2, 'bloqueado: o primeiro clique dá o play de novo');
    await p.mouse.click(720, 430); await p.waitForTimeout(300); conf((await p.evaluate(() => window.__sp.play)) === 2, 'só no primeiro clique (não fica pedindo play a cada clique)'); await ctx.close();
    ({ ctx, p } = await abre({ musicaAuto: false })); await p.waitForTimeout(500); e = await p.evaluate(() => ({ n: window.__sp && window.__sp.play, ck: document.querySelector('.ult-c-musauto').checked }));
    conf(!e.n && !!(await p.$('.ult-mus iframe')), 'com "começa sozinha" desligado: o reprodutor aparece, sem play', JSON.stringify(e));
    await p.evaluate(() => window.JARVIS.ultimate.comando('toca música')); await p.waitForTimeout(300); conf((await p.evaluate(() => window.__sp.play)) === 1, 'comando "toca música" dá o play'); await ctx.close();
    ({ ctx, p } = await abre(null, false, true)); await p.waitForTimeout(7600); e = await p.evaluate(() => ({ src: (document.querySelector('.ult-mus iframe') || {}).src, m: window.JARVIS.ultimate.musicaEstado() }));
    conf(/open\.spotify\.com\/embed\/playlist\/37i9dQZF1DXcBWIGoYBM5M/.test(e.src || '') && e.m.semApi, 'sem a API do Spotify: volta o reprodutor simples', JSON.stringify(e)); await ctx.close(); }
  /* ---------- perguntas sobre o estudo: respostas com os dados do site (sem IA) ---------- */
  { const hj = (() => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); })();
    const ctx = await b.newContext({ viewport: { width: 1440, height: 860 } });
    await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:ultimate-cfg': JSON.stringify({ cidade: { n: 'Cidade Falsa, Estado', lat: -23.5, lon: -46.6 } }),
      'fisica:marca:A01-2': JSON.stringify('●'), 'fisica:resultado:A01-2': JSON.stringify({ r: 'errado', dada: 'B' }), 'fisica:resultado:A01-3': JSON.stringify({ r: 'certo', dada: 'C' }), 'mat:resultado:MB01-4': JSON.stringify({ r: 'errado', dada: '7' }), 'mat:resultado:MB01-5': JSON.stringify({ r: 'errado', dada: '8' }),
      'mat:ultimo:mat': JSON.stringify({ cod: 'MB01', secao: '', t: Date.now() }), 'fisica:feitos': JSON.stringify({ A01: 1, A02: 1 }), 'jarvis:dias': JSON.stringify({ [hj]: { a: 2, f: 1800 }, '2026-12-01': { a: 1 } }) });
    await ctx.addInitScript(() => { window.__falas = []; Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { speaking: false, pending: false, getVoices: () => [{ name: 'Voz pt falsa', lang: 'pt-BR' }], speak: (u) => window.__falas.push(u.text), cancel() {}, addEventListener() {} } }); });
    await ctx.route(/open-meteo\.com/, (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ current: { temperature_2m: 26.2 }, daily: { time: ['d0','d1','d2','d3','d4','d5','d6'], temperature_2m_max: [29.6, 31.4, 27.2, 25, 24, 26, 28], temperature_2m_min: [20.1, 22.3, 19.8, 18, 17, 19, 20], precipitation_probability_max: [70, 10, 45, 30, 20, 60, 5] } }) }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(800);
    await p.click('.jv-ult-bt'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(1200); await p.evaluate(() => { window.JARVIS._ultVar = 0; });
    const nomeA01 = await p.evaluate(() => window.F.achar('A01', 'fisica').nome), nomeMB01 = await p.evaluate(() => window.F.achar('MB01', 'matematica').nome);
    const pergunta = async (q) => { await p.evaluate(() => { window.__falas.length = 0; }); await p.fill('.ult-busca input', q); await p.press('.ult-busca input', 'Enter'); await p.waitForTimeout(500); return { fala: (await p.evaluate(() => window.JARVIS.ultimate.estado().falou)), voz: await p.evaluate(() => window.__falas.join(' ')), input: await p.inputValue('.ult-busca input'), link: await p.evaluate(() => { const a = document.querySelector('.ult-resp:not([hidden]) a'); return a ? [a.getAttribute('href'), a.textContent] : null; }) }; };
    let r = await pergunta('qual matéria você recomenda eu estudar?');
    conf(/primeiro os erros que você marcou com certeza: 1 exercício errado com ● em Física\. Comece por /.test(r.fala) && r.fala.includes(nomeA01) && r.link && /A01/.test(r.link[0]) && r.input === '' && /primeiro os erros/.test(r.voz), 'digitou "qual matéria você recomenda": responde falando, com o erro ● de verdade e o link do tema', JSON.stringify(r));
    r = await pergunta('o que estudar em matemática'); conf(/Onde você mais errou foi em /.test(r.fala) && r.fala.includes(nomeMB01) && r.fala.includes('2 exercícios') && /MB01/.test(r.link[0]), 'recomendação só da matemática: o tema com mais erros', JSON.stringify(r));
    r = await pergunta('onde parei?'); conf(r.fala === `Você parou em ${nomeMB01}, de Matemática.` && /MB01/.test(r.link[0]), 'onde parei: o último tema aberto', JSON.stringify(r));
    r = await pergunta('quantos erros eu tenho'); conf(r.fala === 'Na primeira tentativa: 1 acerto e 3 erros; 1 erro foi com certeza ●, os mais graves.', 'quantos erros: as contas de verdade', r.fala);
    r = await pergunta('quanto eu estudei hoje'); conf(r.fala === 'Hoje: 30 minutos no modo foco e 2 temas abertos. No total, 2 dias estudados no calendário.', 'quanto estudei hoje: modo foco e temas de hoje', r.fala);
    r = await pergunta('meu progresso'); conf(r.fala === 'Você marcou 2 temas feitos: Física 2.', 'progresso: temas feitos por matéria', r.fala);
    r = await pergunta('vai chover hoje?'); conf(r.fala === 'A chance de chuva hoje em Cidade Falsa é de 70%. Agora faz 26 graus. Melhor levar guarda-chuva.', 'vai chover: a chance de chuva da fonte', r.fala);
    r = await pergunta('quantos graus vai fazer hoje'); conf(r.fala.includes('máxima de 30 graus e mínima de 20 graus'), 'quantos graus: máxima e mínima da fonte', r.fala);
    r = await pergunta('você é uma IA?'); conf(/Não sou uma inteligência artificial de conversa/.test(r.fala), 'pergunta se é IA: responde a verdade', r.fala);
    /* α 9.2: palavras-chave, previsão dos próximos dias, variações e perguntas não entendidas */
    const nomeFeira = (i) => p.evaluate((i) => { const d = new Date(); d.setDate(d.getDate() + i); return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); }, i);
    r = await pergunta('e aí jarvis, qual o clima de amanhã?'); conf(r.fala === 'Chefe, amanhã a máxima será de 31 graus e a mínima de 22 graus em Cidade Falsa, e 10% de chance de chuva.', 'clima de amanhã: máxima e mínima do segundo dia da previsão', r.fala);
    r = await pergunta('vai chover depois de amanhã?'); conf(r.fala === 'A chance de chuva depois de amanhã em Cidade Falsa é de 45%.', 'chuva depois de amanhã: terceiro dia, sem "agora faz"', r.fala);
    const dSab = await p.evaluate(() => (6 - new Date().getDay() + 7) % 7), chSab = [70, 10, 45, 30, 20, 60, 5][dSab];
    r = await pergunta('vai chover no sábado?'); conf(r.fala.includes(chSab + '%') && (dSab > 1 ? r.fala.includes('no sábado') : true), 'dia da semana: pega o dia certo da previsão', JSON.stringify([dSab, r.fala]));
    r = await pergunta('que dia é amanhã'); conf(r.fala === 'Amanhã será ' + (await nomeFeira(1)) + '.', 'que dia é amanhã', r.fala);
    r = await pergunta('qual o meu ponto fraco'); conf(r.fala.includes(nomeMB01) && r.fala.includes('2 erros') && /MB01/.test(r.link[0]), 'ponto fraco: o tema com mais erros', r.fala);
    r = await pergunta('qual meu aproveitamento?'); conf(r.fala === 'Na primeira tentativa você acertou 25%: 1 de 4.', 'aproveitamento: a porcentagem de verdade', r.fala);
    const totF = await p.evaluate(() => { const v = new Set(); window.CATALOGO.forEach((m) => m.temas.forEach((t) => { if (t[3] && window.JARVIS.podeTema(t[0], 'fisica')) v.add(t[0]); })); return v.size; });
    r = await pergunta('quantos temas faltam em física?'); conf(r.fala === `Em Física você marcou 2 de ${totF} temas; faltam ${totF - 2}.`, 'quantos temas faltam: contado no catálogo', r.fala);
    r = await pergunta('eu tenho 1 hora de tempo livre oque você acha que da para eu estudar rapidinho'); conf(r.fala.startsWith('Com 1 hora livre, dá para fazer isto. ') && /Comece por|Recomendo|recomendo/.test(r.fala) && r.link && !/São \d+ hora/.test(r.fala), 'tempo livre: recomenda (não diz as horas) e repete o tempo dito', r.fala);
    r = await pergunta('tenho 20 minutos, o que dá pra estudar?'); conf(r.fala.startsWith('Com 20 minutos livres, ') && !!r.link, 'tempo livre em minutos: plural', r.fala);
    r = await pergunta('to entediado'); conf(!!r.link && !r.fala.startsWith('Com '), 'sem tempo dito: só a recomendação', r.fala);
    r = await pergunta('que horas são?'); conf(/^São \d+ hora/.test(r.fala), 'que horas são: continua dizendo as horas', r.fala);
    const tl = await p.evaluate(() => ['tenho uma hora e meia', 'meia hora livre', 'duas horas', '45 minutos', 'quero estudar'].map((t) => window.JARVIS.ultimate.tempoLivre(t)));
    conf(JSON.stringify(tl) === JSON.stringify(['1 hora e meia', 'meia hora', '2 horas', '45 minutos', null]), 'tempo livre: lê o que foi dito', JSON.stringify(tl));
    r = await pergunta('tudo bem jarvis?'); conf(r.fala === 'Todos os sistemas funcionando, chefe.', 'tudo bem: responde', r.fala);
    const vari = await p.evaluate(() => { window.JARVIS._ultVar = undefined; const S = new Set(); for (let i = 0; i < 12; i++) S.add(window.JARVIS.ultimate.comando('o que você recomenda eu estudar agora').r); window.JARVIS._ultVar = 0; return [...S]; });
    conf(vari.length >= 2 && vari.every((x) => x.includes(nomeA01)), 'a mesma pergunta sai com frases diferentes, todas com o dado de verdade', JSON.stringify(vari));
    const semRep = await p.evaluate(() => { window.JARVIS._ultVar = undefined; let a = null, rep = 0; for (let i = 0; i < 20; i++) { const x = window.JARVIS.ultimate.comando('tudo bem').r; if (x === a) rep++; a = x; } window.JARVIS._ultVar = 0; return rep; });
    conf(semRep === 0, 'não repete a última frase', String(semRep));
    r = await pergunta('qual a capital da frança?'); const nao = await p.evaluate(() => window.JARVIS.ultimate.naoEntendi().map((x) => x.t));
    conf(nao[0] === 'qual a capital da frança?', 'pergunta que ele não entende fica guardada para o autor ensinar', JSON.stringify(nao));
    await p.click('.ult-cfg-bt'); conf((await p.textContent('.ult-c-nao')).includes('capital da frança') && !(await p.isHidden('.ult-c-naolimpa')), 'o painel mostra as perguntas não entendidas');
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write']); await p.click('.ult-c-naocopia'); await p.waitForTimeout(200);
    conf((await p.evaluate(() => navigator.clipboard.readText())).includes('qual a capital da frança?') && /copiada/.test(await p.textContent('.ult-c-msg')), 'copiar põe a lista na área de transferência');
    const poucas = await p.evaluate(() => Object.entries(window.ULT_RESP.respostas).filter(([k, v]) => v.length < 3).map(([k]) => k)); conf(poucas.length === 0, 'toda resposta tem pelo menos 3 jeitos de falar', JSON.stringify(poucas));
    const quebradas = await p.evaluate(() => { const ok = new Set(['nome', 'Nome', 'quando', 'Quando', 'cidade', 'chuva', 'agoraFrase', 'agora', 'max', 'min', 'chuvaFrase', 'ultimo', 'data', 'qtd', 'ondeMats', 'tema', 'mat', 'feitos', 'acertos', 'erros', 'certezaFrase', 'pct', 'certo', 'total', 'faltam', 'temas', 'destaque', 'foco', 'abertos', 'dias', 'texto', 'tempo', 'Tempo', 'livre', 'idioma']); const L = []; Object.entries(window.ULT_RESP.respostas).forEach(([k, v]) => v.forEach((t) => (t.match(/\{(\w+)\}/g) || []).forEach((x) => { if (!ok.has(x.slice(1, -1))) L.push(k + ': ' + x); }))); return L; });
    conf(quebradas.length === 0, 'nenhuma frase usa um dado que não existe', JSON.stringify(quebradas));
    await p.click('.ult-c-naolimpa'); conf((await p.evaluate(() => window.JARVIS.ultimate.naoEntendi().length)) === 0 && (await p.isVisible('.ult-c-naovazio')), 'limpar apaga a lista'); await p.click('.ult-cfg-bt');
    const inj = await p.evaluate(() => { localStorage.setItem('jarvis:ultimate-naoentendi', JSON.stringify([{ t: '<img src=x onerror=window.__inj=1>' }])); return 1; }); await p.click('.ult-cfg-bt'); await p.waitForTimeout(200);
    conf(!(await p.evaluate(() => window.__inj)) && (await p.textContent('.ult-c-nao')).includes('<img'), 'texto guardado entra como texto, não como HTML'); await p.click('.ult-cfg-bt');
    const kw = await p.evaluate(() => { const U = window.JARVIS.ultimate, o = window.ULT_RESP; window.ULT_RESP = { perguntas: [{ faz: 'comoVai', palavras: [['abacaxi*']] }], respostas: { comoVai: ['Teste {nome} {inexistente}', 'Ok {Nome}.'] } }; const a = U.entende('quero abacaxis'), b = U.comando('abacaxi').r; window.ULT_RESP = o; return [a, b]; });
    conf(kw[0] === 'comoVai' && kw[1] === 'Ok Chefe.', 'o arquivo de respostas manda: palavra com * casa o começo, e frase com dado que não existe é pulada', JSON.stringify(kw));
    const estr = await p.evaluate(() => { const o = window.ULT_RESP; window.ULT_RESP = { perguntas: 5 }; let ok = true; try { window.JARVIS.ultimate.comando('vai chover amanhã'); } catch (e) { ok = false; } window.ULT_RESP = o; return ok; });
    conf(estr, 'arquivo de respostas estragado não quebra o Jarvis');
    const antes = await p.evaluate(() => window.JARVIS.ultimate.estado().falou); await p.fill('.ult-busca input', 'derivada'); await p.waitForTimeout(400); await p.press('.ult-busca input', 'Enter'); await p.waitForTimeout(600);
    conf((await p.evaluate(() => window.JARVIS.ultimate.estado().falou)) === antes && (await p.inputValue('.ult-busca input')) === 'derivada', 'o que não é pergunta conhecida segue para a busca normal do site');
    await ctx.close();
    const c2 = await b.newContext(); await semeia(c2, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:ultimate-cfg': JSON.stringify({ cidade: null, voz: false }) }); const p2 = await c2.newPage(); await require('./adm')(p2); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(700);
    const sem = await p2.evaluate(() => { window.JARVIS._ultVar = 0; return window.JARVIS.ultimate.recomenda(); }); conf(/Comece por /.test(sem.r) && /menos temas feitos \(0\)/.test(sem.r), 'sem nenhum dado: recomenda a matéria com menos temas, sem inventar', sem.r); await c2.close(); }
  /* ---------- parte 3: padrões, temas, comandos de voz, microfone, fala, despedida, protetor e as sete entradas ----------
     Microfone, reconhecimento de voz e voz do Jarvis são SIMULADOS: um tom de volume controlado entra no lugar do microfone
     (o site mede esse som de verdade), e o reconhecimento falso entrega o texto como o do Chrome entregaria. */
  { const b3 = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
    const hoje = (() => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); })();
    const prep = async (ctx, extra) => { await semeia(ctx, Object.assign({ 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') }, extra || {}));
      await ctx.addInitScript(() => { window.__falas = []; window.__cancel = 0; window.__parou = 0;
        Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { get speaking() { return performance.now() < (window.__livre || 0); }, pending: false, getVoices: () => [{ name: 'Voz pt falsa', lang: 'pt-BR' }], cancel() { window.__cancel++; (window.__timers || []).forEach(clearTimeout); window.__timers = []; window.__livre = 0; },
          speak(u) { if (!u.jarvisParte) window.__falas.push({ t: u.jarvisTexto || u.text, depoisCancel: window.__cancel, rate: u.rate, pitch: u.pitch, n: u.text }); /* como no navegador de verdade: as partes entram numa FILA e tocam uma depois da outra (antes tocavam todas juntas, e a medida do núcleo falhava de vez em quando) */ const T = window.__timers || (window.__timers = []), ag = (f, ms) => T.push(setTimeout(f, ms)); const agora = performance.now(), ini = Math.max(0, (window.__livre || 0) - agora), ws = u.text.split(/\s+/), dur = 60 + ws.length * 260; window.__livre = agora + ini + dur; let c = 0; ag(() => u.onstart && u.onstart(), ini + 20); ws.forEach((w, i) => { const ch = c; c += w.length + 1; ag(() => u.onboundary && u.onboundary({ charIndex: ch }), ini + 40 + i * 260); }); ag(() => u.onend && u.onend(), ini + dur); }, addEventListener() {} } });
        window.SpeechRecognition = window.webkitSpeechRecognition = class { constructor() { window.__rec = this; } start() { window.__recStart = (window.__recStart || 0) + 1; } stop() { this.onend && this.onend(); } abort() {} };
        window.__vol = 0.01; navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination(); o.frequency.value = 300; g.gain.value = window.__vol; window.__ganho = g; o.connect(g); g.connect(d); o.start(); const st = d.stream; st.getTracks().forEach((t) => { const pa = t.stop.bind(t); t.stop = () => { window.__parou++; pa(); }; }); return st; }; });
      await ctx.route(/open-meteo\.com/, (r) => { const u = r.request().url(); if (/geocoding/.test(u)) return r.fulfill({ contentType: 'application/json', body: '{"results":[]}' }); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ current: { temperature_2m: 28.6 }, daily: { temperature_2m_max: [30.4], temperature_2m_min: [21.2], precipitation_probability_max: [55] } }) }); }); };
    const nova = async (extra, vw) => { const ctx = await b3.newContext({ viewport: vw || { width: 1440, height: 860 } }); const pedidos = []; await prep(ctx, extra); ctx.on('request', (q) => { if (/open-meteo/.test(q.url())) pedidos.push(q.url()); });
      const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(900); return { ctx, p, pedidos }; };
    /* padrões: "chefe" e São Paulo */
    { const { ctx, p, pedidos } = await nova(); const c = await p.evaluate(() => window.JARVIS.ultimate.cfg());
      conf(c.nome === '' && c.cidade && c.cidade.lat === -23.5475 && c.cidade.lon === -46.63611 && /^São Paulo/.test(c.cidade.n) && c.tema === 'dourado' && c.protetor === true && c.protetorMin === 5, 'padrões: nome em branco (vale "chefe"), São Paulo, tema dourado, protetor em 5 min', JSON.stringify(c));
      await p.evaluate(() => { window.JARVIS._ultFrase = 0; }); await p.click('.jv-ult-bt'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(1200);
      const f = await p.evaluate(() => window.__falas.map((x) => x.t)); conf(f[0] === 'Bem-vindo de volta, chefe. Quais são os planos para hoje?', 'sem nada escolhido, a voz chama de "chefe"', JSON.stringify(f));
      conf(pedidos.some((u) => /latitude=-23\.5475&longitude=-46\.63611/.test(u)), 'sem nada escolhido, o clima é o de São Paulo'); conf(/São Paulo/.test(await p.textContent('.ult-clima span')), 'o canto mostra o clima de São Paulo');
      conf((await p.textContent('.ult-sub')).includes('chefe'), 'o subtítulo também diz "chefe"');
      /* temas */
      await p.click('.ult-cfg-bt'); await p.click('.ult-c-tema[data-tema=vermelho]'); await p.waitForTimeout(200);
      const tv = await p.evaluate(() => ({ d: document.querySelector('.ult').dataset.tema, ua: getComputedStyle(document.querySelector('.ult')).getPropertyValue('--ua').trim(), c: window.JARVIS.ultimate.cfg().tema, n: document.querySelector('.ult-tema-n').textContent, pr: document.querySelector('.ult-c-tema[data-tema=vermelho]').getAttribute('aria-pressed') }));
      conf(tv.d === 'vermelho' && tv.ua === '255,70,62' && tv.c === 'vermelho' && tv.n === 'vermelho e dourado' && tv.pr === 'true', 'tema vermelho e dourado: cor do CSS, salvo e marcado', JSON.stringify(tv));
      const px = async () => p.evaluate(() => { const c = document.querySelector('.ult-cv'), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let r = 0, gg = 0, bb = 0; for (let i = 0; i < d.length; i += 4 * 7) { if (d[i] + d[i + 1] + d[i + 2] < 200) continue; r += d[i]; gg += d[i + 1]; bb += d[i + 2]; } return [r, gg, bb]; });
      await p.click('.ult-cfg-bt'); await p.click('.ult-nucleo'); await p.waitForTimeout(1200); const corV = await px();
      for (const k of ['azul', 'verde', 'dourado']) await p.evaluate((k) => window.JARVIS.ultimate.tema(k), k);
      await p.evaluate(() => window.JARVIS.ultimate.tema('azul')); await p.waitForTimeout(700); const corA = await px();
      conf(corV[0] > corV[2] * 1.15 && corA[2] > corA[0] * 1.1, 'o desenho muda de cor com o tema (vermelho puxa o vermelho, azul puxa o azul)', JSON.stringify({ corV, corA }));
      await p.reload(); await p.waitForTimeout(1400); conf((await p.evaluate(() => document.querySelector('.ult').dataset.tema)) === 'azul', 'o tema continua depois de recarregar');
      /* comandos (o texto como o reconhecimento entregaria) */
      const C = (t) => p.evaluate((t) => { window.JARVIS._ultVar = 0; return window.JARVIS.ultimate.comando(t); }, t);
      let r = await C('Jarvis, que horas são?'); conf(r.acao === 'hora' && /^São \d+ horas?( e \d+ minutos?)?\.$/.test(r.r), 'comando: que horas são', r.r);
      r = await C('que dia é hoje'); conf(r.acao === 'data' && /^Hoje é /.test(r.r), 'comando: que dia é hoje', r.r);
      r = await C('como está o clima'); conf(r.acao === 'clima' && r.r.includes('Agora faz 29 graus em São Paulo, com máxima de 30 graus e mínima de 21 graus, e 55% de chance de chuva.'), 'comando: clima (com o dado que veio da fonte)', r.r);
      r = await C('abre os painéis por favor'); await p.waitForTimeout(300); conf(r.acao === 'abre' && (await p.evaluate(() => window.JARVIS.ultimate.estado().aberto)), 'comando: abrir os painéis');
      r = await C('recolhe'); await p.waitForTimeout(300); conf(r.acao === 'fecha' && !(await p.evaluate(() => window.JARVIS.ultimate.estado().aberto)), 'comando: recolher os painéis');
      r = await C('muda o tema para verde'); conf(r.acao === 'tema' && (await p.evaluate(() => document.querySelector('.ult').dataset.tema)) === 'verde', 'comando: tema verde');
      r = await C('Procurar derivada'); conf(r.acao === 'busca' && (await p.inputValue('.ult-busca input')) === 'derivada', 'comando: procurar põe o texto na busca', r.r);
      r = await C('ajuda'); conf(r.acao === 'ajuda' && /abrir física/.test(r.r), 'comando: ajuda lista os comandos');
      r = await C('banana voadora'); conf(r.acao === null && r.r.startsWith('Não entendi "banana voadora"'), 'comando que não existe: diz que não entendeu, sem fazer nada', r.r);
      r = await C('obrigado'); conf(r.r === 'Às ordens, chefe.', 'comando: obrigado');
      r = await C('qual é o meu progresso'); conf(r.acao !== 'abrir:progresso', 'comando: "qual é o meu progresso" continua sendo a pergunta, não abre a linha do tempo', r.acao);
      r = await C('mostra a linha do tempo'); conf(r.acao === 'abrir:progresso', 'comando: "mostra a linha do tempo" abre o Progresso', r.acao);
      r = await C('Jarvis, abre o progresso'); await p.waitForTimeout(1300); conf(r.acao === 'abrir:progresso' && (await p.evaluate(() => location.hash)) === '#/versoes', 'comando: "abre o progresso" leva à linha do tempo das versões', r.acao);
      await p.evaluate(() => { location.hash = '#/home'; }); await p.waitForTimeout(1600); conf(await p.evaluate(() => !!document.querySelector('.ult')), 'voltando à tela inicial, o modo Ultimate volta');
      /* voz: frase por frase, tom e velocidade naturais, escolha no painel */
      const vz = await p.evaluate(() => { const f = window.__falas[0]; return { rate: f.rate, pitch: f.pitch, parte: f.n, t: f.t }; }); conf(vz.rate === 1 && vz.pitch === 1 && vz.parte === vz.t, 'voz com tom e velocidade naturais; texto curto vai numa frase só', JSON.stringify(vz));
      await p.click('.ult-cfg-bt'); const ops = await p.evaluate(() => [...document.querySelectorAll('.ult-c-vozes option')].map((o) => o.value)); conf(ops.length === 2 && ops[0] === '' && ops[1] === 'Voz pt falsa', 'o painel lista as vozes em português do aparelho', JSON.stringify(ops));
      await p.selectOption('.ult-c-vozes', 'Voz pt falsa'); await p.fill('.ult-c-vel', '1.2'); await p.dispatchEvent('.ult-c-vel', 'input'); await p.evaluate(() => { window.__falas.length = 0; }); await p.click('.ult-c-testa'); await p.waitForTimeout(400);
      const vt = await p.evaluate(() => ({ c: window.JARVIS.ultimate.cfg(), f: window.__falas[0] })); conf(vt.c.vozNome === 'Voz pt falsa' && vt.c.vel === 1.2 && vt.f && Math.abs(vt.f.rate - 1.2) < 1e-6 && /^Olá, chefe\. Esta é a minha voz\./.test(vt.f.t), 'trocar voz e velocidade no painel vale na hora ("testar voz")', JSON.stringify(vt));
      await p.fill('.ult-c-vel', '1'); await p.dispatchEvent('.ult-c-vel', 'input'); await p.click('.ult-cfg-bt');
      const pf = await p.evaluate(async () => { const L = []; const s0 = window.speechSynthesis.speak; window.speechSynthesis.speak = (u) => { L.push(u.text); s0.call(window.speechSynthesis, u); }; window.JARVIS.ultimate.comando('ajuda'); await new Promise((r) => setTimeout(r, 400)); window.speechSynthesis.speak = s0; return L; }); /* a fala nova corta a anterior e começa 90 ms depois, como no navegador */
      conf(pf.length >= 2 && pf.every((x) => x.length < 200), 'texto comprido é falado em pedaços (o Chrome trava com texto longo de uma vez)', JSON.stringify(pf));
      /* fala: o núcleo segue as sílabas */
      const E = await p.evaluate(() => { const e = window.JARVIS.ultimate.envelope('Olá, chefe! Tudo bem.', 1); return { n: e.L.length, fortes: e.L.filter((x) => x.a > 1).length, dur: e.dur }; });
      conf(E.n === 7 && E.dur > 1.4 && E.dur < 3, 'a fala vira pulsos de sílaba (7 sílabas em "Olá, chefe! Tudo bem.")', JSON.stringify(E));
      await p.evaluate(() => { window.__amostras = []; window.__amo = setInterval(() => window.__amostras.push(window.JARVIS.ultimate.nivel()), 50); });
      await p.click('.ult-cfg-bt'); await p.click('.ult-c-ouvir'); await p.keyboard.press('Escape'); await p.waitForTimeout(2600);
      let am = await p.evaluate(() => window.__amostras.slice()); const pico = Math.max(...am), varia = am.filter((x, i) => i && i < am.length - 1 && x > 0.15 && x > am[i - 1] && x >= am[i + 1]).length;
      conf(pico > 0.35 && varia >= 4, 'enquanto o Jarvis fala, o núcleo pulsa (o nível sobe e desce)', JSON.stringify({ pico, varia }));
      /* espera a fila da voz falsa terminar (a saudação muda de tamanho conforme a frase sorteada) e mais 1 s de folga */ await p.waitForFunction(() => performance.now() > (window.__livre || 0) + 1000, null, { timeout: 30000 }).catch(() => {}); am = await p.evaluate(() => window.__amostras.slice(-6)); conf(Math.max(...am) < 0.05, 'quando a fala acaba, o núcleo para de pulsar', JSON.stringify(am));
      await p.evaluate(() => clearInterval(window.__amo));
      /* microfone: baixinho mexe pouco, grito mexe muito */
      await p.click('.ult-mic-bt'); await p.waitForTimeout(900);
      const rc = await p.evaluate(() => ({ s: window.__recStart, lang: window.__rec && window.__rec.lang, cl: document.querySelector('.ult').classList.contains('ult-ouvindo'), ouv: window.JARVIS.ultimate.estado().ouvindo })); conf(rc.s === 1 && rc.lang === 'pt-BR' && rc.cl && rc.ouv, 'botão do microfone: começa a ouvir em português', JSON.stringify(rc));
      const mede = async (v) => { await p.evaluate((v) => { window.__ganho.gain.value = v; }, v); await p.waitForTimeout(700); return p.evaluate(() => { const r = []; return new Promise((ok) => { const i = setInterval(() => { r.push(window.JARVIS.ultimate.nivel()); if (r.length > 8) { clearInterval(i); ok({ n: r.reduce((a, b) => a + b, 0) / r.length, db: window.JARVIS.ultimate.estado().micDb }); } }, 40); }); }); };
      const baixo = await mede(0.01), grito = await mede(0.7);
      conf(baixo.n > 0.05 && baixo.n < 0.45 && grito.n > 0.95 && grito.n > baixo.n * 2.5, 'microfone medido de verdade: baixinho mexe pouco, grito mexe muito', JSON.stringify({ baixo, grito }));
      const ondas0 = await p.evaluate(() => document.querySelector('.ult').classList.contains('ult-ouvindo')); conf(ondas0, 'continua ouvindo enquanto não chega o texto');
      await p.evaluate(() => { const alt = [{ transcript: 'abrir química' }]; alt.isFinal = true; window.__rec.onresult({ resultIndex: 0, results: [alt] }); window.__rec.onend(); }); await p.waitForTimeout(1800);
      conf((await p.evaluate(() => location.hash)) === '#/quimica' && (await p.evaluate(() => window.__parou)) >= 1, 'falou "abrir química": abre a Química e desliga o microfone');
      await ctx.close(); }
    /* sem reconhecimento de voz no navegador: avisa, não quebra */
    { const { ctx, p } = await nova(); await p.evaluate(() => { delete window.webkitSpeechRecognition; delete window.SpeechRecognition; }); await p.click('.jv-ult-bt'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(500);
      await p.click('.ult-mic-bt'); await p.waitForTimeout(300); conf(/não tem reconhecimento de voz/.test(await p.evaluate(() => window.JARVIS.ultimate.estado().falou)), 'navegador sem reconhecimento de voz: o Jarvis avisa'); await ctx.close(); }
    /* despedida com os números de hoje */
    { const { ctx, p } = await nova({ 'jarvis:ultimate-cfg': JSON.stringify({ nome: 'Teste' }), 'jarvis:dias': JSON.stringify({ [hoje]: { a: 3, f: 1500 } }) });
      const esp = 'Até logo, Teste. Hoje você estudou 25 minutos no modo foco e abriu 3 temas.'; conf((await p.evaluate(() => window.JARVIS.ultimate.despedida())) === esp, 'despedida com os números de hoje', await p.evaluate(() => window.JARVIS.ultimate.despedida()));
      await p.click('.jv-ult-bt'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(800); await p.evaluate(() => { window.__falas.length = 0; window.__cancel = 0; });
      await p.click('.ult-sair'); await p.waitForTimeout(1500);
      const d = await p.evaluate(() => ({ f: window.__falas.map((x) => x.t), c: window.__cancel, b: (document.querySelector('.ult-tchau') || {}).textContent, ult: !!document.querySelector('.ult') }));
      conf(d.f[d.f.length - 1] === esp && d.b === esp && !d.ult && d.c <= 1, 'ao sair: fala a despedida, mostra o aviso e a voz não é cortada', JSON.stringify(d));
      await p.click('.jv-ult-bt'); await p.waitForTimeout(300); conf(!(await p.$('.ult-tchau')), 'entrar de novo tira o aviso de despedida da frente'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.evaluate(() => window.JARVIS.ultimate.sai());
      await p.evaluate(() => localStorage.setItem('jarvis:dias', '{}')); conf((await p.evaluate(() => window.JARVIS.ultimate.despedida())) === 'Até logo, Teste. Sistemas em espera.', 'sem estudo hoje, a despedida não inventa número'); await ctx.close(); }
    /* protetor de tela */
    { const { ctx, p } = await nova(); await p.evaluate(() => { location.hash = '#/quimica'; }); await p.waitForTimeout(500); await p.evaluate(() => { window.JARVIS._ultProtetorMs = 1200; });
      await p.waitForTimeout(2600); let e = await p.evaluate(() => ({ o: !!document.querySelector('.ult.ult-protetor'), f: localStorage.getItem('jarvis:ultimate'), h: document.querySelector('.ult-prot-h') && document.querySelector('.ult-prot-h').textContent, fala: window.__falas.length }));
      conf(e.o && e.f === null && /^\d\d:\d\d$/.test(e.h) && e.fala === 0, 'parado: o protetor de tela aparece (com o relógio), sem ligar o modo e sem falar', JSON.stringify(e));
      await p.waitForTimeout(700); await p.mouse.move(300, 300); await p.mouse.move(340, 330); await p.waitForTimeout(400);
      conf(!(await p.$('.ult')) && (await p.evaluate(() => location.hash)) === '#/quimica', 'mexer o mouse tira o protetor e volta para a mesma página');
      await p.evaluate(() => { location.hash = '#/home'; window.JARVIS._ultProtetorMs = 99e9; }); await p.waitForTimeout(600); await p.click('.jv-ult-bt'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
      await p.waitForFunction(() => !window.speechSynthesis.speaking, null, { timeout: 30000 }); /* o protetor não liga enquanto o Jarvis fala */
      await p.evaluate(() => { window.JARVIS._ultProtetorMs = 1200; }); await p.waitForTimeout(2600); e = await p.evaluate(() => ({ c: document.querySelector('.ult').classList.contains('ult-protetor'), s: getComputedStyle(document.querySelector('.ult-busca')).opacity }));
      conf(e.c && +e.s < 0.05, 'com o modo aberto: o protetor esconde tudo menos a esfera', JSON.stringify(e)); await p.waitForTimeout(700); await p.keyboard.press('Shift'); await p.waitForTimeout(300);
      conf(!!(await p.$('.ult')) && !(await p.evaluate(() => document.querySelector('.ult').classList.contains('ult-protetor'))), 'uma tecla volta ao modo Ultimate como estava');
      await p.evaluate(() => { window.JARVIS._ultProtetorMs = 99e9; }); await p.click('.ult-cfg-bt'); await p.uncheck('.ult-c-prot'); await p.click('.ult-cfg-bt'); await p.evaluate(() => { window.JARVIS._ultProtetorMs = 800; }); await p.waitForTimeout(2200);
      conf(!(await p.evaluate(() => document.querySelector('.ult').classList.contains('ult-protetor'))), 'protetor desligado no painel: não aparece'); await ctx.close();
      const c2 = await b3.newContext(); await semeia(c2, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca'), 'jarvis:acesso': JSON.stringify({ chaves: TUDO }) }); const p2 = await c2.newPage(); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(600);
      await p2.evaluate(() => { window.JARVIS._ultProtetorMs = 800; }); await p2.waitForTimeout(2200); conf(!(await p2.$('.ult')), 'o protetor não aparece para quem não é ADM'); await c2.close(); }
    /* as sete entradas: cada uma desenha diferente e nenhuma trava */
    { const { ctx, p } = await nova({ 'jarvis:ultimate-cfg': JSON.stringify({ cidade: null, voz: false }) }, { width: 1280, height: 720 }); const ass = [];
      for (let v = 0; v < 7; v++) { await p.evaluate((v) => { window.JARVIS._ultEntrada = v; window.JARVIS.ultimate.entra(false); }, v); await p.waitForTimeout(1100);
        const r = await p.evaluate(() => { const c = document.querySelector('.ult-cv'), g = c.getContext('2d'), W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data, q = [0, 0, 0, 0, 0, 0, 0, 0, 0]; let n = 0; for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) { const i = (y * W + x) * 4, l = d[i] + d[i + 1] + d[i + 2]; if (l > 150) { n++; q[Math.min(2, (3 * y / H) | 0) * 3 + Math.min(2, (3 * x / W) | 0)]++; } } const E = window.JARVIS.ultimate.estado(); return { n, q, ent: document.querySelector('.ult-ent').textContent, qd: E.quadros, f: E.fase }; });
        await p.waitForTimeout(1000); const qd2 = await p.evaluate(() => window.JARVIS.ultimate.estado().quadros);
        conf(r.n > 60 && r.ent === (await p.evaluate((v) => window.JARVIS.ultimate.ENTRADAS[v], v)) && r.f === 'intro' && qd2 - r.qd > 20, `entrada ${v} (${r.ent}): desenha e não trava`, JSON.stringify({ n: r.n, q: r.q, fps: qd2 - r.qd }));
        ass.push(r.q.map((x) => Math.round((x / Math.max(1, r.n)) * 10)).join(','));
        await p.evaluate(() => window.JARVIS.ultimate.sai()); await p.waitForTimeout(1300); }
      conf(new Set(ass).size >= 6, 'as entradas desenham coisas diferentes (distribuição da luz na tela)', JSON.stringify(ass));
      const nd = await p.evaluate(() => new Date().getDay()); await p.evaluate(() => { delete window.JARVIS._ultEntrada; window.JARVIS.ultimate.entra(false); }); await p.waitForTimeout(400);
      conf((await p.textContent('.ult-ent')) === (await p.evaluate((d) => window.JARVIS.ultimate.ENTRADAS[d], nd)), 'sem escolha, vale a entrada do dia da semana');
      /* falhas de holograma de vez em quando */
      await p.keyboard.press('Escape'); let gl = false; for (let k = 0; k < 140 && !gl; k++) { await p.waitForTimeout(100); gl = await p.evaluate(() => document.querySelector('.ult').classList.contains('ult-glitch')); }
      conf(gl, 'a falha de holograma aparece de vez em quando'); await ctx.close(); }
    await b3.close(); }
  /* reduzir movimento: direto ao fim */
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') });
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1000);
    await p.click('.jv-ult-bt'); await p.waitForTimeout(200); conf((await p.evaluate(() => window.JARVIS.ultimate.estado().fase)) === 'idle', 'com "reduzir movimento", a entrada vai direto ao fim');
    await p.click('.ult-sair'); await p.waitForTimeout(300); conf(!(await p.$('.ult')), 'com "reduzir movimento", sair é imediato'); await ctx.close(); }
  conf(erros.length === 0, 'sem erros na página', erros.join(' | '));
  await b.close(); console.log(`tultimate: ${n - falhas} ok, ${falhas} falha(s)`); process.exit(falhas ? 1 : 0);
})();
