// Russo, aba Conversação (#/russo-conversa). Rodar: node tests/tconversa.js
// Voz e reconhecimento de voz FALSOS (o navegador de teste não tem nenhum dos dois): o teste confere o que o site manda
// falar e responde como se fosse o microfone. As respostas certas são montadas AQUI, a partir das palavras-chave da
// ordem sorteada, e as erradas trocam a palavra pela da ordem contrária. Prova no fim: com a leitura das respostas
// estragada de propósito (aceitar tudo), o teste acusa.
const { chromium } = require('playwright'); const path = require('path');
const ESTRAGA = process.argv.includes('--estraga');
(async () => {
  const b = await chromium.launch(), erros = []; let falhas = 0;
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const nova = async (extra) => { const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => erros.push(e.message));
    await p.addInitScript(() => {
      window.__fala = []; window.__rec = [];
      const voz = (name, lang) => ({ name, lang, localService: true, default: false, voiceURI: name });
      const vs = [voz('Russa falsa', 'ru-RU'), voz('Português falso', 'pt-BR'), voz('English fake', 'en-US')];
      const ss = { getVoices: () => vs, speak: (u) => { window.__fala.push({ t: u.text, lang: u.lang }); }, cancel() {}, addEventListener() {}, removeEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      window.SpeechRecognition = window.webkitSpeechRecognition = function () { const r = this; window.__rec.push(r); r.start = () => { r.ligado = true; }; r.stop = () => { r.ligado = false; r.onend && r.onend(); }; r.abort = r.stop; };
    });
    if (extra) await p.addInitScript(extra);
    await require('./adm')(p); return p; };
  let p = await nova();
  if (ESTRAGA) await p.addInitScript(() => { const t = setInterval(() => { if (window.SIM && SIM.ruConvAvalia) { SIM.ruConvAvalia = () => 'ok'; } }, 5); });
  await p.goto(base + '#/russo-conversa'); await p.waitForSelector('.cv-cartao'); await p.waitForTimeout(300);
  const t0 = await p.evaluate(() => ({ n: document.querySelectorAll('.cv-cartao').length, jv: document.querySelector('.cv-jv p').textContent, fala: window.__fala.slice(), abas: [...document.querySelectorAll('.topo a, .abas a, nav a')].map((x) => x.textContent).join('|'), w: document.documentElement.scrollWidth, menu: getComputedStyle(document.querySelector('.menu') || document.body).display }));
  ok(t0.n === 3 && /história 1, 2 ou 3/.test(t0.jv), 'a tela começa com o Jarvis perguntando "história 1, 2 ou 3" e três cartões', JSON.stringify(t0));
  ok(t0.fala.some((f) => /^pt/.test(f.lang) && /história 1, 2 ou 3/.test(f.t)), 'a pergunta do Jarvis é falada com a voz em PORTUGUÊS', JSON.stringify(t0.fala));
  ok(/Conversação/.test(t0.abas) && t0.w <= 1280, 'a aba Conversação aparece no topo do Russo e a página cabe em 1280 px', JSON.stringify(t0));

  // dados: toda fala é frase do Tatoeba com autor e licença; nada de palavra russa escrita no arquivo da tela
  const d = await p.evaluate(() => { const D = SIM.RUC, ids = new Set(); D.cenas.forEach((c) => { c.passos.forEach((x) => { const f = x.fala; (Array.isArray(f) ? f : Object.values(f.v).flat()).forEach((i) => ids.add(i)); }); c.fim.forEach((i) => ids.add(i)); }); D.naoEntendi.forEach((i) => ids.add(i));
    return { faltam: [...ids].filter((i) => !D.frases[i] || !D.frases[i].autor || !/CC/.test(D.frases[i].lic) || !D.frases[i].pt), n: ids.size }; });
  ok(d.faltam.length === 0 && d.n > 15, `as ${d.n} falas usadas são frases do Tatoeba com autor, licença e tradução do site`, JSON.stringify(d));
  const fs = require('fs'); const src = fs.readFileSync(path.resolve(__dirname, '..', 'assets/sims/russo/conversa.js'), 'utf8');
  ok(!/[а-яё]/i.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'o arquivo da tela não traz palavra russa (tudo vem dos dados gerados)');
  ok(!/\beval\s*\(|new Function/.test(src), 'sem eval e sem new Function');

  // leitura das respostas, direto na função
  const av = await p.evaluate(() => { const o = { aceita: [['карт*']], nao: ['налич*'], contra: [['налич*']] }, A = SIM.ruConvAvalia;
    return [A(o, 'Картой, пожалуйста'), A(o, 'КАРТОЙ'), A(o, 'наличными'), A(o, 'картой или наличными'), A(o, 'что?'), A(o, ''), A({ aceita: [['метро', 'станци*'], ['где', 'куда']] }, 'Простите, где метро?'), A({ aceita: [['метро'], ['где']] }, 'метро')].join(','); });
  ok(av === 'ok,ok,contra,contra,nada,nada,ok,nada', 'leitura das respostas: cumpriu, maiúsculas, contraria, as duas coisas juntas, nada a ver, vazio, dois grupos e grupo faltando', av);

  // história 1, com semente fixa: café
  const PALAVRA = (w) => w.replace(/\*$/, '');
  const certa = async () => p.evaluate(() => { const o = RUCONV.estado().ordem; return o.aceita.map((g) => g[0].replace(/\*$/, '')).join(' '); });
  const errada = async () => p.evaluate(() => { const o = RUCONV.estado().ordem; return o.contra.length ? o.contra[0][0].replace(/\*$/, '') : null; });
  await p.click('.cv-cartao[data-cena=cafe]'); await p.waitForSelector('[data-o=comeca]');
  const intro = await p.evaluate(() => ({ jv: document.querySelector('.cv-jv p').textContent, fundo: document.querySelector('.cv').dataset.fundo, palco: !!document.querySelector('.cv-palco svg'), fala: window.__fala.slice(-1)[0] }));
  ok(/atendente/.test(intro.jv) && intro.fundo === 'cafe' && intro.palco && /^pt/.test(intro.fala.lang), 'escolher a história 1: o Jarvis explica em português que é o atendente, e o cenário vira o café', JSON.stringify(intro));
  await p.evaluate(() => RUCONV.abre('cafe', 7)); await p.click('[data-o=comeca]'); await p.waitForSelector('.cv-ordem');
  let e = await p.evaluate(() => ({ ord: document.querySelector('.cv-ord').textContent, pt: document.querySelector('.cv-ordpt').hidden, npc: [...document.querySelectorAll('.cv-m.npc span')].map((x) => x.textContent), fala: window.__fala.slice(-1)[0], st: RUCONV.estado() }));
  ok(/[а-я]/i.test(e.ord) && e.pt === true && e.npc.length >= 2, 'a ordem aparece embaixo, EM RUSSO, com a tradução escondida; o atendente cumprimenta e pergunta', JSON.stringify(e));
  ok(e.fala && /^ru/.test(e.fala.lang) && e.npc.every((t) => e.fala.t.includes(t)), 'a fala do atendente vai para a voz RUSSA', JSON.stringify(e.fala));
  // resposta que contraria a ordem
  const er = await errada(); await p.fill('.cv-resp input', er + ', пожалуйста'); await p.click('[data-o=manda]'); await p.waitForTimeout(100);
  e = await p.evaluate(() => ({ st: RUCONV.estado(), av: [...document.querySelectorAll('.cv-aviso')].map((x) => x.textContent).pop() }));
  ok(e.st.passo === 0 && e.st.conta.contra === 1 && /Ordem não cumprida/.test(e.av), 'responder o contrário da ordem não anda a cena e avisa "ordem não cumprida"', JSON.stringify(e));
  // resposta sem nada a ver: guarda
  await p.fill('.cv-resp input', 'футбол'); await p.click('[data-o=manda]'); await p.waitForTimeout(100);
  e = await p.evaluate(() => ({ st: RUCONV.estado(), ult: [...document.querySelectorAll('.cv-m.npc span')].pop().textContent, guard: JSON.parse(localStorage.getItem('rus:conversa-naoentendi')), n: document.querySelector('.cv-nn').textContent, li: document.querySelector('.cv-nl li') && document.querySelector('.cv-nl li').textContent }));
  ok(e.st.passo === 0 && e.st.conta.nada === 1 && /понял|понимаю/.test(e.ult) && e.guard.length === 1 && e.guard[0].t === 'футбол' && e.n === '1' && /футбол/.test(e.li), 'resposta sem nada a ver: o atendente diz que não entendeu e a resposta fica guardada para o autor', JSON.stringify(e));
  // injeção: texto vai como texto
  await p.fill('.cv-resp input', '<img src=x onerror="window.__inj=1">'); await p.click('[data-o=manda]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !window.__inj && !document.querySelector('.cv img')), 'texto digitado entra na página como texto (uma tag não roda)');
  // pelo microfone falso
  const c1 = await certa(); await p.click('[data-o=mic]');
  const ligado = await p.evaluate(() => { const r = window.__rec.slice(-1)[0]; return { lang: r.lang, ligado: r.ligado, pr: document.querySelector('[data-o=mic]').getAttribute('aria-pressed') }; });
  ok(ligado.lang === 'ru-RU' && ligado.ligado && ligado.pr === 'true', 'o microfone ouve em russo (ru-RU)', JSON.stringify(ligado));
  await p.evaluate((t) => { const r = window.__rec.slice(-1)[0]; r.onresult({ results: [[{ transcript: t }]] }); r.onend(); }, 'Я хочу ' + c1);
  e = await p.evaluate(() => RUCONV.estado());
  ok(e.passo === 1, 'a resposta certa falada no microfone anda a cena', JSON.stringify(e));
  // o resto da história digitando, pelo teclado da tela no primeiro passo
  const ord2 = (await p.evaluate(() => RUCONV.estado().ordem.ru));
  ok(/сахар/.test(ord2), 'a segunda ordem fala do açúcar', ord2);
  await p.click('[data-o=tec]'); const c2 = await certa();
  for (const ch of c2.split(' ')[0]) await p.click(`.cv-tec [data-tecla="${ch}"]`);
  ok((await p.inputValue('.cv-resp input')) === c2.split(' ')[0], 'o teclado russo da tela escreve no campo');
  await p.fill('.cv-resp input', 'Да, ' + c2); await p.click('[data-o=manda]');
  for (let k = 0; k < 6; k++) { const s = await p.evaluate(() => RUCONV.estado()); if (!s.ordem) break; await p.fill('.cv-resp input', await certa()); await p.click('[data-o=manda]'); await p.waitForTimeout(60); }
  e = await p.evaluate(() => ({ st: RUCONV.estado(), fim: document.querySelector('.cv-fim') && document.querySelector('.cv-fim').textContent }));
  ok(!e.st.ordem && /História concluída/.test(e.fim) && /Tatoeba/.test(e.fim), 'cumprindo as ordens, a história 1 termina, com a lista das frases do Tatoeba usadas', JSON.stringify(e));

  // o sorteio muda as ordens: várias sementes dão ordens diferentes
  const sorteios = await p.evaluate(() => { const vistos = new Set(); for (let s = 1; s < 40; s++) { RUCONV.abre('cafe', s); vistos.add(JSON.stringify(RUCONV.estado().vars)); } return vistos.size; });
  ok(sorteios >= 6, `as ordens do café mudam a cada vez (${sorteios} combinações em 39 sorteios)`);
  // mesma semente, mesmo sorteio
  const s1 = await p.evaluate(() => { RUCONV.abre('rua', 5); const a = JSON.stringify(RUCONV.estado().vars); RUCONV.abre('rua', 5); return a === JSON.stringify(RUCONV.estado().vars); });
  ok(s1, 'mesma semente, mesmo sorteio');

  // histórias 2 e 3 de ponta a ponta, em todas as combinações sorteáveis
  const todas = await p.evaluate(() => { const D = SIM.RUC, ruins = []; let n = 0;
    for (const c of D.cenas) for (let s = 1; s < 60; s++) { RUCONV.abre(c.id, s); RUCONV.comeca(); let g = 0;
      while (RUCONV.estado().ordem && g++ < 12) { const o = RUCONV.estado().ordem; const r = RUCONV.responde(o.aceita.map((x) => x[0].replace(/\*$/, '')).join(' ')); if (r !== 'ok') { ruins.push(c.id + ' ' + o.ru + ' ' + r); break; } }
      if (RUCONV.estado().ordem) ruins.push(c.id + ' não terminou'); n++; }
    return { n, ruins: ruins.slice(0, 5) }; });
  ok(todas.ruins.length === 0, `as três histórias terminam com as respostas certas em ${todas.n} sorteios`, JSON.stringify(todas));
  // na rua: a ordem pede a direção que a pessoa disse
  const rua = await p.evaluate(() => { const r = []; for (const s of [1, 2, 3, 4, 5, 6, 8, 9]) { RUCONV.abre('rua', s); RUCONV.comeca(); RUCONV.responde('Где метро?'); const npc = [...document.querySelectorAll('.cv-m.npc span')].pop().textContent, o = RUCONV.estado().ordem; r.push([RUCONV.estado().vars.dir, npc, o.aceita[0][0]]); } return r; });
  const DIR = { direita: 'направо', esquerda: 'налево', frente: 'прямо' };
  ok(rua.every(([d, npc, a]) => npc.toLowerCase().includes(DIR[d]) && a === DIR[d]) && new Set(rua.map((x) => x[0])).size >= 2, 'na rua, a pessoa diz um caminho e a ordem pede exatamente esse caminho', JSON.stringify(rua));

  // voz desligada: nada é falado; tradução à mostra
  await p.goto(base + '#/russo-conversa'); await p.waitForSelector('[data-o=voz]');
  await p.click('[data-o=voz]'); await p.click('[data-o=trad]');
  const antes = await p.evaluate(() => window.__fala.length);
  await p.evaluate(() => { RUCONV.abre('colega', 3); RUCONV.comeca(); });
  const vz = await p.evaluate((a) => ({ n: window.__fala.length - a, cfg: JSON.parse(localStorage.getItem('rus:conversa')), tr: [...document.querySelectorAll('.cv-tr')].every((x) => !x.hidden) }), antes);
  ok(vz.n === 0 && vz.cfg.voz === false && vz.cfg.trad === true && vz.tr, 'com a voz desligada nada é falado; com a tradução à mostra, ela aparece embaixo de cada fala', JSON.stringify(vz));
  const cap = path.resolve(__dirname, 'capturas'); fs.mkdirSync(cap, { recursive: true });
  await p.screenshot({ path: path.join(cap, 'conversa-colega.png') });

  // sem voz russa: aviso, nunca outra voz
  const p2 = await nova(() => { const ss = window.speechSynthesis; const v = [{ name: 'Português falso', lang: 'pt-BR' }]; ss.getVoices = () => v; });
  await p2.goto(base + '#/russo-conversa'); await p2.waitForSelector('.cv-cartao');
  await p2.evaluate(() => { localStorage.setItem('rus:conversa', JSON.stringify({ voz: true })); RUCONV.abre('cafe', 2); RUCONV.comeca(); });
  const sv = await p2.evaluate(() => ({ ru: window.__fala.filter((f) => /[а-я]/i.test(f.t)), av: [...document.querySelectorAll('.cv-aviso')].map((x) => x.textContent).join() }));
  ok(sv.ru.length === 0 && /não tem voz russa/.test(sv.av), 'sem voz russa no navegador, a fala aparece só escrita e há aviso; nunca vai para outra voz', JSON.stringify(sv));

  // acesso: visitante e quem só tem a física não abrem
  const p3 = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p3.goto(base + '#/russo-conversa'); await p3.waitForTimeout(500);
  ok(await p3.evaluate(() => !document.querySelector('.cv') && !window.RUCONV), 'o visitante não abre a Conversação');
  ok(erros.length === 0, 'sem erro de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nTUDO OK'); process.exit(falhas ? 1 : 0);
})();
