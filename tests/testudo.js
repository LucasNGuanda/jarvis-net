/* α 8.5: ferramentas de estudo do tema (assets/estudo.js): barra de leitura (13), modo foco (16), modo simulado (17),
   favorito e notas (20), marca-texto (21). Uso: node tests/testudo.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  await require('./adm')(p);
  const abre = async (cod) => { await p.goto(RAIZ + '#/' + cod); await p.waitForSelector('.est-barra'); await p.waitForTimeout(400); };
  const get = (k) => p.evaluate((k) => localStorage.getItem(k), k);
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(300);
  await abre('matematica/MB01');

  // barra de ferramentas e de leitura
  conf(await p.evaluate(() => ['fav', 'nota', 'grifo', 'foco', 'sim'].every((k) => document.querySelector(`.cab-tema .est-barra [data-e=${k}]`))), 'o cabeçalho do tema tem favorito, notas, marca-texto, foco e simulado');
  const w0 = await p.evaluate(() => parseFloat(document.querySelector('#leitura-barra i').style.width));
  await p.evaluate(() => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2)); await p.waitForTimeout(250);
  const w1 = await p.evaluate(() => parseFloat(document.querySelector('#leitura-barra i').style.width));
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(250);
  const w2 = await p.evaluate(() => parseFloat(document.querySelector('#leitura-barra i').style.width));
  conf(w0 < 2 && w1 > 30 && w1 < 70 && w2 > 97, 'barra de leitura: vazia no começo, metade no meio, cheia no fim', [w0, w1, w2].join(' / '));
  conf(await p.evaluate(() => getComputedStyle(document.getElementById('leitura-barra')).pointerEvents === 'none'), 'a barra de leitura não pega clique');
  await p.evaluate(() => scrollTo(0, 0));

  // favorito
  await p.click('[data-e=fav]');
  conf(JSON.parse(await get('mat:favoritos') || '{}').MB01 > 0, 'favoritar salva em mat:favoritos');
  conf(await p.evaluate(() => document.querySelector('[data-e=fav]').getAttribute('aria-pressed') === 'true' && /Favorito/.test(document.querySelector('[data-e=fav]').textContent)), 'o botão mostra que é favorito');
  await p.click('[data-e=fav]'); conf(!(JSON.parse(await get('mat:favoritos') || '{}').MB01), 'clicar de novo tira dos favoritos');
  await p.click('[data-e=fav]');

  // notas
  await p.click('[data-e=nota]'); await p.fill('.est-nota textarea', 'Lembrar: <b>mmc</b> antes de somar'); await p.waitForTimeout(700);
  conf(JSON.parse(await get('mat:nota:MB01')) === 'Lembrar: <b>mmc</b> antes de somar', 'a nota salva sozinha em mat:nota:MB01');
  await abre('matematica/MB02'); conf(await p.evaluate(() => document.querySelector('.est-nota').hidden && !document.querySelector('.est-nota textarea').value), 'outro tema tem a sua própria nota (vazia)');
  await abre('matematica/MB01');
  conf(await p.evaluate(() => !document.querySelector('.est-nota').hidden && document.querySelector('.est-nota textarea').value === 'Lembrar: <b>mmc</b> antes de somar' && !document.querySelector('.est-nota b')), 'ao voltar, a nota aparece aberta, como texto (sem virar HTML)');
  conf(await p.evaluate(() => document.querySelector('[data-e=fav]').getAttribute('aria-pressed') === 'true'), 'o favorito continua depois de trocar de tema');
  await p.fill('.est-nota textarea', ''); await p.waitForTimeout(700); conf((await get('mat:nota:MB01')) === null, 'nota apagada some do armazenamento');

  // marca-texto
  await p.click('[data-e=grifo]');
  const alvo = await p.evaluate(() => {
    const sec = [...document.querySelectorAll('#pagina .secao')].find((s) => s.id && s.querySelector('p')); const w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) { if (t.parentElement.closest('.katex, svg, button, .lab') || t.parentElement.tagName !== 'P') continue; if (t.nodeValue.trim().length > 30) break; }
    const r = document.createRange(); r.setStart(t, 3); r.setEnd(t, 18); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    return { sec: sec.id, txt: t.nodeValue.slice(3, 18) };
  });
  await p.evaluate(() => document.getElementById('pagina').dispatchEvent(new MouseEvent('mouseup', { bubbles: true })));
  conf(await p.evaluate((t) => [...document.querySelectorAll('mark.grifo')].some((m) => m.textContent === t), alvo.txt), 'o trecho selecionado vira marca-texto', alvo.txt);
  const g = JSON.parse(await get('mat:grifo:MB01') || '[]');
  conf(g.length === 1 && g[0].s === alvo.sec && g[0].t === alvo.txt, 'a marca fica salva com a seção e o texto');
  await abre('matematica/MB02'); await abre('matematica/MB01');
  conf(await p.evaluate((t) => [...document.querySelectorAll('mark.grifo')].some((m) => m.textContent === t), alvo.txt), 'a marca volta quando o tema abre de novo');
  conf(await p.evaluate(() => !document.querySelector('.katex-error')), 'a marca não quebra nenhuma fórmula');
  await p.click('[data-e=grifo]'); await p.evaluate(() => document.querySelector('mark.grifo').click());
  conf(JSON.parse(await get('mat:grifo:MB01') || '[]').length === 0 && !(await p.evaluate(() => document.querySelector('mark.grifo'))), 'clicar na marca, com o modo ligado, tira a marca');
  await p.evaluate(() => { const k = document.querySelector('.katex'); const r = document.createRange(); r.selectNodeContents(k); getSelection().removeAllRanges(); getSelection().addRange(r); document.getElementById('pagina').dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); });
  conf(await p.evaluate(() => !document.querySelector('mark.grifo') && /fora de fórmula/.test(document.querySelector('.est-aviso').textContent)), 'seleção numa fórmula não vira marca, e a tela explica');
  await p.click('[data-e=grifo]');
  await p.evaluate(() => localStorage.setItem('mat:grifo:MB01', JSON.stringify([{ s: 'nao-existe', t: 'x', i: 0 }, 'lixo', { s: 1 }])));
  await abre('matematica/MB02'); await abre('matematica/MB01'); conf(erros.length === 0, 'marca velha ou estragada é ignorada sem erro', erros.join(' | '));

  // modo foco
  await p.click('[data-e=foco]'); await p.waitForTimeout(500);
  conf(await p.evaluate(() => document.body.classList.contains('modo-foco') && getComputedStyle(document.querySelector('.menu')).opacity === '0'), 'modo foco: o menu lateral some');
  conf(await p.evaluate(() => /25:00/.test(document.querySelector('.est-relogio').textContent)), 'o relógio de foco começa em 25:00');
  await p.click('.est-relogio [data-f="50"]'); conf(await p.evaluate(() => /50:00/.test(document.querySelector('.est-relogio .er-tempo').textContent)), 'dá para trocar para 50 min');
  await p.click('.est-relogio [data-f="25"]'); await p.click('.est-relogio [data-f=vai]'); await p.waitForTimeout(2300);
  const t = await p.evaluate(() => document.querySelector('.est-relogio .er-tempo').textContent);
  conf(/^24:5[6-8]$/.test(t), 'o relógio conta para baixo', t);
  await abre('matematica/MB02');
  conf(await p.evaluate(() => JARVIS.foco.estado().rodando && document.body.classList.contains('modo-foco')), 'o foco continua ao trocar de tema');
  await p.click('.est-relogio [data-f=vai]');
  const f1 = JSON.parse(await get('jarvis:dias'))[await p.evaluate(() => JARVIS.hojeChave())].f;
  conf(f1 >= 2 && f1 <= 4, 'o tempo de foco entra no calendário (campo f, em segundos)', f1);
  await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('jarvis:dias')), h = JARVIS.hojeChave(); d['2026-12-03'] = { f: 125 }; localStorage.setItem('jarvis:dias', JSON.stringify(d)); });
  await p.goto(RAIZ + '#/home'); await p.waitForSelector('.bn-dia'); await p.waitForTimeout(200);
  { const hoje = await p.evaluate(() => JARVIS.hojeChave()); if (hoje.startsWith('2026-12')) conf(await p.evaluate(() => { const b = document.querySelector('[data-k="2026-12-03"]'); return !!b && b.classList.contains('auto') && /2 min de foco/.test(b.title); }), 'no calendário, um dia só com foco (2 min) aparece estudado, com os minutos na dica'); else console.log('pulou: o dia de teste é de dezembro de 2026'); }
  await abre('matematica/MB02');
  /* fim do tempo, sem esperar 25 min: adianta o relógio */
  await p.evaluate(() => { JARVIS.foco.acao('vai'); }); await p.evaluate(() => { const st = JARVIS.foco.estado(); Date._n = Date.now; Date.now = () => Date._n() + st.resta + 1000; }); await p.waitForTimeout(500);
  conf(await p.evaluate(() => /Pausa!/.test(document.querySelector('.est-relogio').textContent) && !JARVIS.foco.estado().rodando), 'no fim, o relógio para e diz "Pausa!"');
  await p.evaluate(() => { Date.now = Date._n; });
  await p.keyboard.press('Escape');
  conf(await p.evaluate(() => !document.body.classList.contains('modo-foco') && document.querySelector('.est-relogio').hidden), 'Esc sai do modo foco');

  // modo simulado
  await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (/^mat:(resultado|marca):MB01-/.test(k)) localStorage.removeItem(k); });
  await abre('matematica/MB01');
  const exs = await p.evaluate(() => [...document.querySelectorAll('#pagina .ex')].filter((e) => e._d && e._d.certa).slice(0, 3).map((e) => ({ n: +e.querySelector('.num').textContent.split('.')[1], certa: e._d.certa, id: e.id })));
  conf(exs.length === 3, 'o tema tem exercícios de alternativas para o simulado');
  await p.click('[data-e=sim]');
  conf(await p.evaluate(() => document.body.classList.contains('modo-sim') && /Simulado/.test(document.querySelector('.est-relogio').textContent)), 'modo simulado liga o relógio');
  conf(await p.evaluate(() => [...document.querySelectorAll('#pagina .ex .revela')].every((r) => getComputedStyle(r).display === 'none')), 'durante o simulado, dicas e resoluções somem');
  const errada = (c) => (c === 'A' ? 'B' : 'A');
  await p.click(`#${exs[0].id} .alt[data-l="${exs[0].certa}"]`); await p.click(`#${exs[0].id} .certeza [data-m="X"]`);
  await p.click(`#${exs[1].id} .alt[data-l="${errada(exs[1].certa)}"]`); await p.click(`#${exs[1].id} .certeza [data-m="●"]`);
  conf(await p.evaluate((ids) => ids.every((id) => !document.querySelector(`#${id} .alt.certa, #${id} .alt.errada`) && !/Certo|Ainda não/.test(document.querySelector(`#${id} .ex-fb`).textContent)), [exs[0].id, exs[1].id]), 'nada é corrigido durante o simulado');
  conf(await p.evaluate((id) => !!document.querySelector(`#${id} .alt.sim-escolha`), exs[1].id), 'a alternativa escolhida fica destacada');
  conf((await get(`mat:resultado:MB01-${exs[0].n}`)) === null, 'a primeira tentativa ainda não foi gravada');
  conf(await p.evaluate(() => /2 de \d+ respondidas/.test(document.querySelector('.est-relogio').textContent)), 'o relógio conta as respondidas');
  await p.click('.est-relogio [data-s=fim]'); await p.waitForTimeout(300);
  const cart = await p.evaluate(() => document.querySelector('.sim-cartao input').value);
  conf(cart.startsWith(`${exs[0].n}${exs[0].certa}X`) && cart.includes(` ${exs[1].n}${errada(exs[1].certa)}●`), 'cartão no formato do autor (1C● 2AX …)', cart.slice(0, 40));
  conf(await p.evaluate(() => /início \d\d:\d\d · fim \d\d:\d\d/.test(document.querySelector('.sim-tempo').textContent)), 'mostra início, fim e duração');
  conf(await p.evaluate(() => document.querySelectorAll('.sim-tab tr.grave').length === 1 && document.querySelectorAll('.sim-tab tr.fragil').length === 1), 'erro com ● em vermelho e acerto com X em amarelo');
  conf(JSON.parse(await get(`mat:resultado:MB01-${exs[0].n}`)).r === 'certo' && JSON.parse(await get(`mat:resultado:MB01-${exs[1].n}`)).r === 'errado' && (await get(`mat:resultado:MB01-${exs[2].n}`)) === null, 'a primeira tentativa entra no mapa de erros (a em branco, não)');
  conf(await p.evaluate((ids) => !!document.querySelector(`#${ids[0]} .alt.certa`) && !!document.querySelector(`#${ids[1]} .alt.errada`), [exs[0].id, exs[1].id]), 'depois de terminar, as alternativas mostram certo e errado');
  conf(await p.evaluate(() => !document.body.classList.contains('modo-sim') && getComputedStyle(document.querySelector('#pagina .ex .revela')).display !== 'none'), 'as dicas voltam depois do simulado');
  await p.click(`#${exs[2].id} .alt[data-l="${exs[2].certa}"]`);
  conf(await p.evaluate((id) => !!document.querySelector(`#${id} .alt.certa`), exs[2].id), 'fora do simulado, o exercício corrige como antes');
  await p.click('[data-e=sim]'); await p.click(`#${exs[2].id} .alt[data-l="A"]`); await abre('matematica/MB02');
  conf(await p.evaluate(() => !JARVIS.simulado.estado().on && !document.body.classList.contains('modo-sim')), 'trocar de tema no meio do simulado o cancela');

  // perfil: favoritos, notas e marcas trocam junto
  conf(await p.evaluate(() => JARVIS.perfil.ehProg('mat:favoritos') && JARVIS.perfil.ehProg('mat:nota:MB01') && JARVIS.perfil.ehProg('mat:grifo:MB01')), 'favoritos, notas e marca-texto são de cada perfil');

  // reduzir movimento
  await p.emulateMedia({ reducedMotion: 'reduce' }); await abre('matematica/MB01'); await p.click('[data-e=foco]');
  conf(await p.evaluate(() => getComputedStyle(document.querySelector('.est-relogio')).animationName === 'none'), 'com "reduzir movimento", o relógio entra sem animação');
  await p.keyboard.press('Escape');
  conf(erros.length === 0, 'nenhum erro de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nFALHAS (0)'); process.exit(falhas ? 1 : 0);
})();
