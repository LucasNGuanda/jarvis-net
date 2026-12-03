// DM05: pombos e casas; restos como casas.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olPombos._ult, ruins = []; let n0 = 0, acima = 0;
    for (let n = 1; n <= 60; n += 3) for (let k = 1; k <= 12; k++) { const teto = Math.ceil(n / k);
      u.poe({ n, k, modo: 'espalha' }); let e = u.est(); n0++; const bol = document.querySelectorAll('#lab-pombos [data-p]').length;
      if (e.casas.length !== k || e.casas.reduce((a, b) => a + b, 0) !== n || Math.max(...e.casas) !== teto || e.teto !== teto || bol !== n) ruins.push('espalha ' + n + ',' + k);
      for (let sem = 1; sem <= 5; sem++) { u.poe({ n, k, modo: 'sorte', sem }); e = u.est(); n0++; const mx = Math.max(...e.casas); if (e.casas.reduce((a, b) => a + b, 0) !== n || mx < teto || e.max !== mx) ruins.push('sorte ' + n + ',' + k + ',' + sem); if (mx > teto) acima++; } }
    u.poe({ n: 20, k: 6, modo: 'sorte', sem: 3 }); const a = u.est().casas.join(); u.semente(4); const d = u.est().casas.join(); u.semente(3); const b = u.est().casas.join(); document.querySelector('#lab-pombos [data-b=novo]').click(); const c = u.est().sem;
    u.poe({ n: 14, k: 4, modo: 'espalha' }); const st = document.querySelector('#lab-pombos .status').textContent; u.poe({ n: 999, k: 99 }); const l = u.est();
    return { ruins, n0, acima, igual: a === b, muda: a !== d, c, st, l: l.n + '|' + l.k }; });
  ok(r.ruins.length === 0 && r.igual && r.muda && r.c === 4 && r.acima > 50 && /pelo menos 4/.test(r.st) && r.l === '60|12', `laboratório dos pombos: em ${r.n0} distribuições a soma das casas é o número de pombos e há uma bolinha por pombo; espalhando o máximo, a casa mais cheia é exatamente o teto de n/k; ao acaso nunca fica abaixo do teto (e ficou acima em ${r.acima} sorteios: o teste não passa por falta de caso); a mesma semente repete a distribuição; os limites dos controles valem` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const a = await p.evaluate(() => { const u = SIM.olRestos._ult, ruins = []; let n0 = 0, semPar = 0, sorte = 0;
    for (let m = 2; m <= 12; m++) for (let qt = 2; qt <= 13; qt++) for (let sem = 1; sem <= 6; sem++) { u.poe({ m, qt, sem }); const e = u.est(); n0++;
      const dist = new Set(e.nums).size === qt && e.nums.length === qt && e.nums.every((x) => x >= 1 && x <= 99); const lugar = e.casas.every((c, i) => c.every((x) => x % m === i)) && e.casas.reduce((s, c) => s + c.length, 0) === qt;
      const restos = new Set(e.nums.map((x) => x % m)).size, temPar = restos < qt; const parOk = e.par ? (e.par[0] !== e.par[1] && (e.par[0] - e.par[1]) % m === 0 && e.nums.includes(e.par[0]) && e.nums.includes(e.par[1])) : true;
      if (!dist || !lugar || !!e.par !== temPar || !parOk || e.garantido !== (qt > m) || (qt > m && !e.par)) ruins.push([m, qt, sem].join(',')); if (!e.par) semPar++; if (e.par && qt <= m) sorte++; }
    u.poe({ m: 7, qt: 8, sem: 1 }); const st1 = document.querySelector('#lab-restos .status').textContent; u.poe({ m: 12, qt: 3, sem: 1 }); const st2 = document.querySelector('#lab-restos .status').textContent; const s0 = u.est().sem; document.querySelector('#lab-restos [data-b=novo]').click();
    return { ruins, n0, semPar, sorte, st1, st2, c: u.est().sem - s0 }; });
  ok(a.ruins.length === 0 && a.semPar > 20 && a.sorte > 20 && /com certeza/.test(a.st1) && /não garante/.test(a.st2) && a.c === 1, `laboratório dos restos: em ${a.n0} sorteios os números são distintos, cada um está na casa do seu resto, o par mostrado tem diferença múltipla de m, e com mais números que casas o par sempre existe; com menos, houve ${a.semPar} sorteios sem par e ${a.sorte} com par por sorte (o texto diz "não garante")` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 4).join('; ') : ''));
};
