// JL03: frases mais longas com furigana. Números esperados escritos aqui (dia da escrita) e conferidos pelo teste comum.
module.exports = async (p, ok) => {
  await require('../leitura-ja')(p, ok, 'JL03', { n: 21, letras: 332, banco: 327, fora: 2, on: 22, kun: 6, nem: 8 });
  const a = await p.evaluate(() => { const Z = SIM.ja, L = Z.ltJa('JL03'), ruins = [], KJ = /[\u4e00-\u9fff]/;
    // contagem refeita à parte, direto na furigana bruta (f.seg) e na tabela bruta dos 80 kanji
    const T = new Set(SIM.JA.KANJI.map((k) => k.k)); let kanji = 0, prim = 0, semFuri = 0, grupos = new Set(), unid = 0;
    L.forEach((f) => { f.seg.forEach((g) => { const ks = [...g[0]].filter((c) => KJ.test(c)); kanji += ks.length; prim += ks.filter((c) => T.has(c)).length; if (ks.length && g[1] == null) semFuri++; if (ks.length && g[1] != null) { unid++; if (g[0].length > 1) grupos.add(g[0] + '=' + g[1]); } }); });
    const C = Z.fuConta(L);
    // regra da escolha: o que fica sem leitura nas tabelas é só kanji, e tem furigana da fonte
    L.forEach((f) => Z.ltPecas(f).forEach((t) => { if (t.tipo === 'fora' && (!/^[\u4e00-\u9fff]+$/.test(t.t) || !t.kana)) ruins.push('fora ' + f.id + ' ' + t.t); }));
    const len = L.map((f) => [...f.jp].filter((c) => !/[。、？！]/.test(c)).length);
    const r = (id) => Z.lxRomaji(L.find((f) => f.id === id)), txt = document.querySelector('#metodo').textContent, ab = document.querySelector('#abertura').textContent;
    return { ruins, kanji, prim, semFuri, unid, grupos: [...grupos].sort(), C, min: Math.min(...len), max: Math.max(...len), r1: r(8888518), r2: r(1274029), r3: r(10574504), txt, ab };
  });
  ok(a.kanji === 116 && a.prim === 46 && a.semFuri === 0 && a.C.kanji === a.kanji && a.C.prim === a.prim && a.C.fora === a.kanji - a.prim && a.C.unid === a.unid && a.unid === 108, `kanji: ${a.kanji}, dos quais ${a.prim} na aba Kanji; todos com furigana da fonte; ${a.unid} grupos com furigana (recontado na furigana bruta)`, JSON.stringify([a.kanji, a.prim, a.semFuri, a.unid, a.C]));
  ok(a.grupos.join(' ') === '一人=ひとり 七夕=たなばた 今日=きょう 明日=あした 昨日=きのう', `grupos de kanji com uma furigana só: ${a.grupos.join(', ')}`);
  ok(a.ruins.length === 0 && a.min === 15 && a.max === 17, `tudo o que fica sem leitura nas tabelas é kanji com furigana; frases de ${a.min} a ${a.max} letras`, JSON.stringify(a.ruins));
  ok(a.r1 === 'nihon no tanabata wa dō iwau no deshō ka' && a.r2 === 'kyō wa getsuyōbi de ashita wa kayōbi desu' && a.r3 === 'kono hon wa ne shōgakkō no toki ni yonda yo', `romaji: ${a.r1}; ${a.r2}; ${a.r3}`);
  ok(a.ab.includes('de 15 a 17 letras') && a.ab.includes('116 kanji, contando as repetições: 46 estão na aba Kanji e 70 não') && a.txt.includes('45 kanji diferentes') && a.txt.includes('327 de 332') && a.txt.includes('外国') && /nenhuma soma das leituras dá/.test(a.txt), 'texto: contas na página batem com a recontagem');

  const b = await p.evaluate(() => { const ruins = [], q = (s) => document.querySelector(s), m = SIM.jaFuriModo._ult;
    m.poe('toda', 0); const e1 = m.est(); m.poe('fora', 0); const e2 = m.est(); m.poe('nenhuma', 0); const e3 = m.est();
    // sem furigana: um clique no kanji sublinhado mostra a furigana dele e conta um pedido
    q('#lab-furi-modo [data-g]').click(); const e4 = m.est();
    q('#lab-furi-modo [data-a=seg]').click(); const e5 = m.est(); q('#lab-furi-modo [data-m=toda]').click(); const e6 = m.est();
    const z = SIM.jaFuriQuiz._ult; z.semente(5); let qc = 0;
    for (let i = 0; i < 40; i++) { const x = z.est(); if (x.ops.length !== 4 || x.ops.filter((o) => o === x.certa).length !== 1 || new Set(x.ops).size !== 4) ruins.push('quiz ' + x.id);
      // a certa é a furigana da fonte naquele lugar
      const [id, i0] = x.id.split(':').map(Number), f = SIM.ja.ltJa('JL03').find((y) => y.id === id); let pos = 0, k = null; f.seg.forEach((g) => { if (pos === i0) k = g[1]; pos += g[0].length; }); if (k !== x.certa) ruins.push('certa ' + x.id);
      const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#lab-furi-quiz [data-o]'); bb[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; z.nova(); }
    const fim = z.est(); z.semente(5); const s1 = z.est().id; z.semente(5); const s2 = z.est().id;
    return { ruins, e1, e2, e3, e4, e5, e6, placar: fim.certas === qc && fim.total === 40, mesma: s1 === s2, n: fim.n };
  });
  ok(b.e1.rt > b.e2.rt && b.e2.rt > 0 && b.e3.rt === 0 && b.e4.rt === 1 && b.e4.ajudas === 1 && b.e5.pg === 1 && b.e5.rt === 0 && b.e6.modo === 'toda' && b.e6.rt > 0 && b.e1.np === 6, `furigana: toda ${b.e1.rt}, só fora dos 80 ${b.e2.rt}, nenhuma ${b.e3.rt}; um clique mostra 1 e conta 1 pedido; 6 páginas`, JSON.stringify([b.e1.rt, b.e2.rt, b.e3.rt, b.e4, b.e5.pg]));
  ok(b.ruins.length === 0 && b.placar && b.mesma && b.n === 108, `treino da furigana: ${b.n} perguntas possíveis, 4 opções diferentes, a certa é a da fonte, placar certo, mesma semente, mesma pergunta`, JSON.stringify(b.ruins.slice(0, 4)));
};
