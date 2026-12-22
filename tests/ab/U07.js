// U07: "dá para tirar direto?" (conferido por outra conta) e a conta guiada de subtração
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const d = document.getElementById('lab-dirm'), u = d._ult; let ruins = 0, nao = 0;
    for (let s = 1; s <= 60; s++) { u.semente(s); const c = u.caso(), cu = (x) => [Math.floor(x / 5), x % 5], [a5, a1] = cu(c.a), [d5, d1] = cu(c.d), direto = d5 <= a5 && d1 <= a1;
      if (!direto) nao++; d.querySelector(`[data-r="${direto ? 'sim' : 'nao'}"]`).click(); if (!/^Certo/.test(d.querySelector('.abd-res').textContent)) ruins++; if (!/tirar/.test(d.querySelector('.abd-ped').textContent)) ruins++; }
    return { ruins, nao }; });
  ok(r.ruins === 0 && r.nao > 5 && r.nao < 55, 'U07 "dá para tirar direto?": 60 casos sorteados conferidos por outra conta, com os dois tipos de resposta', JSON.stringify(r));
  await guia(p, ok, 'lab-guia-m', 'U07', { n: 6 });
};
