/* α 8.5: ideias 4, 9, 10, 11 e 12 (e o mapa de erros, 18) do perfil.
   Usa dois perfis de teste postos na lista dentro da página (senhas de teste, não as de verdade).
   Confere: saudação pela hora; desenho e cor do perfil salvos e mostrados; progresso separado por perfil (troca sem perder nada,
   cópia de segurança, primeira entrada herda o que havia, configurações comuns, sem espaço não troca); página #/perfil com os
   números contados na hora e o mapa de erros (erro com ● é "mais grave", acerto com X ou / é "ponto frágil").
   Uso: node tests/tperfil2.js */
const { chromium } = require('playwright');
const RAIZ = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
let falhas = 0; const conf = (c, m, x) => { console.log((c ? 'ok   ' : 'FALHA ') + m + (x !== undefined && !c ? ' → ' + x : '')); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  const casa = async () => { await p.goto(RAIZ + '#/home'); await p.reload(); await p.waitForSelector('.jv-pf-bt'); await p.waitForTimeout(250); };
  const poeTestes = () => p.evaluate(async () => {
    for (const [n, sen] of [['Ana', 'senha-ana'], ['Beto', 'senha-beto']]) {
      if (JARVIS.perfil.PERFIS.some((x) => x.n === n)) continue;
      const s = (n === 'Ana' ? 'aa' : 'bb').repeat(16), k = await crypto.subtle.importKey('raw', new TextEncoder().encode(sen), 'PBKDF2', false, ['deriveBits']);
      const h = [...new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(s.match(/../g).map((x) => parseInt(x, 16))), iterations: 1000 }, k, 256))].map((x) => x.toString(16).padStart(2, '0')).join('');
      JARVIS.perfil.PERFIS.push({ n, s, h, it: 1000, chaves: ['japones', 'jarvis', 'config'] });
    }
  });
  const entra = async (n, s) => { await poeTestes(); const r = await p.evaluate(([n, s]) => JARVIS.perfil.entrar(n, s), [n, s]); await p.evaluate(() => JARVIS.home(document.getElementById('pagina'))); await p.waitForTimeout(150); return r; };
  const sai = async () => { await p.evaluate(() => JARVIS.perfil.sair()); };
  const get = (k) => p.evaluate((k) => localStorage.getItem(k), k);

  await p.goto(RAIZ + '#/home'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); }); await casa();

  // saudação (4)
  conf(await p.evaluate(() => [5, 11, 12, 17, 18, 23, 0, 4].map((h) => JARVIS.perfil.saudacao(new Date(2026, 0, 1, h))).join('|')) === 'Bom dia|Bom dia|Boa tarde|Boa tarde|Boa noite|Boa noite|Boa noite|Boa noite', 'saudação: bom dia de 5 a 11 h, boa tarde de 12 a 17 h, boa noite no resto');
  conf(await p.evaluate(() => !document.querySelector('.jv-ola')), 'sem perfil, a tela inicial não tem saudação');

  // progresso do navegador antes de qualquer perfil
  await p.evaluate(() => { localStorage.setItem('mat:feitos', JSON.stringify({ MB01: 1, MB02: 2 })); localStorage.setItem('mat:marca:MB01-1', '"●"'); localStorage.setItem('mat:resultado:MB01-1', JSON.stringify({ r: 'errado', dada: 'B' })); localStorage.setItem('jarvis:dias', JSON.stringify({ '2026-12-01': { a: 1 } })); localStorage.setItem('fisica:tema', '"claro"'); });
  let r = await entra('ana', 'senha-ana');
  conf(r.ok, 'Ana entra');
  conf(await p.evaluate(() => /^(Bom dia|Boa tarde|Boa noite), Ana\.$/.test((document.querySelector('.jv-ola') || {}).textContent || '')), 'com perfil, a tela inicial diz "Bom dia/Boa tarde/Boa noite, Ana."');
  conf((await get('mat:feitos')) === JSON.stringify({ MB01: 1, MB02: 2 }), 'primeira entrada de um perfil: herda o progresso que já estava no navegador');
  conf((await get('jarvis:espaco-dono')) === 'ana', 'o dono do progresso nas chaves é a Ana');
  conf((await get('jarvis:espaco:~visitante')) === '{}', 'o visitante fica com um espaço vazio (não abria nada mesmo)');
  await p.evaluate(() => localStorage.setItem('mat:feitos', JSON.stringify({ MB01: 1, MB02: 2, MB03: 3 })));
  await sai();
  conf((await get('mat:feitos')) === null && (await get('jarvis:dias')) === null && (await get('mat:marca:MB01-1')) === null, 'ao sair, o progresso da Ana sai das chaves');
  conf((await get('fisica:tema')) === '"claro"', 'a configuração (tema claro) é comum a todos e continua');
  conf(JSON.parse(await get('jarvis:espaco:ana'))['mat:feitos'] === JSON.stringify({ MB01: 1, MB02: 2, MB03: 3 }), 'o progresso da Ana fica guardado em jarvis:espaco:ana');
  const bk = JSON.parse(await get('jarvis:backup:antes-perfis') || '{}');
  conf(bk['mat:feitos'] === JSON.stringify({ MB01: 1, MB02: 2 }) && bk['jarvis:dias'], 'cópia de segurança do progresso de antes da primeira troca');

  r = await entra('beto', 'senha-beto');
  conf(r.ok && (await get('mat:feitos')) === null, 'Beto entra com o progresso vazio (não herda o da Ana)');
  await p.evaluate(() => localStorage.setItem('qui:feitos', JSON.stringify({ A01: 9 })));
  await sai(); r = await entra('ana', 'senha-ana');
  conf((await get('mat:feitos')) === JSON.stringify({ MB01: 1, MB02: 2, MB03: 3 }) && (await get('qui:feitos')) === null, 'Ana volta e reencontra o progresso dela, sem o do Beto');
  conf((await get('jarvis:espaco:ana')) === null, 'o espaço guardado da Ana some quando ele volta para as chaves');
  conf(JSON.parse(await get('jarvis:espaco:beto'))['qui:feitos'] === JSON.stringify({ A01: 9 }), 'o do Beto ficou guardado');
  conf(JSON.parse(await get('jarvis:backup:antes-perfis'))['mat:feitos'] === JSON.stringify({ MB01: 1, MB02: 2 }), 'a cópia de segurança não é trocada depois da primeira');
  conf(await p.evaluate(() => JARVIS.perfil.ehProg('mat:ultimo:mat') && JARVIS.perfil.ehProg('rus:chefao:RG01') && !JARVIS.perfil.ehProg('fisica:tema') && !JARVIS.perfil.ehProg('rus:voz') && !JARVIS.perfil.ehProg('mat:graficos') && !JARVIS.perfil.ehProg('jarvis:acesso')), 'progresso = feitos, último, marcas, resultados, chefões e dias; voz, gráficos, tema e acesso não');

  // sem espaço: não troca e não apaga
  await p.evaluate(() => { const o = Storage.prototype.setItem; window.__o = o; Storage.prototype.setItem = function (k, v) { if (String(k).startsWith('jarvis:espaco:')) throw new Error('cheio'); return o.call(this, k, v); }; });
  await sai();
  conf((await get('mat:feitos')) === JSON.stringify({ MB01: 1, MB02: 2, MB03: 3 }), 'se não der para guardar a cópia do espaço, nada é apagado');
  await p.evaluate(() => { Storage.prototype.setItem = window.__o; });
  await p.evaluate(() => localStorage.setItem('jarvis:espaco-dono', 'ana')); /* volta ao estado de Ana dona */

  // desenho e cor (9, 10)
  await p.evaluate(() => localStorage.setItem('jarvis:perfil', 'Ana')); await casa(); await poeTestes();
  await p.evaluate(() => JARVIS.home(document.getElementById('pagina'))); await p.waitForTimeout(150);
  await p.click('.jv-pf-bt'); await p.waitForTimeout(100);
  conf(await p.evaluate(() => document.querySelectorAll('.jv-pf-avop').length === Object.keys(JARVIS.perfil.AVATARES).length && document.querySelectorAll('.jv-pf-cor').length === JARVIS.perfil.CORES.length), 'o painel mostra os desenhos e as cores para escolher');
  await p.click('.jv-pf-avop[data-av=torii]'); await p.click('.jv-pf-cor[data-cor="--mJA"]');
  conf(JSON.parse(await get('jarvis:perfil-visual')).ana.av === 'torii' && JSON.parse(await get('jarvis:perfil-visual')).ana.cor === '--mJA', 'desenho e cor ficam salvos em jarvis:perfil-visual');
  conf(await p.evaluate(() => { const a = document.querySelector('.jv-pf-av'); return !!a.querySelector('svg') && a.style.getPropertyValue('--pf') === 'var(--mJA)'; }), 'o botão do perfil mostra o desenho na cor escolhida');
  conf(await p.evaluate(() => document.querySelector('.jv-pf-avop[data-av=torii]').getAttribute('aria-pressed') === 'true'), 'a escolha aparece marcada');
  await p.click('.jv-pf-avop[data-av=letra]');
  conf(await p.evaluate(() => document.querySelector('.jv-pf-av').textContent === 'A'), 'com "letra", volta a primeira letra do nome');
  conf(await p.evaluate(() => JARVIS.perfil.visual('Beto').av === 'letra' && JARVIS.perfil.visual('Beto').cor === '--acc'), 'cada perfil tem o seu (o do Beto continua o padrão)');
  await p.evaluate(() => localStorage.setItem('jarvis:perfil-visual', '{lixo'));
  conf(await p.evaluate(() => JARVIS.perfil.visual('Ana').av === 'letra'), 'dado estragado não quebra: volta ao padrão');

  // página do perfil (12) e mapa de erros (18)
  await p.evaluate(() => {
    const s = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    s('mat:resultado:MB01-2', { r: 'certo' }); s('mat:marca:MB01-2', 'X');
    s('mat:resultado:MB02-1', { r: 'errado' }); s('mat:marca:MB02-1', '●');
    s('mat:resultado:MB02-3', { r: 'errado' }); s('mat:resultado:MB02-4', { r: 'certo' }); s('mat:marca:MB02-4', '●');
    s('jap:resultado:JG01-1', { r: 'certo' }); s('jap:marca:JG01-1', '/'); s('jap:vencido:JG01', true);
    s('jarvis:dias', { '2026-12-01': { a: 1 }, '2026-12-02': { m: 1 } });
    /* α 8.6: a página só mostra o que o acesso abre. Com matemática e japonês, o progresso de química (semeado aqui) não pode aparecer nem contar */
    s('jarvis:acesso', { chaves: ['matematica', 'japones'] });
    s('qui:resultado:A01-1', { r: 'errado' }); s('qui:marca:A01-1', '●'); s('qui:feitos', { A01: 1 }); s('qui:favoritos', { A02: 1 });
  });
  await p.goto(RAIZ + '#/perfil'); await p.waitForSelector('.pp.pronto'); await p.waitForTimeout(900);
  conf(await p.evaluate(() => !/Química/.test(document.querySelector('#pagina').innerText)), 'matéria trancada (Química) não aparece na página do perfil');
  const num = await p.evaluate(() => [...document.querySelectorAll('.pp-num b')].map((b) => b.textContent).join(','));
  /* feitos: MB01..03 = 3; tentados: MB01-1, MB01-2, MB02-1, MB02-3, MB02-4, JG01-1 = 6; certos 3 → 50%; chefões 1; dias 2 */
  conf(num === '3,6,50,1,2,0', 'números do perfil contados na hora (3 feitos, 6 tentados, 50%, 1 chefão, 2 dias, 0 min de foco)', num);
  conf(await p.evaluate(() => document.querySelector('.pp-nome').textContent === 'Ana'), 'a página mostra o nome do perfil');
  const mats = await p.evaluate(() => [...document.querySelectorAll('.pp-mat b')].map((b) => b.textContent).join(','));
  conf(mats === 'Matemática,Japonês', 'só as matérias com progresso aparecem', mats);
  const cel = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.pp-cel')].map((c) => [c.dataset.k + c.dataset.r, c.querySelector('b').textContent + (c.classList.contains('grave') ? 'G' : c.classList.contains('fragil') ? 'F' : '')])));
  conf(cel['●errado'] === '2G' && cel['●certo'] === '1' && cel['Xcerto'] === '1F' && cel['/certo'] === '1F' && cel['semerrado'] === '1', 'mapa de erros: ● errado = 2 (mais grave), X e / certos = ponto frágil, 1 erro sem marca', JSON.stringify(cel));
  const er = await p.evaluate(() => [...document.querySelectorAll('.pp-erros li')].map((l) => l.textContent).join(' | '));
  conf(/^.*MB02|Fatora/.test(er) && /2 erros/.test(er.split(' | ')[0]) && er.split(' | ').length === 2, 'onde mais errou: o tema com 2 erros vem primeiro, com o nome do tema', er);
  conf(await p.evaluate(() => [...document.querySelectorAll('.pp-erros a')].every((a) => /^#\/matematica\/MB0[12]$/.test(a.getAttribute('href')))), 'cada tema da lista leva ao tema');
  conf(await p.evaluate(() => /Nenhum favorito/.test(document.querySelector('.pp').textContent)), 'sem favorito nem nota, a página diz isso');
  await p.evaluate(() => { localStorage.setItem('mat:favoritos', JSON.stringify({ MB02: 1 })); localStorage.setItem('jap:nota:JG01', JSON.stringify('rever <i>ん</i> antes de か')); });
  await p.goto(RAIZ + '#/home'); await p.goto(RAIZ + '#/perfil'); await p.waitForSelector('.pp.pronto'); await p.waitForTimeout(300);
  { const fv = await p.evaluate(() => [...document.querySelectorAll('.pp-favs li')].map((l) => l.textContent)); conf(fv.length === 2 && fv.some((t) => /^★ /.test(t) && /Matemática/.test(t)) && fv.some((t) => /Japonês/.test(t) && t.includes('rever <i>ん</i> antes de か')), 'favoritos e notas aparecem, com o começo da nota como texto', JSON.stringify(fv)); }
  await p.evaluate(() => { localStorage.setItem('mat:resultado:MB09-1', '<img src=x onerror=window.__x=1>'); localStorage.setItem('mat:feitos', '{lixo'); });
  await p.goto(RAIZ + '#/home'); await p.goto(RAIZ + '#/perfil'); await p.waitForSelector('.pp.pronto'); await p.waitForTimeout(300);
  conf(await p.evaluate(() => !window.__x && !!document.querySelector('.pp-num')), 'dado estragado não quebra a página nem vira HTML');
  await p.evaluate(() => { localStorage.removeItem('jarvis:perfil'); for (const k of Object.keys(localStorage)) if (/^(mat|jap|qui):/.test(k) || k === 'jarvis:dias') localStorage.removeItem(k); });
  await p.goto(RAIZ + '#/home'); await p.goto(RAIZ + '#/perfil'); await p.waitForSelector('.pp.pronto'); await p.waitForTimeout(300);
  conf(await p.evaluate(() => document.querySelector('.pp-nome').textContent === 'Visitante' && !!document.querySelector('.pp-vazio')), 'sem perfil e sem progresso: "Visitante" e o aviso de que ainda não há nada');
  await p.emulateMedia({ reducedMotion: 'reduce' }); await p.goto(RAIZ + '#/home'); await p.goto(RAIZ + '#/perfil'); await p.waitForSelector('.pp');
  conf(await p.evaluate(() => getComputedStyle(document.querySelector('.pp')).opacity === '1'), 'com "reduzir movimento", a página aparece pronta');
  // quem já estava em perfil antes da α 8.5: vira dono, e o próximo perfil não herda o progresso dele
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jarvis:perfil', 'miranda'); localStorage.setItem('mat:feitos', '{"MB05":1}'); });
  await casa();
  conf((await get('jarvis:espaco-dono')) === 'miranda', 'perfil aberto de antes da mudança: vira dono do progresso nas chaves');
  await sai(); r = await entra('beto', 'senha-beto');
  conf(r.ok && (await get('mat:feitos')) === null && JSON.parse(await get('jarvis:espaco:miranda'))['mat:feitos'] === '{"MB05":1}', 'e o próximo perfil não herda esse progresso');
  conf(erros.length === 0, 'nenhum erro de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nFALHAS (0)'); process.exit(falhas ? 1 : 0);
})();
