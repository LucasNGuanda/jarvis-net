/* α 8.5: animações do site (assets/animacoes.js e o fim de assets/estilo.css).
   Uso: node tests/tanimacoes.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(); const erros = [];
  const nova = async (opc, adm = true) => { const c = await b.newContext(Object.assign({ viewport: { width: 1280, height: 800 } }, opc)); const p = await c.newPage(); p.on('pageerror', (e) => erros.push(e.message)); if (adm) await require('./adm')(p); return p; };
  const quadro = (p) => p.evaluate(() => { const c = document.querySelector('.jv-ceu'); if (!c) return null; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 97) h = (h * 31 + d[i]) >>> 0; return h; });

  let p = await nova({});
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(80);
  const ab0 = await p.evaluate(() => !!document.getElementById('jv-abertura'));
  await p.waitForTimeout(1400);
  conf(!(await p.evaluate(() => !!document.getElementById('jv-abertura'))), 'a tela de abertura some sozinha depois de carregar' + (ab0 ? '' : ' (já tinha saído aos 80 ms)'));
  // (2) estrelas
  conf(await p.evaluate(() => { const c = document.querySelector('.jv-ceu'); return !!c && getComputedStyle(c).pointerEvents === 'none' && getComputedStyle(c).position === 'fixed'; }), 'céu de estrelas atrás da tela inicial, sem receber clique');
  const q1 = await quadro(p); await p.waitForTimeout(600); const q2 = await quadro(p);
  conf(q1 !== q2, 'as estrelas brilham (o desenho muda com o tempo)');
  await p.mouse.move(600, 520); await p.waitForTimeout(100); await p.mouse.move(610, 525, { steps: 4 }); await p.waitForTimeout(300);
  conf(await p.evaluate(() => document.elementFromPoint(640, 200) && !document.elementFromPoint(640, 200).classList.contains('jv-ceu')), 'o céu nunca fica por cima do que é clicável');
  // (3) letras do título
  conf(await p.evaluate(() => document.querySelectorAll('.jv-titulo h1 .jv-l').length === 6 && document.querySelector('.jv-titulo h1 .jv-letras').textContent === 'Jarvis'), 'título "Jarvis" em 6 letras separadas, com o mesmo texto');
  await p.hover('.jv-titulo h1', { position: { x: 30, y: 30 } }); await p.waitForTimeout(150);
  conf(await p.evaluate(() => document.querySelector('.jv-letras').classList.contains('pula') && getComputedStyle(document.querySelector('.jv-l')).animationName === 'jvLetra'), 'mouse no título: as letras pulam em onda');
  // (5) cartões em 3D
  const r = await p.evaluate(() => { const e = document.querySelector('.jv-materias a[data-materia=quimica]').getBoundingClientRect(); return { x: e.left, y: e.top, w: e.width, h: e.height }; });
  await p.mouse.move(r.x + r.w * 0.9, r.y + r.h * 0.2, { steps: 4 }); await p.waitForTimeout(150);
  const inc = await p.evaluate(() => { const c = document.querySelector('.jv-materias a[data-materia=quimica]'); return { cl: c.classList.contains('inclina'), ry: parseFloat(c.style.getPropertyValue('--ry')), rx: parseFloat(c.style.getPropertyValue('--rx')), t: getComputedStyle(c).transform }; });
  conf(inc.cl && inc.ry > 3 && inc.rx > 1 && inc.t !== 'none', 'o cartão inclina para o lado do mouse', JSON.stringify(inc));
  await p.mouse.move(640, 600, { steps: 3 }); await p.waitForTimeout(200);
  conf(await p.evaluate(() => !document.querySelector('.jv-materias a[data-materia=quimica]').classList.contains('inclina')), 'tirando o mouse, o cartão volta');
  // (28) troca de página e (30) menu
  await p.goto(RAIZ + '#/matematica/MB01'); await p.waitForTimeout(60);
  conf(await p.evaluate(() => getComputedStyle(document.getElementById('pagina')).animationName === 'pgEntra'), 'a página nova entra com o esmaecer');
  conf(await p.evaluate(() => !document.querySelector('.jv-ceu')), 'fora da tela inicial não há céu de estrelas');
  await p.waitForTimeout(900);
  conf(await p.evaluate(() => !document.getElementById('pagina').classList.contains('entra')), 'o esmaecer termina e a classe sai');
  await p.locator('.menu .mod>button:visible').first().hover(); await p.waitForTimeout(80);
  conf(await p.evaluate(() => getComputedStyle(document.querySelector('.menu .mod>button:hover .letra')).animationName === 'menuLetra'), 'menu lateral: a letra do módulo pula');
  // (15) dicas
  await p.click('.ex .rev-bt'); await p.waitForTimeout(50);
  conf(await p.evaluate(() => { const b = document.querySelector('.ex .rev-bt'); const pn = document.getElementById(b.getAttribute('aria-controls')); return !pn.hidden && getComputedStyle(pn).animationName === 'revAbre'; }), 'a dica abre deslizando');
  // (14) chefão: destravar solta confete; "venci" guarda e solta confete
  await p.evaluate(() => { localStorage.removeItem('mat:chefao:MB01'); localStorage.removeItem('mat:vencido:MB01'); }); await p.reload(); await p.waitForTimeout(900);
  conf(await p.evaluate(() => !document.querySelector('.jv-confete')), 'abrir o tema não solta confete');
  await p.evaluate(() => document.querySelector('.chefao').scrollIntoView()); await p.click('.chefao [data-a=forca]'); await p.waitForTimeout(150);
  conf(await p.evaluate(() => !!document.querySelector('.jv-confete') && document.querySelector('.chefao').classList.contains('destrava')), 'destravar o chefão solta confete');
  await p.waitForTimeout(2000);
  conf(await p.evaluate(() => !document.querySelector('.jv-confete')), 'o confete some sozinho');
  await p.click('.chefao [data-a=venci]'); await p.waitForTimeout(150);
  conf(await p.evaluate(() => localStorage.getItem('mat:vencido:MB01') === 'true' && !!document.querySelector('.jv-confete') && document.querySelector('.chefao [data-a=venci]').getAttribute('aria-pressed') === 'true'), '"Venci o chefão" guarda e solta confete');
  await p.reload(); await p.waitForTimeout(900);
  conf(await p.evaluate(() => /vencido/.test(document.querySelector('.chefao [data-a=venci]').textContent) && !document.querySelector('.jv-confete')), 'depois de recarregar continua "vencido", sem confete');
  await p.click('.chefao [data-a=venci]'); await p.waitForTimeout(100);
  conf(await p.evaluate(() => localStorage.getItem('mat:vencido:MB01') === 'false'), 'clicar de novo desmarca');
  await p.evaluate(() => { localStorage.removeItem('mat:chefao:MB01'); localStorage.removeItem('mat:vencido:MB01'); });
  await p.context().close();

  // visitante: cartão trancado não inclina
  p = await nova({}, false); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1200);
  const rv = await p.evaluate(() => { const e = document.querySelector('.jv-materias a[data-materia=fisica]').getBoundingClientRect(); return { x: e.left + e.width * 0.85, y: e.top + 20 }; });
  await p.mouse.move(rv.x, rv.y, { steps: 3 }); await p.waitForTimeout(150);
  conf(await p.evaluate(() => !document.querySelector('.jv-materias a[data-materia=fisica]').classList.contains('inclina')), 'visitante: cartão trancado não inclina');
  await p.context().close();

  // reduzir movimento
  p = await nova({ reducedMotion: 'reduce' }); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(400);
  conf(await p.evaluate(() => !document.getElementById('jv-abertura') || getComputedStyle(document.getElementById('jv-abertura')).display === 'none'), 'reduzir movimento: sem tela de abertura');
  const z1 = await quadro(p); await p.waitForTimeout(600); const z2 = await quadro(p);
  conf(z1 !== null && z1 === z2, 'reduzir movimento: estrelas paradas');
  await p.hover('.jv-titulo h1', { position: { x: 30, y: 30 } }); await p.waitForTimeout(100);
  conf(await p.evaluate(() => !document.querySelector('.jv-letras').classList.contains('pula')), 'reduzir movimento: o título não pula');
  const rr = await p.evaluate(() => { const e = document.querySelector('.jv-materias a[data-materia=quimica]').getBoundingClientRect(); return { x: e.left + e.width * 0.9, y: e.top + 20 }; });
  await p.mouse.move(rr.x, rr.y, { steps: 3 }); await p.waitForTimeout(100);
  conf(await p.evaluate(() => !document.querySelector('.jv-materias a[data-materia=quimica]').classList.contains('inclina')), 'reduzir movimento: o cartão não inclina');
  conf(await p.evaluate(() => JARVIS.confete() === false && !document.querySelector('.jv-confete')), 'reduzir movimento: sem confete');
  await p.goto(RAIZ + '#/matematica/MB01'); await p.waitForTimeout(60);
  conf(await p.evaluate(() => getComputedStyle(document.getElementById('pagina')).animationName === 'none'), 'reduzir movimento: a página troca sem esmaecer');
  await p.context().close();

  // a tela de abertura não pode pegar o estilo da primeira seção dos temas (que também se chama "abertura"; erro visto na α 8.5)
  p = await nova({}); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(200); await p.goto(RAIZ + '#/matematica/MB01'); await p.waitForSelector('#pagina #abertura'); await p.waitForTimeout(3600);
  conf(await p.evaluate(() => { const s = document.querySelector('#pagina #abertura'), cs = getComputedStyle(s); return cs.position !== 'fixed' && cs.opacity === '1' && cs.zIndex !== '200'; }), 'a seção "abertura" dos temas fica normal (sem o estilo da tela de abertura)');
  await p.context().close();

  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
