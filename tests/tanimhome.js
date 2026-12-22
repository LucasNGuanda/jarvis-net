/* α 8.5: animação dos desenhos dos cartões da tela inicial (pedido do autor). Sem o mouse: nada se mexe e o livro de Línguas está
   FECHADO. Com o mouse (ou o foco do teclado): átomo gira, frasco balança e solta bolhas, integral se redesenha, livro abre e vira a
   página. Cartão trancado não se mexe. Com "reduzir movimento": nenhuma animação, e o livro só aparece aberto.
   Uso: node tests/tanimhome.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
const CART = { fisica: '.jv-materias a[data-materia=fisica]', quimica: '.jv-materias a[data-materia=quimica]', matematica: '.jv-materias a[data-materia=matematica]', linguas: '.jv-materias [data-materia=linguas]' };
const estado = (p) => p.evaluate(() => { const g = (s, k) => { const e = document.querySelector('.jv-materias ' + s); return e ? getComputedStyle(e)[k] : null; };
  return { orb: g('.ic-orb', 'animationName'), nuc: g('.ic-nuc', 'animationName'), el: g('.ic-el', 'opacity'), vidro: g('.ic-vidro', 'animationName'), bol: g('.ic-bol', 'animationName'),
    int: g('.ic-int', 'animationName'), x: g('.ic-x', 'animationName'), fech: g('.lv-fechado', 'opacity'), aber: g('.lv-aberto', 'opacity'), folha: (() => { const c = document.querySelector('.jv-mat-idioma'); return c && c._livro ? (c._livro.rodando() ? 'roda' : 'none') : null; })(), nl: g('.jv-nl', 'animationName') }; });
(async () => {
  const b = await chromium.launch(); const erros = [];
  const pagina = async (opc, adm) => { const ctx = await b.newContext(Object.assign({ viewport: { width: 1280, height: 800 } }, opc)); const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message));
    if (adm) await require('./adm')(p); else await p.addInitScript(() => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive') localStorage.setItem('jarvis:perfil-convite', '1'); }, { once: true }));
    await p.goto(RAIZ + '#/home'); await p.waitForTimeout(800); await p.mouse.move(5, 795); await p.waitForTimeout(500); return p; };

  // 1. ADM, sem o mouse: tudo parado, livro fechado
  let p = await pagina({}, true); let e = await estado(p);
  conf(e.orb === 'none' && e.nuc === 'none' && e.vidro === 'none' && e.bol === 'none' && e.int === 'none' && e.x === 'none', 'sem o mouse: nenhum desenho se mexe', JSON.stringify(e));
  conf(e.fech === '1' && e.aber === '0' && e.folha === 'none', 'sem o mouse: o livro de Línguas está fechado', JSON.stringify(e));
  conf(e.el === '0', 'sem o mouse: os elétrons do átomo não aparecem');
  // 2. cada cartão com o mouse
  await p.hover(CART.fisica); await p.waitForTimeout(500); e = await estado(p);
  conf(e.orb === 'icGira' && e.nuc === 'icPulsa' && e.el === '1', 'Física: as órbitas giram, o núcleo pulsa e os elétrons aparecem', JSON.stringify(e));
  conf(e.vidro === 'none' && e.int === 'none' && e.fech === '1', 'Física: só o desenho da Física se mexe');
  { const a1 = await p.evaluate(() => getComputedStyle(document.querySelector('.ic-orb')).transform); await p.waitForTimeout(400); const a2 = await p.evaluate(() => getComputedStyle(document.querySelector('.ic-orb')).transform); conf(a1 !== a2, 'Física: o ângulo das órbitas muda com o tempo'); }
  await p.hover(CART.quimica); await p.waitForTimeout(500); e = await estado(p);
  conf(e.vidro === 'icBalanca' && e.bol === 'icBolha' && e.orb === 'none', 'Química: o frasco balança e as bolhas sobem', JSON.stringify(e));
  await p.hover(CART.matematica); await p.waitForTimeout(500); e = await estado(p);
  conf(e.int === 'icDesenha' && e.x === 'icX' && e.vidro === 'none', 'Matemática: a integral se desenha de novo e o x gira', JSON.stringify(e));
  await p.hover(CART.linguas); await p.waitForTimeout(700); e = await estado(p);
  conf(e.fech === '0' && e.aber === '1' && e.folha === 'roda', 'Línguas: o livro abre e a página vira', JSON.stringify(e));
  { /* α 8.6: a página é desenhada quadro a quadro: o caminho muda com o tempo e, em 1,5 s, passam dezenas de quadros (a tela de teste roda a ~60 por segundo) */
    const q0 = await p.evaluate(() => document.querySelector('.jv-mat-idioma')._livro.quadros()), ds = new Set();
    for (let i = 0; i < 6; i++) { ds.add(await p.evaluate(() => document.querySelector('.lv-pg').getAttribute('d'))); await p.waitForTimeout(250); }
    const q1 = await p.evaluate(() => document.querySelector('.jv-mat-idioma')._livro.quadros());
    conf(ds.size >= 4, 'Línguas: a página está mesmo se mexendo (formas diferentes em 1,5 s)', ds.size);
    conf(q1 - q0 >= 40, 'Línguas: a página é redesenhada a cada quadro', q1 - q0);
    /* nos dois extremos, a página coincide com uma das metades do livro aberto (por isso o recomeço não aparece) */
    const ext = await p.evaluate(() => { const n = (d) => d.replace(/[a-z]/gi, ' ').trim().split(/[\s,]+/).map(Number), c0 = JARVIS.livroPagina(0), c1 = JARVIS.livroPagina(1);
      const dir = [16, 9.5, 18.6, 7.6, 21.9, 6.9, 26, 7, 26, 23.5, 21.9, 23.4, 18.6, 24.1, 16, 26], esq = [16, 9.5, 13.4, 7.6, 10.1, 6.9, 6, 7, 6, 23.5, 10.1, 23.4, 13.4, 24.1, 16, 26];
      const perto = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.011); return [perto(n(c0.pg), dir), perto(n(c1.pg), esq)]; });
    conf(ext[0] && ext[1], 'Línguas: a página começa cobrindo a metade direita e termina cobrindo a esquerda', JSON.stringify(ext)); }
  { await p.hover(CART.matematica); await p.waitForTimeout(150); const m = await p.evaluate(() => { const n = document.querySelector('.jv-materias a[data-materia=matematica] .jv-nome'); return { t: n.textContent, nl: n.querySelectorAll('.jv-nl').length, an: getComputedStyle(n.querySelector('.jv-nl')).animationName }; });
    conf(m.t === 'Matemática' && m.nl === 10 && m.an === 'jvNomeOnda', 'nome do cartão: as letras sobem em onda com o mouse, e o texto continua igual', JSON.stringify(m)); await p.hover(CART.linguas); await p.waitForTimeout(300); }
  await p.mouse.move(5, 795); await p.waitForTimeout(700); e = await estado(p);
  conf(e.fech === '1' && e.aber === '0' && e.folha === 'none' && e.int === 'none' && e.nl === 'none', 'tirando o mouse: tudo para e o livro fecha de novo', JSON.stringify(e));
  // 3. foco do teclado também anima
  await p.focus(CART.fisica); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(400); e = await estado(p);
  conf(e.orb === 'icGira', 'com o foco do teclado no cartão da Física, o átomo gira', JSON.stringify(e));
  // 4. menu das Línguas aberto por clique: o livro fica aberto
  await p.click(CART.linguas); await p.mouse.move(5, 795); await p.waitForTimeout(700); e = await estado(p);
  conf(e.aber === '1', 'menu das Línguas preso aberto pelo clique: o livro continua aberto');
  await p.keyboard.press('Escape'); await p.context().close();

  // 5. visitante: cartões trancados não se mexem
  p = await pagina({}, false);
  for (const k of ['fisica', 'quimica', 'matematica', 'linguas']) { await p.hover(CART[k], { force: true }); await p.waitForTimeout(450); }
  e = await estado(p); conf(e.orb === 'none' && e.vidro === 'none' && e.int === 'none' && e.fech === '1' && e.aber === '0' && e.nl === 'none', 'visitante (tudo trancado): nenhum desenho se mexe e o livro fica fechado', JSON.stringify(e));
  await p.context().close();

  // 6. reduzir movimento: nada anima, o livro só aparece aberto
  p = await pagina({ reducedMotion: 'reduce' }, true);
  await p.hover(CART.fisica); await p.waitForTimeout(300); e = await estado(p); conf(e.orb === 'none' && e.nuc === 'none', 'reduzir movimento: o átomo não gira', JSON.stringify(e));
  await p.hover(CART.linguas); await p.waitForTimeout(300); e = await estado(p); conf(e.aber === '1' && e.fech === '0' && e.folha === 'none' && e.nl === 'none', 'reduzir movimento: o livro aparece aberto, sem virar página', JSON.stringify(e));
  await p.context().close();

  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
