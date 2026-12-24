/* Revisão da semana na barra Bônus (α 10.3): últimos 7 dias, contando hoje. As contas são refeitas aqui à parte.
   Prova: --estraga troca a janela para 30 dias. */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const ESTRAGA = process.argv.includes('--estraga');
let ok = 0, falha = 0; const conf = (c, m, x) => { if (c) { ok++; console.log('ok   ', m); } else { falha++; console.log('FALHA', m, '→', x === undefined ? '' : x); } };
const dia = (n, h) => { const d = new Date(); d.setHours(h == null ? 12 : h, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
const k = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
(async () => {
  const S = {
    'jarvis:dias': { [k(dia(0))]: { a: 2, f: 900 }, [k(dia(3))]: { f: 1500 }, [k(dia(6))]: { m: 1 }, [k(dia(7))]: { a: 9, f: 6000 }, [k(dia(20))]: { a: 1 } },
    'mat:feitos': { MB01: dia(1).getTime(), MB02: dia(10).getTime() },
    'qui:feitos': { A01: dia(6, 1).getTime() },
    'mat:resultado:MB01-1': { r: 'errado', dada: 'B', t: dia(0).getTime() }, 'mat:marca:MB01-1': '●', 'mat:tipoerro:MB01-1': 'pressa',
    'mat:resultado:MB01-2': { r: 'errado', dada: 'C', t: dia(2).getTime() },
    'mat:resultado:MB01-3': { r: 'certo', dada: 'A', t: dia(2).getTime() },
    'qui:resultado:A01-1': { r: 'errado', dada: 'D', t: dia(8).getTime() },
    'qui:resultado:A01-2': { r: 'certo', dada: 'A' },
  };
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(URL); await require('./adm')(p);
  await p.evaluate((S) => Object.entries(S).forEach(([a, v]) => localStorage.setItem(a, JSON.stringify(v))), S);
  if (ESTRAGA) await p.addInitScript(() => { const t = setInterval(() => { const J = window.JARVIS; if (J && J.bonusSemana && !J.bonusSemana._e) { const f = J.bonusSemana; J.bonusSemana = (h) => { const d = h ? new Date(h) : new Date(); d.setDate(d.getDate() + 23); const r = f(d); return r; }; J.bonusSemana._e = 1; } }, 1); });
  await p.reload(); await p.waitForSelector('.jv-bonus'); await p.waitForTimeout(400);
  const R = await p.evaluate(() => { const r = window.JARVIS.bonusSemana(); return { dias: r.dias, foco: r.foco, feitos: r.feitos.map((x) => x.cod).sort(), certo: r.certo, errado: r.errado, graves: r.graves, pressa: r.tipos.pressa, sem: r.tipos.sem, revisar: r.revisar.map((x) => x.cod + ':' + x.n), semData: r.semData }; });
  /* conta à parte: 7 dias = hoje e os 6 anteriores */
  conf(R.dias === 3 && R.foco === 40, 'dias com estudo (3) e minutos de foco (15 + 25 = 40), sem o 7º dia para trás', JSON.stringify(R));
  conf(R.feitos.join() === 'A01,MB01', 'temas feitos na semana (MB01 ontem, A01 há 6 dias; MB02 há 10 fica fora)', R.feitos.join());
  conf(R.certo === 1 && R.errado === 2 && R.graves === 1 && R.pressa === 1 && R.sem === 1, 'primeira tentativa: 1 acerto, 2 erros, 1 com ●, tipos pressa 1 e sem tipo 1', JSON.stringify(R));
  conf(R.revisar.join() === 'MB01:2', 'para revisar: MB01 com 2 erros (o erro de A01 há 8 dias fica fora)', R.revisar.join());
  conf(R.semData === 1, 'tentativa sem data (antiga) é contada à parte', R.semData);
  /* na barra */
  await p.evaluate(() => { const s = document.querySelector('.bn-sec[data-sec=sem] .bn-sec-cab'); if (s && !s.closest('.bn-sec').classList.contains('aberta')) s.click(); }); await p.waitForTimeout(300);
  const T = await p.evaluate(() => { const c = document.querySelector('.bn-sec[data-sec=sem]'); return c ? { txt: c.innerText, n: Object.fromEntries([...c.querySelectorAll('[data-sem]')].map((x) => [x.dataset.sem, x.textContent])), links: [...c.querySelectorAll('a')].map((a) => a.getAttribute('href')) } : null; });
  conf(T && T.n.dias === '3' && T.n.foco === '40' && T.n.feitos === '2' && T.n.tent === '3', 'a seção mostra os números', JSON.stringify(T && T.n));
  conf(T && T.links.some((h) => /MB01/.test(h) && /exercicios/.test(h)), 'o tema para revisar leva aos exercícios', T && T.links.join(' '));
  conf(T && /tentativa antiga fica fora/.test(T.txt), 'a seção avisa da tentativa sem data');
  /* só química: nada de matemática */
  await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['quimica'] }))); await p.reload(); await p.waitForSelector('.jv-bonus'); await p.waitForTimeout(300);
  const Q = await p.evaluate(() => { const r = window.JARVIS.bonusSemana(); return { feitos: r.feitos.map((x) => x.cod), revisar: r.revisar.length, err: r.errado, cert: r.certo }; });
  conf(Q.feitos.join() === 'A01' && Q.revisar === 0 && Q.err === 0, 'só com a química: só o que é da química (nada de matemática)', JSON.stringify(Q));
  /* visitante: sem a seção */
  await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: [] }))); await p.reload(); await p.waitForSelector('.jv-bonus'); await p.waitForTimeout(300);
  conf(!(await p.evaluate(() => !!document.querySelector('.bn-sec[data-sec=sem]'))), 'visitante não vê a revisão da semana');
  conf(!errs.length, 'sem erros de JavaScript', errs.join(' | '));
  await b.close(); console.log(`tsemana: ${ok} ok, ${falha} falha(s)`); process.exit(falha ? 1 : 0);
})();
