/* α 8.5: barra "Bônus" da tela inicial e o calendário dos dias estudados (assets/bonus.js).
   Uso: node tests/tbonus.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
const dois = (n) => String(n).padStart(2, '0'), chave = (d) => d.getFullYear() + '-' + dois(d.getMonth() + 1) + '-' + dois(d.getDate());
(async () => {
  const b = await chromium.launch(); const erros = [];
  const abre = async (w) => { const c = await b.newContext({ viewport: { width: w, height: 800 } }); const p = await c.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await require('./adm')(p); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(600); return p; };
  const hoje = new Date(), hk = chave(hoje);
  // 1280: começa fechada e não cobre os cartões
  let p = await abre(1280);
  conf(await p.evaluate(() => !!document.querySelector('.jv-bonus') && !document.querySelector('.jv-bonus').classList.contains('aberto')), '1280 px: a barra existe e começa fechada');
  const cobre = () => p.evaluate(() => { const c = document.querySelector('.jv-materias').getBoundingClientRect(), r = [...document.querySelectorAll('.jv-bonus .bn-aba, .jv-bonus.aberto .bn-corpo')].map((e) => e.getBoundingClientRect()); return r.some((x) => x.right > c.left + 1 && x.left < c.right && x.bottom > c.top && x.top < c.bottom); });
  conf(!(await cobre()), '1280 px fechada: não cobre nenhum cartão');
  await p.click('.bn-aba'); await p.waitForTimeout(450);
  conf(await p.evaluate(() => document.querySelector('.jv-bonus').classList.contains('aberto') && document.querySelector('.bn-aba').getAttribute('aria-expanded') === 'true'), 'clicar na aba abre');
  conf(await p.evaluate((hk) => { const d = document.querySelector(`.bn-dia[data-k="${hk}"]`); return !!d && d.classList.contains('hoje'); }, hk), 'o dia de hoje aparece marcado como hoje');
  const mesTxt = await p.evaluate(() => document.querySelector('.bn-mes').textContent); const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  conf(mesTxt === MES[hoje.getMonth()] + ' ' + hoje.getFullYear(), 'mês e ano certos', mesTxt);
  conf(await p.evaluate(() => document.querySelectorAll('.bn-dia[data-k]').length) === new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0).getDate(), 'número de dias do mês certo');
  conf(await p.evaluate(() => document.querySelectorAll('.bn-dia.vazio').length) === new Date(hoje.getFullYear(), hoje.getMonth(), 1).getDay(), 'o mês começa no dia da semana certo');
  // clique fora fecha (tela estreita)
  await p.mouse.click(900, 500); await p.waitForTimeout(400);
  conf(await p.evaluate(() => !document.querySelector('.jv-bonus').classList.contains('aberto')), '1280 px: clique fora fecha');
  await p.click('.bn-aba'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  conf(await p.evaluate(() => !document.querySelector('.jv-bonus').classList.contains('aberto')), 'Esc fecha');
  // abrir um tema marca o dia
  await p.evaluate(() => localStorage.removeItem('jarvis:dias'));
  await p.goto(RAIZ + '#/A01'); await p.waitForTimeout(700); await p.goto(RAIZ + '#/matematica/MB01'); await p.waitForTimeout(700);
  let dias = await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:dias') || '{}'));
  conf(dias[hk] && dias[hk].a === 2, 'abrir dois temas marca o dia de hoje com 2 temas abertos', JSON.stringify(dias));
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(500); await p.click('.bn-aba'); await p.waitForTimeout(400);
  conf(await p.evaluate((hk) => document.querySelector(`.bn-dia[data-k="${hk}"]`).classList.contains('auto'), hk), 'o dia aparece pintado no calendário');
  conf((await p.evaluate(() => document.querySelector('.bn-conta').textContent)) === '1 dia estudado neste mês', 'contagem do mês', await p.evaluate(() => document.querySelector('.bn-conta').textContent));
  // marcar à mão um dia passado (se houver) e desmarcar
  const ontem = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - 1);
  if (ontem.getMonth() === hoje.getMonth()) {
    const ok = chave(ontem);
    await p.click(`.bn-dia[data-k="${ok}"]`); await p.waitForTimeout(200);
    dias = await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:dias'))); conf(dias[ok] && dias[ok].m === 1, 'clicar num dia passado marca "feito por você"');
    conf(await p.evaluate((ok) => document.querySelector(`.bn-dia[data-k="${ok}"]`).classList.contains('mao'), ok), 'a marca aparece');
    conf((await p.evaluate(() => document.querySelector('.bn-conta').textContent)) === '2 dias estudados neste mês', 'a contagem sobe');
    await p.click(`.bn-dia[data-k="${ok}"]`); await p.waitForTimeout(200);
    dias = await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:dias'))); conf(!dias[ok], 'clicar de novo desmarca (e apaga o dia vazio)');
  } else console.log('(hoje é dia 1: o teste do dia passado fica para outro dia)');
  // marcar hoje à mão não apaga os temas abertos
  await p.click(`.bn-dia[data-k="${hk}"]`); await p.click(`.bn-dia[data-k="${hk}"]`); await p.waitForTimeout(200);
  dias = await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:dias'))); conf(dias[hk] && dias[hk].a === 2 && !dias[hk].m, 'marcar e desmarcar hoje mantém os temas abertos');
  // dia futuro não é clicável
  const fut = await p.evaluate(() => [...document.querySelectorAll('.bn-dia[data-k]')].filter((d) => d.classList.contains('futuro')).every((d) => d.disabled));
  conf(fut, 'dias futuros ficam desativados');
  // navegar de mês
  await p.click('.bn-seta[data-d="-1"]'); await p.waitForTimeout(400);
  const ant = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1);
  conf((await p.evaluate(() => document.querySelector('.bn-mes').textContent)) === MES[ant.getMonth()] + ' ' + ant.getFullYear(), 'seta ‹ vai para o mês anterior');
  await p.click('.bn-seta[data-d="1"]'); await p.click('.bn-seta[data-d="1"]'); await p.waitForTimeout(400);
  conf(await p.evaluate(() => [...document.querySelectorAll('.bn-dia[data-k]')].every((d) => d.disabled)), 'no mês que vem todos os dias estão desativados');
  // dado estragado não quebra
  await p.evaluate(() => { localStorage.setItem('jarvis:dias', '{lixo'); localStorage.setItem('jarvis:bonus', '[1'); }); await p.reload(); await p.waitForTimeout(600);
  conf(await p.evaluate(() => !!document.querySelector('.jv-bonus .bn-dia')), 'dado estragado na chave não quebra a barra');
  await p.context().close();
  // 1600: começa aberta, lembra se fechou
  p = await abre(1600);
  conf(await p.evaluate(() => document.querySelector('.jv-bonus').classList.contains('aberto')), '1600 px: começa aberta');
  conf(!(await cobre()), '1600 px aberta: não cobre nenhum cartão');
  await p.click('.bn-aba'); await p.waitForTimeout(300); await p.reload(); await p.waitForTimeout(600);
  conf(await p.evaluate(() => !document.querySelector('.jv-bonus').classList.contains('aberto')), '1600 px: lembra que foi fechada');
  await p.context().close();
  // visitante também vê (o calendário não mostra conteúdo de matéria)
  { const c = await b.newContext({ viewport: { width: 1280, height: 800 } }); p = await c.newPage(); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(600); conf(await p.evaluate(() => !!document.querySelector('.jv-bonus')), 'o visitante também vê a barra'); await c.close(); }
  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
