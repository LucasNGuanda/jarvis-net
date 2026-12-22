/* α 8.5: aparência do site (assets/aparencia.js): paletas (22), fonte e tamanho (23), sons (26), cursor (27).
   O som em si não é ouvido aqui: o teste só confere que o site pede o som ao navegador quando está ligado, e não pede quando
   está desligado. Uso: node tests/taparencia.js */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const RAIZ = 'file://' + path.resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(); const erros = [];
  const nova = async (opc, adm = true) => { const c = await b.newContext(Object.assign({ viewport: { width: 1280, height: 860 } }, opc)); const p = await c.newPage(); p.on('pageerror', (e) => erros.push(e.message)); if (adm) await require('./adm')(p); return p; };
  let p = await nova({});
  const casa = async () => { await p.goto(RAIZ + '#/home'); await p.waitForSelector('.jv-engrenagem'); await p.waitForTimeout(300); };
  const painel = async () => { await p.click('.jv-engrenagem'); await p.waitForSelector('.jv-painel .ap-sec'); };
  const css = (v) => p.evaluate((v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim(), v);
  await casa(); await p.evaluate(() => localStorage.removeItem('jarvis:aparencia'));
  await casa(); await painel();
  conf(await p.evaluate(() => { const s = document.querySelector('.jv-painel .ap-sec'); return s.tagName === 'DETAILS' && !s.open && s.previousElementSibling.classList.contains('jv-painel-cab'); }), 'o painel tem "Aparência do site" logo no começo, fechada (figura e adesivos ficam onde estavam)');
  await p.click('.ap-sec > summary');
  conf(await p.evaluate(() => document.querySelectorAll('.ap-pal').length === 6 && document.querySelectorAll('[data-ap=fonte]').length === 3 && document.querySelectorAll('[data-ap=tam]').length === 4 && document.querySelectorAll('[data-ap=cursor]').length === 3 && !document.querySelector('[data-ap=som]').checked), '6 paletas, 3 fontes, 4 tamanhos, 3 cursores e sons DESLIGADOS de começo');

  // paletas
  const bg0 = await css('--bg');
  await p.click('.ap-pal[data-v=floresta]'); await p.waitForTimeout(450);
  conf((await p.evaluate(() => document.documentElement.dataset.paleta)) === 'floresta' && (await css('--bg')) === '#0b120e' && bg0 === '#0d1117', 'paleta Floresta troca as cores do fundo', [bg0, await css('--bg')].join(' → '));
  conf(JSON.parse(await p.evaluate(() => localStorage.getItem('jarvis:aparencia'))).paleta === 'floresta', 'fica salva em jarvis:aparencia');
  await p.goto(RAIZ + '#/matematica/MB01'); await p.waitForSelector('.est-barra');
  conf((await css('--bg')) === '#0b120e' && (await p.evaluate(() => getComputedStyle(document.body).backgroundColor)) === 'rgb(11, 18, 14)', 'vale no site inteiro (um tema aberto também fica verde-escuro)');
  await p.evaluate(() => document.documentElement.setAttribute('data-tema', 'claro'));
  conf((await css('--bg')) === '#f5f6f9', 'com o tema claro, a paleta não muda nada');
  await p.evaluate(() => document.documentElement.removeAttribute('data-tema'));
  for (const id of ['meianoite', 'oceano', 'vinho', 'grafite']) { await p.evaluate((id) => JARVIS.poeAparencia('paleta', id), id); conf((await css('--bg')) !== '#0d1117' && (await css('--ink')) !== '', `paleta ${id} aplicada`); }
  /* contraste do texto principal e do mais apagado sobre o fundo e o cartão, em todas as paletas (WCAG: 4,5 para texto comum) */
  const contraste = await p.evaluate(() => {
    const lum = (h) => { const v = h.replace('#', '').match(/../g).map((x) => { const c = parseInt(x, 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const raz = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const o = []; for (const pl of JARVIS.APARENCIA.PALETAS) { JARVIS.poeAparencia('paleta', pl.id); const g = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim(); o.push([pl.id, Math.min(raz(g('--ink'), g('--bg')), raz(g('--ink2'), g('--card')), raz(g('--ink3'), g('--card'))).toFixed(2)]); }
    JARVIS.poeAparencia('paleta', 'padrao'); return o; });
  conf(contraste.every(([, r]) => +r >= 4.5), 'todas as paletas: texto, texto secundário e apagado com contraste de pelo menos 4,5 : 1', JSON.stringify(contraste));

  // fonte e tamanho
  await p.evaluate(() => JARVIS.poeAparencia('fonte', 'lora')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  conf(/^"?Lora"?/.test(await css('--f-text')) && (await p.evaluate(() => document.fonts.check('16px Lora'))), 'fonte Lora: o texto passa a usar a Lora (do próprio site)');
  conf(await p.evaluate(() => [...document.fonts].some((f) => f.family.replace(/"/g, '') === 'Lora' && f.style === 'normal' && f.status === 'loaded')), 'a Lora NORMAL (não a itálica) foi carregada');
  await p.evaluate(() => JARVIS.poeAparencia('fonte', 'atkinson')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  conf(await p.evaluate(() => [...document.fonts].some((f) => f.family.replace(/"/g, '') === 'Atkinson Hyperlegible' && f.status === 'loaded')), 'fonte Atkinson Hyperlegible carregada do próprio site');
  await p.evaluate(() => JARVIS.poeAparencia('fonte', 'inter'));
  const fs0 = await p.evaluate(() => getComputedStyle(document.querySelector('#pagina .secao p')).fontSize);
  await p.evaluate(() => JARVIS.poeAparencia('tam', 1.25));
  const fs1 = await p.evaluate(() => getComputedStyle(document.querySelector('#pagina .secao p')).fontSize);
  conf(fs0 === '16px' && fs1 === '20px', 'tamanho 125 %: o texto corrido dos temas vai de 16 px para 20 px', fs0 + ' → ' + fs1);
  await p.evaluate(() => JARVIS.poeAparencia('tam', 1));
  conf(fs.existsSync(path.resolve(__dirname, '..', 'assets/fonts/LICENSE-atkinson-hyperlegible.txt')) && /Open Font License/.test(fs.readFileSync(path.resolve(__dirname, '..', 'assets/fonts/LICENSE-atkinson-hyperlegible.txt'), 'utf8')), 'licença da Atkinson (OFL 1.1) está na pasta das fontes');
  await p.goto(RAIZ + '#/creditos'); await p.waitForTimeout(300);
  conf(await p.evaluate(() => /Atkinson Hyperlegible/.test(document.body.textContent)), 'a página de créditos cita a Atkinson Hyperlegible');

  // cursor
  await casa();
  await p.evaluate(() => JARVIS.poeAparencia('cursor', 'anel')); await p.mouse.move(300, 300); await p.mouse.move(320, 330, { steps: 4 }); await p.waitForTimeout(400);
  const an = await p.evaluate(() => { const a = document.querySelector('.ap-anel'); return a && { t: a.style.transform, pe: getComputedStyle(a).pointerEvents }; });
  conf(an && /translate\(3[0-2]\d/.test(an.t) && an.pe === 'none', 'cursor "anel" segue o mouse e não pega clique', JSON.stringify(an));
  { const r = await (await p.$('.jv-engrenagem')).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 3 }); await p.waitForTimeout(100); }
  conf(await p.evaluate(() => document.querySelector('.ap-anel').classList.contains('sobre')), 'o anel cresce em cima do que é clicável');
  await p.evaluate(() => JARVIS.poeAparencia('cursor', 'rastro')); await p.mouse.move(500, 500, { steps: 6 }); await p.waitForTimeout(150);
  conf(await p.evaluate(() => !document.querySelector('.ap-anel') && !!document.querySelector('canvas.ap-rastro') && getComputedStyle(document.querySelector('canvas.ap-rastro')).pointerEvents === 'none'), 'cursor "rastro": o anel sai e entra o rastro, sem pegar clique');
  await p.evaluate(() => JARVIS.poeAparencia('cursor', 'normal'));
  conf(await p.evaluate(() => !document.querySelector('.ap-anel, canvas.ap-rastro')), 'cursor "normal" tira tudo');

  // som
  const temAudio = await p.evaluate(() => !!(window.AudioContext || window.webkitAudioContext));
  await p.evaluate(() => { JARVIS._sons = 0; }); await p.click('.jv-engrenagem'); await p.waitForTimeout(150);
  conf((await p.evaluate(() => JARVIS._sons)) === 0, 'som desligado: clicar não pede som nenhum');
  if (temAudio) {
    await p.evaluate(() => JARVIS.poeAparencia('som', true)); await p.evaluate(() => { JARVIS._sons = 0; }); await p.click('.ap-sec > summary'); await p.waitForTimeout(150);
    conf((await p.evaluate(() => JARVIS._sons)) >= 1, 'som ligado: um clique pede um som curto ao navegador');
    await p.evaluate(() => { JARVIS._sons = 0; JARVIS.confete(400, 300); }); await p.waitForTimeout(150);
    conf((await p.evaluate(() => JARVIS._sons)) >= 2, 'e o confete vem com um "plim"');
    await p.evaluate(() => JARVIS.poeAparencia('som', false));
  } else console.log('pulou: este navegador não tem Web Audio');

  // dado estragado
  await p.evaluate(() => localStorage.setItem('jarvis:aparencia', '{"paleta":"<b>","tam":7,"cursor":1,"som":"sim"}'));
  await casa();
  conf(await p.evaluate(() => { const a = JARVIS.aparencia(); return a.paleta === 'padrao' && a.tam === 1 && a.cursor === 'normal' && a.som === false && !document.documentElement.dataset.paleta; }), 'dado estragado volta ao padrão sem quebrar');
  await p.context().close();

  // reduzir movimento: cursor fica o normal
  p = await nova({ reducedMotion: 'reduce' }); await p.goto(RAIZ + '#/home'); await p.evaluate(() => localStorage.setItem('jarvis:aparencia', JSON.stringify({ cursor: 'anel' }))); await p.reload(); await p.waitForTimeout(400);
  conf(await p.evaluate(() => JARVIS.aparencia().cursor === 'anel' && !document.querySelector('.ap-anel')), 'com "reduzir movimento", o cursor fica o normal (a escolha continua salva)');
  await p.context().close();

  // visitante: sem engrenagem, sem a seção
  p = await nova({}, false); await p.goto(RAIZ + '#/home'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); }); await p.reload(); await p.waitForTimeout(400);
  conf(await p.evaluate(() => !JARVIS.aparenciaPainel || (ACESSO.engrenagem('aparencia') === false)), 'visitante não abre a aparência (a parte "aparencia" segue o código de configurações)');
  await p.context().close();

  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nFALHAS (0)'); process.exit(falhas ? 1 : 0);
})();
