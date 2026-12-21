// JL08: dicionário de kanji. Radical e traços são relidos à parte, direto na tabela de Kangxi e nos dados do verbete (sem as funções
// do site); a ordem do índice é refeita com outra ordenação; o verbete (on em katakana, kun com o ponto) é conferido letra a letra.
module.exports = async (p, ok) => {
  const a = await p.evaluate(() => { const Z = SIM.ja, DC = SIM.JA.DIC, K = SIM.JA.KANJI, ruins = [];
    // radicais: 214, números em ordem, traços positivos, nenhuma forma vazia
    DC.rad.forEach((r, i) => { if (r.n !== i + 1 || !(r.tr >= 1 && r.tr <= 17) || !r.nome || !r.nomeR || (r.r === null) !== r.semGlifo) ruins.push('rad ' + r.n); });
    // soma à parte: traços do radical na tabela + traços além dele no verbete
    let soma = 0; const foge = [];
    K.forEach((x) => { const v = DC.kanji[x.k], r = DC.rad[v.rn - 1]; if (r.tr + v.as === v.sn) soma++; else foge.push(x.k); });
    // ordem à parte: chave numérica radical*100 + traços (traço negativo cabe porque nenhum passa de 99)
    const ord = K.map((x) => x.k).sort((m, n) => { const a1 = DC.kanji[m], b1 = DC.kanji[n]; return (a1.rn * 100 + a1.as) - (b1.rn * 100 + b1.as) || K.findIndex((y) => y.k === m) - K.findIndex((y) => y.k === n); });
    const site = Z.dcOrdem(Z.dcTodos()).map((x) => x.k);
    // verbete: katakana = hiragana + 0x60 letra a letra; o ponto só muda o lugar, não as letras
    Z.dcTodos().forEach((x) => { const v = Z.dcVerbete(x.k); v.on.forEach((o) => { if ([...o.hira].some((c, i) => c.charCodeAt(0) + 0x60 !== o.kata.charCodeAt(i))) ruins.push('on ' + x.k); });
      v.kun.forEach((l) => { if (l.dic.replace('.', '') !== l.kana || (l.dic.match(/\./g) || []).length > 1) ruins.push('kun ' + x.k + ' ' + l.dic); }); });
    // nenhum caractere sem desenho na fonte do site chegou aos dados
    const P = Z.placarDc();
    return { ruins, soma, foge, igual: ord.join('') === site.join(''), P, ponto: Z.dcComPonto().length, dai: Z.dcVerbete('大'), pal: Z.dcPalavras().length };
  });
  ok(a.ruins.length === 0, '214 radicais em ordem, com traços e nome; verbetes: on em katakana letra a letra, kun com um ponto no máximo', JSON.stringify(a.ruins.slice(0, 6)));
  ok(a.soma === 78 && a.foge.join() === '花,草' && a.P.soma === 78 && a.P.foge.join() === '花,草', `traços = radical + além dele, refeito à parte: ${a.soma} de 80; fogem ${a.foge.join(', ')}`);
  ok(a.igual, 'a ordem do índice refeita com outra ordenação dá a mesma sequência');
  ok(a.P.radicais === 56 && a.P.div.join() === '花,草' && a.P.diverge.join() === '二' && a.P.semGlifo.join() === '中,青' && a.P.empates.length === 2, `56 radicais nos 80 kanji; divergências ${a.P.div.join(', ')} e ${a.P.diverge.join(', ')}; sem desenho da forma principal: ${a.P.semGlifo.join(', ')}`, JSON.stringify(a.P.empates));
  ok(a.dai.on.map((o) => o.kata).join() === 'ダイ,タイ' && a.dai.kun.map((l) => l.dic).join() === 'おお.きい,おお' && a.ponto === 20, `verbete de 大: ${a.dai.on.map((o) => o.kata).join(', ')} · ${a.dai.kun.map((l) => l.dic).join(', ')}; ${a.ponto} leituras kun com o ponto`);
  const b = await p.evaluate(() => { const ruins = [], Z = SIM.ja;
    const r = SIM.jaDcRadicais._ult; r.filtra(4); const r1 = r.est(); r.escolhe(75); const r2 = r.est(); document.querySelector('#lab-rad [data-n="2"]') && 0; r.escolhe(2); const r3 = r.est(); const semDesenho = document.querySelector('#lab-rad [data-v=lt]').textContent.includes('nº 2');
    const z = SIM.jaDcRadQuiz._ult; z.semente(5); let qc = 0;
    for (let i = 0; i < 30; i++) { const x = z.est(); if (x.ops.filter((o) => o === x.certa).length !== 1 || x.ops.length < 4) ruins.push('rad ' + x.id); if (Z.dcK(x.id).rn !== x.certa) ruins.push('radcerta ' + x.id); const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#lab-quiz [data-o]'); bb[i % 2 ? j : (j + 1) % x.ops.length].click(); if (i % 2) qc++; z.nova(); }
    const zf = z.est();
    const t = SIM.jaDcTracos._ult; t.semente(7);
    for (let i = 0; i < 30; i++) { const x = t.est(), k = Z.dcK(x.id); if (x.ops.filter((o) => o === x.certa).length !== 1 || x.ops.length < 4 || k.sn - k.rad.tr !== x.certa) ruins.push('tr ' + x.id); t.nova(); }
    const o = SIM.jaDcOrdena._ult; o.semente(3); const e0 = o.est(); e0.certa.forEach((k) => o.clica(e0.pecas.indexOf(k))); const e1 = o.est(); o.nova(); const e2 = o.est(); [...e2.certa].reverse().forEach((k) => o.clica(e2.pecas.indexOf(k))); const e3 = o.est();
    const chaves = new Set(e0.pecas.map((k) => Z.dcK(k).rn + '/' + Z.dcK(k).as)).size;
    const v = SIM.jaDcVerbete._ult; v.escolhe('学'); const v1 = v.est(); document.querySelector('#lab-ver [data-k="森"]').click(); const v2 = v.est();
    const g = SIM.jaDcGojuon._ult; g.semente(4); const g0 = g.est(); g0.certa.forEach((k) => g.clica(g0.pecas.indexOf(k))); const g1 = g.est();
    const pref = Z.dcConjuntoOk(Z.dcPalavras().filter((w) => ['速さ', '光'].includes(w.k)));
    return { ruins, r1, r2, r3, semDesenho, zf, qc, e1, e3, chaves, v1, v2, g1, pref };
  });
  ok(b.r1.tr === 4 && b.r1.lista.length > 10 && b.r2.kanji.join() === '木,本,村,林,校,森' && b.r3.kanji.join() === '中' && b.semDesenho, 'radicais: filtro por traços; 木 mostra os seis kanji sob ele; o nº 2 (sem desenho na fonte) aparece pelo número e mostra 中', JSON.stringify([b.r2.kanji, b.r3.kanji]));
  ok(b.ruins.length === 0 && b.zf.certas === b.qc && b.zf.total === 30, 'questionários do radical e dos traços: uma certa, quatro opções ou mais, a certa é a do verbete; placar por clique', JSON.stringify(b.ruins.slice(0, 4)));
  ok(b.e1.fim && b.e1.certas === 1 && b.e3.fim && b.e3.certas === 1 && b.e3.total === 2 && b.chaves === 4, 'ordenar kanji: a ordem certa conta, a invertida não; os quatro sorteados nunca empatam nas duas chaves', JSON.stringify([b.e1, b.e3]));
  ok(b.v1.k === '学' && b.v1.on.join() === 'ガク' && b.v1.kun.join() === 'まな.ぶ' && b.v2.k === '森' && b.v1.ordem.length === 80, 'verbete: 学 = ガク · まな.ぶ; clique no índice troca o kanji; o índice tem os 80', JSON.stringify(b.v1.kun));
  ok(b.g1.fim && b.g1.certas === 1 && b.pref === true, 'ordenar palavras pelo kana: a ordem da tabela conta como certa', JSON.stringify(b.g1));
};
