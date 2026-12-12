/* Alemão · núcleo da escrita e da pronúncia (SIM.de), a voz e os laboratórios do DG01.
   Todas as letras, sons, palavras, pronúncias e traduções vêm de SIM.DE (assets/sims/alemao/dados.js, GERADO a partir de tools/alemao/dadosD.json).
   Regras de leitura = MODELO que se mede: cada regra da fonte (tabelas e frases da Wikipedia "German orthography") é comparada, palavra por palavra,
   com a pronúncia que o Wiktionary dá; o placar é calculado na hora (SIM.de.placar), nunca escrito à mão.
   Áudio: só a voz ALEMÃ do navegador (speechSynthesis, língua de-…). Sem voz alemã, o botão avisa e não fala: o site nunca lê alemão com voz de outra língua.
   O site não traz gravações, e o som não foi ouvido por quem escreveu o código. Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = (SIM.de = SIM.de || {});
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const botoes = (lista, attr, ativo) => lista.map(([k, nome]) => `<button class="bt peq" data-${attr}="${k}" aria-pressed="${String(k) === String(ativo)}">${nome}</button>`).join("");
  const liga = (el, attr, fn) => el.querySelectorAll(`[data-${attr}]`).forEach((b) => b.addEventListener("click", () => { el.querySelectorAll(`[data-${attr}]`).forEach((x) => x.setAttribute("aria-pressed", x === b)); fn(b.dataset[attr]); }));
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const emb = (lista, r) => { const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const GRANDE = "font:700 52px/1.1 Inter,system-ui,sans-serif;letter-spacing:1px";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  Z.rng = rng; Z.emb = emb; Z.vis = vis; Z.botoes = botoes; Z.liga = liga;
  Z.GEN = { m: "masculino", f: "feminino", n: "neutro", pl: "só plural" }; Z.ART = { m: "der", f: "die", n: "das", pl: "die" };
  Z.pal = (w) => SIM.DE.PAL[w]; Z.todas = () => Object.keys(SIM.DE.PAL);

  /* ---------- voz: só alemã ---------- */
  const cfgVoz = () => { try { return Object.assign({ nome: "", vel: 0.85 }, JSON.parse(localStorage.getItem("ale:voz") || "{}")); } catch (e) { return { nome: "", vel: 0.85 }; } };
  SIM.deVozCfg = (novo) => { if (novo) { try { localStorage.setItem("ale:voz", JSON.stringify(Object.assign(cfgVoz(), novo))); } catch (e) {} } return cfgVoz(); };
  /* voz alemã = língua "de" ou "de-…" (de-DE, de-AT, de-CH); qualquer outra fica de fora, mesmo que o navegador a ofereça como padrão */
  SIM.deEhAlema = (v) => !!v && /^de([-_]|$)/i.test(String(v.lang || ""));
  SIM.deVozes = () => { try { const s = window.speechSynthesis; return s ? s.getVoices().filter(SIM.deEhAlema) : []; } catch (e) { return []; } };
  SIM.deVoz = () => { const vs = SIM.deVozes(), c = cfgVoz(); return vs.find((v) => v.name === c.nome) || vs.find((v) => /natural|online|neural|google|premium|enhanced/i.test(v.name)) || vs[0] || null; };
  const diz = (texto, voz) => { if (!SIM.deEhAlema(voz)) return false; const u = new SpeechSynthesisUtterance(String(texto)); u.voice = voz; u.lang = voz.lang; u.rate = cfgVoz().vel; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); return true; };
  /* devolve true só se mandou o texto para uma voz alemã; sem voz alemã não fala nada (alguns navegadores entregam a lista de vozes atrasada: espera e fala depois) */
  SIM.deFala = (texto) => { const voz = SIM.deVoz(); if (voz) return diz(texto, voz); try { const s = window.speechSynthesis; if (s && s.addEventListener && !s._deEspera) { s._deEspera = true; s.addEventListener("voiceschanged", () => { s._deEspera = false; const v2 = SIM.deVoz(); if (v2) diz(texto, v2); }, { once: true }); } } catch (e) {} return false; };
  SIM.deSemVoz = "Este navegador não tem voz alemã instalada: sem áudio aqui. O site não lê alemão com voz de outra língua e não traz gravações.";
  SIM.deBotaoOuvir = (raiz, pegaTexto) => { const b = raiz.querySelector("[data-v=ouvir]"), aviso = raiz.querySelector("[data-v=semvoz]"); if (!b) return; b.addEventListener("click", () => { const t = pegaTexto(); if (!t) return; const ok = SIM.deFala(t); if (aviso) aviso.textContent = ok ? "" : SIM.deSemVoz; }); };
  const OUVIR = `<button class="bt peq" data-v="ouvir" title="voz alemã do navegador, se houver">ouvir</button>`, SEMVOZ = `<div data-v="semvoz" style="font-size:12.5px;color:var(--warn);min-height:16px"></div>`;
  Z.OUVIR = OUVIR; Z.SEMVOZ = SEMVOZ;

  /* ---------- escrita ---------- */
  const VOGAIS = "aeiouäöüy";
  Z.minus = (w) => w.toLowerCase();
  /* sem trema e sem ß, como a fonte manda quando as letras não estão disponíveis: ä → ae, ö → oe, ü → ue, ß → ss */
  Z.semEspeciais = (w) => w.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss").replace(/ẞ/g, "SS");
  Z.temEspecial = (w) => /[äöüÄÖÜßẞ]/.test(w);
  /* ordem de dicionário (a primeira das três maneiras da fonte): trema = letra de base; ß = ss */
  Z.chaveOrdem = (w) => w.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
  Z.ordena = (lista) => lista.slice().sort((a, b) => { const x = Z.chaveOrdem(a), y = Z.chaveOrdem(b); return x < y ? -1 : x > y ? 1 : a < b ? -1 : a > b ? 1 : 0; });
  /* grupos de letras de vogal de uma palavra: [{ g, i, h, depois }], g = letras do grupo, i = posição, h = seguido de h mudo, depois = as letras que vêm em seguida */
  const DIG = ["ieh", "ie", "ei", "ai", "au", "äu", "eu", "aa", "ee", "oo"];
  Z.grupos = (palavra) => { const w = palavra.toLowerCase(), r = []; let i = 0;
    while (i < w.length) { const c = w[i];
      if (!VOGAIS.includes(c) || (c === "u" && i > 0 && w[i - 1] === "q") || (c === "y" && i === 0 && VOGAIS.includes(w[1] || ""))) { i++; continue; }
      const d = DIG.find((x) => w.startsWith(x, i)) || c; let j = i + d.length, h = false;
      if (w[j] === "h" && d !== "ieh") { h = true; j++; }
      r.push({ g: d, i, h: h || d === "ieh", depois: w.slice(j) }); i = j; }
    return r; };
  /* ---------- pronúncia ---------- */
  Z.limpaIpa = (ipa) => String(ipa).normalize("NFD").replace(/[\[\]\/ˈˌ.͜͡‿ʔ()]/g, "").replace(/ä/g, "a").normalize("NFC");
  const VIPA = "aeiouyøœɛɪɔʊʏəɐɑäɘë";
  /* núcleos de sílaba de uma transcrição: [{ v, longa, dit }]; vogal com a marca de não silábica junta-se à anterior; consoante silábica (l̩, m̩, n̩) conta como núcleo */
  Z.nucleos = (ipa) => { const s = [...Z.limpaIpa(ipa).normalize("NFD")], r = []; let i = 0;
    while (i < s.length) { const c = s[i]; let marcas = ""; let j = i + 1; while (j < s.length && /[̀-ͯ]/.test(s[j])) marcas += s[j++];
      if (VIPA.includes(c)) { const longa = s[j] === "ː"; if (longa) j++;
        if (marcas.includes("̯") && r.length && r[r.length - 1].fim === i) { const a = r[r.length - 1]; a.v += c; a.dit = !a.longa || "ɪʊʏ".includes(c) ? a.dit || "ɪʊʏi".includes(c) : a.dit; a.fim = j; }
        else if (!marcas.includes("̯") && r.length && r[r.length - 1].fim === i && !r[r.length - 1].longa && ["aɪ", "aʊ", "ɔʏ", "ɔɪ"].includes(r[r.length - 1].v + c)) { const a = r[r.length - 1]; a.v += c; a.dit = true; a.fim = j; }
        else r.push({ v: c, longa, dit: false, fim: j }); }
      else if (marcas.includes("̩")) r.push({ v: c + "̩", longa: false, dit: false, silabica: true, fim: j });
      i = j; }
    return r; };
  /* alinha os grupos de vogal da escrita com os núcleos da pronúncia; só vale quando as contagens batem */
  Z.alinha = (w, ipa) => { const g = Z.grupos(w), n = Z.nucleos(ipa || (Z.pal(w) || {}).ipa || ""); return g.length && g.length === n.length ? g.map((x, k) => Object.assign({}, x, { n: n[k] })) : null; };
  /* a primeira sílaba é a tônica? (a transcrição começa pela marca de acento, ou a palavra tem uma sílaba só) */
  Z.tonica1 = (ipa) => /^[\[\/]?ˈ/.test(String(ipa)) || Z.nucleos(ipa).length === 1;
  const dupla = (depois) => /^(bb|dd|ff|gg|ll|mm|nn|pp|rr|ss|tt|ck|tz)/.test(depois);
  const comeca = (s, lista) => lista.some((x) => s.startsWith(x));
  /* As regras medidas. tipo "v": olha um grupo de vogal alinhado (pega = quais grupos; ok = o núcleo confere); tipo "c": olha a palavra e a transcrição limpa. */
  Z.REGRAS = [
    { id: "eszett", tipo: "v", nome: "antes de ß: vogal longa ou ditongo", fonte: "eszett_longa", pega: (x) => x.depois.startsWith("ß"), ok: (x) => x.n.longa || x.n.dit },
    { id: "dupla", tipo: "v", nome: "antes de consoante dobrada (e de ck, tz): vogal curta", fonte: "curta_dupla", pega: (x) => dupla(x.depois) && !x.h && x.g.length === 1, ok: (x) => !x.n.longa && !x.n.dit },
    { id: "h", tipo: "v", nome: "vogal + h mudo: vogal longa", fonte: "longa_h", pega: (x) => x.h && x.g.length === 1, ok: (x) => x.n.longa },
    { id: "ie", tipo: "v", nome: "ie: [iː]", fonte: "longa_ie", pega: (x) => x.g === "ie" || x.g === "ieh", ok: (x) => x.n.v === "i" && x.n.longa },
    { id: "dobrada", tipo: "v", nome: "aa, ee, oo: vogal longa", fonte: "longa_dobrada", pega: (x) => ["aa", "ee", "oo"].includes(x.g), ok: (x) => x.n.longa },
    { id: "ei", tipo: "v", nome: "ei, ai: [aɪ]", fonte: "t_ei", pega: (x) => x.g === "ei" || x.g === "ai", ok: (x) => x.n.v === "aɪ" },
    { id: "eu", tipo: "v", nome: "eu, äu: [ɔʏ]", fonte: "t_eu", pega: (x) => x.g === "eu" || x.g === "äu", ok: (x) => x.n.v === "ɔʏ" || x.n.v === "ɔɪ" },
    { id: "au", tipo: "v", nome: "au: [aʊ]", fonte: "", pega: (x) => x.g === "au", ok: (x) => x.n.v === "aʊ" },
    { id: "uma", tipo: "v", so1: true, nome: "vogal tônica + uma só consoante: em geral longa", fonte: "curta_dupla", pega: (x) => x.g.length === 1 && !x.h && /^[bdfgklmnprstvwz]([aeiouäöüy]|$)/.test(x.depois), ok: (x) => x.n.longa },
    { id: "duas", tipo: "v", so1: true, nome: "vogal tônica + duas consoantes diferentes: em geral curta", fonte: "", pega: (x) => x.g.length === 1 && !x.h && /^[bdfgklmnprstvwz][bdfgklmnprstvwz]/.test(x.depois) && x.depois[0] !== x.depois[1] && !/^(ck|tz|ch|sch|ph|th)/.test(x.depois), ok: (x) => !x.n.longa && !x.n.dit },
    { id: "sch", tipo: "c", nome: "sch: [ʃ]", fonte: "", pega: (w) => w.includes("sch"), ok: (w, s) => s.includes("ʃ") },
    { id: "w", tipo: "c", nome: "w: [v]", fonte: "t_w", pega: (w) => w.includes("w"), ok: (w, s) => s.includes("v") },
    { id: "z", tipo: "c", nome: "z, tz: [ts]", fonte: "t_z", pega: (w) => w.includes("z") && !w.includes("zsch"), ok: (w, s) => s.includes("ts") },
    { id: "spst", tipo: "c", nome: "sp, st no começo da palavra: [ʃp], [ʃt]", fonte: "t_st_sp", pega: (w) => comeca(w, ["sp", "st"]), ok: (w, s) => s.startsWith(w[1] === "p" ? "ʃp" : "ʃt") },
    { id: "s", tipo: "c", nome: "s no começo, antes de vogal: [z]", fonte: "", pega: (w) => w[0] === "s" && VOGAIS.includes(w[1] || ""), ok: (w, s) => s.startsWith("z") },
    { id: "final", tipo: "c", nome: "b, d, g no fim da palavra: [p], [t], [k]", fonte: "", pega: (w) => /[bdg]$/.test(w) && !/(ng|ig)$/.test(w), ok: (w, s) => s.endsWith({ b: "p", d: "t", g: "k" }[w[w.length - 1]]) },
    { id: "v", tipo: "c", nome: "v no começo da palavra: [f]", fonte: "t_v", pega: (w) => w[0] === "v", ok: (w, s) => s.startsWith("f") },
    { id: "qu", tipo: "c", nome: "qu: [kv]", fonte: "t_qu", pega: (w) => w.includes("qu"), ok: (w, s) => s.includes("kv") },
    { id: "ach", tipo: "c", nome: "ch depois de a, o, u, au: [x]", fonte: "", pega: (w) => /(a|o|u)ch(?!s)/.test(w.replace(/sch/g, "__")), ok: (w, s) => s.includes("x") || s.includes("χ") },
    { id: "ich", tipo: "c", nome: "ch nos outros casos (fora o começo da palavra): [ç]", fonte: "", pega: (w) => /[^aousc]ch(?!s)/.test(w.replace(/sch/g, "__")), ok: (w, s) => s.includes("ç") },
  ];
  Z.regra = (id) => Z.REGRAS.find((r) => r.id === id);
  /* aplica uma regra a uma palavra: null se a regra não se aplica (ou se a palavra não alinha, nas regras de vogal); senão { ok, onde } */
  Z.aplica = (r, palavra, ipa) => { const w = palavra.toLowerCase(), p = ipa || (Z.pal(palavra) || {}).ipa; if (!p) return null;
    if (r.tipo === "c") return r.pega(w) ? { ok: !!r.ok(w, Z.limpaIpa(p)) } : null;
    const al = Z.alinha(palavra, p); if (!al) return null; if (r.so1 && !Z.tonica1(p)) return null; const gs = (r.so1 ? al.slice(0, 1) : al).filter(r.pega); return gs.length ? { ok: gs.every(r.ok), onde: gs.map((x) => x.i) } : null; };
  Z.regrasDe = (palavra) => Z.REGRAS.map((r) => ({ r, res: Z.aplica(r, palavra) })).filter((x) => x.res);
  /* placar de uma regra (ou de todas) nas palavras do banco: { n, ok, falhas } */
  Z.placar = (id, lista, regras) => { const R = regras || Z.REGRAS, ws = lista || Z.todas(); const um = (r) => { let n = 0, ok = 0; const falhas = [], certas = []; ws.forEach((w) => { const x = Z.aplica(r, w); if (!x) return; n++; if (x.ok) { ok++; certas.push(w); } else falhas.push(w); }); return { id: r.id, nome: r.nome, n, ok, falhas, certas }; };
    return id ? um(R.find((r) => r.id === id)) : R.map(um); };
  Z.placarTotal = (lista, regras) => Z.placar(null, lista, regras).reduce((a, x) => ({ n: a.n + x.n, ok: a.ok + x.ok }), { n: 0, ok: 0 });
  /* palavras cuja escrita e pronúncia não alinham (número de grupos de vogal diferente do número de núcleos): ficam fora das regras de vogal */
  Z.naoAlinham = (lista) => (lista || Z.todas()).filter((w) => !Z.alinha(w));
  /* comprimento da vogal de um grupo, pela pronúncia do dicionário: "longa", "curta" ou "ditongo" */
  Z.duracao = (x) => (x.n.dit ? "ditongo" : x.n.longa ? "longa" : "curta");
  /* a palavra com um trecho destacado (para as telas) */
  Z.destaca = (w, i, n, cor) => `${esc(w.slice(0, i))}<span style="color:${cor || "var(--mod)"};text-decoration:underline">${esc(w.slice(i, i + n))}</span>${esc(w.slice(i + n))}`;
  Z.comArtigo = (w) => { const p = Z.pal(w); return p && p.g ? `${Z.ART[p.g]} ${w}` : w; };
  Z.cartao = (D, txt, sub, cor, tam) => { const n = [...txt].length, t = tam || Math.min(52, Math.floor(860 / Math.max(n, 7))); return D.svg(560, 116, `<rect x="40" y="8" width="480" height="78" rx="12" style="fill:var(--card2);stroke:var(--line)"/><text x="280" y="${50 + t * 0.34}" text-anchor="middle" style="font:700 ${t}px Inter,system-ui,sans-serif;fill:${cor || "var(--ink)"}">${esc(txt)}</text>${sub ? `<text x="280" y="106" text-anchor="middle" style="font:500 12.5px Inter,system-ui,sans-serif;fill:var(--ink3)">${esc(sub)}</text>` : ""}`, "figura"); };

  /* nome: "As 30 letras: clique e conheça" · matéria: Alemão · tema: DG01 */
  SIM.deAlfabeto = (el, F) => { const A = SIM.DE.ALF; let sel = "a";
    el.insertAdjacentHTML("beforeend", `<div data-v="grade" style="display:grid;grid-template-columns:repeat(13,1fr);gap:5px;max-width:720px;margin:0 auto"></div><div data-v="esp" style="display:flex;gap:5px;justify-content:center;margin:8px 0 4px"></div>
      <div class="leitor" data-v="lt" style="margin-top:10px"></div><div class="bts" style="justify-content:center">${OUVIR}</div>${SEMVOZ}<div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), bt = (a) => `<button class="bt peq" data-l="${a.m}" aria-pressed="${a.m === sel}" style="padding:7px 0;font-size:17px;font-weight:700;${a.esp ? "min-width:54px;border-color:var(--warn)" : ""}">${a.M} ${a.m}</button>`;
    const info = (m) => { const a = A.find((x) => x.m === m), cons = SIM.DE.CONS.filter((c) => c.g[0] === m), vog = SIM.DE.VOG.filter((v) => v.gs.some((g) => g[0] === m)), ex = Z.todas().filter((w) => w.toLowerCase()[0] === m).slice(0, 4); return { a, cons, vog, ex }; };
    const desenha = () => { const { a, cons, vog, ex } = info(sel);
      q("[data-v=grade]").innerHTML = A.filter((x) => !x.esp).map(bt).join(""); q("[data-v=esp]").innerHTML = A.filter((x) => x.esp).map(bt).join("");
      el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.l; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="${GRANDE};text-align:center">${a.M} ${a.m}</div><div class="visores">${vis("nome da letra", a.nome)}${vis("pronúncia do nome", a.ipa)}${vis("para soletrar", a.sol)}${vis("tipo", a.esp ? "letra especial" : "alfabeto básico")}</div>
        ${cons.length || vog.length ? `<table class="tb" style="margin:8px auto;font-size:14px"><thead><tr><th>escrita</th><th>quando</th><th>som</th></tr></thead><tbody>${vog.map((v) => `<tr><td>${v.gs.join(", ")}</td><td>vogal ${v.tipo === "ditongo" ? "(ditongo)" : v.tipo}: ${v.w} (${v.pt})</td><td>${v.som}${v.som2 ? " ou " + v.som2 : ""}</td></tr>`).join("")}${cons.map((c) => `<tr><td>${c.g}</td><td>${c.ctx || "sempre"}</td><td>${c.som}</td></tr>`).join("")}</tbody></table>` : ""}
        ${ex.length ? `<p style="text-align:center;margin:6px 0">No banco de palavras: ${ex.map((w) => `<b>${w}</b> ${Z.pal(w).ipa} (${Z.pal(w).pt})`).join("; ")}.</p>` : `<p style="text-align:center;margin:6px 0;color:var(--ink3)">Nenhuma palavra do banco começa por esta letra.</p>`}`;
      q("[data-v=st]").textContent = "Nome, pronúncia do nome e palavra de soletrar: tabela do alfabeto da fonte. Os sons são as linhas das tabelas de vogais e de consoantes que começam por esta letra."; };
    SIM.deBotaoOuvir(el, () => info(sel).a.nome.split(",")[0]);
    SIM.deAlfabeto._ult = { escolhe: (m) => { sel = m; desenha(); }, est: () => ({ sel, ...info(sel) }) }; desenha(); };

  /* nome: "Do escrito ao som: leia antes de ver" · matéria: Alemão · tema: DG01 */
  SIM.deLeitura = (el, F) => { let r = rng(1), fila = [], w = null, visto = false, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="ver">mostrar a pronúncia</button><button class="bt peq" data-v="prox">outra palavra</button>${OUVIR}</div>${SEMVOZ}<div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), prox = () => { if (!fila.length) fila = emb(Z.todas(), r); w = fila.pop(); visto = false; desenha(); };
    const desenha = () => { const p = Z.pal(w), rs = Z.regrasDe(w);
      q("[data-v=lt]").innerHTML = `<div style="${GRANDE};text-align:center">${esc(w)}</div>` + (visto ? `<div class="visores">${vis("pronúncia (dicionário)", p.ipa)}${vis("quer dizer", p.pt)}${vis("classe", p.cl + (p.g ? ", " + Z.GEN[p.g] : ""))}</div>
        ${rs.length ? `<table class="tb" style="margin:8px auto;font-size:14px"><thead><tr><th>regra que se aplica</th><th>bate com o dicionário?</th></tr></thead><tbody>${rs.map((x) => `<tr><td>${x.r.nome}</td><td style="color:${x.res.ok ? "var(--ok)" : "var(--warn)"}">${x.res.ok ? "sim" : "não: esta palavra foge da regra"}</td></tr>`).join("")}</tbody></table>` : `<p style="text-align:center;color:var(--ink3)">Nenhuma das regras medidas neste tema se aplica a esta palavra.</p>`}` : `<p style="text-align:center;color:var(--ink3);margin:10px 0">Leia em voz alta. Onde há vogal longa? Há alguma letra que engana (w, v, z, s, ch)?</p>`);
      q("[data-v=st]").textContent = `Palavras vistas nesta sessão: ${feitos}. O placar é só desta sessão; nada fica guardado.`; };
    q("[data-v=ver]").addEventListener("click", () => { if (!visto) { visto = true; feitos++; } desenha(); }); q("[data-v=prox]").addEventListener("click", prox); SIM.deBotaoOuvir(el, () => w);
    SIM.deLeitura._ult = { semente: (n) => { r = rng(n); fila = []; feitos = 0; prox(); }, poe: (x) => { w = x; visto = false; desenha(); }, est: () => ({ w, visto, feitos, regras: Z.regrasDe(w).map((x) => [x.r.id, x.res.ok]) }) }; prox(); };

  /* nome: "As regras de leitura contra o dicionário" · matéria: Alemão · tema: DG01 */
  SIM.deRegras = (el, F) => { let sel = "eszett";
    el.insertAdjacentHTML("beforeend", `<div data-v="tb"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const pl = Z.placar(), tot = Z.placarTotal(), x = pl.find((k) => k.id === sel), fora = Z.naoAlinham();
      q("[data-v=tb]").innerHTML = `<table class="tb" style="margin:0 auto;font-size:14px"><thead><tr><th>regra</th><th>palavras em que se aplica</th><th>bate com o dicionário</th></tr></thead><tbody>${pl.map((k) => `<tr data-r="${k.id}" style="cursor:pointer;${k.id === sel ? "background:color-mix(in srgb,var(--mod) 14%,transparent)" : ""}"><td>${k.nome}</td><td style="text-align:center">${k.n}</td><td style="text-align:center;color:${k.ok === k.n ? "var(--ok)" : "var(--warn)"}">${k.ok} de ${k.n}</td></tr>`).join("")}</tbody></table>`;
      el.querySelectorAll("[data-r]").forEach((t) => t.addEventListener("click", () => { sel = t.dataset.r; desenha(); }));
      const lista = (ws) => ws.map((w) => `<b>${esc(w)}</b> ${Z.pal(w).ipa}`).join("; ");
      q("[data-v=lt]").innerHTML = `<p style="margin:6px 0"><b>${x.nome}.</b> ${x.n ? `Bate em ${x.ok} de ${x.n}.` : "Nenhuma palavra do banco."}</p>${x.certas.length ? `<p style="margin:6px 0">Confere: ${lista(x.certas)}.</p>` : ""}${x.falhas.length ? `<p style="margin:6px 0;color:var(--warn)">Foge da regra: ${lista(x.falhas)}.</p>` : ""}`;
      q("[data-v=st]").innerHTML = `Soma de todas as regras: <b>${tot.ok} de ${tot.n}</b> aplicações batem com a pronúncia do dicionário, em ${Z.todas().length} palavras. Contado agora, neste navegador. As regras de vogal só são medidas nas palavras em que o número de grupos de vogal da escrita é igual ao número de sílabas da transcrição; ficam de fora ${fora.length}${fora.length ? ": " + fora.join(", ") : ""}. Clique numa linha para ver as palavras.`; };
    SIM.deRegras._ult = { escolhe: (id) => { sel = id; desenha(); }, est: () => ({ sel, placar: Z.placar(), total: Z.placarTotal(), fora: Z.naoAlinham() }) }; desenha(); };

  /* nome: "Sem trema e sem ß: ae, oe, ue, ss" · matéria: Alemão · tema: DG01 */
  SIM.deSemTrema = (el, F) => { const base = () => Z.todas().filter(Z.temEspecial); let r = rng(1), fila = [], w = null, modo = "tirar", res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">sentido</p><div class="bts">${botoes([["tirar", "tirar as letras especiais"], ["por", "pôr de volta"]], "m", modo)}</div></div></div>
      <div class="leitor" data-v="lt"></div><div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), alvo = () => (modo === "tirar" ? Z.semEspeciais(w) : w), mostra = () => (modo === "tirar" ? w : Z.semEspeciais(w));
    const prox = () => { if (!fila.length) fila = emb(base(), r); w = fila.pop(); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = inp.value.trim().normalize("NFC") === alvo(); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const p = Z.pal(w);
      q("[data-v=lt]").innerHTML = `<div style="${GRANDE};text-align:center">${esc(mostra())}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${modo === "tirar" ? "Reescreva sem ä, ö, ü e sem ß (as maiúsculas contam)." : "Esta palavra foi escrita sem as letras especiais. Escreva-a como ela é (as maiúsculas contam)."} Quer dizer: ${p.pt}.</p>` + (res === null ? "" : `<p style="text-align:center;font-weight:700;color:${res ? "var(--ok)" : "var(--warn)"}">${res ? "Certo" : "Ainda não"}: ${esc(mostra())} → ${esc(alvo())}</p>`);
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Trocas da fonte: ä → ae, ö → oe, ü → ue, ß → ss. O caminho de volta não é automático: nem todo "ue" é um ü (neue não vira "neü").`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deSemTrema._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, modo: (m) => { modo = m; prox(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ w, modo, mostra: mostra(), alvo: alvo(), res, certos, feitos }) }; prox(); };

  /* nome: "Escreva em alemão" · matéria: Alemão · tema: DG01 */
  SIM.deDigita = (el, F) => { const MOD = [["copiar", "copiar a palavra"], ["sentido", "a partir do sentido"], ["ouvido", "a partir do som (precisa de voz alemã)"]]; let modo = "copiar", r = rng(1), fila = [], w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">nível</p><div class="bts">${botoes(MOD, "m", modo)}</div></div></div>
      <div class="leitor" data-v="lt"></div><div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="escreva a palavra" style="font-size:20px;padding:6px 10px;min-width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button>${OUVIR}</div>${SEMVOZ}
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const prox = () => { if (!fila.length) fila = emb(Z.todas(), r); w = fila.pop(); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = inp.value.trim().normalize("NFC") === w; feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const p = Z.pal(w), dica = modo === "copiar" ? `<div style="${GRANDE};text-align:center">${esc(w)}</div>` : modo === "sentido" ? `<div style="font:700 30px Inter,system-ui,sans-serif;text-align:center">${p.pt}</div><p style="text-align:center;color:var(--ink3);margin:6px 0">${p.cl}${p.g ? ", " + Z.GEN[p.g] : ""}; pronúncia ${p.ipa}</p>` : `<p style="text-align:center;margin:14px 0">Clique em <b>ouvir</b> e escreva o que a voz disser. (${p.cl}${p.g ? ", " + Z.GEN[p.g] : ""})</p>`;
      q("[data-v=lt]").innerHTML = dica + (res === null ? "" : `<p style="text-align:center;font-weight:700;color:${res ? "var(--ok)" : "var(--warn)"}">${res ? "Certo" : "Ainda não"}: ${esc(w)} ${p.ipa} = ${p.pt}</p>`);
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. As maiúsculas contam: substantivo alemão começa com letra maiúscula. ä, ö, ü e ß estão no teclado da tela.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp); SIM.deBotaoOuvir(el, () => w);
    SIM.deDigita._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, modo: (m) => { modo = m; prox(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ w, modo, res, certos, feitos }) }; prox(); };

  /* nome: "Jogo de pares: palavra e sentido" · matéria: Alemão · tema: DG01, DG02 */
  SIM.dePares = (el, F, o) => { const N = 6, banco = () => (o && o.lista) || Z.todas(); let r = rng(1), esq = [], dir = [], selE = null, selD = null, feitos = new Set(), tent = 0, erro = null;
    el.insertAdjacentHTML("beforeend", `<div data-v="jogo" style="display:grid;grid-template-columns:1fr 1fr;gap:8px 28px;max-width:640px;margin:0 auto"></div><div class="bts" style="justify-content:center;margin-top:10px"><button class="bt peq" data-v="novo">novas palavras</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const novo = () => { const ws = []; const pts = new Set(); for (const w of emb(banco(), r)) { if (ws.length >= N) break; if (!pts.has(Z.pal(w).pt)) { pts.add(Z.pal(w).pt); ws.push(w); } } esq = ws; dir = emb(ws, r); selE = selD = erro = null; feitos = new Set(); tent = 0; desenha(); };
    const tenta = () => { if (selE === null || selD === null) return; tent++; if (selE === selD) { feitos.add(selE); erro = null; } else erro = [selE, selD]; selE = selD = null; };
    const desenha = () => { const bt = (w, lado, txt) => `<button class="bt" data-${lado}="${esc(w)}" ${feitos.has(w) ? "disabled" : ""} aria-pressed="${(lado === "e" ? selE : selD) === w}" style="padding:9px 10px;font-size:${lado === "e" ? 18 : 14.5}px;${feitos.has(w) ? "border-color:var(--ok);opacity:.55" : ""}">${txt}</button>`;
      q("[data-v=jogo]").innerHTML = esq.map((w, i) => bt(w, "e", esc(Z.comArtigo(w))) + bt(dir[i], "d", Z.pal(dir[i]).pt)).join("");
      el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => { selE = b.dataset.e; tenta(); desenha(); })); el.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { selD = b.dataset.d; tenta(); desenha(); }));
      q("[data-v=st]").textContent = feitos.size === esq.length ? `Pronto: ${esq.length} pares em ${tent} tentativas.` : `${feitos.size} de ${esq.length} pares, ${tent} tentativas.` + (erro ? ` ${erro[0]} não é "${Z.pal(erro[1]).pt}".` : " Clique numa palavra e depois no sentido dela."); };
    q("[data-v=novo]").addEventListener("click", novo);
    SIM.dePares._ult = { semente: (n) => { r = rng(n); novo(); }, casa: (w, d) => { selE = w; selD = d; tenta(); desenha(); }, est: () => ({ esq, dir, feitos: [...feitos], tent }) }; novo(); };

  /* nome: "Vogal longa ou curta?" · matéria: Alemão · tema: DG01 */
  SIM.deLongaCurta = (el, F) => { const OPS = [["longa", "longa"], ["curta", "curta"], ["ditongo", "ditongo"]];
    const itens = () => Z.todas().filter((w) => Z.alinha(w)).map((w) => ({ w, x: Z.alinha(w)[0] })); let r = rng(1), fila = [], it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center">${OPS.map(([k, n]) => `<button class="bt" data-o="${k}">${n}</button>`).join("")}<button class="bt peq" data-v="prox">outra</button>${OUVIR}</div>${SEMVOZ}<div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.duracao(it.x);
    const prox = () => { if (!fila.length) fila = emb(itens(), r); it = fila.pop(); res = null; desenha(); };
    const responde = (k) => { if (res !== null) return; res = k; feitos++; if (k === certa()) certos++; desenha(); };
    const motivo = () => { const x = it.x, rs = Z.REGRAS.filter((g) => g.tipo === "v" && g.pega(x)); return rs.length ? "Regra que se aplica: " + rs.map((g) => g.nome).join("; ") + "." : "Nenhuma das regras medidas decide este caso: vale o dicionário."; };
    const desenha = () => { const p = Z.pal(it.w), n = it.x.g.length + (it.x.h && it.x.g !== "ieh" ? 1 : 0);
      q("[data-v=lt]").innerHTML = `<div style="${GRANDE};text-align:center">${Z.destaca(it.w, it.x.i, n)}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">A primeira vogal da palavra (sublinhada) é longa, curta ou ditongo?</p>` + (res === null ? "" : `<p style="text-align:center;font-weight:700;color:${res === certa() ? "var(--ok)" : "var(--warn)"}">${res === certa() ? "Certo" : "Ainda não"}: ${certa()}. Pronúncia do dicionário: ${p.ipa} (${p.pt}).</p><p style="text-align:center;margin:4px 0">${motivo()}</p>`);
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. A resposta vem da pronúncia do dicionário (o sinal ː marca a vogal longa), não de uma regra.`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); q("[data-v=prox]").addEventListener("click", prox); SIM.deBotaoOuvir(el, () => it.w);
    SIM.deLongaCurta._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe: (w) => { it = { w, x: Z.alinha(w)[0] }; res = null; desenha(); }, responde, est: () => ({ w: it.w, g: it.x.g, certa: certa(), res, certos, feitos }) }; prox(); };

  /* nome: "Voz alemã: escolha e ajuste" · matéria: Alemão · tema: DG01 */
  SIM.deVozLab = (el, F) => { const TESTE = ["Straße", "schön", "Mädchen", "Geschwindigkeit"].filter((w) => SIM.DE.PAL[w]);
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">voz</p><select data-v="voz" class="bt peq" style="font-size:14px;padding:5px 8px;max-width:360px"></select></div>
      <div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">velocidade: <b data-v="velr"></b></p><input type="range" data-v="vel" min="0.5" max="1.2" step="0.05" style="width:180px"></div></div>
      <div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">testar</p><div class="bts">${TESTE.map((w, i) => `<button class="bt peq" data-t="${i}">${w}</button>`).join("")}</div></div></div><div data-v="semvoz" style="font-size:12.5px;color:var(--warn);min-height:16px"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), est = () => ({ ...SIM.deVozCfg(), vozes: SIM.deVozes().map((v) => v.name + " (" + v.lang + ")"), usada: (SIM.deVoz() || {}).name || null });
    const desenha = () => { const c = SIM.deVozCfg(), vs = SIM.deVozes(), usada = SIM.deVoz();
      q("[data-v=voz]").innerHTML = vs.length ? vs.map((v) => `<option value="${esc(v.name)}" ${usada && v.name === usada.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") : `<option>nenhuma voz alemã neste navegador</option>`;
      q("[data-v=vel]").value = String(c.vel); q("[data-v=velr]").textContent = String(c.vel).replace(".", ",");
      q("[data-v=st]").innerHTML = (vs.length ? `Este navegador tem <b>${vs.length}</b> voz(es) alemã(s). Se o som estiver estranho, troque de voz (as de nome "Natural", "Online" ou "Google" costumam ser melhores que a básica do sistema) e reduza a velocidade. ` : "Este navegador não tem voz alemã instalada, e por isso os botões \"ouvir\" do alemão ficam mudos: o site nunca lê alemão com voz de outra língua. A voz se instala nas configurações de fala (texto para fala) do sistema; outra saída é abrir o site num navegador que traga voz alemã própria. ") + "O site não traz gravações: o som é o da voz do seu sistema, e por isso não foi possível testá-lo daqui. A escolha fica salva neste navegador."; };
    q("[data-v=voz]").addEventListener("change", (ev) => { SIM.deVozCfg({ nome: ev.target.value }); desenha(); }); q("[data-v=vel]").addEventListener("input", (ev) => { SIM.deVozCfg({ vel: +ev.target.value }); desenha(); });
    el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { const ok = SIM.deFala(TESTE[+b.dataset.t]); q("[data-v=semvoz]").textContent = ok ? "" : SIM.deSemVoz; }));
    try { if (window.speechSynthesis && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", desenha); } catch (e) {}
    SIM.deVozLab._ult = { est, desenha }; desenha(); };
})();
