// GE04: cone e planificação (geratriz, setor, áreas e volume contra contas à parte) e o corte paralelo à base (cone pequeno e tronco).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Cone._ult, ruins = [];
    for (let r = 0.5; r <= 2.5; r += 0.25) for (let h = 0.5; h <= 4; h += 0.25) { u.poe({ r, h }); const e = u.est();
      /* à parte: pirâmide regular inscrita de 20 000 lados (lateral = n triângulos) e volume por 4000 discos */
      const n = 20000, l = 2 * r * Math.sin(Math.PI / n), apo = Math.hypot(h, r * Math.cos(Math.PI / n)), al = n * l * apo / 2; let vol = 0; const m = 4000; for (let i = 0; i < m; i++) { const z = (i + 0.5) * h / m, rr = r * (1 - z / h); vol += Math.PI * rr * rr * h / m; }
      const arco = e.teta * Math.PI / 180 * e.g;
      if (Math.abs(e.g - Math.sqrt(r * r + h * h)) > 1e-12 || Math.abs(arco - 2 * Math.PI * r) > 1e-9 || Math.abs(e.al - al) > 1e-5 || Math.abs(e.at - al - Math.PI * r * r) > 1e-5 || Math.abs(e.vol - vol) > 1e-6 * (1 + vol) || e.teta >= 360) ruins.push(r + '/' + h); }
    u.poe({ r: 1.5, h: 2 }); const lt = document.querySelector('#lab-con .leitor').textContent; u.poe({ r: 1, h: Math.sqrt(3) }); u.poe({ r: 1.5, h: 2 });
    return { ruins, lt: /2,5/.test(lt) && /216°/.test(lt) && /3,75π/.test(lt) && /1,5π/.test(lt), setor: document.querySelectorAll('#lab-con svg [data-t=setor], #lab-con svg path').length }; });
  ok(a.ruins.length === 0 && a.lt && a.setor >= 1, 'laboratório do cone: a geratriz é a hipotenusa, o arco do setor (ângulo × geratriz) é igual à volta da base, a área lateral coincide com a de uma pirâmide inscrita de 20 000 lados e o volume com a soma de 4000 discos; raio 1,5 e altura 2: g = 2,5, setor de 216°, lateral 3,75π, volume 1,5π' + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3TroncoCone._ult, ruins = []; for (let d = 0.5; d <= 3.5; d += 0.25) { u.poe({ d }); const e = u.est(), k = d / 4;
      let vt = 0; const m = 4000, ht = 4 - d; for (let i = 0; i < m; i++) { const z = (i + 0.5) * ht / m, rr = 2 - (2 - e.r) * z / ht; vt += Math.PI * rr * rr * ht / m; }
      if (Math.abs(e.r - 2 * k) > 1e-12 || Math.abs(e.rv - k ** 3) > 1e-12 || Math.abs(e.vt - e.vdif) > 1e-9 || Math.abs(e.vt - vt) > 1e-5 || Math.abs(e.gt - Math.hypot(2 - e.r, ht)) > 1e-12 || Math.abs(e.alt - (Math.PI * 2 * Math.hypot(2, 4) - Math.PI * e.r * Math.hypot(e.r, d))) > 1e-9) ruins.push(d); }
    u.poe({ d: 2 }); const lt = document.querySelector('#lab-tcon .leitor').textContent; return { ruins, lt: /0,5/.test(lt) && /0,125/.test(lt) && /0,667π/.test(lt) && /4,667π/.test(lt) }; });
  ok(b.ruins.length === 0 && b.lt, 'laboratório do tronco de cone: raio do corte = 2k, cone pequeno ÷ grande = k³, volume do tronco pela fórmula = diferença dos cones = soma de 4000 discos, geratriz por Pitágoras e área lateral π(R + r)g = diferença dos dois setores; na metade da altura: k = 0,5, pequeno 0,667π, tronco 4,667π' + (b.ruins.length ? ' → ' + b.ruins.join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await arrasta('#lab-con', 'r', -900); await arrasta('#lab-con', 'h', 900); const c1 = await p.evaluate(() => SIM.g3Cone._ult.est());
  await arrasta('#lab-tcon', 'd', 900); const c2 = await p.evaluate(() => SIM.g3TroncoCone._ult.est());
  ok(c1.r === 0.5 && c1.h === 4 && c2.d === 3.5, `arrasto real com o mouse: raio até 0,5 (${c1.r}), altura até 4 (${c1.h}); corte até 3,5 do vértice (${c2.d})`);
};
