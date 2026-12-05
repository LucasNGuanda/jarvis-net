// PRI03: a bancada contra contas feitas à parte (fórmulas escritas aqui em JavaScript, primalidade por divisão por tentativa); a espiral contra uma espiral montada de outro jeito (por anéis); o caderno gravando, relendo e sem tocar em outra chave.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const primo = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const u = SIM.olBancada._ult, ruins = []; let n = 0;
    const CASOS = [['n^2 + n + 41', (k) => k * k + k + 41], ['n^2 - 79n + 1601', (k) => k * k - 79 * k + 1601], ['6n + 1', (k) => 6 * k + 1], ['6n - 1', (k) => 6 * k - 1], ['2^n + 3', (k) => 2 ** k + 3], ['n^4 + 4', (k) => k ** 4 + 4], ['n^2 + n + 7', (k) => k * k + k + 7], ['n^2+n+11', (k) => k * k + k + 11], ['(n^3 - n)/6', (k) => (k ** 3 - k) / 6], ['2*n+1', (k) => 2 * k + 1], ['n^3 - n + 3', (k) => k ** 3 - k + 3], ['4n+3', (k) => 4 * k + 3]];
    for (const [txt, f] of CASOS) for (const n0 of [0, 1, 7, 40]) { u.poe({ txt, n0 }); const s = u.est(); n++; if (s.erro) { ruins.push(txt + ' erro'); continue; }
      const vals = [], eh = []; for (let i = 0; i < 60; i++) { const v = f(n0 + i); vals.push(v); eh.push(Math.abs(v) <= 1e12 && primo(v)); }
      const fila = eh.indexOf(false) < 0 ? 60 : eh.indexOf(false), dist = new Set(vals.filter((v, i) => eh[i])).size;
      if (s.vals.some((v, i) => v !== vals[i]) || s.primos !== eh.filter(Boolean).length || s.fila !== fila || s.distintos !== dist || (fila < 60 && s.falha.n !== n0 + fila)) ruins.push(`${txt} n0=${n0}`);
      // toda suspeita anunciada é verdadeira nos valores testáveis, e vai além da faixa (até n = 39 para a potência; até 400 para polinômios)
      s.suspeitas.forEach(({ q, m, r }) => { const lim = /2\^n/.test(txt) ? 39 : 400; for (let k = n0; k <= lim; k++) if (k % m === r && Math.abs(f(k)) < 9e15 && Number.isInteger(f(k)) && f(k) % q !== 0) ruins.push(`suspeita falsa ${txt} q=${q} m=${m} r=${r} em n=${k}`); }); }
    u.poe({ txt: 'n^2 + n + 7', n0: 0 }); const e7 = u.est(), st7 = document.querySelector('#lab-bancada .status').textContent, lt7 = document.querySelector('#lab-bancada .leitor').textContent;
    u.poe({ txt: 'n^2 - 79n + 1601' }); const e79 = u.est(), st79 = document.querySelector('#lab-bancada .status').textContent, verdes = document.querySelectorAll('#lab-bancada rect[data-t="primo"]').length;
    u.poe({ txt: '2^n + 3' }); const e2 = u.est(), st2 = document.querySelector('#lab-bancada .status').textContent;
    u.poe({ txt: 'n +' }); const eE = u.est(), stE = document.querySelector('#lab-bancada .status').textContent; u.poe({ txt: 'n = 3' }); const eI = u.est(); u.poe({ txt: 'alert(1)' }); const eA = u.est(); u.poe({ txt: '1/(n-3)' }); const eF = u.est();
    // digitar no campo e apertar Enter; botão de exemplo; controle
    const c = document.querySelector('#lab-bancada [data-v=txt]'); c.value = 'n^2 + n + 17'; c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); const e17 = u.est();
    document.querySelector('#lab-bancada [data-b="0"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); const e41 = u.est(), ap = document.querySelector('#lab-bancada [data-b="0"]').getAttribute('aria-pressed');
    const sn = document.querySelector('#lab-bancada [data-v=n0]'); sn.value = '40'; sn.dispatchEvent(new Event('input', { bubbles: true })); const d = u.est(); u.poe({ txt: 'n^2 + n + 41', n0: 0 });
    return { ruins, n, e7: [e7.fila, e7.falha.n, e7.falha.v, JSON.stringify(e7.suspeitas[0])], st7, lt7, e79: [e79.primos, e79.distintos, e79.fila], st79, verdes, e2: JSON.stringify(e2.suspeitas.slice(0, 2)), grandes2: e2.tipos.filter((t) => t === 'grande').length, st2, eE: eE.erro, stE, eI: eI.erro, eA: !!eA.erro || eA.primos === 0, eF: [eF.tipos[3], eF.tipos[4], eF.primos], e17: [e17.txt, e17.fila], e41: [e41.txt, e41.fila], ap, d: [d.n0, d.fila, d.falha.v] }; });
  ok(r.ruins.length === 0 && r.n === 48 && r.e7.join('|') === '1|1|9|{"q":3,"m":3,"r":1}' && /n ≡ 1 \(mod 3\) dá múltiplo de 3/.test(r.st7) && /n = 1: 9 = 3²/.test(r.lt7) && r.e79.join() === '60,40,60' && /só 40 são primos diferentes/.test(r.st79) && /não é uma demonstração/.test(r.st79) && r.verdes === 60 && r.e2 === '[{"q":5,"m":4,"r":1},{"q":7,"m":3,"r":2}]' && r.grandes2 === 20 && /passaram de um trilhão/.test(r.st2) && /Falta alguma coisa/.test(r.eE) && /Exemplos de escrita/.test(r.stE) && /sem o sinal de igual/.test(r.eI) && r.eA && r.eF.join() === 'sem valor,não primo,0' && r.e17.join('|') === 'n^2 + n + 17|16' && r.e41.join('|') === 'n^2 + n + 41|40' && r.ap === 'true' && r.d.join() === '40,0,1681',
    `bancada: em ${r.n} combinações de fórmula e começo, os 60 valores, os primos, os primos diferentes, a fila e a primeira falha batem com as contas feitas à parte; toda suspeita da arma dos restos anunciada continua verdadeira além da faixa testada; n² + n + 7 acusa "n ≡ 1 (mod 3)"; n² − 79n + 1601 mostra 60 acertos com só 40 primos diferentes; 2ⁿ + 3 acusa os módulos 4 e 3 e avisa dos 20 valores acima de um trilhão; fórmula mal escrita dá mensagem e exemplos; texto que não é fórmula não é executado; campo com Enter, botões e controle funcionam` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 5).join('; ') : ''));
  const t = await p.evaluate(() => { const primo = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const u = SIM.olEspiral._ult, ruins = []; let n = 0;
    // espiral à parte, por anéis: o anel k (k ≥ 1) tem 8k casas e começa logo depois de (2k − 1)² casas; percorre-se sobe, esquerda, desce, direita
    const anel = (N, s) => { const m = new Map(); m.set('0,0', s); let v = s; for (let k = 1; k <= (N - 1) / 2; k++) { let x = k, y = k - 1; const lado = 2 * k; const anda = (dx, dy, vezes) => { for (let i = 0; i < vezes; i++) { v++; m.set(x + ',' + y, v); if (i < vezes - 1) { x += dx; y += dy; } } };
        // começa em (k, k − 1) e sobe (y diminui) até (k, −k): lado casas; depois esquerda até (−k, −k); desce até (−k, k); direita até (k, k)
        anda(0, -1, lado); x -= 1; anda(-1, 0, lado); y += 1; anda(0, 1, lado); x += 1; anda(1, 0, lado); }
      return m; };
    for (const N of [11, 13, 21, 41]) for (const s of [1, 17, 41, 60]) { u.poe({ N, s }); const e = u.est(); n++; const m = anel(N, s);
      if (e.total !== N * N || e.casas.some((c) => m.get(c.x + ',' + c.y) !== c.v) || new Set(e.casas.map((c) => c.x + ',' + c.y)).size !== N * N) ruins.push(`casas N=${N} s=${s}`);
      const pr = e.casas.filter((c) => primo(c.v)).length, d1 = e.casas.filter((c) => c.x === c.y), d2 = e.casas.filter((c) => c.x === -c.y);
      if (e.primos !== pr || e.d1.primos !== d1.filter((c) => primo(c.v)).length || e.d2.primos !== d2.filter((c) => primo(c.v)).length || e.d1.n !== N || e.d2.n !== N) ruins.push(`contagem N=${N} s=${s}`);
      // ao longo de cada meia diagonal, as segundas diferenças valem 8 (polinômio do 2º grau)
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const vs = []; for (let k = 0; k <= (N - 1) / 2; k++) vs.push(m.get(sx * k + ',' + sy * k)); for (let k = 2; k < vs.length; k++) if (vs[k] - 2 * vs[k - 1] + vs[k - 2] !== 8) ruins.push(`2ª diferença N=${N} s=${s}`); } }
    u.poe({ N: 21, s: 41 }); const e41 = u.est(), st41 = document.querySelector('#lab-espiral .status').textContent, verdes = document.querySelectorAll('#lab-espiral rect[data-p="1"]').length, lt = document.querySelector('#lab-espiral .leitor').textContent;
    u.poe({ N: 11, s: 1 }); const e1 = u.est(), nums = document.querySelectorAll('#lab-espiral .palco text').length;
    const sN = document.querySelector('#lab-espiral [data-v=N]'); sN.value = '7'; sN.dispatchEvent(new Event('input', { bubbles: true })); const ss = document.querySelector('#lab-espiral [data-v=s]'); ss.value = '17'; ss.dispatchEvent(new Event('input', { bubbles: true })); const d = u.est(); u.poe({ N: 21, s: 1 });
    return { ruins, n, e41: [e41.primos, Math.max(e41.d1.primos, e41.d2.primos), e41.d1.n], st41, verdes, lt, e1: [e1.total, e1.primos], nums, d: [d.N, d.s, Math.max(d.d1.primos, d.d2.primos)] }; });
  // com centro 41 e lado 21, uma diagonal tem os 21 valores de n² + n + 41 para n de 0 a 20: todos primos; com centro 17 e lado 15, os 15 primeiros de n² + n + 17
  ok(t.ruins.length === 0 && t.n === 16 && t.e41[1] === 21 && t.e41[2] === 21 && /21 de 21/.test(t.st41) && /todos nesta janela/.test(t.st41) && t.verdes === t.e41[0] && /21 × 21 = 441/.test(t.lt) && t.e1[0] === 121 && t.e1[1] === 30 && t.nums === 121 && t.d.join() === '15,17,15',
    `espiral: em ${t.n} combinações de lado e centro, cada casa bate com uma espiral montada à parte por anéis, as contagens de primos batem com a divisão por tentativa e as segundas diferenças ao longo das diagonais valem 8 (polinômio do 2º grau); com centro 41 e lado 21, a diagonal destacada tem 21 primos em 21; com centro 17 e lado 15, 15 em 15; de 1 a 121 há 30 primos; os dois controles funcionam` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 5).join('; ') : ''));
  const c = await p.evaluate(() => { const u = SIM.olCaderno._ult, CH = 'mat:caderno-primos';
    // semeia outras chaves e confere que só a do caderno muda
    const antes = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== CH) antes[k] = localStorage.getItem(k); }
    localStorage.setItem('mat:teste-vizinho', 'fica'); antes['mat:teste-vizinho'] = 'fica';
    u.poe({ limpa: true }); const vazio = u.est().n, txtVazio = document.querySelector('#lab-caderno [data-v=lista]').textContent;
    const campo = document.querySelector('#lab-caderno [data-v=nova]'); campo.value = 'n² + n + 41 é primo para todo n ≥ 0'; document.querySelector('#lab-caderno [data-v=add]').click();
    campo.value = '<img src=x onerror="window.__xss=1"> é primo'; campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    campo.value = '   '; document.querySelector('#lab-caderno [data-v=add]').click();
    const dois = u.est().n, imgs = document.querySelectorAll('#lab-caderno [data-v=lista] img').length, t2 = document.querySelector('#lab-caderno [data-item="1"]').textContent;
    document.querySelector('#lab-caderno [data-item="0"] [data-est="derrubada"]').click();
    const ob = document.querySelector('#lab-caderno [data-obs="0"]'); ob.value = 'falha em n = 40: 41²'; ob.dispatchEvent(new Event('change', { bubbles: true }));
    const salvo = JSON.parse(localStorage.getItem(CH)), cont = u.est().cont.join(), lt = document.querySelector('#lab-caderno .leitor').textContent, press = document.querySelector('#lab-caderno [data-item="0"] [data-est="derrubada"]').getAttribute('aria-pressed');
    // reler do zero (como ao recarregar a página)
    u.recarrega(); const rel = u.est(), obsRel = document.querySelector('#lab-caderno [data-obs="0"]').value;
    // apagar pede confirmação
    const ap = document.querySelector('#lab-caderno [data-apaga="1"]'); ap.click(); const aindaDois = u.est().n, txtAp = ap.textContent; ap.click(); const um = u.est().n;
    // dado estragado na chave não quebra
    localStorage.setItem(CH, '{não é json'); u.recarrega(); const estragado = u.est().n; localStorage.setItem(CH, JSON.stringify([{ t: 'a', s: 'inventado' }, 5, { x: 1 }])); u.recarrega(); const filtrado = u.est();
    // limite
    u.poe({ limpa: true }); for (let i = 0; i < 70; i++) u.poe({ add: 'conjectura ' + i }); const lim = u.est().n; u.poe({ limpa: true });
    const depois = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== CH) depois[k] = localStorage.getItem(k); }
    const dif = [...new Set([...Object.keys(antes), ...Object.keys(depois)])].filter((k) => antes[k] !== depois[k]); const intacto = dif.length === 0; localStorage.removeItem('mat:teste-vizinho'); localStorage.removeItem(CH); u.recarrega();
    return { dif, vazio, txtVazio, dois, imgs, xss: !!window.__xss, t2, salvo, cont, lt, press, rel: [rel.n, rel.itens[0].s, rel.itens[0].o], obsRel, aindaDois, txtAp, um, estragado, filtrado: [filtrado.n, filtrado.itens[0].s], lim, intacto, nOutras: Object.keys(antes).length }; });
  ok(c.vazio === 0 && /caderno está vazio/.test(c.txtVazio) && c.dois === 2 && c.imgs === 0 && !c.xss && /<img src=x/.test(c.t2) && c.salvo.length === 2 && c.salvo[0].s === 'derrubada' && c.salvo[0].o === 'falha em n = 40: 41²' && c.cont === '1,1,0' && /derrubadas1/.test(c.lt) && c.press === 'true' && c.rel.join('|') === '2|derrubada|falha em n = 40: 41²' && c.obsRel === 'falha em n = 40: 41²' && c.aindaDois === 2 && /apagar mesmo/.test(c.txtAp) && c.um === 1 && c.estragado === 0 && c.filtrado.join() === '1,em teste' && c.lim === 60 && c.intacto && c.nOutras >= 1,
    `caderno: anota pelo botão e pelo Enter, ignora anotação em branco, muda o estado, guarda a observação e relê tudo igual depois de recarregar; texto com marcação HTML aparece como texto (nada é executado); apagar pede confirmação; dado estragado na chave não quebra a página; para em 60 anotações; só a chave mat:caderno-primos muda (${c.nOutras} outras chaves conferidas antes e depois)`);
};
