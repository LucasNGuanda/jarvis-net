// U10: dividir por subtrações (contador) e a divisão moderna guiada (quociente e resto lidos nas hastes, conferidos com // e %)
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const el = document.getElementById('lab-subrep'), u = el._ult; let ruins = 0;
    for (let s = 1; s <= 25; s++) { u.semente(s); const [x, y] = u.par(); let n = 0; while (u.tira()) if (++n > 200) break; const e = u.estado(); if (e.cont !== Math.floor(x / y) || e.resto !== x % y) ruins++; }
    return { ruins }; });
  ok(r.ruins === 0, 'U10 subtrações com contador: em 25 sorteios, contador = quociente e o que sobra = resto', JSON.stringify(r));
  await guia(p, ok, 'lab-guia-d1', 'U10', { n: 6 });
  await guia(p, ok, 'lab-guia-d2', 'U10', { n: 6 });
};
