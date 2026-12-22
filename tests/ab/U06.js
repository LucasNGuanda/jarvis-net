// U06: exercício 123456789 (totais conferidos por multiplicação; contagens refeitas por um simulador de contas à parte) e conta guiada
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(async () => {
    const el = document.getElementById('lab-123'), u = el._ult, al = u.alvos(), o = {};
    o.totais = al.every((x, k) => SIM.abl.valor(x.estado, 12) === 123456789 * (k + 1)) && al.length === 9;
    u.recomeca(); u.abaco.poe(SIM.abl.estadoDe(5, 12)); await new Promise((r) => setTimeout(r, 40)); o.naoAnda = u.passo() === 0;
    for (let k = 0; k < 9; k++) { u.abaco.poe(al[k].estado); await new Promise((r) => setTimeout(r, 40)); }
    o.fim = u.passo() === 9; o.usos = u.usos(); o.linhas = u.linhas(); o.pares = u.pares();
    // simulador à parte: aplica a soma haste por haste, da esquerda para a direita, com vai-um, e classifica pelas contas
    const cu = (x) => [Math.floor(x / 5), x % 5]; const tipo = (a, d) => { const [c, uu] = cu(a), [cd, ud] = cu(d); if (a + d <= 9) return c + cd <= 1 && uu + ud <= 4 ? 'trivial' : 'cinco'; const [ck, uk] = cu(10 - d); return ck <= c && uk <= uu ? 'dez' : 'dez+cinco'; };
    const st = Array(13).fill(0), cont = {}, pares = new Set(), linhas = new Set();
    const soma = (k, d) => { const a = st[k], t = tipo(a, d); cont['+' + t] = (cont['+' + t] || 0) + 1; pares.add(a + ',' + d); if (t !== 'trivial') linhas.add(t + d); st[k] = (a + d) % 10; if (a + d >= 10) soma(k - 1, 1); };
    for (let v = 0; v < 9; v++) { const ds = '123456789'.split('').map(Number); ds.forEach((d, j) => soma(4 + j, d)); }
    o.cont = cont; o.pares2 = pares.size; o.linhas2 = linhas.size;
    return o;
  });
  ok(r.totais && r.naoAnda && r.fim, 'U06 exercício 123456789: os nove totais são 123456789 × k; estado errado não anda; termina em 1111111101', JSON.stringify(r).slice(0, 200));
  ok(JSON.stringify(Object.keys(r.cont).sort().map((k) => [k, r.cont[k]])) === JSON.stringify(Object.keys(r.usos).sort().map((k) => [k, r.usos[k]])) && r.pares === r.pares2 && r.linhas === r.linhas2,
    'U06 exercício 123456789: contagens de regras, pares e linhas iguais às de um simulador escrito à parte', JSON.stringify([r.usos, r.cont, r.pares, r.pares2, r.linhas, r.linhas2]));
  await guia(p, ok, 'lab-guia-dc', 'U06', { n: 6, nota: /suba \d contas? de 1, tire 5/ });
};
