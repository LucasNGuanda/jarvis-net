/* α 8.6: aviso e tutorial do Japonês (pedido do autor). Toda entrada no Japonês mostra o aviso; Sim abre o tutorial e o aviso volta na
   próxima entrada; Não não abre e o aviso volta; Nunca mais não abre e não volta (nem depois de recarregar). Trocar de aba dentro do
   Japonês não conta como entrada. Quem não pode abrir o Japonês nunca vê o aviso. O aviso não cobre a página.
   Uso: node tests/ttutorialja.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0, n = 0; const conf = (c, m, x) => { n++; if (!c) { falhas++; console.log('FALHA ' + m + (x !== undefined ? ' → ' + x : '')); } };
(async () => {
  const b = await chromium.launch(); const erros = [];
  const nova = async (chaves) => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message));
    await p.addInitScript((ch) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !sessionStorage.getItem('semeado')) { sessionStorage.setItem('semeado', '1'); localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); if (ch.length) localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); } }, { once: true }), chaves);
    await p.goto(RAIZ + '#/home'); await p.waitForTimeout(500); return p; };
  const vai = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(900); };
  const tem = (p) => p.evaluate(() => !!document.querySelector('.tj-aviso'));
  const abertoTut = (p) => p.evaluate(() => !!document.querySelector('.tj-jan'));

  /* amigo: japonês, Jarvis e engrenagem */
  let p = await nova(['japones', 'jarvis', 'config']);
  conf(!(await tem(p)), 'na tela inicial não há aviso');
  await vai(p, '#/japones-kana');
  conf(await tem(p), 'ao entrar no Japonês, o aviso aparece');
  conf((await p.textContent('.tj-aviso p')) === 'Você quer ver o tutorial de como mexer na aba Japonês?', 'texto do aviso');
  conf(JSON.stringify(await p.$$eval('.tj-aviso [data-r]', (x) => x.map((b) => b.textContent))) === JSON.stringify(['Sim', 'Não', 'Nunca mais mostrar isso']), 'as três opções');
  { const r = await p.evaluate(() => { const a = document.querySelector('.tj-aviso').getBoundingClientRect(), e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return { dir: a.right > innerWidth - 40 && a.bottom > innerHeight - 40, livre: !e.closest('.tj-aviso') && !document.querySelector('.tj-fundo') }; });
    conf(r.dir && r.livre, 'o aviso fica no canto e não cobre a página', JSON.stringify(r)); }
  /* Não */
  await p.click('.tj-aviso [data-r=nao]');
  conf(!(await tem(p)) && !(await abertoTut(p)), 'Não: o aviso some e o tutorial não abre');
  await vai(p, '#/japones'); await vai(p, '#/japones-kanji');
  conf(!(await tem(p)), 'trocar de aba dentro do Japonês não mostra o aviso de novo');
  await vai(p, '#/home'); await vai(p, '#/japones');
  conf(await tem(p), 'Não: entrando de novo no Japonês, o aviso volta');
  /* Sim */
  await p.click('.tj-aviso [data-r=sim]');
  conf(!(await tem(p)) && (await abertoTut(p)), 'Sim: o tutorial abre');
  { const r = await p.evaluate(() => { const a = document.querySelector('.tj-anel'), t = document.querySelector('.topo .abas').getBoundingClientRect(), q = a.getBoundingClientRect(); return { vis: !a.hidden, cobre: q.left <= t.left && q.right >= t.right && q.top <= t.top && q.bottom >= t.bottom }; });
    conf(r.vis && r.cobre, 'passo 1: as abas do topo ficam marcadas na tela', JSON.stringify(r)); }
  const total = await p.evaluate(() => JARVIS.tutorialJa.PASSOS.length);
  conf(total >= 8, 'o tutorial tem os passos de tudo', total);
  const titulos = [];
  for (let i = 0; i < total; i++) { titulos.push(await p.textContent('#tj-t')); conf((await p.textContent('.tj-n')) === `${i + 1} de ${total}`, 'contador do passo ' + (i + 1)); if (i < total - 1) await p.click('.tj-jan [data-n="1"]'); }
  for (const t of ['Kana', 'Kanji', 'Exercícios', 'Modo foco', 'Modo simulado', 'Na tela inicial']) conf(titulos.includes(t), 'há o passo ' + t, titulos.join(' | '));
  { const txt = await p.evaluate(() => JARVIS.tutorialJa.PASSOS.map((x) => x.h).join(' ')); for (const w of ['Dica 1', 'Dica 2', '●', 'Favoritar', 'Notas', 'Marca-texto', 'Modo foco', 'Modo simulado', 'Bônus', 'Ctrl K', 'chefão']) conf(txt.includes(w), 'o tutorial fala de ' + w); }
  conf((await p.textContent('.tj-jan [data-n="1"]')) === 'Terminar', 'último passo: botão Terminar');
  await p.click('.tj-jan [data-n="-1"]'); conf((await p.textContent('.tj-n')) === `${total - 1} de ${total}`, 'Voltar volta um passo');
  await p.keyboard.press('ArrowRight'); await p.click('.tj-jan [data-n="1"]');
  conf(!(await abertoTut(p)), 'Terminar fecha o tutorial');
  await vai(p, '#/home'); await vai(p, '#/japones-leitura');
  conf(await tem(p), 'Sim: entrando de novo, o aviso volta');
  await p.click('.tj-aviso [data-r=sim]'); await p.keyboard.press('Escape');
  conf(!(await abertoTut(p)), 'Esc fecha o tutorial');
  /* sair do Japonês com o aviso aberto tira o aviso */
  await vai(p, '#/home'); await vai(p, '#/japones'); await vai(p, '#/home');
  conf(!(await tem(p)), 'saindo do Japonês, o aviso some');
  /* Nunca mais */
  await vai(p, '#/japones'); await p.click('.tj-aviso [data-r=nunca]');
  conf(!(await tem(p)) && !(await abertoTut(p)), 'Nunca mais: nada abre');
  conf((await p.evaluate(() => localStorage.getItem('jap:tutorial'))) === '"nunca"', 'Nunca mais fica salvo');
  await vai(p, '#/home'); await vai(p, '#/japones');
  conf(!(await tem(p)), 'Nunca mais: entrando de novo, o aviso não volta');
  await p.reload(); await p.waitForTimeout(1200);
  conf(!(await tem(p)), 'Nunca mais: nem depois de recarregar');
  conf(await p.evaluate(() => JARVIS.perfil.ehProg('jap:tutorial') && !JARVIS.perfil.ehProg('jap:voz')), 'o "nunca mais" é de cada perfil');
  await p.context().close();

  /* abrir o site direto numa página do Japonês também conta como entrada */
  p = await nova(['japones']); await p.goto(RAIZ + '#/japones/JG01'); await p.reload(); await p.waitForTimeout(1200);
  conf(await tem(p), 'abrindo o site direto no Japonês, o aviso aparece'); await p.context().close();
  /* sem o japonês: nunca */
  for (const ch of [['quimica'], ['matematica', 'russo'], []]) {
    p = await nova(ch); await vai(p, '#/japones-kana'); await vai(p, '#/home'); await vai(p, '#/japones');
    conf(!(await tem(p)), 'sem acesso ao Japonês (' + (ch.join(',') || 'visitante') + '): nenhum aviso'); await p.context().close();
  }
  /* ADM dos testes antigos: o tests/adm.js marca "nunca", para o aviso não ficar por cima deles */
  { const ctx = await b.newContext(); p = await ctx.newPage(); await require('./adm')(p); await p.goto(RAIZ + '#/japones'); await p.waitForTimeout(1200);
    conf(!(await tem(p)), 'testes antigos (adm.js): sem aviso'); await ctx.close(); }
  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nttutorialja: ${n - falhas} ok, ${falhas} falha(s)\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
