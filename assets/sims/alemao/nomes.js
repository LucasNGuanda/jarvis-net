/* Alemão · substantivos: gênero, plural e letra maiúscula (núcleo em SIM.de e os laboratórios do DG02).
   Dados: SIM.DE.PAL e SIM.DE.NOM (verbetes do Wiktionary: gênero, plural, exemplos, etimologia), SIM.DE.GENERO (tabelas da Wikipedia
   "Grammatical gender in German": terminações e sentidos de cada gênero), SIM.DE.COMP (palavras compostas, pela etimologia do verbete).
   Regra de gênero = MODELO que se mede: cada terminação da tabela da fonte é comparada, palavra por palavra, com o gênero que o dicionário dá
   (SIM.de.placarGenero). O banco foi montado de propósito com as exceções que a própria fonte lista: o placar daqui é pior que o da língua.
   O plural não tem regra na fonte: vem sempre do dicionário; o site só CLASSIFICA o plural comparando as letras (SIM.de.pluralTipo). */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, emb = Z.emb, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 46px/1.1 Inter,system-ui,sans-serif;letter-spacing:.5px";
  const OUVIR = Z.OUVIR || "", SEMVOZ = Z.SEMVOZ || "";

  /* ---------- banco de substantivos: os do DG01 (PAL) e os deste tema (NOM) ---------- */
  Z.pal = (w) => DE().PAL[w] || (DE().NOM || {})[w];
  Z.nome = (w) => { const p = Z.pal(w); return p && p.cl === "substantivo" ? p : null; };
  Z.nomes = () => Object.keys(DE().PAL).filter((w) => DE().PAL[w].cl === "substantivo").concat(Object.keys(DE().NOM || {})).filter((w) => { const p = Z.pal(w); return "mfn".includes(p.g) && p.g.length === 1 && !p.gs && !p.prop; });
  Z.comPlural = () => Z.nomes().filter((w) => (Z.pal(w).pl || []).length);
  Z.derDieDas = (w) => Z.ART[Z.pal(w).g] + " " + w;

  /* ---------- gênero pela terminação (primeira coluna da tabela da fonte) ---------- */
  Z.sufixos = () => { const l = []; for (const g of ["m", "f", "n"]) for (const s of DE().GENERO.suf[g]) l.push({ s: s.replace(/^-/, ""), g }); return l.sort((a, b) => b.s.length - a.s.length || a.s.localeCompare(b.s)); };
  /* a terminação só vale quando é um pedaço próprio da palavra: sobra uma vogal antes dela, e ela não corta um grupo de vogal ao meio (Haus não termina em "-us") */
  Z.cabeSufixo = (w, s) => { const lw = w.toLowerCase(); if (!lw.endsWith(s) || lw.length < s.length + 2) return false; const i = lw.length - s.length, gs = Z.grupos(w);
    if (!gs.some((g) => g.i < i)) return false; return !gs.some((g) => g.i < i && g.i + g.g.length > i); };
  Z.generoSufixo = (w) => Z.sufixos().find((x) => Z.cabeSufixo(w, x.s)) || null;
  Z.placarGenero = (lista) => { const ws = lista || Z.nomes(), por = {}; let n = 0, ok = 0;
    for (const x of Z.sufixos()) por[x.s] = { s: x.s, g: x.g, n: 0, ok: 0, certas: [], falhas: [] };
    for (const w of ws) { const x = Z.generoSufixo(w); if (!x) continue; const k = por[x.s], c = Z.pal(w).g === x.g; n++; k.n++; if (c) { ok++; k.ok++; k.certas.push(w); } else k.falhas.push(w); }
    return { n, ok, total: ws.length, por: Object.values(por).sort((a, b) => "mfn".indexOf(a.g) - "mfn".indexOf(b.g) || a.s.localeCompare(b.s)) }; };

  /* ---------- as indicações da segunda coluna (a fonte dá a porcentagem; aqui se mede no banco) ---------- */
  const consAntes = (w, k) => !/[aeiouäöüy]/.test(w.toLowerCase()[w.length - k - 1] || "a");
  Z.INDIC = [
    { id: "ge", g: "n", nome: "prefixo Ge-", fonte: "90%", pega: (w) => /^Ge/.test(w) && w.length >= 5 && Z.grupos(w).length >= 2 && Z.grupos(w)[0].g === "e" && Z.grupos(w)[0].i === 1 },
    { id: "nis", g: "n", nome: "terminação -nis ou -sal", fonte: "dois terços", pega: (w) => /(nis|sal)$/.test(w) && Z.grupos(w).length >= 2 },
    { id: "e", g: "f", nome: "terminação -e", fonte: "90%", pega: (w) => /e$/.test(w) && consAntes(w, 1) && Z.grupos(w).length >= 2 },
    { id: "en", g: "m", nome: "terminação -en", fonte: "80%", pega: (w) => /en$/.test(w) && consAntes(w, 2) && Z.grupos(w).length >= 2 },
    { id: "eler", g: "m", nome: "terminação -el ou -er", fonte: "60%", pega: (w) => /(el|er)$/.test(w) && consAntes(w, 2) && Z.grupos(w).length >= 2 },
    { id: "mono", g: "m", nome: "uma sílaba só", fonte: "67%", pega: (w) => Z.grupos(w).length === 1 },
  ];
  Z.placarIndic = (id, lista) => { const r = Z.INDIC.find((x) => x.id === id), ws = (lista || Z.nomes()).filter((w) => !Z.generoSufixo(w) && r.pega(w)), certas = ws.filter((w) => Z.pal(w).g === r.g);
    return { id, nome: r.nome, g: r.g, fonte: r.fonte, n: ws.length, ok: certas.length, certas, falhas: ws.filter((w) => Z.pal(w).g !== r.g) }; };

  /* ---------- compostos: o gênero é o da última parte (frase da fonte); as partes vêm da etimologia do verbete ---------- */
  Z.composto = (w) => (DE().COMP || {})[w] || null;
  Z.compostos = () => Object.keys(DE().COMP || {}).filter((w) => Z.nome(w) && Z.nome(DE().COMP[w].ult));
  Z.placarComposto = () => { const ws = Z.compostos(), certas = ws.filter((w) => Z.pal(w).g === Z.pal(DE().COMP[w].ult).g); return { n: ws.length, ok: certas.length, certas, falhas: ws.filter((w) => !certas.includes(w)) }; };
  /* o plural do composto é o plural da última parte? (contagem do site, não frase da fonte) */
  Z.placarPluralComposto = () => { const ws = Z.compostos().filter((w) => (Z.pal(w).pl || []).length && (Z.pal(DE().COMP[w].ult).pl || []).length), certas = ws.filter((w) => Z.pal(DE().COMP[w].ult).pl.some((p) => Z.pal(w).pl.some((q) => q.toLowerCase().endsWith(p.toLowerCase())))); return { n: ws.length, ok: certas.length, certas, falhas: ws.filter((w) => !certas.includes(w)) }; };

  /* palpite de gênero: composto → terminação → indicações, nessa ordem (a ordem é escolha do site) */
  Z.generoPalpite = (w) => { const c = Z.composto(w); if (c && Z.nome(c.ult)) return { g: Z.pal(c.ult).g, por: "composto", det: c.ult };
    const s = Z.generoSufixo(w); if (s) return { g: s.g, por: "terminação", det: "-" + s.s };
    const i = Z.INDIC.find((x) => x.pega(w)); return i ? { g: i.g, por: "indicação", det: i.nome, pct: i.fonte } : null; };
  Z.placarPalpite = (lista) => { const ws = lista || Z.nomes(); let n = 0, ok = 0; const por = { composto: [0, 0], "terminação": [0, 0], "indicação": [0, 0] };
    for (const w of ws) { const p = Z.generoPalpite(w); if (!p) continue; n++; por[p.por][0]++; if (p.g === Z.pal(w).g) { ok++; por[p.por][1]++; } } return { total: ws.length, n, ok, por }; };

  /* ---------- plural: classificação pelas letras ---------- */
  Z.semTrema = (s) => s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/Ä/g, "A").replace(/Ö/g, "O").replace(/Ü/g, "U");
  Z.FAM = { zero: "sem terminação", e: "-e", er: "-er", n: "-n ou -en", s: "-s", outro: "troca o fim da palavra" };
  Z.pluralTipo = (w, forma) => { const p = forma || (Z.pal(w).pl || [])[0]; if (!p) return null; let t;
    if (Z.semTrema(p).startsWith(Z.semTrema(w))) t = p.slice(w.length); else return { t: null, fam: "outro", u: false, p };
    const u = p.slice(0, w.length) !== w, fam = t === "" ? "zero" : t === "e" || t === "se" ? "e" : t === "er" ? "er" : t === "n" || t === "en" || t === "nen" ? "n" : t === "s" ? "s" : "outro";
    return { t: t ? "-" + t : "", fam, u, p }; };
  Z.pluralTxt = (x) => (x.fam === "outro" && !x.t ? Z.FAM.outro : (x.t || "sem terminação") + (x.u ? " com trema" : ""));
  Z.placarPlural = (lista) => { const ws = lista || Z.comPlural(), fam = {}, porG = { m: {}, f: {}, n: {} }; let u = 0;
    for (const k of Object.keys(Z.FAM)) { fam[k] = []; for (const g of "mfn") porG[g][k] = 0; }
    for (const w of ws) { const x = Z.pluralTipo(w); fam[x.fam].push(w); porG[Z.pal(w).g][x.fam]++; if (x.u) u++; }
    return { n: ws.length, fam, porG, trema: u, normais: fam.e.length + fam.n.length + fam.er.length + fam.zero.length }; };
  /* a vogal que ganha trema */
  Z.tremaOnde = (w) => { const p = (Z.pal(w).pl || [])[0]; if (!p) return -1; for (let i = 0; i < w.length; i++) if (p[i] !== w[i]) return i; return -1; };

  /* ---------- maiúsculas: frases de exemplo dos verbetes ---------- */
  Z.frasesMaius = () => { const l = [], vistos = new Set();
    for (const w of Object.keys(DE().PAL).concat(Object.keys(DE().NOM || {}))) for (const [de, en] of Z.pal(w).ex || []) { const t = de.trim();
      if (vistos.has(t) || /\s(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres)\b/.test(t) || t.length > 58 || t.length < 14 || !/^[A-Z\u00c4\u00d6\u00dc]/.test(t) || !/^[A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df ,.!?]+$/.test(t)) continue; const ps = t.split(/\s+/); if (ps.length < 3 || ps.length > 10) continue;
      vistos.add(t); l.push({ de: t, en, w, ps, mai: ps.map((p) => /^[A-Z\u00c4\u00d6\u00dc]/.test(p)) }); } return l; };
  Z.minusc = (t) => t.toLowerCase();

  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const lst = (ws, n) => ws.slice(0, n || 99).map((w) => `<b>${esc(Z.derDieDas(w))}</b>`).join(", ") + (ws.length > (n || 99) ? ` e mais ${ws.length - n}` : "");

  /* nome: "As terminações da fonte contra o dicionário" · matéria: Alemão · tema: DG02 */
  SIM.deGeneroRegras = (el, F) => { let sel = "ung";
    el.insertAdjacentHTML("beforeend", `<div data-v="tb"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), COR = { m: "var(--mod)", f: "var(--warn)", n: "var(--ok)" };
    const desenha = () => { const pl = Z.placarGenero(), x = pl.por.find((k) => k.s === sel) || pl.por[0];
      q("[data-v=tb]").innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${["m", "f", "n"].map((g) => `<div><p style="margin:0 0 6px;font-weight:700;color:${COR[g]}">${Z.ART[g]} · ${Z.GEN[g]}</p><div class="bts" style="gap:6px">${pl.por.filter((k) => k.g === g).map((k) => `<button class="bt peq" data-s="${k.s}" aria-pressed="${k.s === x.s}" style="${k.n && k.ok < k.n ? "border-color:var(--warn)" : ""}${k.n ? "" : ";opacity:.55"}">-${k.s} <small>${k.ok}/${k.n}</small></button>`).join("")}</div></div>`).join("")}</div>`;
      el.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.s; desenha(); }));
      q("[data-v=lt]").innerHTML = `<p style="margin:6px 0"><b>-${x.s}</b>: a fonte diz <b>${Z.GEN[x.g]}</b> (${Z.ART[x.g]}). ${x.n ? `No banco, bate em ${x.ok} de ${x.n}.` : "Nenhuma palavra do banco tem esta terminação."}</p>${x.certas.length ? `<p style="margin:6px 0">Confere: ${lst(x.certas, 12)}.</p>` : ""}${x.falhas.length ? `<p style="margin:6px 0;color:var(--warn)">Foge da regra: ${lst(x.falhas)}.</p>` : ""}`;
      q("[data-v=st]").innerHTML = `Das ${pl.total} palavras do banco, <b>${pl.n}</b> têm uma terminação da tabela, e em <b>${pl.ok}</b> delas o gênero do dicionário é o que a tabela diz. Contado agora. O banco foi montado com as exceções que a própria fonte lista, de propósito: o acerto na língua é maior que o daqui. A terminação só conta quando é um pedaço próprio da palavra (em Haus, o "us" faz parte do ditongo; em Sprung, não sobra vogal antes do "ung").`; };
    SIM.deGeneroRegras._ult = { escolhe: (s) => { sel = s; desenha(); }, est: () => ({ sel, placar: Z.placarGenero() }) }; desenha(); };

  /* nome: "der, die ou das?" · matéria: Alemão · tema: DG02 */
  SIM.deGeneroQuiz = (el, F) => { const MOD = [["regra", "só as que a terminação decide"], ["todas", "todas as do banco"]]; let modo = "regra", r = rng(1), fila = [], w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">palavras</p><div class="bts">${botoes(MOD, "m", modo)}</div></div></div><div class="leitor" data-v="lt"></div>
      <div class="bts" style="justify-content:center">${["m", "f", "n"].map((g) => `<button class="bt" data-o="${g}" style="font-size:18px;min-width:84px">${Z.ART[g]}</button>`).join("")}<button class="bt peq" data-v="prox">outra</button>${OUVIR}</div>${SEMVOZ}<div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), banco = () => (modo === "regra" ? Z.nomes().filter((k) => { const p = Z.generoPalpite(k); return p && p.por !== "indicação"; }) : Z.nomes());
    const prox = () => { if (!fila.length) fila = emb(banco(), r); w = fila.pop(); res = null; desenha(); };
    const responde = (g) => { if (res !== null) return; res = g; feitos++; if (g === Z.pal(w).g) certos++; desenha(); };
    const motivo = () => { const p = Z.generoPalpite(w), g = Z.pal(w).g; if (!p) return "Nenhuma regra deste tema decide esta palavra: ela se aprende com o artigo.";
      const base = p.por === "composto" ? `Palavra composta: a última parte é ${Z.derDieDas(p.det)}` : p.por === "terminação" ? `Terminação ${p.det}: a tabela da fonte diz ${Z.GEN[p.g]}` : `Indicação da fonte (${p.det}, ${p.pct} dos casos): ${Z.GEN[p.g]}`;
      return base + (p.g === g ? "." : `. <b>Esta palavra foge:</b> o dicionário dá ${Z.GEN[g]}.`); };
    const desenha = () => { const p = Z.pal(w);
      q("[data-v=lt]").innerHTML = `<div style="${GRANDE};text-align:center">${esc(w)}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${p.pt}</p>` + (res === null ? "" : fb(res === p.g, `<span lang="de">${esc(Z.derDieDas(w))}</span> (${Z.GEN[p.g]})`) + `<p style="text-align:center;margin:4px 0">${motivo()}</p>`);
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. O gênero é o do dicionário; a explicação diz se alguma regra do tema chegaria nele.`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); q("[data-v=prox]").addEventListener("click", prox); liga(el, "m", (m) => { modo = m; fila = []; prox(); }); if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => Z.derDieDas(w));
    SIM.deGeneroQuiz._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe: (x) => { w = x; res = null; desenha(); }, modo: (m) => { modo = m; fila = []; prox(); }, responde, est: () => ({ w, g: Z.pal(w).g, palpite: Z.generoPalpite(w), res, certos, feitos, modo }) }; prox(); };

  /* nome: "Singular e plural, lado a lado" · matéria: Alemão · tema: DG02 */
  SIM.dePluralLab = (el, F) => { const FS = [["todas", "todos os tipos"]].concat(Object.keys(Z.FAM).map((k) => [k, Z.FAM[k]])); let fam = "todas", w = null, escondido = false, r = rng(1);
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">tipo de plural</p><div class="bts">${botoes(FS, "f", fam)}</div></div></div><div class="leitor" data-v="lt"></div>
      <div class="bts" style="justify-content:center"><button class="bt" data-v="prox">outra palavra</button><button class="bt peq" data-v="esc" aria-pressed="false">esconder o plural e lembrar</button><button class="bt peq" data-v="ver">mostrar</button>${OUVIR}</div>${SEMVOZ}<div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), banco = () => Z.comPlural().filter((k) => fam === "todas" || Z.pluralTipo(k).fam === fam); let visto = true;
    const prox = () => { const b = banco(); w = b[Math.floor(r() * b.length)]; visto = !escondido; desenha(); };
    const marca = (p, i) => (i < 0 ? esc(p) : esc(p.slice(0, i)) + `<span style="color:var(--warn)">${esc(p[i])}</span>` + esc(p.slice(i + 1)));
    const desenha = () => { const p = Z.pal(w), x = Z.pluralTipo(w), i = x.u ? Z.tremaOnde(w) : -1, pl = Z.placarPlural(), fim = x.fam !== "outro" && x.t ? x.p.length - x.t.length + 1 : -1;
      const plHtml = visto ? (fim > 0 ? marca(x.p.slice(0, fim), i) + `<span style="color:var(--ok)">${esc(x.p.slice(fim))}</span>` : marca(x.p, i)) : "?";
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;text-align:center"><div><small style="color:var(--ink3)">singular</small><div lang="de" style="font:700 34px Inter,system-ui,sans-serif">${Z.ART[p.g]} ${esc(w)}</div></div><div><small style="color:var(--ink3)">plural</small><div lang="de" style="font:700 34px Inter,system-ui,sans-serif">die ${plHtml}</div></div></div>
        <p style="text-align:center;margin:10px 0 4px">${p.pt}${visto ? ` · plural: <b>${Z.pluralTxt(x)}</b>${p.pl.length > 1 ? ` · o dicionário dá também: ${p.pl.slice(1).map(esc).join(", ")}` : ""}` : ""}</p></div>`;
      q("[data-v=st]").innerHTML = `No banco (${pl.n} substantivos com plural no dicionário): ${Object.keys(Z.FAM).map((k) => `${Z.FAM[k]} <b>${pl.fam[k].length}</b>`).join("; ")}. Ganham trema no plural: <b>${pl.trema}</b>. O artigo do plural é sempre <b>die</b>. A classificação é comparação de letras feita pelo site; a forma é a do dicionário.`; };
    liga(el, "f", (f) => { fam = f; prox(); }); q("[data-v=prox]").addEventListener("click", prox); q("[data-v=ver]").addEventListener("click", () => { visto = true; desenha(); });
    q("[data-v=esc]").addEventListener("click", (ev) => { escondido = !escondido; ev.target.setAttribute("aria-pressed", escondido); visto = !escondido; desenha(); }); if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => "die " + Z.pal(w).pl[0]);
    SIM.dePluralLab._ult = { semente: (n) => { r = rng(n); prox(); }, poe: (x) => { w = x; visto = !escondido; desenha(); }, familia: (f) => { fam = f; prox(); }, esconde: (v) => { escondido = v; visto = !v; desenha(); }, mostra: () => { visto = true; desenha(); }, est: () => ({ w, fam, tipo: Z.pluralTipo(w), visto, placar: Z.placarPlural() }) }; prox(); };

  /* nome: "Escreva o plural" · matéria: Alemão · tema: DG02 */
  SIM.dePluralEscreve = (el, F) => { const MOD = [["pl", "do singular ao plural"], ["sg", "do plural ao singular"]]; let modo = "pl", r = rng(1), fila = [], w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">sentido</p><div class="bts">${botoes(MOD, "m", modo)}</div></div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), aceitas = () => (modo === "pl" ? Z.pal(w).pl : [w]), mostra = () => (modo === "pl" ? Z.derDieDas(w) : "die " + Z.pal(w).pl[0]);
    const prox = () => { if (!fila.length) fila = emb(Z.comPlural().filter((k) => Z.pluralTipo(k).p !== k), r); w = fila.pop(); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; const t = inp.value.trim().normalize("NFC").replace(/^(der|die|das)\s+/, ""); res = aceitas().includes(t); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const p = Z.pal(w), x = Z.pluralTipo(w);
      q("[data-v=lt]").innerHTML = `<div lang="de" style="${GRANDE};text-align:center">${esc(mostra())}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${modo === "pl" ? "Escreva o plural (só a palavra; as maiúsculas contam)." : "Este é o plural. Escreva o singular (só a palavra; as maiúsculas contam)."} Quer dizer: ${p.pt}.</p>` + (res === null ? "" : fb(res, `<span lang="de">${esc(Z.derDieDas(w))} → die ${p.pl.map(esc).join(" ou ")}</span> (${Z.pluralTxt(x)})`));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. O plural é o do dicionário: a fonte não dá regra que o preveja, e por isso se aprende junto com a palavra.`; };
    liga(el, "m", (m) => { modo = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.dePluralEscreve._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, modo: (m) => { modo = m; prox(); }, poe: (x) => { w = x; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ w, modo, aceitas: aceitas(), res, certos, feitos }) }; prox(); };

  /* nome: "Palavra composta: a última parte manda" · matéria: Alemão · tema: DG02 */
  SIM.deCompostoLab = (el, F) => { let r = rng(1), fila = [], w = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center">${["m", "f", "n"].map((g) => `<button class="bt" data-o="${g}" style="font-size:18px;min-width:84px">${Z.ART[g]}</button>`).join("")}<button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { if (!fila.length) fila = emb(Z.compostos(), r); w = fila.pop(); res = null; desenha(); };
    const responde = (g) => { if (res !== null) return; res = g; feitos++; if (g === Z.pal(w).g) certos++; desenha(); };
    const desenha = () => { const p = Z.pal(w), c = Z.composto(w), u = Z.pal(c.ult), pc = Z.placarComposto(), pp = Z.placarPluralComposto();
      q("[data-v=lt]").innerHTML = `<div lang="de" style="${GRANDE};text-align:center">${esc(w)}</div><p style="text-align:center;margin:8px 0">Partes, pela etimologia do dicionário: ${c.partes.map((x) => `<b lang="de">${esc(x)}</b>`).join(" + ")}. A última parte é <b lang="de">${esc(Z.derDieDas(c.ult))}</b> (${u.pt}).</p>` + (res === null ? `<p style="text-align:center;color:var(--ink2);margin:4px 0">Qual é o artigo da palavra inteira?</p>` : fb(res === p.g, `<span lang="de">${esc(Z.derDieDas(w))}</span> = ${p.pt}`) + `<p style="text-align:center;margin:4px 0">${p.g === u.g ? "O gênero é o da última parte." : "Esta palavra foge: o gênero não é o da última parte."}${(p.pl || []).length && (u.pl || []).length ? ` Plural: <span lang="de">die ${esc(p.pl[0])}</span> (o de ${esc(c.ult)} é <span lang="de">${esc(u.pl[0])}</span>).` : ""}</p>`);
      q("[data-v=st]").innerHTML = `Acertos nesta sessão: ${certos} de ${feitos}. No banco há ${pc.n} compostos cuja última parte também está no banco: o gênero é o da última parte em <b>${pc.ok} de ${pc.n}</b>${pc.falhas.length ? " (foge: " + pc.falhas.join(", ") + ")" : ""}; o plural termina como o plural da última parte em <b>${pp.ok} de ${pp.n}</b>${pp.falhas.length ? " (foge: " + pp.falhas.join(", ") + ")" : ""}. Contado agora.`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCompostoLab._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe: (x) => { w = x; res = null; desenha(); }, responde, est: () => ({ w, g: Z.pal(w).g, ult: Z.composto(w).ult, res, certos, feitos }) }; prox(); };

  /* nome: "Onde vai a letra maiúscula?" · matéria: Alemão · tema: DG02 */
  SIM.deMaiuscula = (el, F) => { let r = rng(1), fila = [], it = null, marc = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra frase</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { if (!fila.length) fila = emb(Z.frasesMaius(), r); it = fila.pop(); marc = it.ps.map(() => false); res = null; desenha(); };
    const confere = () => { if (res !== null) return; res = marc.every((m, i) => m === it.mai[i]); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const cap = (p) => p[0].toUpperCase() + p.slice(1).toLowerCase();
      q("[data-v=lt]").innerHTML = `<p style="text-align:center;color:var(--ink2);margin:4px 0">A frase está toda em minúsculas. Clique nas palavras que devem começar com maiúscula e confira.</p><div lang="de" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0">${it.ps.map((p, i) => `<button class="bt" data-p="${i}" aria-pressed="${marc[i]}" ${res !== null ? "disabled" : ""} style="font-size:20px;padding:6px 9px;${res !== null && it.mai[i] ? "border-color:var(--ok)" : ""}${res !== null && marc[i] && !it.mai[i] ? ";border-color:var(--warn)" : ""}">${esc(res !== null ? p : marc[i] ? cap(p) : p.toLowerCase())}</button>`).join("")}</div>` +
        (res === null ? "" : fb(res, `<span lang="de">${esc(it.de)}</span>`) + `<p style="text-align:center;margin:4px 0">Tradução da fonte: <q lang="en">${esc(it.en)}</q>. Maiúsculas: a primeira palavra da frase e ${it.mai.filter(Boolean).length - 1} no meio dela.</p>`);
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { if (res !== null) return; const i = +b.dataset.p; marc[i] = !marc[i]; desenha(); }));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. As frases são exemplos de uso dos verbetes do dicionário; a resposta é a frase como a fonte a escreve.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deMaiuscula._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, marca: (l) => { marc = it.ps.map((_, i) => l.includes(i)); desenha(); }, confere, est: () => ({ de: it.de, ps: it.ps, mai: it.mai, marc, res, certos, feitos, n: Z.frasesMaius().length }) }; prox(); };
})();
