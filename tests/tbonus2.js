/* Barra Bônus, α 8.6: seções novas e, principalmente, o ACESSO (pedido do autor: "se uma pessoa só tem acesso a química, no bônus não pode
   ter a opção de fazer algo de mat ... se só tem japonês, não pode ter de química, mat ou física").
   Semeia progresso nas quatro matérias (último tema e erro com ●) e abre a tela inicial com vários conjuntos de códigos:
   cada um só pode ver o que abre. Depois testa o ábaco (contas contra a regra da fonte: 5 em cima, 1 embaixo, valem na barra),
   o cálculo mental, a folha de simulado (não comenta nada antes da correção; texto da pessoa nunca vira HTML) e o bloco de notas.
   Uso: node tests/tbonus2.js */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html') + '#/home';
let falhas = 0, oks = 0;
const ok = (c, m) => { if (c) { oks++; } else { falhas++; console.log('FALHA ' + m); } };

const T0 = 1766400000000;
const SEMENTE = {
  'fisica:ultimo:fisica': { cod: 'A01', secao: 'teoria', t: T0 + 1 },
  'qui:ultimo:qui': { cod: 'A01', secao: 'teoria', t: T0 + 2 },
  'mat:ultimo:mat': { cod: 'MB01', secao: 'teoria', t: T0 + 3 },
  'jap:ultimo:jap': { cod: 'JG01', secao: 'teoria', t: T0 + 4 },
  'fisica:marca:A01-2': '●', 'fisica:resultado:A01-2': { r: 'errado', dada: T0 },
  'qui:marca:A01-3': '●', 'qui:resultado:A01-3': { r: 'errado', dada: T0 },
  'mat:marca:MB01-4': '●', 'mat:resultado:MB01-4': { r: 'errado', dada: T0 },
  'jap:marca:JG01-5': '●', 'jap:resultado:JG01-5': { r: 'errado', dada: T0 },
  'qui:marca:A01-6': 'X', 'qui:resultado:A01-6': { r: 'errado', dada: T0 }, /* erro com X: não entra na lista do ● */
  'mat:marca:MB01-7': '●', 'mat:resultado:MB01-7': { r: 'certo', dada: T0 }, /* acerto com ●: não entra */
};
const NOMES = { fisica: 'Física', quimica: 'Química', matematica: 'Matemática', japones: 'Japonês' };

