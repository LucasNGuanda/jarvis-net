// JG13: forma de dicionário e fala informal. Formas esperadas escritas aqui, à parte dos dados gerados; a volta do -masu é refeita
// por outro caminho (só pela leitura em letras latinas) e a medida é provada com a regra estragada.
module.exports = async (p, ok) => {
  const ESP = { '書きます': ['書く', '書きる'], '見ます': ['見る'], '食べます': ['食べる'], '帰ります': ['帰る', '帰りる'], '変えます': ['変える'], '起きます': ['起く', '起きる'], '使います': ['使う', '使いる'], 'します': ['する'], '来ます': ['来る'] };
  const a = await p.evaluate((ESP) => { const Z = SIM.ja, I = SIM.JA.INFO, ruins = [];
    Z.infVerbos().forEach((v) => { const m = Z.infMasu(v); if (ESP[m.k]) { const g = Z.infVolta(m.k, m.r); if (g.cands.map((c) => c.k).join() !== ESP[m.k].join()) ruins.push('volta ' + m.k + ' ' + g.cands.map((c) => c.k)); } });
    // por outro caminho: pela leitura latina, -imasu → -u ou -iru; -emasu → -eru; kanji sem kana → -ru
    const V = ['a', 'i', 'u', 'e', 'o'], col = (c) => { const e = SIM.JA.KANA.find((x) => x.h === c && x.h.length === 1); return e ? V[e.col] : null; };
    let iguais = 0, tot = 0; Z.infVerbos().forEach((v) => { if (Z.vbIrreg(v)) return; tot++; const m = Z.infMasu(v), br = m.r.slice(0, -4), ult = m.k.slice(-3, -2), c = col(ult);
      const lat = c === 'i' ? [br.replace(/(sh|ch|j)?i$/, (s, x) => ({ sh: 's', ch: 't', j: 'z' }[x] || '') + 'u').replace(/tu$/, 'tsu').replace(/zu$/, 'zu'), br + 'ru'] : [br + 'ru'];
      const g = Z.infVolta(m.k, m.r), rs = g.cands.map((x) => x.r); if (rs.join() === lat.join()) iguais++; else ruins.push('lat ' + m.k + ' ' + rs + ' x ' + lat); });
    const pv = Z.placarVolta(), pv0 = Z.placarVolta({ semIrreg: true });
    const iv = Z.infVolta; Z.infVolta = (k, r) => ({ tipo: 'e', cands: [{ k: k.slice(0, -2) + 'る', r: r.slice(0, -4) + 'ru' }], passos: [] }); const pvR = Z.placarVolta(); Z.infVolta = iv;
    const vist = {}; Z.infParesQuiz().forEach((q) => { if (Z.infMenosPref(q)) ruins.push('kaku desu no quiz'); });
    I.pares.forEach((q) => { if (!q.pt || !q.cat) ruins.push('par sem tradução ' + q.de); });
    I.frases.forEach((f) => { if (!f.bjp.every((b) => f.jp.includes(b))) ruins.push('negrito ' + f.jp); });
    I.contr.forEach((c) => { const de = c.ex.de.replace(/ /g, ''), pa = c.ex.para.split(' / ')[0].replace(/ /g, '').replace(/（あ）|\(あ\)/, ''); if (de === pa) ruins.push('contração igual ' + de); });
    return { ruins, iguais, tot, pv, pv0, pvR: pvR.contem, nF: I.frases.length, nP: I.pares.length, nC: I.contr.length, niv: I.niveis.map((n) => n.jp).join('|') }; }, ESP);
  ok(a.ruins.length === 0 && a.iguais === a.tot && a.tot === 26, `volta conferida em 9 formas escritas aqui; refeita pela leitura latina em ${a.iguais} de ${a.tot}; ${a.nF} frases, ${a.nP} pares, ${a.nC} contrações`, JSON.stringify(a.ruins));
  ok(a.pv.contem === 28 && a.pv.total === 28 && a.pv.uma === 10 && a.pv.duas === 18 && a.pv.banco1 === 18 && a.pv0.total === 26 && a.niv === 'これは本だ|これは本である|これは本です|これは本であります|これは本でございます',
    `medida: a certa está entre as candidatas em ${a.pv.contem} de ${a.pv.total}; uma ${a.pv.uma}, duas ${a.pv.duas}, o banco decide ${a.pv.banco1}`, JSON.stringify(a.pv));
  ok(a.pvR < 28, `a medida acusa regra estragada ("sempre junta る"): ${a.pvR} de 28`, String(a.pvR));

  const b = await p.evaluate(() => { const Z = SIM.ja, ruins = [];
    const V = Z.infVerbos(); for (let i = 0; i < V.length; i++) { document.querySelectorAll('#lab-volta [data-i]')[i].click(); for (let k = 0; k < 5; k++) document.querySelector('#lab-volta [data-a="passo"]').click();
      const e = SIM.jaInfVolta._ult.est(); if (e.k !== V[i].k || !e.cands.includes(V[i].k)) ruins.push('volta ' + V[i].k); if (e.cands.length === 2 && e.noBanco.length !== 1) ruins.push('banco ' + V[i].k); }
    const t = document.querySelector('#lab-volta').textContent;
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length !== 4 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const s1 = []; for (let i = 0; i < 5; i++) { s1.push(q.est().id); q.nova(); } q.semente(3); const s2 = []; for (let i = 0; i < 5; i++) { s2.push(q.est().id); q.nova(); } return s1.join() === s2.join(); };
    const sem = [run('jaInfParesQuiz', '#lab-pares'), run('jaInfContrQuiz', '#lab-contrquiz'), run('jaInfUso', '#lab-uso')].every(Boolean);
    // nos pares, nenhuma opção errada pode ser outra forma polida do mesmo simples
    const pq = (() => { const q = SIM.jaInfParesQuiz._ult; for (let i = 0; i < 60; i++) { const e = q.est(), de = e.id.split('→')[0], boas = Z.infParaDe(de); if (e.ops.filter((o) => boas.includes(o)).length !== 1) return false; q.nova(); } return true; })();
    const C = Z.infContr(); let ct = 0; C.forEach((c, i) => { document.querySelectorAll('#lab-contr [data-i]')[i].click(); if (document.querySelector('#lab-contr').textContent.includes(c.ex.paraR)) ct++; });
    document.querySelector('#lab-contr [data-a="curto"]').click(); const curto = SIM.jaInfContr._ult.est().curto && !document.querySelector('#lab-contr .palco').textContent.includes(C[C.length - 1].ex.deR);
    return { ruins, sem, pq, ct, nC: C.length, curto, t28: t.includes('28 de 28') }; });
  ok(b.ruins.length === 0 && b.t28, `volta: ${28} verbos clicados até o fim; nas duas candidatas o banco tem exatamente uma`, JSON.stringify(b.ruins));
  ok(b.sem && b.pq && b.ct === b.nC && b.curto, `três questionários com 4 opções e uma certa, placar por clique, mesma semente = mesma sequência; nos pares, nunca duas formas aceitas; ${b.ct} de ${b.nC} contrações mostradas`, JSON.stringify(b));
};
