// JG05: a frase japonesa. As contas do tema são refeitas aqui por outro caminho: a lista de partículas e a de formas da cópula
// são montadas no teste direto das tabelas brutas (PARTS.tipos e COP.formas), sem usar Z.frTok; os laboratórios são conferidos
// com semente e com cliques de verdade.
module.exports = async (p, ok) => {
  const m = await p.evaluate(() => { const Z = SIM.ja, JA = SIM.JA, ruins = [];
    const limpo = (s) => s.replace(/[。、？！?!「」（）()]/g, ''), LP = {}; JA.PARTS.tipos.forEach((t) => t.itens.forEach((i) => { (LP[i.k] = LP[i.k] || []).push(i.r); }));
    const COP = new Set(JA.COP.formas.map((f) => f.kana)), FIN = new Set(JA.PARTS.finais.map((x) => x.k));
    const FR = JA.FRASES.filter((f) => f.temas.includes('JG05')), o = { n: 0, completas: 0, fimCop: 0, fimFinal: 0, fimCaso: 0, fimOutra: 0, partes: 0, partInicio: 0, partDepoisPal: 0 };
    const tipo = (f, i) => { const l = limpo(f.jp[i]), r = limpo(f.ro[i] || '').toLowerCase(); if (/\s/.test(f.ro[i] || '')) return 'pal'; if (LP[l] && LP[l].includes(r)) return 'part'; return COP.has(l) ? 'cop' : 'pal'; };
    for (const f of FR) { if (f.jp.length !== f.ro.length) ruins.push('tamanho ' + f.id); if (f.gl && f.gl.length !== f.jp.length) ruins.push('glosa ' + f.id); if (!f.pt || !f.en) ruins.push('trad ' + f.id);
      if (f.ro.some((r) => /\s/.test(r))) continue; o.n++; const T = f.jp.map((_, i) => tipo(f, i)); T.forEach((t, i) => { if (t === 'part') { o.partes++; if (i === 0) o.partInicio++; else o.partDepoisPal++; } });
      const mine = Z.frTok(f).map((t) => t.tipo); if (mine.join() !== T.join()) ruins.push('tipos ' + f.id + ' ' + mine.join() + ' x ' + T.join());
      const comp = /[。？?]$/.test(f.jp[f.jp.length - 1]) || /[.?]$/.test(f.en.replace(/\)$/, '')); if (!comp) continue; o.completas++; const u = T[T.length - 1], ul = limpo(f.jp[f.jp.length - 1]);
      if (u === 'cop') o.fimCop++; else if (u === 'part' && FIN.has(ul)) o.fimFinal++; else if (u === 'part') o.fimCaso++; else o.fimOutra++; }
    const pl = Z.placarFrase('JG05'), igual = Object.keys(o).every((k) => o[k] === pl[k]);
    // o núcleo em negrito é sempre o último, nos exemplos de ordem
    const HF = FR.filter((f) => f.sec.startsWith('Word order')), nuc = HF.filter((f) => f.negrito.length === 1 && f.negrito[0] === f.jp.length - 1).length, nucT = HF.filter((f) => f.negrito.length === 1).length;
    // leitura das partículas pela regra do kana
    const foge = [...new Set(JA.PARTS.tipos.flatMap((t) => t.itens).filter((i) => (Z.romaji(i.k) || '') !== i.r).map((i) => i.k))].sort().join('');
    // prova: uma lista estragada (が fora das listas) derruba a contagem
    const g = JA.PARTS.tipos.map((t) => t.itens); JA.PARTS.tipos.forEach((t) => { t.itens = t.itens.filter((i) => i.k !== 'が'); }); const q = Z.placarFrase('JG05').partes; JA.PARTS.tipos.forEach((t, i) => { t.itens = g[i]; });
    const C = JA.COP.formas, cop = { n: C.length, uni: new Set(C.map((f) => f.kana)).size, casas: new Set(C.map((f) => f.tempo + '|' + f.nivel)).size, bate: C.filter((f) => f.bate).length, ja: C.filter((f) => f.tempo.startsWith('negative')).every((f) => f.kana.startsWith('じゃ')), da: Z.copForma('だ').r === 'da' && Z.copForma('です').r === 'desu' };
    return { ruins, o, igual, n: FR.length, nuc, nucT, foge, q, cop, mf: JA.MED_FR }; });
  ok(m.ruins.length === 0 && m.igual && m.n === 29 && m.o.n === 28 && m.o.partInicio === 0 && m.o.fimCaso === 0 && m.o.partes > 30 && m.q < m.o.partes, `frases do tema: ${m.n} (${m.o.n} palavra a palavra); ${m.o.partes} partículas, ${m.o.partInicio} abrindo frase; ${m.o.completas} completas: ${m.o.fimCop} em cópula, ${m.o.fimFinal} em partícula final, ${m.o.fimOutra} em outra palavra, ${m.o.fimCaso} em partícula de caso; a contagem do teste (feita das tabelas brutas) = a do site; com が fora das listas a contagem cai para ${m.q}`, m.ruins.slice(0, 5).join(' | ') + JSON.stringify(m.o));
  ok(m.nucT >= 3 && m.nuc === m.nucT && m.foge === 'はへ' && m.mf.kana > m.mf.igual && m.mf.igual > 50, `núcleo em negrito = última palavra em ${m.nuc} de ${m.nucT}; partículas que fogem da leitura da tabela: ${m.foge}; palavras em kana lidas pela regra: ${m.mf.igual} de ${m.mf.kana}`);
  ok(m.cop.n === 16 && m.cop.uni === 16 && m.cop.casas === 16 && m.cop.ja && m.cop.da, `cópula: ${m.cop.n} formas, todas diferentes, uma por casa; as negativas começam por じゃ; だ = da, です = desu`, JSON.stringify(m.cop));

  const a = await p.evaluate(() => { const u = SIM.jaFrase._ult, ruins = [], P = SIM.JA.FRASES.filter((f) => f.temas.includes('JG05')); const prox = document.querySelector('#lab-frase [data-a=prox]'); u.poe({ k: 0 });
    for (let i = 0; i < P.length; i++) { const e = u.est(), f = P[i]; if (e.id !== f.id || e.palavras !== f.jp.length || e.temGlosa !== !!f.gl) ruins.push('est ' + f.id); const caixas = document.querySelectorAll('#lab-frase [data-v=pal] [data-t]').length; if (caixas !== f.jp.length) ruins.push('tela ' + f.id);
      if (!document.querySelector('#lab-frase [data-v=pal]').textContent.includes(f.pt)) ruins.push('pt ' + f.id); prox.click(); }
    const volta = u.est().k === 0; document.querySelector('#lab-frase [data-a=tr]').click(); const semTr = !document.querySelector('#lab-frase [data-v=pal]').textContent.includes(P[0].pt); document.querySelector('#lab-frase [data-a=tr]').click();
    return { ruins, n: P.length, volta, semTr }; });
  ok(a.ruins.length === 0 && a.volta && a.semTr, `laboratório das frases: as ${a.n} por clique, uma caixa por palavra, tradução na tela; o botão esconde a tradução`, a.ruins.slice(0, 4).join(' | '));

  const b = await p.evaluate(() => { const u = SIM.jaAchaPart._ult, Z = SIM.ja, ruins = []; u.semente(3); let c = 0; const v = new Set();
    for (let i = 0; i < 120; i++) { const e = u.est(), f = Z.frase(e.id), esp = Z.frTok(f).filter((t) => t.tipo === 'part').map((t) => t.i); v.add(e.id); if (esp.join() !== e.alvo.join() || !esp.length) ruins.push('alvo ' + e.id);
      const certo = i % 4 !== 0; u.marca(certo ? esp : esp.slice(1)); u.confere(); u.confere(); if (certo) c++; const g = u.est(); if (g.total !== i + 1 || g.certas !== c) ruins.push('placar ' + i); u.nova(); }
    u.semente(3); const x = u.est().id; u.semente(3); const y = u.est().id, e = u.est(); e.alvo.forEach((i) => document.querySelector(`#lab-acha [data-t="${i}"]`).click()); document.querySelector('#lab-acha [data-a=ok]').click();
    return { ruins, v: v.size, n: u.est().n, igual: x === y, clique: u.est().certas === 1 && /Certo/.test(document.querySelector('#lab-acha [data-v=st]').textContent) }; });
  ok(b.ruins.length === 0 && b.v === b.n && b.igual && b.clique, `ache as partículas: 120 rodadas com semente (as ${b.n} frases apareceram); marcar uma a menos não conta; conferir duas vezes não conta em dobro; cliques de verdade acertam`, b.ruins.slice(0, 4).join(' | ') + ` v=${b.v}`);

  const c = await p.evaluate(() => { const u = SIM.jaOrdemFrase._ult, ruins = []; u.semente(7); let ce = 0;
    for (let i = 0; i < 100; i++) { const e = u.est(); if (e.ordem.every((x, j) => x === j)) ruins.push('já em ordem ' + e.id); const certo = i % 3 !== 0; (certo ? e.certa : e.certa.slice().reverse()).forEach((x) => u.poe(x)); if (certo) ce++; const g = u.est(); if (!g.feito || g.total !== i + 1 || g.certas !== ce) ruins.push('placar ' + i + e.id); u.nova(); }
    u.semente(7); const e = u.est(); e.certa.forEach((x) => document.querySelector(`#lab-ordem [data-p="${x}"]`).click());
    return { ruins, n: e.n, clique: u.est().certas === 1 && u.est().feito }; });
  ok(c.ruins.length === 0 && c.clique && c.n >= 8, `monte na ordem: 100 rodadas (${c.n} itens), nunca começa já em ordem; ordem invertida não conta; cliques de verdade na ordem da fonte acertam`, c.ruins.slice(0, 4).join(' | '));

  const d = await p.evaluate(() => { const u = SIM.jaTopico._ult, r = []; for (let k = 0; k < u.est().n; k++) { document.querySelector(`#lab-topico [data-k="${k}"]`).click(); const e = u.est(); r.push(e.a + e.b + ':' + e.difA.join('') + '/' + e.difB.join('')); } return r; });
  ok(d.length === 2 && d[0] === 'g005g006:が/は' && /は/.test(d[1]) && /が/.test(d[1]), `は e が: os dois pares da fonte; no do cachorro a única diferença é が / は (${d.join('; ')})`);

  const e = await p.evaluate(() => { const u = SIM.jaCopula._ult, C = SIM.JA.COP.formas, ruins = []; for (const f of C) { document.querySelector(`#lab-cop [data-c="${f.kana}"]`).click(); const s = u.est(); if (s.sel !== f.kana || s.r !== f.r || s.tempo !== f.tempo || s.nivel !== f.nivel) ruins.push(f.kana); }
    const s = u.est(); u.poe({ esconde: true }); const esc = !document.querySelector('#lab-cop [data-v=pal]').textContent.includes('desu'); document.querySelector(`#lab-cop [data-c="です"]`).click(); const rev = document.querySelector('#lab-cop [data-v=lt]').textContent.includes('desu'); u.poe({ esconde: false });
    const q = SIM.jaCopulaQuiz._ult; let ce = 0; for (const modo of [0, 1]) { q.modo(modo); q.semente(4 + modo); for (let i = 0; i < 100; i++) { const t = q.est(); if (t.certa < 0 || new Set(t.ops).size !== 4 || t.ops[t.certa] !== t.forma) ruins.push('ops ' + t.forma); const certo = i % 2 === 0; q.responde(certo ? t.certa : (t.certa + 1) % 4); q.responde(t.certa); if (certo) ce++; const g = q.est(); if (g.total !== i + 1) ruins.push('total'); q.nova(); } }
    q.modo(0); q.semente(9); const t = q.est(); document.querySelectorAll('#lab-copq [data-o]')[t.certa].click();
    return { ruins, casas: s.casas, vazias: s.vazias, esc, rev, ce, clique: q.est().certas === 1 && /Certo/.test(document.querySelector('#lab-copq [data-v=st]').textContent) }; });
  ok(e.ruins.length === 0 && e.casas === 16 && e.vazias === 2 && e.esc && e.rev && e.clique, `cópula: as 16 casas por clique (2 vazias); "esconder e lembrar" esconde e o clique revela; questionário nos dois modos, 200 perguntas com 4 opções diferentes; resposta repetida não conta`, e.ruins.slice(0, 4).join(' | ') + JSON.stringify(e));
};
