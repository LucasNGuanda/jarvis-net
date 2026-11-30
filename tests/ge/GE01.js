// GE01: prisma regular (contagem, áreas e volume contra contas à parte) e prisma oblíquo (Cavalieri: o volume não muda).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Prisma._ult, ruins = [];
    for (let n = 3; n <= 8; n++) for (let l = 1; l <= 2.5; l += 0.5) for (let h = 1; h <= 4; h += 0.5) { u.poe({ n, l, h }); const e = u.est();
      /* à parte: a base como n triângulos de vértice no centro (apótema = l / (2 tg(180°/n))) */
      const ap = l / (2 * Math.tan(Math.PI / n)), ab = n * (l * ap / 2), al = n * l * h;
      if (e.V !== 2 * n || e.A !== 3 * n || e.F !== n + 2 || Math.abs(e.ab - ab) > 1e-9 || Math.abs(e.al - al) > 1e-9 || Math.abs(e.at - (al + 2 * ab)) > 1e-9 || Math.abs(e.vol - ab * h) > 1e-9) ruins.push([n, l, h].join('/')); }
    u.poe({ n: 6, l: 2, h: 3 }); const lt = document.querySelector('#lab-pri .leitor').textContent; return { ruins, lt: /12, 18, 8/.test(lt) && /10,392/.test(lt) && /36/.test(lt) && /31,177/.test(lt) }; });
  ok(a.ruins.length === 0 && a.lt, 'laboratório do prisma regular: para 3 a 8 lados, toda aresta e toda altura, a contagem é 2n, 3n, n + 2 e as áreas e o volume (medidos nos vértices do sólido desenhado) coincidem com a conta à parte; hexagonal de aresta 2 e altura 3: 12, 18, 8; base 10,392; lateral 36; volume 31,177' + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3Obliquo._ult, ruins = []; for (let s = 0; s <= 4; s += 0.25) for (let h = 1; h <= 4; h += 0.5) for (const az of [-90, 20, 140]) { u.poe({ s, h, az }); const e = u.est();
      if (Math.abs(e.vol - 4 * h) > 1e-9 || Math.abs(e.ab - 4) > 1e-9 || Math.abs(e.aresta - Math.hypot(s, h)) > 1e-9 || Math.abs(e.al - (4 * h + 4 * Math.hypot(s, h))) > 1e-9) ruins.push(s + '/' + h); }
    u.poe({ s: 4, h: 3 }); const lt = document.querySelector('#lab-obl .leitor').textContent; u.poe({ s: 2, h: 3, az: 20 }); return { ruins, lt: /12/.test(lt) && /5/.test(lt) }; });
  ok(b.ruins.length === 0 && b.lt, 'laboratório do prisma oblíquo: em toda inclinação o volume é 4 × altura (base 2 × 2), a aresta lateral é a hipotenusa e a área lateral é 4h + 4·aresta (duas faces paralelogramo e duas retângulo); com deslocamento 4 e altura 3: volume 12, aresta 5' + (b.ruins.length ? ' → ' + b.ruins.slice(0, 6).join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await p.evaluate(() => SIM.g3Prisma._ult.poe({ n: 6, l: 2, h: 3 })); await arrasta('#lab-pri', 'n', 900); await arrasta('#lab-pri', 'h', -900); const c1 = await p.evaluate(() => SIM.g3Prisma._ult.est());
  await arrasta('#lab-obl', 's', -900); const c2 = await p.evaluate(() => SIM.g3Obliquo._ult.est());
  ok(c1.n === 8 && c1.h === 1 && c1.l === 2 && c2.s === 0 && Math.abs(c2.aresta - c2.h) < 1e-9, `arrasto real com o mouse: lados da base até 8 (${c1.n}), altura até 1 (${c1.h}); no oblíquo, deslocamento até 0 (${c2.s}): o prisma fica reto e a aresta vira a altura`);
};
