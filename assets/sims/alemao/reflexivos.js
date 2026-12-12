/* Alemão · verbos reflexivos e verbos com preposição fixa (DG15). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.RFX
     · sent: sentidos de verbo tirados dos verbetes do Wiktionary. O gerador lê no RÓTULO da definição se o sentido é reflexivo (e o caso,
       quando o rótulo diz "accusative reflexive" ou "dative reflexive") e, na MARCA "[with auf (+ accusative)]", a preposição e o caso;
     · tipos: os cinco tipos de reflexivo da Wikipedia ("Reflexive verb") que trazem exemplo em alemão;
     · da: darauf, worauf e as outras 26 palavras (verbete de cada uma), duas para cada uma de 14 preposições;
     · frases: frases dos verbetes, com o pronome reflexivo, a preposição e a palavra com da-/wo- conferidos pelo gerador.
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md):
     · quantos sentidos reflexivos têm o caso dito no rótulo, e o que os exemplos mostram quando o rótulo não diz (placarRx);
     · que caso cada verbo pede depois das preposições de dois casos do DG14 (placarRx().duas);
     · a regra de letras "da/wo + r antes de vogal + preposição" contra as 28 palavras (placarRxDa): regra do site, dita na tela.
   O que é do site e é dito na tela: "sujeito + verbo + pronome" montado com as tabelas para o treino de escrita (rxMonta).
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const COR = { acc: "var(--materia)", dat: "var(--ok)", gen: "var(--acc)" };
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const R = () => DE().RFX;

  /* ---------- núcleo ---------- */
  Z.rxv = (w) => Z.fv(w) || DE().VERB5[w];
  Z.rxSent = () => R().sent;
  Z.rxVerbos = () => [...new Set(Z.rxSent().map((s) => s.v))];
  Z.rxDe = (v) => Z.rxSent().filter((s) => s.v === v);
  Z.RX_FORMAS = ["mich", "mir", "dich", "dir", "sich", "uns", "euch"];
  // o caso do reflexivo de um sentido: o do rótulo; sem rótulo, o que os exemplos da definição mostram; senão, não se sabe (null)
  Z.rxCaso = (s) => s.reflCaso || s.exCaso || null;
  Z.rxDuas = () => Z.ppDoGrupo("duas");
  Z.placarRx = () => { const S = Z.rxSent(), rf = S.filter((s) => s.refl), o = { sent: S.length, verbos: Z.rxVerbos().length, refl: rf.length, soRefl: rf.filter((s) => s.soRefl).length, rotAcc: rf.filter((s) => s.reflCaso === "acc").length, rotDat: rf.filter((s) => s.reflCaso === "dat").length };
    const nada = rf.filter((s) => !s.reflCaso); o.rotNada = nada.length; o.exAcc = nada.filter((s) => s.exCaso === "acc").length; o.exDat = nada.filter((s) => s.exCaso === "dat").map((s) => s.v); o.exNada = nada.filter((s) => !s.exCaso).length;
    o.datVerbos = [...new Set(rf.filter((s) => Z.rxCaso(s) === "dat").map((s) => s.v))];
    o.prepSent = S.filter((s) => s.preps.length).length; o.reflEprep = rf.filter((s) => s.preps.length).length; o.pares = {}; o.duas = {};
    for (const s of S) for (const q of s.preps) { const k = q.prep + "+" + q.caso; (o.pares[k] = o.pares[k] || []).includes(s.v) || o.pares[k].push(s.v); }
    for (const p of Z.rxDuas()) { const a = o.pares[p + "+acc"] || [], d = o.pares[p + "+dat"] || []; if (a.length || d.length) o.duas[p] = { acc: a, dat: d }; }
    o.duasAcc = Object.values(o.duas).reduce((t, x) => t + x.acc.length, 0); o.duasDat = Object.values(o.duas).reduce((t, x) => t + x.dat.length, 0);
    o.nPares = Object.keys(o.pares).length; o.preps = [...new Set(Object.keys(o.pares).map((k) => k.split("+")[0]))];
    return o; };
  Z.rxPrepItens = () => { const l = []; Z.rxSent().forEach((s, k) => s.preps.forEach((q) => l.push({ s, k, q }))); return l; };

  Z.rxDa = () => R().da;
  Z.rxDaLista = () => Object.keys(Z.rxDa());
  Z.rxDaRegra = (ini, prep) => ini + (/^[aeiouäöü]/.test(prep) ? "r" : "") + prep;
  Z.rxDaDe = (ini, prep) => Z.rxDaLista().find((w) => Z.rxDa()[w].ini === ini && Z.rxDa()[w].prep === prep);
  Z.placarRxDa = (regra) => { regra = regra || Z.rxDaRegra; const L = Z.rxDaLista(), ok = L.filter((w) => regra(Z.rxDa()[w].ini, Z.rxDa()[w].prep) === w);
    return { n: L.length, regra: ok.length, foge: L.filter((w) => !ok.includes(w)), comR: L.filter((w) => w !== Z.rxDa()[w].ini + Z.rxDa()[w].prep).length, preps: R().daPreps.slice() }; };

  Z.rxFrases = () => R().frases;
  Z.rxItens = (filtro) => { const l = []; Z.rxFrases().forEach((f) => f.p.forEach((q, j) => { if (!filtro || filtro(q, f)) l.push({ f, q, j }); })); return l; };
  Z.rxCor = (q) => (q.tipo === "r" ? "var(--acc)" : COR[q.caso]);
  Z.rxFraseHtml = (f, tam, o) => { o = o || {}; let h = "", pos = 0;
    f.p.forEach((q, j) => { h += esc(f.f.slice(pos, q.i)); const so = o.so === undefined || o.so === j;
      const dentro = o.lacuna === j ? "____" : esc(q.t);
      h += so ? `<span style="font-weight:700;color:${o.semCor ? "var(--ink)" : Z.rxCor(q)};${o.semCor || q.tipo === "r" ? "text-decoration:underline" : ""}">${dentro}</span>` : esc(q.t); pos = q.i + q.t.length; });
    return `<span lang="de" style="font-size:${tam || 20}px;font-weight:600">${h}${esc(f.f.slice(pos))}</span>`; };
  Z.rxSuj = (col) => DE().CASOS.pron.nom[col];
  Z.rxPorque = (q, f) => { const s = Z.rxSent()[f.s];
    if (q.tipo === "r") { const quem = f.imp && q.col === 1 ? "imperativo (quem ouve é du)" : `sujeito na coluna de ${Z.rxSuj(q.col)}`;
      return `${q.t} é o reflexivo de ${Z.rxSuj(q.col)} (${quem})` + (q.forma ? `, na forma do ${Z.casoNome(q.forma)}` : `; nesta pessoa a forma é a mesma no acusativo e no dativo${q.caso ? ` (o rótulo do dicionário diz ${Z.casoNome(q.caso)})` : ""}`) + `. Rótulo do verbete de ${f.v}: "${s.rot}"`; }
    if (q.tipo === "d") return `${q.t} = ${Z.rxDa()[q.w].ini}${q.w !== Z.rxDa()[q.w].ini + q.prep ? " + r" : ""} + ${q.prep}; o dicionário marca ${f.v} com ${q.prep} (+ ${Z.casoNome(q.caso)})`;
    return `o dicionário marca ${f.v} com ${q.prep} (+ ${Z.casoNome(q.caso)})` + (q.conf ? `; ${q.comp} é uma forma do ${Z.casoNome(q.caso)} nas tabelas do site` : `; o complemento tem palavra fora das tabelas do site, e a forma não foi conferida`); };
  Z.placarRxFrases = () => { const F = Z.rxFrases(), I = Z.rxItens(), r = I.filter((x) => x.q.tipo === "r");
    return { frases: F.length, pedacos: I.length, r: r.length, rAcc: r.filter((x) => x.q.forma === "acc").length, rDat: r.filter((x) => x.q.forma === "dat").length, rIgual: r.filter((x) => !x.q.forma).length,
      p1: I.filter((x) => x.q.tipo === "p" && x.q.conf).length, p0: I.filter((x) => x.q.tipo === "p" && !x.q.conf).length, d: I.filter((x) => x.q.tipo === "d").length, imp: F.filter((f) => f.imp).length,
      rp: F.filter((f) => f.p.some((q) => q.tipo === "r") && f.p.some((q) => q.tipo !== "r")).length, verbos: new Set(F.map((f) => f.v)).size }; };

  // "sujeito + verbo no presente + pronome reflexivo", montado com as tabelas; i = pessoa do verbo (0 a 5: ich, du, er, wir, ihr, sie)
  Z.RX_COL = [0, 1, 2, 5, 6, 7];
  Z.rxMonta = (v, i, caso) => { const x = Z.rxv(v); if (!x) return null; const col = Z.RX_COL[i], pron = Z.reflForma(col, caso || "acc"), suj = Z.PRONV[i];
    const faz = (f) => { const ps = f.split(" "); return [suj, ps[0], pron].concat(ps.slice(1)).join(" "); };
    return { suj, pron, col, forma: x.pres[i][0], texto: faz(x.pres[i][0]), aceitas: x.pres[i].map(faz) }; };
  // sentidos que servem ao treino de escrita: só reflexivos e com algum exemplo da fonte (da definição ou das frases do tema) em que o
  // reflexivo é de 1ª ou 2ª pessoa (assim ficam de fora os sentidos só de coisa, como "das gehört sich"); em ich e du o caso tem de estar dito
  Z.rxComPessoa = (s) => { const k = Z.rxSent().indexOf(s), txt = s.exs.map((e) => e[0]).concat(Z.rxFrases().filter((f) => f.s === k).map((f) => f.f)).join(" ");
    return /(^|[^A-Za-z\u00e4\u00f6\u00fc\u00df])(mich|mir|dich|dir|uns|euch)(?![A-Za-z\u00e4\u00f6\u00fc\u00df])/.test(txt); };
  Z.rxTreino = () => Z.rxSent().filter((s) => s.soRefl && Z.rxv(s.v) && Z.rxComPessoa(s));
  Z.rxTreinoOk = (s, i) => i > 1 || !!Z.rxCaso(s);

  /* ---------- laboratórios ---------- */
  const sentHtml = (s) => `<div data-d style="margin:10px auto;max-width:660px;border-left:3px solid ${s.refl ? "var(--acc)" : COR[s.preps[0].caso]};padding:2px 12px">
      <p style="margin:2px 0"><b>${esc(s.pt)}</b> · ${s.refl ? `reflexivo${s.soRefl ? "" : " (o rótulo diz que nem sempre)"}${s.reflCaso ? `, ${Z.casoNome(s.reflCaso)} pelo rótulo` : s.exCaso ? `; o rótulo não diz o caso, os exemplos mostram ${Z.casoNome(s.exCaso)}` : "; o rótulo não diz o caso"}` : "não reflexivo"}${s.preps.length ? " · " + s.preps.map((q) => `<b lang="de">${q.prep}</b> + ${Z.casoNome(q.caso)}`).join(", ") : ""}</p>
      <p style="margin:2px 0;color:var(--ink2)" lang="en">${esc(s.en)}</p>${s.exs.map((e) => `<p style="margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}</div>`;

  /* nome: "Cada verbo: o que o dicionário marca" · matéria: Alemão · tema: DG15 */
  SIM.deRxLista = (el, F) => { const VS = Z.rxVerbos().slice().sort((a, b) => Z.chaveOrdem(a) < Z.chaveOrdem(b) ? -1 : 1); let v = "freuen";
    el.insertAdjacentHTML("beforeend", `<div style="padding:10px 18px 0"><div class="bts" style="margin:4px 0">${VS.map((w) => `<button class="bt peq" lang="de" data-a="${w}" aria-pressed="${w === v}">${w}</button>`).join("")}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const S = Z.rxDe(v), x = Z.rxv(v);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${S.some((s) => s.soRefl) && S.every((s) => s.refl) ? "sich " : ""}${esc(v)}</span> <span style="color:var(--ink2)">· ${esc(x.pt)}</span></p>${S.map(sentHtml).join("")}</div>`;
      q("[data-v=st]").textContent = `${S.length === 1 ? "Um sentido deste verbo entrou" : S.length + " sentidos deste verbo entraram"} no tema (o verbete tem outros). Rótulo, marca "[with …]" e exemplos como no Wiktionary, em inglês (CC BY-SA); a linha em português é do site.`; };
    liga(el, "a", (w) => { v = w; desenha(); });
    SIM.deRxLista._ult = { poe: (w) => { v = w; el.querySelectorAll("[data-a]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.a === w)); desenha(); }, verbos: () => VS, est: () => ({ v, blocos: el.querySelectorAll("[data-d]").length, sent: Z.rxDe(v).length }) }; desenha(); };

  /* nome: "As marcas do dicionário em números" · matéria: Alemão · tema: DG15 */
  SIM.deRxRegra = (el, F) => { let modo = "refl";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["refl", "o caso do reflexivo"], ["prep", "preposição e caso"], ["duas", "as de dois casos"], ["da", "da- e wo-"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), vs = (l) => `<td lang="de" style="text-align:left">${l.join(", ") || "—"}</td>`;
    const desenha = () => { const P = Z.placarRx();
      if (modo === "refl") { const S = Z.rxSent().filter((s) => s.refl);
        q("[data-v=lt]").innerHTML = tab(["verbo", "sentido (site)", "rótulo do verbete", "caso pelo rótulo", "caso pelos exemplos"], S.map((s) => `<tr data-w><th lang="de" style="text-align:left">${s.v}</th><td style="text-align:left">${esc(s.pt)}</td><td lang="en" style="text-align:left">${esc(s.rot)}</td><td>${s.reflCaso ? Z.casoNome(s.reflCaso) : "—"}</td><td>${s.exCaso ? Z.casoNome(s.exCaso) : "—"}</td></tr>`).join(""));
        q("[data-v=st]").textContent = `${P.refl} sentidos com "reflexive" no rótulo (${P.soRefl} sem "or", "often" ou "sometimes"). O rótulo diz o caso em ${P.rotAcc + P.rotDat}: acusativo em ${P.rotAcc}, dativo em ${P.rotDat}. Nos outros ${P.rotNada}, os exemplos da definição mostram mich ou dich em ${P.exAcc}, mir ou dir em ${P.exDat.length} (${P.exDat.join(", ") || "nenhum"}) e não mostram nada em ${P.exNada}. Onde rótulo e exemplos falam, concordam (o gerador confere).`; }
      else if (modo === "prep") { const K = Object.keys(P.pares).sort((a, b) => P.pares[b].length - P.pares[a].length || (a < b ? -1 : 1));
        q("[data-v=lt]").innerHTML = tab(["preposição", "caso", "verbos", "quantos"], K.map((k) => { const [p, c] = k.split("+"); return `<tr data-w><th lang="de" style="text-align:left">${p}</th><td style="color:${COR[c]};font-weight:700">${Z.casoNome(c)}</td>${vs(P.pares[k])}<td>${P.pares[k].length}</td></tr>`; }).join(""));
        q("[data-v=st]").textContent = `${P.prepSent} sentidos com preposição e caso na marca "[with …]" (${P.reflEprep} deles também reflexivos): ${P.nPares} pares "preposição + caso" com ${P.preps.length} preposições. Em todos, o caso é um dos que o verbete da preposição dá (DG14); o gerador confere.`; }
      else if (modo === "duas") { const K = Object.keys(P.duas);
        q("[data-v=lt]").innerHTML = tab(["preposição de dois casos", "verbos com acusativo", "verbos com dativo"], K.map((p) => `<tr data-w><th lang="de" style="text-align:left">${p}</th>${vs(P.duas[p].acc)}${vs(P.duas[p].dat)}</tr>`).join(""));
        q("[data-v=st]").textContent = `Das ${Z.rxDuas().length} preposições de dois casos do DG14, ${K.length} aparecem como preposição fixa de algum verbo do tema: ${P.duasAcc} pares verbo + preposição com acusativo e ${P.duasDat} com dativo. Aqui a pergunta "lugar ou direção?" não decide: o caso vem na marca do verbete, verbo por verbo.`; }
      else { const D = Z.placarRxDa();
        q("[data-v=lt]").innerHTML = tab(["preposição", "da-", "tradução (site)", "wo-", "tradução (site)", "regra de letras"], D.preps.map((p) => { const a = Z.rxDaDe("da", p), b = Z.rxDaDe("wo", p), ok = Z.rxDaRegra("da", p) === a && Z.rxDaRegra("wo", p) === b; return `<tr data-w><th lang="de" style="text-align:left">${p}</th><td lang="de" style="font-weight:700">${a}</td><td style="text-align:left">${esc(Z.rxDa()[a].pt)}</td><td lang="de" style="font-weight:700">${b}</td><td style="text-align:left">${esc(Z.rxDa()[b].pt)}</td><td style="font-weight:700;color:${ok ? "var(--ok)" : "var(--warn)"}">${ok ? "sim" : "não"}</td></tr>`; }).join(""));
        q("[data-v=st]").textContent = `${D.n} palavras, duas para cada uma de ${D.preps.length} preposições. A regra de letras "da ou wo + r, se a preposição começa por vogal, + preposição" (do site) dá a palavra do dicionário em ${D.regra} de ${D.n}; ${D.comR} levam o r. O verbete de dabei diz o que a palavra faz: "${Z.rxDa().dabei.en}".`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deRxRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Que pronome reflexivo falta? Nas frases da fonte" · matéria: Alemão · tema: DG15 */
  SIM.deRxPron = (el, F) => { const I = Z.rxItens((x) => x.tipo === "r"); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center">${Z.RX_FORMAS.map((o) => `<button class="bt" lang="de" data-o="${o}">${o}</button>`).join("")}</div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === I[k].q.t) certos++; desenha(); };
    const desenha = () => { const it = I[k], f = it.f, x = it.q;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0">${Z.rxFraseHtml(f, 22, res === null ? { so: it.j, lacuna: it.j, semCor: true } : { so: it.j })}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Verbo: <b lang="de">${esc(f.v)}</b> (${esc(Z.rxSent()[f.s].pt)}). Que pronome reflexivo vai no lugar vazio?</p>` : fb(res === x.t, `<span lang="de">${esc(x.t)}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(Z.rxPorque(x, f))}.</p>` + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res !== null && b.dataset.o === x.t ? "var(--ok)" : ""; });
      const P = Z.placarRxFrases(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${P.r} pronomes reflexivos nas frases dos verbetes: ${P.rAcc} na forma do acusativo (mich, dich), ${P.rDat} na do dativo (mir, dir) e ${P.rIgual} em pessoas em que as duas formas são iguais (sich, uns, euch).`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRxPron._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => I.length, itens: () => I, est: () => ({ f: I[k].f.f, certa: I[k].q.t, res, certos, feitos }) }; desenha(); };

  /* nome: "Que preposição o verbo pede?" · matéria: Alemão · tema: DG15 */
  SIM.deRxPrep = (el, F) => { const I = Z.rxPrepItens(), TODAS = Z.placarRx().preps; let r = rng(1), k = 0, ops = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    // distratores: preposições que o dicionário NÃO marca em nenhum dos sentidos deste verbo que entraram no tema
    const monta = () => { const it = I[k], dele = new Set(Z.rxDe(it.s.v).flatMap((s) => s.preps.map((x) => x.prep))); ops = Z.emb([it.q.prep].concat(Z.emb(TODAS.filter((p) => !dele.has(p)), r).slice(0, 4)), r); res = null; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; monta(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === I[k].q.prep) certos++; desenha(); };
    const semMarca = (en) => en.replace(/\s*\[with [^\]]*\]?/g, "").replace(/\s*\[[^\]]*$/, "").trim();
    const desenha = () => { const it = I[k], s = it.s, x = it.q, outras = s.preps.filter((y) => y !== x);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${s.refl && s.soRefl ? "sich " : ""}${esc(s.v)} + ?</span></p>
        <p style="text-align:center;margin:2px 0"><b>${esc(s.pt)}</b>${x.glosa ? ` · a preposição que diz <span lang="en">"${esc(x.glosa)}"</span>` : ""}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)" lang="en">${esc(semMarca(s.en))}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que preposição o dicionário marca neste sentido?</p>` : fb(res === x.prep, `<span lang="de">${s.refl && s.soRefl ? "sich " : ""}${esc(s.v)} ${esc(x.prep)}</span> + ${Z.casoNome(x.caso)}`) + `<p style="text-align:center;margin:4px 0">Marca do verbete: <span lang="en">${esc((s.en.match(/\[with [^\]]*\]?/) || [""])[0])}</span>${outras.length ? `. No mesmo sentido o verbete marca também ${outras.map((y) => `<span lang="de">${y.prep}</span> (+ ${Z.casoNome(y.caso)})`).join(" e ")}` : ""}.</p>${s.exs.slice(0, 2).map((e) => `<p style="text-align:center;margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}`}</div>`;
      q("[data-v=ops]").innerHTML = ops.map((o) => `<button class="bt" lang="de" data-o="${o}" ${res !== null ? "disabled" : ""} style="${res !== null && o === x.prep ? "border-color:var(--ok)" : ""}">${o}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} pares "sentido + preposição" tirados das marcas dos verbetes. As opções erradas são preposições que o dicionário não marca em nenhum dos sentidos deste verbo que entraram no tema.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRxPrep._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; monta(); }, responde, n: () => I.length, itens: () => I, est: () => ({ v: I[k].s.v, certa: I[k].q.prep, caso: I[k].q.caso, ops: ops.slice(), res, certos, feitos }) }; monta(); };

  /* nome: "Preposição de dois casos depois do verbo: acusativo ou dativo?" · matéria: Alemão · tema: DG15 */
  SIM.deRxCaso = (el, F) => { const I = Z.rxPrepItens().filter((x) => Z.rxDuas().includes(x.q.prep)); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center">${[["acc", "acusativo"], ["dat", "dativo"]].map(([c, n]) => `<button class="bt" data-o="${c}">${n}</button>`).join("")}</div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === I[k].q.caso) certos++; desenha(); };
    const desenha = () => { const it = I[k], s = it.s, x = it.q, P = Z.placarRx().duas[x.prep];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${s.refl && s.soRefl ? "sich " : ""}${esc(s.v)} ${esc(x.prep)} + ?</span></p><p style="text-align:center;margin:2px 0"><b>${esc(s.pt)}</b></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0"><b lang="de">${esc(x.prep)}</b> aceita acusativo e dativo (DG14). Com este verbo, qual dos dois o dicionário marca?</p>` : fb(res === x.caso, `<span lang="de">${esc(s.v)} ${esc(x.prep)}</span> + ${Z.casoNome(x.caso)}`) + `<p style="text-align:center;margin:4px 0">Marca do verbete: <span lang="en">${esc((s.en.match(/\[with [^\]]*\]?/) || [""])[0])}</span>.</p><p style="text-align:center;margin:4px 0">No tema, <span lang="de">${esc(x.prep)}</span> como preposição fixa: acusativo com ${P.acc.length} ${P.acc.length === 1 ? "verbo" : "verbos"}, dativo com ${P.dat.length}.</p>${s.exs.slice(0, 2).map((e) => `<p style="text-align:center;margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}`}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res !== null && b.dataset.o === x.caso ? "var(--ok)" : ""; });
      const T = Z.placarRx(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} pares "sentido + preposição de dois casos". Contando cada verbo uma vez por preposição: ${T.duasAcc} com acusativo e ${T.duasDat} com dativo. Não há regra na fonte: vale a marca de cada verbete.`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRxCaso._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => I.length, itens: () => I, est: () => ({ v: I[k].s.v, prep: I[k].q.prep, certa: I[k].q.caso, res, certos, feitos }) }; desenha(); };

  /* nome: "darauf e worauf: monte e desmonte" · matéria: Alemão · tema: DG15 */
  SIM.deRxDa = (el, F) => { const L = Z.rxDaLista(), PS = R().daPreps; let modo = "monta", r = rng(1), k = 0, ops = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["monta", "montar"], ["separa", "desmontar"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => (modo === "monta" ? L[k] : Z.rxDa()[L[k]].prep);
    const monta = () => { const w = L[k], x = Z.rxDa()[w];
      if (modo === "monta") { const outro = Z.rxDaDe(x.ini === "da" ? "wo" : "da", x.prep), mesmos = Z.emb(L.filter((y) => Z.rxDa()[y].ini === x.ini && y !== w), r).slice(0, 2); ops = Z.emb([w, outro].concat(mesmos), r); }
      else ops = Z.emb([x.prep].concat(Z.emb(PS.filter((p) => p !== x.prep), r).slice(0, 3)), r);
      res = null; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * L.length); } while (n === k); k = n; monta(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === certa()) certos++; desenha(); };
    const desenha = () => { const w = L[k], x = Z.rxDa()[w], comR = w !== x.ini + x.prep;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" style="${GRANDE}">${modo === "monta" ? esc(x.prep) + " + " + (x.ini === "da" ? "„isso“" : "„o quê?“") + " = ?" : esc(w) + " = " + x.ini + " + ?"}</span></p>
        ${res === null ? `<p style="text-align:center;margin:6px 0">${modo === "monta" ? `Que palavra o dicionário tem para <b lang="de">${esc(x.prep)}</b> ${x.ini === "da" ? "apontando para uma coisa já dita (da-)" : "numa pergunta sobre uma coisa (wo-)"}?` : "Que preposição está dentro desta palavra?"}</p>` : fb(res === certa(), `<span lang="de">${esc(w)} = ${x.ini}${comR ? " + r" : ""} + ${esc(x.prep)}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(x.pt)} · definição do verbete: <span lang="en">"${esc(x.en)}"</span></p>${x.et ? `<p style="text-align:center;margin:4px 0;color:var(--ink2)">Etimologia do verbete: <span lang="en">${esc(x.et)}</span></p>` : ""}${x.exs.slice(0, 1).map((e) => `<p style="text-align:center;margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}`}</div>`;
      q("[data-v=ops]").innerHTML = ops.map((o) => `<button class="bt" lang="de" data-o="${o}" ${res !== null ? "disabled" : ""} style="${res !== null && o === certa() ? "border-color:var(--ok)" : ""}">${o}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const D = Z.placarRxDa(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${D.n} palavras dos verbetes baixados. Regra de letras do site ("r" quando a preposição começa por vogal): ${D.regra} de ${D.n}.`; };
    liga(el, "m", (m) => { modo = m; monta(); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRxDa._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); monta(); }, poe: (i) => { k = i; monta(); }, responde, n: () => L.length, lista: () => L, est: () => ({ w: L[k], modo, certa: certa(), ops: ops.slice(), res, certos, feitos }) }; monta(); };

  /* nome: "Clique no pronome reflexivo e na preposição do verbo" · matéria: Alemão · tema: DG15 */
  SIM.deRxFrase = (el, F) => { const FS = Z.rxFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), ROT = { r: "pronome reflexivo", p: "preposição do verbo", d: "palavra com da- ou wo-" };
    // alvo: o pronome reflexivo, a palavra com da-/wo- e a PREPOSIÇÃO (só ela, sem o complemento)
    const alvo = () => { const f = FS[k], T = Z.sepTokens(f), a = []; T.forEach((t, j) => { if (f.p.some((x) => t.i >= x.i && t.i < x.i + (x.tipo === "p" ? x.tok.length : x.t.length))) a.push(j); }); return a; };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo(), s = Z.rxSent()[f.s], tipos = [...new Set(f.p.map((x) => x.tipo))];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Verbo: <b lang="de">${esc(f.v)}</b> (${esc(s.pt)}). Clique ${a.length === 1 ? "na palavra" : "nas " + a.length + " palavras"} que o verbo traz consigo: ${tipos.map((t) => ROT[t]).join(", ")}. Depois confira.</p>` : fb(res, f.p.map((x) => `<span lang="de">${esc(x.tipo === "p" ? x.tok : x.t)}</span> (${ROT[x.tipo]})`).join(" e ")) + f.p.map((x) => `<p style="text-align:center;margin:4px 0">${esc(Z.rxPorque(x, f))}.</p>`).join("") + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      const P = Z.placarRxFrases(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${P.frases} frases dos verbetes de ${P.verbos} verbos, ${P.pedacos} marcas: ${P.r} pronomes reflexivos, ${P.p1 + P.p0} preposições (${P.p1} com o complemento conferido nas tabelas) e ${P.d} palavras com da- ou wo-. Em ${P.rp} frases o verbo traz o reflexivo e a preposição juntos.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRxFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "Escreva: sujeito, verbo e pronome reflexivo" · matéria: Alemão · tema: DG15 */
  SIM.deRxEscreve = (el, F) => { const S = Z.rxTreino(); let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;width:300px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const caso = () => Z.rxCaso(S[it.k]) || "acc", mont = () => Z.rxMonta(S[it.k].v, it.i, caso());
    const prox = () => { let n; do { n = { k: Math.floor(r() * S.length), i: Math.floor(r() * 6) }; } while ((it && n.k === it.k) || !Z.rxTreinoOk(S[n.k], n.i)); it = n; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; const t = inp.value.trim().replace(/\s+/g, " ").replace(/[.!]$/, "").normalize("NFC"); res = mont().aceitas.includes(t); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const s = S[it.k], m = mont(), c = Z.rxCaso(s), igual = it.i > 1;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(m.suj)} · sich ${esc(s.v)}</span></p>
        <p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(s.pt)} · ${it.i === 2 ? "er = ele" : it.i === 5 ? "sie = eles, elas" : esc(m.suj) + " = " + esc(DE().CASOS.pron.cols[m.col][1])}</p>
        <p style="text-align:center;margin:6px 0">Escreva no presente: sujeito, verbo e pronome reflexivo${Z.rxv(s.v).sep ? " (verbo separável: a partícula vai para o fim)" : ""}.${igual ? "" : c ? ` O reflexivo deste sentido é ${Z.casoNome(c)} (${s.reflCaso ? "rótulo do dicionário" : "pelos exemplos do verbete"}).` : ""}</p>
        ${res === null ? "" : fb(res, `<span lang="de">${esc(m.texto)}</span>`) + `<p style="text-align:center;margin:4px 0">Presente de ${esc(s.v)} com ${esc(m.suj)}: <b lang="de">${esc(m.forma)}</b>; reflexivo de ${esc(m.suj)}: <b lang="de">${esc(m.pron)}</b>${igual ? " (igual no acusativo e no dativo)" : ""}. Frase montada pelo site com as tabelas.</p>` + (res ? "" : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">Você escreveu: <span lang="de">${esc(inp.value)}</span></p>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${S.length} sentidos que o dicionário rotula só como reflexivos e que têm, nas fontes, exemplo com mich, mir, dich, dir, uns ou euch. Com ich e du só entram os sentidos em que o rótulo ou os exemplos dizem o caso (mich ou mir); nas outras pessoas a forma é a mesma nos dois casos.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deRxEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (v, i, trecho) => { it = { k: S.findIndex((s) => s.v === v && (!trecho || s.en.includes(trecho))), i }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, sent: () => S, est: () => ({ v: S[it.k].v, i: it.i, aceitas: mont().aceitas, caso: caso(), res, certos, feitos }) }; prox(); };
})();
