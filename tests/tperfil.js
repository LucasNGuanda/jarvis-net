/* Perfis (α 8.3 e α 8.4, assets/perfil.js): perfis FIXOS, só "Entrar" (não se cria perfil pela tela).
   As senhas reais NÃO estão neste arquivo (o repositório é público). O teste do mecanismo usa um perfil de teste posto na
   lista dentro da página (JARVIS.perfil.PERFIS), com a senha "teste-123" e as chaves dos amigos (japonês, Jarvis, engrenagem).
   Com JARVIS_SENHA_ADM=<senha> o teste também entra no ADM de verdade; com JARVIS_SENHAS_PERFIS="nome=senha;nome=senha"
   confere a senha de cada perfil dos amigos. Sem as variáveis, diz que pulou.
   Uso: node tests/tperfil.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
const AMIGOS = ['miranda', 'giovanni', 'enzo', 'beijocas', 'modene'];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  const ls = () => p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const casa = async () => { await p.goto(RAIZ + '#/home'); await p.reload(); await p.waitForSelector('.jv-pf-bt'); await p.waitForTimeout(300); };
  const aberto = () => p.evaluate(() => !document.querySelector('.jv-pf-painel').hidden);
  const msg = () => p.evaluate(() => document.querySelector('.jv-pf-msg').textContent);
  const nomeBt = () => p.evaluate(() => document.querySelector('.jv-pf-nome').textContent);
  const chaves = () => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('jarvis:acesso')).chaves.join(','); } catch (e) { return ''; } });
  const fechado = () => p.evaluate(() => /em constru|sem acesso/i.test(document.querySelector('#pagina').innerText));
  /* perfil de teste, só nesta página: mesmas chaves dos amigos */
  const poeTeste = () => p.evaluate(async () => {
    if (JARVIS.perfil.PERFIS.some((x) => x.n === 'Tester')) return;
    const s = '00112233445566778899aabbccddeeff', k = await crypto.subtle.importKey('raw', new TextEncoder().encode('teste-123'), 'PBKDF2', false, ['deriveBits']);
    const h = [...new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(s.match(/../g).map((x) => parseInt(x, 16))), iterations: 1000 }, k, 256))].map((x) => x.toString(16).padStart(2, '0')).join('');
    JARVIS.perfil.PERFIS.push({ n: 'Tester', s, h, it: 1000, chaves: JARVIS.perfil.PERFIS.find((x) => x.n === 'miranda').chaves });
  });
  async function entra(nome, senha) {
    if (!(await aberto())) await p.click('.jv-pf-bt');
    await p.fill('.jv-pf-form [name=nome]', nome); await p.fill('.jv-pf-form [name=senha]', senha); await p.click('.jv-pf-ok');
    await p.waitForFunction(() => document.querySelector('.jv-pf-painel').hidden || !/…$/.test(document.querySelector('.jv-pf-msg').textContent), null, { timeout: 15000 });
    await p.waitForTimeout(250);
  }

  // 1. primeira visita: o painel abre sozinho, uma vez, e só com "Entrar"
  await p.goto(RAIZ + '#/home'); await p.evaluate(() => localStorage.clear()); await casa();
  const sem = ['fisica:tema', 'mat:x', 'jarvis:figura'];
  await p.evaluate((k) => k.forEach((x) => localStorage.setItem(x, 'semente')), sem);
  conf(await aberto(), 'primeira visita: o painel do perfil abre sozinho');
  conf(await p.evaluate(() => !document.querySelector('.jv-pf-abas, [data-m=criar], [name=senha2]') && !/criar/i.test(document.querySelector('.jv-pf-painel').textContent) && document.querySelector('.jv-pf-ok').textContent === 'Entrar'), 'não existe opção de criar perfil: só "Entrar"');
  conf(await p.evaluate(() => !JARVIS.perfil.criar), 'nem pelo código dá para criar perfil');
  { const g = await p.evaluate(() => { const r = document.querySelector('.jv-pf-bt').getBoundingClientRect(); return { x: r.left, y: r.top }; }); conf(g.x < 40 && g.y < 40, 'o botão fica no canto de cima à esquerda', JSON.stringify(g)); }
  await p.mouse.click(900, 700); await p.waitForTimeout(150);
  conf(!(await aberto()), 'clicar fora fecha o painel');
  await casa(); conf(!(await aberto()), 'na segunda visita o painel não abre sozinho');
  conf((await nomeBt()) === 'Entrar', 'sem perfil, o botão diz "Entrar"');
  conf((await p.evaluate(() => JARVIS.perfil.nomes().join(','))) === 'ADM,' + AMIGOS.join(',') + ',maisa', 'os sete perfis cadastrados (o autor, os cinco amigos e a Maisa, 22/12/2026)', await p.evaluate(() => JARVIS.perfil.nomes().join(',')));
  conf(await p.evaluate(() => JARVIS.perfil.PERFIS.every((x) => Array.from(x.n).length <= 10 && /^[0-9a-f]{32}$/.test(x.s) && /^[0-9a-f]{64}$/.test(x.h) && x.it === 150000)), 'cada perfil: nome de até 10, sal, resultado do PBKDF2 e 150 000 voltas');
  conf(await p.evaluate(() => new Set(JARVIS.perfil.PERFIS.map((x) => x.s)).size === JARVIS.perfil.PERFIS.length), 'cada perfil tem um sal diferente');
  conf(await p.evaluate(() => JARVIS.perfil.PERFIS.filter((x) => x.n !== 'ADM' && x.n !== 'maisa').every((x) => x.chaves.join(',') === 'japones,jarvis,config' && !x.anim)), 'os amigos liberam só japonês, Jarvis e engrenagem, sem animação');
  conf(await p.evaluate(() => { const m = JARVIS.perfil.PERFIS.find((x) => x.n === 'maisa'); return !!m && !m.chaves.includes('adm') && !m.anim && m.chaves.length === 9; }), 'a Maisa libera os nove códigos avulsos, sem o ADM e sem animação');

  // 2. recusas
  await entra('', 'x'); conf((await msg()) === 'Nome ou senha não conferem.', 'nome vazio é recusado');
  await entra('miranda', 'errada'); conf((await msg()) === 'Nome ou senha não conferem.' && (await nomeBt()) === 'Entrar', 'senha errada: recusada, sem dizer qual dos dois errou');
  conf(await p.evaluate(() => document.querySelector('[name=senha]').value === ''), 'depois de errar, o campo da senha é limpo');
  await entra('ninguem', 'qualquer'); conf((await msg()) === 'Nome ou senha não conferem.', 'nome que não existe: a mesma mensagem');
  await entra('ADM', 'errada123'); conf((await msg()) === 'Nome ou senha não conferem.' && !(await chaves()), 'ADM com a senha errada: recusado, sem acesso nenhum');

  // 3. perfil de amigo (o de teste tem as mesmas chaves): sem animação, só japonês, Jarvis e engrenagem
  const antes = await ls();
  await poeTeste(); await entra('tester', '  teste-123 ');
  conf((await nomeBt()) === 'Tester' && !(await aberto()), 'entrar: o nome vale sem diferença de maiúsculas, a senha sem os espaços das pontas');
  conf(await p.evaluate(() => !document.querySelector('.anim-acesso')), 'nenhuma animação ao entrar');
  await p.waitForTimeout(1500); conf(await p.evaluate(() => !document.querySelector('.anim-acesso')), 'nenhuma animação depois de 1,5 s');
  conf((await chaves()) === 'japones,jarvis,config', 'o acesso guardado: japones, jarvis, config', await chaves());
  { const d = await ls(); const mud = Object.keys(Object.assign({}, antes, d)).filter((k) => antes[k] !== d[k]).sort();
    /* α 8.5: entrar também separa o progresso por perfil (jarvis:espaco*, cópia em jarvis:backup:antes-perfis; ver tests/tperfil2.js) */
    conf(JSON.stringify(mud.filter((k) => !/^jarvis:(espaco|backup:antes-perfis)/.test(k))) === JSON.stringify(['jarvis:acesso', 'jarvis:perfil']), 'só jarvis:acesso e jarvis:perfil mudaram (fora as chaves do progresso por perfil)', JSON.stringify(mud));
    conf(!JSON.stringify(d).includes('teste-123'), 'a senha não fica guardada'); conf(sem.every((k) => d[k] === 'semente'), 'as outras chaves continuam iguais'); }
  conf((await p.evaluate(() => [...document.querySelectorAll('.jv-materias .jv-mat')].filter((c) => !c.closest('.jv-mat-idioma')).map((c) => c.classList.contains('sem-acesso')).join(','))) === 'true,true,true', 'a tela foi refeita: Física, Química e Matemática trancadas');
  conf((await p.evaluate(() => [...document.querySelectorAll('.jv-ling-item')].map((a) => a.dataset.lingua).join(','))) === 'japones', 'no cartão Línguas, só o japonês', await p.evaluate(() => [...document.querySelectorAll('.jv-ling-item')].map((a) => a.dataset.lingua).join(',')));
  conf(await p.evaluate(() => { const i = document.querySelector('.jv-pergunta input'); return !!i && !i.disabled; }), 'o campo "Perguntar algo ao Jarvis" está liberado');
  conf(await p.evaluate(() => { const g = document.querySelector('.jv-engrenagem'); return !!g && !g.classList.contains('trancado'); }), 'a engrenagem de personalização está liberada');
  for (const [r, n] of [['#/japones-kana', 'aba Kana'], ['#/japones-kanji', 'aba Kanji'], ['#/japones', 'Gramática do japonês'], ['#/japones/JG01', 'tema JG01'], ['#/japones-leitura', 'Leitura do japonês']]) {
    await p.goto(RAIZ + r); await p.waitForTimeout(800); conf(!(await fechado()) && (await p.evaluate(() => document.querySelector('#pagina').innerText.length)) > 300, n + ' abre');
  }
  for (const [r, n] of [['#/A01', 'tema da Física'], ['#/russo', 'Russo'], ['#/alemao', 'Alemão'], ['#/quimica', 'Química'], ['#/matematica', 'Matemática']]) {
    await p.goto(RAIZ + r); await p.waitForTimeout(600); conf(await fechado(), n + ' continua fechado');
  }
  await casa(); await poeTeste(); await p.evaluate(() => JARVIS.home(document.getElementById('pagina'))); await p.waitForTimeout(200); /* o perfil de teste só existe na memória da página: é posto de novo depois de recarregar */
  conf((await nomeBt()) === 'Tester' && (await p.evaluate(() => localStorage.getItem('jarvis:perfil'))) === 'Tester', 'depois de recarregar, continua no perfil');
  await p.click('.jv-pf-bt'); await p.click('[data-a=sair]'); await p.waitForTimeout(100);
  conf((await nomeBt()) === 'Entrar' && !(await p.evaluate(() => localStorage.getItem('jarvis:perfil'))), 'sair: volta a "Entrar"');
  conf((await chaves()) === '' && (await p.evaluate(() => [...document.querySelectorAll('.jv-materias .jv-mat')].every((c) => c.classList.contains('sem-acesso')))), 'sair: o acesso inteiro some e tudo volta a trancar (pedido do autor, α 8.5)');
  conf((await p.evaluate(() => localStorage.getItem('fisica:tema'))) === 'semente', 'sair: o progresso de estudo fica');
  await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['japones'] }))); await poeTeste(); await entra('tester', 'teste-123'); conf((await chaves()) === 'japones,jarvis,config', 'entrar de novo não repete as chaves');
  await p.click('.jv-pf-bt'); await p.click('[data-a=trocar]'); await p.waitForTimeout(100);
  conf(await p.evaluate(() => !!document.querySelector('.jv-pf-form [name=nome]') && !document.querySelector('.jv-pf-painel').hidden && JARVIS.perfil.atual() === null), 'trocar de perfil: sai e mostra o formulário de entrar');
  conf((await chaves()) === '', 'trocar de perfil também volta a visitante');

  // 4. dado estranho em jarvis:perfil e a lista antiga jarvis:perfis não abrem perfil nenhum
  await p.evaluate(() => { localStorage.setItem('jarvis:perfil', 'Ninguem'); localStorage.setItem('jarvis:perfis', '[{"n":"Maria"}]'); }); await casa();
  conf((await nomeBt()) === 'Entrar' && !!(await p.$('.jv-materias')), 'perfil desconhecido: a tela abre normal e o botão diz "Entrar"');
  conf((await p.evaluate(() => localStorage.getItem('jarvis:perfis'))) === '[{"n":"Maria"}]', 'a lista antiga jarvis:perfis fica como estava');

  // 5. senhas reais, só com as variáveis de ambiente
  const SENHA = process.env.JARVIS_SENHA_ADM;
  if (!SENHA) console.log('pulou: entrar como ADM com a senha certa (rode com JARVIS_SENHA_ADM=<senha>)');
  else {
    await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['fisica'] }))); await casa();
    await entra('adm', SENHA); await p.waitForTimeout(300);
    conf((await nomeBt()) === 'ADM', 'ADM com a senha certa: entra no perfil ADM');
    conf((await chaves()) === 'fisica,adm', 'o perfil ADM dá o acesso de ADM e mantém o que já havia', await chaves());
    conf(await p.evaluate(() => !!document.querySelector('.anim-acesso')), 'o ADM tem a animação');
    await p.keyboard.press('Escape'); await p.waitForTimeout(800);
    conf(await p.evaluate(() => !document.querySelectorAll('.jv .trancado').length), 'depois da animação: nada trancado');
    conf(!JSON.stringify(await ls()).includes(SENHA), 'a senha do ADM não fica guardada');
    await p.click('.jv-pf-bt'); await p.click('[data-a=sair]'); await p.waitForTimeout(200);
    conf((await chaves()) === '', 'sair do perfil ADM também volta a visitante');
  }
  const AM = process.env.JARVIS_SENHAS_PERFIS;
  if (!AM) console.log('pulou: senhas dos perfis dos amigos (rode com JARVIS_SENHAS_PERFIS="nome=senha;…")');
  else for (const par of AM.split(';').filter(Boolean)) {
    const i = par.indexOf('='), n = par.slice(0, i), s = par.slice(i + 1);
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); }); await casa();
    await entra(n, s);
    conf((await nomeBt()) === n && (await chaves()) === (n === 'maisa' ? 'fisica,matematica,quimica,idiomas,config,alemao,sanscrito,japones,jarvis' : 'japones,jarvis,config') && !(await p.$('.anim-acesso')), `perfil ${n}: entra com a senha, libera ${n === 'maisa' ? 'os nove códigos avulsos' : 'japonês, Jarvis e engrenagem'}, sem animação`, (await nomeBt()) + ' ' + (await chaves()));
    await p.click('.jv-pf-bt'); await p.click('[data-a=sair]');
    await entra(n, s + 'x'); conf((await nomeBt()) === 'Entrar', `perfil ${n}: com outra senha, recusado`);
  }

  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
