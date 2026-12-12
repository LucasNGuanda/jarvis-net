// TG12: o hexágono trigonométrico (seis valores ao vivo, a regra de cada vértice e os vértices que não existem).
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const u = SIM.tgHexagono._ult, T = SIM.tg, ruins = [], R = Math.PI / 180; let n = 0, contas = 0, indef = 0;
    /* à parte: os seis valores só com Math.sin e Math.cos; em múltiplo de 90° o zero é tratado à mão */
    const seis = (g) => { const k = g % 90 === 0 ? (g / 90) % 4 : -1, s = k < 0 ? Math.sin(g * R) : [0, 1, 0, -1][k], c = k < 0 ? Math.cos(g * R) : [1, 0, -1, 0][k];
      return { sen: s, cos: c, tg: c === 0 ? null : s / c, cotg: s === 0 ? null : c / s, sec: c === 0 ? null : 1 / c, cossec: s === 0 ? null : 1 / s, um: 1 }; };
    /* à parte: a geometria do hexágono escrita de novo (posições no sentido horário) */
    const H = ['sen', 'cos', 'cotg', 'cossec', 'sec', 'tg'], X = (id, k) => H[(H.indexOf(id) + k + 6) % 6];
    const igual = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x), Math.abs(y));
    for (let g = 0; g <= 360; g++) { const w = seis(g);
      for (const id of H) for (const regra of ['inv', 'viz', 'quo', 'quo2', 'pit']) { u.poe({ g, v: id, regra }); const e = u.est(); n++;
        const esperaUsa = regra === 'inv' ? [X(id, 3)] : regra === 'viz' ? [X(id, -1), X(id, 1)] : regra === 'quo' ? [X(id, 1), X(id, 2)] : regra === 'quo2' ? [X(id, -1), X(id, -2)] : null;
        if (e.g !== g || e.v !== id || e.regra !== regra) { ruins.push([g, id, regra, 'estado']); continue; }
        if (H.some((k) => (w[k] === null) !== (e.vals[k] === null) || (w[k] !== null && !igual(w[k], e.vals[k])))) { ruins.push([g, id, regra, 'valores']); continue; }
        if (e.apag.slice().sort().join() !== H.filter((k) => w[k] === null).sort().join()) { ruins.push([g, id, regra, 'apagados']); continue; }
        if (esperaUsa && e.usa.join() !== esperaUsa.join()) { ruins.push([g, id, regra, 'usa ' + e.usa.join()]); continue; }
        /* a conta da regra, refeita à parte com os valores independentes */
        let esq = null, dir = null, pode = true;
        if (regra === 'pit') { const tr = [['sen', 'cos', 'um'], ['tg', 'um', 'sec'], ['um', 'cotg', 'cossec']].filter((t) => t.includes(id))[0]; pode = tr.every((k) => w[k] !== null); if (pode) { esq = w[tr[0]] ** 2 + w[tr[1]] ** 2; dir = w[tr[2]] ** 2; } }
        else { const us = esperaUsa.map((k) => w[k]); pode = w[id] !== null && us.every((x) => x !== null) && !((regra === 'inv' && us[0] === 0) || ((regra === 'quo' || regra === 'quo2') && us[1] === 0));
          if (pode) { esq = w[id]; dir = regra === 'inv' ? 1 / us[0] : regra === 'viz' ? us[0] * us[1] : us[0] / us[1]; } }
        if (e.def !== pode) { ruins.push([g, id, regra, 'def ' + e.def]); continue; }
        if (pode) { contas++; if (!igual(esq, dir) || !igual(e.esq, esq) || !igual(e.dir, dir)) ruins.push([g, id, regra, 'conta']); } else indef++; } }
    return { ruins: ruins.slice(0, 6).map((x) => x.join(' ')), nr: ruins.length, n, contas, indef }; });
  ok(a.nr === 0 && a.n === 361 * 30 && a.contas > 10000 && a.indef > 0, `laboratório do hexágono: de 0° a 360°, em cada vértice e em cada regra (${a.n} casos), os seis valores batem com seno e cosseno calculados à parte, os vértices apagados são exatamente os que não existem, a regra usa os vértices certos (posições escritas de novo no teste) e os dois lados da conta são iguais (${a.contas} contas; ${a.indef} casos em que a regra não pode ser usada, todos avisados)` + (a.nr ? ' → ' + a.ruins.join(' | ') : ''));
  const b = await p.evaluate(() => { const u = SIM.tgHexagono._ult, q = (s) => document.querySelector('#lab-hex ' + s), qa = (s) => [...document.querySelectorAll('#lab-hex ' + s)], r = {};
    const apag = () => qa('[data-h][data-apag="1"]').map((x) => x.dataset.h).sort().join();
    u.poe({ g: 90, v: 'sen', regra: 'viz' }); r.a90 = apag(); r.st90 = q('.status').textContent; r.def90 = u.est().def; r.svg90 = q('svg').textContent;
    u.poe({ g: 0, v: 'cos', regra: 'inv' }); r.a0 = apag(); r.st0 = q('.status').textContent;
    u.poe({ g: 180, v: 'tg', regra: 'viz' }); r.a180 = apag(); u.poe({ g: 270, v: 'cotg', regra: 'viz' }); r.a270 = apag();
    /* caso fino: em 90°, cos = sen · cotg vale (0 = 1 · 0), mas cos = 1/sec não, porque sec não existe */
    u.poe({ g: 90, v: 'cos', regra: 'viz' }); const e1 = u.est(); u.poe({ g: 90, v: 'cos', regra: 'inv' }); const e2 = u.est(); r.fino = e1.def === true && e1.esq === 0 && e1.dir === 0 && e2.def === false;
    /* em 90°, tg = sen/cos divide por zero e tg está apagada; em 0°, sen = cos/cotg usa vértice apagado */
    u.poe({ g: 30, v: 'tg', regra: 'viz' }); r.a30 = apag(); r.ac = qa('[data-h][data-ac="1"]').map((x) => x.dataset.h).sort().join(); r.forte = qa('[data-h][data-forte="1"]').map((x) => x.dataset.h).join(); r.lt = q('.leitor').textContent; r.val = q('[data-h="cossec"]').textContent;
    u.poe({ g: 30, v: 'um' }); r.tris = qa('polygon[data-t]').length; r.regraUm = u.est().regra;
    u.poe({ g: 30, v: 'sec', regra: 'pit' }); r.triSec = qa('polygon[data-t]').length; r.usaSec = u.est().usa.slice().sort().join();
    u.poe({ g: 30, v: 'sen', regra: 'viz' }); return r; });
  ok(b.a90 === 'sec,tg' && b.a270 === 'sec,tg' && b.a0 === 'cossec,cotg' && b.a180 === 'cossec,cotg' && b.a30 === '' && /não existem/.test(b.st90) && /cos θ = 0/.test(b.st90) && /sen θ = 0/.test(b.st0) && b.def90 === false && /não vale/.test(b.st90) && /não existe/.test(b.svg90),
    `vértices que não existem: em 90° e 270° ficam apagados tg e sec (aviso "cos θ = 0"); em 0° e 180°, cotg e cossec (aviso "sen θ = 0"); em 30°, nenhum; regra que usa vértice apagado avisa que não vale → ${b.a90} | ${b.a0}`);
  ok(b.fino, 'caso fino em 90°: cos = sen × cotg continua valendo (0 = 1 × 0), mas cos = 1 ÷ sec não pode ser usada, porque sec não existe');
  ok(b.ac === 'sec,sen' && b.forte === 'tg' && /0,577/.test(b.lt) && /2,000/.test(b.val) && b.tris === 3 && b.regraUm === 'pit' && b.triSec === 1 && b.usaSec === 'tg,um',
    `desenho: em 30°, com tg e "produto dos vizinhos", acendem sen e sec e o vértice forte é tg, com 0,577 no leitor e cossec = 2,000 no vértice; o centro acende os três triângulos; sec com "pitagórica" acende um triângulo (tg, 1, sec) → ${b.ac} | ${b.tris} | ${b.usaSec}`);
  /* clique de verdade num vértice, depois no mesmo (muda a regra), no centro, num botão de regra, e o controle de θ */
  await (await p.$('#lab-hex')).scrollIntoViewIfNeeded();
  const clica = async (sel) => { const bb = await (await p.$('#lab-hex ' + sel)).boundingBox(); await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(60); return p.evaluate(() => { const e = SIM.tgHexagono._ult.est(); return e.v + ':' + e.regra + ':' + e.g; }); };
  const c1 = await clica('[data-h="cotg"]'), c2 = await clica('[data-h="cotg"]'), c3 = await clica('[data-h="um"]'), c4 = await clica('[data-h="sec"]'), c5 = await clica('[data-regra="inv"]'), c6 = await clica('[data-g="45"]');
  const sl = await p.$('#lab-hex input[data-v="g"]'); await sl.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); const c7 = await p.evaluate(() => { const e = SIM.tgHexagono._ult.est(); return e.v + ':' + e.regra + ':' + e.g + ':' + document.querySelector('#lab-hex [data-r="g"]').textContent + ':' + document.querySelector('#lab-hex [data-regra="inv"]').getAttribute('aria-pressed'); });
  await p.evaluate(() => SIM.tgHexagono._ult.poe({ g: 30, v: 'sen', regra: 'viz' }));
  ok(c1 === 'cotg:viz:30' && c2 === 'cotg:quo:30' && c3 === 'um:pit:30' && c4 === 'sec:viz:30' && c5 === 'sec:inv:30' && c6 === 'sec:inv:45' && c7 === 'sec:inv:47:47°:true',
    `cliques de verdade: vértice cotg → ${c1}; de novo no mesmo (troca a regra) → ${c2}; centro → ${c3}; vértice sec → ${c4}; botão "inversa" → ${c5}; botão 45° → ${c6}; duas setas no controle de θ → ${c7}`);
  /* núcleo: as 13 simplificações e os distratores, em muitos ângulos, inclusive a 0,001° dos pontos em que algo não existe */
  const n = await p.evaluate(() => { const T = SIM.tg, R = Math.PI / 180, ruins = [], seis = (g) => { const s = Math.sin(g * R), c = Math.cos(g * R); return { sen: s, cos: c, tg: s / c, cotg: c / s, sec: 1 / c, cossec: 1 / s, um: 1 }; };
    const angs = []; for (let g = 1; g < 360; g += 7) if (g % 90) angs.push(g); [0, 90, 180, 270].forEach((g) => angs.push(g + 0.001, g - 0.001 + (g ? 0 : 360)));
    T.HEX_SIMP.forEach((it, i) => { const fr = T.HEX_POOL[it[2]][1]; let dif = 0; angs.forEach((g) => { const v = seis(g), x = it[1](v), y = fr(v); if (Math.abs(x - y) > 1e-6 * Math.max(1, Math.abs(y))) ruins.push(i + ' em ' + g); });
      T.hexErradas(i).forEach((k) => { const fe = T.HEX_POOL[k] ? T.HEX_POOL[k][1] : null; if (!fe || k === it[2]) { ruins.push(i + ' distrator ' + k); return; } if (!angs.some((g) => { const v = seis(g); return Math.abs(fe(v) - fr(v)) > 1e-3; })) ruins.push(i + ' distrator igual ' + k); }); });
    const ex = [30, 45, 60].map((g) => { const e = T.hexExato(g); return T.HEX.map((k) => e[k].txt).join(' '); }).join(' | '), e90 = T.hexExato(90), e210 = T.hexExato(210);
    return { ruins: ruins.slice(0, 5), nr: ruins.length, ns: T.HEX_SIMP.length, na: angs.length, ex, e90: [e90.tg, e90.sec, e90.cotg.txt, e90.cossec.txt].map(String).join(), e210: [e210.sen.txt, e210.sec.txt, e210.cotg.txt].join(), e37: T.hexExato(37),
      geo: [T.hexOp('sen'), T.hexOp('cos'), T.hexOp('tg'), T.hexViz('sen').join('+'), T.hexViz('cossec').join('+'), T.hexTri('sec').join('/')].join(' ') }; });
  ok(n.nr === 0 && n.ns === 13 && n.na >= 50, `núcleo: as ${n.ns} expressões de "simplifique" dão o resultado do gabarito em ${n.na} ângulos (inclusive a 0,001° de 0°, 90°, 180° e 270°), e nenhuma alternativa errada coincide com a certa` + (n.nr ? ' → ' + n.ruins.join(' | ') : ''));
  ok(n.ex === '1/2 √3/2 √3 2 2√3/3 √3/3 | √2/2 √2/2 1 √2 √2 1 | √3/2 1/2 √3/3 2√3/3 2 √3' && n.e90 === 'null,null,0,1' && n.e210 === '−1/2,−2√3/3,√3' && n.e37 === null && n.geo === 'cossec sec cotg tg+cos cotg+sec tg,um,sec',
    `núcleo: valores exatos dos seis em 30°, 45° e 60° (ordem sen, cos, cotg, cossec, sec, tg); em 90° tg e sec não existem; em 210° sen = −1/2, sec = −2√3/3, cotg = √3; 37° sem valor exato; opostos, vizinhos e triângulo certos → ${n.geo}`);
};
