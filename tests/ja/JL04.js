// JL04: vocabulário de matemática. A soma das partes é refeita aqui, direto nos verbetes coletados (sem as funções do site),
// e a medida prova que serve (com as partes trocadas de lugar ela cai).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const Z = SIM.ja, L = SIM.JA.VOCM, ruins = [];
    L.forEach((x) => { if (!x.k || !x.kana || !x.pt || !x.en || !x.grupo) ruins.push('campos ' + x.k); });
    // soma à parte: troca cada kanji, em ordem, pela leitura da parte
    let igual = 0, dif = [];
    L.forEach((x) => { const P = x.partes.slice(); const s = [...x.k].map((c) => (/[\u4e00-\u9fff]/.test(c) ? (P.shift() || ['', '?'])[1] : c)).join(''); if (s === x.kana) igual++; else dif.push(x.k); });
    const Pc = Z.placarVc(L);
    const estraga = Z.placarVc(L.map((x) => Object.assign({}, x, { partes: x.partes.slice().reverse() })));
    return { ruins, n: L.length, igual, dif, Pc, estraga, g: Z.vcGrupos(L) };
  });
  ok(a.ruins.length === 0 && a.n === 32, `${a.n} termos com leitura, sentido, definição e grupo`, JSON.stringify(a.ruins));
  ok(a.igual === a.Pc.igual && a.igual === 27 && a.dif.join() === '足し算,引き算,掛け算,割り算,直径' && a.Pc.marca === 4 && a.Pc.tsu === 1 && a.Pc.outra === 0, `soma das partes refeita à parte: ${a.igual} de ${a.n} iguais; mudam ${a.dif.join(', ')}`, JSON.stringify(a.Pc));
  ok(a.estraga.igual < 15, `com as partes de trás para a frente a medida cai para ${a.estraga.igual} (ela serve)`);
  const b = await p.evaluate(() => { const ruins = [];
    const c = SIM.jaVocCartoes._ult; c.semente(3); const k0 = c.est().k; document.querySelector('#lab-cartoes [data-a=mostra]').click(); const ver = c.est().ver && document.querySelector('#lab-cartoes [data-v=pal]').textContent.includes('tradução do site');
    document.querySelector('#lab-cartoes [data-a=sabia]').click(); const c1 = c.est(); document.querySelector('#lab-cartoes [data-g="geometria"]').click(); const geo = SIM.JA.VOCM.find((x) => x.k === c.est().k).grupo;
    const pa = SIM.jaVocPares._ult; pa.semente(4); const e = pa.est(); e.esq.forEach((k, i) => { document.querySelectorAll('#lab-pares [data-e]')[i].click(); document.querySelectorAll('#lab-pares [data-d]')[e.dir.indexOf(k)].click(); }); const p1 = pa.est();
    const z = SIM.jaVocLeitura._ult; z.semente(9); let qc = 0;
    for (let i = 0; i < 30; i++) { const x = z.est(); if (x.ops.filter((o) => o === x.certa).length !== 1 || x.ops.length < 4) ruins.push('leitura ' + x.id); const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#lab-leitura [data-o]'); bb[i % 2 ? j : (j + 1) % x.ops.length].click(); if (i % 2) qc++; z.nova(); }
    const zf = z.est();
    const so = SIM.jaVocSoma._ult; so.filtra('tsu'); const s1 = so.est(); so.filtra('marca'); const s2 = so.est();
    return { ruins, k0, ver, c1, geo, p1, zf, qc, s1, s2 };
  });
  ok(b.ver && b.c1.vistos === 1 && b.c1.sabia === 1 && b.geo === 'geometria', 'cartões: mostrar, placar e filtro por grupo', JSON.stringify(b));
  ok(b.p1.feitos.length === 5 && b.p1.tent === 5, 'pares: os cinco certos em cinco tentativas', JSON.stringify(b.p1));
  ok(b.ruins.length === 0 && b.zf.certas === b.qc && b.zf.total === 30, 'leitura: uma certa e quatro opções por pergunta; placar por clique', JSON.stringify(b.ruins.slice(0, 4)));
  ok(b.s1.k === '直径' && b.s1.n === 1 && b.s1.soma === 'ちょくけい' && b.s2.n === 4, 'soma das partes: filtro "virou っ" mostra 直径 (ちょくけい); "ganhou ゛" mostra 4', JSON.stringify([b.s1, b.s2]));
};
