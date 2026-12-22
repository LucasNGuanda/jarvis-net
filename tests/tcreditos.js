/* Créditos e licenças (#/creditos). Uso: node tests/tcreditos.js
   (1) o VISITANTE abre a página (crédito não se tranca) e ela não mostra conteúdo de matéria; (2) as fontes retiradas por decisão do autor
   (Royal Society of Chemistry, Doc Brown, Purdue) não aparecem na página nem nos dados da tabela periódica; (3) cada arquivo de licença
   citado existe; (4) a linha de crédito aparece só nos temas que usam material de terceiros, com a licença certa;
   (5) a tela inicial e o menu lateral levam à página. Prova que o teste serve: um tema de física não tem a linha. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const PASTA = path.resolve(__dirname, '..'), RAIZ = 'file://' + path.join(PASTA, 'index.html'); let falhas = 0;
const ok = (c, m) => { console.log((c ? 'ok ' : 'FALHA ') + m); if (!c) falhas++; };
(async () => { const b = await chromium.launch(); const erros = [];
  /* visitante */
  const v = await b.newPage({ viewport: { width: 1280, height: 900 } }); v.on('pageerror', (e) => erros.push(String(e)));
  await v.goto(RAIZ + '#/creditos'); await v.waitForTimeout(1200);
  const d = await v.evaluate(() => ({ h1: (document.querySelector('.jv-creditos h1') || {}).textContent, secs: [...document.querySelectorAll('.jv-creditos h2')].map((x) => x.textContent), txt: document.querySelector('#pagina').textContent,
    lics: [...document.querySelectorAll('.jv-creditos a[href^="assets/"]')].map((x) => x.getAttribute('href')), cc: [...document.querySelectorAll('.jv-creditos a[href*="creativecommons.org"]')].map((x) => x.getAttribute('href')), acesso: localStorage.getItem('jarvis:acesso'),
    larg: document.documentElement.scrollWidth <= window.innerWidth }));
  ok(d.h1 === 'Créditos e licenças' && !d.acesso, 'o visitante (sem código nenhum) abre #/creditos');
  ok(['Licença do conteúdo do site', 'Química', 'Russo', 'Sânscrito', 'Física e Matemática', 'Aviso da OpenStax', 'Programas e fontes de terceiros'].every((s) => d.secs.includes(s)), 'seções da página → ' + d.secs.join('; '));
  ok(/CC BY-SA 4\.0/.test(d.txt) && /CC BY-NC-SA 4\.0/.test(d.txt) && /não têm licença aberta/.test(d.txt) && /prior written permission/.test(d.txt) && /openstax\.org/.test(d.txt), 'as três decisões de licença e o aviso literal da OpenStax estão na página');
  ok(d.cc.some((h) => /by-sa\/4\.0/.test(h)) && d.cc.some((h) => /by-nc-sa\/4\.0/.test(h)), 'links para as duas licenças Creative Commons');
  ok(!/Royal Society|rsc\.org|Doc Brown|Purdue/i.test(d.txt), 'fontes retiradas (RSC, Doc Brown, Purdue) não aparecem na página');
  const faltam = d.lics.filter((h) => !fs.existsSync(path.join(PASTA, h)) || fs.statSync(path.join(PASTA, h)).size < 500);
  ok(d.lics.length === 8 && faltam.length === 0, /* α 8.5: + Atkinson Hyperlegible */ `os ${d.lics.length} arquivos de licença citados existem → ${faltam.join(', ') || 'todos'}`);
  ok(d.larg, 'a página cabe em 1280 px sem barra horizontal');
  const dados = fs.readFileSync(path.join(PASTA, 'assets/tabela-dados.js'), 'utf8'), dF = fs.readFileSync(path.join(PASTA, 'tools/quimica/dadosF.json'), 'utf8');
  ok(!/rsc\.org|Royal Society/i.test(dados) && /en\.wikipedia\.org\/wiki\/<nome do elemento>/.test(dados) && (dados.match(/usos:"[^"]{8,}"/g) || []).length === 118, 'tabela periódica: os 118 "usos" continuam preenchidos e a fonte deles é a Wikipedia, não a RSC');
  ok(!/purdue\.edu|docbrown\.info/i.test(dF), 'dadosF.json sem os valores de Purdue e de Doc Brown');
  const home = await v.evaluate(async () => { location.hash = '#/home'; await new Promise((r) => setTimeout(r, 600)); const a = document.querySelector('.jv a[href="#/creditos"]'); return { tem: !!a, vis: !!a && a.getBoundingClientRect().height > 0, txt: a ? a.textContent : '' }; });
  ok(home.tem && home.vis && /Créditos/.test(home.txt), 'a tela inicial tem o link para os créditos');
  await v.close();
  /* ADM: a linha no fim dos temas */
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => erros.push(String(e))); await require('./adm')(p);
  const CASOS = [['#/quimica/F01', 'ncsa'], ['#/quimica/J04', 'ncsa'], ['#/quimica/E01', 'wiki'], ['#/quimica/EQ05', 'wiki'], ['#/quimica/EQ09', 'ncsa'], ['#/quimica/A01', null], ['#/quimica/D03', null], ['#/A01', null], ['#/matematica/MB01', null], ['#/russo/RG01', 'wiki'], ['#/russo/RL01', 'wiki'], ['#/sanscrito/SG01', 'wiki'], ['#/alemao/DG01', 'wiki']];
  for (const [rota, esp] of CASOS) { await p.goto(RAIZ + rota); await p.waitForFunction(() => document.querySelector('#pagina .fim'), null, { timeout: 15000 }).catch(() => {});
    const r = await p.evaluate(() => { const l = document.querySelector('#pagina .cred-linha'); return l ? { t: l.dataset.cred, txt: l.textContent, link: !!l.querySelector('a[href="#/creditos"]'), depois: !!(document.querySelector('#pagina .fim').compareDocumentPosition(l) & 4) } : null; });
    if (esp === null) ok(r === null, `${rota}: sem linha de crédito (tema sem material de terceiros)`);
    else ok(r && r.t === esp && r.link && r.depois && /CC BY-SA 4\.0/.test(r.txt) && (esp === 'ncsa') === /CC BY-NC-SA 4\.0/.test(r.txt) && (rota !== '#/russo/RL01' || /Tatoeba \(CC BY 2\.0 FR\)/.test(r.txt)) && (rota !== '#/russo/RG01' || !/Tatoeba/.test(r.txt)), `${rota}: linha de crédito "${esp}" no fim do tema, com o link → ${r ? r.txt.slice(0, 90) : 'não há'}`); }
  const menu = await p.evaluate(() => { const a = document.querySelector('.menu .rodape a[href="#/creditos"]'); return !!a; });
  ok(menu, 'o menu lateral tem o link para os créditos');
  await p.click('#pagina .cred-linha a[href="#/creditos"]'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => !!document.querySelector('.jv-creditos') && location.hash === '#/creditos'), 'clicar no link da linha abre a página de créditos');
  ok(erros.length === 0, 'sem erros de JavaScript → ' + erros.join(' | '));
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0); })();
