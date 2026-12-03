// TNO06: a reta diofantina e os ternos pitagóricos.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olDiofLin._ult, ruins = []; let n0 = 0, sem = 0; const mdc = (a, b) => (b ? mdc(b, a % b) : a);
    for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) for (let c = -20; c <= 20; c++) { u.poe({ a, b, c }); const e = u.est(); n0++; const d = mdc(a, b), esp = []; for (let x = -10; x <= 10; x++) for (let y = -10; y <= 10; y++) if (a * x + b * y === c) esp.push(x + ',' + y);
      let bom = e.d === d && e.tem === (c % d === 0) && e.sols.map((s) => s.join()).join(';') === esp.join(';'); const g = e.geral;
      if (e.tem) { if (!g || a * g.x0 + b * g.y0 !== c || g.px !== b / d || g.py !== a / d) bom = false; else for (let t = -3; t <= 3; t++) if (a * (g.x0 + g.px * t) + b * (g.y0 - g.py * t) !== c) bom = false; } else { sem++; if (g || esp.length) bom = false; }
      if (!bom) ruins.push([a, b, c].join(',')); }
    u.poe({ a: 3, b: 5, c: 7 }); const verdes = [...document.querySelectorAll('#lab-dioflin svg circle[data-s]')].map((x) => x.dataset.s).join(';'), st = document.querySelector('#lab-dioflin .status').textContent, reta = document.querySelectorAll('#lab-dioflin svg line[data-reta]').length;
    u.poe({ a: 6, b: 9, c: 20 }); const st2 = document.querySelector('#lab-dioflin .status').textContent, v2 = document.querySelectorAll('#lab-dioflin svg circle[data-s]').length;
    return { ruins, n0, sem, verdes, st, reta, st2, v2 }; });
  ok(r.ruins.length === 0 && r.sem > 500 && r.verdes === '-6,5;-1,2;4,-1;9,-4' && r.reta === 1 && /5 para a direita e 3 para baixo/.test(r.st) && /não divide/.test(r.st2) && r.v2 === 0, `laboratório da reta: nas ${r.n0} equações (a, b de 1 a 9; c de −20 a 20), os pontos verdes são os achados à parte por teste direto na janela, existe solução exatamente quando mdc(a, b) divide c (${r.sem} sem solução) e a fórmula geral mostrada dá soluções para todo t testado` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const t = await p.evaluate(() => { const u = SIM.olTerno._ult, ruins = []; let n0 = 0, prim = 0; const mdc = (a, b) => (b ? mdc(b, a % b) : a);
    for (let m = 2; m <= 9; m++) for (let n = 1; n < m; n++) { u.poe({ m, n }); const e = u.est(); n0++; const g = mdc(mdc(e.a, e.b), e.c), cond = mdc(m, n) === 1 && (m - n) % 2 === 1;
      if (e.a * e.a + e.b * e.b !== e.c * e.c || e.a !== m * m - n * n || e.b !== 2 * m * n || e.mdc !== g || e.primitivo !== (g === 1) || e.primitivo !== cond || e.cond !== cond || !document.querySelector('#lab-terno svg polygon[data-tri]')) ruins.push(m + ',' + n); if (g === 1) prim++; }
    u.poe({ m: 2, n: 1 }); const lt = document.querySelector('#lab-terno .leitor').textContent; u.poe({ m: 3, n: 1 }); const st = document.querySelector('#lab-terno .status').textContent; u.poe({ m: 4, n: 2 }); const st2 = document.querySelector('#lab-terno .status').textContent; u.poe({ m: 3, n: 7 }); const lim = u.est().n;
    return { ruins, n0, prim, lt, st, st2, lim }; });
  ok(t.ruins.length === 0 && /\(3, 4, 5\)/.test(t.lt) && /9 \+ 16 = 25/.test(t.lt) && /os dois ímpares/.test(t.st) && /fator comum 2/.test(t.st2) && t.lim === 2, `laboratório dos ternos: nos ${t.n0} pares (m de 2 a 9, n < m), a² + b² = c² vale sempre, e o terno é primitivo (${t.prim} casos) exatamente quando m e n não têm fator comum e têm paridades diferentes; a tela explica os que não são` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 4).join('; ') : ''));
};
