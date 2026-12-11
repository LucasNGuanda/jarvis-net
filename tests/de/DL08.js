// DL08: ler um texto científico (sete frases de Einstein, 1905). Por outro caminho: cada frase alemã e cada frase inglesa é
// procurada de novo, aqui, no texto bruto da fonte (tools/alemao/dadosDL.json, lido pelo teste); cada verbo marcado é procurado
// nas tabelas brutas de verbos (sem as funções do núcleo); as medidas são refeitas com contas do teste e provadas (dado estragado
// de propósito → a medida acusa); os quatro laboratórios são exercitados com cliques e digitação de verdade.
const fs = require('fs'), path = require('path');
module.exports = async (p, ok) => {
  const C = 'DL08', T = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', '..', 'tools', 'alemao', 'dadosDL.json'), 'utf8')).textos.einstein;
  const n = await p.evaluate((T) => { const Z = SIM.de, K = SIM.DE, CI = K.CIEN, FS = CI.frases, o = { ruins: [] };
    o.nf = FS.length; o.naFonte = FS.every((f) => T.de.includes(f.de) && T.en.includes(f.en) && f.pt && f.pt !== f.en); o.dominio = CI.dominio.length === 4 && CI.dominio.every((d) => /public domain/.test(d)) && T.dominio.join('|') === CI.dominio.join('|');
    o.grafia = CI.grafia === T.grafia && /Originaltext/.test(CI.grafia); o.nota = /mostly complete and literal/.test(CI.notaEn);
    // verbos × tabelas brutas
    const VB = (w) => Object.keys(K).filter((k) => /^VERB/.test(k)).map((k) => K[k][w]).find(Boolean); let nv = 0;
    FS.forEach((f, k) => { const ws = f.de.match(/[A-Za-zÄÖÜäöüß]+/g); if (ws.length !== f.n) o.ruins.push('frase ' + (k + 1) + ': contagem de palavras');
      f.verbos.forEach((v) => { nv++; const x = VB(v.lema); if (!x) return o.ruins.push(v.lema + ' sem tabela'); const fin = new Set(['pres', 'pret', 'sub1', 'sub2'].flatMap((t) => x[t].flat()));
        if (ws[v.i] !== v.t) o.ruins.push(v.t + ': índice'); const c = v.i === 0 ? v.t[0].toLowerCase() + v.t.slice(1) : v.t;
        if (v.part) { if (!fin.has(c + ' ' + v.part) || ws[v.ip] !== v.part || v.ip <= v.i) o.ruins.push(v.t + ' … ' + v.part + ' não é forma de ' + v.lema); } else if (!fin.has(c) && !fin.has(v.t)) o.ruins.push(v.t + ' não é forma de ' + v.lema);
        if ((v.papel === 'p' || v.papel === 'c') !== (v.con === null)) o.ruins.push(v.t + ': conector'); if (v.con && ws.indexOf(v.con) > v.i) o.ruins.push(v.t + ': conector depois do verbo'); }); });
    o.nv = nv;
    // glossário: toda forma está no texto; o verbete é do Wiktionary
    const todas = new Set(FS.flatMap((f) => f.de.match(/[A-Za-zÄÖÜäöüß]+/g))); const G = Object.keys(CI.glos); o.ng = G.length;
    G.forEach((t) => { const g = CI.glos[t]; if (!todas.has(t)) o.ruins.push(t + ' fora do texto'); if (!g.pt || !g.en || !g.como || !/^https:\/\/en\.wiktionary\.org\/wiki\//.test(g.url)) o.ruins.push(t + ': glossário incompleto'); });
    // medidas, refeitas aqui
    const P = Z.placarCi(); let pal = 0, gl = 0; FS.forEach((f) => f.de.match(/[A-Za-zÄÖÜäöüß]+/g).forEach((w) => { pal++; if (CI.glos[w]) gl++; }));
    const cont = { p: 0, c: 0, r: 0, s: 0 }; let sep = 0, fim = 0; FS.forEach((f) => f.verbos.forEach((v) => { cont[v.papel]++; if (v.part) sep++; if (v.papel === 'r' || v.papel === 's') { const re = new RegExp('(^|[^A-Za-zÄÖÜäöüß])' + v.t + '[,.:“]'); if (re.test(f.de)) fim++; } }));
    o.P = [P.frases, P.palavras, P.glos, P.leitor, P.nada, P.verbos, P.papel.p, P.papel.c, P.papel.r, P.papel.s, P.sep, P.fim, P.sub, P.frente, P.cond].join('|');
    o.meu = [FS.length, pal, gl, cont.p, cont.c, cont.r, cont.s, sep, fim].join('|'); o.soma = P.glos + P.leitor + P.nada === P.palavras; o.sem = P.sem.join(','); o.nDe = P.nDe === T.de.split(/\s+/).length;
    // prova: um verbo de subordinada trocado para principal → a medida muda
    const v0 = FS[2].verbos[1], pp = v0.papel; v0.papel = 'p'; const P2 = Z.placarCi(); o.prova = P2.papel.p + '|' + P2.papel.s + '|' + P2.sub; v0.papel = pp;
    // índices do site = índices do teste
    o.indices = FS.every((f) => { const W = Z.ciPalavras(f); return W.length === f.n && f.verbos.every((v) => W[v.i].t === v.t); });
    o.cortes = FS.every((f) => Z.ciCortes(f).every((c) => K.CPS.etim[c.lema] && K.CPS.etim[c.lema].partes.join('+') === c.partes.join('+')));
    // página
    const t = document.body.innerText, tb = (id) => [...document.querySelectorAll('#' + id + ' table.tb')].map((x) => x.querySelectorAll('tbody tr').length).join('/');
    o.tabs = tb('verbos') + '|' + tb('glossario'); o.exs = document.querySelectorAll('.ex').length; o.labs = ['lab-leitor', 'lab-verbos', 'lab-papel', 'lab-infinitivo'].filter((i) => document.getElementById(i) && document.getElementById(i).children.length > 1).length;
    o.cred = (document.querySelector('.cred-linha') || {}).textContent || ''; o.avisa = /nenhuma questão real de prova/.test(t) && /tradução do site/i.test(t) && /Saha/.test(t) && /public domain/.test(t) && /organização do site/.test(t) && /marcação do site/i.test(t) && /sem leitura/.test(t);
    o.pag = (t.match(/há (\d+) verbos conjugados: (\d+) de oração principal, (\d+) de condição com o verbo na frente, (\d+) de relativa e (\d+) de subordinada/) || []).slice(1).join('|') + '|' + (t.match(/em (\d+) de (\d+) \(medido na hora/) || []).slice(1).join('/') + '|' + (t.match(/Das (\d+) palavras das sete frases, (\d+) são lidas pelo glossário do texto, (\d+) pelo leitor geral .*? e (\d+) ficam sem leitura/) || []).slice(1).join('/');
    o.mapa = !!document.querySelector('#mapa svg'); return o; }, T);
  ok(n.nf === 7 && n.naFonte && n.dominio && n.grafia && n.nota, `${C}: as 7 frases alemãs e as 7 inglesas estão, literais, no texto bruto da fonte; as 4 frases de domínio público e o aviso de grafia vêm da fonte; a nota sobre a tradução de Saha está guardada`);
  ok(n.ruins.length === 0 && n.nv === 19 && n.ng === 42 && n.indices && n.cortes, `${C}: os ${n.nv} verbos marcados são formas conjugadas do infinitivo dito (tabelas brutas), com índice, partícula e conector certos; as ${n.ng} formas do glossário estão no texto e têm verbete; os cortes são os da etimologia` + (n.ruins.length ? ' → ' + n.ruins.slice(0, 6).join(' | ') : ''));
  const m = n.meu.split('|'), P = n.P.split('|');
  ok(P[0] === m[0] && P[1] === m[1] && P[2] === m[2] && [P[6], P[7], P[8], P[9]].join('|') === [m[3], m[4], m[5], m[6]].join('|') && P[10] === m[7] && P[11] === m[8] && n.soma && n.nDe, `${C}: medidas do site (${n.P}) iguais às do teste (${n.meu}); glossário + leitor + sem leitura = total; sem leitura: ${n.sem}`);
  ok(n.P === '7|165|47|110|8|19|9|3|3|4|2|7|7|3|3' && n.prova === '10|3|6', `${C}: números do dia: 165 palavras (47 glossário, 110 leitor, 8 sem leitura), 19 verbos (9 principal, 3 condição, 3 relativa, 4 subordinada), verbo no fim em 7 de 7, condição na frente em 3 de 3; prova: um papel trocado e a medida acusa (${n.prova})`);
  ok(n.pag === '19|9|3|3|4|7/7|165/47/110/8', `${C}: a página escreve as mesmas medidas (${n.pag})`);
  ok(n.tabs === '19|42/16' && n.exs === 16 && n.labs === 4 && n.mapa && /CC BY-SA 4\.0/.test(n.cred) && !/Tatoeba/.test(n.cred) && n.avisa, `${C}: tabelas (${n.tabs} linhas), 16 exercícios, 4 laboratórios, mapa mental, crédito sem Tatoeba; a página diz o que é do site (tradução, método, papéis), cita o domínio público e não tem questão real`);

  // leitor
  await p.evaluate(() => document.getElementById('lab-leitor').scrollIntoView());
  await p.selectOption('#lab-leitor [data-v=sel]', '1'); await p.click('#lab-leitor [data-w="13"]'); const l1 = await p.evaluate(() => SIM.deCiLeitor._ult.est());
  await p.click('#lab-leitor [data-v=vb]'); await p.click('#lab-leitor [data-w="0"]'); const l2 = await p.evaluate(() => ({ e: SIM.deCiLeitor._ult.est(), cores: [...document.querySelectorAll('#lab-leitor [data-w]')].filter((s) => /color:var\(--(ok|warn|mod|acc)\)/.test(s.getAttribute('style'))).map((s) => s.textContent) }));
  await p.click('#lab-leitor [data-v=trad]'); const l3 = await p.evaluate(() => SIM.deCiLeitor._ult.est());
  await p.selectOption('#lab-leitor [data-v=sel]', '3'); await p.click('#lab-leitor [data-w="4"]'); const l4 = await p.evaluate(() => SIM.deCiLeitor._ult.est());
  ok(l1.k === 1 && /Umgebung/.test(l1.st) && /vizinhança/.test(l1.st) && /substantivo feminino/.test(l1.st) && l1.pontilhadas.join(',') === 'Energiewerte', `${C}: leitor, com cliques: na frase 2, Umgebung é lida pelo glossário (vizinhança, feminino) e a única palavra pontilhada é Energiewerte`);
  ok(l2.cores.join(',') === 'Bewegt,ruht,entsteht,befinden,erzeugt' && /verbo conjugado de bewegen, condição com o verbo na frente/.test(l2.e.st) && /Pois, se o ímã se move/.test(l3.pal) && /If, for example, the magnet moves/.test(l3.pal) && /partícula separada de vorliegen/.test(l4.st), `${C}: leitor: o botão pinta os 5 verbos da frase 2; Bewegt é condição; as duas traduções aparecem; na frase 4, vor é a partícula de vorliegen`);

  // achar os verbos
  await p.evaluate(() => document.getElementById('lab-verbos').scrollIntoView()); await p.selectOption('#lab-verbos [data-v=sel]', '3');
  await p.click('#lab-verbos [data-w="1"]'); await p.click('#lab-verbos [data-w="11"]'); await p.click('#lab-verbos [data-w="4"]'); await p.click('#lab-verbos [data-v=conf]'); const v1 = await p.evaluate(() => SIM.deCiVerbos._ult.est());
  await p.selectOption('#lab-verbos [data-v=sel]', '5'); await p.click('#lab-verbos [data-w="1"]'); await p.click('#lab-verbos [data-w="3"]'); await p.click('#lab-verbos [data-v=conf]'); const v2 = await p.evaluate(() => SIM.deCiVerbos._ult.est());
  await p.click('#lab-verbos [data-w="20"]', { force: true }).catch(() => {}); const v3 = await p.evaluate(() => SIM.deCiVerbos._ult.est());
  ok(v1.achou === 2 && v1.sobra === 0 && v1.falta === 0 && v1.certas === 1 && v1.total === 1 && /Certo/.test(v1.st), `${C}: achar os verbos, com cliques: na frase 4, liege e gelten bastam (a partícula vor, clicada junto, não conta contra)`);
  ok(v2.achou === 1 && v2.sobra === 1 && v2.falta === 2 && v2.certas === 1 && v2.total === 2 && /Faltou 2; a mais, 1/.test(v2.st) && v3.marcadas.length === 2, `${C}: achar os verbos: na frase 6, marcar haben e o infinitivo berücksichtigen dá 1 certo, 1 a mais e 2 faltando; depois de conferir, clicar não muda nada`);

  // papel
  const q1 = await p.evaluate(() => { const U = SIM.deCiPapel._ult, a = []; for (const s of [3, 3, 8]) { U.semente(s); a.push(U.est().k + ':' + U.est().j); } U.semente(1); U.poe(1, 0); return { a, n: U.itens(), e: U.est() }; });
  await p.evaluate(() => document.getElementById('lab-papel').scrollIntoView()); await p.click('#lab-papel [data-p="p"]'); const q2 = await p.evaluate(() => SIM.deCiPapel._ult.est());
  await p.evaluate(() => SIM.deCiPapel._ult.poe(5, 2)); await p.click('#lab-papel [data-p="s"]'); await p.click('#lab-papel [data-p="r"]', { force: true }).catch(() => {}); const q3 = await p.evaluate(() => SIM.deCiPapel._ult.est());
  ok(q1.a[0] === q1.a[1] && q1.a[0] !== q1.a[2] && q1.n === 19 && q1.e.t === 'Bewegt' && q2.certos === 0 && q2.feitos === 1 && /condição com o verbo na frente/.test(q2.st) && q3.certos === 1 && q3.feitos === 2 && /aberta por daß/.test(q3.st), `${C}: papel, com cliques: mesma semente, mesmo verbo; 19 itens; Bewegt não é principal (é condição); sind da frase 6 é subordinada aberta por daß; segundo clique não conta`);

  // infinitivo
  await p.evaluate(() => { document.getElementById('lab-infinitivo').scrollIntoView(); SIM.deCiInfinitivo._ult.semente(1); SIM.deCiInfinitivo._ult.poe(3, 0); });
  await p.fill('#lab-infinitivo [data-v=inp]', 'liegen'); await p.click('#lab-infinitivo [data-v=conf]'); const i1 = await p.evaluate(() => SIM.deCiInfinitivo._ult.est());
  await p.evaluate(() => SIM.deCiInfinitivo._ult.poe(6, 1)); await p.fill('#lab-infinitivo [data-v=inp]', 'ankommen'); await p.press('#lab-infinitivo [data-v=inp]', 'Enter'); const i2 = await p.evaluate(() => SIM.deCiInfinitivo._ult.est());
  ok(i1.res === false && i1.lema === 'vorliegen' && /vorliegen/.test(i1.st) && i2.res === true && i2.certos === 1 && i2.feitos === 2, `${C}: infinitivo, digitando: para "liege … vor", "liegen" não serve (é vorliegen); "kommt … an" → ankommen, com Enter, conta`);
};
