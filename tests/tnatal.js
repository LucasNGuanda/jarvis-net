/* Enfeites de Natal da tela inicial (assets/natal.js): só de 20/12 a 06/01, desligáveis, sem segurar cliques. */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const ESTRAGA = process.argv.includes('--estraga');
let ok = 0, falha = 0; const conf = (c, m, x) => { if (c) { ok++; console.log('ok   ', m); } else { falha++; console.log('FALHA', m, '→', x === undefined ? '' : x); } };
async function abre(b, data, opt) {
  const ctx = await b.newContext(Object.assign({ viewport: { width: 1280, height: 800 } }, opt || {})); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.addInitScript((d) => { window.__natalData = d; }, data);
  await p.goto(URL); await require('./adm')(p); await p.reload(); await p.waitForTimeout(1500); return { ctx, p, errs };
}
(async () => {
  const b = await chromium.launch();
  const epoca = await b.newContext().then(async (c) => { const p = await c.newPage(); await p.goto(URL); const r = await p.evaluate(() => { const E = window.JARVIS.natal.epoca; const D = (s) => E(new Date(s + 'T12:00:00')); return [D('2026-12-19'), D('2026-12-20'), D('2026-12-25'), D('2026-12-31'), D('2027-01-01'), D('2027-01-06'), D('2027-01-07'), D('2026-07-10')]; }); await c.close(); return r; });
  conf(JSON.stringify(epoca) === JSON.stringify([false, true, true, true, true, true, false, false]), 'época: de 20/12 a 06/01, inclusive', JSON.stringify(epoca));
  /* na época */
  let { ctx, p, errs } = await abre(b, ESTRAGA ? '2026-07-10T12:00:00' : '2026-12-24T12:00:00');
  let e = await p.evaluate(() => { const n = document.querySelector('.jv-neve'); return { neve: !!n, pe: n && getComputedStyle(n).pointerEvents, z: n && getComputedStyle(n).zIndex, gorro: document.querySelectorAll('.jv-ilu .jv-gorro').length, gpe: document.querySelector('.jv-gorro') && getComputedStyle(document.querySelector('.jv-gorro')).pointerEvents }; });
  conf(e.neve && e.pe === 'none' && e.z === '-1', 'na época: a neve aparece atrás da interface e não segura cliques', JSON.stringify(e));
  conf(e.gorro === 1 && e.gpe === 'none', 'na época: um gorro na figura central, sem segurar cliques', JSON.stringify(e));
  const q0 = await p.evaluate(() => window.JARVIS._neveQuadros || 0); await p.waitForTimeout(2000); const q1 = await p.evaluate(() => window.JARVIS._neveQuadros || 0);
  conf(q1 - q0 > 40, 'a neve cai sem travar (mais de 40 quadros em 2 s)', q1 - q0);
  await p.evaluate(() => window.JARVIS.figura({ id: 'dna' })); await p.waitForTimeout(400);
  conf((await p.evaluate(() => document.querySelectorAll('.jv-ilu .jv-gorro').length)) === 1, 'trocar a figura central: o gorro continua (um só)');
  await p.evaluate(() => window.JARVIS.figura({ id: 'planeta' })); await p.waitForTimeout(300);
  await p.click('.jv-mat >> text=Química', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(700);
  conf(/quimica/.test(await p.evaluate(() => location.hash)), 'clicar num cartão continua abrindo a matéria', await p.evaluate(() => location.hash));
  await p.evaluate(() => { location.hash = '#/home'; }); await p.waitForTimeout(900);
  conf((await p.evaluate(() => document.querySelectorAll('.jv-neve').length)) === 1, 'voltar à tela inicial: a neve volta, uma só');
  /* desligar no painel Personalizar */
  await p.click('.jv-engrenagem', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(400);
  const temCaixa = await p.evaluate(() => { const d = document.querySelector('.ap-sec'); if (d) d.open = true; return !!document.querySelector('input[data-natal]'); });
  conf(temCaixa, 'o painel Personalizar tem a opção dos enfeites de Natal');
  if (temCaixa) { await p.click('input[data-natal]'); await p.waitForTimeout(300); }
  e = await p.evaluate(() => ({ k: localStorage.getItem('jarvis:natal'), n: !!document.querySelector('.jv-neve'), g: !!document.querySelector('.jv-gorro') }));
  conf(e.k === 'off' && !e.n && !e.g, 'desmarcar tira a neve e o gorro na hora e guarda a escolha', JSON.stringify(e));
  await p.reload(); await p.waitForTimeout(1300);
  conf(!(await p.evaluate(() => !!document.querySelector('.jv-neve, .jv-gorro'))), 'depois de recarregar, continuam desligados');
  await p.evaluate(() => window.JARVIS.natal.poe(true)); await p.waitForTimeout(300);
  conf(await p.evaluate(() => !!document.querySelector('.jv-neve') && !!document.querySelector('.jv-gorro') && localStorage.getItem('jarvis:natal') === null), 'religar volta os enfeites');
  conf(!errs.length, 'sem erros de JavaScript na época', errs.join(' | ')); await ctx.close();
  /* fora da época */
  ({ ctx, p, errs } = await abre(b, '2026-07-10T12:00:00'));
  conf(!(await p.evaluate(() => !!document.querySelector('.jv-neve, .jv-gorro'))), 'fora da época: nada de neve nem gorro');
  await p.click('.jv-engrenagem', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(300);
  conf(!(await p.evaluate(() => !!document.querySelector('input[data-natal]'))), 'fora da época: o painel não mostra a opção');
  conf(!errs.length, 'sem erros de JavaScript fora da época', errs.join(' | ')); await ctx.close();
  /* reduzir movimento */
  ({ ctx, p, errs } = await abre(b, '2026-12-24T12:00:00', { reducedMotion: 'reduce' }));
  const r0 = await p.evaluate(() => ({ n: !!document.querySelector('.jv-neve'), q: window.JARVIS._neveQuadros || 0 })); await p.waitForTimeout(1200); const r1 = await p.evaluate(() => window.JARVIS._neveQuadros || 0);
  conf(r0.n && r0.q === 0 && r1 === 0, 'com "reduzir movimento": a neve aparece parada', JSON.stringify({ r0, r1 }));
  await ctx.close(); await b.close();
  console.log(`tnatal: ${ok} ok, ${falha} falha(s)`); process.exit(falha ? 1 : 0);
})();
