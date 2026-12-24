/* Exportar para o Anki (assets/anki.js): arquivo no formato do manual do Anki (cabeçalhos #separator, #html, #tags, #columns;
   campos com tabulação entre aspas), sem repetição, e só para quem pode abrir o idioma. Prova: --estraga (separador errado). */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const ESTRAGA = process.argv.includes('--estraga');
let ok = 0, falha = 0; const conf = (c, m, x) => { if (c) { ok++; console.log('ok   ', m); } else { falha++; console.log('FALHA', m, '→', x === undefined ? '' : x); } };
/* lê o arquivo como o manual descreve: cabeçalhos "#chave:valor" no começo; campo entre aspas, "" = aspas */
function le(txt) {
  const linhas = txt.split('\n').filter((l) => l !== ''), cab = {}; let i = 0;
  while (i < linhas.length && linhas[i][0] === '#') { const m = linhas[i].match(/^#([a-z ]+):(.*)$/); if (m) cab[m[1]] = m[2]; i++; }
  const sep = cab.separator === 'tab' ? '\t' : null;
  const reg = linhas.slice(i).map((l) => { const f = []; let k = 0; while (k < l.length) { if (l[k] !== '"') return null; let s = '', j = k + 1; for (; j < l.length; j++) { if (l[j] === '"') { if (l[j + 1] === '"') { s += '"'; j++; } else break; } else s += l[j]; } f.push(s); k = j + 1; if (k < l.length) { if (l[k] !== sep) return null; k++; } } return f; });
  return { cab, reg };
}
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(URL); await require('./adm')(p); await p.reload(); await p.waitForTimeout(700);
  if (ESTRAGA) await p.evaluate(() => { const t0 = window.ANKI.texto; window.ANKI.texto = (...a) => { const r = t0(...a); r.texto = r.texto.replace(/\t/g, ';'); return r; }; });
  const ROTA = { russo: '#/russo-leitura', alemao: '#/alemao-leitura', japones: '#/japones-leitura' };
  for (const id of ['russo', 'alemao', 'japones']) {
    await p.evaluate((h) => { location.hash = h; }, ROTA[id]); await p.waitForTimeout(900);
    const cx = await p.evaluate(() => { const c = document.querySelector('.anki-caixa'); return c ? { listas: c.querySelectorAll('[data-anki-lista]').length, bt: !!c.querySelector('.anki-bt') && !c.querySelector('.anki-bt').disabled } : null; });
    conf(cx && cx.listas === 3 && cx.bt, `${id}: a página da Leitura tem a caixa com 3 listas e o botão ativo`, JSON.stringify(cx));
    const espera = await p.evaluate((id) => { const S = window.SIM; const L = { russo: [S.RU.VOCM, S.RU.VOCF, S.RU.ARMA], alemao: [S.DE.VOCF, S.DE.VOCM, S.DE.ARMA], japones: [S.JA.VOCM, S.JA.VOCF, S.JA.LEX] }[id]; return L.map((l) => l.length); }, id);
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.click('.anki-bt')]);
    conf(!!dl && /^jarvis-[a-z]+-vocabulario\.txt$/.test(dl.suggestedFilename()), `${id}: clicar baixa um arquivo .txt`, dl && dl.suggestedFilename());
    if (!dl) continue;
    const txt = fs.readFileSync(await dl.path(), 'utf8'), A = le(txt);
    conf(A.cab.separator === 'tab' && A.cab.html === 'false' && /^jarvis [a-z]+$/.test(A.cab.tags) && A.cab.columns === 'Frente\tVerso\tDetalhe\tGrupo', `${id}: cabeçalhos do manual do Anki`, JSON.stringify(A.cab));
    const bons = A.reg.filter((r) => r && r.length === 4 && r[0] && r[1]);
    conf(A.reg.length > 0 && bons.length === A.reg.length, `${id}: toda linha tem 4 campos entre aspas, com frente e verso`, `${bons.length} de ${A.reg.length}`);
    const chaves = new Set(bons.map((r) => r[0] + '|' + r[1]));
    conf(chaves.size === bons.length, `${id}: nenhum cartão repetido`, `${chaves.size} × ${bons.length}`);
    const tot = espera.reduce((a, c) => a + c, 0);
    conf(bons.length <= tot && bons.length >= tot * 0.8, `${id}: número de cartões perto do das listas (repetições fora)`, `${bons.length} de ${tot}`);
    const aviso = await p.evaluate(() => document.querySelector('.anki-aviso').textContent);
    conf(new RegExp(String(bons.length)).test(aviso), `${id}: o aviso diz quantos cartões`, aviso);
    /* só uma lista */
    await p.evaluate(() => { const c = [...document.querySelectorAll('[data-anki-lista]')]; c.forEach((i, k) => { i.checked = k === 0; }); });
    const [d2] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.click('.anki-bt')]);
    const n2 = d2 ? le(fs.readFileSync(await d2.path(), 'utf8')).reg.length : -1;
    conf(n2 > 0 && n2 <= espera[0], `${id}: só a primeira lista marcada: só as palavras dela`, `${n2} de ${espera[0]}`);
    await p.evaluate(() => document.querySelectorAll('[data-anki-lista]').forEach((i) => { i.checked = false; }));
    const [d3] = await Promise.all([p.waitForEvent('download', { timeout: 1500 }).catch(() => null), p.click('.anki-bt')]);
    conf(!d3 && /pelo menos uma/.test(await p.evaluate(() => document.querySelector('.anki-aviso').textContent)), `${id}: nenhuma lista marcada: nada baixa e o aviso pede uma`);
  }
  /* exemplo de cartão: o russo leva o acento; o japonês, a leitura */
  const ex = await p.evaluate(() => [window.ANKI.texto('russo', [0]).texto.split('\n')[4], window.ANKI.texto('japones', [0]).texto.split('\n')[4]]);
  conf(/́/.test(ex[0]) && /すうがく/.test(ex[1]), 'cartões trazem o acento do russo e o kana do japonês', ex.join(' | '));
  conf(!errs.length, 'sem erros de JavaScript', errs.join(' | ')); await ctx.close();
  /* só com o código do japonês: as outras Leituras não abrem, e não há caixa delas */
  const c2 = await b.newContext(); const q = await c2.newPage(); await q.goto(URL);
  await q.evaluate(() => { localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jarp:tutorial', 'nunca'); localStorage.setItem('jap:tutorial', 'nunca'); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['japones'] })); });
  await q.reload(); await q.waitForTimeout(700);
  const lib = await q.evaluate(() => window.ACESSO && window.ACESSO.materia ? { ja: window.ACESSO.materia('japones'), ru: window.ACESSO.materia('russo') } : null);
  await q.evaluate(() => { location.hash = '#/russo-leitura'; }); await q.waitForTimeout(800);
  conf(lib && lib.ja && !lib.ru && !(await q.evaluate(() => !!document.querySelector('.anki-caixa'))), 'só com o código do japonês: a Leitura do russo não mostra a caixa', JSON.stringify(lib));
  await q.evaluate(() => { location.hash = '#/japones-leitura'; }); await q.waitForTimeout(800);
  conf(await q.evaluate(() => (document.querySelector('.anki-caixa') || {}).dataset?.anki === 'japones'), 'e a Leitura do japonês mostra a caixa do japonês');
  await c2.close(); await b.close();
  console.log(`tanki: ${ok} ok, ${falha} falha(s)`); process.exit(falha ? 1 : 0);
})();
