// U04: tabela das regras (90 casas, conferidas por outra conta) e "qual regra?"
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => {
    const o = { ruins: [] }, t = document.getElementById('lab-tab'), RG = SIM.ABL.REGRAS;
    const cu = (x) => [Math.floor(x / 5), x % 5];
    const tipo = (a, d, op) => { const [c, u] = cu(a), [cd, ud] = cu(d); if (op === '+') { if (a + d <= 9) return c + cd <= 1 && u + ud <= 4 ? 'trivial' : 'cinco'; const [ck, uk] = cu(10 - d); return ck <= c && uk <= u ? 'dez' : 'dez+cinco'; }
      if (a >= d) return cd <= c && ud <= u ? 'trivial' : 'cinco'; const [ck, uk] = cu(10 - d); return c + ck <= 1 && u + uk <= 4 ? 'dez' : 'dez+cinco'; };
    for (const op of ['+', '-']) { t._ult.op(op);
      t.querySelectorAll('.abr-c').forEach((b) => { const a = +b.dataset.a, d = +b.dataset.d, txt = b.textContent.replace('*', ''); if (+txt !== (op === '+' ? (a + d) % 10 : (a - d + 10) % 10)) o.ruins.push('casa ' + a + op + d);
        b.click(); const u = t._ult.ultima, tp = tipo(a, d, op); if (u.tipo !== tp) o.ruins.push('tipo ' + a + op + d);
        const linha = RG.find((x) => x.op === op && x.d === d && x.tipo === tp); if (tp !== 'trivial' && u.linha !== linha.en) o.ruins.push('linha ' + a + op + d);
        if (!t.querySelector('.abr-info svg')) o.ruins.push('fig ' + a + op + d); }); }
    const q = document.getElementById('lab-qual'); let certos = 0;
    for (let s = 1; s <= 40; s++) { q._ult.semente(s); const c = q._ult.caso(), tp = tipo(c.a, c.d, c.op), linha = RG.find((x) => x.op === c.op && x.d === c.d && x.tipo === tp);
      const esperado = tp === 'trivial' ? SIM.abl.trivialPt(c.a, c.d, c.op) : linha.pt; const i = q._ult.ops.indexOf(esperado); if (i < 0) { o.ruins.push('qual ' + s); continue; }
      q.querySelectorAll('.abq-alt')[i].click(); if (q.querySelector('.abq-res').textContent === 'Certo.') certos++; }
    o.certos = certos; return o;
  });
  ok(r.ruins.length === 0, 'U04 tabela: as 180 casas (somar e tirar) mostram o algarismo certo, o caso certo e a linha certa da fonte, com figura', JSON.stringify(r.ruins.slice(0, 5)));
  ok(r.certos === 40, 'U04 "qual regra?": em 40 perguntas sorteadas a regra esperada está entre as opções e é aceita', String(r.certos));
};
