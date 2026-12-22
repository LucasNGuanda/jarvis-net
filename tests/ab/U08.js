// U08: exercício 123456789 com as subtrações (volta a zero), tabela de tirar e conta guiada com empresta-um
const guia = require('./guia-comum');
module.exports = async (p, ok) => {
  const r = await p.evaluate(async () => {
    const el = document.getElementById('lab-123m'), u = el._ult, al = u.alvos(), o = {};
    o.n = al.length; o.totais = al.every((x, k) => SIM.abl.valor(x.estado, 12) === 123456789 * (k < 9 ? k + 1 : 17 - k));
    u.recomeca(); for (let k = 0; k < al.length; k++) { u.abaco.poe(al[k].estado); await new Promise((r) => setTimeout(r, 30)); }
    o.fim = u.passo() === 18 && SIM.abl.valor(u.abaco.digitos(), 12) === 0; o.linhas = u.linhas();
    // classificador à parte (pelas contas), comparado com o motor nos 90 pares de tirar
    const cu = (x) => [Math.floor(x / 5), x % 5]; let dif = 0;
    for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) { const [c, uu] = cu(a), [cd, ud] = cu(d); let t;
      if (a >= d) t = cd <= c && ud <= uu ? 'trivial' : 'cinco'; else { const [ck, uk] = cu(10 - d); t = c + ck <= 1 && uu + uk <= 4 ? 'dez' : 'dez+cinco'; }
      if ((SIM.abl.tipoRegra(a, d, '-') || 'trivial') !== t) dif++; }
    o.dif = dif; return o;
  });
  ok(r.n === 18 && r.totais && r.fim, 'U08 exercício 123456789 com subtrações: 18 totais certos e o ábaco volta a zero', JSON.stringify(r));
  ok(r.linhas === 34, 'U08: as 18 contas usam as 34 linhas da tabela da fonte', String(r.linhas));
  ok(r.dif === 0, 'U08: o tipo de regra de tirar nos 90 pares bate com um classificador escrito à parte', String(r.dif));
  await guia(p, ok, 'lab-guia8', 'U08', { n: 6, nota: /tire 1 da haste da esquerda/ });
};
