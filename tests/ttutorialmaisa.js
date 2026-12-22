/* 22/12/2026: perfil e tutorial da Maisa (pedido do autor). O perfil libera tudo o que os códigos avulsos liberam, mas não é o ADM
   (os exclusivos do ADM continuam fechados). O tutorial abre ao entrar e a cada visita do perfil dela; anda pelos lugares (ábaco,
   alemão, personalização); nos passos que pedem uma ação, o Próximo só acende depois da ação (ou de "Fazer por mim"); no fim pergunta
   "Você quer ver este tutorial novamente?": Sim = volta a cada visita; Não = nunca mais. Fechar no × não conta como resposta.
   A senha de verdade não está aqui: com JARVIS_SENHAS_PERFIS="maisa=…" o teste também entra pelo painel.
   Uso: node tests/ttutorialmaisa.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
const TUDO = ['fisica', 'matematica', 'quimica', 'idiomas', 'config', 'alemao', 'sanscrito', 'japones', 'jarvis'];
let falhas = 0, n = 0; const conf = (c, m, x) => { n++; if (!c) { falhas++; console.log('FALHA ' + m + (x !== undefined ? ' → ' + x : '')); } };
(async () => {
  const b = await chromium.launch(); const erros = [];
  const contexto = async (semente) => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript((s) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !localStorage.getItem('semeado')) { localStorage.setItem('semeado', '1'); Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, v)); } }), semente);
    return ctx; };
  const pagina = async (ctx, h) => { const p = await ctx.newPage(); p.on('pageerror', (e) => erros.push(e.message)); await p.goto(RAIZ + (h || '#/home')); await p.waitForTimeout(1800); return p; };
  const DELA = { 'jarvis:acesso': JSON.stringify({ chaves: TUDO }), 'jarvis:perfil': 'maisa', 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') };
  const aberto = (p) => p.evaluate(() => !!document.querySelector('.tj-maisa .tj-jan'));
  const pronto = (p) => p.waitForFunction(() => window.JARVIS._tutorialMaisa && window.JARVIS._tutorialMaisa.pronto(), null, { timeout: 15000 });

  /* ---------- perfil: tudo menos os exclusivos do ADM ---------- */
  let ctx = await contexto(DELA), p = await pagina(ctx);
  const ac = await p.evaluate(() => { const A = window.ACESSO; return { mats: ['fisica', 'matematica', 'quimica', 'russo', 'alemao', 'sanscrito', 'japones', 'abaco'].map((m) => A.materia(m)), buraco: A.figura ? A.figura('buraconegro') : null, adm: A.nivel ? A.nivel() : null, perfil: window.JARVIS.perfil.PERFIS.find((x) => x.n === 'maisa') }; });
  conf(ac.mats.every(Boolean), 'Maisa: todas as matérias abrem (com o ábaco)', JSON.stringify(ac.mats));
  conf(ac.buraco === false, 'Maisa não é ADM: a figura do buraco negro continua fechada', ac.buraco);
  conf(ac.perfil && JSON.stringify(ac.perfil.chaves) === JSON.stringify(TUDO) && !ac.perfil.chaves.includes('adm') && !ac.perfil.anim && /^[0-9a-f]{64}$/.test(ac.perfil.h), 'perfil "maisa": as chaves avulsas, sem "adm", sem animação, só o resultado da senha', JSON.stringify(ac.perfil));
  conf(await p.evaluate(() => !/maisa/i.test(JSON.stringify(window.JARVIS.perfil.PERFIS.map((x) => x.n === 'maisa' ? '' : x.n)))), 'nome único');

  /* ---------- abre sozinho e anda por tudo ---------- */
  conf(await aberto(p), 'a primeira visita do perfil dela abre o tutorial sozinho');
  const T = await p.evaluate(() => window.JARVIS.tutorialMaisa.PASSOS.map((s) => ({ t: s.t, sel: s.sel || null, rota: s.rota || null, espera: !!s.espera, faz: !!s.faz, esc: s.escolha ? s.escolha.map((e) => e.rot) : null })));
  conf(T.length >= 25, 'tutorial com pelo menos 25 passos', T.length);
  const rotas = T.map((s) => s.rota).join(' ');
  conf(/#\/abaco-livre/.test(rotas) && /#\/abaco-contas/.test(rotas) && /#\/alemao\/DG01/.test(rotas) && /#\/alemao-leitura/.test(rotas) && T.some((s) => s.sel === '.ap-sec'), 'passa pelo ábaco, pelo alemão (lição e leitura) e pela aparência do site');
  for (let k = 0; k < T.length; k++) {
    const S = T[k]; await pronto(p); await p.waitForTimeout(450); /* a animação de troca do cartão */
    const r = await p.evaluate((sel) => { const c = window.JARVIS._tutorialMaisa, a = c.alvo(), j = document.querySelector('.tj-jan').getBoundingClientRect(), nx = document.querySelector('.tj-bts [data-n="1"]');
      const q = a && a.getBoundingClientRect(); return { passo: c.passo(), hash: location.hash, achou: !!a && a.matches(sel), visivel: !!q && q.bottom > 0 && q.top < innerHeight, dentro: j.left >= 0 && j.top >= 0 && j.right <= innerWidth && j.bottom <= innerHeight, desl: nx ? nx.disabled : null, titulo: document.querySelector('#tj-t').textContent }; }, S.sel || '*');
    conf(r.passo === k && r.titulo === S.t, `passo ${k + 1}: é o passo certo`, JSON.stringify(r));
    if (S.rota) conf(r.hash === S.rota, `passo ${k + 1} (${S.t}): foi para ${S.rota}`, r.hash);
    if (S.sel) conf(r.achou, `passo ${k + 1} (${S.t}): acendeu ${S.sel}`);
    if (S.sel) conf(r.visivel, `passo ${k + 1} (${S.t}): o lugar aceso está na tela`);
    conf(r.dentro, `passo ${k + 1} (${S.t}): o cartão cabe na tela`);
    if (S.esc) { conf(JSON.stringify(S.esc) === JSON.stringify(['Sim', 'Não']) && /Você quer ver este tutorial novamente\?/.test(await p.textContent('.tj-txt')), 'último passo: a pergunta com Sim e Não'); break; }
    if (S.espera) {
      conf(r.desl === true && !(await p.evaluate(() => document.querySelector('.tj-faz').hidden)), `passo ${k + 1} (${S.t}): Próximo apagado até fazer, com "Fazer por mim"`, JSON.stringify(r));
      if (S.sel === '.ab-sw') await p.click('.ab-sw'); /* de verdade, como ela faria */
      else if (S.sel === '.jv-engrenagem') await p.click('.jv-engrenagem');
      else await p.click('.tj-faz [data-faz]');
      await p.waitForTimeout(500);
      conf(await p.evaluate(() => !document.querySelector('.tj-bts [data-n="1"]').disabled), `passo ${k + 1} (${S.t}): depois de fazer, o Próximo acende`);
    }
    await p.click('.tj-bts [data-n="1"]');
  }
  conf(await p.evaluate(() => window.JARVIS.abacoLigado()), 'o clique no interruptor ligou o ábaco de verdade');
  /* Não = nunca mais */
  await p.click('.tj-bts [data-esc="1"]'); await p.waitForTimeout(200);
  conf(!(await aberto(p)) && (await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:tutorial-maisa')))) === 'nunca', 'Não: fecha e grava "nunca"');
  let p2 = await ctx.newPage(); p2.on('pageerror', (e) => erros.push(e.message)); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(1800);
  conf(!(await aberto(p2)), 'depois de Não, uma visita nova não mostra o tutorial');
  await ctx.close();

  /* Sim = a cada visita (uma vez por visita) */
  ctx = await contexto(DELA); p = await pagina(ctx); await pronto(p);
  /* pular de longe (da tela inicial para o meio de uma lição comprida) ainda deixa o lugar aceso na tela */
  { const k = T.findIndex((s) => s.sel === '.ex .alts'); await p.evaluate((k) => window.JARVIS._tutorialMaisa.poe(k), k); await pronto(p); await p.waitForTimeout(300);
    conf(await p.evaluate(() => { const q = window.JARVIS._tutorialMaisa.alvo().getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; }), 'pulando de longe para o exercício do alemão, o lugar aceso aparece na tela'); }
  await p.evaluate(() => window.JARVIS._tutorialMaisa.poe(window.JARVIS._tutorialMaisa.total - 1)); await pronto(p);
  await p.click('.tj-bts [data-esc="0"]'); await p.waitForTimeout(200);
  conf((await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:tutorial-maisa')))) === 'sempre' && !(await aberto(p)), 'Sim: fecha e grava "sempre"');
  await p.evaluate(() => { location.hash = '#/alemao'; }); await p.waitForTimeout(600); await p.evaluate(() => { location.hash = '#/home'; }); await p.waitForTimeout(1200);
  conf(!(await aberto(p)), 'na mesma visita, andar pelo site não abre de novo');
  p2 = await ctx.newPage(); p2.on('pageerror', (e) => erros.push(e.message)); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(1800);
  conf(await aberto(p2), 'depois de Sim, a visita seguinte mostra o tutorial de novo');
  /* × no meio não é resposta */
  await p2.click('.tj-x'); await p2.waitForTimeout(200);
  conf(!(await aberto(p2)) && (await p2.evaluate(() => JSON.parse(localStorage.getItem('jarvis:tutorial-maisa')))) === 'sempre', 'fechar no × não muda a resposta');
  await ctx.close();

  /* × sem nunca ter respondido: volta na próxima visita */
  ctx = await contexto(DELA); p = await pagina(ctx); await pronto(p); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  conf(!(await aberto(p)) && (await p.evaluate(() => localStorage.getItem('jarvis:tutorial-maisa'))) === null, 'Esc fecha sem gravar resposta');
  p2 = await ctx.newPage(); await p2.goto(RAIZ + '#/home'); await p2.waitForTimeout(1800);
  conf(await aberto(p2), 'sem resposta, a visita seguinte mostra de novo');
  await ctx.close();

  /* outro perfil e visitante: nada */
  ctx = await contexto({ 'jarvis:acesso': JSON.stringify({ chaves: ['japones', 'jarvis', 'config'] }), 'jarvis:perfil': 'enzo', 'jarvis:perfil-convite': '1', 'jap:tutorial': JSON.stringify('nunca') }); p = await pagina(ctx);
  conf(!(await aberto(p)), 'outro perfil não vê o tutorial da Maisa'); await ctx.close();
  ctx = await contexto({ 'jarvis:perfil-convite': '1' }); p = await pagina(ctx);
  conf(!(await aberto(p)), 'visitante não vê o tutorial da Maisa');
  /* ao entrar no perfil dela, abre na hora */
  await p.evaluate(() => { localStorage.setItem('jarvis:perfil', 'maisa'); window.dispatchEvent(new CustomEvent('jarvis-perfil', { detail: { nome: 'maisa' } })); }); await p.waitForTimeout(1500);
  conf(await aberto(p), 'entrar no perfil dela abre o tutorial na hora'); await ctx.close();

  /* senha de verdade só pelo ambiente */
  const sen = (process.env.JARVIS_SENHAS_PERFIS || '').split(';').map((x) => x.split('=')).find((x) => x[0] === 'maisa');
  if (sen) { ctx = await contexto({ 'jarvis:perfil-convite': '1' }); p = await pagina(ctx);
    const r = await p.evaluate(async (s) => window.JARVIS.perfil.entrar('Maisa', s), sen.slice(1).join('='));
    conf(r.ok && r.nome === 'maisa' && !r.anim, 'a senha da Maisa entra (sem animação)', JSON.stringify(r));
    const r2 = await p.evaluate(async () => window.JARVIS.perfil.entrar('maisa', 'errada'));
    conf(!r2.ok, 'senha errada não entra'); await ctx.close();
  } else console.log('(sem JARVIS_SENHAS_PERFIS com maisa: a senha de verdade não foi testada)');

  conf(erros.length === 0, 'sem erros na página', erros.join(' | '));
  await b.close();
  console.log(`ttutorialmaisa: ${n - falhas} ok, ${falhas} falha(s)`); process.exit(falhas ? 1 : 0);
})();
