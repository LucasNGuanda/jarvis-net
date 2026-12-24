/* Tipo de erro da primeira tentativa (α 10.3): conteúdo, conta na pressa, interpretação ou pegadinha.
   Só aparece depois de errar a 1ª tentativa (não em acerto nem em versão sorteada); fica em <prefixo>:tipoerro:COD-n; a página do perfil conta.
   Prova: --estraga mostra a pergunta também depois de acertar. */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const ESTRAGA = process.argv.includes('--estraga');
let ok = 0, falha = 0; const conf = (c, m, x) => { if (c) { ok++; console.log('ok   ', m); } else { falha++; console.log('FALHA', m, '→', x === undefined ? '' : x); } };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(URL); await require('./adm')(p);
  await p.evaluate(() => Object.keys(localStorage).filter((k) => /^mat:(resultado|tipoerro|marca):MB01/.test(k)).forEach((k) => localStorage.removeItem(k)));
  await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => { location.hash = '#/matematica/MB01'; }); await p.waitForTimeout(1500);
  const exs = await p.evaluate(() => [...document.querySelectorAll('.ex')].map((el, i) => ({ i, id: el.id, certa: el._d && el._d.certa, n: el.querySelector('.num').textContent, par: !!el.querySelector('.ex-par') })).filter((x) => x.certa));
  conf(exs.length >= 2, 'o tema tem pelo menos 2 exercícios de alternativas', exs.length);
  const [A, B] = exs;
  const nEx = (x) => +x.n.split('.')[1];
  /* A: erra a primeira */
  const errada = await p.evaluate((id) => { const el = document.getElementById(id); const c = el._d.certa; const bt = [...el.querySelectorAll('.alt')].find((x) => x.dataset.l !== c); bt.click(); return bt.dataset.l; }, A.id);
  await p.waitForTimeout(200);
  let t = await p.evaluate((id) => { const el = document.getElementById(id), c = el.querySelector('.ex-tipo'); return c ? [...c.querySelectorAll('[data-te]')].map((x) => x.textContent) : null; }, A.id);
  conf(t && t.join('|') === 'erro de conteúdo|conta na pressa|interpretação ou pegadinha', 'errou a 1ª tentativa: o exercício pergunta o tipo do erro (3 opções)', JSON.stringify(t));
  await p.click(`#${A.id} [data-te=pressa]`); await p.waitForTimeout(150);
  const k = `mat:tipoerro:MB01-${nEx(A)}`;
  conf((await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), k)) === 'pressa' && (await p.getAttribute(`#${A.id} [data-te=pressa]`, 'aria-pressed')) === 'true', 'a escolha fica salva e marcada', k);
  /* acertar depois não tira a pergunta (vale a primeira tentativa) */
  await p.evaluate((id) => { const el = document.getElementById(id); el.querySelector(`.alt[data-l="${el._d.certa}"]`).click(); }, A.id); await p.waitForTimeout(150);
  conf(await p.evaluate((id) => document.querySelectorAll(`#${id} .ex-tipo`).length === 1, A.id), 'acertar na segunda tentativa: a pergunta continua (uma só)');
  /* B: acerta a primeira */
  if (ESTRAGA) await p.evaluate((n) => localStorage.setItem(`mat:resultado:MB01-${n}`, JSON.stringify({ r: 'errado', dada: 'Z' })), nEx(B));
  await p.evaluate((id) => { const el = document.getElementById(id); el.querySelector(`.alt[data-l="${el._d.certa}"]`).click(); }, B.id); await p.waitForTimeout(150);
  conf(!(await p.evaluate((id) => !!document.querySelector(`#${id} .ex-tipo`), B.id)), 'acertou a 1ª tentativa: nada de pergunta');
  /* versão sorteada é treino */
  const C = exs.find((x) => x.par && x.id !== A.id && x.id !== B.id);
  if (C) {
    await p.click(`#${C.id} .ex-par`); await p.waitForTimeout(300);
    await p.evaluate((id) => { const el = document.getElementById(id); const c = el._d.certa; [...el.querySelectorAll('.alt')].find((x) => x.dataset.l !== c).click(); }, C.id); await p.waitForTimeout(150);
    conf(!(await p.evaluate((id) => !!document.querySelector(`#${id} .ex-tipo`), C.id)), 'versão sorteada (treino) errada: nada de pergunta');
  }
  /* recarregar: a pergunta volta com a escolha marcada */
  await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => { location.hash = '#/matematica/MB01'; }); await p.waitForTimeout(1500);
  conf((await p.evaluate((n) => { const el = [...document.querySelectorAll('.ex')].find((x) => x.querySelector('.num').textContent === n); const b = el && el.querySelector('[data-te=pressa]'); return b && b.getAttribute('aria-pressed'); }, A.n)) === 'true', 'depois de recarregar, a pergunta e a escolha continuam');
  /* página do perfil */
  await p.evaluate(() => { location.hash = '#/perfil'; }); await p.waitForTimeout(1000);
  const pp = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.pp-tb')].map((x) => [x.dataset.tipo, +x.dataset.n])));
  conf(pp.pressa >= 1 && pp.conteudo >= 0 && 'sem' in pp, 'a página do perfil conta os tipos de erro', JSON.stringify(pp));
  { const src = require('fs').readFileSync(path.resolve(__dirname, '..', 'assets', 'perfil.js'), 'utf8'), m = src.match(/const PROG = \/(.+?)\/;/); const re = m && new RegExp(m[1]);
    conf(!!re && re.test('mat:tipoerro:MB01-1') && re.test('rus:tipoerro:RG04-3') && !re.test('mat:graficos'), 'tipoerro: é chave de progresso de cada perfil (troca junto com o perfil)', m && m[1]); }
  conf(!errs.length, 'sem erros de JavaScript', errs.join(' | '));
  await b.close(); console.log(`ttipoerro: ${ok} ok, ${falha} falha(s)`); process.exit(falha ? 1 : 0);
})();
