// DL06: palavras compostas. O corte vem da etimologia do verbete; aqui as medidas do site são refeitas por outro caminho
// (letras e tabelas brutas, sem as funções do núcleo), provadas (dado estragado de propósito → a medida acusa) e os sete
// laboratórios são exercitados com cliques e digitação de verdade.
module.exports = async (p, ok) => {
  const C = 'DL06';
  const n = await p.evaluate(() => { const Z = SIM.de, K = SIM.DE, L = Z.cpLista(), E = K.CPS.etim, o = { ruins: [] };
    const st = (s) => s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'), mai = (s) => s[0].toUpperCase() + s.slice(1);
    const bruto = (w) => Object.keys(K).filter((k) => /^(PAL|NOM\d*|NOML|NOMC|NOMP)$/.test(k)).map((k) => K[k][w]).find((x) => x && 'mfn'.includes(x.g || '?'));
    o.n = L.length; o.dist = new Set(L.map((x) => x.w)).size; o.etim = Object.keys(E).length;
    // todo corte está, parte por parte, no texto da etimologia; todo composto é substantivo com gênero, sentido e tabela bruta igual
    L.forEach((x) => { const t = x.et.split('‎').join(''); if (!x.partes.every((q) => t.includes(q))) o.ruins.push('corte fora da etimologia: ' + x.w); const b = bruto(x.w); if (!b || b.g !== x.g || b.pt !== x.pt || !x.pt) o.ruins.push('tabela: ' + x.w); if (/^-|-$/.test(x.a) || /^-|-$/.test(x.b)) o.ruins.push('ponta com hífen: ' + x.w); });
    // a conta de letras, refeita: (1ª parte menos o que perdeu) + ligação + (última parte menos o que perdeu) = a palavra
    const cont = { inteira: 0, fuga: 0, perde: 0, outra: 0 }, pf = {};
    L.forEach((x) => { const c = Z.cpCola(x); cont[c.tipo]++; if (c.tipo === 'outra') return; if (c.fuga) pf[c.fuga] = (pf[c.fuga] || 0) + 1;
      const a = x.a.slice(0, x.a.length - c.perdeu.length), b = x.b.slice(0, x.b.length - c.ultPerdeu.length); if (st(a + c.fuga + b) !== st(x.w)) o.ruins.push('letras: ' + x.w + ' ≠ ' + a + '+' + c.fuga + '+' + b);
      if (c.base + c.fuga + c.cauda !== x.w || c.cabeca !== c.base + c.fuga) o.ruins.push('blocos: ' + x.w); if (c.trema !== (a.toLowerCase() !== c.base.toLowerCase())) o.ruins.push('trema: ' + x.w); });
    o.cola = [cont.inteira, cont.fuga, cont.perde, cont.outra].join('/'); o.pf = Object.keys(pf).sort().map((f) => f + pf[f]).join(' ');
    const P = Z.placarCpCola(); o.P = [P.inteira, P.fuga, P.perde, P.outra, P.escrita, P.naoEscrita.length].join('/'); o.naoEsc = P.naoEscrita.join(','); o.outras = P.outras.join(','); o.trema = P.trema.join(',');
    // dicionário escreve a ligação? contado direto no corte
    o.escr = L.filter((x) => x.partes.length === 3).length;
    // gênero: direto nas tabelas brutas
    const comB = L.filter((x) => bruto(mai(x.b))), igual = comB.filter((x) => bruto(mai(x.b)).g === x.g), G = Z.placarCpGenero();
    o.gen = comB.length + '/' + igual.length; o.G = G.n + '/' + G.ok + '/' + G.outra.join(',') + '/' + G.falhas.map((f) => f.w).join(',') + '/' + G.fora.join(',');
    o.moment = K.CPS.outra.Moment.g + bruto('Moment').g + bruto('Drehmoment').g;
    const g0 = K.NOMC.Atomkern.g; K.NOMC.Atomkern.g = 'f'; Z.cpZera(); const G2 = Z.placarCpGenero(); o.provaG = G2.n + '/' + G2.ok + '/' + G2.falhas.map((f) => f.w).join(','); K.NOMC.Atomkern.g = g0; Z.cpZera();
    // o "s" de ligação e as terminações da fonte: contado com endsWith e startsWith
    const S = Z.placarCpS(), suf = /(tum|ling|ion|tät|heit|keit|schaft|sicht|ung)$/, cs = L.filter((x) => bruto(x.a) && suf.test(x.a) && Z.cpCola(x).tipo !== 'outra');
    o.s = cs.length + '/' + cs.filter((x) => x.w.toLowerCase().startsWith(x.a.toLowerCase() + 's')).length; o.S = S.comSuf + '/' + S.comSufS + '|' + S.fem + '/' + S.femSemS + '|' + S.femComS.join(',') + '|' + S.suf.length; o.sufNota = S.suf.every((s) => K.NOTAS.cp_fugen_suf.includes('-' + s));
    // cortador
    const PK = Z.placarCpCorta(); o.K = [PK.n, PK.acha, PK.so, PK.varios.length, PK.outro.length, PK.nenhum.length].join('/'); o.Kv = PK.varios.join(',') + '|' + PK.outro.join(',') + '|' + PK.nenhum.join(',');
    o.cortes = ['Arbeitszeit', 'Lehrbuch', 'Haustür', 'Taschenbuch', 'Schulbuch', 'Wörterbuch'].map((w) => Z.cpCorta(w).map((c) => c.partes.join('+')).join(';')).join(' | ');
    L.forEach((x) => Z.cpCorta(x.w).forEach((c) => { if (!bruto(c.b) || !x.w.toLowerCase().endsWith(c.b.toLowerCase())) o.ruins.push('cortador, fim: ' + x.w); }));
    const blut = K.NOMP.Blut; delete K.NOMP.Blut; const PK2 = Z.placarCpCorta(); o.provaK = PK2.acha + '/' + PK2.nenhum.join(','); K.NOMP.Blut = blut;
    const cpl = L.filter((x) => bruto(mai(x.b)) && (bruto(x.w).pl || []).length && (bruto(mai(x.b)).pl || []).length), PP = Z.placarCpPlural(); o.pl = cpl.length + '/' + cpl.filter((x) => bruto(x.w).pl.some((P) => bruto(mai(x.b)).pl.some((q) => P.toLowerCase().endsWith(q.toLowerCase())))).length; o.PP = PP.n + '/' + PP.ok + '/' + PP.falhas.join(',') + '/' + PP.semPl.length; o.plPag = (document.body.innerText.match(/Em (\d+) compostos o verbete dá o plural do composto e o da última parte: em (\d+)/) || []).slice(1).join('/'); o.tueren = bruto('Haustür').pl.join(',') + '|' + bruto('Tür').pl.join(',');
    o.arv = Z.cpArvore('Kernkraftwerk') + ' | ' + Z.cpArvore('Wahrscheinlichkeitsrechnung'); o.der = Z.cpDerivados().length; o.derOk = Z.cpDerivados().every((d) => /^-[^-]+$/.test(d.partes[1]));
    o.tipos = ['-s-', 'ver-', '-ung', 'Haus'].map(Z.cpTipo).join(',');
    const t = document.body.innerText; o.pag = [(t.match(/O gênero bate em (\d+)/) || [])[1], (t.match(/Inteiras, sem nada no meio: (\d+) de (\d+)/) || []).slice(1).join('/'), (t.match(/Com um elemento de ligação: (\d+) de/) || [])[1], (t.match(/A primeira parte perde letra: (\d+) de/) || [])[1], (t.match(/acha o corte do verbete em (\d+)/) || [])[1], (t.match(/O banco tem (\d+) compostos/) || [])[1]].join('|');
    o.linhas = document.querySelectorAll('h3 + table.tb tbody tr, h3 + p + table.tb tbody tr').length; o.exs = document.querySelectorAll('.ex').length;
    o.labs = ['lab-desmonta', 'lab-onde', 'lab-genero', 'lab-liga', 'lab-cortador', 'lab-monta', 'lab-familia'].filter((i) => document.getElementById(i) && document.getElementById(i).children.length > 1).length;
    o.cred = (document.querySelector('.cred-linha') || {}).textContent || ''; o.fontes = document.querySelectorAll('blockquote [lang=en]').length; o.rec = /Donaudampfschiffahrtsgesellschaft/.test(t); o.semProva = /nenhuma questão real/.test(t);
    return o; });
  ok(n.n === 99 && n.dist === 99 && n.ruins.length === 0, `${C}: ${n.n} compostos diferentes (de ${n.etim} cortes lidos); todo corte está na etimologia do verbete, começa e termina em palavra, e gênero e sentido batem com a tabela bruta; a conta de letras fecha em todos; o fim de todo corte do cortador é substantivo do banco e fim da palavra` + (n.ruins.length ? ' → ' + n.ruins.slice(0, 6).join(' ; ') : ''));
  ok(n.cola === '59/33/6/1' && n.P === '59/33/6/1/28/5' && n.pf === 'e1 en1 er3 es2 n12 s14' && n.escr === 28 && n.outras === 'Durchmesser' && n.trema === 'Wörterbuch', `${C}: como colou (inteira/ligação/perde/não fecha) = ${n.cola}; ligações: ${n.pf}; o dicionário escreve a ligação em ${n.escr} cortes (contado no teste) e não em 5 (${n.naoEsc}); não fecha: ${n.outras}; trema: ${n.trema}`);
  ok(n.gen === '97/94' && n.G === '97/95/Drehmoment/Dreieck,Viereck/Durchmesser,Jahrhundert' && n.moment === 'nmn', `${C}: gênero = o da última parte: nas tabelas brutas ${n.gen}; a medida do site ${n.G} (Drehmoment pela segunda entrada, neutra, do verbete de Moment)`);
  ok(n.provaG === '97/94/Atomkern,Dreieck,Viereck', `${C}: prova: com o gênero de Atomkern trocado, a medida acusa (${n.provaG})`);
  ok(n.s === '12/12' && n.S === '12/12|30/28|Arbeitsplatz,Arbeitszeit|9' && n.sufNota, `${C}: terminações da fonte e o -s-: contado no teste ${n.s}; medida do site ${n.S}; as 9 terminações estão na frase da fonte`);
  ok(n.K === '99/94/89/5/3/2' && n.Kv === 'Bildschirm,Drehimpuls,Drehmoment,Lehrbuch,Rathaus|Dreieck,Durchmesser,Viereck|Jahrhundert,Wörterbuch', `${C}: cortador (n/acha/único/vários/outro/nenhum) = ${n.K}`);
  ok(n.cortes === 'Arbeit+-s-+Zeit | Lehre+Buch;lehren+Buch | Haus+Tür | Tasche+-n-+Buch | Schule+Buch | ' && /^9[0-3]\/.*Blutdruck/.test(n.provaK), `${C}: cortes do cortador: ${n.cortes}; prova: sem a palavra Blut no banco, a medida acusa (${n.provaK})`);
  ok(n.arv === 'Kern + (Kraft + Werk) | (wahrscheinlich + -keit) + -s- + (rechnen + -ung)' && n.der === 36 && n.derOk && n.tipos === 'fuga,pre,suf,pal', `${C}: corte em camadas: ${n.arv}; ${n.der} derivados (palavra + sufixo); tipos de pedaço pelos hifens`);
  ok(n.pl === '88/85' && n.PP === '88/85/Blutdruck,Dreieck,Viereck/9' && n.plPag === '88/85' && n.tueren === 'Haustüren|Türen', `${C}: plural: nas tabelas brutas, o plural do composto termina no da última parte em ${n.pl}; medida do site ${n.PP}; a página escreve ${n.plPag}`);
  ok(n.pag === '95|59/99|33|6|94|99', `${C}: a página escreve as mesmas medidas (${n.pag})`);
  ok(n.linhas === 99 && n.exs === 16 && n.labs === 7 && /CC BY-SA 4\.0/.test(n.cred) && !/Tatoeba/.test(n.cred) && n.fontes === 8 && n.rec && n.semProva, `${C}: tabela com ${n.linhas} linhas, 16 exercícios, 7 laboratórios, ${n.fontes} frases da fonte citadas em inglês, linha de crédito sem Tatoeba, a palavra-recorde da fonte no chefão e o aviso de que não há questão real`);

  // desmontar: escolha de verdade no seletor; ouvir sem voz só avisa
  await p.evaluate(() => document.getElementById('lab-desmonta').scrollIntoView()); await p.selectOption('#lab-desmonta [data-v=sel]', 'Arbeitszeit');
  const d1 = await p.evaluate(() => { const U = SIM.deCpDesmonta._ult, e = U.est(), bl = [...document.querySelectorAll('#lab-desmonta [data-v=pal] span[lang=de]')].map((s) => s.textContent); U.poe('Taschenbuch'); const e2 = U.est(); U.poe('Durchmesser'); const e3 = U.est(); const a = []; for (const s of [5, 5, 9]) { U.semente(s); a.push(U.est().w); } return { e, bl, e2, e3, a, n: U.lista().length }; });
  ok(d1.e.w === 'Arbeitszeit' && d1.bl.join('|') === 'Arbeit|s|zeit' && /die Arbeit \(substantivo\): trabalho/.test(d1.e.pal) && /feminino/.test(d1.e.lt) && /ligação -s-/.test(d1.e.st) && /não escreve a ligação/.test(d1.e2.st) && /ligação -n-/.test(d1.e2.st) && /não fecham/.test(d1.e3.st) && d1.a[0] === d1.a[1] && d1.n === 99, `${C}: desmontar: Arbeitszeit em três blocos (${d1.bl.join(' | ')}), com o sentido de cada parte; em Taschenbuch a tela diz que o verbete não escreve a ligação; em Durchmesser, que as letras não fecham; mesma semente, mesma palavra`);
  await p.click('#lab-desmonta [data-v=ouvir]'); const sv = await p.evaluate(() => document.querySelector('#lab-desmonta [data-v=semvoz]').textContent); ok(/voz/i.test(sv), `${C}: desmontar: sem voz alemã, o botão ouvir só avisa`);

  // onde corta: clique de verdade na letra
  await p.evaluate(() => { SIM.deCpOnde._ult.semente(1); SIM.deCpOnde._ult.poe('Haustür'); document.getElementById('lab-onde').scrollIntoView(); });
  await p.click('#lab-onde [data-i="2"]'); const o1 = await p.evaluate(() => SIM.deCpOnde._ult.est()); await p.evaluate(() => SIM.deCpOnde._ult.poe('Haustür')); await p.click('#lab-onde [data-i="4"]');
  const o2 = await p.evaluate(() => { const U = SIM.deCpOnde._ult, a = U.est(), r = []; U.lista().forEach((x) => { U.poe(x.w); const e = U.est(); if (!x.w.slice(e.alvo).toLowerCase().startsWith(x.b.slice(0, 3).toLowerCase()) || e.letras !== x.w.length) r.push(x.w); U.clica(e.alvo); if (U.est().res !== e.alvo) r.push('clique ' + x.w); }); return { a, r, n: U.lista().length }; });
  ok(o1.res === 2 && o1.certos === 0 && o1.feitos === 1 && o2.a.res === 4 && o2.a.certos === 1 && /Haus \+ Tür/.test(o2.a.lt) && o2.r.length === 0 && o2.n === 98, `${C}: onde corta: em Haustür a letra 3 é recusada e a letra 5 (o T) é aceita; nos ${o2.n} compostos o alvo é a primeira letra da última parte` + (o2.r.length ? ' → ' + o2.r.join(',') : ''));

  // gênero: clique de verdade
  await p.evaluate(() => { SIM.deCpGenero._ult.semente(1); SIM.deCpGenero._ult.poe('Haustür'); document.getElementById('lab-genero').scrollIntoView(); }); const g0 = await p.evaluate(() => SIM.deCpGenero._ult.est());
  await p.click('#lab-genero [data-g="n"]'); const g1 = await p.evaluate(() => SIM.deCpGenero._ult.est()); await p.evaluate(() => SIM.deCpGenero._ult.poe('Haustür')); await p.click('#lab-genero [data-g="f"]');
  const g2 = await p.evaluate(() => { const U = SIM.deCpGenero._ult, a = U.est(); U.poe('Dreieck'); U.responde('n'); const b = U.est(); U.poe('Drehmoment'); U.responde('n'); const d = U.est(); let c = 0; U.lista().forEach((x) => { U.poe(x.w); U.responde(U.est().gb); if (U.est().res === U.est().g) c++; }); return { a, b, c, d, n: U.lista().length }; });
  ok(/das Haus \+ die Tür = ___ Haustür/.test(g0.pal) && g1.res === 'n' && g1.certos === 0 && /die Haustür/.test(g1.pal) && g2.a.certos === 1 && /A primeira parte \(das Haus\) não conta/.test(g2.a.st) && /não fecha com o corte/.test(g2.b.st) && /duas entradas/.test(g2.d.st) && g2.n === 97, `${C}: gênero: "das Haus + die Tür = ___ Haustür"; das é recusado, die é aceito, e a tela diz que a primeira parte não conta; em Dreieck a tela diz que a regra não fecha com o corte do verbete, e em Drehmoment, que o verbete de Moment tem duas entradas`);
  ok(g2.c === g2.n - 3, `${C}: gênero: respondendo sempre o gênero da última parte acerta ${g2.c} de ${g2.n} (erram só Drehmoment, Dreieck e Viereck)`);

  // ligação: cliques de verdade
  const lg = async (w, k) => { await p.evaluate((w) => { SIM.deCpLiga._ult.poe(w); document.getElementById('lab-liga').scrollIntoView(); }, w); await p.click(`#lab-liga [data-k="${k}"]`); return p.evaluate(() => SIM.deCpLiga._ult.est()); };
  await p.evaluate(() => SIM.deCpLiga._ult.semente(1)); const l1 = await lg('Arbeitszeit', 's'), l2 = await lg('Schulbuch', 'perde'), l3 = await lg('Haustür', ''), l4 = await lg('Kindergarten', 'n');
  const l5 = await p.evaluate(() => { const U = SIM.deCpLiga._ult, r = []; U.lista().forEach((x) => { U.poe(x.w); const k = U.certa(), c = SIM.de.cpCola(x); if ((k === 'perde') !== (!c.fuga && !!c.perdeu) || (k !== 'perde' && k !== c.fuga)) r.push(x.w); }); return { r, n: U.lista().length, bts: document.querySelectorAll('#lab-liga [data-k]').length }; });
  ok(l1.res === 's' && l1.certa === 's' && l2.certa === 'perde' && l2.res === 'perde' && l3.certa === '' && l3.res === '' && l3.certos === 3 && l4.certa === 'er' && l4.certos === 3 && /não se deduz/.test(l4.st) && l5.r.length === 0 && l5.bts === 8, `${C}: ligação: Arbeitszeit → -s-, Schulbuch → perde letra, Haustür → nada (os três aceitos); em Kindergarten, -n- é recusado (é -er-) e a tela lembra que a ligação não se deduz; gabarito coerente nos ${l5.n} compostos`);

  // cortador: digitação de verdade, palavra de fora do banco e texto malicioso
  await p.evaluate(() => document.getElementById('lab-cortador').scrollIntoView()); await p.click('#lab-cortador [data-v=inp]'); await p.keyboard.type('Lehrbuch'); await p.keyboard.press('Enter'); const k1 = await p.evaluate(() => SIM.deCpCortador._ult.est());
  await p.fill('#lab-cortador [data-v=inp]', 'Hausbuch'); await p.click('#lab-cortador [data-v=vai]'); const k2 = await p.evaluate(() => SIM.deCpCortador._ult.est());
  await p.fill('#lab-cortador [data-v=inp]', '<img src=x onerror="window.__xss=1">Zeit'); await p.click('#lab-cortador [data-v=vai]'); const k3 = await p.evaluate(() => ({ e: SIM.deCpCortador._ult.est(), img: document.querySelectorAll('#lab-cortador img').length, x: window.__xss || 0 }));
  await p.fill('#lab-cortador [data-v=inp]', 'Qwrtzpx'); await p.keyboard.press('Enter'); const k4 = await p.evaluate(() => SIM.deCpCortador._ult.est());
  ok(k1.cortes.join(';') === 'Lehre+Buch;lehren+Buch' && /igual ao dicionário/.test(k1.pal) && /diferente do dicionário/.test(k1.pal) && /94 de 99/.test(k1.lt) && k2.cortes.join(';') === 'Haus+Buch' && /não está no banco de compostos/.test(k2.st) && /não afirma/.test(k2.st) && !/dicionário: /.test(k2.pal), `${C}: cortador: Lehrbuch digitado dá dois cortes, um igual e um diferente do dicionário; "Hausbuch", que não está no banco, dá Haus + Buch e a tela diz que o site não afirma qual é o certo`);
  ok(k3.img === 0 && k3.x === 0 && !/[<>"=]/.test(k3.e.w) && /não achou nenhum corte/.test(k4.pal), `${C}: cortador: texto com tag não vira HTML (fica "${k3.e.w}"); palavra sem corte recebe o aviso`);

  // montar: digitação de verdade, a maiúscula conta
  await p.evaluate(() => { SIM.deCpMonta._ult.semente(1); SIM.deCpMonta._ult.poe('Arbeitszeit'); document.getElementById('lab-monta').scrollIntoView(); }); const m0 = await p.evaluate(() => SIM.deCpMonta._ult.est());
  await p.fill('#lab-monta [data-v=inp]', 'Arbeitzeit'); await p.click('#lab-monta [data-v=conf]'); const m1 = await p.evaluate(() => SIM.deCpMonta._ult.est());
  await p.evaluate(() => SIM.deCpMonta._ult.poe('Arbeitszeit')); await p.click('#lab-monta [data-v=dica]'); const m15 = await p.evaluate(() => SIM.deCpMonta._ult.est()); await p.click('#lab-monta [data-v=inp]'); await p.keyboard.type('Arbeitszeit'); await p.keyboard.press('Enter');
  const m2 = await p.evaluate(() => { const U = SIM.deCpMonta._ult, a = U.est(), r = []; U.poe('Haustür'); U.digita('haustür'); U.confere(); const b = U.est(); U.lista().forEach((x) => { U.poe(x.w); U.digita(x.w); U.confere(); if (!U.est().res) r.push(x.w); }); return { a, b, r, n: U.lista().length }; });
  ok(/Arbeit \+ Zeit/.test(m0.pal) && !m0.pal.includes('Arbeitszeit') && m1.res === false && /Arbeitszeit/.test(m1.st) && /ligação -s-/.test(m15.pal) && m2.a.res === true && m2.b.res === false && m2.r.length === 0, `${C}: montar: a tela mostra "Arbeit + Zeit" sem o composto; "Arbeitzeit" (sem a ligação) é recusado; a dica mostra a ligação; "Arbeitszeit" digitado é aceito; "haustür" sem maiúscula é recusado; os ${m2.n} compostos aceitam a palavra do dicionário`);

  // famílias
  await p.evaluate(() => document.getElementById('lab-familia').scrollIntoView()); await p.selectOption('#lab-familia [data-v=g]', 'Kraft'); const f0 = await p.evaluate(() => SIM.deCpFamilia._ult.est()); await p.click('#lab-familia [data-v=esc]');
  const f1 = await p.evaluate(() => { const U = SIM.deCpFamilia._ult, a = U.est().vistas; U.revela(0); const b = U.est().vistas, r = []; U.esconde(); U.familias().forEach((g) => { U.poe(g.p, 0); const e = U.est(); for (let pg = 0; pg < e.mapa.paginas; pg++) { U.poe(g.p, pg); const x = U.est(); if (!x.folhas || x.folhas > 8) r.push(g.p + pg); x.mapa.ramos.forEach((rm) => { if (rm.folhas[0].forma.length > 16 || rm.nome.length > 20) r.push(rm.folhas[0].forma + '/' + rm.nome); }); } g.itens.forEach((x) => { if (![x.a.toLowerCase(), x.b.toLowerCase()].includes(g.p.toLowerCase())) r.push(g.p + '∌' + x.w); }); }); return { a, b, r, n: U.familias().length, nomes: U.familias().map((g) => g.p + g.itens.length).join(' ') }; });
  ok(f0.p === 'Kraft' && /Schwerkraft/.test(f0.st) && /Kraftwerk/.test(f0.st) && f1.a === 0 && f1.b === 1 && f1.r.length === 0 && f1.n >= 10, `${C}: famílias: ${f1.n} palavras em 3 ou mais compostos (${f1.nomes}); Kraft aparece no fim (Schwerkraft) e na frente (Kraftwerk); todo composto da família contém a palavra no corte; "esconder e lembrar" esconde tudo e o clique revela uma folha` + (f1.r.length ? ' → ' + f1.r.join(',') : ''));
};
