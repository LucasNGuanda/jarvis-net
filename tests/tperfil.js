/* α 8.3: perfis (assets/perfil.js). Testa criar, entrar, sair, trocar, as recusas, que a senha nunca é guardada,
   que só as chaves jarvis:perfis / jarvis:perfil / jarvis:perfil-convite mudam, o convite da primeira visita e o perfil ADM.
   A senha do perfil ADM NÃO está neste arquivo (o repositório é público): o teste de entrar como ADM com a senha certa só roda
   com JARVIS_SENHA_ADM=<senha> no ambiente; sem ela, o teste diz que pulou. Também confere os cartões e o menu das línguas da α 8.3.
   Uso: node tests/tperfil.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  const ls = () => p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const casa = async () => { await p.goto(RAIZ + '#/home'); await p.reload(); await p.waitForSelector('.jv-pf-bt'); await p.waitForTimeout(300); };
  const aberto = () => p.evaluate(() => !document.querySelector('.jv-pf-painel').hidden);
  const msg = () => p.evaluate(() => document.querySelector('.jv-pf-msg').textContent);
  const nomeBt = () => p.evaluate(() => document.querySelector('.jv-pf-nome').textContent);
  async function forma(modo, nome, s1, s2) {
    if (!(await aberto())) await p.click('.jv-pf-bt');
    if (await p.$(`.jv-pf-abas [data-m=${modo}]`)) await p.click(`.jv-pf-abas [data-m=${modo}]`);
    await p.fill('.jv-pf-form [name=nome]', nome); await p.fill('.jv-pf-form [name=senha]', s1);
    if (modo === 'criar') await p.fill('.jv-pf-form [name=senha2]', s2 === undefined ? s1 : s2);
    await p.click('.jv-pf-ok');
    await p.waitForFunction(() => !/…$/.test((document.querySelector('.jv-pf-msg') || {}).textContent || '') || document.querySelector('.jv-pf-painel').hidden, null, { timeout: 15000 });
    await p.waitForTimeout(150);
  }

  // 1. primeira visita (visitante, nada guardado): o painel abre sozinho, uma vez, em "Criar perfil"
  await p.goto(RAIZ + '#/home'); await p.evaluate(() => localStorage.clear()); await casa();
  const sem = ['fisica:tema', 'mat:x', 'jarvis:figura'];
  await p.evaluate((k) => k.forEach((x) => localStorage.setItem(x, 'semente')), sem);
  conf(await aberto(), 'primeira visita: o painel do perfil abre sozinho');
  conf(await p.evaluate(() => document.querySelector('.jv-pf-abas [data-m=criar]').getAttribute('aria-pressed') === 'true' && !!document.querySelector('[name=senha2]')), 'primeira visita: abre em "Criar perfil"');
  { const g = await p.evaluate(() => { const r = document.querySelector('.jv-pf-bt').getBoundingClientRect(); return { x: r.left, y: r.top }; }); conf(g.x < 40 && g.y < 40, 'o botão fica no canto de cima à esquerda', JSON.stringify(g)); }
  await p.mouse.click(900, 700); await p.waitForTimeout(150);
  conf(!(await aberto()), 'clicar fora fecha o painel');
  await casa(); conf(!(await aberto()), 'na segunda visita o painel não abre sozinho');
  conf((await nomeBt()) === 'Entrar', 'sem perfil, o botão diz "Entrar"');

  // 2. recusas ao criar
  await forma('criar', '', 'abcd'); conf((await msg()) === 'Escreva um nome.', 'nome vazio é recusado');
  conf(await p.evaluate(() => document.querySelector('[name=nome]').maxLength === 10), 'o campo do nome aceita no máximo 10 caracteres');
  conf(await p.evaluate(async () => (await JARVIS.perfil.criar('abcdefghijk', 'abcd')).erro === 'O nome pode ter no máximo 10 caracteres.'), 'nome de 11 caracteres é recusado também pelo código (não só pelo campo)');
  conf(await p.evaluate(async () => (await JARVIS.perfil.criar('😀😀😀😀😀😀😀😀😀😀', 'abcd')).ok === true && JARVIS.perfil.atual() === '😀😀😀😀😀😀😀😀😀😀'), '10 emojis contam como 10 caracteres (aceito)');
  await p.evaluate(() => { localStorage.removeItem('jarvis:perfis'); localStorage.removeItem('jarvis:perfil'); }); await casa();
  await forma('criar', 'Lu', 'abc'); conf((await msg()) === 'A senha precisa de pelo menos 4 caracteres.', 'senha curta é recusada');
  await forma('criar', 'Lu', 'abcd', 'abce'); conf((await msg()) === 'As duas senhas não são iguais.', 'senhas diferentes são recusadas');
  for (const n of ['ADM', 'adm', ' Adm ']) { await forma('criar', n, 'qualquer1'); conf((await msg()) === 'Já existe um perfil com esse nome.', `ninguém cria um perfil chamado "${n}"`); }
  conf(!(await p.evaluate(() => localStorage.getItem('jarvis:perfis'))), 'nada foi guardado depois das recusas');

  // 3. criar, a senha não fica guardada, e o resto do localStorage não muda
  const antes = await ls();
  await forma('criar', 'Maria', 'segredo9');
  conf(!(await aberto()) && (await nomeBt()) === 'Maria', 'criar "Maria": painel fecha e o botão mostra o nome', await nomeBt());
  conf(await p.evaluate(() => document.querySelector('.jv-pf-av').textContent === 'M'), 'a bolinha mostra a primeira letra');
  { const d = await ls(); const txt = JSON.stringify(d);
    conf(!txt.includes('segredo9'), 'a senha não aparece em lugar nenhum do localStorage');
    const L = JSON.parse(d['jarvis:perfis']); conf(L.length === 1 && L[0].n === 'Maria' && /^[0-9a-f]{32}$/.test(L[0].s) && /^[0-9a-f]{64}$/.test(L[0].h) && L[0].it === 150000, 'o perfil guarda nome, sal, resultado do PBKDF2 e as voltas', JSON.stringify(L));
    const mud = Object.keys(Object.assign({}, antes, d)).filter((k) => antes[k] !== d[k]).sort();
    conf(JSON.stringify(mud) === JSON.stringify(['jarvis:perfil', 'jarvis:perfis']), 'só jarvis:perfil e jarvis:perfis mudaram', JSON.stringify(mud));
    conf(sem.every((k) => d[k] === 'semente'), 'as outras chaves continuam iguais'); }
  // o mesmo resultado refeito à parte (sem o código do site) com a senha certa e com uma errada
  conf(await p.evaluate(async () => { const L = JSON.parse(localStorage.getItem('jarvis:perfis'))[0];
    const conta = async (s) => { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(s), 'PBKDF2', false, ['deriveBits']); const salt = new Uint8Array(L.s.match(/../g).map((x) => parseInt(x, 16)));
      return [...new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: L.it }, k, 256))].map((x) => x.toString(16).padStart(2, '0')).join(''); };
    return (await conta('segredo9')) === L.h && (await conta('segredo8')) !== L.h; }), 'o resultado guardado confere com a senha certa e não com uma errada (conta refeita à parte)');
  await p.click('.jv-pf-bt');
  conf(await p.evaluate(() => /Maria/.test(document.querySelector('.jv-pf-ola').textContent)), 'com perfil aberto, o painel mostra "Você está no perfil Maria"');

  // 4. persistência, sair, entrar, recusas ao entrar
  await casa(); conf((await nomeBt()) === 'Maria', 'depois de recarregar, continua no perfil Maria');
  await p.click('.jv-pf-bt'); await p.click('[data-a=sair]'); await p.waitForTimeout(100);
  conf((await nomeBt()) === 'Entrar' && !(await p.evaluate(() => localStorage.getItem('jarvis:perfil'))), 'sair: volta a "Entrar" e esquece o perfil aberto');
  conf(!!(await p.evaluate(() => localStorage.getItem('jarvis:perfis'))), 'sair não apaga o perfil');
  await forma('criar', 'maria', 'outra123'); conf((await msg()) === 'Já existe um perfil com esse nome.' && (await p.evaluate(() => JARVIS.perfil.nomes().length)) === 1, 'outro perfil "maria" (só muda a maiúscula) é recusado');
  await forma('entrar', 'Maria', 'errada1'); conf((await msg()) === 'Nome ou senha não conferem.' && (await nomeBt()) === 'Entrar', 'senha errada: recusada, sem dizer qual dos dois errou');
  await forma('entrar', 'Joao', 'segredo9'); conf((await msg()) === 'Nome ou senha não conferem.', 'nome que não existe: a mesma mensagem');
  conf(await p.evaluate(() => document.querySelector('[name=senha]').value === ''), 'depois de errar, o campo da senha é limpo');
  await forma('entrar', 'mARIA', 'segredo9'); conf((await nomeBt()) === 'Maria', 'entrar: o nome vale sem diferença de maiúsculas e volta como foi criado');
  await p.click('.jv-pf-bt'); await p.click('[data-a=trocar]'); await p.waitForTimeout(100);
  conf(await p.evaluate(() => !!document.querySelector('.jv-pf-form [name=nome]') && JARVIS.perfil.atual() === null), 'trocar de perfil: sai e mostra o formulário de entrar');
  await forma('criar', 'Pedro', 'pedro123'); conf((await nomeBt()) === 'Pedro' && (await p.evaluate(() => JARVIS.perfil.nomes().join(','))) === 'Maria,Pedro', 'criar um segundo perfil', await p.evaluate(() => JARVIS.perfil.nomes().join(',')));

  // 5. nome com HTML vira texto, nada roda
  await p.evaluate(() => { window.__x = 0; }); await p.click('.jv-pf-bt'); await p.click('[data-a=trocar]');
  await forma('criar', '<img src=x onerror=__x=1>', 'abcd1');
  conf(await p.evaluate(() => (JARVIS.perfil.atual() || '').length <= 10 && window.__x === 0 && !document.querySelector('.jv-pf-bt img')), 'nome com HTML: guardado só até 10 caracteres, mostrado como texto, nada roda');

  // 6. dado estragado na chave não quebra a página
  await p.evaluate(() => { localStorage.setItem('jarvis:perfis', '{quebrado'); localStorage.setItem('jarvis:perfil', 'Ninguem'); }); await casa();
  conf((await nomeBt()) === 'Entrar' && !!(await p.$('.jv-materias')), 'jarvis:perfis estragado: a tela inicial abre normal e o botão diz "Entrar"');

  // 7. perfil ADM: senha errada é recusada e não dá acesso
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); }); await casa();
  await forma('entrar', 'ADM', 'errada123');
  conf((await msg()) === 'Nome ou senha não conferem.' && !(await p.evaluate(() => localStorage.getItem('jarvis:acesso'))), 'ADM com a senha errada: recusado, sem acesso nenhum');
  const SENHA = process.env.JARVIS_SENHA_ADM;
  if (!SENHA) console.log('pulou: entrar como ADM com a senha certa (rode com JARVIS_SENHA_ADM=<senha>)');
  else {
    await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['fisica'] }))); await casa();
    await forma('entrar', 'adm', SENHA); await p.waitForTimeout(300);
    conf((await nomeBt()) === 'ADM', 'ADM com a senha certa: entra no perfil ADM');
    conf(await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:acesso')).chaves.join(',') === 'fisica,adm'), 'entrar no perfil ADM dá o acesso de ADM e mantém o que já havia');
    conf(await p.evaluate(() => !!document.querySelector('.anim-acesso')), 'roda a animação do ADM');
    await p.keyboard.press('Escape'); await p.waitForTimeout(800);
    conf(await p.evaluate(() => !document.querySelectorAll('.jv .trancado').length && document.querySelector('.jv-ver .jv-suf').textContent === '.ADM'), 'depois da animação: nada trancado e ".ADM" na versão');
    conf(!JSON.stringify(await ls()).includes(SENHA), 'a senha do ADM não fica guardada');
    await p.click('.jv-pf-bt'); await p.click('[data-a=sair]'); await p.waitForTimeout(100);
    conf(await p.evaluate(() => JSON.parse(localStorage.getItem('jarvis:acesso')).chaves.includes('adm')), 'sair do perfil ADM não tira o acesso (decisão registrada no CLAUDE.md)');
  }

  // 8. cartões sem texto embaixo e menu das línguas só com o que está liberado (α 8.3)
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['adm'] })); }); await casa();
  conf(await p.evaluate(() => !document.querySelector('.jv-materias .jv-desc') && [...document.querySelectorAll('.jv-materias .jv-mat')].every((c) => c.textContent.trim() === c.querySelector('.jv-nome').textContent.trim())), 'cartões da tela inicial: só o desenho e o nome, nada embaixo');
  conf((await p.evaluate(() => [...document.querySelectorAll('.jv-materias .jv-nome')].map((x) => x.textContent).join(','))) === 'Física,Química,Matemática,Línguas', 'os quatro cartões continuam', await p.evaluate(() => [...document.querySelectorAll('.jv-materias .jv-nome')].map((x) => x.textContent).join(',')));
  await p.evaluate(() => localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['idiomas', 'japones'] }))); await casa();
  conf((await p.evaluate(() => [...document.querySelectorAll('.jv-ling-item')].map((a) => a.dataset.lingua).join(','))) === 'russo,japones' && !(await p.$('.jv-ling-item.sem-acesso, .jv-ling-cad')), 'russo + japonês liberados: o menu mostra só os dois, sem trancados', await p.evaluate(() => [...document.querySelectorAll('.jv-ling-item')].map((a) => a.dataset.lingua).join(',')));

  conf(!erros.length, 'sem erros de JavaScript', erros.join(' | '));
  console.log(`\nFALHAS (${falhas})`); await b.close(); process.exit(falhas ? 1 : 0);
})();
