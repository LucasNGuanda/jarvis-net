// Sânscrito: a aba Alfabeto (tabela das letras, ficha ao lado e treino). Rodar: node tests/tsanscrito.js
// A tabela é comparada com uma lista escrita AQUI, à parte dos dados gerados: se o gerador trocar uma letra de lugar, o teste acusa.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), erros = []; let falhas = 0;
  await require('./adm')(p); p.on('pageerror', (e) => erros.push(e.message));
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html'), ROTA = '#/sanscrito-alfabeto';
  await p.goto(base + ROTA); await p.waitForSelector('.as-tab'); await p.waitForTimeout(400);
  // a varṇamālā, linha por linha (gutural, palatal, cerebral, dental, labial); "." = casa vazia. Colunas: 4 de vogais, 5 mudas e nasal, semivogal, sibilante, ह
  const ESP = ['अ आ . . क ख ग घ ङ . . ह', 'इ ई ए ऐ च छ ज झ ञ य श .', 'ऋ ॠ . . ट ठ ड ढ ण र ष .', 'ऌ ॡ . . त थ द ध न ल स .', 'उ ऊ ओ औ प फ ब भ म व . .'];
  const LEI = ['a ā . . ka kha ga gha ṅa . . ha', 'i ī e ai ca cha ja jha ña ya śa .', 'ṛ ṝ . . ṭa ṭha ḍa ḍha ṇa ra ṣa .', 'ḷ ḹ . . ta tha da dha na la sa .', 'u ū o au pa pha ba bha ma va . .'];
  const t = await p.evaluate(() => { const cs = [...document.querySelector('.as-tab').children].slice(8 + 13) /* 1ª linha: canto + 7 grupos; 2ª: canto + 12 subtítulos */, linhas = [], leit = []; for (let i = 0; i < 5; i++) { const l = cs.slice(i * 13 + 1, i * 13 + 13); linhas.push(l.map((x) => (x.dataset.l ? x.dataset.l : '.')).join(' ')); leit.push(l.map((x) => (x.dataset.l ? x.querySelector('i').textContent : '.')).join(' ')); }
    return { linhas, leit, rot: cs.filter((x, i) => i % 13 === 0).map((x) => x.firstChild.textContent).join(','), n: document.querySelectorAll('.as-b').length, sin: [...document.querySelectorAll('.as-sin .as-b')].map((x) => x.dataset.l + '=' + x.querySelector('i').textContent).join(' '), w: document.documentElement.scrollWidth, abas: [...document.querySelectorAll('.topo a')].map((a) => a.textContent.trim()).join('|'), h1: document.querySelector('h1').textContent, menu: getComputedStyle(document.querySelector('.menu')).display }; });
  ok(t.linhas.join('/') === ESP.join('/') && t.leit.join('/') === LEI.join('/') && t.rot === 'gutural,palatal,cerebral,dental,labial', 'a tabela tem as 47 letras no lugar certo (5 linhas pelo lugar da boca, 12 colunas pela classe) e com a leitura certa', JSON.stringify(t.linhas) + JSON.stringify(t.leit) + t.rot);
  ok(t.n === 49 && t.sin === 'अं=ṃ अः=ḥ', 'fora da grade ficam os dois sinais: anusvāra (ṃ) e visarga (ḥ); 49 botões ao todo', t.n + ' ' + t.sin);
  ok(/Alfabeto/.test(t.abas) && /Gramática/.test(t.abas) && /Leitura/.test(t.abas) && t.h1 === 'Alfabeto devanágari' && t.menu === 'none' && t.w <= 1280, 'a aba Alfabeto aparece no topo do Sânscrito, ao lado de Gramática e Leitura; página larga, sem menu lateral e sem rolagem horizontal em 1280 px', JSON.stringify([t.abas, t.h1, t.menu, t.w]));
  // ficha: cada letra, clicada de verdade
  const f = await p.evaluate(async () => { const S = SIM.SA, ruins = []; let comPal = 0, comFr = 0, comOutra = 0, sem = [];
    for (const L of S.LETRAS) { document.querySelector(`.as-b[data-l="${L.d}"]`).click(); const fi = document.querySelector('[data-v=ficha]'), tx = fi.textContent, gl = fi.querySelector('.as-gl').textContent, nm = fi.querySelector('.as-nm b').textContent, sel = [...document.querySelectorAll('.as-b[aria-pressed=true]')].map((x) => x.dataset.l).join();
      if (gl !== L.d || nm !== L.iast || sel !== L.d) ruins.push(L.d + ' cabeçalho'); if (ALFASA.est().sel !== L.d) ruins.push(L.d + ' estado');
      if (L.tipo === 'consoante') { const sil = [...fi.querySelectorAll('.as-sil span')].map((x) => x.querySelector('i').textContent); const c = L.iast.slice(0, -1), esp = ['a', 'ā', 'i', 'ī', 'u', 'ū', 'ṛ', 'ṝ', 'ḷ', 'ḹ', 'e', 'ai', 'o', 'au'].map((v) => c + v).concat([c]); if (sil.join() !== esp.join()) ruins.push(L.d + ' sílabas ' + sil.join()); if (!tx.includes(L.voz) || !tx.includes(L.asp) || !tx.includes(L.lugar)) ruins.push(L.d + ' classes'); }
      if (L.tipo === 'vogal' && !fi.querySelector('.as-sil').textContent.includes('p' + L.iast)) ruins.push(L.d + ' sinal de vogal');
      if (L.pal) { comPal++; if (!tx.includes(L.pal.d) || !tx.includes(L.pal.iast) || !tx.includes(L.pal.pt)) ruins.push(L.d + ' palavra'); const naPal = L.pal.comoSinal ? L.matra.slice(1) : L.sinal || L.d; if (!L.pal.d.includes(naPal)) ruins.push(L.d + ' a palavra não tem a letra'); if (L.pal.comoSinal && !/forma de sinal/.test(tx)) ruins.push(L.d + ' devia avisar que a letra está como sinal'); }
      if (L.frase) { comFr++; const fr = fi.querySelector('.as-fr'); if (!fr.querySelector('b') || !tx.includes('Tradução da fonte') || !tx.includes(L.frase.ref)) ruins.push(L.d + ' frase'); }
      else if (L.fraseDe) { comOutra++; const fr = fi.querySelector('.as-fr'), mk = [...fr.querySelectorAll('mark')]; if (!mk.length || !mk.every((m) => m.textContent.includes(L.sinal || L.d)) || !/não traz frase com a palavra/.test(tx)) ruins.push(L.d + ' frase de outra palavra'); }
      else { sem.push(L.d); if (!/Sem frase/.test(tx)) ruins.push(L.d + ' devia dizer que não há frase'); } }
    return { ruins, comPal, comFr, comOutra, sem: sem.join(' '), med: S.MEDIDA, vistas: ALFASA.est().vistas.length, cont: document.querySelector('[data-v=cont]').textContent, pontos: document.querySelectorAll('.as-b.vista').length }; });
  ok(f.ruins.length === 0, `ficha: clicando nas 49 letras, o cabeçalho, as classes, as 15 sílabas de cada consoante, o sinal de cada vogal, a palavra (${f.comPal}) e a frase (${f.comFr} da própria palavra, ${f.comOutra} de outra frase com as palavras marcadas) batem com os dados; sem frase: ${f.sem}`, f.ruins.slice(0, 6).join('; '));
  ok(f.med.ok === f.med.total && f.med.total >= 90, `transliterador do gerador: ${f.med.ok} de ${f.med.total} leituras da fonte reproduzidas`);
  ok(f.vistas === 49 && f.pontos === 49 && /49 de 49/.test(f.cont), 'as letras abertas ficam marcadas e contadas (49 de 49)', f.cont);
  // só a chave própria no armazenamento, e a escolha volta depois de recarregar
  const ch = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('san:') || /alfabeto/.test(k)).sort().join()); await p.evaluate(() => ALFASA.abre('ध')); await p.reload(); await p.waitForSelector('.as-tab'); await p.waitForTimeout(300);
  const dep = await p.evaluate(() => ({ sel: ALFASA.est().sel, v: ALFASA.est().vistas.length, gl: document.querySelector('.as-gl').textContent }));
  ok(ch === 'san:alfabeto', 'a página só grava em san:alfabeto (única chave com o prefixo san:)', ch); ok(dep.sel === 'ध' && dep.gl === 'ध' && dep.v === 49, 'depois de recarregar, a letra escolhida e as abertas continuam', JSON.stringify(dep));
  // teclado: seta para a direita a partir de ङ pula as casas vazias e chega em ह
  await p.focus('.as-b[data-l="ङ"]'); await p.keyboard.press('ArrowRight'); const k1 = await p.evaluate(() => ALFASA.est().sel); await p.keyboard.press('ArrowDown'); const k2 = await p.evaluate(() => ALFASA.est().sel);
  ok(k1 === 'ह' && k2 === 'ह', 'setas do teclado: de ङ para a direita chega-se a ह (pulando as casas vazias); para baixo de ह não há letra e nada muda', k1 + k2);
  // treino, com semente fixa
  const z = await p.evaluate(() => { const ruins = []; let n = 0; const S = SIM.SA, L = (d) => S.LETRAS.find((x) => x.d === d);
    for (const [modo, filtro] of [['ler', 'tudo'], ['escrever', 'tudo'], ['ler', 'v'], ['ler', 'c0'], ['escrever', 'c2'], ['ler', 'solt'], ['escrever', 'c4']]) { ALFASA.semente(7); ALFASA.modo(modo, filtro);
      for (let i = 0; i < 30; i++) { const e = ALFASA.est().quiz, a = L(e.atual); n++; if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || !e.ops.includes(e.atual)) ruins.push('opções ' + e.ops.join()); if (new Set(e.ops.map((d) => L(d).iast)).size !== 4) ruins.push('leituras repetidas');
        if (filtro === 'v' && a.tipo !== 'vogal') ruins.push('filtro v'); if (/^c\d$/.test(filtro) && (a.tipo !== 'consoante' || a.linha !== +filtro[1] || a.col > 4)) ruins.push('filtro ' + filtro + ' deu ' + a.d); if (filtro === 'solt' && !(a.tipo === 'consoante' && a.col >= 5)) ruins.push('filtro solt'); if (a.tipo === 'sinal') ruins.push('sinal no treino');
        const perg = document.querySelector('[data-v=perg]').textContent, bts = [...document.querySelectorAll('[data-o]')]; if (perg !== (modo === 'ler' ? a.d : a.iast)) ruins.push('pergunta'); if (bts.map((b) => b.textContent).join() !== e.ops.map((d) => (modo === 'ler' ? L(d).iast : d)).join()) ruins.push('botões');
        ALFASA.nova(); } }
    ALFASA.semente(3); ALFASA.modo('ler', 'tudo'); const e0 = ALFASA.est().quiz, errada = e0.ops.find((d) => d !== e0.atual); document.querySelector(`[data-o="${errada}"]`).click(); const e1 = ALFASA.est().quiz, t1 = document.querySelector('[data-v=placar]').textContent, cl = [...document.querySelectorAll('[data-o]')].map((b) => b.className.trim()).sort().join('|'); document.querySelector(`[data-o="${e0.atual}"]`).click(); const e2 = ALFASA.est().quiz;
    document.querySelector('[data-v=prox]').click(); const e3 = ALFASA.est().quiz; document.querySelector(`[data-o="${e3.atual}"]`).click(); const e4 = ALFASA.est().quiz;
    ALFASA.semente(11); const a = ALFASA.est().quiz.atual; ALFASA.semente(11); const b2 = ALFASA.est().quiz.atual;
    return { ruins, n, e1: [e1.certas, e1.total].join(), t1, cl, e2: [e2.certas, e2.total].join(), e4: [e4.certas, e4.total].join(), rep: a === b2 }; });
  ok(z.ruins.length === 0, `treino: em ${z.n} perguntas (dois modos, sete filtros, semente fixa) há sempre 4 opções diferentes, a certa está entre elas, a pergunta e os botões mostram o que o estado diz e o filtro é respeitado`, [...new Set(z.ruins)].slice(0, 5).join('; '));
  ok(z.e1 === '0,1' && /Era /.test(z.t1) && /certa/.test(z.cl) && /errada/.test(z.cl) && z.e2 === '0,1' && z.e4 === '1,2' && z.rep, 'treino: resposta errada conta 0 de 1, mostra a certa e trava os botões (um segundo clique não muda o placar); a próxima, certa, leva a 1 de 2; a mesma semente repete a mesma pergunta', JSON.stringify(z));
  // acesso: só o código do sânscrito (ou o ADM) abre
  for (const ch2 of [['tester'], ['idiomas'], ['fisica', 'matematica', 'quimica', 'alemao'], []]) { await p.goto(base + '#/home'); await p.evaluate((c) => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: c })); }, ch2); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(500); const r = await p.evaluate(() => ({ tela: !!document.querySelector('.as-tab'), al: !!window.ALFASA })); ok(!r.tela && !r.al, `acesso: quem só tem [${ch2.join(', ') || 'nada'}] não abre o alfabeto pela rota direta`, JSON.stringify(r)); }
  await p.goto(base + '#/home'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['sanscrito'] })); }); await p.goto(base + ROTA); await p.reload(); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !!document.querySelector('.as-tab') && document.querySelectorAll('.as-b').length === 49), 'acesso: com o código do sânscrito a aba abre');
  ok(erros.length === 0, 'nenhum erro de JavaScript em todo o teste', erros.slice(0, 3).join(' | '));
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0);
})();
