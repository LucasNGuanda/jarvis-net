// DG21: numerais, horas e datas. Os nomes de 0 a 99 são refeitos por uma tabela ESCRITA NO TESTE (unidades, 11 a 19, dezenas) e
// comparados um a um com o site; os ordinais de 1 a 12 e 20, com outra lista escrita aqui; as horas das frases, com valores escritos
// aqui; as medidas têm números esperados e são provadas (estragando a regra ou uma linha da tabela da fonte, a medida tem de acusar);
// os ponteiros do relógio são recalculados por outra conta; e os dez laboratórios são usados com cliques e digitação de verdade.
module.exports = async (p, ok) => {
  const n = await p.evaluate(() => { const Z = SIM.de, K = SIM.DE.NUMS, out = {};
    const U = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
    const T = { 20: 'zwanzig', 30: 'dreißig', 40: 'vierzig', 50: 'fünfzig', 60: 'sechzig', 70: 'siebzig', 80: 'achtzig', 90: 'neunzig' };
    const meu = (x) => (x < 20 ? U[x] : x % 10 === 0 ? T[x] : (x % 10 === 1 ? 'ein' : U[x % 10]) + 'und' + T[x - (x % 10)]);
    out.nomes = []; for (let x = 0; x < 100; x++) if (Z.nmNome(x) !== meu(x)) out.nomes.push(x + ':' + Z.nmNome(x));
    out.caixa = K.card.filter((c) => c.n < 100 && c.w !== meu(c.n)).map((c) => c.w); out.ncard = K.card.length; out.grandes = K.card.filter((c) => c.n >= 100).map((c) => c.n + ':' + c.w).join(',');
    const ORD = { 1: 'erste', 2: 'zweite', 3: 'dritte', 4: 'vierte', 5: 'fünfte', 6: 'sechste', 7: 'siebte', 8: 'achte', 9: 'neunte', 10: 'zehnte', 11: 'elfte', 12: 'zwölfte', 20: 'zwanzigste' };
    out.ord = Object.keys(ORD).filter((k) => Z.nmDe(+k).ord !== ORD[k] || Z.nmOrd(+k).w !== ORD[k]); out.ord31 = Z.nmOrd(31).w + '|' + Z.nmOrd(31).origem + '|' + Z.nmOrd(23).w;
    out.ein = K.ein + '|' + Z.nmNome(1) + '|' + Z.nmNome(1, true) + '|' + Z.nmNome(100) + '|' + Z.nmNome(-1) + '|' + Z.nmNome(2.5);
    const P = (x) => x.ok + '/' + x.n + ':' + x.fora.map((f) => f.x).join(',');
    out.teen = P(Z.placarNmTeen()); out.dez = P(Z.placarNmDez()); out.comp = P(Z.placarNmComp()); out.comp2 = P(Z.placarNmComp(true));
    out.deriv = ['ord', 'adv', 'mult', 'frac'].map((k) => P(Z.placarNmDeriv(k))).join(' ; ');
    const H = Z.placarNmHoras(); out.horas = [H.n, H.h24, H.rel, H.abs.join('/'), H.formasFonte, H.formasSite, H.soFonte.join(','), H.h24Alt.join(',')].join('|');
    out.abr = P(Z.placarNmAbr('dias')) + ' ; ' + P(Z.placarNmAbr('meses')); const G = Z.placarNmGenero(), TG = Z.placarNmTag(), DT = Z.placarNmData(); out.cal = [G.m, G.n, TG.tag, TG.n, TG.fora.join(','), DT.ok, DT.n].join('|');
    const PP = Z.placarNmPrep(); out.prep = ['d', 'ms', 'h'].map((k) => [PP[k].n, PP[k].am, PP[k].im, PP[k].um].join(',')).join(' ; ');
    // provas: a medida acusa quando a regra ou a fonte é estragada
    const ein0 = K.ein; K.ein = 'eins'; out.provaEin = P(Z.placarNmComp()); K.ein = ein0;
    const l0 = K.horas[5].h24[0]; K.horas[5].h24[0] = 'vierzehn Uhr zwanzigfünf'; out.provaH24 = Z.placarNmHoras().h24; K.horas[5].h24[0] = l0;
    const r0 = K.horas[6].rel.slice(); K.horas[6].rel = ['halb zwei']; out.provaRel = Z.placarNmHoras().rel; K.horas[6].rel = r0;
    const a0 = K.meses[4].abr; K.meses[4].abr = 'Mei'; out.provaAbr = P(Z.placarNmAbr('meses')); K.meses[4].abr = a0;
    // horas: valores escritos aqui
    out.h = [Z.nmH24(14, 25), Z.nmH24(1, 0), Z.nmH24(21, 7), Z.nmRel(2, 25).join('/'), Z.nmRel(11, 45).join('/'), Z.nmRel(12, 30).join('/'), Z.nmRel(14, 40).join('/'), Z.nmRel(7, 0).join('/'), Z.nmAbs(2, 45), Z.nmAbs(12, 15), String(Z.nmAbs(3, 10))].join(' | ');
    out.linhas = K.horas.filter((x) => { const m = +x.h.split(':')[1], h = +x.h.split(':')[0]; return x.h24[0] !== meu(h) + ' Uhr' + (m ? ' ' + meu(m) : ''); }).map((x) => x.h);
    out.radio = K.radio.h24 + '|' + K.radio.rel + '|' + (K.radio.h24 === meu(14) + ' Uhr ' + meu(51));
    // frases: posição de cada marca, contagem por tipo, valores
    const FS = K.frases; out.nfr = FS.length; out.pos = FS.filter((f) => f.m.some((m) => f.f.slice(m.a, m.a + m.t.length) !== m.t)).map((f) => f.f);
    out.tipos = ['n', 'h', 'hd', 'd', 'ms', 'o', 't'].map((t) => t + FS.reduce((s, f) => s + f.m.filter((m) => m.tipo === t).length, 0)).join(' ');
    out.nval = FS.flatMap((f) => f.m.filter((m) => m.tipo === 'n' && m.v < 100 && meu(m.v) !== m.t.toLowerCase()).map((m) => m.t));
    const HV = { 'Es ist vier Uhr.': '4:00', 'Es ist vier Uhr zwölf.': '4:12', 'Wir treffen uns um halb zwei.': '1:30', 'Es ist eins.': '1:00', 'Viertel nach sechs': '6:15', 'Ihr Zug fährt um fünf Uhr ab.': '5:00', 'Ich war um sechs Uhr auf.': '6:00', 'Um acht Uhr reisen wir ab': '8:00', 'Meine Tochter ist bis zwei Uhr in der Schule.': '2:00', 'Die Sitzung geht bis ein Uhr.': '1:00', 'Es ist acht Uhr durch.': '8:00', 'kurz vor fünf Uhr': '5:00', 'Er verließ das Haus um 7 Uhr.': '7:00', 'Das Geschäft schließt um 18.00 Uhr.': '18:00', 'Es ist 15 Uhr.': '15:00', 'Kannst du es um 9 Uhr schaffen?': '9:00' };
    out.hval = FS.filter((f) => f.m.some((m) => /^h/.test(m.tipo))).filter((f) => f.m.find((m) => /^h/.test(m.tipo)).v !== HV[f.f]).map((f) => f.f); out.nh = Object.keys(HV).length;
    const PI = Z.nmPrepItens(); out.pi = PI.length + '|' + PI.filter((x) => !new RegExp('(^|\\s)' + x.antes + ' ' + x.mk.t.replace(/[.]/g, '\\.'), 'i').test(x.f.f)).length + '|' + PI.map((x) => x.antes).sort().join('');
    out.lac = Z.nmFraseHtml(PI[0].f, 18, { lacuna: PI[0].i }).replace(/<[^>]+>/g, '');
    out.data = [Z.nmData(3, 7, 2005).longa, Z.nmData(3, 7, 2005).curta, Z.nmDataFala(30, 4).txt, Z.nmDataFala(30, 4).escrita, Z.nmDataFala(1, 1).txt, Z.nmDataFala(23, 5).ord.origem].join('|');
    out.dic = FS.some((f) => f.f === 'Es ist der 30. (dreißigste) April.');
    out.dias = K.dias.map((x) => x.abr).join('') + '|' + K.meses.map((x) => x.abr).join('') + '|' + K.dias.map((x) => x.g).join('') + K.meses.map((x) => x.g).join('');
    // opções do questionário das horas: nenhuma opção errada pode dar a mesma frase
    const r = Z.rng(11); let ruins = 0, tot = 0; Z.nmHorarios().filter((x) => x.m).forEach((x) => Z.nmRel(x.h, x.m).forEach((fr) => { const o = Z.nmHoraOps(x, r); tot++; const c = x.h + ':' + (x.m < 10 ? '0' : '') + x.m; if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(c)) ruins++; o.filter((v) => v !== c).forEach((v) => { const [h, m] = v.split(':').map(Number); if (Z.nmRel(h, m).includes(fr) || Z.nmAbs(h, m) === fr) ruins++; }); })); out.hops = ruins + '/' + tot;
    out.labs = ['deNmTabela', 'deNmMonta', 'deNmRegra', 'deNmRelogio', 'deNmHoraQuiz', 'deNmEscreve', 'deNmCalendario', 'deNmFrase', 'deNmPrep', 'deNmData'].filter((k) => !SIM[k] || !SIM[k]._ult);
    return out; });
  ok(n.nomes.length === 0, 'DG21: os 100 nomes de 0 a 99 do site são os da tabela escrita no teste' + (n.nomes.length ? ' → ' + n.nomes.slice(0, 6).join(' ') : ''));
  ok(n.caixa.length === 0 && n.ncard === 34 && n.grandes === '100:hundert,1000:tausend,1000000:Million,1000000000:Milliarde', 'DG21: 34 numerais da caixa do dicionário; os menores que 100 batem com a tabela do teste; grandes: ' + n.grandes);
  ok(n.ord.length === 0 && n.ord31 === 'einunddreißigste|regra|dreiundzwanzigste', 'DG21: ordinais de 1 a 12 e 20 iguais à lista do teste; 31 e 23 pela regra (' + n.ord31 + ')');
  ok(n.ein === 'ein|eins|ein|null|null|null', 'DG21: eins sozinho, ein antes de substantivo; fora de 0 a 99 o site não inventa nome (' + n.ein + ')');
  ok(n.teen === '5/7:16,17' && n.dez === '4/8:20,30,60,70', 'DG21: regras ingênuas: 13 a 19 ' + n.teen + '; dezenas ' + n.dez);
  ok(n.comp === '7/7:' && n.comp2 === '5/7:21,51' && n.provaEin === '5/7:21,51', 'DG21: 21 a 99 nos compostos das fontes: ' + n.comp + '; com eins: ' + n.comp2 + ' (prova: trocando o dado, a medida acusa)');
  ok(n.deriv === '28/32:1,3,7,8 ; 31/32:1 ; 31/32:1 ; 26/31:1,2,3,7,8', 'DG21: ordinal, -mal, -fach e fração contra as caixas: ' + n.deriv);
  ok(n.horas === '13|13|13|3/3|21|19|viertel über zwei,viertel auf drei|vierzehn dreißig', 'DG21: relógio contra a tabela da fonte: ' + n.horas);
  ok(n.provaH24 === 12 && n.provaRel === 12, 'DG21: estragando uma linha da tabela da fonte, as medidas do relógio caem para ' + n.provaH24 + ' e ' + n.provaRel);
  ok(n.abr === '7/7: ; 11/12:März' && n.provaAbr === '10/12:März,Mai' && n.cal === '19|19|6|7|Mittwoch|2|2', 'DG21: abreviações ' + n.abr + ' (prova: ' + n.provaAbr + '); gênero, -tag e data: ' + n.cal);
  ok(n.prep === '12,4,0,0 ; 3,0,1,0 ; 16,0,0,7', 'DG21: palavra antes do dia, do mês e da hora nas frases: ' + n.prep);
  ok(n.h === 'vierzehn Uhr fünfundzwanzig | ein Uhr | einundzwanzig Uhr sieben | fünf vor halb drei | viertel vor zwölf | halb eins | zwanzig vor drei/zehn nach halb drei | sieben Uhr/sieben/um sieben | dreiviertel drei | viertel eins | null', 'DG21: horas montadas iguais às escritas no teste');
  ok(n.linhas.length === 0 && n.radio === 'vierzehn Uhr einundfünfzig|neun Minuten vor drei|true', 'DG21: as 13 linhas de 24 horas e a frase do rádio batem com a tabela de nomes do teste');
  ok(n.nfr === 54 && n.pos.length === 0 && n.tipos === 'n27 h12 hd4 d12 ms3 o4 t5', 'DG21: 54 frases, cada marca na posição certa; por tipo: ' + n.tipos);
  ok(n.nval.length === 0 && n.hval.length === 0 && n.nh === 16, 'DG21: o valor de cada número e de cada hora marcada é o da tabela do teste' + (n.hval.length ? ' → ' + n.hval.join(' ; ') : ''));
  ok(n.pi === '12|0|amamamamimumumumumumumum' && /____ Uhr|____ \S+/.test(n.lac), 'DG21: 12 trechos com am, im ou um, todos achados de novo no texto da frase; lacuna: ' + n.lac);
  ok(n.data === '03.07.2005|3.7.05|Es ist der dreißigste April.|Es ist der 30. April.|Es ist der erste Januar.|regra' && n.dic, 'DG21: data em algarismos e falada: ' + n.data);
  ok(n.dias === 'MoDiMiDoFrSaSo|JanFebMrzAprMaiJunJulAugSepOktNovDez|mmmmmmmmmmmmmmmmmmm', 'DG21: abreviações na ordem da fonte e os 19 masculinos');
  ok(n.hops.startsWith('0/'), 'DG21: opções do questionário das horas: 4 diferentes, com a certa, e nenhuma errada dá a mesma frase (' + n.hops + ')');
  ok(n.labs.length === 0, 'DG21: os dez laboratórios montados' + (n.labs.length ? ' (faltam ' + n.labs.join(', ') + ')' : ''));

  const E = (k) => p.evaluate((k2) => SIM[k2]._ult.est(), k);
  // 1. tabela dos numerais
  await p.click('#lab-nmtabela [data-g="c"]'); let e = await E('deNmTabela');
  ok(e.linhas.length === 8 && e.linhas[0].join('|').startsWith('20|zwanzig|zwanzigste|zwanzigmal|zwanzigfach|Zwanzigstel') && /8 numerais/.test(e.st), 'DG21 lab tabela: dezenas com 8 linhas; primeira: ' + e.linhas[0].join(' '));
  await p.click('#lab-nmtabela [data-g="d"]'); e = await E('deNmTabela'); ok(e.linhas.length === 4 && /Million/.test(e.linhas[2][1]) && /1\.000\.000/.test(e.linhas[2][0]), 'DG21 lab tabela: grandes com 4 linhas (' + e.linhas.map((l) => l[0]).join(' ') + ')');
  await p.click('#lab-nmtabela [data-g="a"]'); e = await E('deNmTabela'); ok(e.linhas.length === 13 && /antes de substantivo: ein/.test(e.linhas[1][1]) && e.linhas[0][5] === 'sem dado', 'DG21 lab tabela: 0 a 12; eins avisa do ein; fração do zero "sem dado"');
  // 2. montar
  await p.click('#lab-nmmonta [data-x="47"]'); e = await E('deNmMonta'); ok(e.n === 47 && e.nome === 'siebenundvierzig' && e.origem === 'regra' && /sieben · und · vierzig/.test(e.t) && /siebenundvierzigste/.test(e.t), 'DG21 lab montar: 47 = ' + e.nome + ' (montado pela regra)');
  await p.$eval('#lab-nmmonta [data-v=n]', (i) => { i.value = 21; i.dispatchEvent(new Event('input', { bubbles: true })); }); e = await E('deNmMonta'); ok(e.nome === 'einundzwanzig' && e.origem === 'caixa' && /entra como ein, não eins/.test(e.t), 'DG21 lab montar: deslizando para 21, ' + e.nome + ' com o aviso do ein');
  await p.$eval('#lab-nmmonta [data-v=n]', (i) => { i.value = 55; i.dispatchEvent(new Event('input', { bubbles: true })); }); e = await E('deNmMonta'); ok(e.nome === 'fünfundfünfzig' && e.origem === 'fontes' && /7 dos 7/.test(e.st), 'DG21 lab montar: 55 está nas fontes e bate (' + e.st.slice(0, 60) + ')');
  await p.click('#lab-nmmonta [data-x="7"]'); e = await E('deNmMonta'); ok(e.nome === 'sieben' && /não se monta/.test(e.t) && /siebte/.test(e.t), 'DG21 lab montar: 7 é palavra só; ordinal siebte, da caixa');
  await p.click('#lab-nmmonta [data-v=ouvir]'); const sv = await p.$eval('#lab-nmmonta [data-v=semvoz]', (x) => x.textContent); ok(sv.length > 10, 'DG21 lab montar: sem voz alemã no navegador de teste, o botão ouvir avisa (o som nunca foi ouvido): ' + sv.slice(0, 50));
  // 3. escrever
  await p.evaluate(() => SIM.deNmEscreve._ult.poe(36)); await p.fill('#lab-nmescreve [data-v=in]', 'sechsunddrei'); await p.click('#lab-nmescreve [data-v=tec] button:has-text("ß")'); await p.type('#lab-nmescreve [data-v=in]', 'ig'); await p.click('#lab-nmescreve [data-v=conf]'); e = await E('deNmEscreve');
  ok(e.res === true && e.certos === 1 && /sechs \+ und \+ dreißig/.test(e.t), 'DG21 lab escrever: 36 digitado com a tecla ß da tela dá certo');
  await p.evaluate(() => SIM.deNmEscreve._ult.poe(17)); await p.fill('#lab-nmescreve [data-v=in]', 'siebenzehn'); await p.press('#lab-nmescreve [data-v=in]', 'Enter'); e = await E('deNmEscreve'); ok(e.res === false && /siebzehn/.test(e.t), 'DG21 lab escrever: "siebenzehn" (a montagem ingênua) é recusado; resposta siebzehn');
  await p.evaluate(() => SIM.deNmEscreve._ult.poe(100 - 99)); await p.fill('#lab-nmescreve [data-v=in]', 'Eins'); await p.click('#lab-nmescreve [data-v=conf]'); e = await E('deNmEscreve'); ok(e.res === true, 'DG21 lab escrever: maiúscula não conta');
  const s1 = await p.evaluate(() => { const u = SIM.deNmEscreve._ult, a = []; u.poe(50); u.semente(5); a.push(u.est().n); u.poe(50); u.semente(5); a.push(u.est().n); const v = []; for (let i = 0; i < 40; i++) { u.poe(50); u.semente(100 + i); v.push(u.est().n); } return { a, min: Math.min(...v), max: Math.max(...v), ate20: v.filter((x) => x <= 20).length }; });
  ok(s1.a[0] === s1.a[1] && s1.min >= 0 && s1.max <= 99 && s1.ate20 > 3 && s1.ate20 < 30, 'DG21 lab escrever: mesma semente, mesmo número; sorteios entre ' + s1.min + ' e ' + s1.max + ', ' + s1.ate20 + ' de 40 até 20');
  // 4. relógio (ponteiros recalculados aqui)
  await p.evaluate(() => SIM.deNmRelogio._ult.poe(14, 25)); e = await E('deNmRelogio');
  const pm = e.pont.find((x) => x[0] === 'm'), ph = e.pont.find((x) => x[0] === 'h'), am = (25 / 60) * 2 * Math.PI, ah = ((2 + 25 / 60) / 12) * 2 * Math.PI, R0 = 69;
  ok(e.h24 === 'vierzehn Uhr fünfundzwanzig' && e.rel === 'fünf vor halb drei' && /não há/.test(e.abs) && /linha da tabela da fonte \(14:25\)/.test(e.st), 'DG21 lab relógio: 14:25 = ' + e.h24 + ' / ' + e.rel + ' (linha da fonte)');
  ok(Math.abs(pm[1] - (75 + R0 * 0.8 * Math.sin(am))) < 0.2 && Math.abs(pm[2] - (75 - R0 * 0.8 * Math.cos(am))) < 0.2 && Math.abs(ph[1] - (75 + R0 * 0.5 * Math.sin(ah))) < 0.2 && Math.abs(ph[2] - (75 - R0 * 0.5 * Math.cos(ah))) < 0.2, 'DG21 lab relógio: os dois ponteiros estão onde a conta do teste diz (minutos em ' + pm.slice(1).join(',') + ')');
  await p.$eval('#lab-nmrelogio [data-v=h]', (i) => { i.value = 9; i.dispatchEvent(new Event('input', { bubbles: true })); }); await p.$eval('#lab-nmrelogio [data-v=m]', (i) => { i.value = 45; i.dispatchEvent(new Event('input', { bubbles: true })); }); e = await E('deNmRelogio');
  ok(e.h === 9 && e.m === 45 && e.h24 === 'neun Uhr fünfundvierzig' && e.rel === 'viertel vor zehn' && e.abs === 'dreiviertel zehn' && /Fora da tabela da fonte/.test(e.st), 'DG21 lab relógio: deslizando para 9:45, ' + e.rel + ' / ' + e.abs + ' (montagem, dito na tela)');
  await p.evaluate(() => SIM.deNmRelogio._ult.poe(0, 30)); e = await E('deNmRelogio'); ok(e.h === 1, 'DG21 lab relógio: não desce abaixo de 1 hora (as fontes não escrevem a hora zero)');
  // 5. questionário das horas
  const hq = await p.evaluate(() => { const u = SIM.deNmHoraQuiz._ult; u.poe(0); u.semente(3); const a = u.est(); u.poe(0); u.semente(3); const b = u.est(); return { n: u.itens().length, a, igual: a.k === b.k && a.ops.join() === b.ops.join(), fr: u.itens()[a.k].fr }; });
  ok(hq.n > 150 && hq.igual && hq.a.ops.length === 4 && hq.a.ops.includes(hq.a.certa), 'DG21 lab horas: ' + hq.n + ' frases; mesma semente, mesma pergunta (' + hq.fr + ')');
  await p.click(`#lab-nmhoraquiz [data-o="${hq.a.certa}"]`); e = await E('deNmHoraQuiz'); ok(e.certos === 1 && e.feitos === 1 && /Certo/.test(e.t), 'DG21 lab horas: clicar no horário certo conta acerto');
  await p.click('#lab-nmhoraquiz [data-v=prox]'); e = await E('deNmHoraQuiz'); const errada = e.ops.find((o) => o !== e.certa); await p.click(`#lab-nmhoraquiz [data-o="${errada}"]`); e = await E('deNmHoraQuiz'); ok(e.certos === 1 && e.feitos === 2 && /Ainda não/.test(e.t), 'DG21 lab horas: horário errado não conta');
  // 6. calendário
  await p.click('#lab-nmcalendario [data-t="meses"]'); await p.click('#lab-nmcalendario [data-i="2"]'); e = await E('deNmCalendario');
  ok(e.w === 'März' && e.abrs.length === 12 && e.abrs[2] === 'Mrz' && /não bate/.test(e.linha[2]) && /masculino/.test(e.linha[3]) && /11 de 12/.test(e.st), 'DG21 lab calendário: Mrz = März, e a tela diz que as 3 primeiras letras não batem');
  await p.click('#lab-nmcalendario [data-t="dias"]'); await p.click('#lab-nmcalendario [data-i="3"]'); e = await E('deNmCalendario'); ok(e.w === 'Donnerstag' && e.abrs.join('') === 'MoDiMiDoFrSaSo' && /^4º dia/.test(e.linha[0]), 'DG21 lab calendário: Do = Donnerstag, 4º dia');
  // 7. am, im, um
  const pq = await p.evaluate(() => { const u = SIM.deNmPrep._ult; u.poe(0); return { n: u.itens().length, e: u.est(), fr: u.itens()[0].f.f, t: document.querySelector('#lab-nmprep [data-v=lt]').textContent }; });
  ok(pq.n === 12 && pq.e.ops.join() === 'am,im,um' && /____/.test(pq.t), 'DG21 lab am/im/um: 12 trechos; a frase aparece com a lacuna');
  await p.click(`#lab-nmprep [data-o="${pq.e.certa}"]`); e = await E('deNmPrep'); ok(e.certos === 1 && new RegExp(pq.e.certa + ' antes de').test(e.t), 'DG21 lab am/im/um: resposta certa (' + pq.e.certa + ') em: ' + pq.fr);
  // 8. data
  await p.evaluate(() => SIM.deNmData._ult.poe(15, 4, 1974)); e = await E('deNmData');
  ok(e.longa === '15.04.1974' && e.curta === '15.4.74' && e.abr === '15. Apr 1974' && e.ord === 'fünfzehnte' && e.fala === 'Es ist der 15. April.' && /1974-04-15/.test(e.st), 'DG21 lab data: 15/4/1974 = ' + e.longa + ' = ' + e.curta + ' (os dois exemplos da fonte)');
  await p.selectOption('#lab-nmdata [data-v=m]', '2'); await p.$eval('#lab-nmdata [data-v=d]', (i) => { i.value = 31; i.dispatchEvent(new Event('input', { bubbles: true })); }); e = await E('deNmData'); ok(e.m === 2 && e.d === 29 && e.longa === '29.02.1974' && /Feb/.test(e.abr), 'DG21 lab data: em fevereiro o dia para em 29 (' + e.longa + ')');
  // 9. frases
  await p.click('#lab-nmfrase [data-f="h"]'); e = await E('deNmFrase'); ok(e.n === 16 && e.marcas.length >= 1 && /hora/.test(e.itens[0]), 'DG21 lab frases: filtro das horas com 16 frases; primeira: ' + e.f);
  await p.click('#lab-nmfrase [data-v=prox]'); const e2 = await E('deNmFrase'); await p.click('#lab-nmfrase [data-v=ant]'); const e3 = await E('deNmFrase'); ok(e2.k === 1 && e2.f !== e.f && e3.f === e.f, 'DG21 lab frases: próxima e anterior andam na lista');
  await p.click('#lab-nmfrase [data-f="o"]'); e = await E('deNmFrase'); ok(e.n === 4 && /ordinal = /.test(e.itens.join(' ')), 'DG21 lab frases: 4 frases com ordinal');
  // 10. contas
  const esp = { nomes: [/5 de 7/, /4 de 8/, /7 de 7/, /5 de 7/], deriv: [/28 de 32/, /31 de 32/, /26 de 31/], horas: [/13 de 13 linhas/, /3 de 3 linhas/], cal: [/7 de 7/, /11 de 12/, /19 de 19/, /6 de 7/, /2 de 2/], prep: [/dia da semana124/, /hora16007/] };
  for (const m of Object.keys(esp)) { await p.click(`#lab-nmregra [data-m="${m}"]`); e = await E('deNmRegra'); const tx = e.linhas.map((l) => l.join('')).join(' # '); ok(e.modo === m && esp[m].every((r) => r.test(tx)), 'DG21 lab contas (' + m + '): ' + e.linhas.map((l) => l[1]).join(' · ')); }
};
