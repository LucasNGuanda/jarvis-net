/* Comemoração da α 10.0 (23/12/2026). Uso: node tests/tcomemora.js [--estraga]
   Confere: os dados da linha do tempo (216 versões = 116 beta + 100 alfa, todas, em ordem, sem falar das surpresas e sem código de acesso),
   a abertura (aparece uma vez por navegador, não congela, não segura cliques, Esc, pular, trocar de página, "reduzir movimento"),
   o selo na versão (sem mudar o texto da versão), a página #/versoes (aberta ao visitante; filtros e busca contados contra os dados),
   a seção "Números do projeto" da barra Bônus (cada matéria só para quem pode abri-la), o adesivo, a figura do bolo,
   o "100" na busca e os fogos do modo Ultimate.
   --estraga: troca de propósito o total de versões nos dados da página; o teste tem de acusar. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const RAIZ = 'file://' + path.resolve(__dirname, '..', 'index.html'), ESTRAGA = process.argv.includes('--estraga');
let nok = 0, nfalha = 0; const ok = (c, m) => { if (c) { nok++; console.log('ok    ', m); } else { nfalha++; console.log('FALHA ', m); } };

/* os dados, lidos aqui à parte */
global.window = {}; require('../assets/versoes-dados.js'); const V = global.window.VERSOES;
const NA = V.alfa; const ESP = [...Array.from({ length: 116 }, (_, i) => `β ${Math.floor((i + 1) / 10)}.${(i + 1) % 10}`), ...Array.from({ length: NA }, (_, i) => `α ${Math.floor((i + 1) / 10)}.${(i + 1) % 10}`)];
ok(V.beta === 116 && V.alfa >= 100 && V.total === V.beta + V.alfa && V.lista.length === V.total, `dados: ${V.total} versões = 116 beta + ${V.alfa} alfa (pelo menos 100)`);
ok(V.lista.map((x) => x.v).join() === ESP.join(), 'dados: todas as versões, da β 0.1 à β 11.6 e da α 0.1 à ' + ESP[ESP.length - 1] + ', em ordem');
ok(V.lista.every((x, i) => !i || x.d >= V.lista[i - 1].d), 'dados: datas em ordem');
ok(V.lista.every((x) => x.t && x.t.length > 3), 'dados: toda versão tem texto');
ok(!V.lista.some((x) => /surpresa|segredo|escondid|easter/i.test(x.t)), 'dados: nenhum texto fala das surpresas');
global.window = {}; require('../assets/acesso-config.js'); const cods = []; (function junta(o) { if (typeof o === 'string') { if (o.length >= 4) cods.push(o.toLowerCase()); } else if (o && typeof o === 'object') Object.values(o).forEach(junta); })(global.window.ACESSO_CFG.codigos);
ok(cods.length > 0 && !V.lista.some((x) => cods.some((c) => x.t.toLowerCase().includes(c))), `dados: nenhum código de acesso nos textos (${cods.length} códigos conferidos)`);
global.window = {}; require('../assets/projeto-dados.js'); const PN = global.window.PROJETO_NUM;
ok(PN && PN.materias.fisica && PN.materias.matematica.temas > 100 && Object.values(PN.materias).every((m) => m.temas > 0 && m.ex >= 0 && m.labs >= 0), 'números do projeto: gerados para todas as matérias com temas');

