// GE06: cone com as esferas inscrita e circunscrita (tangência e equidistância medidas à parte) e o cilindro inscrito na esfera (máximo por varredura).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3InscCone._ult, ruins = []; let fora = 0, dentro = 0;
    for (let r = 1; r <= 2.5; r += 0.25) for (let h = 1.5; h <= 4; h += 0.25) { u.poe({ r, h }); const e = u.est();
      /* à parte, na seção meridiana (triângulo de vértices (−r, 0), (r, 0), (0, h)): distância do centro I = (0, ri) à reta do lado direito, e do centro O = (0, zc) aos três vértices */
      const dLado = Math.abs(h * 0 + r * e.ri - r * h) / Math.hypot(h, r), dV = [Math.hypot(r, e.zc), Math.hypot(-r, e.zc), Math.abs(h - e.zc)];
      /* e por bisseção: o maior círculo com centro no eixo, tangente à base, que não atravessa o lado */
      let lo = 0, hi = h / 2; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Math.abs(r * m - r * h) / Math.hypot(h, r) >= m) lo = m; else hi = m; }
      if (Math.abs(dLado - e.ri) > 1e-9 || dV.some((d) => Math.abs(d - e.Rc) > 1e-9) || Math.abs(lo - e.ri) > 1e-9 || Math.abs(e.g - Math.hypot(r, h)) > 1e-12) ruins.push(r + '/' + h);
      if (e.zc < -1e-9) fora++; else dentro++; if ((e.zc < -1e-9) !== (h < r - 1e-9)) ruins.push('centro ' + r + '/' + h); }
    u.poe({ r: 1.5, h: 2 }); const lt = document.querySelector('#lab-icone .leitor').textContent; u.poe({ r: 2.5, h: 1.5 }); const tx = document.querySelector('#lab-icone').textContent; u.poe({ r: 1.5, h: 2 });
    return { ruins, fora, dentro, lt: /2,5/.test(lt) && /0,75/.test(lt) && /1,563/.test(lt) && /0,438/.test(lt), tx: /abaixo da base/.test(tx) }; });
  ok(a.ruins.length === 0 && a.lt && a.tx && a.fora > 0 && a.dentro > 0, `laboratório do cone com as duas esferas: em todos os cones, o centro da inscrita está à distância do raio da base e da lateral (conferido também por bisseção do maior círculo que cabe), e o centro da circunscrita é equidistante do vértice e da borda da base; o centro fica abaixo da base exatamente quando a altura é menor que o raio (${a.fora} casos fora, ${a.dentro} dentro); raio 1,5 e altura 2: g = 2,5, inscrita 0,75, circunscrita 1,563, centro 0,438 acima da base` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 6).join() : ''));
  const b = await p.evaluate(() => { const u = SIM.g3CilEsfera._ult, ruins = []; let melhor = [0, 0];
    for (let i = 4; i <= 38; i++) { const h = i / 10; u.poe({ h }); const e = u.est(); if (Math.abs(e.rc * e.rc + h * h / 4 - 4) > 1e-12 || Math.abs(e.vol - Math.PI * e.rc * e.rc * h) > 1e-12 || Math.abs(e.frac - e.vol / (32 * Math.PI / 3)) > 1e-12) ruins.push(h); if (e.vol > melhor[1]) melhor = [h, e.vol]; }
    /* à parte: varredura fina do volume π(4 − h²/4)h */
    let fino = [0, 0]; for (let h = 0.001; h < 4; h += 0.001) { const v = Math.PI * (4 - h * h / 4) * h; if (v > fino[1]) fino = [h, v]; }
    u.poe({ h: 2.3 }); const tx = document.querySelector('#lab-cesf').textContent, e = u.est(); u.poe({ h: 2 });
    return { ruins, melhor: melhor[0], fino: fino[0].toFixed(3), frac: (fino[1] / (32 * Math.PI / 3)).toFixed(4), hmax: e.hmax.toFixed(4), tx: /máximo/.test(tx), f23: (100 * e.frac).toFixed(1) }; });
  ok(b.ruins.length === 0 && b.melhor === 2.3 && b.fino === '2.309' && b.hmax === '2.3094' && b.frac === '0.5774' && b.tx && b.f23 === '57.7', `laboratório do cilindro na esfera: raio² + (h/2)² = R² em todas as alturas; o maior volume entre as posições do botão é em h = ${b.melhor}, e a varredura fina dá h = ${b.fino} (2R/√3 = ${b.hmax}), com fração ${b.frac} da esfera (1/√3); em h = 2,3 o texto avisa que está no máximo (${b.f23}%)` + (b.ruins.length ? ' → ' + b.ruins.join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await arrasta('#lab-icone', 'r', 900); await arrasta('#lab-icone', 'h', -900); const c1 = await p.evaluate(() => SIM.g3InscCone._ult.est());
  await arrasta('#lab-cesf', 'h', 900); const c2 = await p.evaluate(() => SIM.g3CilEsfera._ult.est());
  ok(c1.r === 2.5 && c1.h === 1.5 && c1.zc < 0 && c2.h === 3.8, `arrasto real com o mouse: raio do cone até 2,5 e altura até 1,5 (centro da circunscrita ${c1.zc.toFixed(3)}, abaixo da base); altura do cilindro até 3,8 (${c2.h})`);
};
