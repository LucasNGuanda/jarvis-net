// GE09: esfera cortada por um plano (seção, calota, área e volume contra somas numéricas) e a comparação de Cavalieri com o cilindro sem os dois cones.
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Esfera._ult, ruins = [];
    for (let R = 1; R <= 2.5; R += 0.25) for (let i = 0; i <= 19; i++) { const f = i * 0.05; u.poe({ R, f }); const e = u.est(), d = f * R, h = R - d;
      /* à parte: volume por 4000 discos, área por 4000 faixas (2π·raio·comprimento do arco), e o mesmo para a calota acima do plano */
      const n = 4000; let vol = 0, area = 0, vc = 0, ac = 0;
      for (let k = 0; k < n; k++) { const z0 = -R + (2 * R * k) / n, z1 = z0 + (2 * R) / n, zm = (z0 + z1) / 2, r2 = R * R - zm * zm, dv = Math.PI * r2 * (z1 - z0), r0 = Math.sqrt(Math.max(0, R * R - z0 * z0)), r1 = Math.sqrt(Math.max(0, R * R - z1 * z1)), da = Math.PI * (r0 + r1) * Math.hypot(r1 - r0, z1 - z0); vol += dv; area += da; }
      for (let k = 0; k < n; k++) { const z0 = d + (h * k) / n, z1 = z0 + h / n, zm = (z0 + z1) / 2, r0 = Math.sqrt(Math.max(0, R * R - z0 * z0)), r1 = Math.sqrt(Math.max(0, R * R - z1 * z1)); vc += Math.PI * (R * R - zm * zm) * (z1 - z0); ac += Math.PI * (r0 + r1) * Math.hypot(r1 - r0, z1 - z0); }
      const tol = (x, y) => Math.abs(x - y) <= 2e-4 * (1 + Math.abs(y));
      if (Math.abs(e.r - Math.sqrt(R * R - d * d)) > 1e-12 || Math.abs(Math.hypot(e.r, e.d) - R) > 1e-12 || !tol(e.vol, vol) || !tol(e.area, area) || !tol(e.cal.vol, vc) || !tol(e.cal.area, ac) || Math.abs(e.cal.r - e.r) > 1e-9) ruins.push(R + '/' + f.toFixed(2)); }
    u.poe({ R: 2, f: 0.6 }); const lt = document.querySelector('#lab-esf .leitor').textContent; return { ruins, lt: /1,2/.test(lt) && /1,6/.test(lt) && /16π/.test(lt) && /10,667π/.test(lt) && /3,2π/.test(lt) }; });
  ok(a.ruins.length === 0 && a.lt, 'laboratório da esfera: o raio da seção fecha o triângulo retângulo com d e R; volume e área da esfera e da calota coincidem com a soma de 4000 discos e de 4000 faixas, em todos os raios e posições do plano; raio 2 e plano a 1,2 do centro: seção de raio 1,6, área 16π, volume 10,667π, calota de área 3,2π' + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3EsferaCav._ult, ruins = []; let somaE = 0, somaC = 0; const passo = 0.1;
    for (let i = -18; i <= 18; i++) { const d = i / 10; u.poe({ d }); const e = u.est();
      /* à parte: área do círculo e da coroa contando quadradinhos de lado 0,005 numa grade */
      let ne = 0, nc = 0; const q = 0.005; for (let x = -2 + q / 2; x < 2; x += q) for (let y = -2 + q / 2; y < 2; y += q) { const s = x * x + y * y; if (s + d * d <= 4) ne++; if (s <= 4 && s >= d * d) nc++; }
      if (Math.abs(e.aE - ne * q * q) > 0.02 || Math.abs(e.aC - nc * q * q) > 0.02 || Math.abs(e.aE - e.aC) > 1e-9) ruins.push(d); }
    u.poe({ d: 1 }); const lt = document.querySelector('#lab-cav .leitor').textContent, e1 = u.est(); return { ruins, lt: (lt.match(/3π ≈ 9,42/g) || []).length, r: e1.r.toFixed(3) }; });
  ok(b.ruins.length === 0 && b.lt === 2 && b.r === '1.732', 'laboratório de Cavalieri: em 37 alturas, a área do círculo da esfera e a da coroa do cilindro sem os cones coincidem com a contagem de quadradinhos numa grade e são iguais entre si; na altura 1: círculo de raio 1,732 e as duas áreas 3π ≈ 9,42' + (b.ruins.length ? ' → ' + b.ruins.join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await arrasta('#lab-esf', 'f', -900); await arrasta('#lab-esf', 'R', 900); const c1 = await p.evaluate(() => SIM.g3Esfera._ult.est());
  await arrasta('#lab-cav', 'd', 900); const c2 = await p.evaluate(() => SIM.g3EsferaCav._ult.est());
  ok(c1.f === 0 && c1.R === 2.5 && Math.abs(c1.r - 2.5) < 1e-12 && c2.d === 1.8, `arrasto real com o mouse: plano até o centro (${c1.f}) dá o círculo máximo (raio ${c1.r}); raio da esfera até 2,5; altura do corte até 1,8 (${c2.d})`);
};
