// U12: achar o próximo algarismo b (conferido por força bruta) e a raiz guiada (hastes da raiz = 2y; resto zero; y² = radicando)
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(async () => { const el = document.getElementById('lab-achab'), u = el._ult, o = { ruins: 0 };
    for (let s = 1; s <= 30; s++) { u.semente(s); const c = u.caso(); let b = -1; for (let d = 0; d <= 9; d++) if ((20 * c.y + d) * d <= c.resto) b = d;
      if (b === 9 || b < 0 ? false : !((20 * c.y + b + 1) * (b + 1) > c.resto)) o.ruins++; if (b < 9 && u.escolhe(b + 1)) o.ruins++; if (!u.escolhe(b)) o.ruins++; }
    const g = document.getElementById('lab-guia-r'), G = g._ult, espera = () => new Promise((res) => setTimeout(res, 40)); o.raiz = [];
    for (let s = 1; s <= 6; s++) { G.semente(s); const c = G.conta(), x = +c.titulo.replace('√', ''); for (let i = 1; i < c.passos.length; i++) { G.abaco.poe(c.passos[i].estado); await espera(); }
      const dg = G.abaco.digitos(); let y = -1; for (let n = 0; n * n <= x; n++) if (n * n === x) y = n; const ny = String(y).length;
      const dob = SIM.abl.numDe(dg, 0, ny), resto = SIM.abl.numDe(dg, ny + 1, 12); if (!G.feito || dob !== 2 * y || resto !== 0) o.raiz.push(c.titulo + ' ' + dob + ' ' + resto); }
    return o; });
  ok(r.ruins === 0, 'U12 próximo algarismo: em 30 sorteios o maior b (força bruta) é aceito, e b + 1 não', JSON.stringify(r.ruins));
  ok(r.raiz.length === 0, 'U12 raiz guiada: em 6 quadrados sorteados, termina com o dobro da raiz nas hastes e resto zero', JSON.stringify(r.raiz));
  await guia(p, ok, 'lab-guia-r', 'U12', { n: 6, nota: /dobre/ });
};
