// U11: somas e subtrações com vírgula guiadas (valor final conferido com a conta feita em JS) e a vírgula do produto
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  await guia(p, ok, 'lab-guia-dec', 'U11', { n: 6 });
  await guia(p, ok, 'lab-guia-dec2', 'U11', { n: 6 });
  const r = await p.evaluate(() => { const el = document.getElementById('lab-virg'), u = el._ult; let ruins = 0;
    for (let s = 1; s <= 25; s++) { u.semente(s); const c = u.caso(), alvo = Math.round(c.x * c.y * 1e6) / 1e6; let achou = -1;
      for (let i = 0; i <= 12; i++) { u.escolhe(i); if (Math.abs(u.valor() - alvo) < 1e-9) { achou = i; break; } }
      if (achou !== 12 - (c.px + c.py)) ruins++; if (!/^Certo/.test(el.querySelector('.avg-res').textContent)) ruins++; }
    return { ruins }; });
  ok(r.ruins === 0, 'U11 vírgula do produto: em 25 sorteios, a haste certa é a que fica px + py casas antes do fim, e ela é aceita', JSON.stringify(r));
};
