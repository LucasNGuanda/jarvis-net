// Conferência comum dos temas de Leitura do sânscrito (chamada pelos arquivos tests/sa/SL0x.js).
// cfg = { cod, n (textos no leitor), formas: [[forma, somSeguinte, lema, pedaço da casa]], cortes: [[trecho, "a+b"]], semLeitura: [formas], comPt: nº de textos com tradução do site }
module.exports = async (p, ok, cfg) => {
  const n = await p.evaluate((cfg) => { const Z = SIM.sa, out = { ruins: [] };
    cfg.formas.forEach(([f, som, lema, casa]) => { const L = Z.reconhece(f, som || ''); if (!L.some((o) => o.lema === lema && o.casa.includes(casa))) out.ruins.push(f + ' → ' + L.map((o) => o.lema + ':' + o.casa).join('/')); });
    (cfg.cortes || []).forEach(([t, c]) => { const s = Z.cortaTrecho(t, ''); if (!s.some((x) => x.partes.map((q) => q.w).join('+') === c)) out.ruins.push(t + ' → ' + s.map((x) => x.partes.map((q) => q.w).join('+')).join('|')); });
    (cfg.semLeitura || []).forEach((f) => { if (Z.cortaTrecho(f, '').length) out.ruins.push(f + ' devia ficar sem leitura'); });
    const L = SIM.saLeitorVerso._ult; out.bts = document.querySelectorAll('#lab-lei [data-p]').length; const linhas = [];
    for (let i = 0; i < out.bts; i++) { L.poe({ verso: i }); const e = L.est(), nb = document.querySelectorAll('#lab-lei [data-w]').length; linhas.push(e.trechos + ':' + e.lidos + ':' + nb); if (nb !== e.trechos || e.lidos > e.trechos) out.ruins.push('verso ' + i + ' ' + e.trechos + '/' + nb); }
    out.linhas = linhas; out.tot = linhas.reduce((s, l) => s + +l.split(':')[0], 0); out.lid = linhas.reduce((s, l) => s + +l.split(':')[1], 0);
    out.pagina = (document.body.innerText.match(/Dos? (\d+) trechos destes textos, as tabelas do site reconhecem (\d+)/i) || []).slice(1).join('/');
    // a medida acusa: sem os indeclináveis do dicionário, a cobertura cai
    const IND = SIM.SA.IND; SIM.SA.IND = []; Z.zeraIndice(); let sem = 0; for (let i = 0; i < out.bts; i++) { L.poe({ verso: i }); sem += L.est().lidos; } SIM.SA.IND = IND; Z.zeraIndice(); L.poe({ verso: 0 }); out.sem = sem;
    const tb = [...document.querySelectorAll('#sec-textos table.tb tr, section table.tb tr')]; out.sujo = [...document.querySelectorAll('table.tb td')].filter((td) => /\}\}|\{\{|<ref|undefined/.test(td.textContent)).length;
    return out; }, cfg);
  ok(n.ruins.length === 0, cfg.cod + ' leitor contra formas escritas à mão no teste (' + cfg.formas.length + ' formas, ' + (cfg.cortes || []).length + ' cortes, ' + (cfg.semLeitura || []).length + ' sem leitura)' + (n.ruins.length ? ' → ' + n.ruins.join('; ') : ''));
  ok(n.bts === cfg.n && n.pagina === n.tot + '/' + n.lid && n.sem < n.lid && n.sujo === 0, cfg.cod + ' leitor na tela: ' + n.bts + ' textos; um botão por trecho; a cobertura escrita na página (' + n.pagina + ') é a soma do laboratório (' + n.tot + '/' + n.lid + '); a medida acusa: sem os indeclináveis cai para ' + n.sem + '; nenhuma sobra de marcação nas tabelas');
  await p.click('#lab-lei [data-p="' + (cfg.n - 1) + '"]'); await p.click('#lab-lei [data-w="0"]'); const c = await p.evaluate(() => { const e = SIM.saLeitorVerso._ult.est(); return { sel: e.sel, st: document.querySelector('#lab-lei [data-v=st]').textContent.length }; });
  ok(c.sel === 0 && c.st > 20, cfg.cod + ' clique real num texto e num trecho: o leitor responde');
};
