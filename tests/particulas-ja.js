// Teste comum dos temas de partículas do japonês (JG06, JG07). Os dados são reconferidos por outro caminho (direto em SIM.JA,
// sem as funções do núcleo), e os laboratórios, com semente e com cliques de verdade.
module.exports = async (p, ok, tema, cfg) => {
  const d = await p.evaluate((tema) => { const JA = SIM.JA, Z = SIM.ja, ruins = [], K = {}; Object.values(JA.PUSOS).forEach((x) => { K[x.r] = x.k; });
    const PS = Object.values(JA.PUSOS).filter((x) => x.tema === tema); let ex = 0, rot = 0;
    for (const P of PS) { rot += new Set(P.usos.map((u) => u.elPt)).size;
      for (const u of P.usos) { ex++; if (u.jp.substr(u.pos, P.k.length) !== P.k) ruins.push('pos ' + P.r + u.i); if (u.pos < 1) ruins.push('abre ' + P.r + u.i); if (/\s/.test(u.jp)) ruins.push('espaço ' + u.jp);
        if (!u.ro.toLowerCase().split(/[ ,.!?"「」]+/).includes(P.r)) ruins.push('leitura ' + P.r + u.i); if (!u.pt || !u.en || !u.elPt || !u.el && P.r !== 'ya') ruins.push('vazio ' + P.r + u.i); } }
    const pl = Z.placarPu(tema); if (pl.particulas !== PS.length || pl.exemplos !== ex || pl.usos !== rot || pl.depois !== ex) ruins.push('placar ' + JSON.stringify(pl));
    const C = JA.PCONTR.concat(JA.ELEF).filter((c) => c.tema === tema); for (const c of C) for (const [a, n, r] of c.marcas) if (c.jp.substr(a, n) !== K[r]) ruins.push('marca ' + c.jp);
    // as opções erradas nunca trazem uma troca possível
    let s = 5; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; let sorteios = 0;
    for (const P of Object.values(JA.PUSOS)) for (let i = 0; i < 40; i++) { const o = Z.puOpcoes(P.r, rnd, tema); sorteios++; if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(P.r) || o.some((x) => (Z.PU_NAO[P.r] || []).includes(x))) ruins.push('opções ' + P.r + ' ' + o.join()); }
    const sim = Object.keys(Z.PU_NAO).every((a) => Z.PU_NAO[a].every((b) => K[b]));
    return { ruins, n: PS.length, ex, rot, contr: C.length, sorteios, sim, foge: PS.filter((x) => x.regra !== x.r).map((x) => x.r).join() }; }, tema);
  ok(d.ruins.length === 0 && d.n === cfg.n && d.ex === cfg.ex && d.rot === cfg.rot && d.contr === cfg.contr && d.sim && d.foge === cfg.foge, `${tema}: ${d.n} partículas, ${d.ex} exemplos da tabela da fonte em ${d.rot} usos; em todos a partícula está na posição marcada, depois de alguma coisa, e a leitura da fonte a traz como palavra; ${d.contr} frases de contraste com as marcas no lugar; ${d.sorteios} sorteios de opções sem nenhuma troca possível; foge da tabela do kana: ${d.foge}`, d.ruins.slice(0, 5).join(' | ') + JSON.stringify(d));

  const a = await p.evaluate((tema) => { const u = SIM.jaPartUsos._ult, ruins = [], PS = Object.values(SIM.JA.PUSOS).filter((x) => x.tema === tema);
    PS.forEach((P, i) => { document.querySelectorAll('#lab-usos [data-k]')[i].click(); const e = u.est(); if (e.r !== P.r || e.linhas !== P.usos.length) ruins.push(P.r + ' ' + e.linhas); const t = document.querySelector('#lab-usos [data-v=pal]').textContent; for (const x of P.usos) if (!t.includes(x.pt) || !t.includes(x.ro)) ruins.push('texto ' + P.r + x.i);
      if (document.querySelectorAll('#lab-usos [data-v=pal] b[style]').length !== P.usos.length) ruins.push('destaque ' + P.r); });
    return { ruins, ouvir: document.querySelectorAll('#lab-usos [data-ouvir]').length }; }, tema);
  ok(a.ruins.length === 0, `laboratório dos usos: cada partícula por clique, uma linha por exemplo, com a leitura e a tradução, e a partícula em destaque`, a.ruins.slice(0, 4).join(' | '));

  const b = await p.evaluate((tema) => { const u = SIM.jaPartLacuna._ult, Z = SIM.ja, ruins = []; u.semente(11); let c = 0; const v = new Set();
    for (let i = 0; i < 150; i++) { const e = u.est(), P = SIM.JA.PUSOS[e.r]; v.add(e.r + e.i); if (P.tema !== tema) ruins.push('tema ' + e.r); if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || e.certa < 0 || e.ops.some((x) => (Z.PU_NAO[e.r] || []).includes(x))) ruins.push('ops ' + e.r + e.ops.join());
      const tela = document.querySelector('#lab-lac [data-v=pal] div').textContent; if (!tela.includes('＿') || tela.replace('＿', P.k) !== e.jp) ruins.push('tela ' + e.jp + ' ' + tela);
      const certo = i % 3 !== 0; u.responde(certo ? e.certa : (e.certa + 1) % 4); u.responde(e.certa); if (certo) c++; const g = u.est(); if (g.total !== i + 1 || g.certas !== c) ruins.push('placar ' + i); u.nova(); }
    u.semente(11); const x = u.est().jp; u.semente(11); const e = u.est(); document.querySelectorAll('#lab-lac [data-o]')[e.certa].click();
    return { ruins, v: v.size, n: e.n, igual: x === e.jp, clique: u.est().certas === 1 && /Certo/.test(document.querySelector('#lab-lac [data-v=st]').textContent) }; }, tema);
  ok(b.ruins.length === 0 && b.v === b.n && b.n === cfg.ex && b.igual && b.clique, `que partícula falta: 150 rodadas com semente (os ${b.n} exemplos apareceram); a tela mostra a frase da fonte com um traço no lugar da partícula; 4 opções diferentes, nenhuma troca possível; resposta repetida não conta; clique de verdade acerta`, b.ruins.slice(0, 4).join(' | ') + ` v=${b.v} n=${b.n}`);

  const c = await p.evaluate(() => { const u = SIM.jaPartUsoQuiz._ult, ruins = []; u.semente(4); let ce = 0;
    for (let i = 0; i < 100; i++) { const e = u.est(), P = SIM.JA.PUSOS[e.r], us = P.usos.find((x) => x.i === e.i), rs = new Set(P.usos.map((x) => x.elPt)); if (e.certa < 0 || e.ops[e.certa] !== us.elPt || new Set(e.ops).size !== e.ops.length || e.ops.length < 3 || e.ops.some((x) => !rs.has(x))) ruins.push('ops ' + e.r + e.i);
      const certo = i % 2 === 0; u.responde(certo ? e.certa : (e.certa + 1) % e.ops.length); u.responde(e.certa); if (certo) ce++; if (u.est().total !== i + 1 || u.est().certas !== ce) ruins.push('placar'); u.nova(); }
    u.semente(4); const e = u.est(); document.querySelectorAll('#lab-uso [data-o]')[e.certa].click(); return { ruins, n: e.n, clique: u.est().certas === 1 }; });
  ok(c.ruins.length === 0 && c.clique && c.n >= 8, `que uso é este: 100 rodadas (${c.n} exemplos de partículas com 3 usos ou mais); as opções são usos da mesma partícula, sem repetição; clique de verdade acerta`, c.ruins.slice(0, 4).join(' | '));

  const e = await p.evaluate(() => { const u = SIM.jaPartContr._ult, r = []; const bs = document.querySelectorAll('#lab-contr [data-k]').length; for (let k = 0; k < bs; k++) { document.querySelectorAll('#lab-contr [data-k]')[k].click(); const s = u.est(); r.push(s.grupo + ':' + s.n + ':' + s.marcadas.join('/') + ':' + s.destaques); } return r; });
  ok(e.join(' ') === cfg.grupos, `contrastes: ${e.join(' ')}`, 'esperado ' + cfg.grupos);

  const f = await p.evaluate((tema) => { const Z = SIM.ja, ruins = [], P = SIM.JA.FRASES.filter((x) => x.temas.includes(tema)), u = SIM.jaFrase._ult, prox = document.querySelector('#lab-frase [data-a=prox]'); u.poe({ k: 0 });
    for (let i = 0; i < P.length; i++) { const s = u.est(); if (s.id !== P[i].id || document.querySelectorAll('#lab-frase [data-v=pal] [data-t]').length !== P[i].jp.length) ruins.push('frase ' + P[i].id); prox.click(); }
    const a = SIM.jaAchaPart._ult; a.semente(2); const v = new Set(); for (let i = 0; i < 100; i++) { const s = a.est(); v.add(s.id); if (!P.some((x) => x.id === s.id) || !s.alvo.length) ruins.push('acha ' + s.id); a.marca(s.alvo); a.confere(); if (a.est().certas !== i + 1) ruins.push('acha placar'); a.nova(); }
    return { ruins, n: P.length, v: v.size }; }, tema);
  ok(f.ruins.length === 0 && f.n === cfg.frases && f.v >= cfg.frases - 3, `frases do tema nos dois laboratórios do JG05: ${f.n} frases palavra por palavra; ache as partículas, 100 rodadas (${f.v} frases diferentes)`, f.ruins.slice(0, 4).join(' | ') + JSON.stringify(f));
};
