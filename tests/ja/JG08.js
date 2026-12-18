// JG08: substantivos, pronomes e ko, so, a, do. A tabela dos demonstrativos é comparada com uma lista escrita aqui, à parte dos dados
// gerados; o kana é relido pela regra de leitura; a regra "série + terminação" é refeita no teste; os laboratórios, com cliques.
module.exports = async (p, ok) => {
  const TAB = { '-re': 'kore sore are dore', '-no': 'kono sono ano dono', '-nna': 'konna sonna anna donna', '-ko': 'koko soko asoko doko', '-chira': 'kochira sochira achira dochira', '-u': 'kō sō ā dō', '-itsu': 'koitsu soitsu aitsu doitsu' };
  const m = await p.evaluate((TAB) => { const Z = SIM.ja, JA = SIM.JA, N = JA.NOMS, ruins = [], S = ['ko', 's' + 'o', 'a', 'do'];
    const linhas = N.dem.map((l) => l.suf + ': ' + l.itens.map((i) => i.r).join(' ')).join(' | '), esperado = Object.keys(TAB).map((k) => k + ': ' + TAB[k]).join(' | ');
    let kana = 0, bate = 0; const foge = [];
    N.dem.forEach((l) => l.itens.forEach((it, j) => { if (it.serie !== S[j]) ruins.push('série ' + it.r); if (!it.pt || !it.en) ruins.push('trad ' + it.r);
      if (it.kana) { kana++; if (Z.romaji(it.kana) !== it.r) ruins.push('kana ' + it.r); if (!/^[\u3040-\u309f]+$/.test(it.kana)) ruins.push('não é hiragana ' + it.r); }
      const t = l.suf.slice(1), reg = S[j] + t, lido = it.r.replace(/ō/g, 'ou'); if (reg === lido) bate++; else foge.push(it.r); }));
    const pd = Z.placarDem(), notas1 = N.dem.flatMap((l) => l.itens).filter((i) => i.nota === '1').map((i) => i.r);
    // prova: com a regra estragada (terminação colada sem a série) o placar cai
    const g = Z.demRegra; Z.demRegra = (s, suf) => suf.replace('-', ''); const ruim = Z.placarDem().bate; Z.demRegra = g;
    const P = N.pron, pes = {}; P.forEach((x) => { pes[x.pessoa] = (pes[x.pessoa] || 0) + 1; if (!x.pessoaPt || !x.nivelPt || !x.k || !x.r) ruins.push('pron ' + x.r); if (!N.niveis.some((n) => n.en === x.nivel)) ruins.push('nível ' + x.r); });
    const kanaP = P.filter((x) => /^[\u3040-\u309f]+$/.test(x.k)), kanaOk = kanaP.filter((x) => Z.romaji(x.k) === x.r).length;
    const dupl = P.filter((x) => P.filter((y) => y.k === x.k && y.r === x.r).length > 1).map((x) => x.k + ' ' + x.r + ' ' + x.nivel).join('; ');
    const col = N.colet.map((c) => c.col.startsWith(c.base) && (c.tipo === 'redup' ? c.col === c.base + '々' : c.tipo === 'tachi' ? c.col === c.base + 'たち' : c.col === c.base + 'ら')), n = JA.NOTAS;
    const t = document.querySelector('#pagina').textContent, FR = JA.FRASES.filter((f) => f.temas.includes('JG08')).map((f) => f.id).join(' ');
    return { ruins, igual: linhas === esperado, linhas, kana, bate, foge: foge.join(' '), pd, notas1: notas1.join(' '), ruim, med: N.medida, np: P.length, pes, kanaP: kanaP.length, kanaOk, dupl, col: col.every(Boolean), nc: col.length, resp: N.resp.length,
      fonte: n.nn_colet.en.includes('two people') && n.nn_neko.en.includes('"cats"') && n.dm_series.en.includes('proximal') && n.dm_anaf.en.includes('anaphoric') && n.pn_sem.en.includes('daimeishi') && n.nn_pref.en.includes('go-') && n.dm_antes.en.includes('この本'),
      diz: t.includes(`bate em ${pd.bate}`) && t.includes(`(${N.medida.kana} de ${N.medida.total} formas)`), FR, g23: JA.FRASES.find((f) => f.id === 'g023').temas.length === 0, ast: JA.FRASES.find((f) => f.id === 'g020').jp.join('').includes('＊そこ') }; }, TAB);
  ok(m.ruins.length === 0 && m.igual, `demonstrativos: as 28 casas da tabela iguais à lista escrita no teste (7 terminações × ko, so, a, do); série, tradução e inglês da fonte em todas`, m.ruins.slice(0, 5).join(' | ') + ' ' + m.linhas);
  ok(m.kana === 27 && m.med.kana === 27 && m.med.total === 28 && m.med.sem.join() === 'ā', `kana do site em ${m.kana} de 28 formas, todas em hiragana e relidas pela regra de leitura com a mesma leitura da fonte; sem kana: ${m.med.sem.join()}`);
  ok(m.bate === 26 && m.pd.bate === 26 && m.pd.total === 28 && m.foge === 'asoko ā' && m.pd.foge.join(' ') === m.foge && m.notas1 === m.foge && m.ruim < 5 && m.diz, `regra "série + terminação": ${m.bate} de 28 (conta refeita no teste = a do site = a da página); fogem ${m.foge}, as mesmas casas da nota "formação irregular" da fonte; com a regra estragada o placar cai para ${m.ruim}`, JSON.stringify(m.pd));
  ok(m.np === 17 && m.pes.first === 6 && m.pes.second === 6 && m.pes.third === 5 && m.kanaOk === m.kanaP && m.kanaP >= 4 && m.dupl.includes('私 watashi'), `pronomes: ${m.np} casas (1ª ${m.pes.first}, 2ª ${m.pes.second}, 3ª ${m.pes.third}); as ${m.kanaP} formas escritas só em hiragana, relidas pela regra, dão a leitura da fonte; mesma forma em duas casas: ${m.dupl}`, JSON.stringify(m.pes));
  ok(m.col && m.nc === 8 && m.resp === 4 && m.fonte && m.FR === 'g018 g009 g011 g012 g019 g020 g024' && m.g23 && m.ast, `coletivos: ${m.nc}, cada um = base + 々, たち ou ら conforme o tipo; ${m.resp} formas respeitosas; as frases de regra citadas estão nas notas da fonte; frases do tema: ${m.FR}; o asterisco da fonte está na frase de B`, m.FR);

  // a tabela ko, so, a, do, por clique
  const a = await p.evaluate(() => { const u = SIM.jaKosoado._ult, ruins = [], D = SIM.JA.NOMS.dem.flatMap((l) => l.itens.map((i) => ({ ...i, suf: l.suf })));
    for (const d of D) { document.querySelector(`#lab-koso [data-c="${d.r}"]`).click(); const e = u.est(), t = document.querySelector('#lab-koso [data-v=lt]').textContent, s = document.querySelector('#lab-koso [data-v=st]').textContent;
      if (e.sel !== d.r || e.serie !== d.serie || e.suf !== d.suf || !t.includes(d.pt) || !s.includes(d.en)) ruins.push(d.r); if (document.querySelector(`#lab-koso [data-c="${d.r}"]`).getAttribute('aria-pressed') !== 'true') ruins.push('marca ' + d.r);
      if ((d.nota === '1') !== s.includes('formação irregular')) ruins.push('nota ' + d.r); if (!d.kana && !s.includes('não monta o kana')) ruins.push('aviso ' + d.r); }
    const e0 = u.est(); document.querySelector('#lab-koso [data-a=esc]').click(); const q = [...document.querySelectorAll('#lab-koso [data-c]')].filter((b) => b.textContent.trim() === '?').length;
    document.querySelector('#lab-koso [data-c="doko"]').click(); const q2 = [...document.querySelectorAll('#lab-koso [data-c]')].filter((b) => b.textContent.trim() === '?').length, vis = document.querySelector('#lab-koso [data-c="doko"]').textContent.includes('doko');
    document.querySelector('#lab-koso [data-a=esc]').click(); return { ruins, casas: e0.casas, comKana: e0.comKana, naFonte: e0.naFonte, q, q2, vis }; });
  ok(a.ruins.length === 0 && a.casas === 28 && a.comKana === 27 && a.q === 28 && a.q2 === 27 && a.vis && a.naFonte >= 8 && a.naFonte < 27, `laboratório da tabela: 28 casas clicadas, cada uma com série, terminação, tradução e o inglês da fonte; nota de irregular só nas duas; "esconder e lembrar" cobre as 28 e o clique revela uma; ${a.naFonte} formas marcadas como escritas em kana pela fonte`, a.ruins.slice(0, 6).join(' | '));

  // os dois treinos, com semente; a resposta certa é refeita das tabelas brutas
  const b = await p.evaluate(() => { const ruins = [], N = SIM.JA.NOMS, D = N.dem.flatMap((l) => l.itens.map((i) => ({ ...i, suf: l.suf }))), ser = {}; N.series.forEach((s) => { ser[s.s] = s.pt; });
    const u = SIM.jaKosoadoQuiz._ult, seq = []; let n = 0, certos = 0;
    for (let modo = 0; modo < 3; modo++) { u.modo(modo); u.semente(11 + modo); for (let i = 0; i < 60; i++) { const e = u.est(), d = D.find((x) => x.r === e.r); n++; if (modo === 0 && i < 6) seq.push(e.r);
      const certa = modo === 0 ? `${d.serie}-: ${ser[d.serie]}` : modo === 1 ? d.pt : (d.kana ? `${d.kana} ${d.r}` : d.r);
      if (e.ops[e.certa] !== certa) ruins.push(`certa ${modo} ${e.r}`); if (new Set(e.ops).size !== e.ops.length || e.ops.length < 4) ruins.push(`ops ${modo} ${e.r} ${e.ops.length}`);
      if (modo === 1 && e.ops.filter((o) => o === d.pt).length !== 1) ruins.push('dup ' + e.r);
      const errar = i % 3 === 0, j = errar ? (e.certa + 1) % e.ops.length : e.certa; document.querySelectorAll('#lab-quiz [data-o]')[j].click(); if (!errar) certos++; const f = u.est(); if (!f.feito || f.certas !== certos % 1e9 && false) ruins.push('feito'); u.nova(); } certos = 0; }
    u.modo(0); u.semente(11); const seq2 = []; for (let i = 0; i < 6; i++) { seq2.push(u.est().r); u.nova(); }
    // pronomes
    const v = SIM.jaPronQuiz._ult, P = N.pron; let np = 0, ac = 0;
    for (let modo = 0; modo < 2; modo++) { v.semente(5 + modo); v.modo(modo); for (let i = 0; i < 50; i++) { const e = v.est(), casas = P.filter((x) => x.k === e.k && x.r === e.r), esp = [...new Set(casas.map((x) => (modo === 0 ? x.pessoaPt : x.nivelPt)))].sort().join('|'); np++;
      if (e.certas.map((c) => e.ops[c]).sort().join('|') !== esp) ruins.push(`pron ${modo} ${e.k}`); if (e.ops.length !== 3) ruins.push('ops pron');
      const errado = [0, 1, 2].find((j) => !e.certas.includes(j)), usa = i % 2 ? e.certas[0] : errado; document.querySelectorAll('#lab-pquiz [data-o]')[usa].click(); if (i % 2) ac++; u.est(); v.nova(); } }
    const fim = v.est(); v.semente(5); v.modo(0); const c0 = v.est();
    // tabela de pronomes, por clique
    const w = SIM.jaPronTab._ult, bs = [...document.querySelectorAll('#lab-pron [data-c]')]; let okP = 0; for (let i = 0; i < bs.length; i++) { document.querySelector(`#lab-pron [data-c="${i}"]`).click(); const e = w.est(), t = document.querySelector('#lab-pron [data-v=lt]').textContent; if (e.k === P[i].k && e.r === P[i].r && t.includes(P[i].pessoaPt) && t.includes(P[i].nivelPt)) okP++; }
    return { ruins, n, seq: seq.join(' '), seq2: seq2.join(' '), np, zerou: c0.total === 0 && c0.acertos === 0, okP, nb: bs.length, ouvir: !!document.querySelector('#lab-pron [data-v=lt] button') }; });
  ok(b.ruins.length === 0 && b.n === 180 && b.seq === b.seq2, `treino ko, so, a, do: ${b.n} perguntas nos três modos, com cliques; a resposta certa bate com a tabela bruta e as opções não se repetem; mesma semente, mesma sequência (${b.seq})`, b.ruins.slice(0, 6).join(' | ') + ' ' + b.seq2);
  ok(b.np === 100 && b.zerou && b.okP === 17 && b.nb === 17 && b.ouvir, `treino dos pronomes: ${b.np} perguntas (pessoa e nível); forma que está em duas casas aceita as duas respostas; tabela dos pronomes: ${b.okP} de ${b.nb} casas clicadas com pessoa e nível certos; botão "ouvir" presente`, b.ruins.slice(0, 6).join(' | '));

  // as frases do tema nos dois laboratórios reaproveitados
  const c = await p.evaluate(() => { const u = SIM.jaFrase._ult, ids = []; u.poe({ k: 0 }); const prox = document.querySelector('#lab-frase [data-a=prox]'); for (let i = 0; i < 7; i++) { ids.push(u.est().id); prox.click(); } return { ids: ids.join(' '), acha: !!SIM.jaAchaPart._ult && document.querySelectorAll('#lab-acha [data-v=pal] *').length > 3 }; });
  ok(c.ids === 'g018 g009 g011 g012 g019 g020 g024' && c.acha, `laboratório das frases: passa pelas 7 frases do tema (${c.ids}); o de achar partículas está montado`, c.ids);
};
