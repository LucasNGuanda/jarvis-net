// U05: conta guiada com vai-um e "qual regra?" com os três casos
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  await guia(p, ok, 'lab-guia-vai', 'U05', { n: 6, nota: /passe 1 para a haste da esquerda/ });
  const r = await p.evaluate(() => { const q = document.getElementById('lab-qual5'), vist = new Set(); let ruins = 0;
    for (let s = 1; s <= 60; s++) { q._ult.semente(s); const c = q._ult.caso(); vist.add(SIM.abl.tipoRegra(c.a, c.d, c.op) || 'trivial'); if (c.op !== '+') ruins++; }
    return { t: [...vist].sort(), ruins }; });
  ok(r.ruins === 0 && r.t.join() === 'cinco,dez,trivial', 'U05 "qual regra?": só somas, e os três casos aparecem em 60 sorteios', JSON.stringify(r));
};
