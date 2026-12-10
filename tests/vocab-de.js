// Conferência comum dos temas de vocabulário do alemão (DL04 física, DL05 matemática), chamada por tests/de/DL0x.js.
// cfg = { cod, chave ("VOCF" | "VOCM"), n, subs, gen "m/f/n", verbos, rot, partes, decide, ok, ung (palavras em -ung), cortes: [[palavra, "a+b"]], semCorte: [palavras], grupos }
// Por outro caminho: gênero, plural e particípio de cada termo são comparados com as tabelas brutas (SIM.DE.NOML, NOM, PAL, VERB…);
// as palavras em -ung são contadas com endsWith, sem a função do site; e a medida é provada (gênero trocado → ela acusa).
module.exports = async (p, ok, cfg) => {
  const C = cfg.cod;
  const n = await p.evaluate((cfg) => { const Z = SIM.de, K = SIM.DE, L = K[cfg.chave], out = { ruins: [] };
    out.n = L.length; out.dist = new Set(L.map((x) => x.w)).size; out.semDado = L.filter((x) => !x.pt || !x.en || !x.grupo || !/^https:\/\/en\.wiktionary\.org\/wiki\//.test(x.url) || (x.cl === 'substantivo' && !'mfn'.includes(x.g))).map((x) => x.w);
    const bruto = (re, w) => Object.keys(K).filter((k) => re.test(k)).map((k) => K[k][w]).find(Boolean);
    let conf = 0; L.forEach((x) => { if (x.cl === 'substantivo') { const b = bruto(/^(PAL|NOM\d*|NOML)$/, x.w); if (!b) return out.ruins.push(x.w + ' sem tabela'); conf++; if (b.g !== x.g || JSON.stringify(b.pl || []) !== JSON.stringify(x.pl || [])) out.ruins.push(x.w + ' gênero ou plural diferente da tabela'); }
      if (x.cl === 'verbo') { const b = bruto(/^(VERB\d*|VERBL)$/, x.w); if (!b) return out.ruins.push(x.w + ' sem tabela'); conf++; if (JSON.stringify(b.part2) !== JSON.stringify(x.part2) || JSON.stringify(b.pres[2]) !== JSON.stringify(x.er)) out.ruins.push(x.w + ' particípio ou 3ª pessoa diferente da tabela'); } });
    out.conf = conf; const P = Z.placarVoc(L); out.P = [P.subs, P.gen.m + '/' + P.gen.f + '/' + P.gen.n, P.verbos, P.rot, P.partes, P.decide, P.ok, P.erros.join(',')].join('|');
    const ung = L.filter((x) => x.cl === 'substantivo' && x.w.endsWith('ung')); out.ung = ung.length + '/' + ung.filter((x) => x.g === 'f').length + '/' + (P.por.ung ? P.por.ung.n + ':' + P.por.ung.ok : '');
    const g0 = ung[0].g; ung[0].g = 'm'; const P2 = Z.placarVoc(L); out.prova = P2.decide + '/' + P2.ok + ':' + P2.erros.join(','); ung[0].g = g0; out.ung0 = ung[0].w;
    cfg.cortes.forEach(([w, c]) => { const x = L.find((y) => y.w === w), q = x && Z.vcPartes(x); if (!q || q.join('+') !== c) out.ruins.push('corte de ' + w + ' → ' + (q ? q.join('+') : 'nenhum')); });
    cfg.semCorte.forEach((w) => { const x = L.find((y) => y.w === w); if (!x || Z.vcPartes(x)) out.ruins.push(w + ' não devia ter corte'); });
    out.cortesEt = L.filter((x) => Z.vcPartes(x)).every((x) => Z.vcPartes(x).every((q) => x.et.split('‎').join('').includes(q)));
    out.grupos = [...new Set(L.map((x) => x.grupo))].length; const t = document.body.innerText;
    out.pag = (t.match(/São (\d+) termos de .*?: (\d+) substantivos \((\d+) masculinos, (\d+) femininos, (\d+) neutros\), (\d+) verbos/) || []).slice(1).join('/') + '|' + (t.match(/Em (\d+) deles a definição usada traz/) || [])[1] + '|' + (t.match(/Em (\d+), a etimologia do verbete corta/) || [])[1] + '|' + (t.match(/cabe em (\d+) dos (\d+) substantivos e acerta o gênero de (\d+)/) || []).slice(1).join('/');
    out.linhas = document.querySelectorAll('h3 + table.tb tbody tr').length; out.tabs = document.querySelectorAll('h3 + table.tb').length;
    out.exs = document.querySelectorAll('.ex').length; out.labs = ['lab-cartoes', 'lab-pares', 'lab-escreve', 'lab-genero', 'lab-mapa'].filter((i) => document.getElementById(i) && document.getElementById(i).children.length > 1).length;
    out.cred = (document.querySelector('.cred-linha') || {}).textContent || ''; out.anki = /Anki/.test(t);
    return out; }, cfg);
  ok(n.n === cfg.n && n.dist === cfg.n && n.semDado.length === 0 && n.grupos === cfg.grupos, `${C}: ${n.n} termos diferentes em ${n.grupos} grupos, todos com tradução, definição da fonte, endereço do verbete e (substantivos) gênero` + (n.semDado.length ? ' → ' + n.semDado.join(',') : ''));
  ok(n.ruins.length === 0 && n.conf === cfg.subs + cfg.verbos && n.cortesEt, `${C}: gênero, plural, 3ª pessoa e particípio dos ${n.conf} substantivos e verbos batem com as tabelas brutas; os cortes escritos no teste aparecem e todo corte está na etimologia` + (n.ruins.length ? ' → ' + n.ruins.slice(0, 6).join(' | ') : ''));
  const esp = [cfg.subs, cfg.gen, cfg.verbos, cfg.rot, cfg.partes, cfg.decide, cfg.ok, ''].join('|');
  ok(n.P === esp, `${C}: medidas da lista (substantivos | m/f/n | verbos | com rótulo | com corte | a terminação decide | acerta | erros) = ${n.P} (esperado ${esp})`);
  ok(n.ung === `${cfg.ung}/${cfg.ung}/${cfg.ung}:${cfg.ung}`, `${C}: as ${cfg.ung} palavras em -ung, contadas no teste, são todas femininas, e a medida do site diz o mesmo (${n.ung})`);
  ok(n.prova === `${cfg.decide}/${cfg.ok - 1}:${n.ung0}`, `${C}: prova: com o gênero de ${n.ung0} trocado, a medida acusa (${n.prova})`);
  const [m, f, nn] = cfg.gen.split('/');
  ok(n.pag === `${cfg.n}/${cfg.subs}/${m}/${f}/${nn}/${cfg.verbos}|${cfg.rot}|${cfg.partes}|${cfg.decide}/${cfg.subs}/${cfg.ok}`, `${C}: a página escreve as mesmas medidas (${n.pag})`);
  ok(n.linhas === cfg.n && n.tabs === cfg.grupos && n.exs === 16 && n.labs === 5 && /CC BY-SA 4\.0/.test(n.cred) && !/Tatoeba/.test(n.cred) && n.anki, `${C}: a lista inteira em ${n.tabs} tabelas (${n.linhas} linhas), 16 exercícios, 5 laboratórios, linha de crédito sem Tatoeba, e a página manda o longo prazo para o Anki`);

  // cartões
  const c1 = await p.evaluate(() => { const U = SIM.deVocCartoes._ult, a = []; for (const s of [3, 3, 8]) { U.semente(s); a.push(U.est().w); } U.semente(3); const e = U.est(); return { a, esc: !e.pal.includes(e.pt) && /\?/.test(e.pal), w: e.w, pt: e.pt }; });
  await p.evaluate(() => document.getElementById('lab-cartoes').scrollIntoView()); await p.click('#lab-cartoes [data-v=ver]'); const c2 = await p.evaluate(() => SIM.deVocCartoes._ult.est());
  await p.click('#lab-cartoes [data-v=sim]'); await p.click('#lab-cartoes [data-v=nao]'); const c3 = await p.evaluate(() => SIM.deVocCartoes._ult.est());
  await p.click('#lab-cartoes [data-v=ver]'); await p.click('#lab-cartoes [data-v=nao]'); const c4 = await p.evaluate((ch) => { const U = SIM.deVocCartoes._ult, e = U.est(), g = SIM.DE[ch][0].grupo; U.grupo(g); const ws = []; for (let i = 0; i < 12; i++) { ws.push(U.est().w); U.prox(); } U.grupo(''); return { e, soGrupo: ws.every((w) => SIM.DE[ch].find((x) => x.w === w).grupo === g) }; }, cfg.chave);
  ok(c1.a[0] === c1.a[1] && c1.a[0] !== c1.a[2] && c1.esc && c2.ver && c2.pal.includes(c1.pt) && /Wiktionary/.test(c2.st) && c3.sabia === 1 && c3.vistos === 1 && c4.e.sabia === 1 && c4.e.vistos === 2 && c4.soGrupo, `${C}: cartões: mesma semente, mesmo termo (${c1.w}); o sentido só aparece ao mostrar; "eu sabia" e "não sabia" só contam depois de mostrar; o filtro de grupo vale`);
  await p.click('#lab-cartoes [data-v=ouvir]'); const sv = await p.evaluate(() => document.querySelector('#lab-cartoes [data-v=semvoz]').textContent); ok(/voz/i.test(sv), `${C}: cartões: sem voz alemã, o botão ouvir só avisa`);

  // pares: cliques de verdade
  const p0 = await p.evaluate(() => { SIM.deVocPares._ult.semente(4); document.getElementById('lab-pares').scrollIntoView(); const e = SIM.deVocPares._ult.est(); return e; });
  const errD = p0.dir.findIndex((w) => w !== p0.esq[0]); await p.click('#lab-pares [data-c="e0"]'); await p.click(`#lab-pares [data-c="d${errD}"]`); const p1 = await p.evaluate(() => SIM.deVocPares._ult.est());
  for (let i = 0; i < p0.esq.length; i++) { await p.click(`#lab-pares [data-c="e${i}"]`); await p.click(`#lab-pares [data-c="d${p0.dir.indexOf(p0.esq[i])}"]`); }
  const p2 = await p.evaluate(() => { const e = SIM.deVocPares._ult.est(); return { e, st: document.querySelector('#lab-pares [data-v=st]').textContent, txt: [...document.querySelectorAll('#lab-pares [data-c^=d]')].map((b) => b.textContent) }; });
  ok(p0.esq.length === 6 && new Set(p2.txt).size === 6 && p1.feitos === 0 && p1.tent === 1 && p1.erro && p2.e.fim && p2.e.tent === 7 && /Fechou os 6 pares em 7/.test(p2.st), `${C}: pares: 6 termos com 6 traduções diferentes; par errado não fecha; os 6 certos fecham em 7 tentativas`);

  // escrever: digitação de verdade, a maiúscula conta
  const e0 = await p.evaluate((ch) => { const U = SIM.deVocEscreve._ult; let s = 1; do { U.semente(s++); } while (SIM.DE[ch].find((x) => x.w === U.est().w).cl !== 'substantivo'); document.getElementById('lab-escreve').scrollIntoView(); return { e: U.est(), s: s - 1 }; }, cfg.chave);
  await p.fill('#lab-escreve [data-v=inp]', e0.e.w.toLowerCase()); await p.click('#lab-escreve [data-v=conf]'); const e1 = await p.evaluate(() => SIM.deVocEscreve._ult.est());
  await p.evaluate((s) => SIM.deVocEscreve._ult.semente(s), e0.s); await p.click('#lab-escreve [data-v=dica]'); const e15 = await p.evaluate(() => SIM.deVocEscreve._ult.est()); await p.click('#lab-escreve [data-v=inp]'); await p.keyboard.type(e0.e.w); await p.keyboard.press('Enter'); const e2 = await p.evaluate(() => SIM.deVocEscreve._ult.est());
  ok(!e0.e.pal.includes(e0.e.w) && e1.res === false && e15.dica === 1 && e15.pal.includes('começa por ' + e0.e.w[0]) && e2.res === true && e2.w === e0.e.w, `${C}: escrever: "${e0.e.w.toLowerCase()}" sem maiúscula é recusado, a dica dá a primeira letra e "${e0.e.w}" digitado é aceito`);
  const e3 = await p.evaluate((ch) => { const U = SIM.deVocEscreve._ult, r = [], vistos = new Set(); U.semente(2); for (let i = 0; i < SIM.DE[ch].length; i++) { const e = U.est(); vistos.add(e.w); U.digita(e.w); U.confere(); if (!U.est().res) r.push(e.w); U.prox(); } return { r, n: vistos.size }; }, cfg.chave);
  ok(e3.r.length === 0 && e3.n === cfg.n, `${C}: escrever: uma volta inteira passa pelos ${e3.n} termos e aceita a palavra do dicionário em todos`);

  // gênero: clique de verdade; a regra aparece ao lado
  const g0 = await p.evaluate(() => { const U = SIM.deVocGenero._ult, w = U.lista().find((x) => x.w.endsWith('ung')).w, sem = U.lista().find((x) => !SIM.de.generoSufixo(x.w)).w; U.semente(1); U.poe(w); document.getElementById('lab-genero').scrollIntoView(); return { w, sem, e: U.est(), n: U.lista().length }; });
  await p.click('#lab-genero [data-g="m"]'); const g1 = await p.evaluate(() => SIM.deVocGenero._ult.est());
  await p.evaluate((w) => SIM.deVocGenero._ult.poe(w), g0.w); await p.click('#lab-genero [data-g="f"]'); const g2 = await p.evaluate((sem) => { const U = SIM.deVocGenero._ult, a = U.est(); U.poe(sem); U.responde(U.est().g); return { a, b: U.est() }; }, g0.sem);
  ok(g0.n === cfg.subs && /___/.test(g0.e.pal) && g1.res === 'm' && g1.certos === 0 && /die /.test(g1.pal) && g2.a.certos === 1 && /-ung/.test(g2.a.st) && /acerta/.test(g2.a.st) && /Nenhuma terminação/.test(g2.b.st), `${C}: gênero: ${g0.n} substantivos; o artigo fica escondido; "der ${g0.w}" é recusado, "die" aceito com a terminação -ung ao lado; em ${g0.sem} a tela diz que nenhuma terminação cabe`);

  // mapa
  const mp = await p.evaluate(() => { const U = SIM.deVocMapaLab._ult, r = []; U.grupos().forEach((g) => { U.poe(g, 0); const e = U.est(); for (let pg = 0; pg < e.mapa.paginas; pg++) { U.poe(g, pg); const x = U.est(); if (!x.folhas || x.folhas > 8 || x.vistas !== x.folhas) r.push(g + pg); x.mapa.ramos.forEach((rm) => { if (rm.folhas[0].forma.length > 15 || rm.nome.length > 17) r.push(rm.folhas[0].forma); }); } }); U.poe(U.grupos()[0], 0); U.esconde(); const a = U.est(); U.revela(0); const b = U.est(); U.esconde(); return { r, a: a.vistas, b: b.vistas, n: U.grupos().length }; });
  ok(mp.r.length === 0 && mp.a === 0 && mp.b === 1 && mp.n === cfg.grupos, `${C}: mapa: todos os grupos e páginas com até 8 folhas de até 15 letras; "esconder e lembrar" esconde tudo e o clique revela uma folha` + (mp.r.length ? ' → ' + mp.r.join(',') : ''));
};
