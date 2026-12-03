// DES02: dois vetores (identidade e sobra) e a reta com o piso de x² + y².
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olCauchy._ult, ruins = []; let n0 = 0, iguais = 0;
    for (let a = -6; a <= 6; a += 1) for (let b = -6; b <= 6; b += 2) for (let c = -6; c <= 6; c += 1) for (let d = -6; d <= 6; d += 3) { u.poe({ a, b, c, d }); const e = u.est(); n0++;
      const esq = (a * a + b * b) * (c * c + d * d), dot = a * c + b * d, prop = a * d === b * c;
      if (e.esq !== esq || e.dot !== dot || e.dir !== dot * dot || e.esq < e.dir || e.sobra !== esq - dot * dot || e.sobra !== (a * d - b * c) ** 2 || e.igual !== prop || (e.sobra === 0) !== prop) ruins.push([a, b, c, d].join(',')); if (prop) iguais++; }
    u.poe({ a: 4, b: 1, c: 2, d: 3 }); const st = document.querySelector('#lab-cauchy .status').textContent, lt = document.querySelector('#lab-cauchy .leitor').textContent, par = !!document.querySelector('#lab-cauchy svg polygon[data-par]');
    u.poe({ a: 1, b: 2, c: 3, d: 6 }); const st2 = document.querySelector('#lab-cauchy .status').textContent;
    const s = document.querySelector('#lab-cauchy [data-v=a]'); s.value = '-5'; s.dispatchEvent(new Event('input', { bubbles: true })); const e3 = u.est();
    return { ruins, n0, iguais, st, lt, par, st2, a3: e3.a }; });
  ok(r.ruins.length === 0 && r.iguais > 50 && /221 = 121 \+ 100/.test(r.st) && /221/.test(r.lt) && r.par && /zero/.test(r.st2) && /caso de igualdade/.test(r.st2) && r.a3 === -5, `laboratório dos dois vetores: nas ${r.n0} combinações de coordenadas inteiras, os dois lados são os refeitos à parte, o esquerdo nunca fica abaixo do direito, a sobra é (ad − bc)² e só é zero com os vetores proporcionais (${r.iguais} casos); o deslizante muda o vetor` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const t = await p.evaluate(() => { const u = SIM.olRetaOrigem._ult, ruins = []; let n0 = 0;
    for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) for (let c = 1; c <= 10; c += 3) { let menor = Infinity, onde = 9; for (let i = -60; i <= 60; i += 4) { const tt = i / 10; u.poe({ a, b, c, t: tt }); const e = u.est(); n0++; const piso = (c * c) / (a * a + b * b);
        if (Math.abs(a * e.x + b * e.y - c) > 1e-9 || Math.abs(e.q - (e.x * e.x + e.y * e.y)) > 1e-9 || e.q < piso - 1e-9 || Math.abs(e.min - piso) > 1e-9 || Math.abs(e.q - (piso + tt * tt)) > 1e-9) ruins.push([a, b, c, tt].join(',')); if (e.q < menor) { menor = e.q; onde = tt; } }
      if (onde !== 0 || Math.abs(menor - (c * c) / (a * a + b * b)) > 1e-9) ruins.push('mínimo de ' + [a, b, c].join(',')); }
    u.poe({ a: 3, b: 4, c: 10, t: 0 }); const e0 = u.est(), st = document.querySelector('#lab-reta .status').textContent;
    u.poe({ a: 3, b: 4, c: 10, t: 2.5 }); const st2 = document.querySelector('#lab-reta .status').textContent, tem = ['line[data-reta]', 'circle[data-p]', 'circle[data-c]'].every((s) => document.querySelector('#lab-reta svg ' + s));
    return { ruins, n0, x0: e0.x, y0: e0.y, q0: e0.q, st, st2, tem }; });
  ok(t.ruins.length === 0 && Math.abs(t.x0 - 1.2) < 1e-9 && Math.abs(t.y0 - 1.6) < 1e-9 && Math.abs(t.q0 - 4) < 1e-9 && /pé da perpendicular/.test(t.st) && /acima do piso/.test(t.st2) && t.tem, `laboratório da reta: nas ${t.n0} posições (75 retas, 31 pontos em cada), o ponto está sempre sobre a reta, x² + y² nunca fica abaixo de c²/(a² + b²), vale piso + t² (Pitágoras, conta à parte) e o menor valor é no pé da perpendicular; para 3x + 4y = 10 o pé é (1,2; 1,6) e o piso é 4` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 4).join('; ') : ''));
};
