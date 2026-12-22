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
      return { pn: [...document.querySelectorAll('.ult-pn')].map((a) => ({ r: r(a), op: +getComputedStyle(a).opacity, txt: a.textContent, href: a.getAttribute('href') })), busca: r(document.querySelector('.ult-busca')), tit: r(document.querySelector('.ult-nome')), sair: r(document.querySelector('.ult-sair')), hud: [...document.querySelectorAll('.ult-hud')].map(r), W: innerWidth, H: innerHeight, est: window.JARVIS.ultimate.estado(), feitos: window.JARVIS.perfilDados().mats }; });
    conf(L.est.aberto && L.pn.length === 7 && L.pn.every((x) => x.op > 0.95), `${tam}: o núcleo abre os 7 painéis (as matérias que o ADM abre)`, L.pn.length);
    conf(L.pn.every((x) => x.r.left >= 0 && x.r.top >= 0 && x.r.right <= L.W && x.r.bottom <= L.H), `${tam}: painéis dentro da tela`);
    let enc = []; L.pn.forEach((a, i) => L.pn.forEach((c, j) => { if (i < j && sobre(a.r, c.r)) enc.push(i + '-' + j); }));
    conf(!enc.length, `${tam}: painéis não se encostam`, enc.join(' '));
    conf(L.pn.every((x) => !sobre(x.r, L.busca) && !sobre(x.r, L.tit) && !sobre(x.r, L.sair) && L.hud.every((h) => !sobre(x.r, h))), `${tam}: painéis não cobrem a busca, o título, o botão de sair nem os cantos`);
    conf(!sobre(L.busca, L.tit) && L.busca.bottom <= L.H, `${tam}: título e busca não se encostam e a busca cabe na tela`);
    conf(L.pn.every((x) => { const id = x.href.replace('#/', '').split('-')[0]; const m = L.feitos.find((f) => '#/' + f.id === x.href || (f.id === 'fisica' && x.href === '#/inicio')); return /temas feitos/.test(x.txt) && (!m || x.txt.includes(m.feitos + ' temas feitos')); }), `${tam}: cada painel mostra o número real de temas feitos`);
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
  /* reduzir movimento: direto ao fim */
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); await semeia(ctx, { 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') });
    const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1000);
    await p.click('.jv-ult-bt'); await p.waitForTimeout(200); conf((await p.evaluate(() => window.JARVIS.ultimate.estado().fase)) === 'idle', 'com "reduzir movimento", a entrada vai direto ao fim');
    await p.click('.ult-sair'); await p.waitForTimeout(300); conf(!(await p.$('.ult')), 'com "reduzir movimento", sair é imediato'); await ctx.close(); }
  conf(erros.length === 0, 'sem erros na página', erros.join(' | '));
  await b.close(); console.log(`tultimate: ${n - falhas} ok, ${falhas} falha(s)`); process.exit(falhas ? 1 : 0);
})();
