// DL03: textos nível B1, com o conto. Conferência comum (tests/leitura-de.js); aqui ficam os números esperados, as leituras escritas
// à mão, a conta das subordinadas refeita por outro caminho (com a lista de conectores escrita no teste) e a prova de que ela acusa.
module.exports = async (p, ok) => { await require('../leitura-de.js')(p, ok, { cod: 'DL03', niv: 'B1', n: 27, min: 8, max: 12, cob: '243/243', textos: 6, montaveis: 16, conto: '170/222:6:6:6',
  medidas: { mai: 38, maiSub: 34, maiFora: 'Sie,Ihnen', perg: 1, pergV: 0, virg: 20 },
  formas: [
    ['Weil ich Sonntag gearbeitet habe, hatte ich Montag frei.', 'gearbeitet', 'arbeiten', 'verbo', ''], ['Weil ich Sonntag gearbeitet habe, hatte ich Montag frei.', 'hatte', 'haben', 'verbo', ''],
    ['Ich glaube, ich weiß, wie man die Aufgabe löst.', 'weiß', 'wissen', 'verbo', ''], ['Die Katze ist sehr viel größer als die Maus.', 'größer', 'groß', 'adjetivo', ''],
    ['Ich bin gestern mit dem Bus zur Schule gefahren.', 'gefahren', 'fahren', 'verbo', ''], ['Sie sagt, dass sie es eines Tages tun wird.', 'wird', 'werden', 'verbo', ''],
    ['Schön, dass du auch angefangen hast, Deutsch zu lernen.', 'angefangen', 'anfangen', 'verbo', ''], ['Ich wohne schon seit dreißig Jahren in diesem Haus.', 'Jahren', 'Jahr', 'substantivo', 'dativo'],
    ['Wenn ihr fertig seid, könnt ihr nach Hause gehen.', 'seid', 'sein', 'verbo', ''], ['Sie freut sich darauf, in diesem Film zu spielen.', 'darauf', 'darauf', '', ''],
  ].map((x) => x).filter((x) => x[3]),
  semSep: [['Falls ich nicht kommen kann, rufe ich Sie an.', 'kommen', 'ankommen'], ['Ich gehe in die Stadt, um Brot zu kaufen.', 'gehe', 'eingehen']],
  comSep: [['Falls ich nicht kommen kann, rufe ich Sie an.', 'rufe', 'anrufen'], ['Mach das Licht an, sonst kann ich nicht arbeiten.', 'Mach', 'anmachen'], ['Mach bitte das Licht aus, bevor du schlafen gehst!', 'aus', 'ausmachen']] });
  const n = await p.evaluate(() => { const Z = SIM.de, S = Z.ltSubord('B1'), CON = ['weil', 'dass', 'wenn', 'bevor', 'falls'], FIM = ['gehen', 'seid', 'gehst', 'wollen', 'wird', 'habe', 'hast', 'kann', 'ist'];
    const meus = []; Z.ltFrases('B1').forEach((f) => f.de.split(',').forEach((t) => { const w = t.trim().split(' ')[0].toLowerCase(); if (CON.includes(w)) meus.push(t.trim().replace(/[.!?]$/, '').split(' ').pop()); }));
    const t = document.body.innerText, m = t.match(/São (\d+) pedaços.*?Em (\d+) deles a última palavra é forma de verbo/s);
    // prova: uma frase com o verbo fora do fim tem de ser acusada
    const fr = SIM.DE.LEIT.frases, novo = { id: 1, de: 'Ich komme, weil ich habe Zeit.', en: 'x', pt: 'x', niv: 'B1', autor: 'teste', lic: 'CC BY 2.0 FR' }; fr.push(novo); const P = Z.ltSubord('B1'); fr.pop();
    const ct = Z.ltConto('B1')[0]; return { s: S.n + '/' + S.ok, meus: meus.join(','), esp: FIM.join(','), pag: m ? m.slice(1).join('/') : '', prova: P.n + '/' + P.ok + ':' + P.fora.join('|'), cons: [...new Set(S.trechos.map((x) => x.con))].sort().join(','),
      conto: ct.tit + '|' + ct.de[0].slice(0, 12) + '|' + /1857/.test(ct.cred) + '|' + /Hunt/.test(ct.cred) + '|' + ct.de.join(' ').split(' ').length, pag2: /O conto tem 222 palavras e o leitor reconhece 170/.test(t), chef: /Um conto inteiro/.test(t) }; });
  ok(n.s === '9/9' && n.pag === '9/9' && n.meus === n.esp && n.cons === 'bevor,dass,falls,weil,wenn', `DL03: subordinadas: ${n.s} terminam em forma de verbo, a página escreve ${n.pag}, e a lista refeita no teste bate (${n.meus})`);
  ok(n.prova === '10/9:weil ich habe Zeit.', `DL03: prova: uma oração com o verbo fora do fim é acusada (${n.prova})`);
  ok(/^Der süße Brei\|Es war einma\|true\|true\|\d+$/.test(n.conto) && n.pag2 && n.chef, `DL03: o conto dos Grimm está no leitor e no chefão, com a edição de 1857 e a tradutora no crédito (${n.conto})`);
  await p.evaluate(() => { const U = SIM.deLeitor._ult; U.poe(U.textos().length - 1); document.getElementById('lab-leitor').scrollIntoView(); });
  await p.click('#lab-leitor [data-v=trad]'); const c = await p.evaluate(() => { const e = SIM.deLeitor._ult.est(), el = document.getElementById('lab-leitor'); return { cob: e.cob.ok + '/' + e.cob.n, pont: e.pontilhadas.length, st: /1857/.test(e.st) && /Hunt/.test(e.st), pt: /Era uma vez/.test(e.pal), en: /There was a poor/.test(e.pal), larg: el.scrollWidth <= el.clientWidth + 2 }; });
  ok(c.cob === '170/222' && c.pont === 52 && c.st && c.pt && c.en && c.larg, `DL03: leitor no conto: ${c.cob} palavras reconhecidas, ${c.pont} pontilhadas, tradução do site e inglês da fonte, crédito na tela`); };
