// JG10: passado e negativo. As formas esperadas estão escritas aqui, à parte dos dados gerados; a regra do -ta é refeita no teste
// por outro caminho (em letras latinas, pelo final da leitura), e cada medida é provada com a regra estragada.
module.exports = async (p, ok) => {
  const ESP_TA = { '書く': 'kaita', '読む': 'yonda', '呼ぶ': 'yonda', '死ぬ': 'shinda', '勝つ': 'katta', '狩る': 'katta', '貸す': 'kashita', '嗅ぐ': 'kaida', '行く': 'itta', '見る': 'mita', '出る': 'deta', 'する': 'shita', '来る': 'kita', '問う': 'tōta', '会う': 'atta' };
  const ESP_NAI = { '書く': 'kakanai', '結う': 'yuwanai', '有る': 'nai', '来る': 'konai', '見る': 'minai', 'する': 'shinai', '死ぬ': 'shinanai', '勝つ': 'katanai' };
  const a = await p.evaluate(({ ESP_TA, ESP_NAI }) => { const Z = SIM.ja, JA = SIM.JA, PS = JA.PASS, ruins = [];
    for (const k in ESP_TA) { const x = PS.ta.find((y) => y.k === k); if (!x || x.f.r !== ESP_TA[k]) ruins.push('ta ' + k + ' ' + (x && x.f.r)); }
    for (const k in ESP_NAI) { const x = PS.nai.find((y) => y.k === k); if (!x || x.f.r !== ESP_NAI[k]) ruins.push('nai ' + k + ' ' + (x && x.f.r)); }
    // o -ta por outro caminho: só pela leitura
    const lat = (x) => { const r = x.r.replace(/ū$/, 'uu'); if (x.grupo === 'ichidan') return r.slice(0, -2) + 'ta'; if (x.k === '行く') return 'itta';
      const t = [['tsu', 'tta'], ['ku', 'ita'], ['gu', 'ida'], ['su', 'shita'], ['mu', 'nda'], ['bu', 'nda'], ['nu', 'nda'], ['ru', 'tta'], ['u', 'tta']].find(([f]) => r.endsWith(f)); return r.slice(0, -t[0].length) + t[1]; };
    let iguais = 0, reg = 0; PS.ta.forEach((x) => { if (Z.paIrreg(x)) return; reg++; const g = Z.paTaRegra(x); if (g && g.r === lat(x)) iguais++; else ruins.push('lat ' + x.k + ' ' + (g && g.r) + ' x ' + lat(x)); });
    const pt = Z.placarPa('ta'), pt0 = Z.placarPa('ta', { semExc: true }), pn = Z.placarPa('nai'), pk = Z.placarNakatta(), pp = Z.placarPol();
    // provas: tabela das mudanças com o "t sonoro" trocado; -nakatta e polido estragados
    const onb = JA.VERBS.onbin; JA.VERBS.onbin = onb.map((b) => Object.assign({}, b, { voz: !b.voz })); const ptR = Z.placarPa('ta'); JA.VERBS.onbin = onb;
    const nk = Z.paNakatta; Z.paNakatta = (k, r) => (k.endsWith('い') ? { k: k.slice(0, -1) + 'った', r: r.slice(0, -1) + 'tta' } : null); const pkR = Z.placarNakatta(); Z.paNakatta = nk;
    const pol = Z.PA_POL.mashita; Z.PA_POL.mashita = ['masu', 'ますた', 'masuta']; const ppR = Z.placarPol(); Z.PA_POL.mashita = pol;
    // opções erradas nunca são formas que a fonte aceita
    let nOps = 0; ['ta', 'nai'].forEach((f) => Z.paTab(f).forEach((x) => { if (Z.paIrreg(x)) return; Z.paErradas(x, f).forEach((e) => { nOps++; if (e.k === x.f.k || x.var.some((v) => v.k === e.k)) ruins.push('errada aceita ' + e.k); }); }));
    // frases: as palavras marcadas para clicar estão dentro de um trecho em negrito e têm a terminação certa
    let marc = 0; PS.frases.forEach((f) => { const ts = Z.paTokens(f).filter((t) => t.m); if (!ts.length) ruins.push('frase sem alvo ' + f.jp); ts.forEach((t) => { marc++; const w = t.t.replace(/[^A-Za-zāīūēō']/g, '').toLowerCase(); if (!f.bro.some((b) => b.toLowerCase().split(/\s+/).includes(w))) ruins.push('fora do negrito ' + w); if (!(f.tipo === 'ta' ? /(ta|da)$/ : /(nai|nakatta|masen)$/).test(w)) ruins.push('terminação ' + w); }); });
    const g = Z.paCasas(Z.paVerbos().find((v) => v.k === '書く')), todasFonte = Object.values(g).every((c) => !c.regra) && Object.keys(g).length === 8 && g.masendeshita.k === '書きませんでした';
    return { ruins, iguais, reg, pt, pt0, pn, pk, pp, ptR: ptR.pri, pkR: pkR.bate, ppR: ppR.bate, nOps, marc, todasFonte, nFr: PS.frases.length }; }, { ESP_TA, ESP_NAI });
  ok(a.ruins.length === 0 && a.iguais === a.reg && a.reg === 25, `formas esperadas (15 do passado, 8 do negativo) conferidas; a regra do -ta refeita pela leitura bate em ${a.iguais} de ${a.reg}; ${a.nOps} opções erradas, nenhuma aceita pela fonte; ${a.marc} palavras-alvo nas ${a.nFr} frases, todas no negrito da fonte`, a.ruins.slice(0, 8).join(' | '));
  ok(a.pt.pri === 18 && a.pt.var === 7 && a.pt.nao.length === 0 && a.pt0.pri === 17 && a.pn.pri === 20 && a.pn.var === 1 && a.pk.bate === 6 && a.pk.total === 6 && a.pp.bate === 6 && a.pp.total === 6,
    `medidas: -ta ${a.pt.pri} + ${a.pt.var} de ${a.pt.total} (sem a exceção de 行く: ${a.pt0.pri}); -nai ${a.pn.pri} + ${a.pn.var} de ${a.pn.total}; -nakatta ${a.pk.bate} de ${a.pk.total}; polido ${a.pp.bate} de ${a.pp.total}`, JSON.stringify([a.pt, a.pn, a.pk, a.pp]));
  ok(a.ptR < 18 && a.pkR < 6 && a.ppR < 6, `as medidas acusam regra estragada: -ta com o t sonoro trocado ${a.ptR}; -nakatta como -tta ${a.pkR}; -mashita errado ${a.ppR}`, JSON.stringify([a.ptR, a.pkR, a.ppR]));
  ok(a.todasFonte, 'as oito formas de 書く vêm todas das fontes', '');

  const b = await p.evaluate(() => { const Z = SIM.ja, PS = SIM.JA.PASS, ruins = [];
    // regra: clicar em todos os verbos, nos dois modos
    let cl = 0; for (const f of ['ta', 'nai']) { document.querySelector(`#lab-regra [data-f="${f}"]`).click(); const n = Z.paTab(f).length;
      for (let i = 0; i < n; i++) { document.querySelectorAll('#lab-regra [data-i]')[i].click(); cl++; const e = SIM.jaPaRegra._ult.est(), x = Z.paTab(f)[i]; if (e.k !== x.k || e.bate !== Z.paBate(x, f)) ruins.push('regra ' + f + x.k); } }
    document.querySelector('#lab-regra [data-f="ta"]').click(); SIM.jaPaRegra._ult.poe('ta', PS.ta.findIndex((x) => x.k === '行く')); const comExc = SIM.jaPaRegra._ult.est().bate; document.querySelector('#lab-regra [data-a="exc"]').click(); const semExc = SIM.jaPaRegra._ult.est().bate;
    // grade
    SIM.jaPaGrade._ult.poe('読む'); const gy = SIM.jaPaGrade._ult.est(), gradeOk = gy.casas.ta.r === 'yonda' && !gy.casas.ta.regra && gy.casas.nakatta.r === 'yomanakatta' && gy.casas.nakatta.regra && document.querySelector('#lab-grade').textContent.includes('montada pelo site');
    // quiz
    const q = SIM.jaPaQuiz._ult; let qc = 0; for (const f of ['ta', 'nai']) { q.forma(f); q.semente(5); for (let i = 0; i < 30; i++) { const e = q.est(), x = Z.paTab(f).find((y) => y.k === e.k); if (e.certa !== x.f.k || e.ops.filter((o) => o === x.f.k).length !== 1 || e.ops.length !== 4) ruins.push('quiz ' + e.k);
      const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll('#lab-quiz [data-o]'); bts[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; q.nova(); } }
    const qf = q.est(); q.forma('ta'); q.semente(11); const s1 = []; for (let i = 0; i < 6; i++) { s1.push(q.est().k); q.nova(); } q.semente(11); const s2 = []; for (let i = 0; i < 6; i++) { s2.push(q.est().k); q.nova(); }
    // polido
    const w = SIM.jaPaPolido._ult; w.semente(2); let pc = 0; for (let i = 0; i < 30; i++) { const e = w.est(), par = PS.pol.find((y) => y.de === e.de && y.t !== 'masu'); if (!par || par.para !== e.certa) ruins.push('pol ' + e.de);
      const j = e.ops.indexOf(e.certa); document.querySelectorAll('#lab-polido [data-o]')[i % 3 ? j : (j + 1) % 4].click(); if (i % 3) pc++; if (w.est().certas !== pc) ruins.push('pol conta'); w.nova(); }
    // frase
    const fr = SIM.jaPaFrase._ult; fr.semente(7); let fc = 0, ft = 0; for (let i = 0; i < 40; i++) { const e = fr.est(), alvo = e.tokens.findIndex((t) => t.m), fora = e.tokens.findIndex((t) => !t.m); const j = i % 2 || fora < 0 ? alvo : fora;
      document.querySelectorAll('#lab-frase [data-t]')[j].click(); ft++; if (e.tokens[j].m) fc++; if (fr.est().certas !== fc || fr.est().total !== ft) ruins.push('frase conta'); fr.nova(); }
    // escrever: só formas -ta, -nai, -nakatta das fontes
    const es = SIM.jaVbEscreve._ult; es.semente(3); const fs = new Set(); for (let i = 0; i < 30; i++) { const e = es.est(), v = Z.vb(e.k, e.r); fs.add(e.forma); if (!['ta', 'nai', 'nakatta'].includes(e.forma) || v.f[e.forma].r !== e.certa) ruins.push('escreve ' + e.k); es.confere(e.certa); es.nova(); }
    return { ruins, cl, comExc, semExc, gradeOk, qt: qf.total, qc: qf.certas, s1: s1.join(' '), s2: s2.join(' '), pc, fc, ft, fs: [...fs].sort().join(' ') }; });
  ok(b.ruins.length === 0 && b.cl === 50 && b.comExc === 'pri' && b.semExc === 'var' && b.gradeOk, `laboratórios: ${b.cl} cliques na regra (o estado bate com a medida verbo a verbo; 行く: com a exceção "${b.comExc}", sem "${b.semExc}"); a grade de 読む marca o -nakatta como montado pelo site`, b.ruins.slice(0, 6).join(' | ') + JSON.stringify(b));
  ok(b.ruins.length === 0 && b.qt === 30 && b.s1 === b.s2 && b.pc === 20 && b.ft === 40 && b.fs === 'nai nakatta ta', `treinos: "qual é a forma?" em 60 cliques (4 opções, a certa uma vez só; mesma semente, mesma sequência), polido em 30, frase em ${b.ft} (${b.fc} certas contadas), escrever com as formas ${b.fs}`, b.ruins.slice(0, 6).join(' | ') + JSON.stringify(b));
};
