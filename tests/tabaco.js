/* Ábaco (α 8.7): matéria escondida com três capítulos (#/abaco, #/abaco-contas, #/abaco-livre), interruptor ao lado do título da Matemática, ábaco 3D (assets/abaco3d.js), contas rápidas e oficina.
   - trava: desligado, nada do Ábaco abre (nem a aba, nem os temas); o interruptor da Matemática liga e desliga; quem não tem a Matemática não vê nada;
   - o ábaco: cada algarismo de 0 a 9 vira as contas certas (conta de 5 em cima, quatro de 1 embaixo, valem na barra), conferido pela POSIÇÃO
     desenhada de cada conta; clique e arrasto de verdade com o mouse; teclado; as contas nunca se atravessam nem saem do lugar delas;
   - contas rápidas: 4 níveis × 3000 contas refeitas por outro caminho (a partir do texto); a rodada lê a resposta nas hastes;
   - oficina: cada escolha fica salva e volta depois de recarregar; dado estragado volta ao padrão.
   Uso: node tests/tabaco.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0, n = 0; const ok = (c, m, x) => { n++; if (!c) { falhas++; console.log('FALHA ' + m + (x !== undefined ? ' → ' + x : '')); } };
const espera = (p, sel) => p.waitForFunction((s) => { const c = document.querySelector(s); return c && c._abaco && c._abaco.parado(); }, sel, { timeout: 8000 });
(async () => {
  const b = await chromium.launch(); const erros = [];
  const ctx = await b.newContext({ viewport: { width: 1360, height: 900 } }); const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message));
  await require('./adm')(p);
  /* ---------- trava e interruptor ---------- */
  await p.goto(RAIZ + '#/abaco'); await p.waitForTimeout(600);
  ok(!!(await p.$('.ab-trava')) && !(await p.$('.mod-cards, .modulos, .lab')), 'desligado: #/abaco mostra como ligar');
  for (const r of ['#/abaco-contas', '#/abaco-livre', '#/abaco/U01']) { await p.goto(RAIZ + r); await p.waitForTimeout(600); ok(!!(await p.$('.ab-trava')) && !(await p.$('.lab, .ab3')), `desligado: ${r} não abre`); }
  ok(await p.evaluate(() => !(window.MATERIAS || []).filter((m) => !m.idioma && !m.oculta).some((m) => m.id === 'abaco')), 'o Ábaco não tem cartão na tela inicial');
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(500); ok(!(await p.$('.jv-materias [data-materia=abaco]')), 'tela inicial sem cartão do Ábaco');
  await p.goto(RAIZ + '#/matematica'); await p.waitForSelector('.ab-sw');
  ok((await p.getAttribute('.ab-sw', 'aria-checked')) === 'false', 'interruptor ao lado do título da Matemática, desligado');
  await p.click('.ab-sw'); ok((await p.getAttribute('.ab-sw', 'aria-checked')) === 'true' && (await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:abaco')).ligado)) === true, 'clicar liga e grava');
  await p.goto(RAIZ + '#/quimica'); await p.waitForTimeout(500); ok(!(await p.$('.ab-sw')), 'o interruptor do ábaco não aparece na Química');
  await p.goto(RAIZ + '#/abaco'); await p.waitForTimeout(900);
  const caps = await p.evaluate(() => (window.AREAS || []).filter((a) => a.materia === 'abaco').map((a) => [a.id, a.nome, !!a.pagina]));
  ok(JSON.stringify(caps) === JSON.stringify([['abaco', 'Como usar o ábaco', false], ['abacocontas', 'Contas rápidas', true], ['abacolivre', 'Livre e personalizar', true]]), '3 capítulos = 3 abas; o 2 e o 3 são páginas únicas', JSON.stringify(caps));
  const mods = await p.evaluate(() => (window.CATALOGO || []).filter((m) => m.area === 'abaco').map((m) => [m.temas.length, m.temas.filter((t) => t[3]).length]));
  ok(mods.length >= 2 && mods.every((m) => m[1] === 0) && mods.reduce((a, m) => a + m[0], 0) === 12, 'capítulo 1: só a carapaça (12 temas em breve, nenhum escrito)', JSON.stringify(mods));
  ok(!(await p.$('.ab-trava')) && /Conhecendo o soroban/.test(await p.textContent('#pagina')), 'ligado: o capítulo 1 abre com os módulos');
  const abas = await p.$$eval('.topo a', (x) => x.map((a) => a.textContent.trim()));
  ok(['Como usar o ábaco', 'Contas rápidas', 'Livre e personalizar'].every((t) => abas.some((a) => a.includes(t))), 'as três abas no topo', abas.join('|'));
  /* ---------- o ábaco: algarismos, clique, arrasto, teclado ---------- */
  await p.goto(RAIZ + '#/abaco-livre'); await p.waitForSelector('#ab-livre canvas.ab3'); await espera(p, '#ab-livre canvas.ab3');
  ok(await p.evaluate(() => document.body.classList.contains('pg-ferramenta')), 'capítulo 3 em tela inteira');
  const C = '#ab-livre canvas.ab3';
  const leContas = () => p.evaluate((s) => { const a = document.querySelector(s)._abaco, g = a.geometria(), yb0 = g.L.yIn + g.G.HU * g.U * g.L.cp, yb1 = g.L.yIn + (g.G.HU + g.G.BAR) * g.U * g.L.cp, hb = g.G.HB * g.U * g.L.cp;
    return g.y.map((ys) => ({ c5: Math.abs(ys[0] + hb / 2 - yb0) < 2 ? 1 : 0, u: ys.slice(1).filter((y, j) => Math.abs(y - (yb1 + hb / 2 + j * hb)) < 2).length })); }, C);
  for (let d = 0; d <= 9; d++) { await p.evaluate(([s, d]) => { const a = document.querySelector(s)._abaco; a.poe(Array(a.hastes()).fill(d)); }, [C, d]); await espera(p, C);
    const L = await leContas(); ok(L.every((x) => x.c5 === (d >= 5 ? 1 : 0) && x.u === d % 5), `algarismo ${d}: contas desenhadas no lugar certo`, JSON.stringify(L[0])); }
  await p.evaluate((s) => document.querySelector(s)._abaco.poe(0), C); await espera(p, C);
  const ponto = (i, j) => p.evaluate(([s, i, j]) => { const c = document.querySelector(s), a = c._abaco, g = a.geometria(), r = c.getBoundingClientRect(); return { x: r.left + g.xH[i], y: r.top + g.y[i][j + 1] }; }, [C, i, j]);
  const uni = await p.evaluate((s) => document.querySelector(s)._abaco.unidade(), C), val = () => p.evaluate((s) => document.querySelector(s)._abaco.valor(), C);
  let q = await ponto(uni, -1); await p.mouse.click(q.x, q.y); await espera(p, C); ok((await val()) === 5, 'clique na conta de 5 da haste das unidades: 5', await val());
  q = await ponto(uni, 2); await p.mouse.click(q.x, q.y); await espera(p, C); ok((await val()) === 8, 'clique na 3ª conta de 1: sobem três, 8', await val());
  q = await ponto(uni, 0); await p.mouse.click(q.x, q.y); await espera(p, C); ok((await val()) === 5, 'clique na 1ª conta de 1 (na barra): descem todas, 5', await val());
  /* arrasto: pega a 4ª conta de 1 da haste da esquerda das unidades e leva até a barra: empurra as outras três */
  q = await ponto(uni - 1, 3); const g0 = await p.evaluate((s) => { const g = document.querySelector(s)._abaco.geometria(); return g.G.HL * g.U * g.L.cp; }, C);
  await p.mouse.move(q.x, q.y); await p.mouse.down(); for (let k = 1; k <= 12; k++) await p.mouse.move(q.x, q.y - (g0 * 0.4 * k) / 12); await p.mouse.up(); await espera(p, C);
  ok((await val()) === 45, 'arrastar a última conta de 1 até a barra empurra as outras: 4 na haste, 45', await val());
  /* teclado */
  await p.focus(C); await p.keyboard.press('Delete'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('7'); await espera(p, C);
  ok((await p.evaluate((s) => document.querySelector(s)._abaco.digitos(), C))[uni - 1] === 7, 'teclado: setas escolhem a haste e o algarismo escreve');
  await p.keyboard.press('ArrowUp'); await espera(p, C); ok((await p.evaluate((s) => document.querySelector(s)._abaco.digitos(), C))[uni] === 1, 'teclado: ↑ soma 1 (o 7 passou o foco para a haste seguinte)');
  /* física: com muitos cliques seguidos, nenhuma conta atravessa a outra nem sai do seu trecho, quadro a quadro */
  const fis = await p.evaluate(async (s) => { const c = document.querySelector(s), a = c._abaco, G = a.geometria().G; let pior = 0, fora = 0, quadros = 0; const R = () => Math.random();
    const mede = () => { const g = a.geometria(), u = g.U * g.L.cp; g.y.forEach((ys) => { for (let j = 1; j < 4; j++) pior = Math.max(pior, (G.HB * u - (ys[j + 1] - ys[j])) / u); const t0 = g.L.yIn, t1 = g.L.yIn + (G.HU + G.BAR + G.HL) * u; ys.forEach((y) => { if (y < t0 + G.HB * u / 2 - 1 || y > t1 - G.HB * u / 2 + 1) fora++; }); }); quadros++; };
    for (let k = 0; k < 40; k++) { a.clica(Math.floor(R() * a.hastes()), Math.floor(R() * 5) - 1); await new Promise((r) => requestAnimationFrame(() => { mede(); r(); })); }
    const t = performance.now(); while (performance.now() - t < 1200) await new Promise((r) => requestAnimationFrame(() => { mede(); r(); })); return { pior, fora, quadros }; }, C);
  ok(fis.pior < 0.01 && fis.fora === 0, 'física: contas nunca se atravessam nem saem do trecho delas (medido quadro a quadro)', JSON.stringify(fis));
  ok(fis.quadros > 40, 'a animação roda quadro a quadro', fis.quadros);
  /* ---------- oficina: escolhas salvas ---------- */
  await p.click('.abo-op[data-k=pano][data-v=feltro]'); await p.click('.abo-op[data-k=contas][data-v=jade]'); await p.click('.abo-op[data-k=hastes][data-v="17"]');
  ok((await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('jarvis:abaco')).op))) === JSON.stringify({ pano: 'feltro', contas: 'jade', hastes: 17 }), 'oficina: escolhas gravadas');
  ok((await p.evaluate((s) => document.querySelector(s)._abaco.hastes(), C)) === 17 && (await p.$$eval('.abo-op[aria-checked=true]', (x) => x.map((b) => b.dataset.v))).includes('feltro'), 'oficina: o ábaco muda na hora e a escolha fica marcada');
  await p.reload(); await p.waitForSelector(C); const op = await p.evaluate((s) => document.querySelector(s)._abaco.op(), C);
  ok(op.pano === 'feltro' && op.contas === 'jade' && op.hastes === 17, 'oficina: depois de recarregar, volta como estava', JSON.stringify(op));
  await p.evaluate(() => localStorage.setItem('jarvis:abaco', JSON.stringify({ ligado: true, op: { pano: '<b>', hastes: 999, angulo: 'x', contas: 'nada' } }))); await p.reload(); await p.waitForSelector(C);
  const op2 = await p.evaluate((s) => document.querySelector(s)._abaco.op(), C); ok(op2.pano === 'nenhum' && op2.hastes === 13 && op2.angulo === 12 && op2.contas === 'mel', 'dado estragado volta ao padrão', JSON.stringify(op2));
  /* ---------- contas rápidas ---------- */
  const ger = await p.evaluate(() => { const out = {}; for (const nv of ['facil', 'medio', 'dificil', 'chefao']) { const R = SIM.ab.gera(42), ops = new Set(); let ruim = 0, max = 0;
    for (let k = 0; k < 3000; k++) { const c = SIM.ab.conta(nv, R), t = c.t.replace(/\./g, ''); ops.add(c.op); let r;
      let m = t.match(/^(\d+) ([+−×÷]) (\d+)$/); if (m) { const a = +m[1], b = +m[3]; r = m[2] === '+' ? a + b : m[2] === '−' ? a - b : m[2] === '×' ? a * b : a / b; }
      else if ((m = t.match(/^(\d+)\^(\d+)$/))) r = Math.pow(+m[1], +m[2]); else if ((m = t.match(/^√(\d+)$/))) r = Math.sqrt(+m[1]);
      if (r !== c.r || !Number.isInteger(r) || r < 0) ruim++; max = Math.max(max, r, ...(t.match(/\d+/g) || []).map(Number)); }
    out[nv] = { ops: [...ops].sort().join(''), ruim, max }; } return out; });
  ok(ger.facil.ops === '+−' && ger.medio.ops === '+×÷−' && ger.dificil.ops === '+×÷−' && ger.chefao.ops === '+^×÷−√', 'cada nível tem as operações que o autor pediu', JSON.stringify(ger));
  ok(Object.values(ger).every((x) => x.ruim === 0), 'as 12 000 contas conferem por outro caminho (inteiras, sem negativo)', JSON.stringify(ger));
  ok(ger.facil.max < 200 && Object.values(ger).every((x) => x.max < 1e13), 'todas cabem no ábaco de 13 hastes', JSON.stringify(ger));
  await p.evaluate(() => localStorage.setItem('jarvis:abaco', JSON.stringify({ ligado: true, op: {} })));
  await p.goto(RAIZ + '#/abaco-contas'); await p.waitForSelector('#ab-rodada canvas.ab3');
  ok((await p.$$('.abn-bt')).length === 4 && (await p.getAttribute('.abn-bt[data-n=facil]', 'aria-checked')) === 'true', 'capítulo 2: escolhe a dificuldade (4 níveis), fácil de começo');
  await p.click('.abn-bt[data-n=chefao]'); await p.waitForTimeout(300);
  ok((await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:abaco')).nivel)) === 'chefao' && (await p.$$('#ab-rodada canvas.ab3')).length === 1, 'trocar a dificuldade grava e refaz a rodada (um ábaco só)');
  await p.evaluate(() => document.querySelector('#pagina > *')._ult ? 0 : 0); await p.evaluate(() => document.querySelector('#ab-rodada')._ult.semente(7));
  const E = () => p.evaluate(() => document.querySelector('#ab-rodada')._ult.est());
  let e = await E(); await p.evaluate((r) => document.querySelector('#ab-rodada')._ult.ab.poe(r + 1), e.q.r); await p.click('[data-a=confere]');
  ok(/Ainda não/.test(await p.textContent('.abq-fb')), 'resposta errada no ábaco: "ainda não"');
  for (let k = 0; k < 10; k++) { e = await E(); await p.evaluate((r) => document.querySelector('#ab-rodada')._ult.ab.poe(r), e.q.r); await p.waitForTimeout(30); await p.click('[data-a=confere]'); await p.waitForTimeout(720); }
  e = await E(); ok(e.fim && e.certas === 9, 'rodada de 10: lê a resposta nas hastes (9 de primeira, porque a primeira teve um erro)', JSON.stringify(e));
  ok(/O chefão ainda está de pé/.test(await p.textContent('.abq-fim')), 'chefão: com um erro, não vence');
  await p.click('[data-a=nova]'); for (let k = 0; k < 10; k++) { e = await E(); await p.evaluate((r) => document.querySelector('#ab-rodada')._ult.ab.poe(r), e.q.r); await p.waitForTimeout(30); await p.keyboard.press('Enter'); await p.waitForTimeout(720); }
  ok(/Chefão vencido/.test(await p.textContent('.abq-fim')), 'chefão: 10 de 10 de primeira (com Enter) vence');
  ok(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  await ctx.close();
  /* ---------- acesso ---------- */
  for (const [ch, nome] of [[['quimica'], 'só química'], [['japones', 'jarvis', 'config'], 'só japonês'], [[], 'visitante']]) {
    const c2 = await b.newContext({ viewport: { width: 1360, height: 900 } }), q2 = await c2.newPage();
    await q2.addInitScript((ch) => { if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', '1'); localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jap:tutorial', '"nunca"'); localStorage.setItem('jarvis:abaco', JSON.stringify({ ligado: true, op: {} })); if (ch.length) localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); } }, ch);
    await q2.goto(RAIZ + '#/abaco'); await q2.waitForTimeout(700);
    ok(!(await q2.$('.lab, .ab3')) && !/Contas rápidas/.test(await q2.textContent('#pagina')), `${nome}: o Ábaco não abre, mesmo ligado`);
    for (const r of ['#/abaco-contas', '#/abaco-livre']) { await q2.goto(RAIZ + r); await q2.waitForTimeout(700); ok(!(await q2.$('.ab3')), `${nome}: ${r} não abre`); }
    await q2.goto(RAIZ + '#/home'); await q2.waitForTimeout(500); ok(!(await q2.$('[data-f=abaco]')), `${nome}: sem ábaco na barra Bônus`);
    await c2.close();
  }
  console.log(`\ntabaco: ${n - falhas} ok, ${falhas} falha(s)\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
