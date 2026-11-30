// GE02: pirâmide regular (apótemas, aresta, áreas e volume contra contas à parte) e o corte paralelo à base (k² e k³).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Piramide._ult, ruins = [];
    for (let n = 3; n <= 8; n++) for (let l = 1; l <= 3; l += 0.5) for (let h = 1; h <= 4; h += 0.5) { u.poe({ n, l, h }); const e = u.est();
      /* à parte: apótema e raio da base pela trigonometria do polígono; o resto por Pitágoras */
      const m = l / (2 * Math.tan(Math.PI / n)), r = l / (2 * Math.sin(Math.PI / n)), g = Math.hypot(h, m), ar = Math.hypot(h, r), ab = n * l * m / 2, al = n * l * g / 2;
      if (e.V !== n + 1 || e.A !== 2 * n || e.F !== n + 1 || Math.abs(e.m - m) > 1e-9 || Math.abs(e.g - g) > 1e-9 || Math.abs(e.aresta - ar) > 1e-9 || Math.abs(ar - Math.hypot(g, l / 2)) > 1e-9 || Math.abs(e.ab - ab) > 1e-9 || Math.abs(e.al - al) > 1e-9 || Math.abs(e.vol - ab * h / 3) > 1e-9 || !(h < e.g && e.g < e.aresta)) ruins.push([n, l, h].join('/')); }
    u.poe({ n: 4, l: 3, h: 2 }); const lt = document.querySelector('#lab-pir .leitor').textContent; return { ruins, lt: /1,5/.test(lt) && /2,5/.test(lt) && /15/.test(lt) && /24/.test(lt) && /6/.test(lt) }; });
  ok(a.ruins.length === 0 && a.lt, 'laboratório da pirâmide regular: para 3 a 8 lados, apótema da base, apótema, aresta lateral (pelos dois triângulos retângulos), áreas e volume medidos no sólido coincidem com a conta à parte, e sempre altura < apótema < aresta lateral; quadrangular de aresta 3 e altura 2: apótemas 1,5 e 2,5, lateral 15, total 24, volume 6' + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3CortePir._ult, ruins = []; for (let n = 3; n <= 6; n++) for (let d = 0.5; d <= 3.5; d += 0.25) { u.poe({ n, d }); const e = u.est(), k = d / 4, B = n * 9 / (4 * Math.tan(Math.PI / n)), tr = ((4 - d) / 3) * (B + B * k * k + Math.sqrt(B * B * k * k));
      if (Math.abs(e.ra - k * k) > 1e-9 || Math.abs(e.rv - k ** 3) > 1e-9 || Math.abs(e.vol - B * 4 / 3) > 1e-9 || Math.abs(e.vt - tr) > 1e-9) ruins.push(n + '/' + d); }
    u.poe({ n: 4, d: 2 }); const lt = document.querySelector('#lab-cor .leitor').textContent; return { ruins, lt: /0,25/.test(lt) && /0,125/.test(lt) && /1,5/.test(lt) && /10,5/.test(lt) }; });
  ok(b.ruins.length === 0 && b.lt, 'laboratório do corte: em todas as posições e bases, área do corte ÷ área da base = k², pirâmide pequena ÷ grande = k³ e o volume do tronco (diferença) coincide com (h/3)(B + b + √(Bb)); na metade da altura (base quadrada de lado 3, altura 4): 0,25, 0,125, pequena 1,5 e tronco 10,5' + (b.ruins.length ? ' → ' + b.ruins.slice(0, 6).join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await p.evaluate(() => SIM.g3Piramide._ult.poe({ n: 4, l: 3, h: 2 })); await arrasta('#lab-pir', 'h', 900); await arrasta('#lab-pir', 'n', -900); const c1 = await p.evaluate(() => SIM.g3Piramide._ult.est());
  await arrasta('#lab-cor', 'd', 900); const c2 = await p.evaluate(() => SIM.g3CortePir._ult.est());
  ok(c1.h === 4 && c1.n === 3 && c2.d === 3.5, `arrasto real com o mouse: altura até 4 (${c1.h}), lados até 3 (${c1.n}); corte até 3,5 do vértice (${c2.d})`);
};
