/* Mapa de calor do ano na página do perfil (#/perfil), lido de jarvis:dias. Prova: --estraga troca a regra dos níveis na página. */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const ESTRAGA = process.argv.includes('--estraga');
let ok = 0, falha = 0; const conf = (c, m, x) => { if (c) { ok++; console.log('ok   ', m); } else { falha++; console.log('FALHA', m, '→', x === undefined ? '' : x); } };
const k = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const menos = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
/* regra escrita à parte, para comparar: tema 1 ponto, 10 min de foco 1 ponto, marca à mão 1 ponto; níveis 0 | <2 | <4 | <7 | resto */
const nivel = (o) => { const p = (o.a || 0) + (o.f || 0) / 600 + (o.m ? 1 : 0); return p <= 0 ? 0 : p < 2 ? 1 : p < 4 ? 2 : p < 7 ? 3 : 4; };
(async () => {
  const dias = { [k(menos(0))]: { a: 3 }, [k(menos(1))]: { f: 1800 }, [k(menos(10))]: { m: 1 }, [k(menos(20))]: { a: 8 }, [k(menos(30))]: { a: 1, f: 600, m: 1 }, [k(menos(400))]: { a: 5 } };
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(URL); await require('./adm')(p);
  await p.evaluate((d) => localStorage.setItem('jarvis:dias', JSON.stringify(d)), dias);
  if (ESTRAGA) await p.addInitScript(() => { const t = setInterval(() => { if (window.JARVIS && window.JARVIS.perfilNivel) { window.JARVIS.perfilNivel = (x) => (x > 0 ? 1 : 0); clearInterval(t); } }, 1); });
  await p.reload(); await p.waitForTimeout(800); await p.evaluate(() => { location.hash = '#/perfil'; }); await p.waitForTimeout(1200);
  const r = await p.evaluate(() => { const R = [...document.querySelectorAll('.pp-ano .pp-dia')]; return { n: R.length, lista: R.map((x) => [x.dataset.dia, +x.dataset.n, x.querySelector('title').textContent]), rod: (document.querySelector('.pp-ano-rod') || {}).textContent || '', w: (document.querySelector('.pp-ano-svg') || { getBoundingClientRect: () => ({}) }).getBoundingClientRect() }; });
  conf(r.n >= 365 && r.n <= 371, 'o mapa tem as últimas 53 semanas (de 365 a 371 dias, conforme o dia da semana)', r.n);
  const mapa = Object.fromEntries(r.lista.map((x) => [x[0], x]));
  conf(mapa[k(menos(0))] && r.lista[r.lista.length - 1][0] === k(menos(0)), 'o último quadradinho é hoje');
  const erros = Object.entries(dias).filter(([d]) => mapa[d]).filter(([d, o]) => mapa[d][1] !== nivel(o)).map(([d, o]) => d + ':' + mapa[d][1] + '≠' + nivel(o));
  conf(!erros.length, 'o nível de cada dia segue a regra (tema 1, 10 min de foco 1, marca à mão 1)', erros.join(' '));
  conf(!mapa[k(menos(400))], 'dia de mais de um ano atrás fica fora');
  const vazios = r.lista.filter((x) => !dias[x[0]]).every((x) => x[1] === 0 && /sem estudo$/.test(x[2]));
  conf(vazios, 'dia sem registro: nível 0 e "sem estudo" na dica');
  conf(/3 temas abertos/.test(mapa[k(menos(0))][2]) && /30 min de foco/.test(mapa[k(menos(1))][2]) && /marcado à mão/.test(mapa[k(menos(10))][2]), 'a dica de cada dia diz o que houve', [mapa[k(menos(0))][2], mapa[k(menos(1))][2]].join(' | '));
  conf(/^5 dias com estudo/.test(r.rod.trim()), 'o rodapé conta os dias com estudo (5)', r.rod);
  conf(r.w.right <= 1280 && r.w.width > 500, 'o mapa cabe na tela de 1280 px', JSON.stringify(r.w));
  /* visitante e perfil vazio */
  await p.evaluate(() => localStorage.removeItem('jarvis:dias')); await p.reload(); await p.waitForTimeout(800); await p.evaluate(() => { location.hash = '#/perfil'; }); await p.waitForTimeout(900);
  conf(await p.evaluate(() => /^0 dias com estudo/.test(document.querySelector('.pp-ano-rod').textContent.trim()) && [...document.querySelectorAll('.pp-dia')].every((x) => x.dataset.n === '0')), 'sem nada salvo: o mapa aparece todo apagado, sem erro');
  conf(!errs.length, 'sem erros de JavaScript', errs.join(' | '));
  await p.screenshot({ path: path.join(__dirname, 'capturas', 'tano.png'), fullPage: false }).catch(() => {});
  await b.close(); console.log(`tano: ${ok} ok, ${falha} falha(s)`); process.exit(falha ? 1 : 0);
})();
