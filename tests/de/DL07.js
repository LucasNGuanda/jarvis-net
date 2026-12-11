// DL07: falsos amigos e palavras de dois sentidos. Por outro caminho: cada falso amigo é procurado de novo, aqui, nas linhas
// brutas do apêndice (tools/alemao/dadosDL.json, lido pelo teste, sem passar pelo gerador); gênero, plural e formas dos verbos
// são comparados com as tabelas brutas; as medidas são provadas (dado estragado de propósito → a medida acusa); os dois
// laboratórios novos são exercitados com cliques de verdade.
const fs = require('fs'), path = require('path');
module.exports = async (p, ok) => {
  const C = 'DL07', AP = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', '..', 'tools', 'alemao', 'dadosDL.json'), 'utf8')).falsos_amigos.linhas;
  const n = await p.evaluate((AP) => { const Z = SIM.de, K = SIM.DE, L = K.ARMA, FA = L.filter((x) => x.tipo === 'falso'), DS = L.filter((x) => x.tipo === 'dois'), o = { ruins: [] };
    o.n = L.length; o.dist = new Set(L.map((x) => x.w)).size; o.fa = FA.length; o.ds = DS.length; o.apx = K.FALS.n; o.resto = K.FALS.resto.length; o.linhasAp = AP.length;
    o.semDado = L.filter((x) => !x.pt || !x.en || !/^https:\/\/en\.wiktionary\.org\/wiki\//.test(x.url) || (x.cl === 'substantivo' && !'mfn'.includes(x.g))).map((x) => x.w);
    // falsos amigos × apêndice bruto
    FA.forEach((x) => { const l = AP.find((y) => y.de === x.w); if (!l) return o.ruins.push(x.w + ' fora do apêndice');
      if (!l.en_de.includes(x.apx)) o.ruins.push(x.w + ': coluna 2'); if (!l.en.toLowerCase().includes(x.ing.toLowerCase())) o.ruins.push(x.w + ': coluna 3'); if (l.de_en !== x.ingDe) o.ruins.push(x.w + ': coluna 4');
      if (!x.en.toLowerCase().includes(x.apx.toLowerCase().split(/[ ,(]/)[0])) o.ruins.push(x.w + ': o verbete não traz o sentido do apêndice'); if (!x.ingPt) o.ruins.push(x.w + ': sem tradução do inglês'); });
    // cada linha do apêndice está em exatamente um lugar: tabela, divergência ou resto
    const dv = K.FALS.diverg; o.particao = AP.every((l) => [FA.some((x) => x.w === l.de), dv && dv.w === l.de, K.FALS.resto.some((r) => r.de === l.de)].filter(Boolean).length === 1);
    o.dvFora = !L.some((x) => x.w === dv.w) && dv.verbete.includes(dv.ing); o.restoFora = K.FALS.resto.every((r) => !L.some((x) => x.w === r.de));
    // dois sentidos: duas definições diferentes, as duas do verbete
    DS.forEach((x) => { if (!x.comum || !x.comumEn || x.comumEn === x.en || x.comum === x.pt || x.cl !== 'substantivo') o.ruins.push(x.w + ': dois sentidos'); });
    // tabelas brutas
    const bruto = (re, w) => Object.keys(K).filter((k) => re.test(k)).map((k) => K[k][w]).find(Boolean); let conf = 0;
    L.forEach((x) => { if (x.cl === 'substantivo') { const b = bruto(/^(PAL|NOM\d*|NOML|NOMC|NOMP|NOMF)$/, x.w); if (!b) return o.ruins.push(x.w + ' sem tabela'); conf++; if (b.g !== x.g || JSON.stringify(b.pl || []) !== JSON.stringify(x.pl || [])) o.ruins.push(x.w + ' gênero ou plural diferente da tabela'); }
      if (x.cl === 'verbo') { const b = bruto(/^(VERB\d*|VERBL|VERBF)$/, x.w); if (!b) return o.ruins.push(x.w + ' sem tabela'); conf++; if (JSON.stringify(b.part2) !== JSON.stringify(x.part2) || JSON.stringify(b.pres[2]) !== JSON.stringify(x.er)) o.ruins.push(x.w + ' particípio ou 3ª pessoa diferente da tabela'); } });
    o.conf = conf; o.subsVerbos = L.filter((x) => x.cl === 'substantivo' || x.cl === 'verbo').length;
    // medidas e prova
    const P = Z.placarFa(); o.P = [P.falsos, P.dois, P.apx, P.resto, P.diverg, P.iguais, P.rotTec].join('|');
    o.iguais = FA.filter((x) => x.w.toLowerCase() === x.ing.toLowerCase()).length; o.rot = DS.filter((x) => x.rot).length;
    const g = FA[0]; g.tipo = 'dois'; const P2 = Z.placarFa(); o.prova = P2.falsos + '|' + P2.dois; g.tipo = 'falso';
    // página
    const t = document.body.innerText, tb = (id) => document.querySelectorAll('#' + id + ' table.tb tbody tr').length;
    o.tabs = [tb('falsos'), tb('dois'), tb('lista')].join('|'); o.exs = document.querySelectorAll('.ex').length;
    o.labs = ['lab-cartoes', 'lab-armadilha', 'lab-dois', 'lab-pares', 'lab-escreve', 'lab-genero', 'lab-mapa'].filter((i) => document.getElementById(i) && document.getElementById(i).children.length > 1).length;
    o.cred = (document.querySelector('.cred-linha') || {}).textContent || ''; o.anki = /Anki/.test(t);
    o.avisa = /inglês × alemão/.test(t) && /não existe lista português × alemão|lista português × alemão, as fontes do site não têm/.test(t) && /nenhuma questão real de prova/.test(t) && /não escolhe/.test(t);
    o.pag = (t.match(/São (\d+) palavras: (\d+) falsos amigos .*? e (\d+) substantivos de dois sentidos/) || []).slice(1).join('|') + '|' + (t.match(/O apêndice tem (\d+) linhas/) || [])[1] + '|' + (t.match(/Em (\d+) dessas/) || [])[1];
    // exercício 1 no primeiro acesso: a armadilha está entre as alternativas
    const e1 = document.querySelectorAll('.ex')[0], al = [...e1.querySelectorAll('.alt')].map((a) => a.textContent), gift = L.find((x) => x.w === 'Gift');
    o.ex1 = /Gift/.test(e1.textContent) && al.some((a) => a.includes('Presente')) && al.some((a) => a.includes('Veneno')) && al.length === 5; o.giftOk = gift.pt === 'veneno' && gift.ingDe === 'Geschenk';
    return o; }, AP);
  ok(n.n === 65 && n.dist === 65 && n.fa === 43 && n.ds === 22 && n.semDado.length === 0, `${C}: ${n.n} palavras diferentes (${n.fa} falsos amigos e ${n.ds} de dois sentidos), todas com tradução, definição da fonte, endereço e (substantivos) gênero` + (n.semDado.length ? ' → ' + n.semDado.join(',') : ''));
  ok(n.ruins.length === 0 && n.conf === n.subsVerbos, `${C}: cada falso amigo está no apêndice bruto com as colunas 2, 3 e 4 iguais, e o verbete traz o sentido; as de dois sentidos têm duas definições diferentes; gênero, plural e formas dos ${n.conf} substantivos e verbos batem com as tabelas brutas` + (n.ruins.length ? ' → ' + n.ruins.slice(0, 6).join(' | ') : ''));
  ok(n.linhasAp === 64 && n.apx === 64 && n.resto === 20 && n.fa + 1 + n.resto === n.linhasAp && n.particao && n.dvFora && n.restoFora, `${C}: as ${n.linhasAp} linhas do apêndice se dividem em ${n.fa} na tabela, 1 divergência (fora dos treinos) e ${n.resto} sem conferência (fora dos treinos), sem sobra e sem repetição`);
  ok(n.P === `43|22|64|20|1|${n.iguais}|${n.rot}` && n.prova === '42|23', `${C}: medidas do site (${n.P}) iguais às contadas no teste; prova: com uma palavra trocada de lista, a medida acusa (${n.prova})`);
  ok(n.pag === `65|43|22|64|${n.iguais}`, `${C}: a página escreve as mesmas medidas (${n.pag})`);
  ok(n.tabs === '43|22|20' && n.exs === 16 && n.labs === 7 && /CC BY-SA 4\.0/.test(n.cred) && !/Tatoeba/.test(n.cred) && n.anki && n.avisa, `${C}: tabelas com ${n.tabs} linhas, 16 exercícios, 7 laboratórios, crédito sem Tatoeba; a página diz que a fonte é inglês × alemão, que não há lista português × alemão, que não há questão real e que não escolhe na divergência`);
  ok(n.ex1 && n.giftOk, `${C}: o exercício 1 (Gift) traz entre as cinco alternativas o sentido certo e o da palavra inglesa parecida`);

  // laboratório da armadilha
  const a1 = await p.evaluate(() => { const U = SIM.deFaArmadilha._ult, a = []; for (const s of [4, 4, 9]) { U.semente(s); a.push(U.est().w + ':' + U.est().ops.join('/')); }
    let bom = true; for (let i = 0; i < 43; i++) { const e = U.est(), x = SIM.DE.ARMA.find((y) => y.w === e.w); if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || e.tipos.filter((t) => t === 'certa').length !== 1 || e.tipos.filter((t) => t === 'armadilha').length !== 1 || x.tipo !== 'falso') bom = false; U.prox(); }
    U.semente(1); U.poe('Gift'); return { a, bom, e: U.est() }; });
  await p.evaluate(() => document.getElementById('lab-armadilha').scrollIntoView());
  const kArm = a1.e.tipos.indexOf('armadilha'), kCer = a1.e.tipos.indexOf('certa');
  await p.click(`#lab-armadilha [data-k="${kArm}"]`); const a2 = await p.evaluate(() => SIM.deFaArmadilha._ult.est());
  await p.evaluate(() => SIM.deFaArmadilha._ult.poe('Rat')); const a3 = await p.evaluate(() => SIM.deFaArmadilha._ult.est()); await p.click(`#lab-armadilha [data-k="${a3.tipos.indexOf('certa')}"]`); await p.click(`#lab-armadilha [data-k="${a3.tipos.indexOf('armadilha')}"]`, { force: true }).catch(() => {});
  const a4 = await p.evaluate(() => SIM.deFaArmadilha._ult.est());
  ok(a1.a[0] === a1.a[1] && a1.a[0] !== a1.a[2] && a1.bom && a1.e.ops[kCer] === 'veneno' && a1.e.ops[kArm] === 'presente', `${C}: armadilha: mesma semente, mesma pergunta; nas 43 palavras há 4 opções diferentes, uma certa e uma armadilha; em Gift a certa é "veneno" e a armadilha é "presente"`);
  ok(a2.caiu === 1 && a2.certos === 0 && a2.feitos === 1 && /Geschenk/.test(a2.st) && /do site/.test(a2.st) && a4.certos === 1 && a4.caiu === 1 && a4.feitos === 2 && /Ratte/.test(a4.st), `${C}: armadilha, com cliques: escolher "presente" conta como cair (e mostra Geschenk); acertar em Rat conta um acerto (e mostra Ratte); o segundo clique na mesma pergunta não conta`);

  // laboratório dos dois sentidos
  const d1 = await p.evaluate(() => { const U = SIM.deFaDoisLab._ult, a = []; for (const s of [2, 2, 7]) { U.semente(s); a.push(U.est().w + ':' + U.est().ops.join('/')); }
    let bom = true; for (let i = 0; i < 22; i++) { const e = U.est(); if (e.ops.length !== 4 || new Set(e.ops).size !== 4 || !e.ops.includes(e.w) || e.ops.some((w) => SIM.DE.ARMA.find((y) => y.w === w).tipo !== 'dois')) bom = false; U.prox(); }
    U.semente(1); U.poe('Satz'); return { a, bom, e: U.est() }; });
  await p.evaluate(() => document.getElementById('lab-dois').scrollIntoView());
  const errado = d1.e.ops.findIndex((w) => w !== 'Satz'); await p.click(`#lab-dois [data-k="${errado}"]`); const d2 = await p.evaluate(() => SIM.deFaDoisLab._ult.est());
  await p.evaluate(() => SIM.deFaDoisLab._ult.poe('Menge')); const d3 = await p.evaluate(() => SIM.deFaDoisLab._ult.est()); await p.click(`#lab-dois [data-k="${d3.ops.indexOf('Menge')}"]`); const d4 = await p.evaluate(() => SIM.deFaDoisLab._ult.est());
  ok(d1.a[0] === d1.a[1] && d1.a[0] !== d1.a[2] && d1.bom && d1.e.pt === 'teorema', `${C}: dois sentidos: mesma semente, mesma pergunta; nas 22 há 4 palavras diferentes, todas de dois sentidos, e a certa está entre elas; Satz pede "teorema"`);
  ok(d2.certos === 0 && d2.feitos === 1 && /teorema/.test(d2.st) && /frase/.test(d2.st) && d4.certos === 1 && d4.feitos === 2 && /conjunto/.test(d4.st) && /multidão/.test(d4.st), `${C}: dois sentidos, com cliques: errar em Satz não conta e mostra os dois sentidos (frase, teorema); acertar em Menge conta (multidão, conjunto)`);

  // os treinos comuns funcionam com a lista do tema
  const c = await p.evaluate(() => { const o = {}; const U = SIM.deVocCartoes._ult; U.semente(3); o.cart = !!SIM.DE.ARMA.find((x) => x.w === U.est().w);
    const G = SIM.deVocGenero._ult; G.semente(2); o.gen = SIM.DE.ARMA.find((x) => x.w === G.est().w).cl === 'substantivo';
    const E = SIM.deVocEscreve._ult; E.semente(5); const e = E.est(); E.digita(e.resp[0]); E.confere(); o.esc = E.est().res === true;
    const M = SIM.deVocMapaLab._ult; o.grupos = M.grupos().join('|'); o.folhas = M.est().folhas; return o; });
  ok(c.cart && c.gen && c.esc && c.grupos === 'falsos amigos|dois sentidos' && c.folhas > 0, `${C}: cartões, gênero, escrever e mapa mental funcionam com a lista do tema (grupos: ${c.grupos})`);
};
