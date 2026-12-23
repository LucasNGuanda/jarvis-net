/* Números do projeto (comemoração da α 10.0, 23/12/2026) → assets/projeto-dados.js (window.PROJETO_NUM, GERADO: não editar).
   Abre cada tema escrito de verdade, como o tools/conta-temas.js, e conta POR MATÉRIA: temas escritos, exercícios (.ex no html),
   laboratórios (o maior entre F.lab( no código-fonte e .lab no html) e chefões. A barra Bônus só mostra as matérias que a pessoa pode abrir.
   Uso: node tools/gera-projeto.js (rodar de novo depois de escrever temas). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const RAIZ = path.resolve(__dirname, '..');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.addInitScript(() => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive') { localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['adm'] })); localStorage.setItem('jarvis:abaco', JSON.stringify({ ligado: true })); } }, { once: true }));
  await p.goto('file://' + path.join(RAIZ, 'index.html') + '#/home'); await p.waitForTimeout(800);
  const r = await p.evaluate(async () => { const F = window.F, out = {};
    for (const m of window.CATALOGO) { const area = window.AREAS.find((a) => a.id === m.area), mat = (area && area.materia) || 'fisica';
      const o = out[mat] || (out[mat] = { temas: 0, ex: 0, labs: 0, chefoes: 0, arqs: [] });
      for (const t of m.temas) { if (!t[3]) continue; const chave = mat === 'fisica' ? t[0] : mat + '/' + t[0], arq = mat === 'fisica' ? `temas/${t[0]}.js` : `temas/${mat}/${t[0]}.js`;
        if (!(F.temas && F.temas[chave])) await new Promise((ok) => { const s = document.createElement('script'); s.src = arq; s.onload = ok; s.onerror = ok; document.body.appendChild(s); });
        if (!F.temas[chave]) continue; F.area = m.area;
        let html = ''; try { html = F.temas[chave].html(F); } catch (e) { continue; }
        const doc = new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html');
        o.temas++; o.ex += doc.querySelectorAll('.ex').length; o.chefoes += doc.querySelector('.chefao') ? 1 : 0; o.arqs.push([arq, doc.querySelectorAll('.lab').length]); } }
    return out; });
  await b.close();
  const sai = {}; let erro = 0;
  for (const [mat, o] of Object.entries(r)) { o.labs = o.arqs.reduce((a, [arq, n]) => a + Math.max((fs.readFileSync(path.join(RAIZ, arq), 'utf8').match(/F\.lab\(/g) || []).length, n), 0);
    if (o.temas) sai[mat] = { temas: o.temas, ex: o.ex, labs: o.labs, chefoes: o.chefoes }; }
  if (!Object.keys(sai).length) { console.log('NÃO GRAVADO: nenhum tema contado'); process.exit(1); }
  const hoje = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(RAIZ, 'assets/projeto-dados.js'), `/* GERADO por tools/gera-projeto.js em ${hoje}: não editar à mão. */\nwindow.PROJETO_NUM = ${JSON.stringify({ data: hoje, materias: sai })};\n`);
  console.log('gravado:', JSON.stringify(sai));
})();