async function abre(ctx, chaves) {
  const p = await ctx.newPage();
  await p.goto(URL);
  await p.evaluate(({ s, ch }) => { localStorage.clear(); Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v))); if (ch.length) localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); localStorage.setItem('jarvis:perfil-convite', '1'); }, { s: SEMENTE, ch: chaves });
  await p.reload(); await p.waitForSelector('.jv-bonus');
  /* abre todas as seções */
  await p.evaluate(() => document.querySelectorAll('.bn-sec:not(.aberta) .bn-sec-cab').forEach((b) => b.click()));
  return p;
}
const estadoBarra = (p) => p.evaluate(() => {
  const b = document.querySelector('.jv-bonus');
  return { secoes: [...b.querySelectorAll('.bn-sec')].map((s) => s.dataset.sec), texto: b.innerText, links: [...b.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    ferr: [...b.querySelectorAll('[data-f]')].map((x) => x.dataset.f), mats: [...b.querySelectorAll('.bn-item-m')].map((x) => x.textContent) };
});

(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1600, height: 900 } });
  const erros = []; ctx.on('page', (pg) => pg.on('pageerror', (e) => erros.push(e.message)));

  /* ---------- acesso: cada conjunto de códigos só vê o que pode abrir ---------- */
  const CASOS = [
    { nome: 'só química', ch: ['quimica'], mats: ['quimica'], abaco: false },
    { nome: 'só japonês (amigo)', ch: ['japones', 'jarvis', 'config'], mats: ['japones'], abaco: false },
    { nome: 'só matemática', ch: ['matematica'], mats: ['matematica'], abaco: true },
    { nome: 'tester (física)', ch: ['tester'], mats: ['fisica'], abaco: false },
    { nome: 'química e japonês', ch: ['quimica', 'japones'], mats: ['quimica', 'japones'], abaco: false },
    { nome: 'ADM', ch: ['adm'], mats: ['fisica', 'quimica', 'matematica', 'japones'], abaco: true },
  ];
  for (const C of CASOS) {
    const p = await abre(ctx, C.ch), e = await estadoBarra(p);
    ok(e.secoes.join() === 'cal,proj,cont,erros,sem,foco,notas,ferr', `${C.nome}: seções ${e.secoes.join()}`); /* α 10.0: "Números do projeto" (as matérias dela são conferidas no tests/tcomemora.js) */
    const vistos = [...new Set(e.mats)].sort(), esperados = C.mats.map((m) => NOMES[m]).sort();
    ok(JSON.stringify(vistos) === JSON.stringify(esperados), `${C.nome}: matérias nas listas ${vistos.join()} (esperado ${esperados.join()})`);
    for (const m of Object.keys(NOMES)) {
      if (C.mats.includes(m)) continue;
      ok(!e.texto.includes(NOMES[m]), `${C.nome}: o nome ${NOMES[m]} aparece na barra`);
      ok(!e.links.some((h) => (m === 'fisica' ? /^#\/A\d/.test(h) : h.startsWith('#/' + m))), `${C.nome}: link para ${m} na barra`);
    }
    ok(e.ferr.includes('folha'), `${C.nome}: folha de simulado`);
    ok(e.ferr.includes('abaco') === C.abaco && e.ferr.includes('calc') === C.abaco, `${C.nome}: ábaco/cálculo ${e.ferr.join()}`);
    /* erros: só os com ● errados (um por matéria visível) */
    const nErros = await p.evaluate(() => document.querySelectorAll('[data-sec=erros] .bn-item').length);
    ok(nErros === C.mats.length, `${C.nome}: ${nErros} erros com ● (esperado ${C.mats.length})`);
    const nCont = await p.evaluate(() => document.querySelectorAll('[data-sec=cont] .bn-item').length);
    ok(nCont === Math.min(3, C.mats.length), `${C.nome}: ${nCont} em continuar`);
    /* página do perfil: nenhuma matéria trancada */
    await p.goto(URL.replace('#/home', '#/perfil')); await p.waitForTimeout(300);
    const tp = await p.evaluate(() => document.querySelector('#pagina').innerText);
    for (const m of Object.keys(NOMES)) if (!C.mats.includes(m)) ok(!tp.includes(NOMES[m]), `${C.nome}: perfil mostra ${NOMES[m]}`);
    await p.close();
  }
  /* visitante: só o calendário */
  { const p = await abre(ctx, []), e = await estadoBarra(p);
    ok(e.secoes.join() === 'cal,proj', 'visitante: seções ' + e.secoes.join()); /* α 10.0: o visitante vê as versões, sem matéria nenhuma */
    ok(!e.links.filter((h) => !/#\/versoes$/.test(h)).length, 'visitante: sem links (só o da linha do tempo, aberta a todos: ' + e.links.join(' ') + ')'); await p.close(); }
  /* um tema trancado nunca passa: com só química, J.podeTema da física e da matemática é falso */
  { const p = await abre(ctx, ['quimica']);
    const r = await p.evaluate(() => [JARVIS.podeTema('A01', 'quimica'), JARVIS.podeTema('A01', 'fisica'), JARVIS.podeTema('MB01', 'matematica'), JARVIS.podeTema('JG01', 'japones'), JARVIS.podeTema('ZZ99', 'quimica')]);
    ok(JSON.stringify(r) === '[true,false,false,false,false]', 'podeTema com só química: ' + r);
    await p.close(); }

  /* ---------- ferramentas (como ADM) ---------- */
  const p = await abre(ctx, ['adm']);
  /* ábaco (α 8.7): virou a matéria #/abaco; desligado, o botão leva à Matemática (onde fica o interruptor); ligado, abre o Ábaco */
  ok((await p.textContent('[data-f=abaco] span')).startsWith('Desligado'), 'ábaco desligado: o botão diz como ligar');
  await p.click('[data-f=abaco]'); await p.waitForTimeout(300); ok((await p.evaluate(() => location.hash)) === '#/matematica', 'ábaco desligado: leva à Matemática');
  await p.evaluate(() => { JARVIS.abacoGrava({ ligado: true }); location.hash = '#/home'; }); await p.waitForSelector('.jv-bonus'); await p.evaluate(() => document.querySelectorAll('.bn-sec:not(.aberta) .bn-sec-cab').forEach((b) => b.click()));
  await p.click('[data-f=abaco]'); await p.waitForTimeout(300); ok((await p.evaluate(() => location.hash)) === '#/abaco', 'ábaco ligado: abre o Ábaco em tela inteira');
  await p.evaluate(() => { JARVIS.abacoGrava({ ligado: false }); location.hash = '#/home'; }); await p.waitForSelector('.jv-bonus'); await p.evaluate(() => document.querySelectorAll('.bn-sec:not(.aberta) .bn-sec-cab').forEach((b) => b.click()));
  /* cálculo mental */
  await p.click('[data-f=calc]'); await p.waitForSelector('.cm');
  await p.evaluate(() => JARVIS._calc.semente(3)); await p.click('[data-a=vai]');
  let q = await p.evaluate(() => JARVIS._calc.est().q);
  await p.fill('.cm-form input', String(q.r)); await p.press('.cm-form input', 'Enter');
  q = await p.evaluate(() => JARVIS._calc.est()); ok(q.certas === 1 && q.tentadas === 1, 'cálculo: certa ' + JSON.stringify(q));
  await p.fill('.cm-form input', String(q.q.r + 1)); await p.press('.cm-form input', 'Enter');
  ok((await p.textContent('.cm-fb')).startsWith('Não:'), 'cálculo: errada mostra a conta');
  const contas = await p.evaluate(() => { let s = 5, R = () => ((s = (s * 16807) % 2147483647) / 2147483647), bad = 0; for (let i = 0; i < 2000; i++) for (const t of ['soma', 'sub', 'tab']) { const c = JARVIS.calcConta(t, R), [a, op, b] = c.t.split(' '), x = +a, y = +b, r = op === '+' ? x + y : op === '−' ? x - y : x * y; if (r !== c.r || c.r < 0) bad++; } return bad; });
  ok(contas === 0, 'cálculo: 6000 contas conferidas por outro caminho, ' + contas + ' erradas');
  await p.evaluate(() => JARVIS._calc.para());
  /* folha de simulado: leitor */
  const le = await p.evaluate(() => [JARVIS.folhaLe('1C● 2AX 3D/ 4- 5eo 6 b 7c*'), JARVIS.folhaGab('CBDAA'), JARVIS.folhaGab('1C 2B 3D 4A 5A')]);
  ok(JSON.stringify(le[0]) === JSON.stringify({ 1: { l: 'C', m: '●' }, 2: { l: 'A', m: 'X' }, 3: { l: 'D', m: '/' }, 4: { l: '', m: '' }, 5: { l: 'E', m: '●' }, 6: { l: 'B', m: '' }, 7: { l: 'C', m: '●' } }), 'folhaLe ' + JSON.stringify(le[0]));
  ok(JSON.stringify(le[1]) === JSON.stringify(le[2]), 'gabarito em sequência = numerado');
  const cor = await p.evaluate(() => JARVIS.folhaCorrige(JARVIS.folhaLe('1C● 2AX 3D/ 4- 5E●'), JARVIS.folhaGab('CBDAA')));
  ok(cor.certo === 2 && cor.errado === 2 && cor.branco === 1 && JSON.stringify(cor.grave) === '[5]' && JSON.stringify(cor.fragil) === '["3/"]', 'correção ' + JSON.stringify(cor));
  /* folha na tela */
  await p.click('[data-f=folha]'); await p.click('[data-a=novo]');
  await p.fill('.fs-nome', '<img src=x onerror="window.__x=1">');
  await p.fill('.fs-bloco [data-k=m]', 'Mat A'); await p.fill('.fs-bloco [data-k=ini]', '14:00'); await p.fill('.fs-bloco [data-k=fim]', '15:41');
  await p.fill('.fs-bloco [data-k=r]', '1C● 2AX 3D/ 4- 5E●');
  const antes = await p.evaluate(() => document.querySelector('.bn-janela').innerText);
  ok(!/certa|errad|grave|frágil/i.test(antes.replace(/Durante o simulado[^\n]*/, '').replace(/Correção[\s\S]*/, '')), 'antes da correção a folha não comenta acerto');
  ok((await p.textContent('.fs-conta')).includes('5 anotadas') && (await p.textContent('.fs-conta')).includes('1h41'), 'contagem e duração: ' + (await p.textContent('.fs-conta')));
  await p.fill('.fs-bloco [data-k=g]', 'CBDAA'); await p.click('[data-a=corrige]');
  const res = await p.textContent('.fs-res');
  ok(res.includes('2 de 5 certas') && res.includes('questões 5') && res.includes('3/'), 'resultado da correção: ' + res.slice(0, 200));
  const salvo = await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:simulados')));
  ok(salvo.length === 1 && salvo[0].b[0].r === '1C● 2AX 3D/ 4- 5E●', 'simulado salvo');
  await p.click('[data-a=volta]'); ok((await p.textContent('.fs-abre')) === '<img src=x onerror="window.__x=1">', 'nome mostrado como texto');
  ok(!(await p.evaluate(() => window.__x)) && !(await p.$('.bn-janela img')), 'nome nunca vira HTML');
  await p.keyboard.press('Escape');
  /* notas */
  await p.fill('.bn-notas', 'revisar <b>log</b> e PA'); await p.waitForTimeout(600);
  ok((await p.evaluate(() => localStorage.getItem('jarvis:notas'))) === 'revisar <b>log</b> e PA', 'notas salvas');
  ok(await p.evaluate(() => JARVIS.perfil.ehProg('jarvis:notas') && JARVIS.perfil.ehProg('jarvis:simulados')), 'notas e simulados são de cada perfil');
  /* foco rápido */
  await p.click('[data-sec=foco] [data-m="25"]');
  const fo = await p.evaluate(() => JARVIS.foco.estado()); ok(fo.on && fo.rodando && fo.total === 25 * 60000, 'foco rápido ligou 25 min');
  await p.evaluate(() => JARVIS.foco.acao('sai'));
  await p.reload(); await p.waitForSelector('.jv-bonus');
  ok((await p.evaluate(() => document.querySelector('.bn-notas') && document.querySelector('.bn-notas').value)) === 'revisar <b>log</b> e PA', 'notas voltam depois de recarregar (seção lembrada aberta)');

  ok(!erros.length, 'erros de página: ' + erros.join(' | '));
  await br.close();
  console.log(`\ntbonus2: ${oks} ok, ${falhas} falha(s)`);
  process.exit(falhas ? 1 : 0);
})();
