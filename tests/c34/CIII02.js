// CIII02: teia polar (área e integral contra soma em grade cartesiana) e coordenadas esféricas (caixinha contra contagem de pontos).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.c3Polares._ult, ruins = []; let n = 0; const R = Math.PI / 180;
    for (const [r1, r2, g1, g2] of [[1, 3, 0, 90], [0.5, 4.5, 30, 200], [2, 5, 10, 350], [1.5, 2, 45, 60], [1, 4, 100, 280], [3, 5, 0, 180]]) for (const nd of [2, 4, 8, 16]) { u.poe({ nd, r1, r2, t1: g1 * R, t2: g2 * R }); const e = u.est(); n++;
      /* à parte: grade cartesiana de 700 × 700 pontos médios; um ponto entra se r1 ≤ r ≤ r2 e o ângulo está entre g1 e g2 */
      const N = 700, L = 5.2, h = (2 * L) / N; let ar = 0, i2 = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -L + (i + 0.5) * h, y = -L + (j + 0.5) * h, r = Math.hypot(x, y); let t = Math.atan2(y, x) / R; if (t < 0) t += 360; if (r >= r1 && r <= r2 && t >= g1 && t <= g2) { ar += h * h; i2 += (x * x + y * y) * h * h; } }
      if (Math.abs(e.area - ar) > 0.01 * ar + 0.02 || Math.abs(e.i2 - i2) > 0.01 * i2 + 0.05 || Math.abs(e.soma - e.area) > 1e-9 || !(e.c1 > e.c0) || Math.abs(e.c1 / e.c0 - (r2 - e.dr / 2) / (r1 + e.dr / 2)) > 1e-9 || e.nd !== nd) ruins.push([r1, r2, g1, g2, nd, e.area.toFixed(3), ar.toFixed(3)].join('/')); }
    u.poe({ nd: 4, r1: 1, r2: 3, t1: 0, t2: Math.PI / 2 }); const lt = document.querySelector('#lab-polares .leitor').textContent, e = u.est();
    return { ruins, n, lt: /6,2832/.test(lt) && /31,416/.test(lt), cel: [e.c0.toFixed(4), e.c1.toFixed(4)].join(), bts: document.querySelectorAll('#lab-polares [data-n]').length }; });
  ok(a.ruins.length === 0 && a.n === 24 && a.lt && a.bts === 4, `laboratório da teia polar: em ${a.n} casos (6 regiões × 4 divisões), a área e a integral de x² + y² coincidem com uma soma em grade cartesiana de 700 × 700; a soma de r·Δr·Δθ dá a área; a célula de fora é maior que a de dentro, na razão dos raios médios; quarto de coroa de 1 a 3: área 2π = 6,2832 e integral 10π = 31,416; células ${a.cel}` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 4).join(' ') : ''));
  const b = await p.evaluate(() => { const u = SIM.c3Esfericas._ult, ruins = [], R = Math.PI / 180; let n = 0;
    for (const ro of [1, 2, 3]) for (const fi of [15, 60, 90, 140]) for (const te of [0, 40, 200]) { u.poe({ ro, fi, te }); const e = u.est(); n++;
      /* à parte: volume da caixinha por soma de ponto médio em 40³ células de ρ² sen φ, e posição por rotações sucessivas */
      const M = 40; let v = 0; for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) { const r = ro + ((i + 0.5) * 0.5) / M, f = fi * R + ((j + 0.5) * 15 * R) / M; v += r * r * Math.sin(f) * (0.5 / M) * ((15 * R) / M) * (15 * R); }
      const s = ro * Math.sin(fi * R), P = [s * Math.cos(te * R), s * Math.sin(te * R), ro * Math.cos(fi * R)];
      if (Math.abs(e.vcx - v) > 1e-4 * v || Math.hypot(e.p[0] - P[0], e.p[1] - P[1], e.p[2] - P[2]) > 1e-9 || Math.abs(Math.hypot(...e.p) - ro) > 1e-9 || Math.abs(e.jac - ro * s) > 1e-9) ruins.push([ro, fi, te].join('/')); }
    u.poe({ ro: 2, fi: 90, te: 0 }); const lt = document.querySelector('#lab-esfericas .leitor').textContent; u.poe({ ro: 2.5, fi: 60, te: 40 }); return { ruins, n, lt: /2/.test(lt) && /fator/.test(lt) }; });
  ok(b.ruins.length === 0 && b.n === 36 && b.lt, `laboratório das esféricas: em ${b.n} posições, o ponto coincide com a conta por projeções, a distância à origem é ρ, o fator é ρ² sen φ e o volume exato da caixinha coincide com uma soma de 1 600 pedaços` + (b.ruins.length ? ' → ' + b.ruins.slice(0, 4).join(' ') : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  await (await p.$('#lab-esfericas')).scrollIntoViewIfNeeded(); const [x, y] = await alca('#lab-esfericas', 'ro'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 400, y + 3, { steps: 6 }); await p.mouse.move(x + 900, y, { steps: 6 }); await p.mouse.up(); const c1 = await p.evaluate(() => SIM.c3Esfericas._ult.est());
  await (await p.$('#lab-polares')).scrollIntoViewIfNeeded(); await (await p.$('#lab-polares [data-n="8"]')).click(); const c2 = await p.evaluate(() => SIM.c3Polares._ult.est());
  ok(c1.ro === 3 && c2.nd === 8, `arrasto real com o mouse: o botão ρ vai até 3 (${c1.ro}); o clique em "8" muda as divisões (${c2.nd})`);
};
