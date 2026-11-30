// GE05: os cinco poliedros de Platão (contra a tabela conhecida e medidas à parte) e o corte dos cantos (Euler sempre 2).
module.exports = async (p, ok) => {
  const TAB = { tetraedro: [4, 6, 4, 3, 3], cubo: [8, 12, 6, 4, 3], octaedro: [6, 12, 8, 3, 4], dodecaedro: [20, 30, 12, 5, 3], icosaedro: [12, 30, 20, 3, 5] };
  const a = await p.evaluate((TAB) => { const u = SIM.g3Platao._ult, ruins = [], ids = [];
    for (let s = 0; s < 5; s++) { u.poe({ s }); const e = u.est(), t = TAB[e.id]; ids.push(e.id);
      /* à parte: a soma dos ângulos pelas faces da tabela, F·(p − 2)·180°; todas as arestas iguais; todo vértice com q arestas */
      if (!t || e.V !== t[0] || e.A !== t[1] || e.F !== t[2] || e.euler !== 2 || Math.abs(e.soma - t[2] * (t[3] - 2) * 180) > 1e-6 || Math.abs(e.soma - (e.V - 2) * 360) > 1e-6 || e.amax - e.amin > 1e-9 || e.graus.some((g) => g !== t[4]) || Object.keys(e.tipos).join() !== String(t[3]) || t[2] * t[3] !== 2 * e.A || e.V * t[4] !== 2 * e.A) ruins.push(e.id); }
    u.poe({ s: 3 }); const lt = document.querySelector('#lab-pla .leitor').textContent, tr = document.querySelectorAll('#lab-pla svg [style*="dasharray"]').length; u.poe({ s: 0 });
    return { ruins, ids: ids.join(), lt: /20/.test(lt) && /30/.test(lt) && /12/.test(lt) && /6\.480°/.test(lt), tr }; }, TAB);
  ok(a.ruins.length === 0 && a.ids === 'tetraedro,cubo,octaedro,dodecaedro,icosaedro' && a.lt && a.tr >= 5, 'laboratório dos poliedros de Platão: os cinco sólidos montados por coordenadas têm V, A, F da tabela, V − A + F = 2, todas as arestas iguais, o mesmo número de arestas em cada vértice, p·F = q·V = 2A e a soma dos ângulos medida nas faces = (V − 2)·360°; dodecaedro: 20, 30, 12 e 6480°; arestas escondidas tracejadas (' + a.tr + ')' + (a.ruins.length ? ' → ' + a.ruins.join() : ''));
  const b = await p.evaluate((TAB) => { const u = SIM.g3Trunca._ult, ruins = [], ids = Object.keys(TAB); let n = 0;
    for (let s = 0; s < 5; s++) for (let i = 0; i <= 10; i++) { const t = i * 0.05; u.poe({ s, t }); const e = u.est(), [V0, A0, F0, , q] = TAB[ids[s]]; n++;
      const esp = i === 0 ? [V0, A0, F0] : i === 10 ? [A0, 2 * A0, F0 + V0] : [2 * A0, 3 * A0, F0 + V0];
      if (e.V !== esp[0] || e.A !== esp[1] || e.F !== esp[2] || e.euler !== 2 || Math.abs(e.soma - (e.V - 2) * 360) > 1e-5 || (i > 0 && i < 10 && (e.V !== V0 * q || e.A !== A0 + V0 * q))) ruins.push(ids[s] + '/' + t.toFixed(2) + ':' + [e.V, e.A, e.F].join()); }
    /* com a fração 1/3, os de faces triangulares ficam com todas as arestas iguais (hexágonos regulares) */
    const ter = [0, 2, 4].map((s) => { const c = u.de(s, 1 / 3); return (c.amax / c.amin).toFixed(6) + ' ' + c.txt; });
    u.poe({ s: 1, t: 0.5 }); const cub = u.est().txt; u.poe({ s: 1, t: 0.25 }); return { ruins, n, ter, cub }; }, TAB);
  ok(b.ruins.length === 0 && b.n === 55 && b.ter[2] === '1.000000 12 pentágonos + 20 hexágonos' && b.ter[0] === '1.000000 4 triângulos + 4 hexágonos' && b.ter[1] === '1.000000 6 quadriláteros + 8 hexágonos' && b.cub === '8 triângulos + 6 quadriláteros', `laboratório do corte dos cantos: nos ${b.n} casos (5 poliedros × 11 tamanhos de corte), V − A + F = 2 e V, A, F são os previstos (corte parcial: 2A₀, 3A₀, F₀ + V₀; corte até o meio: A₀, 2A₀, F₀ + V₀); com a fração 1/3, o icosaedro vira 12 pentágonos + 20 hexágonos com todas as arestas iguais; o cubo cortado até o meio vira 8 triângulos + 6 quadriláteros` + (b.ruins.length ? ' → ' + b.ruins.slice(0, 5).join(' ') : ''));
  const alca = async (lab, nome) => { const bb = await (await p.$(`${lab} circle[data-p="${nome}"]`)).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const arrasta = async (lab, nome, dx) => { await (await p.$(lab)).scrollIntoViewIfNeeded(); const [x, y] = await alca(lab, nome); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + 3, { steps: 6 }); await p.mouse.move(x + dx, y, { steps: 6 }); await p.mouse.up(); };
  await arrasta('#lab-pla', 's', 900); const c1 = await p.evaluate(() => SIM.g3Platao._ult.est());
  await arrasta('#lab-tru', 't', -900); await arrasta('#lab-tru', 's', 900); const c2 = await p.evaluate(() => SIM.g3Trunca._ult.est());
  ok(c1.id === 'icosaedro' && c1.F === 20 && c2.t === 0 && c2.id === 'icosaedro' && c2.V === 12, `arrasto real com o mouse: o botão do poliedro vai até o icosaedro (${c1.id}); no corte, tamanho até 0 (${c2.t}) devolve o icosaedro inteiro (V = ${c2.V})`);
};
