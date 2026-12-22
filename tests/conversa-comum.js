// Teste comum da aba Conversação do alemão e do sânscrito (chamado por tests/tconversade.js e tests/tconversasa.js).
// Mesmo jeito do tests/tconversa.js (russo) e do tconversaja.js: voz e reconhecimento de voz FALSOS; as respostas certas são
// montadas AQUI, a partir das palavras-chave da ordem sorteada, e as erradas trocam a palavra pela da ordem contrária.
// Prova: com --estraga, a leitura das respostas passa a aceitar tudo, e o teste tem de acusar.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
module.exports = async function (C) {
  const ESTRAGA = process.argv.includes('--estraga');
  const b = await chromium.launch(), erros = []; let falhas = 0;
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const nova = async (opc) => { opc = opc || {}; const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => erros.push(e.message));
    await p.addInitScript(([vozL, semVoz]) => {
      window.__fala = []; window.__rec = [];
      const voz = (name, lang) => ({ name, lang, localService: true, default: false, voiceURI: name });
      const vs = [voz('Português falso', 'pt-BR'), voz('English fake', 'en-US'), voz('Hindi falso', 'hi-IN'), voz('Holandesa chamada Deutsch', 'nl-NL')]; if (!semVoz) vs.unshift(voz('Voz falsa da língua', vozL));
      const ss = { getVoices: () => vs, speak: (u) => { window.__fala.push({ t: u.text, lang: u.lang || (u.voice && u.voice.lang) }); }, cancel() {}, addEventListener() {}, removeEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      window.SpeechRecognition = window.webkitSpeechRecognition = function () { const r = this; window.__rec.push(r); r.start = () => { r.ligado = true; }; r.stop = () => { r.ligado = false; r.onend && r.onend(); }; r.abort = r.stop; };
    }, [C.vozLang, !!opc.semVoz]);
    if (opc.chaves) await p.addInitScript((ch) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !sessionStorage.getItem('semeado')) { sessionStorage.setItem('semeado', '1'); localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jap:tutorial', JSON.stringify('nunca')); localStorage.setItem('jarvis:tutorial-maisa', 'nunca'); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); } }, { once: true }), opc.chaves);
    else await require('./adm')(p);
    return p; };
  const G = C.global, A = C.avalia;
  let p = await nova();
  if (ESTRAGA) await p.addInitScript((A) => { setInterval(() => { if (window.SIM && SIM[A]) SIM[A] = () => 'ok'; }, 5); }, A);
  await p.goto(base + '#/' + C.rota); await p.waitForSelector('.cv-cartao'); await p.waitForTimeout(300);
  const t0 = await p.evaluate(() => ({ n: document.querySelectorAll('.cv-cartao').length, jv: document.querySelector('.cv-jv p').textContent, fala: window.__fala.slice(), abas: [...document.querySelectorAll('.topo a, .abas a, nav a')].map((x) => x.textContent).join('|'), w: document.documentElement.scrollWidth, sub: document.querySelector('.cv-cab p').textContent }));
  ok(t0.n === 3 && /conversa 1, 2 ou 3/.test(t0.jv) && new RegExp(C.nome).test(t0.sub), `a tela começa com o Jarvis perguntando "conversa 1, 2 ou 3", três cartões e "você responde em ${C.nome}"`, JSON.stringify(t0));
  ok(t0.fala.some((f) => /^pt/.test(f.lang) && /conversa 1, 2 ou 3/.test(f.t)), 'a pergunta do Jarvis é falada com a voz em PORTUGUÊS', JSON.stringify(t0.fala));
  ok(/Conversação/.test(t0.abas) && t0.w <= 1280, `a aba Conversação aparece no topo e a página cabe em 1280 px`, JSON.stringify(t0));

  // dados: toda fala é frase do Tatoeba com autor, licença e tradução do site; os arquivos da tela não trazem palavras da língua
  const d = await p.evaluate(([D, campo]) => { D = SIM[D]; const ids = new Set(); const poe = (pt) => (typeof pt === 'string' ? ids.add(pt) : Object.values(pt.v).forEach((i) => ids.add(i))); D.cenas.forEach((c) => { c.passos.forEach((x) => x.fala.forEach(poe)); c.fim.forEach(poe); }); D.naoEntendi.forEach((i) => ids.add(i));
    return { faltam: [...ids].filter((i) => { const f = D.frases[i]; return !f || !f.autor || !/CC/.test(f.lic) || !f.pt || !f[campo] || !f.en; }), n: ids.size, cenas: D.cenas.map((c) => c.id + ':' + c.passos.length) }; }, [C.dados, C.campo]);
  ok(d.faltam.length === 0 && d.n >= 12, `as ${d.n} falas usadas são frases do Tatoeba com autor, licença, inglês da fonte e tradução do site (cenas ${d.cenas.join(', ')})`, JSON.stringify(d));
  for (const f of C.arquivos) {
    const src = fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    ok(!C.letras.test(src) && !/[\u0400-\u04ff\u3040-\u30ff]/.test(src), f + ': o arquivo não traz palavra da língua (tudo vem dos dados gerados)');
    ok(!/\beval\s*\(|new Function/.test(src), f + ': sem eval e sem new Function');
  }
  const nt = await p.evaluate(([D, N]) => { const T = SIM[D].normTeste, l = Array.isArray(T) ? T : Object.entries(T); return { dif: l.filter(([a, n]) => SIM[N](a) !== n).map(([a, n]) => [a, n, SIM[N](a)]), n: l.length }; }, [C.dados, C.norm]);
  ok(nt.dif.length === 0 && nt.n >= 6, `a normalização do site dá o mesmo que a do gerador nos ${nt.n} exemplos`, JSON.stringify(nt));
  const av = await p.evaluate(C.casosAvalia, A);
  ok(av.got === av.esperado, 'leitura das respostas, direto na função: ' + av.desc, JSON.stringify(av));

  // as três conversas, em várias sementes: certa anda, contrária fica ("ordem não cumprida"), sem sentido = "não entendi"
  let andou = 0, contras = 0, nadas = 0, fins = 0, probs = [], cenarios = new Set(), ordens = new Set();
  const ids = await p.evaluate((D) => SIM[D].cenas.map((c) => c.id), C.dados);
  await p.evaluate(([pre]) => localStorage.setItem(pre + ':conversa', JSON.stringify({ nivel: 'medio', voz: true, furi: true })), [C.pre]);
  for (const id of ids) for (let s = 1; s <= 8; s++) {
    await p.evaluate(([G, id, s]) => { window[G].abre(id, s); window[G].comeca(); }, [G, id, s]);
    let k = 0;
    while (k++ < 10) {
      const e = await p.evaluate((G) => window[G].estado(), G); if (e.tela !== 'cena') break; cenarios.add(e.cenario); ordens.add(JSON.stringify(e.ordem[C.campoOrdem]));
      const o = e.ordem, certa = o.aceita.map((g) => g[0].replace(/\*/g, '')).join(' ');
      if (o.contra.length) { const errada = o.contra[0][0].replace(/\*/g, ''); const r = await p.evaluate(([G, t]) => window[G].responde(t), [G, errada]); if (r === 'contra') contras++; else probs.push(['contra', id, s, errada, r]); }
      if (k === 1) { const r = await p.evaluate(([G, t]) => window[G].responde(t), [G, C.semSentido]); if (r === 'nada') nadas++; else probs.push(['nada', id, s, r]); }
      const r = await p.evaluate(([G, t]) => window[G].responde(t), [G, certa]); if (r === 'ok') andou++; else probs.push(['ok', id, s, certa, r]);
    }
    const st = await p.evaluate((G) => window[G].estado(), G);
    if (st.tela === 'perguntas') { for (let i = 0; i < st.certas.length; i++) await p.evaluate(([G, i, v]) => window[G].pergunta(i, v), [G, i, st.certas[i]]); fins++; }
    else probs.push(['fim', id, s, st.tela]);
  }
  ok(probs.length === 0 && andou > 60 && contras > 10 && nadas === ids.length * 8 && fins === ids.length * 8, `as 3 conversas em 8 sementes: ${andou} respostas certas andaram, ${contras} contrárias ficaram como "ordem não cumprida", ${nadas} sem sentido deram "não entendi", ${fins} chegaram ao fim`, JSON.stringify(probs.slice(0, 6)));
  ok(cenarios.size === 9 && ordens.size >= 8, `os cenários sorteados cobrem as 9 versões (${[...cenarios].join(' ')}) e as ordens mudam (${ordens.size} diferentes)`, JSON.stringify([...cenarios]));
  const marc = await p.evaluate((pre) => ({ f: JSON.parse(localStorage.getItem(pre + ':conversa-feitas') || '{}'), n: JSON.parse(localStorage.getItem(pre + ':conversa-naoentendi') || '[]').length }), C.pre);
  ok(ids.every((id) => marc.f[id] && marc.f[id].medio && marc.f[id].medio.a === marc.f[id].medio.t) && marc.n > 0, `cada conversa ficou marcada como concluída no nível médio, com todas as perguntas certas, e as respostas não entendidas foram guardadas (${marc.n})`, JSON.stringify(marc));

  // tela de uma conversa: ordem na língua, níveis, teclado, pergunta errada
  await p.evaluate(([G, pre, id]) => { localStorage.setItem(pre + ':conversa', JSON.stringify({ nivel: 'facil', voz: true, furi: true })); window[G].abre(id, 3); window[G].comeca(); }, [G, C.pre, ids[0]]);
  await p.waitForSelector('.cv-ordem');
  const tela = await p.evaluate(() => ({ ord: document.querySelector('.cv-ord').textContent, pt: document.querySelector('.cv-ordpt').textContent, ptH: document.querySelector('.cv-ordpt').hidden, tr: document.querySelectorAll('.cv-m.npc .cv-tr').length, npc: document.querySelectorAll('.cv-m.npc').length, dica: !!document.querySelector('[data-o=dica]'), tec: !!document.querySelector('[data-o=tec]'), mic: (document.querySelector('[data-o=mic]') || {}).textContent }));
  ok(C.letrasOrdem.test(tela.ord) && !tela.ptH && tela.pt.length > 5 && tela.dica && tela.tec && new RegExp(C.nome).test(tela.mic || '') && tela.tr === tela.npc, `nível fácil: a ordem aparece em ${C.nome} com a tradução, as falas com tradução, e há "dica", teclado e microfone`, JSON.stringify(tela));
  await p.click('[data-o=tec]'); const antes = await p.evaluate(() => document.querySelector('.cv-resp input').value);
  await p.locator(C.teclaSel).first().click(); const depois = await p.evaluate(() => document.querySelector('.cv-resp input').value);
  ok(depois.length > antes.length, 'o teclado da tela escreve no campo de resposta', JSON.stringify([antes, depois]));
  if (C.extraTela) await C.extraTela(p, ok);
  // microfone falso: o reconhecimento é pedido na língua certa e a frase reconhecida vira resposta
  await p.evaluate(() => { document.querySelector('.cv-resp input').value = ''; }); await p.click('[data-o=mic]');
  const rec = await p.evaluate(() => { const r = window.__rec[window.__rec.length - 1]; return { lang: r.lang, ligado: r.ligado }; });
  ok(rec.lang === C.sr && rec.ligado, `o microfone pede ao navegador o reconhecimento em ${C.sr}`, JSON.stringify(rec));
  await p.evaluate(([G, sem]) => { const r = window.__rec[window.__rec.length - 1]; r.onresult({ results: [[{ transcript: sem }]] }); r.onend(); }, [G, C.semSentido]);
  const ultima = await p.evaluate(() => { const m = [...document.querySelectorAll('.cv-m.eu')].pop(); return m && m.textContent; });
  ok(ultima === C.semSentido, 'a frase reconhecida pelo microfone aparece como resposta e é lida', ultima);

  // voz: a fala vai para a voz da língua; sem ela, nunca para outra voz, e o texto aparece no difícil
  await p.evaluate(([G, id]) => { window.__fala = []; window[G].abre(id, 4); window[G].comeca(); }, [G, ids[1]]);
  const vz = await p.evaluate(() => window.__fala.filter((f) => !/^pt/.test(f.lang || '')));
  ok(vz.length > 0 && vz.every((f) => new RegExp('^' + C.vozLang.slice(0, 2)).test(f.lang)), `as falas do personagem vão para a voz ${C.vozNome} (${vz.length})`, JSON.stringify(vz.slice(0, 2)));
  const p2 = await nova({ semVoz: true });
  await p2.goto(base + '#/' + C.rota); await p2.waitForSelector('.cv-cartao');
  await p2.evaluate(([G, pre, id]) => { localStorage.setItem(pre + ':conversa', JSON.stringify({ nivel: 'dificil', voz: true })); window[G].abre(id, 2); window[G].comeca(); }, [G, C.pre, ids[1]]);
  await p2.waitForSelector('.cv-ordem');
  const sv = await p2.evaluate(() => ({ ling: window.__fala.filter((f) => !/^pt/.test(f.lang || '')), av: [...document.querySelectorAll('.cv-aviso')].map((x) => x.textContent).join(), so: document.querySelectorAll('.cv-m .cv-so').length, txt: document.querySelectorAll('.cv-m.npc span').length }));
  ok(sv.ling.length === 0 && /não tem voz/.test(sv.av) && sv.so === 0 && sv.txt > 0, `sem voz ${C.vozNome} no navegador, nada vai para outra voz (nem a holandesa chamada "Deutsch"), há aviso e, mesmo no difícil, a fala aparece escrita`, JSON.stringify(sv));

  // modo Ultimate: "modo conversação" → idioma → entra
  await p.goto(base + '#/home'); await p.waitForTimeout(400);
  const ul = await p.evaluate((idi) => { window.JARVIS._ultVar = 0; const U = window.JARVIS.ultimate; return [U.comando('modo conversação', { digitado: true }), U.comando(idi, { digitado: true })]; }, C.dizIdioma);
  ok(ul[0].acao === 'conversa:pergunta' && ul[1].acao === 'conversa:' + C.idUlt, `no Ultimate, "modo conversação" pergunta o idioma e "${C.dizIdioma}" entra`, JSON.stringify(ul));
  await p.waitForFunction((r) => location.hash === '#/' + r, C.rota, { timeout: 4000 }).catch(() => {}); await p.waitForSelector('.cv-jv', { timeout: 4000 }).catch(() => {});
  const ent = await p.evaluate(() => ({ h: location.hash, jv: document.querySelector('.cv-jv p') && document.querySelector('.cv-jv p').textContent }));
  ok(ent.h === '#/' + C.rota && new RegExp('Modo conversação em ' + C.nome).test(ent.jv || ''), `o site vai para a Conversação, que abre dizendo "Modo conversação em ${C.nome}"`, JSON.stringify(ent));

  // acesso: o visitante não abre; quem só tem o russo não abre; o código da língua abre
  const p3 = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p3.goto(base + '#/' + C.rota); await p3.waitForTimeout(500);
  ok(await p3.evaluate((G) => !document.querySelector('.cv') && !window[G], G), 'o visitante não abre a Conversação');
  const p4 = await nova({ chaves: ['idiomas'] }); await p4.goto(base + '#/' + C.rota); await p4.waitForTimeout(700);
  ok(await p4.evaluate((G) => !document.querySelector('.cv-cartao') && !window[G], G), 'quem só tem o código do russo não abre esta Conversação');
  const p5 = await nova({ chaves: [C.chave] }); await p5.goto(base + '#/' + C.rota); await p5.waitForTimeout(700);
  ok(await p5.evaluate((G) => !!document.querySelector('.cv-cartao') && !!window[G], G), `quem tem o código "${C.chave}" abre a Conversação`);

  ok(erros.length === 0, 'sem erro de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nTUDO OK'); process.exit(falhas ? 1 : 0);
};
