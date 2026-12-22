// U09: produtos parciais (tabela e soma) e a multiplicação guiada (produto lido na haste das unidades = x × y)
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const el = document.getElementById('lab-parc'), u = el._ult; let ruins = 0;
    for (let s = 1; s <= 30; s++) { u.semente(s); const [x, y] = u.par(), P = u.parciais(); const soma = P.reduce((t, q) => t + q.a * q.b * Math.pow(10, q.e), 0);
      if (soma !== x * y || P.length !== String(x).length * String(y).length) ruins++; if (u.confere(x * y + 1)) ruins++; if (!u.confere(x * y)) ruins++; }
    return { ruins }; });
  ok(r.ruins === 0, 'U09 produtos parciais: em 30 sorteios a soma dos parciais é o produto; resposta errada não passa, a certa passa', JSON.stringify(r));
  await guia(p, ok, 'lab-guia-x', 'U09', { n: 6, nota: /zere a haste/ });
};
