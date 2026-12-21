// JL07: frases para o dia a dia de um intercâmbio. Números esperados escritos aqui (dia da escrita) e conferidos pelo teste comum.
module.exports = async (p, ok) => {
  await require('../leitura-ja')(p, ok, 'JL07', { n: 32, letras: 243, banco: 243, fora: 0, on: 7, kun: 4, nem: 1 });
  const a = await p.evaluate(() => { const Z = SIM.ja, L = Z.ltJa('JL07'), G = Z.sitGrupos(L), ruins = [];
    // cada frase do tema está em exatamente uma situação, e nenhuma situação tem frase de fora do tema
    L.forEach((f) => { const n = Z.SIT07.filter((s) => s[1].includes(f.id)).length; if (n !== 1) ruins.push('situação ' + f.id + ' ×' + n); });
    Z.SIT07.forEach((s) => s[1].forEach((i) => { if (!L.some((f) => f.id === i)) ruins.push('fora do tema ' + i); }));
    // o molde "onde?" e a partícula antes de 行く, contados aqui pelo texto da frase (sem o leitor)
    const onde = L.filter((f) => f.jp.includes('はどこ')).length, ni = L.filter((f) => /に行/.test(f.jp)).length, de = L.filter((f) => /で行/.test(f.jp)).length;
    const r = (id) => Z.lxRomaji(L.find((f) => f.id === id)), txt = document.querySelector('#metodo').textContent;
    return { ruins, n: G.length, soma: G.reduce((t, g) => t + g.fr.length, 0), onde, ni, de, r1: r(5804556), r2: r(13115757), r3: r(926739), txt };
  });
  ok(a.ruins.length === 0 && a.n === 7 && a.soma === 32, `7 situações, cada uma das 32 frases em exatamente uma`, JSON.stringify(a.ruins));
  ok(a.onde === 5 && a.ni === 4 && a.de === 1 && a.txt.includes('5 das 32 frases perguntam') && a.txt.includes('6 frases têm uma forma de'), `contas do método: ${a.onde} frases "onde?", ${a.ni} com に antes de 行く, ${a.de} com で`, JSON.stringify([a.onde, a.ni, a.de]));
  ok(a.r1 === 'nanji desu ka' && a.r2 === 'densha de ikimasu' && a.r3 === 'onegai shimasu', `romaji: ${a.r1}; ${a.r2}; ${a.r3}`);

  const b = await p.evaluate(() => { const ruins = [], q = (s) => document.querySelector(s);
    const li = SIM.jaSitLista._ult; li.poe(1); const e1 = li.est(); q('#lab-sit-lista [data-a=rom]').click(); q('#lab-sit-lista [data-a=trad]').click(); const e2 = li.est();
    document.querySelectorAll('#lab-sit-lista [data-i]')[0].click(); const e3 = li.est(); const ouvir = document.querySelectorAll('#lab-sit-lista [data-ouvir]').length;
    const z = SIM.jaSitQual._ult; z.semente(3); let qc = 0;
    for (let i = 0; i < 30; i++) { const x = z.est(); if (x.ops.length !== 4 || x.ops.filter((o) => o === x.certa).length !== 1 || new Set(x.ops).size !== 4) ruins.push('quiz ' + x.id);
      const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#lab-sit-qual [data-o]'); bb[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; z.nova(); }
    const fim = z.est(); z.semente(3); const s1 = z.est().id; z.semente(3); const s2 = z.est().id;
    return { ruins, e1, e2, e3, ouvir, placar: fim.certas === qc && fim.total === 30, mesma: s1 === s2 };
  });
  ok(b.e1.nome === 'onde fica?' && b.e1.n === 7 && !b.e1.rom && b.e2.rom && b.e2.trad && /Onde fica a estação\?/.test(b.e2.txt) && /eki wa doko desu ka/.test(b.e2.txt) && b.e3.nome === 'pedir e oferecer ajuda' && b.ouvir === 5, `lista: ${b.e1.nome} com ${b.e1.n}; romaji e tradução se ligam; ${b.ouvir} botões ouvir`, JSON.stringify([b.e1, b.e3.nome, b.ouvir]));
  ok(b.ruins.length === 0 && b.placar && b.mesma, 'treino "qual é a frase": 4 opções diferentes, uma certa, placar certo, mesma semente, mesma pergunta', JSON.stringify(b.ruins.slice(0, 4)));
};
