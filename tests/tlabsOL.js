// Olimpíada e demonstrações (Matemática): núcleo, laboratórios e gabaritos. Rodar: node tests/tlabsOL.js [códigos] [--gab arquivo.json]
// O teste de cada tema fica em tests/ol/<COD>.js e exporta async (p, ok) => { ... }, chamado com a página do tema já aberta.
// Com --gab, grava os gabaritos (SIM.ol.GAB) para o conferidor de força bruta: python3 tools/matematica/confere-olim.py arquivo.json
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), erros = []; let falhas = 0;
  await require('./adm')(p); p.on('pageerror', (e) => erros.push(e.message));
  const ok = (c, m) => { console.log((c ? 'ok ' : 'FALHA ') + m); if (!c) falhas++; };
  const args = process.argv.slice(2), ig = args.indexOf('--gab'), arq = ig >= 0 ? args[ig + 1] : null, pedidos = args.filter((a, i) => a !== '--gab' && i !== ig + 1 || ig < 0 && a !== '--gab'), dir = path.resolve(__dirname, 'ol'), gab = {};
  const temas = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => f.replace('.js', '')).filter((c) => !pedidos.length || pedidos.includes(c)).sort();
  const abre = async (cod) => { await p.goto('file://' + path.resolve(__dirname, '..', 'index.html') + '#/matematica/' + cod); await p.waitForSelector('.ex', { timeout: 20000 }); await p.waitForTimeout(500); };
  for (const cod of temas) { await abre(cod); await require(path.join(dir, cod + '.js'))(p, ok);
    const g = await p.evaluate((cod) => { const G = SIM.ol.GAB[cod] || {}, o = { G, ex: 0, alt: 0, num: 0, prova: 0, ruins: [], ordem: [], dicas: [] };
      document.querySelectorAll('.ex').forEach((e, i) => { const n = i + 1, v = G[n]; o.ex++; if (v === undefined) return o.ruins.push(n + ' sem gabarito registrado');
        const bs = [...e.querySelectorAll('.rev-bt')].map((x) => x.textContent.trim()); if (bs.join('|') !== 'Dica 1|Dica 2|Resposta e resolução') o.dicas.push(n);
        const bts = [...e.querySelectorAll('.alts .alt')], inp = e.querySelector('.ex-num input');
        if (v === 'prova') { o.prova++; if (bts.some((x) => x.closest('.clicaveis')) || inp) o.ruins.push(n + ' é de prova mas tem correção'); return; }
        if (typeof v === 'string') { o.alt++; const txs = bts.map((x) => x.textContent.trim()); if (new Set(txs).size !== txs.length) o.ruins.push(n + ' alternativas repetidas'); const bt = bts.find((x) => x.dataset.l === v); if (!bt) return o.ruins.push(n + ' sem letra ' + v); bt.click(); if (!bt.classList.contains('certa')) o.ruins.push(n + ' não aceitou a letra'); return; }
        o.num++; if (!inp) return o.ruins.push(n + ' sem campo'); inp.value = String(v).replace('.', ','); e.querySelector('.ex-num button').click(); const fb = e.querySelector('.ex-fb').textContent; if (!/certo|corret|isso/i.test(fb)) o.ruins.push(n + ' não aceitou ' + v + ' (' + fb.slice(0, 40) + ')');
        const r = (e.querySelector('.rev-painel.resp') || {}).textContent || '', m = r.match(/Resposta:\s*([−-]?[\d.,]+)/); if (!m || Math.abs(parseFloat(m[1].replace('−', '-').replace(/\./g, '').replace(',', '.')) - v) > 1e-9) o.ruins.push(n + ' a resposta escrita não começa pelo número do gabarito'); });
      const niv = [...document.querySelectorAll('.ex')].map((e) => /Máximo/.test(e.textContent.slice(0, 80)) ? 1 : 0); for (let i = 1; i < niv.length; i++) if (niv[i] < niv[i - 1]) o.ordem.push(i + 1);
      return o; }, cod);
    gab[cod] = g.G;
    ok(g.ruins.length === 0, `${cod}: ${g.ex} problemas (${g.alt} de alternativas, ${g.num} numéricos, ${g.prova} de demonstração); todo gabarito é aceito pela página e a resposta escrita bate com ele` + (g.ruins.length ? ' → ' + g.ruins.join('; ') : ''));
    ok(g.ex >= 15 && g.ex <= 20, `${cod}: entre 15 e 20 problemas (${g.ex})`);
    ok(g.dicas.length === 0, `${cod}: todo problema tem dica 1, dica 2 e resolução` + (g.dicas.length ? ' → falta em ' + g.dicas.join(', ') : ''));
    ok(g.ordem.length === 0, `${cod}: os problemas do nível Máximo vêm depois dos outros` + (g.ordem.length ? ' → ' + g.ordem.join(', ') : ''));
    const letras = Object.values(g.G).filter((v) => typeof v === 'string' && v !== 'prova'); ok(letras.length < 3 || new Set(letras).size > 1, `${cod}: as letras do gabarito não são todas iguais (${letras.join('')})`);
    const k = await p.evaluate(() => document.querySelectorAll('.katex-error').length); ok(k === 0, cod + ': nenhuma fórmula quebrada'); }
  ok(erros.length === 0, 'nenhum erro de JavaScript' + (erros.length ? ': ' + erros.join(' | ') : ''));
  if (arq) fs.writeFileSync(arq, JSON.stringify(gab));
  await b.close(); console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo certo'); process.exit(falhas ? 1 : 0);
})();
