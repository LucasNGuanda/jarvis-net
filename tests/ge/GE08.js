// GE08: sólido gerado por um trapézio (volume por partes × pelo baricentro × arruelas × malha desenhada) e o toro.
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.g3Revolve._ult, ruins = []; let n = 0; const fator = (48 / (2 * Math.PI)) * Math.sin((2 * Math.PI) / 48);
    for (let a0 = 0; a0 <= 1.5; a0 += 0.5) for (let w1 = 0.5; w1 <= 2.5; w1 += 0.5) for (let w2 = 0; w2 <= 2.5; w2 += 0.5) for (let h = 1; h <= 3; h += 1) { u.poe({ a: a0, w1, w2, h }); const e = u.est(); n++;
      /* à parte: 4000 arruelas (raio de fora varia linearmente de a + w1 a a + w2; raio de dentro a) */
      let v = 0, ar = 0, mom = 0; const m = 4000; for (let i = 0; i < m; i++) { const z = (i + 0.5) * h / m, ro = a0 + w1 + (w2 - w1) * z / h; v += Math.PI * (ro * ro - a0 * a0) * h / m; ar += (ro - a0) * h / m; mom += ((ro + a0) / 2) * (ro - a0) * h / m; }
      const t = (x, y) => Math.abs(x - y) <= 1e-6 * (1 + Math.abs(y));
      if (!t(e.vol, v) || !t(e.vpartes, v) || !t(e.b.area, ar) || !t(e.b.x, mom / ar) || Math.abs(e.vmalha / e.vol - fator) > 1e-9) ruins.push([a0, w1, w2, h].join('/')); }
    u.poe({ a: 0, w1: 2, w2: 1, h: 2 }); const lt = document.querySelector('#lab-rev .leitor').textContent, tx = document.querySelector('#lab-rev').textContent; u.poe({ a: 1, w1: 2, w2: 2, h: 2 }); const tubo = /tubo/.test(document.querySelector('#lab-rev').textContent), e2 = u.est(); u.poe({ a: 0, w1: 2, w2: 0, h: 2 }); const cone = /<b>cone<\/b>|varre um cone/.test(document.querySelector('#lab-rev').innerHTML); u.poe({ a: 0, w1: 2, w2: 1, h: 2 });
    return { ruins, n, lt: (lt.match(/4,667π/g) || []).length, tronco: /tronco de cone/.test(tx), tubo, vt: (e2.vol / Math.PI).toFixed(4), cone }; });
  ok(a.ruins.length === 0 && a.n === 360 && a.lt === 2 && a.tronco && a.tubo && a.vt === '16.0000' && a.cone, `laboratório da figura que gira: em ${a.n} figuras (trapézios, retângulos e triângulos, encostados no eixo ou afastados), o volume pelo baricentro, o volume por partes e a soma de 4000 arruelas coincidem; a área e a distância do baricentro conferem com a integração; a malha desenhada tem o volume esperado para 48 lados; trapézio 2, 1, altura 2: 4,667π nos dois leitores; retângulo afastado: "tubo", 16π; largura zero em cima: cone` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 5).join(' ') : ''));
  const b = await p.evaluate(() => { const u = SIM.g3Toro._ult, ruins = []; for (let R = 1.5; R <= 3; R += 0.25) for (let r = 0.25; r <= 1.25; r += 0.25) { u.poe({ R, r }); const e = u.est();
      /* à parte: volume por 4000 arruelas e área por 4000 faixas (2π · distância ao eixo · arco) */
      let v = 0, s = 0; const m = 4000; for (let i = 0; i < m; i++) { const z = -r + (i + 0.5) * 2 * r / m, c = Math.sqrt(r * r - z * z); v += Math.PI * ((R + c) ** 2 - (R - c) ** 2) * 2 * r / m; const t = (i + 0.5) * 2 * Math.PI / m; s += 2 * Math.PI * (R + r * Math.cos(t)) * r * 2 * Math.PI / m; }
      if (Math.abs(e.vol - v) > 2e-4 * v || Math.abs(e.area - s) > 1e-6 * s) ruins.push(R + '/' + r); }
    u.poe({ R: 2, r: 1 }); const lt = document.querySelector('#lab-toro .leitor').textContent; u.poe({ R: 2.25, r: 0.75 }); return { ruins, lt: /4π² ≈ 39,48/.test(lt) && /8π² ≈ 78,96/.test(lt) }; });
  ok(b.ruins.length === 0 && b.lt, 'laboratório do toro: volume 2π²Rr² e área 4π²Rr coincidem com a soma de 4000 arruelas e de 4000 faixas em todos os tamanhos; R = 2 e r = 1: volume 4π² ≈ 39,48 e área 8π² ≈ 78,96' + (b.ruins.length ? ' → ' + b.ruins.join() : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  const antes = await p.evaluate(() => SIM.g3Revolve._ult.est()); await arrasta('#lab-rev', 'a', 900); const c1 = await p.evaluate(() => SIM.g3Revolve._ult.est());
  await arrasta('#lab-toro', 'r', -900); const c2 = await p.evaluate(() => SIM.g3Toro._ult.est());
  ok(c1.a === 1.5 && Math.abs(c1.b.area - antes.b.area) < 1e-12 && c1.vol > antes.vol && c2.r === 0.25, `arrasto real com o mouse: afastando a figura até 1,5 do eixo, a área não muda (${c1.b.area}) e o volume cresce (${(antes.vol / Math.PI).toFixed(3)}π → ${(c1.vol / Math.PI).toFixed(3)}π); raio do círculo do toro até 0,25 (${c2.r})`);
};
