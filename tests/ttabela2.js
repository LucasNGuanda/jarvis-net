/* Tabela periódica sem o arquivo de dados (α 7.7). Uso: node tests/ttabela2.js
   O autor mandou uma captura com todos os símbolos trocados por "?": o arquivo assets/tabela-dados.js não tinha chegado ao navegador dele.
   Aqui o arquivo é bloqueado de propósito: (1) só na primeira carga: a tabela tem de buscar de novo e mostrar os 118 símbolos;
   (2) sempre: a tabela tem de avisar na tela, em vez de ficar com "?" sem explicação. Prova que o teste serve: no caso 2 os "?" continuam lá. */
const { chromium } = require('playwright'); const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html'); let falhas = 0;
const ok = (c, m) => { console.log((c ? 'ok ' : 'FALHA ') + m); if (!c) falhas++; };
(async () => { const b = await chromium.launch();
  for (const sempre of [false, true]) { const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); let n = 0; await require('./adm')(p);
    await p.route('**/tabela-dados.js*', (r) => { n++; if (sempre || n === 1) r.abort(); else r.continue(); });
    await p.goto(RAIZ + '#/quimica'); await p.waitForTimeout(2000);
    const antes = await p.evaluate(() => { TABELA.ligaSalvo(true); const s = [...document.querySelectorAll('.tp-c b')].filter((x) => x.textContent === '?').length; TABELA.abre(true); return { dados: !!window.TABELA_DADOS, q: s }; }); await p.waitForTimeout(1800);
    const d = await p.evaluate(() => ({ s: [...document.querySelectorAll('.tp-c b')].map((x) => x.textContent).join(' '), q: [...document.querySelectorAll('.tp-c b')].filter((x) => x.textContent === '?').length, aviso: (document.querySelector('.tp-semdados') || { textContent: '' }).textContent, ficha: document.querySelector('.tp-dir').textContent }));
    if (!sempre) ok(!antes.dados && antes.q === 118 && d.q === 0 && d.s.startsWith('H He Li Be B C N O F Ne') && /hidrogênio/.test(d.ficha) && /1,008/.test(d.ficha) && d.aviso === '' && n >= 2, 'arquivo de dados bloqueado só na primeira carga: a tabela nasce com 118 "?", pede o arquivo de novo (' + n + ' pedidos) e fica com os 118 símbolos e a ficha do hidrogênio, sem aviso sobrando');
    else ok(!antes.dados && d.q === 118 && /não carregaram/.test(d.aviso) && /Ctrl \+ F5/.test(d.aviso), 'arquivo de dados bloqueado sempre: os "?" continuam (o teste enxerga o defeito) e a tela avisa que os dados não carregaram e manda recarregar');
    await p.close(); }
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0); })();
