// Japonês, aba Kanji (#/japones-kanji): os 80 kanji do primeiro ano, a ficha, o treino e o acesso. Rodar: node tests/tkanji.js
// A lista esperada está escrita aqui, à parte dos dados gerados; a leitura em kana é refeita por um leitor de kana escrito aqui.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), erros = []; let falhas = 0;
  await require('./adm')(p); p.on('pageerror', (e) => erros.push(e.message));
  const ok = (c, m, x) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !x ? '' : ' → ' + x)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html'), ROTA = '#/japones-kanji';
  const LISTA = '一二三四五六七八九十百千上下左右中大小月日年早木林山川土空田天生花草虫犬人名女男子目耳口手足見音力気円入出立休先夕本文字学校村町森正水火玉王石竹糸貝車金雨赤青白';
  await p.goto(base + ROTA); await p.waitForSelector('.kz-b', { timeout: 20000 }); await p.waitForTimeout(400);
  const g = await p.evaluate(() => ({ n: document.querySelectorAll('.kz-b').length, ordem: [...document.querySelectorAll('.kz-b b')].map((x) => x.textContent).join(''), grupos: [...document.querySelectorAll('.kz-grp')].map((x) => x.textContent).join('|'), dados: SIM.JA.KANJI.map((x) => x.k).join(''), semPt: SIM.JA.KANJI.filter((x) => !x.pt || !x.en || !(x.tracos > 0)).length, rep: SIM.JA.KANJI.length - new Set(SIM.JA.KANJI.map((x) => x.pt)).size, fonte: [...document.querySelectorAll('.kz-b b')].every((x) => getComputedStyle(x).fontFamily.includes('Noto Sans JP')) }));
  ok(g.n === 80 && g.ordem === LISTA && g.dados === LISTA && g.grupos === '1 a 20|21 a 40|41 a 60|61 a 80' && g.semPt === 0 && g.rep === 0 && [...LISTA].length === 80, 'grade: os 80 kanji na ordem da lista escrita no teste, em quatro blocos de 20; todos com sentido (sem tradução repetida), inglês da fonte e número de traços', JSON.stringify(g).slice(0, 300));
  const fonteOk = await p.evaluate(async () => { await document.fonts.ready; return [...'一二三大学校森'].every((c) => document.fonts.check("500 30px 'Noto Sans JP'", c)); });
  ok(fonteOk && g.fonte, 'a fonte japonesa do site (Noto Sans JP recortada) cobre os kanji');
  // ordem por traços
  const t = await p.evaluate(() => { KANJIJA.ordem('tracos'); const e = KANJIJA.est(), K = SIM.JA.KANJI; const ord = [...document.querySelectorAll('.kz-b b')].map((x) => K.find((y) => y.k === x.textContent).tracos); const r = { cres: ord.every((v, i) => !i || v >= ord[i - 1]), n: ord.length, g: e.grupos.map((x) => x[0] + ':' + [...x[1]].length).join(' '), um: e.grupos[0][1], soma: K.reduce((s, x) => s + x.tracos, 0) }; KANJIJA.ordem('lista'); return r; });
  ok(t.cres && t.n === 80 && t.um === '一' && /^1 traço:1 2 traços:\d+/.test(t.g), `ordem por número de traços: crescente, os 80, e só 一 tem um traço (${t.g}; soma ${t.soma})`);
  // ficha dos 80 por clique + a leitura em kana refeita à parte
  const f = await p.evaluate(() => { const K = SIM.JA.KANA, ruins = []; const T = {}; K.forEach((x) => { if (x.obs !== 'antiga') T[x.h] = x.r; });
    /* leitor à parte: maior pedaço da tabela primeiro; っ dobra; vogais iguais (e o+u) viram vogal longa quando "junta" */
    const ler = (s, junta) => { let o = [], i = 0, dobra = false; while (i < s.length) { if (s[i] === 'っ') { dobra = true; i++; continue; } let r = T[s.slice(i, i + 2)], n = 2; if (!r) { r = T[s[i]]; n = 1; } if (!r) return null; if (s[i] === 'ん') r = /^[あいうえおやゆよ]/.test(s.slice(i + 1)) ? "n'" : 'n'; if (dobra) { r = (r.startsWith('ch') ? 't' : r[0]) + r; dobra = false; } o.push(r); i += n; }
      let t = o.join(''); if (junta) t = t.replace(/aa/g, 'ā').replace(/uu/g, 'ū').replace(/ee/g, 'ē').replace(/oo|ou/g, 'ō'); return t; };
    let conf = 0, tot = 0, formas = 0, comVerbete = 0; for (const x of SIM.JA.KANJI) { document.querySelector(`.kz-b[data-k="${x.k}"]`).click(); const fi = document.querySelector('[data-v=ficha]'), tx = fi.textContent; if (x.wt) comVerbete++;
      if (fi.querySelector('.kz-gl').textContent !== x.k || !tx.includes(x.pt) || !tx.includes('"' + x.en + '"') || !new RegExp('traços\\s*' + x.tracos).test(tx)) ruins.push('ficha ' + x.k);
      const ls = [...fi.querySelectorAll('.kz-le')]; if (ls.length !== x.on.length + x.kun.length) ruins.push('linhas ' + x.k);
      x.on.concat(x.kun).forEach((l, i) => { tot++; const alvo = l.r.replace(/[-']/g, ''); if (ls[i].querySelector('b').textContent !== l.r) ruins.push('leitura ' + x.k + l.r); if (l.kana) { conf++; if (ler(l.kana, true) !== alvo && ler(l.kana, false) !== alvo) ruins.push('kana ' + x.k + ' ' + l.kana + '≠' + l.r); if (ls[i].querySelector('.k').textContent !== l.kana || !ls[i].querySelector('[data-ouvir]')) ruins.push('tela kana ' + x.k); } else if (ls[i].querySelector('.k')) ruins.push('kana sem confirmação ' + x.k); const fo = ls[i].querySelector('.f'); if (fo) { formas++; if (fo.textContent[0] !== x.k || !/^.[ぁ-ゖ]+$/.test(fo.textContent)) ruins.push('forma ' + fo.textContent); } }); }
    const e = KANJIJA.est(); return { ruins, conf, tot, formas, comVerbete, vistos: e.vistos.length, okii: KANJIJA.forma('大', 0), hitotsu: KANJIJA.forma('一', 0), salvo: JSON.parse(localStorage.getItem('jap:kanji')).vistos.length, chaves: Object.keys(localStorage).filter((k) => k.startsWith('jap:')).join() }; });
  ok(f.ruins.length === 0 && f.vistos === 80 && f.salvo === 80, `ficha dos 80 kanji por clique: kanji, sentido, inglês da fonte, traços e as ${f.tot} leituras da tabela; ${f.conf} leituras têm kana (verbete do Wiktionary em ${f.comVerbete} kanji) e todas, lidas por um leitor de kana escrito à parte, dão a leitura latina da Wikipedia; ${f.formas} formas escritas com o kanji`, f.ruins.slice(0, 6).join('; '));
  ok(f.okii === '大きい' && f.hitotsu === '一つ', 'forma escrita: ō-kii → 大きい e hito-tsu → 一つ (kanji + o que vem depois do corte que as duas fontes marcam)', f.okii + ' ' + f.hitotsu);
  ok(process.argv.includes('--parcial') || (f.comVerbete === 80 && f.conf >= 0.9 * f.tot), `cobertura: verbete do Wiktionary nos 80 kanji e leitura em kana confirmada em pelo menos 90% das leituras (${f.conf} de ${f.tot})`);
  // teclado e estado salvo
  await p.evaluate(() => KANJIJA.abre('一')); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); const tk = await p.evaluate(() => KANJIJA.est().atual); await p.reload(); await p.waitForSelector('.kz-b'); const dep = await p.evaluate(() => KANJIJA.est().atual + document.querySelector('.kz-gl').textContent);
  ok(tk === '千' && dep === '千千', 'setas do teclado andam na grade (→ e ↓ a partir de 一 chegam a 千) e o último kanji volta depois de recarregar', tk + ' ' + dep);
  // treino: 3 modos × filtros, com semente
  const qz = await p.evaluate(() => { const K = SIM.JA.KANJI, ruins = []; let n = 0; const seqs = {};
    for (const modo of ['sentido', 'kanji', 'leitura']) for (const fil of ['tudo', '0', '1', '2', '3']) { KANJIJA.filtro(fil); KANJIJA.modo(modo); KANJIJA.semente(11); const seq = [];
      for (let i = 0; i < 40; i++) { const e = KANJIJA.est().quiz, x = K.find((y) => y.k === e.atual); n++; seq.push(e.atual); const bl = fil === 'tudo' ? K : K.slice(+fil * 20, +fil * 20 + 20); if (!bl.includes(x)) ruins.push('filtro ' + fil + ' ' + x.k);
        if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push('opções ' + modo + ' ' + x.k);
        if (modo === 'sentido' && e.certa !== x.pt) ruins.push('certa ' + x.k); if (modo === 'kanji' && e.certa !== x.k) ruins.push('certa ' + x.k);
        if (modo === 'leitura') { const minhas = x.on.concat(x.kun).map((l) => l.r.replace(/-/g, '')); if (!e.certa.startsWith(minhas.find((m) => e.certa.startsWith(m)) || '§')) ruins.push('certa leitura ' + x.k); e.ops.filter((o) => o !== e.certa).forEach((o) => { if (minhas.includes(o.split(' · ')[0])) ruins.push('errada que também é leitura de ' + x.k + ': ' + o); }); }
        const ic = e.ops.indexOf(e.certa); KANJIJA.responde(i % 3 ? ic : (ic + 1) % 4); KANJIJA.responde(ic); const d = KANJIJA.est().quiz; if (d.total !== i + 1) ruins.push('placar'); KANJIJA.nova(); }
      seqs[modo + fil] = seq.join(''); KANJIJA.semente(11); const s2 = []; for (let i = 0; i < 40; i++) { s2.push(KANJIJA.est().quiz.atual); KANJIJA.nova(); } if (s2.join('') !== seqs[modo + fil]) ruins.push('semente ' + modo + fil); }
    KANJIJA.filtro('tudo'); KANJIJA.modo('sentido'); KANJIJA.semente(3); const e = KANJIJA.est().quiz; document.querySelectorAll('.kz-qo button')[e.ops.indexOf(e.certa)].click(); const tela = { certa: !!document.querySelector('.kz-qo button.certa'), pl: document.querySelector('[data-v=pl]').textContent };
    return { ruins, n, tela }; });
  ok(qz.ruins.length === 0 && qz.n === 600 && qz.tela.certa && /1 de 1/.test(qz.tela.pl) && /Certo/.test(qz.tela.pl), `treino: ${qz.n} perguntas (3 modos × 5 filtros, com semente): sempre 4 opções diferentes e uma só certa, dentro do filtro; nenhuma opção errada é outra leitura do mesmo kanji; a resposta repetida não conta; mesma semente, mesma sequência; o clique na tela marca certo e soma o placar`, qz.ruins.slice(0, 6).join('; '));
  // som: só com voz japonesa
  const som = await p.evaluate(() => { const ditos = []; const falso = (vs) => { Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => vs, cancel() {}, speak: (u) => ditos.push(u.lang + ':' + u.text) } }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; };
    KANJIJA.abre('山'); falso([{ lang: 'pt-BR', name: 'x' }, { lang: 'en-US', name: 'Japanese-like' }]); const bt = () => document.querySelector('[data-v=ficha] [data-ouvir]'); if (!bt()) return { sem: true }; bt().click(); const n0 = ditos.length, aviso = document.querySelector('[data-v=voz]').textContent; falso([{ lang: 'ja-JP', name: 'j' }]); bt().click(); return { n0, aviso, ditos, kana: bt().dataset.ouvir }; });
  ok(som.sem ? process.argv.includes('--parcial') : som.n0 === 0 && som.aviso.length > 10 && som.ditos.length === 1 && som.ditos[0] === 'ja-JP:' + som.kana, 'som: sem voz japonesa o botão não fala (nem com voz de outra língua) e mostra o aviso; com voz japonesa, manda a leitura em kana em ja-JP', JSON.stringify(som).slice(0, 200));
  // acesso
  for (const ch2 of [['tester'], ['idiomas'], ['fisica', 'matematica', 'quimica', 'alemao', 'sanscrito'], []]) { await p.goto(base + '#/home'); await p.evaluate((c) => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: c })); }, ch2); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !document.querySelector('.kz-tab') && !document.body.textContent.includes('森')), `acesso: com ${ch2.length ? ch2.join(' + ') : 'nenhum código'} a aba Kanji não abre`); }
  await p.goto(base + '#/home'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['japones'] })); }); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.querySelectorAll('.kz-b').length === 80), 'acesso: com o código do japonês a aba abre');
  ok(erros.length === 0, 'nenhum erro de JavaScript em todo o teste', erros.slice(0, 3).join(' | '));
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0);
})();
