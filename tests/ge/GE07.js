// GE07: posição relativa de duas retas no paralelepípedo (contra uma conta à parte, por minimização) e a reta inclinada (três perpendiculares).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Retas._ult, G3 = SIM.g3, m = u.m, n = G3.RETAS.length, ruins = [], cont = { paralelas: 0, concorrentes: 0, reversas: 0, coincidentes: 0 };
    var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], em = (P, d, t) => [P[0] + d[0] * t, P[1] + d[1] * t, P[2] + d[2] * t];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { u.poe({ r: i, s: j }); const e = u.est(), R1 = G3.RETAS[i], R2 = G3.RETAS[j], P = m.V[R1[1]], d1 = sub(m.V[R1[2]], P), Q = m.V[R2[1]], d2 = sub(m.V[R2[2]], Q);
      /* à parte: mesma direção se |cos| = 1; distância mínima por projeções alternadas (400 voltas) */
      const c = Math.abs(dot(d1, d2)) / Math.sqrt(dot(d1, d1) * dot(d2, d2)), par = c > 1 - 1e-12; let t = 0, s = 0;
      for (let k = 0; k < 400; k++) { t = dot(sub(em(Q, d2, s), P), d1) / dot(d1, d1); s = dot(sub(em(P, d1, t), Q), d2) / dot(d2, d2); }
      const w = sub(em(P, d1, t), em(Q, d2, s)), dist = Math.sqrt(dot(w, w)), tipo = par ? (dist < 1e-9 ? 'coincidentes' : 'paralelas') : dist < 1e-6 ? 'concorrentes' : 'reversas', ang = Math.acos(Math.min(1, c)) * 180 / Math.PI;
      cont[e.tipo]++; if (e.tipo !== tipo || Math.abs(e.dist - dist) > 1e-6 || Math.abs(e.ang - ang) > 1e-6) ruins.push(R1[0] + '/' + R2[0] + ':' + e.tipo + '≠' + tipo); }
    u.poe({ r: 'AB', s: 'CG' }); const e1 = u.est(), lt = document.querySelector('#lab-ret3 .leitor').textContent; u.poe({ r: 'AG', s: 'BH' }); const e2 = u.est(); u.poe({ r: 'AB', s: 'GH' });
    return { ruins, n, cont, e1: e1.tipo + ' ' + e1.ang.toFixed(1) + ' ' + e1.dist.toFixed(2), lt: /reversas/.test(lt) && /90/.test(lt), e2: e2.tipo, tracej: document.querySelectorAll('#lab-ret3 svg [style*="dasharray"]').length }; });
  ok(a.ruins.length === 0 && a.n === 21 && a.cont.coincidentes === 21 && a.e1 === 'reversas 90.0 3.00' && a.lt && a.e2 === 'concorrentes' && a.tracej >= 3, `laboratório das retas: nos ${a.n * a.n} pares de retas (arestas e diagonais), tipo, ângulo e distância coincidem com a conta à parte (direção pelo cosseno, distância por projeções alternadas); AB e CG: reversas, 90°, distância 3 (= BC); AG e BH: concorrentes; arestas escondidas tracejadas (${a.tracej}); contagem ${JSON.stringify(a.cont)}` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3Inclinada._ult, ruins = []; for (let h = 0.5; h <= 3.5; h += 0.5) for (let d = 0.5; d <= 3; d += 0.5) for (const az of [-120, 0, 30, 95]) { u.poe({ h, d, az }); const e = u.est();
      if (Math.abs(e.ap - Math.hypot(h, d)) > 1e-9 || Math.abs(e.teta - Math.atan2(h, d) * 180 / Math.PI) > 1e-9 || Math.abs(e.angR - 90) > 1e-9) ruins.push(h + '/' + d); }
    u.poe({ h: 3, d: 3, az: 30 }); const lt = document.querySelector('#lab-inc .leitor').textContent; u.poe({ h: 2, d: 2, az: 30 }); return { ruins, lt: /45/.test(lt) && /4,243/.test(lt) && /90/.test(lt) }; });
  ok(b.ruins.length === 0 && b.lt, 'laboratório da reta inclinada: AP = hipotenusa, θ = arctg(altura/projeção) e o ângulo entre AP e r é 90° em todas as posições e vistas; com altura 3 e projeção 3: θ = 45° e AP = 4,243' + (b.ruins.length ? ' → ' + b.ruins.slice(0, 6).join() : ''));
  /* arrasto de verdade */
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await p.evaluate(() => SIM.g3Retas._ult.poe({ r: 'AB', s: 'GH', az: 25 })); await arrasta('#lab-ret3', 's', 900); const c1 = await p.evaluate(() => SIM.g3Retas._ult.est());
  await arrasta('#lab-ret3', '_az', -900); const c2 = await p.evaluate(() => SIM.g3Retas._ult.est());
  await p.evaluate(() => SIM.g3Inclinada._ult.poe({ h: 2, d: 2, az: 30 })); await arrasta('#lab-inc', 'h', -900); const c3 = await p.evaluate(() => SIM.g3Inclinada._ult.est());
  const ult = await p.evaluate(() => SIM.g3.RETAS[SIM.g3.RETAS.length - 1][0]);
  ok(c1.s === ult && c1.r === 'AB' && c2.az === -180 && c3.h === 0.5 && c3.d === 2, `arrasto real com o mouse: o botão da reta s vai até a última reta (${c1.s}), o de girar a vista até −180° (${c2.az}) e a altura de P até 0,5 (${c3.h})`);
};
