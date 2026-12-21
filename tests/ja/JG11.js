// JG11: adjetivos. As formas esperadas estão escritas aqui, à parte dos dados gerados; a regra é refeita no teste por outro
// caminho (em letras latinas, pelo final da leitura) e a medida é provada com a regra estragada.
module.exports = async (p, ok) => {
  const ESP = { '暑い': { past: 'atsukatta', neg: 'atsuku nai' }, '安い': { past: 'yasukatta', te: 'yasukute', ba: 'yasukereba', sa: 'yasusa', adv: 'yasuku' },
    '変': { pres: 'hen da', past: 'hen datta', atr: 'hen na', adv: 'hen ni' }, '静か': { neg: 'shizuka de nai', te: 'shizuka de', adv: 'shizuka ni' }, '良い': { past: 'yokatta', neg: 'yoku nai' } };
  const a = await p.evaluate((ESP) => { const Z = SIM.ja, AD = SIM.JA.ADJS, ruins = [], n = (r) => r.replace(/\s/g, '');
    for (const k in ESP) { const x = Z.aj(k); for (const f in ESP[k]) if (!x || !x.f[f] || !x.f[f].some((y) => n(y.r) === n(ESP[k][f]))) ruins.push(k + ' ' + f); }
    // a regra por outro caminho: só pela leitura
    const FIM = { past: 'katta', neg: 'kunai', negpast: 'kunakatta', adv: 'ku', te: 'kute', ba: 'kereba', tara: 'kattara', vol: 'karō', sa: 'sa', polpast: 'kattadesu' };
    const lat = (x, f) => { if (x.tipo !== 'i') return null; let r = x.r; if (f === 'pres' || f === 'atr') return r; if (f === 'pol') return r + 'desu'; r = r.endsWith('ii') && x.k.endsWith('いい') ? r.slice(0, -2) + 'yo' : r.slice(0, -1); return FIM[f] ? r + FIM[f] : null; };
    let iguais = 0, conf = 0; Z.ajs().forEach((x) => { if (x.tipo !== 'i') return; ['pres', 'past', 'neg', 'negpast', 'pol', 'adv', 'te', 'ba'].forEach((f) => { const l = lat(x, f), g = Z.ajRegra(x, f); if (!l || !g) return; conf++; if (n(g.alts[0].r) === l) iguais++; else ruins.push('lat ' + x.k + f); }); });
    const kk = Z.ajRegra(Z.aj('かっこいい'), 'past').alts[0], kakOk = kk.k === 'かっこよかった' && kk.r === 'kakkoyokatta';
    const pl = Z.placarAj();
    // provas: raiz sem tirar o い; adjetivo em -na com だ trocado
    const raiz = Z.ajRaiz; Z.ajRaiz = (x) => (x.tipo === 'i' ? { k: x.k, r: x.r, ii: false } : null); const plR = Z.placarAj(); Z.ajRaiz = raiz;
    const fim = Z.AJ_FIM.na.past; Z.AJ_FIM.na.past = [['でした', ' deshita']]; const plN = Z.placarAj(); Z.AJ_FIM.na.past = fim;
    // opções erradas nunca são formas aceitas
    let nOps = 0; Z.ajs().forEach((x) => Object.keys(x.f).forEach((f) => { if (!Z.ajRegra(x, f)) return; Z.ajErradas(x, f).forEach((e) => { nOps++; if (x.f[f].some((y) => n(y.r) === n(e.r)) || Z.ajRegra(x, f).alts.some((y) => n(y.r) === n(e.r))) ruins.push('errada aceita ' + e.k); }); }));
    return { ruins, iguais, conf, kakOk, pl, plR: plR.bate, plN: plN.bate, nOps, nA: AD.lista.length, nAt: AD.attr.length }; }, ESP);
  ok(a.ruins.length === 0 && a.iguais === a.conf && a.kakOk, `formas esperadas conferidas; a regra refeita pela leitura bate em ${a.iguais} de ${a.conf}; かっこいい → かっこよかった; ${a.nOps} opções erradas, nenhuma aceita`, JSON.stringify(a.ruins));
  ok(a.pl.bate === a.pl.total && a.pl.total === 65 && a.nA === 20 && a.nAt === 4, `medida: a regra refaz ${a.pl.bate} de ${a.pl.total} formas das fontes (${a.nA} adjetivos, ${a.nAt} atributivos)`, JSON.stringify(a.pl));
  ok(a.plR < a.pl.bate && a.plN < a.pl.bate, `a medida acusa regra estragada: sem tirar o い ${a.plR}; -na com でした no passado ${a.plN}`, JSON.stringify([a.plR, a.plN]));

  const b = await p.evaluate(() => { const Z = SIM.ja, ruins = [];
    // tabela: clicar em todos os adjetivos
    const n = Z.ajs().length; for (let i = 0; i < n; i++) { document.querySelectorAll('#lab-tabela [data-i]')[i].click(); const e = SIM.jaAjTabela._ult.est(), x = Z.ajs()[i];
      if (e.k !== x.k) ruins.push('tab ' + x.k); Object.keys(x.f).forEach((f) => { if (e.casas[f] && !e.casas[f].fonte) ruins.push('casa da fonte marcada como site ' + x.k + f); }); }
    SIM.jaAjTabela._ult.poe('嬉しい'); const txt = document.querySelector('#lab-tabela').textContent, ureOk = txt.includes('montada pelo site') && txt.includes('嬉しかった');
    document.querySelector('#lab-tabela [data-a="esc"]').click(); const esc = document.querySelectorAll('#lab-tabela [data-rev]').length; document.querySelector('#lab-tabela [data-rev]').click(); const esc2 = document.querySelectorAll('#lab-tabela [data-rev]').length;
    // tipo
    const t = SIM.jaAjTipo._ult; t.semente(3); let tc = 0; for (let i = 0; i < 40; i++) { const e = t.est(); const bts = document.querySelectorAll('#lab-tipo [data-o]'); bts[i % 2 ? e.certa : (e.certa + 1) % 3].click(); if (i % 2) tc++; t.nova(); }
    const tf = t.est(); if (tf.certas !== tc || tf.total !== 40) ruins.push('tipo placar ' + tf.certas + '/' + tf.total);
    const tipoOk = ['大きな', 'こんな'].every((k) => { for (let i = 0; i < 300; i++) { t.nova(); if (t.est().k === k) return t.est().certa === 2; } return false; });
    // quiz
    const q = SIM.jaAjQuiz._ult; q.semente(5); let qc = 0; for (let i = 0; i < 40; i++) { const e = q.est(); if (e.ops.length !== 4 || e.ops.filter((o) => o === e.certa.r).length !== 1) ruins.push('quiz ' + e.k + e.forma);
      const j = e.ops.indexOf(e.certa.r), bts = document.querySelectorAll('#lab-quiz [data-o]'); bts[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; q.nova(); }
    const qf = q.est(); if (qf.certas !== qc) ruins.push('quiz placar');
    q.semente(11); const s1 = []; for (let i = 0; i < 6; i++) { s1.push(q.est().k + q.est().forma); q.nova(); } q.semente(11); const s2 = []; for (let i = 0; i < 6; i++) { s2.push(q.est().k + q.est().forma); q.nova(); }
    const aviso = document.body.textContent.includes('unreliable sources');
    return { ruins, ureOk, esc, esc2, tipoOk, sem: s1.join() === s2.join(), aviso, n }; });
  ok(b.ruins.length === 0 && b.ureOk && b.esc > 10 && b.esc2 === b.esc - 1, `tabela: ${b.n} adjetivos clicados, casas da fonte marcadas; 嬉しい só com formas do site; esconder e lembrar (${b.esc} casas)`, JSON.stringify(b));
  ok(b.tipoOk && b.sem, 'tipo: atributivos reconhecidos; placares por clique; quiz: 4 opções com uma certa, mesma semente = mesma sequência', JSON.stringify(b));
  ok(b.aviso, 'o aviso de confiabilidade da própria fonte aparece na página', '');
};