(async () => {
  const b = await chromium.launch(); const erros = [];
  const nova = async (o) => { const c = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: o && o.reduz ? 'reduce' : 'no-preference' }); const p = await c.newPage(); p.on('pageerror', (e) => erros.push(e.message));
    if (o && o.chaves) await p.addInitScript((ch) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !localStorage.getItem('jarvis:acesso')) { localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jap:tutorial', '"nunca"'); } }, { once: true }), o.chaves);
    if (ESTRAGA) await p.addInitScript(() => { Object.defineProperty(window, 'VERSOES', { configurable: true, set(v) { v.total = 999; Object.defineProperty(window, 'VERSOES', { value: v, writable: true }); } }); });
    return { c, p }; };

  /* ---- abertura, como visitante ---- */
  let { c, p } = await nova();
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(900);
  ok(!!(await p.$('.cm-ov')), 'abertura: aparece na primeira visita (visitante)');
  const q0 = await p.evaluate(() => JARVIS._cmQuadros); await p.waitForTimeout(2000); const q1 = await p.evaluate(() => JARVIS._cmQuadros);
  ok(q1 - q0 > 40, `abertura: não congela (${q1 - q0} quadros em 2 s)`);
  ok(await p.evaluate(() => localStorage.getItem('jarvis:comemora-10') !== null), 'abertura: guarda jarvis:comemora-10');
  await p.waitForTimeout(1200);
  const txt = await p.evaluate(() => document.querySelector('.cm-txt').textContent);
  ok(txt.includes(`${V.total} versões`) && txt.includes(`${V.beta} da beta`) && txt.includes(`${V.alfa} da alfa`) && txt.includes('13/11/2026'), 'abertura: o cartão traz os números dos dados → ' + txt);
  const bloq = await p.evaluate(() => { const r = document.querySelector('.pf-bt, .jv-perfil-bt, [class*="perfil"] button'); if (!r) return 'sem botão'; const q = r.getBoundingClientRect(), e = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return e && e.closest('.cm-ov') ? 'coberto' : 'livre'; });
  ok(bloq === 'livre', 'abertura: a camada não cobre o botão do perfil (' + bloq + ')');
  await p.keyboard.press('Escape'); await p.waitForTimeout(600);
  ok(!(await p.$('.cm-ov')), 'abertura: Esc fecha');
  await p.reload(); await p.waitForTimeout(1500);
  ok(!(await p.$('.cm-ov')), 'abertura: não aparece de novo depois de vista');
  await p.evaluate(() => { localStorage.removeItem('jarvis:comemora-10'); }); await p.reload(); await p.waitForTimeout(1000);
  await p.click('.cm-pular'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.querySelector('.cm-cv') && document.querySelector('.cm-ov.mostra') !== null), 'abertura: pular vai direto ao cartão');
  await p.evaluate(() => { location.hash = '#/creditos'; }); await p.waitForTimeout(700);
  ok(!(await p.$('.cm-ov')), 'abertura: trocar de página fecha');
  await c.close();
  ({ c, p } = await nova({ reduz: true })); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(1000);
  ok(await p.evaluate(() => !!document.querySelector('.cm-ov.parado.mostra') && !document.querySelector('.cm-cv')), 'abertura: com "reduzir movimento", só o cartão parado');
  ok(await p.evaluate(() => JARVIS.fogos(document.body).vivo === false), 'fogos: com "reduzir movimento", não desenha nada');
  await c.close();

  /* ---- selo, linha do tempo e Bônus como visitante ---- */
  ({ c, p } = await nova()); await p.goto(RAIZ + '#/home'); await p.evaluate(() => localStorage.setItem('jarvis:comemora-10', 'x')); await p.reload(); await p.waitForTimeout(700);
  const selo = await p.evaluate(() => { const v = document.querySelector('.jv-ver'); return { festa: v.classList.contains('festa'), txt: v.textContent.trim(), titulo: v.title }; });
  ok(selo.festa && /^α \d+\.\d+$/.test(selo.txt), 'selo: versão brilha e o texto continua só a versão (' + selo.txt + ')');
  ok(selo.titulo.includes('Centésima versão da alfa') && selo.titulo.includes(`${V.total} versões`), 'selo: dica diz o que é → ' + selo.titulo);
  await p.click('.jv-ver'); await p.waitForTimeout(700);
  ok((await p.evaluate(() => location.hash)) === '#/versoes', 'selo: clicar leva à linha do tempo');
  ok(await p.evaluate(() => { const s = window.VERSAO; window.VERSAO = 'α 11.0'; const r = JARVIS.festaVersao(); window.VERSAO = s; return r === false && JARVIS.festaVersao() === true; }), 'selo: só nas versões α 10.x');
  const vs = await p.evaluate(() => ({ n: document.querySelectorAll('.vs-item').length, nums: [...document.querySelectorAll('.vs-nums b')].map((b) => +b.dataset.alvo), marcos: document.querySelectorAll('.vs-item.marco').length }));
  ok(vs.n === V.total, `linha do tempo: abre para o visitante com as ${V.total} versões (${vs.n})`);
  ok(vs.nums[0] === V.total && vs.nums[1] === 116 && vs.nums[2] === V.alfa, `linha do tempo: contadores ${V.total}, 116 e ${V.alfa} (` + vs.nums.join(', ') + ')');
  const ESPM = ['β 0.1', 'β 10.0', 'β 11.6', 'α 0.1', 'α 8.4', 'α 10.0', ...(V.lista[V.total - 1].v !== 'α 10.0' ? [V.lista[V.total - 1].v] : [])];
  ok(await p.evaluate((e) => [...document.querySelectorAll('.vs-item.marco')].map((x) => x.dataset.v).join() === e.join(), ESPM), 'linha do tempo: marcos = 1ª, 100ª, última da beta, 1ª da alfa, 200ª e a centésima da alfa');
  const conta = async (f, q) => p.evaluate(({ f, q }) => { document.querySelector(`[data-f="${f}"]`).click(); const i = document.querySelector('.vs-busca input'); i.value = q; i.dispatchEvent(new Event('input')); return document.querySelectorAll('.vs-item:not([hidden])').length; }, { f, q });
  ok((await conta('β', '')) === 116 && (await conta('α', '')) === V.alfa && (await conta('marcos', '')) === ESPM.length, `linha do tempo: filtros beta 116, alfa ${V.alfa}, marcos ${ESPM.length}`);
  const nRusso = V.lista.filter((x) => (x.v + ' ' + x.t).toLowerCase().includes('russo')).length;
  ok((await conta('todas', 'russo')) === nRusso, `linha do tempo: busca "russo" acha ${nRusso}, como nos dados`);
  ok((await conta('todas', 'zzqq')) === 0 && (await p.evaluate(() => document.querySelector('.vs-conta').textContent)).includes('Nenhuma'), 'linha do tempo: busca sem resultado avisa');
  await p.goto(RAIZ + '#/home'); await p.waitForTimeout(600);
  const bnVis = await p.evaluate(() => { if (!document.querySelector('.jv-bonus.aberto')) document.querySelector('.bn-aba').click(); const s = document.querySelector('.bn-sec[data-sec="proj"]'); if (!s) return null; s.querySelector('.bn-sec-cab').click(); return { nums: !!s.querySelector('.bn-proj'), tab: !!s.querySelector('.bn-proj-tab') }; });
  ok(bnVis && bnVis.nums && !bnVis.tab, 'Bônus: o visitante vê as versões e nenhuma matéria (' + JSON.stringify(bnVis) + ')');
  await c.close();

  /* ---- Bônus com só química, e com o ADM ---- */
  for (const [ch, esp] of [[['quimica'], ['Química']], [['japones'], ['Japonês']], [['adm'], ['Física', 'Química', 'Matemática', 'Russo', 'Alemão', 'Sânscrito', 'Japonês']]]) {
    ({ c, p } = await nova({ chaves: ch })); await p.goto(RAIZ + '#/home'); await p.evaluate(() => localStorage.setItem('jarvis:comemora-10', 'x')); await p.reload(); await p.waitForTimeout(700);
    const l = await p.evaluate(() => { if (!document.querySelector('.jv-bonus.aberto')) document.querySelector('.bn-aba').click(); const s = document.querySelector('.bn-sec[data-sec="proj"]'); s.querySelector('.bn-sec-cab').click(); return [...s.querySelectorAll('.bn-proj-tab tbody tr:not(.tot) th')].map((x) => x.textContent); });
    ok(l.join() === esp.join(), `Bônus com ${ch.join()}: só ${esp.join(', ')} (${l.join(', ')})`);
    if (ch[0] === 'quimica') { const n = await p.evaluate(() => document.querySelector('.bn-proj-tab td').textContent); ok(n === String(PN.materias.quimica.temas), `Bônus: química com ${PN.materias.quimica.temas} temas, como nos dados (${n})`); }
    await c.close(); }

  /* ---- adesivo, bolo, "100" e Ultimate, com o ADM ---- */
  ({ c, p } = await nova({ chaves: ['adm'] })); await p.goto(RAIZ + '#/home'); await p.evaluate(() => { localStorage.setItem('jarvis:comemora-10', 'x'); }); await p.reload(); await p.waitForTimeout(700);
  ok(await p.evaluate(() => { const a = ADESIVOS.lista.find((x) => x.id === 'alfa100'); return !!a && a.cat === 'marcos' && ADESIVOS.categorias.some((k) => k.id === 'marcos') && ADESIVOS.svg(a).length > 400; }), 'adesivo "100" na categoria Marcos');
  await p.evaluate(() => JARVIS.figura({ id: 'bolo' })); await p.waitForTimeout(300);
  const f1 = await p.evaluate(() => document.querySelector('.jv-ilu svg').innerHTML); await p.waitForTimeout(500); const f2 = await p.evaluate(() => document.querySelector('.jv-ilu svg').innerHTML);
  ok(await p.evaluate(() => document.querySelectorAll('.jv-ilu .jv-bo-chama').length === 10 && document.querySelector('.jv-ilu svg').classList.contains('jv-bolo')), 'figura: bolo com dez chamas');
  ok(f1 !== f2, 'figura: as chamas tremulam');
  const confete = async (q) => { await p.evaluate(() => document.querySelectorAll('.jv-confete').forEach((x) => x.remove())); await p.fill('.jv-busca-ativa input', q); await p.press('.jv-busca-ativa input', 'Enter'); await p.waitForTimeout(150); return p.evaluate(() => !!document.querySelector('.jv-confete')); };
  ok(await confete('100'), 'busca: "100" solta confete');
  ok(!(await confete('fisica')) && !(await confete('1000')), 'busca: outra coisa não solta');
  ok(await p.evaluate(() => !/(digite|procure|busque)[^.]{0,30}100/i.test(document.body.innerText)), 'busca: a tela não anuncia o "100"');
  await p.route('**/*open-meteo*/**', (r) => r.abort()); await p.evaluate(() => { localStorage.removeItem('jarvis:comemora-10-ult'); JARVIS._ultEntrada = 0; JARVIS.ultimate.entra(false); }); await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('.ult-pular').click()); await p.waitForTimeout(3500);
  const ult = await p.evaluate(() => ({ fala: (document.querySelector('.ult-fala') || {}).textContent || '', fogos: !!document.querySelector('.ult .cm-fogos'), k: localStorage.getItem('jarvis:comemora-10-ult') }));
  ok(ult.fala.includes('centésima versão da alfa') && ult.fala.includes(`${V.total} versões`), 'Ultimate: a fala da comemoração → ' + ult.fala.slice(0, 120));
  ok(ult.fogos && ult.k === '1', 'Ultimate: fogos dourados e a marca de vista');
  ok(await p.evaluate(() => JARVIS.comemoraUlt(document.querySelector('.ult')) === null), 'Ultimate: só uma vez');
  await p.evaluate(() => JARVIS.ultimate.sai && JARVIS.ultimate.sai()); await c.close();
  ({ c, p } = await nova({ chaves: ['quimica', 'matematica', 'fisica', 'idiomas', 'config', 'jarvis'] })); await p.goto(RAIZ + '#/home'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !document.querySelector('.jv-ult-bt')), 'Ultimate: sem ADM, nada (nem o botão)');
  await c.close();

  ok(!erros.length, 'sem erros JS' + (erros.length ? ' → ' + erros.slice(0, 3).join(' | ') : ''));
  await b.close(); console.log(`\n${nok} ok, ${nfalha} falha(s)`); console.log(nfalha ? `FALHAS (${nfalha})` : 'TUDO OK'); process.exit(nfalha ? 1 : 0);
})();
