// JG12: forma -te. Formas esperadas escritas aqui, à parte dos dados gerados; a regra é refeita por outro caminho (só pela
// leitura em letras latinas, pelo final do verbo) e as medidas são provadas com a regra estragada.
module.exports = async (p, ok) => {
  const ESP = { '書く': 'kaite', '読む': 'yonde', '呼ぶ': 'yonde', '死ぬ': 'shinde', '勝つ': 'katte', '狩る': 'katte', '貸す': 'kashite', '嗅ぐ': 'kaide', '行く': 'itte', '見る': 'mite', '出る': 'dete', 'する': 'shite', '来る': 'kite', '問う': 'tōte', '会う': 'atte' };
  const a = await p.evaluate((ESP) => { const Z = SIM.ja, TE = SIM.JA.TE, ruins = [];
    for (const k in ESP) { const x = Z.teVerbo(k); if (!x || x.f.r !== ESP[k]) ruins.push('te ' + k + ' ' + (x && x.f.r)); }
    const lat = (x) => { const r = x.r.replace(/ū$/, 'uu'); if (x.grupo === 'ichidan') return r.slice(0, -2) + 'te'; if (x.k === '行く') return 'itte';
      const t = [['tsu', 'tte'], ['ku', 'ite'], ['gu', 'ide'], ['su', 'shite'], ['mu', 'nde'], ['bu', 'nde'], ['nu', 'nde'], ['ru', 'tte'], ['u', 'tte']].find(([f]) => r.endsWith(f)); return r.slice(0, -t[0].length) + t[1]; };
    let iguais = 0, reg = 0; Z.teTab().forEach((x) => { if (Z.paIrreg(x)) return; reg++; const g = Z.teRegra(x); if (g && g.r === lat(x)) iguais++; else ruins.push('lat ' + x.k + ' ' + (g && g.r) + ' x ' + lat(x)); });
    const pt = Z.placarTe(), pt0 = Z.placarTe({ semExc: true }), ptt = Z.placarTeTa(), pa = Z.placarTeAdj();
    const dt = Z.teDoTa; Z.teDoTa = (k, r) => (/[たで]$/.test(k) || /だ$/.test(k) ? { k: k.slice(0, -1) + 'て', r: r.slice(0, -2) + 'te' } : null); const ptR = Z.placarTe(), pttR = Z.placarTeTa(); Z.teDoTa = dt;
    const ar = Z.teAdjRegra; Z.teAdjRegra = (x) => ({ k: x.k + 'て', r: x.r + 'te' }); const paR = Z.placarTeAdj(); Z.teAdjRegra = ar;
    let nOps = 0; Z.teTab().forEach((x) => Z.teErradas(x).forEach((e) => { nOps++; if (e.k === x.f.k || x.var.some((v) => v.k === e.k)) ruins.push('errada aceita ' + e.k); if (!/^[a-zōū']+$/.test(e.r)) ruins.push('leitura estranha ' + e.k + ' ' + e.r); }));
    let marc = 0; Z.teFrases().concat(Z.teSubFrases()).forEach((f) => { if (!f.bjp.length || !f.bjp.every((b) => f.jp.includes(b))) ruins.push('negrito fora da frase ' + f.jp); marc += f.bjp.length; if (!f.pt || !f.fnpt) ruins.push('sem tradução ' + f.jp); });
    const subsOk = Z.teSubs().every((s) => s.frases.length && s.frases.every((f) => f.bjp.some((b) => /[てでちじ]/.test(b))));
    return { ruins, iguais, reg, pt, pt0, ptt, pa, ptR: ptR.pri, pttR: pttR.bate, paR: paR.bate, nOps, marc, subsOk, nS: Z.teSubs().length, nF: Z.teFrases().length, fora: Object.keys(TE.adjFora) }; }, ESP);
  ok(a.ruins.length === 0 && a.iguais === a.reg && a.reg === 25 && a.subsOk, `15 formas esperadas conferidas; a regra refeita pela leitura bate em ${a.iguais} de ${a.reg}; ${a.nOps} opções erradas, nenhuma aceita; ${a.nF} frases de função e ${a.nS} auxiliares, ${a.marc} trechos marcados dentro das frases`, JSON.stringify(a.ruins));
  ok(a.pt.pri === 18 && a.pt.var === 7 && a.pt.nao.length === 0 && a.pt0.pri === 17 && a.ptt.bate === 27 && a.ptt.total === 27 && a.pa.bate === 9 && a.pa.total === 9 && a.fora.join() === '可愛い',
    `medidas: -te ${a.pt.pri} + ${a.pt.var} de ${a.pt.total} (sem a exceção: ${a.pt0.pri}); tabelas sem regra ${a.ptt.bate} de ${a.ptt.total}; adjetivos ${a.pa.bate} de ${a.pa.total} (fora: ${a.fora})`, JSON.stringify([a.pt, a.ptt, a.pa]));
  ok(a.ptR < 18 && a.pttR < 27 && a.paR < 9, `as medidas acusam regra estragada: だ → て ${a.ptR} e ${a.pttR}; adjetivo + て ${a.paR}`, JSON.stringify([a.ptR, a.pttR, a.paR]));

  const b = await p.evaluate(() => { const Z = SIM.ja, ruins = [];
    const L = Z.teTab(); for (let i = 0; i < L.length; i++) { document.querySelectorAll('#lab-regra [data-i]')[i].click(); const e = SIM.jaTeRegra._ult.est(); if (e.k !== L[i].k || e.bate !== Z.teBate(L[i])) ruins.push('regra ' + L[i].k); }
    SIM.jaTeRegra._ult.poe('行く'); const c1 = SIM.jaTeRegra._ult.est().bate; document.querySelector('#lab-regra [data-a="exc"]').click(); const c2 = SIM.jaTeRegra._ult.est().bate;
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length !== 4 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const s1 = []; for (let i = 0; i < 5; i++) { s1.push(q.est().id); q.nova(); } q.semente(3); const s2 = []; for (let i = 0; i < 5; i++) { s2.push(q.est().id); q.nova(); } return s1.join() === s2.join(); };
    const sem = [run('jaTeQuiz', '#lab-quiz'), run('jaTeFuncao', '#lab-funcao'), run('jaTeAuxQuiz', '#lab-auxquiz')].every(Boolean);
    const quizCerto = (() => { const q = SIM.jaTeQuiz._ult; for (let i = 0; i < 40; i++) { const e = q.est(), x = Z.teVerbo(e.id); if (e.certa !== x.f.k) return false; q.nova(); } return true; })();
    const S = Z.teSubs(); let aux = 0; S.forEach((s, i) => { document.querySelectorAll('#lab-aux [data-i]')[i].click(); const t = document.querySelector('#lab-aux').textContent; if (s.frases.every((f) => t.includes(f.pt))) aux++; });
    return { ruins, c1, c2, sem, quizCerto, aux, nS: S.length }; });
  ok(b.ruins.length === 0 && b.c1 === 'pri' && b.c2 === 'var', `regra: 27 verbos clicados; 行く com a exceção "${b.c1}", sem ela "${b.c2}"`, JSON.stringify(b));
  ok(b.sem && b.quizCerto && b.aux === b.nS, `três questionários com 4 opções e uma certa, placar por clique, mesma semente = mesma sequência; ${b.aux} de ${b.nS} auxiliares mostram as frases escolhidas`, JSON.stringify(b));
};
