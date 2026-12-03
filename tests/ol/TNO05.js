// TNO05: o ciclo das potências (ordem) e a tabela das ordens módulo p.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olOrdem._ult, ruins = []; let n0 = 0, prim = 0, sem = 0; const mdc = (a, b) => (b ? mdc(b, a % b) : a);
    for (let n = 2; n <= 31; n++) { let phi = 0; for (let k = 1; k <= n; k++) if (mdc(k, n) === 1) phi++; for (let a = 1; a < n; a++) { u.poe({ n, a }); const e = u.est(); n0++; let ord = null; if (mdc(a, n) === 1) for (let k = 1; k <= n; k++) if ((BigInt(a) ** BigInt(k)) % BigInt(n) === 1n % BigInt(n)) { ord = k; break; }
      const esp = []; if (ord) for (let k = 1; k <= ord; k++) esp.push(Number((BigInt(a) ** BigInt(k)) % BigInt(n))); const bolas = document.querySelectorAll('#lab-ordem svg circle[data-k]').length;
      if (e.ord !== ord || e.phi !== phi || e.ciclo.join() !== esp.join() || e.prim !== (ord === phi) || bolas !== (ord || 0) || (ord && (phi % ord || new Set(esp).size !== ord || esp[ord - 1] !== 1 % n))) ruins.push(n + ',' + a); if (ord === phi) prim++; if (!ord) sem++; } }
    u.poe({ n: 7, a: 2 }); const st = document.querySelector('#lab-ordem .status').textContent; u.poe({ n: 7, a: 3 }); const st2 = document.querySelector('#lab-ordem .status').textContent; u.poe({ n: 12, a: 8 }); const st3 = document.querySelector('#lab-ordem .status').textContent + document.querySelector('#lab-ordem svg').textContent;
    return { ruins, n0, prim, sem, st, st2, st3 }; });
  ok(r.ruins.length === 0 && r.prim > 60 && r.sem > 100 && /só alcançam 3 dos 6/.test(r.st) && /raiz primitiva/.test(r.st2) && /nenhuma potência/.test(r.st3), `laboratório da ordem: nos ${r.n0} pares (n até 31, base menor que n), a ordem e o ciclo são os refeitos à parte com inteiros grandes; o ciclo não repete resto, termina em 1 e seu tamanho divide φ(n); ${r.prim} casos são raiz primitiva e em ${r.sem} a ordem não existe, e a tela diz` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const t = await p.evaluate(() => { const u = SIM.olPrimitivas._ult, ruins = []; const mdc = (a, b) => (b ? mdc(b, a % b) : a), phi = (n) => { let c = 0; for (let k = 1; k <= n; k++) if (mdc(k, n) === 1) c++; return c; };
    u.PS.forEach((pp) => { u.poe({ p: pp }); const e = u.est(); let bom = e.p === pp && e.ords.length === pp - 1; const cont = {};
      for (let a = 1; a < pp; a++) { let ord = 0, x = 1n; do { x = (x * BigInt(a)) % BigInt(pp); ord++; } while (x !== 1n); if (e.ords[a - 1] !== ord) bom = false; cont[ord] = (cont[ord] || 0) + 1; }
      for (let d = 1; d < pp; d++) { if ((pp - 1) % d === 0 ? (cont[d] !== phi(d) || e.cont[d] !== phi(d)) : cont[d]) bom = false; }
      const verdes = [...document.querySelectorAll('#lab-primitivas svg rect[data-p="1"]')].map((x) => +x.dataset.a); if (verdes.join() !== e.prims.join() || e.prims.length !== phi(pp - 1) || e.phi !== phi(pp - 1) || document.querySelectorAll('#lab-primitivas svg rect').length !== pp - 1) bom = false; if (!bom) ruins.push(pp); });
    u.poe({ p: 11 }); const pr = u.est().prims.join(), st = document.querySelector('#lab-primitivas .status').textContent;
    return { ruins, n: u.PS.length, pr, st }; });
  ok(t.ruins.length === 0 && t.n === 10 && t.pr === '2,6,7,8' && /2, 6, 7, 8/.test(t.st), `laboratório das raízes primitivas: para os ${t.n} primos de 3 a 31, cada ordem é a refeita à parte, para cada divisor d de p − 1 há exatamente φ(d) restos de ordem d, e as casas verdes são as φ(p − 1) raízes primitivas (módulo 11: 2, 6, 7, 8)` + (t.ruins.length ? ' → ' + t.ruins.join('; ') : ''));
};
