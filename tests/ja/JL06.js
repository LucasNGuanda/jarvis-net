// JL06: palavras emprestadas em katakana. Números esperados escritos aqui (dia da escrita) e conferidos pelo teste comum.
// A origem de cada palavra é conferida por outro caminho: direto nas entradas brutas (KATA e LEX), sem passar por Z.ktDe.
module.exports = async (p, ok) => {
  await require('../leitura-ja')(p, ok, 'JL06', { n: 31, letras: 266, banco: 266, fora: 0, on: 0, kun: 6, nem: 0 });
  const a = await p.evaluate(() => { const Z = SIM.ja, J = SIM.JA, L = Z.ltJa('JL06'), P = Z.ktPalavras(L), M = Z.ktMedidas(L), ruins = [];
    const KT = /^[\u30a0-\u30ff]+$/;
    // toda frase tem palavra em katakana; toda palavra em katakana das frases aparece na lista
    L.forEach((f) => { const ks = Z.ltPecas(f).filter((t) => KT.test(t.t)).map((t) => t.t); if (!ks.length) ruins.push('sem katakana ' + f.id); ks.forEach((k) => { if (!P.some((x) => x.k === k)) ruins.push('fora da lista ' + k); }); });
    // origem conferida direto nas entradas brutas
    const LN = { 'inglês': 'en', 'holandês': 'nl', 'italiano': 'it', 'português': 'pt', 'francês': 'fr' };
    P.forEach((x) => { const a = J.KATA.find((y) => y.k === x.k && y.de === 'wt'); if (a && a.lingua) { if (LN[a.lingua] !== x.l || a.origem !== x.w) ruins.push('origem ' + x.k); } });
    const lin = {}; P.filter((x) => x.l && !x.nome).forEach((x) => { lin[x.l] = (lin[x.l] || 0) + 1; });
    // ー = vogal com traço no romaji, contado aqui à parte
    const longa = P.filter((x) => /ー/.test(x.k)).every((x) => x.k.split('ー').length - 1 === (x.r.normalize('NFD').match(/\u0304/g) || []).length);
    const baz = J.KTET['バス'].map((e) => e.l + ':' + e.w).join(' '), pan = J.KTET['パン'][0].l + ':' + J.KTET['パン'][0].w;
    const tv = P.find((x) => x.k === 'テレビ'), pd = Z.lxCorta('パンダ').map((t) => t.t + ':' + t.tipo).join('|');
    return { ruins, M, lin, longa, baz, pan, tv: tv && tv.clip, pd, txt: document.querySelector('#metodo').textContent };
  });
  ok(a.ruins.length === 0, `toda frase tem katakana; ${a.M.n} palavras na lista; a origem bate com a entrada bruta`, JSON.stringify(a.ruins.slice(0, 6)));
  ok(a.M.n === 18 && a.M.origem === 16 && a.lin.en === 11 && a.lin.nl === 2 && a.lin.it === 1 && a.lin.pt === 1 && a.lin.fr === 1 && JSON.stringify(a.lin) === JSON.stringify(a.M.por), `origens: ${JSON.stringify(a.lin)}; ${a.M.clip} encurtamento, ${a.M.nome} nome próprio`, JSON.stringify(a.M));
  ok(a.longa && a.M.longa === 8 && a.M.longaOk === 8 && a.M.fimOk === 18, `cada ー é uma vogal longa no romaji (${a.M.longa} palavras); todas terminam em vogal ou n`, JSON.stringify(a.M));
  ok(a.baz === 'en:bus en:bath en:bass de:Bass' && a.pan === 'pt:pão' && a.tv === 'テレビジョン', `バス com 4 origens (${a.baz}); パン do português; テレビ encurtamento de ${a.tv}`);
  ok(/ダ:fora/.test(a.pd), `a pegadinha é verdade: o leitor corta パンダ como ${a.pd}`);
  ok(a.txt.includes('possibly') === false && a.txt.includes('o verbete também cita o inglês') && a.txt.includes('11 do inglês'), 'o texto do método traz as contas e as outras origens citadas');

  const b = await p.evaluate(() => { const ruins = [], q = (s) => document.querySelector(s);
    const li = SIM.jaKtLista._ult; li.poe('コーヒー'); const e1 = li.est(); document.querySelectorAll('#lab-kt-lista [data-i]')[0].click(); const e2 = li.est();
    const qs = {};
    for (const [nome, id] of [['jaKtOrigem', 'lab-kt-origem'], ['jaKtQual', 'lab-kt-qual']]) { const z = SIM[nome]._ult; z.semente(5); let qc = 0;
      for (let i = 0; i < 30; i++) { const x = z.est(); if (x.ops.length !== 4 || x.ops.filter((o) => o === x.certa).length !== 1 || new Set(x.ops).size !== 4) ruins.push(nome + ' ' + x.id);
        const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#' + id + ' [data-o]'); bb[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; z.nova(); }
      const fim = z.est(); z.semente(5); const s1 = z.est().id; z.semente(5); const s2 = z.est().id; qs[nome] = { ok: fim.certas === qc && fim.total === 30, mesma: s1 === s2 }; }
    const o = SIM.jaKtOrigem._ult; o.semente(9); let achou = null; for (let i = 0; i < 40 && !achou; i++) { const x = o.est(); if (x.id === 'コーヒー') achou = x.certa; else o.nova(); }
    return { ruins, e1, e2, qs, cafe: achou };
  });
  ok(b.e1.k === 'コーヒー' && /holandês/.test(b.e1.origem) && /koffie/.test(b.e1.origem) && b.e2.k !== 'コーヒー' && b.e1.total === 18, `lista: コーヒー do holandês koffie; o clique troca a palavra (${b.e2.k})`, JSON.stringify(b.e1));
  ok(b.ruins.length === 0 && b.qs.jaKtOrigem.ok && b.qs.jaKtQual.ok && b.qs.jaKtOrigem.mesma && b.qs.jaKtQual.mesma, 'os dois treinos: 4 opções diferentes, uma certa, placar certo em 30 perguntas, mesma semente, mesma pergunta', JSON.stringify(b));
  ok(b.cafe === 'nl:koffie', `treino de origem: a certa de コーヒー é ${b.cafe}`);
};
