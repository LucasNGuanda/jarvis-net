// Japonês: a aba Kana (grade do hiragana e do katakana, ficha ao lado e treino). Rodar: node tests/tjapones.js
// A grade é comparada com uma lista escrita AQUI, à parte dos dados gerados: se o gerador trocar uma letra de lugar, o teste acusa.
// O par hiragana/katakana é conferido por outro caminho (distância fixa de 0x60 no Unicode), e a marca pela decomposição do Unicode.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), erros = []; let falhas = 0;
  await require('./adm')(p); p.on('pageerror', (e) => erros.push(e.message));
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html'), ROTA = '#/japones-kana';
  await p.goto(base + ROTA); await p.waitForSelector('.kj-tab .kj-b'); await p.waitForTimeout(400);
  // linha = consoante; 5 colunas de vogal + 3 de som combinado; "." = casa vazia
  const HIRA = ['あ い う え お . . .', 'か き く け こ きゃ きゅ きょ', 'さ し す せ そ しゃ しゅ しょ', 'た ち つ て と ちゃ ちゅ ちょ', 'な に ぬ ね の にゃ にゅ にょ', 'は ひ ふ へ ほ ひゃ ひゅ ひょ', 'ま み む め も みゃ みゅ みょ', 'や . ゆ . よ . . .', 'ら り る れ ろ りゃ りゅ りょ', 'わ ゐ . ゑ を . . .', 'ん . . . . . . .',
    'が ぎ ぐ げ ご ぎゃ ぎゅ ぎょ', 'ざ じ ず ぜ ぞ じゃ じゅ じょ', 'だ ぢ づ で ど ぢゃ ぢゅ ぢょ', 'ば び ぶ べ ぼ びゃ びゅ びょ', 'ぱ ぴ ぷ ぺ ぽ ぴゃ ぴゅ ぴょ'];
  const LEI = ['a i u e o . . .', 'ka ki ku ke ko kya kyu kyo', 'sa shi su se so sha shu sho', 'ta chi tsu te to cha chu cho', 'na ni nu ne no nya nyu nyo', 'ha hi fu he ho hya hyu hyo', 'ma mi mu me mo mya myu myo', 'ya . yu . yo . . .', 'ra ri ru re ro rya ryu ryo', 'wa i . e o . . .', 'n . . . . . . .',
    'ga gi gu ge go gya gyu gyo', 'za ji zu ze zo ja ju jo', 'da ji zu de do ja ju jo', 'ba bi bu be bo bya byu byo', 'pa pi pu pe po pya pyu pyo'];
  const ROT = '∅,k,s,t,n,h,m,y,r,w,n,g,z,d,b,p';
  const leGrade = () => p.evaluate(() => { const linhas = [], leit = [], rot = []; let atual = null, la = null;
    for (const x of document.querySelector('.kj-tab').children) { if (x.classList.contains('kj-l')) { if (atual) { linhas.push(atual.join(' ')); leit.push(la.join(' ')); } atual = []; la = []; rot.push(x.textContent); continue; }
      if (!atual) continue; if (x.classList.contains('kj-b')) { atual.push(x.querySelector('b').textContent); la.push(x.querySelector('i').textContent); } else if (x.classList.contains('kj-vz')) { atual.push('.'); la.push('.'); } }
    linhas.push(atual.join(' ')); leit.push(la.join(' ')); return { linhas, leit, rot: rot.join(','), n: document.querySelectorAll('.kj-b').length, ids: [...document.querySelectorAll('.kj-b')].map((x) => x.dataset.l) }; });
  let t = await leGrade();
  ok(t.linhas.join('/') === HIRA.join('/') && t.leit.join('/') === LEI.join('/') && t.rot === ROT && t.n === 109, 'hiragana: as 109 casas da grade (48 simples, 25 com marca, 36 combinadas) estão no lugar certo e com a leitura certa', JSON.stringify(t.linhas.filter((x, i) => x !== HIRA[i]).concat(t.leit.filter((x, i) => x !== LEI[i]))).slice(0, 300) + ' ' + t.rot + ' ' + t.n);
  const topo = await p.evaluate(() => ({ abas: [...document.querySelectorAll('.topo a, .abas a, nav a')].map((x) => x.textContent).join('|'), h1: document.querySelector('.kj-cab h1').textContent, menu: document.querySelector('.menu') ? getComputedStyle(document.querySelector('.menu')).display : 'none', w: document.documentElement.scrollWidth,
    fonte: getComputedStyle(document.querySelector('.kj-b b')).fontFamily, carregada: document.fonts.check("500 27px 'Noto Sans JP'", 'あア') }));
  ok(/Kana/.test(topo.abas) && /Gramática/.test(topo.abas) && /Leitura/.test(topo.abas) && topo.h1 === 'Hiragana e katakana' && topo.menu === 'none' && topo.w <= 1280, 'a aba Kana aparece no topo do Japonês, ao lado de Gramática e Leitura; página larga, sem menu lateral e sem rolagem para o lado', JSON.stringify(topo));
  await p.evaluate(() => document.fonts.load("500 27px 'Noto Sans JP'", 'あア')); await p.waitForTimeout(300);
  const fonte = await p.evaluate(() => ({ ok: document.fonts.check("500 27px 'Noto Sans JP'", 'あア'), n: [...document.fonts].filter((f) => /Noto Sans JP/.test(f.family) && f.status === 'loaded').length }));
  ok(/Noto Sans JP/.test(topo.fonte) && fonte.ok && fonte.n >= 1, 'as letras usam a fonte japonesa do próprio site (Noto Sans JP recortada), que carrega', JSON.stringify(fonte));
  // katakana: mesma grade, outra escrita; o par é conferido pela distância fixa no Unicode
  await p.click('[data-e=k]'); await p.waitForTimeout(150); t = await leGrade();
  const paraKata = (s) => [...s].map((c) => (c === ' ' || c === '.' ? c : String.fromCharCode(c.charCodeAt(0) + 0x60))).join('');
  ok(t.linhas.join('/') === HIRA.map(paraKata).join('/') && t.leit.join('/') === LEI.join('/') && t.n === 109 && t.linhas[0] === 'ア イ ウ エ オ . . .', 'katakana: o botão troca a grade inteira, cada letra é o par da do hiragana (conferido pela posição no Unicode) e a leitura não muda', t.linhas.slice(0, 3).join('/'));
  // ficha: todas as letras, nas duas escritas, por clique
  const f = await p.evaluate(async () => { const S = SIM.JA, ruins = []; let nMarca = 0, nComb = 0, nDe = 0, nNotas = 0;
    for (const esc of ['h', 'k']) { KANAJA.escrita(esc);
      for (const K of S.KANA) { document.querySelector(`.kj-b[data-l="${K.h}"]`).click(); const fi = document.querySelector('[data-v=ficha]'), tx = fi.textContent, gl = fi.querySelector('.kj-gl').textContent, nm = fi.querySelector('.kj-nm b').textContent, ip = fi.querySelector('.kj-nm span').textContent;
        if (gl !== K[esc] || nm !== K.r || ip !== '[' + K.ipa + ']' || !K.ipa) ruins.push(K.h + ' cabeçalho'); if (KANAJA.est().sel !== K.h) ruins.push(K.h + ' estado');
        if (document.querySelector('.kj-b[aria-pressed=true]').dataset.l !== K.h) ruins.push(K.h + ' botão marcado');
        const par = [...fi.querySelectorAll('.kj-sec')][0].textContent; if (!par.includes(K.h) || !par.includes(K.k)) ruins.push(K.h + ' par');
        /* por outro caminho: a decomposição do Unicode diz de que letra vem a marcada e qual é a marca */
        if (K.tipo === 'marca') { const d = K.h.normalize('NFD'), base = S.KANA.find((x) => x.h === d[0]); nMarca++; if (!/De onde vem/.test(tx) || !base || !fi.querySelector(`[data-ir="${d[0]}"]`) || !tx.includes(d[1] === '\u3099' ? '゛' : '゜')) ruins.push(K.h + ' de onde vem'); }
        if (K.tipo === 'base') { const filhos = S.KANA.filter((x) => x.tipo === 'marca' && x.h.normalize('NFD')[0] === K.h); if (filhos.length) { nDe++; if (filhos.some((m) => !fi.querySelector(`[data-ir="${m.h}"]`))) ruins.push(K.h + ' com marca'); } else if (/Com marca/.test(tx)) ruins.push(K.h + ' marca indevida'); }
        if (K.tipo === 'comb') { nComb++; const peq = { 'ゃ': 'や', 'ゅ': 'ゆ', 'ょ': 'よ' }[K.h[1]]; if (!/Como se monta/.test(tx) || !fi.querySelector(`[data-ir="${K.h[0]}"]`) || !fi.querySelector(`[data-ir="${peq}"]`)) ruins.push(K.h + ' como se monta'); }
        if (K.tipo !== 'comb' && K.r.slice(-1) === 'i' && K.obs !== 'antiga') { const cs = S.KANA.filter((x) => x.tipo === 'comb' && x.h[0] === K.h); if (cs.length !== 3 && K.h !== 'い') ruins.push(K.h + ' deveria ter 3 combinados'); if (cs.some((m) => !fi.querySelector(`[data-ir="${m.h}"]`))) ruins.push(K.h + ' combinados'); }
        if ('はへをんつ'.includes(K.h) || K.obs === 'antiga') { nNotas++; if (!/O que a fonte diz desta letra/.test(tx) || !/Na fonte \(/.test(tx)) ruins.push(K.h + ' nota'); }
        if (esc === 'k' && 'しつそん'.includes(K.h) !== /Cuidado com as parecidas/.test(tx)) ruins.push(K.h + ' parecidas'); if (esc === 'h' && /Cuidado com as parecidas/.test(tx)) ruins.push(K.h + ' parecidas no hiragana');
        if (/undefined|null|NaN/.test(tx)) ruins.push(K.h + ' texto quebrado'); } }
    /* clicar numa letra de dentro da ficha leva a ela */
    KANAJA.abre('か'); document.querySelector('[data-v=ficha] [data-ir="が"]').click(); const salto = KANAJA.est().sel;
    return { ruins, nMarca, nComb, nDe, nNotas, salto, vistas: KANAJA.est().vistas.length, cont: document.querySelector('[data-v=cont]').textContent, salvo: JSON.parse(localStorage.getItem('jap:kana')) }; });
  ok(f.ruins.length === 0 && f.nMarca === 50 && f.nComb === 72 && f.nDe === 40, 'ficha: as 109 entradas, clicadas nas duas escritas, mostram a letra, a leitura, a pronúncia e o par; as 25 com marca dizem de que letra vêm (conferido pela decomposição do Unicode), as 20 que aceitam marca listam as marcadas e as 36 combinadas dizem como se montam', [...new Set(f.ruins)].slice(0, 6).join('; ') + ' ' + [f.nMarca, f.nComb, f.nDe].join());
  ok(f.nNotas === 14 && f.salto === 'が', 'ficha: は, へ, を, ん, つ e as duas letras antigas trazem a frase da fonte (tradução do site + inglês); clicar numa letra de dentro da ficha abre a ficha dela', f.nNotas + ' ' + f.salto);
  ok(f.vistas === 109 && /^109 de 109/.test(f.cont) && f.salvo.vistas.length === 109 && f.salvo.esc === 'k' && f.salvo.sel === 'が', 'o que foi aberto, a escrita e a última letra ficam salvos em jap:kana', f.cont + ' ' + JSON.stringify(f.salvo).slice(0, 80));
  await p.reload(); await p.waitForSelector('.kj-tab .kj-b'); await p.waitForTimeout(300);
  const volta = await p.evaluate(() => ({ e: KANAJA.est(), gl: document.querySelector('.kj-gl').textContent, pr: document.querySelector('[data-e=k]').getAttribute('aria-pressed') }));
  ok(volta.e.sel === 'が' && volta.e.esc === 'k' && volta.gl === 'ガ' && volta.pr === 'true' && volta.e.vistas.length === 109, 'depois de recarregar, a página volta na mesma letra e na mesma escrita', JSON.stringify([volta.e.sel, volta.e.esc, volta.gl]));
  // teclado: as setas andam pela grade
  await p.evaluate(() => KANAJA.escrita('h')); await p.focus('.kj-b[data-l="か"]'); await p.keyboard.press('ArrowRight'); const k1 = await p.evaluate(() => document.activeElement.dataset.l); await p.keyboard.press('ArrowDown'); const k2 = await p.evaluate(() => document.activeElement.dataset.l);
  await p.focus('.kj-b[data-l="や"]'); await p.keyboard.press('ArrowRight'); const k3 = await p.evaluate(() => document.activeElement.dataset.l); await p.keyboard.press('Enter'); const k4 = await p.evaluate(() => KANAJA.est().sel);
  ok(k1 === 'き' && k2 === 'し' && k3 === 'ゆ' && k4 === 'ゆ', 'teclado: as setas andam pela grade (pulando as casas vazias) e Enter abre a ficha', [k1, k2, k3, k4].join());
  // treino
  const z = await p.evaluate(() => { const S = SIM.JA, ruins = []; let n = 0; const de = (h) => S.KANA.find((x) => x.h === h);
    for (const esc of ['h', 'k']) { KANAJA.escrita(esc); for (const modo of ['ler', 'achar', 'par']) for (const filtro of ['base', 'marca', 'comb', 'tudo']) { KANAJA.modo(modo); KANAJA.filtro(filtro); KANAJA.semente(7 + n);
      for (let i = 0; i < 25; i++) { n++; const e = KANAJA.est().quiz, A = de(e.atual), bts = [...document.querySelectorAll('[data-o]')], pg = document.querySelector('[data-v=perg]').textContent, outra = esc === 'h' ? 'k' : 'h';
        if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || !e.ops.includes(e.atual)) ruins.push('opções ' + e.ops.join('')); if (new Set(e.rot).size !== 4) ruins.push('rótulos repetidos ' + e.rot.join(' '));
        if (new Set(e.ops.map((h) => de(h).r)).size !== 4) ruins.push('duas opções com a mesma leitura ' + e.ops.join(''));
        if (A.obs === 'antiga' || e.ops.some((h) => de(h).obs === 'antiga')) ruins.push('letra antiga no treino'); if (filtro !== 'tudo' && e.ops.some((h) => de(h).tipo !== filtro)) ruins.push('filtro ' + filtro);
        const pEsp = modo === 'achar' ? A.r : A[esc], oEsp = (K) => (modo === 'ler' ? K.r : modo === 'par' ? K[outra] : K[esc]);
        if (pg !== pEsp) ruins.push('pergunta ' + pg + ' × ' + pEsp); if (bts.map((x) => x.textContent).join('|') !== e.ops.map((h) => oEsp(de(h))).join('|')) ruins.push('botões');
        KANAJA.responde(e.atual); KANAJA.nova(); } } }
    KANAJA.escrita('h'); KANAJA.modo('ler'); KANAJA.filtro('base'); KANAJA.semente(3); const e0 = KANAJA.est().quiz, errada = e0.ops.find((h) => h !== e0.atual), c0 = e0.certas, t0 = e0.total;
    document.querySelector(`[data-o="${errada}"]`).click(); const e1 = KANAJA.est().quiz, t1 = document.querySelector('[data-v=placar]').textContent, cl = [...document.querySelectorAll('[data-o]')].map((x) => x.className).join(' ');
    document.querySelector(`[data-o="${e0.atual}"]`).click(); const e2 = KANAJA.est().quiz;
    document.querySelector('[data-v=prox]').click(); const e3 = KANAJA.est().quiz; document.querySelector(`[data-o="${e3.atual}"]`).click(); const e4 = KANAJA.est().quiz;
    KANAJA.semente(11); const a = KANAJA.est().quiz.atual; KANAJA.semente(11); const b2 = KANAJA.est().quiz.atual;
    return { ruins, n, d1: [e1.certas - c0, e1.total - t0].join(), t1, cl, d2: [e2.certas - c0, e2.total - t0].join(), d4: [e4.certas - c0, e4.total - t0].join(), rep: a === b2 }; });
  ok(z.ruins.length === 0 && z.n === 600, `treino: em ${z.n} perguntas (duas escritas, três modos, quatro filtros, semente fixa) há sempre 4 opções de leituras diferentes, a certa está entre elas, a pergunta e os botões mostram o que o estado diz, o filtro é respeitado e as letras antigas não entram`, [...new Set(z.ruins)].slice(0, 5).join('; '));
  ok(z.d1 === '0,1' && /Era /.test(z.t1) && /certa/.test(z.cl) && /errada/.test(z.cl) && z.d2 === '0,1' && z.d4 === '1,2' && z.rep, 'treino: resposta errada soma 0 de 1, mostra a certa e trava os botões (um segundo clique não muda o placar); a próxima, certa, leva a 1 de 2; a mesma semente repete a pergunta', JSON.stringify([z.d1, z.d2, z.d4, z.rep]));
  // som: só com voz japonesa. O navegador de teste não tem voz: o botão avisa. Com vozes falsas, só a japonesa é usada.
  await p.evaluate(() => KANAJA.abre('あ')); await p.click('[data-v=ouvir]'); const semVoz = await p.evaluate(() => document.querySelector('[data-v=voz]').textContent);
  ok(/não tem voz japonesa/.test(semVoz), 'som: sem voz japonesa no navegador, o botão "ouvir" avisa na tela e não fala', semVoz);
  const voz = await p.evaluate(() => { const ditos = []; const falsas = (l) => l.map(([name, lang]) => ({ name, lang }));
    const ss = window.speechSynthesis; if (!ss) return { sem: true };
    const troca = (lista) => { Object.defineProperty(ss, 'getVoices', { configurable: true, value: () => falsas(lista) }); };
    Object.defineProperty(ss, 'speak', { configurable: true, value: (u) => ditos.push([u.text, u.lang, u.voice && u.voice.name]) }); Object.defineProperty(ss, 'cancel', { configurable: true, value: () => {} });
    const U = window.SpeechSynthesisUtterance; window.SpeechSynthesisUtterance = function (t) { this.text = t; }; 
    troca([['Português', 'pt-BR'], ['Japanese Lookalike', 'jam-JM'], ['Nihongo falso', 'zh-CN']]); const r1 = KANAJA.fala('あ'), n1 = ditos.length;
    troca([['Português', 'pt-BR'], ['Kyoko', 'ja-JP']]); const r2 = KANAJA.fala('か'); window.SpeechSynthesisUtterance = U;
    return { r1, n1, r2, dito: ditos[ditos.length - 1] }; });
  ok(voz.sem || (voz.r1 === false && voz.n1 === 0 && voz.r2 === true && voz.dito.join() === 'か,ja-JP,Kyoko'), 'som: com vozes falsas, nenhuma voz de outra língua é usada (nem uma de código parecido); com uma voz ja-JP, a letra certa é mandada para ela. O SOM EM SI NÃO É TESTADO', JSON.stringify(voz));
  // núcleo da leitura: a regra do site é a mesma do gerador (as duas contas, feitas em linguagens diferentes, têm de dar os mesmos números)
  const nu = await p.evaluate(() => { const Z = SIM.ja, pl = Z.placarRomaji(), med = SIM.JA.MEDIDA.romaji; return { igual: Object.keys(med).every((g) => pl[g].join() === med[g].join()), total: pl.total.join(), erra: pl.erra.join(' '),
    tab: SIM.JA.KANA.filter((x) => x.obs !== 'antiga' && x.h !== 'ん' && (Z.romaji(x.h) !== x.r || Z.romaji(x.k) !== x.r)).length, ida: SIM.JA.KANA.every((x) => Z.paraKata(x.h) === x.k && Z.paraHira(x.k) === x.h),
    mor: Z.moras('びょういん').join('|') + ' ' + Z.moras('きっぷ').join('|') + ' ' + Z.moras('セーラー').join('|'), fora: Z.romaji('ゐ') + ' ' + Z.romaji('ヷ゜') + ' ' + Z.romaji('ティ') }; });
  ok(nu.igual && nu.total === '31,30,36' && nu.erra === 'じゃあく みずうみ ぬれえん こおどり こうし', 'regra de leitura (kana → letras latinas): o placar do site, calculado na hora, é igual ao do gerador; juntando as vogais longas ela refaz 31 das 36 leituras da fonte, e as 5 que erra são as palavras de dois pedaços (a regra não sabe onde a palavra se divide)', JSON.stringify(nu));
  ok(nu.tab === 0 && nu.ida && nu.mor === 'びょ|う|い|ん き|っ|ぷ セ|ー|ラ|ー' && nu.fora === 'null null ti', 'núcleo: lê cada letra da tabela nas duas escritas, troca de escrita ida e volta, corta em moras e devolve "sem leitura" para letra antiga ou fora da tabela (ティ, das combinações estendidas, lê ti)', JSON.stringify(nu));
  // acesso: só o código do japonês (ou o ADM) abre
  for (const ch2 of [['tester'], ['idiomas'], ['fisica', 'matematica', 'quimica', 'alemao', 'sanscrito'], []]) { await p.goto(base + '#/home'); await p.evaluate((c) => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: c })); }, ch2); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !document.querySelector('.kj-tab') && !document.body.textContent.includes('ひ')), `acesso: com ${ch2.length ? ch2.join(' + ') : 'nenhum código'} a aba Kana não abre`); }
  await p.goto(base + '#/home'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['japones'] })); }); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !!document.querySelector('.kj-tab') && document.querySelectorAll('.kj-b').length === 109), 'acesso: com o código do japonês a aba abre');
  for (const r of ['#/japones', '#/japones-leitura']) { await p.goto(base + r); await p.waitForTimeout(500); const m = await p.evaluate(() => ({ t: document.body.textContent, n: document.querySelectorAll('.tema, .tm, [data-cod], li').length })); ok(/JG01|JL01/.test(m.t) && !/sem acesso/i.test(m.t), `a página ${r} abre e lista os temas (ainda "em breve")`, m.t.slice(0, 120)); }
  ok(erros.length === 0, 'nenhum erro de JavaScript em todo o teste', erros.slice(0, 3).join(' | '));
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0);
})();
