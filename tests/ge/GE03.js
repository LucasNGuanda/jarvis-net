// GE03: cilindro e planificação (áreas e volume contra somas numéricas) e o corte paralelo ao eixo (corda).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Cilindro._ult, ruins = [];
    for (let r = 0.5; r <= 2; r += 0.25) for (let h = 1; h <= 4; h += 0.5) { u.poe({ r, h }); const e = u.est();
      /* à parte: o cilindro como prisma regular de 20 000 lados inscrito (perímetro e área da base por trigonometria) e o volume como soma de 2000 anéis finos */
      const n = 20000, per = 2 * n * r * Math.sin(Math.PI / n), ab = (n / 2) * r * r * Math.sin(2 * Math.PI / n); let vol = 0; const m = 2000; for (let i = 0; i < m; i++) { const x = (i + 0.5) * r / m; vol += 2 * Math.PI * x * (r / m) * h; }
      if (Math.abs(e.volta - per) > 1e-6 || Math.abs(e.al - per * h) > 1e-5 || Math.abs(e.ab - ab) > 1e-6 || Math.abs(e.at - (per * h + 2 * ab)) > 1e-5 || Math.abs(e.vol - vol) > 1e-9 * (1 + vol) || Math.abs(e.mer - 2 * r * h) > 1e-12) ruins.push(r + '/' + h); }
    u.poe({ r: 1, h: 3 }); const lt = document.querySelector('#lab-cil .leitor').textContent, st = document.querySelector('#lab-cil').textContent; u.poe({ r: 1, h: 2 }); const eq = /equilátero/.test(document.querySelector('#lab-cil').textContent); u.poe({ r: 1, h: 3 });
    return { ruins, lt: /6π ≈ 18,85/.test(lt) && /8π ≈ 25,13/.test(lt) && /3π ≈ 9,42/.test(lt), st: /6,28/.test(st), eq, circ: document.querySelectorAll('#lab-cil svg circle, #lab-cil svg ellipse').length }; });
  ok(a.ruins.length === 0 && a.lt && a.st && a.eq, 'laboratório do cilindro: volta da base, áreas e volume coincidem com um prisma inscrito de 20 000 lados e com a soma de 2000 anéis; raio 1 e altura 3: lateral 6π ≈ 18,85, total 8π ≈ 25,13, volume 3π ≈ 9,42, retângulo de 6,28 por 3; com h = 2r o texto avisa que é o cilindro equilátero' + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3CorteCil._ult, ruins = []; for (let d = 0; d <= 1.9001; d += 0.1) { u.poe({ d }); const e = u.est();
      /* à parte: a corda medida por bisseção do ponto da circunferência x² + y² = 4 com x = d */
      let lo = 0, hi = 2; for (let i = 0; i < 60; i++) { const y = (lo + hi) / 2; if (d * d + y * y < 4) lo = y; else hi = y; }
      if (Math.abs(e.w - 2 * lo) > 1e-9 || Math.abs(e.area - 6 * lo) > 1e-9) ruins.push(d.toFixed(1)); }
    u.poe({ d: 0 }); const mer = u.est(); u.poe({ d: 1.2 }); const e = u.est(); return { ruins, mer: mer.w === 4 && mer.area === 12, e: e.w.toFixed(3) + ' ' + e.area.toFixed(3) }; });
  ok(b.ruins.length === 0 && b.mer && b.e === '3.200 9.600', 'laboratório do corte paralelo ao eixo: a largura do corte coincide com a corda achada por bisseção na circunferência, em todas as distâncias; pelo eixo, 4 por 3 (seção meridiana, área 12); a 1,2 do eixo: largura 3,2 e área 9,6' + (b.ruins.length ? ' → ' + b.ruins.join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await arrasta('#lab-cil', 'r', 900); await arrasta('#lab-cil', 'h', -900); const c1 = await p.evaluate(() => SIM.g3Cilindro._ult.est());
  await arrasta('#lab-ccil', 'd', -900); const c2 = await p.evaluate(() => SIM.g3CorteCil._ult.est());
  ok(c1.r === 2 && c1.h === 1 && c2.d === 0 && c2.w === 4, `arrasto real com o mouse: raio até 2 (${c1.r}), altura até 1 (${c1.h}); plano até o eixo (${c2.d}), corte de largura ${c2.w}`);
};
