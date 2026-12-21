/* Japonês · querer, poder e dever (JG17).
   Tudo sai de SIM.JA.DEVER (GERADO: "Japanese potential form conjugation (mizenkei base)" e as seções do desiderativo, da
   obrigação e da forma -te + wa das páginas de conjugação da Wikipedia; verbetes たい, たがる e できる do Wiktionary).
   Do site, e medido (placares calculados na hora):
   - o potencial pela regra: grupo 1 = a última letra vai para a coluna do e + る; grupo 2 = tira o る + (ら)れる; os irregulares
     vêm da tabela. Medido na tabela da fonte e no banco do JG09;
   - o -tai pela regra: forma contínua (a de -masu sem o ます) + たい; medido na tabela "ren'yōkei + -tai" do verbete;
     as formas do -tai seguem a regra dos adjetivos em -i (JG11), conferida nas duas formas que o verbete escreve;
   - o começo das frases de dever e de proibição (-nakereba, -neba, -eba, -te wa) montado pelas regras do JG09 ao JG12 e procurado
     no negrito das frases da fonte. O verbo de cada frase é leitura do site (tabela DV_PROT, dita na tela);
   - o montador junta essas regras para qualquer verbo do banco: o resultado é montagem do site, dito na tela. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const DV = () => J().DEVER;
  const neg = (jpTxt, ps, tam) => { let s = jpTxt; (ps || []).forEach((p) => { const i = s.lastIndexOf(p); if (i >= 0) s = s.slice(0, i) + "\u0001" + p + "\u0002" + s.slice(i + p.length); });
    return jp(s.replace(/\u0001/g, `<b style="color:var(--materia)">`).replace(/\u0002/g, "</b>"), tam); };
  Z.dvNeg = neg;

  /* ---------------- potencial */
  Z.DV_SEC = { godan: "grupo 1", ichidan: "grupo 2", irreg: "irregulares e verbos em -suru" };
  Z.dvPot = () => DV().pot;
  Z.dvPotRegra = (x, o) => { o = o || {};
    if (x.sec === "godan") { const u = x.k.slice(-1), n = Z.vbKana(u, o.estraga ? "a" : "e"); if (!n) return null;
      return { k: x.k.slice(0, -1) + n.h + "る", passos: [`grupo 1: a última letra ${u} vai para a coluna do ${o.estraga ? "a" : "e"}: ${n.h}`, "junta る"] }; }
    if (x.sec === "ichidan") return { k: x.k.slice(0, -1) + (o.estraga ? "させる" : "(ら)れる"), passos: ["grupo 2: tira o る", o.estraga ? "junta させる" : "junta (ら)れる (o ら pode cair na fala: ra-nuki)"] };
    return null; };
  Z.dvPotBate = (x, o) => { const g = Z.dvPotRegra(x, o); if (!g) return null; if (g.k === x.pot[0].k) return "pri"; return x.pot.some((p) => p.k === g.k) ? "var" : "nao"; };
  Z.placarDvPot = (o) => { const p = { godan: { total: 0, bate: 0 }, ichidan: { total: 0, bate: 0 }, foge: [] };
    Z.dvPot().forEach((x) => { if (!p[x.sec]) return; p[x.sec].total++; const b = Z.dvPotBate(x, o); if (b === "pri") p[x.sec].bate++; else p.foge.push(x.k); }); return p; };
  /* 見(ら)れる → a forma longa e a curta */
  Z.dvExpande = (k) => { const m = k.match(/^(.*)\(([^)]+)\)(.*)$/); return m ? [m[1] + m[2] + m[3], m[1] + m[3]] : [k]; };
  /* banco do JG09: a regra (com o ら) contra a forma potencial que a tabela do JG09 escreve */
  Z.dvPotBanco = (o) => { o = o || {}; return Z.vbs().filter((v) => v.f.pot).map((v) => { let k = null, r = null, via = "regra";
    if (v.grupo === "godan") { const b = Z.vbRadical(v, o.estraga ? "a" : "e"); if (b) { k = b.k + "る"; r = b.r + "ru"; } }
    else if (v.grupo === "ichidan") { const b = Z.vbRadical(v, "i"); if (b) { k = b.k + (o.estraga ? "させる" : "られる"); r = b.r + (o.estraga ? "saseru" : "rareru"); } }
    else { via = "tabela"; const x = Z.dvPot().find((y) => y.k === v.k); if (x) { k = Z.dvExpande(x.pot[0].k)[0]; r = Z.dvExpande(x.pot[0].r)[0]; } }
    return { v, k, r, via, bate: k === v.f.pot.k && r === v.f.pot.r }; }); };

  /* ---------------- querer: -tai */
  Z.dvTaiDemo = () => DV().taiDemo;
  Z.DV_IRR = { "来る": "kuru", "する": "suru" };
  Z.dvTaiRegra = (d, o) => { o = o || {};
    if (d.grupo === "godan" || d.grupo === "ichidan") { const v = { k: d.kana, r: Z.romaji(d.kana), grupo: d.grupo }, b = Z.vbRadical(v, o.estraga ? "a" : "i"); if (!b) return null;
      return { kana: b.k + "たい", r: b.r + "tai", via: "regra", passos: [d.grupo === "godan" ? `forma contínua: ${b.sai} → ${b.entra} (a mesma de ${b.k}ます)` : `forma contínua: tira o る (a mesma de ${b.k}ます)`, "junta たい"] }; }
    const v = Z.vbs().find((x) => x.k === d.k && x.grupo === Z.DV_IRR[d.k]); if (!v || !v.f.masu) return null; const st = v.f.masu.r.replace(/masu$/, "");
    return { kana: null, r: st + "tai", via: "banco", passos: [`irregular: a forma polida ${v.f.masu.k} (${v.f.masu.r}) vem da tabela do JG09`, `tira o ます e junta たい: ${st}tai`] }; };
  Z.dvTaiBate = (d, o) => { const g = Z.dvTaiRegra(d, o); if (!g) return false; return g.kana ? d.tai.includes(g.kana) : d.tai.some((t) => Z.romaji(t) === g.r); };
  Z.placarDvTai = (o) => { const p = { regra: { total: 0, bate: 0 }, irreg: { total: 0, bate: 0 }, foge: [] };
    Z.dvTaiDemo().forEach((d) => { const c = d.grupo === "irregular" ? p.irreg : p.regra; c.total++; if (Z.dvTaiBate(d, o)) c.bate++; else p.foge.push(d.k); }); return p; };
  /* as formas do -tai pela regra dos adjetivos em -i (JG11): o verbete escreve duas */
  Z.DV_TAI_F = { neg: "negativa", past: "passado", negpast: "negativa no passado", te: "forma -te", ba: "condicional (-ba)" };
  Z.dvTaiFormas = (k, r) => { const a = { k, r, tipo: "i" }, out = {}; Object.keys(Z.DV_TAI_F).forEach((f) => { const g = Z.ajRegra(a, f); if (g) out[f] = g.alts[0]; }); return out; };
  Z.DV_TAI_FONTE = [{ dic: "死ぬ", r: "shinu", grupo: "godan", forma: "neg", fonte: "死にたくない" }, { dic: "食べる", r: "taberu", grupo: "ichidan", forma: "past", fonte: "食べたかった" }];
  Z.placarDvTaiAdj = () => { const p = { total: 0, bate: 0 }; Z.DV_TAI_FONTE.forEach((x) => { p.total++; const b = Z.vbRadical({ k: x.dic, r: x.r, grupo: x.grupo }, "i");
    const f = b && Z.dvTaiFormas(b.k + "たい", b.r + "tai")[x.forma]; if (f && f.k === x.fonte) p.bate++; }); return p; };

  /* ---------------- dever e proibição: o começo da frase montado pelas regras */
  /* o verbo de cada frase (leitura do site): [verbo, leitura, grupo, construção, palavra da frente] */
  Z.DV_PROT = { "すればいい": ["する", "suru", "suru", "ba"], "会えばよろしい": ["会う", "au", "godan", "ba"], "勉強しなければならない": ["する", "suru", "suru", "nakereba", "勉強"],
    "用心しなければならない": ["する", "suru", "suru", "nakereba", "用心"], "慎まねばならぬ": ["慎む", "tsutsushimu", "godan", "neba"], "勉強しなければいけない": ["する", "suru", "suru", "nakereba", "勉強"],
    "しなければいけません": ["する", "suru", "suru", "nakereba"], "太らなければだめだ": ["太る", "futoru", "godan", "nakereba"],
    "してはいけない": ["する", "suru", "suru", "tewa"], "させてはならない": ["させる", "saseru", "ichidan", "tewa"], "言ってはだめだ": ["言う", "iu", "godan", "tewa"] };
  const banco = (v) => Z.vbs().find((x) => x.k === v.k && x.grupo === v.grupo) || null;
  Z.dvNai = (v) => { if (v.grupo === "suru" || v.grupo === "kuru") { const b = banco(v); return b && b.f.nai ? { k: b.f.nai.k, r: b.f.nai.r, via: "banco" } : null; } const g = Z.vbRegra(v, "nai"); return g ? { k: g.k, r: g.r, via: "regra" } : null; };
  Z.dvBa = (v) => { if (v.grupo === "suru" || v.grupo === "kuru") { const b = banco(v); return b && b.f.ba ? { k: b.f.ba.k, r: b.f.ba.r, via: "banco" } : null; }
    const b = Z.vbRadical(v, "e"); if (!b) return null; return v.grupo === "ichidan" ? { k: b.k + "れば", r: b.r + "reba", via: "regra" } : { k: b.k + "ば", r: b.r + "ba", via: "regra" }; };
  Z.dvTe = (v) => { if (v.grupo === "suru" || v.grupo === "kuru") { const b = banco(v); return b && b.f.te ? { k: b.f.te.k, r: b.f.te.r, via: "banco" } : null; } const g = Z.teRegra(v); return g ? { k: g.k, r: g.r, via: "regra" } : null; };
  Z.dvNakereba = (v) => { const n = Z.dvNai(v); if (!n) return null; const g = Z.ajRegra({ k: n.k, r: n.r, tipo: "i" }, "ba"); return g ? { k: g.alts[0].k, r: g.alts[0].r, nai: n } : null; };
  Z.dvNeba = (v) => { const n = Z.dvNai(v); if (!n || !n.k.endsWith("ない")) return null; return { k: n.k.slice(0, -2) + "ねば", r: n.r.replace(/nai$/, "neba"), nai: n }; };
  Z.dvTewa = (v) => { const t = Z.dvTe(v); return t ? { k: t.k + "は", r: t.r + " wa", te: t } : null; };
  Z.DV_FIM = ["ならない", "ならぬ", "ならん", "いけない", "いけません", "だめだ", "いい", "よろしい"];
  Z.dvProt = (neg0) => { const m = Z.DV_PROT[neg0]; if (!m) return null; const v = { k: m[0], r: m[1], grupo: m[2] };
    const g = m[3] === "ba" ? Z.dvBa(v) : m[3] === "nakereba" ? Z.dvNakereba(v) : m[3] === "neba" ? Z.dvNeba(v) : Z.dvTewa(v); if (!g) return null;
    const k = (m[4] || "") + g.k, resto = neg0.startsWith(k) ? neg0.slice(k.length) : null;
    return { v, tipo: m[3], frente: m[4] || "", k, r: g.r, resto, bate: resto !== null && Z.DV_FIM.includes(resto) }; };
  Z.dvLinhas = () => DV().obr.map((o) => Object.assign({ grupo: o.tipo }, o)).concat(DV().proib.map((o) => Object.assign({ grupo: "proib" }, o)));
  Z.placarDvProt = () => { const p = { total: 0, bate: 0, foge: [] }; Z.dvLinhas().forEach((o) => { p.total++; const g = Z.dvProt(o.neg); if (g && g.bate) p.bate++; else p.foge.push(o.neg); }); return p; };

  /* ---------------- classificar a construção das frases da fonte */
  Z.DV_CONS = { tai: "querer (-tai)", tagaru: "a vontade de outra pessoa (-tagaru)", pot: "poder (potencial, できる)", bom: "conselho (-eba ii)", obrig: "dever (-nakereba, -neba)", proib: "proibição (-te wa)" };
  Z.dvItens = () => { const D = DV(), L = [];
    D.potEx.forEach((e) => L.push({ jp: e.jp, neg: [/できる|いける/.exec(e.jp)[0]], en: e.en, pt: e.pt, c: "pot", onde: "exemplos da página do potencial" }));
    D.dekiru.ex.forEach((e) => L.push({ jp: e.jp, neg: e.neg, en: e.en, pt: e.pt, c: "pot", onde: "verbete できる" }));
    D.tai.forEach((t) => L.push({ jp: t.jp, neg: t.neg, en: t.en, pt: t.pt, c: t.aux === "たい" ? "tai" : "tagaru", onde: "tabela dos sufixos de vontade" }));
    D.taiSent.forEach((s) => s.ex.forEach((e) => L.push({ jp: e.jp, neg: e.neg, en: e.en, pt: e.pt, c: "tai", onde: "verbete たい" })));
    D.obr.forEach((o) => L.push({ jp: o.jp, neg: [o.neg], en: o.en, pt: o.pt, c: o.tipo, onde: "tabela da obrigação" }));
    D.proib.forEach((o) => L.push({ jp: o.jp, neg: [o.neg], en: o.en, pt: o.pt, c: "proib", onde: "exemplos da forma -te + wa" }));
    return L.filter((x, i, a) => a.findIndex((y) => y.jp === x.jp) === i); };

  /* ---------------- montador: qualquer verbo do banco */
  Z.DV_MONTA = { pot: "poder (potencial)", tai: "querer (-tai)", taku: "não querer (-takunai)", nakereba: "dever (-nakereba naranai)", neba: "dever, forma do oeste (-neba naranu)", tewa: "proibição (-te wa ikenai)", ba: "conselho (-eba ii)" };
  Z.dvMonta = (v, c) => { const P = [];
    if (c === "pot") { if (v.f.pot) return { k: v.f.pot.k, r: v.f.pot.r, fonte: true, passos: ["a forma potencial que a tabela do JG09 escreve"] };
      const x = Z.dvPot().find((y) => y.k === v.k); if (x) return { k: Z.dvExpande(x.pot[0].k)[0], r: Z.dvExpande(x.pot[0].r)[0], fonte: true, passos: ["a forma que a tabela do potencial escreve"] }; return null; }
    if (c === "tai" || c === "taku") { let st;
      if (v.grupo === "godan" || v.grupo === "ichidan") { const b = Z.vbRadical(v, "i"); if (!b) return null; st = b; P.push(`forma contínua: ${b.k}`); }
      else { if (!v.f.masu) return null; st = { k: v.f.masu.k.replace(/ます$/, ""), r: v.f.masu.r.replace(/masu$/, "") }; P.push(`forma contínua tirada de ${v.f.masu.k}`); }
      const t = { k: st.k + "たい", r: st.r + "tai" }; P.push("junta たい"); if (c === "tai") return Object.assign(t, { passos: P });
      const n = Z.ajRegra(Object.assign({ tipo: "i" }, t), "neg").alts[0]; P.push("conjuga como adjetivo em -i: tira o い e junta くない"); return { k: n.k, r: n.r, passos: P }; }
    if (c === "nakereba") { const g = Z.dvNakereba(v); if (!g) return null; return { k: g.k + "ならない", r: g.r + " naranai", passos: [`negativa: ${g.nai.k}`, "conjuga como adjetivo em -i: ない → なければ", "junta ならない"] }; }
    if (c === "neba") { if (v.grupo === "suru" || v.grupo === "kuru") return null; const g = Z.dvNeba(v); if (!g) return null; return { k: g.k + "ならぬ", r: g.r + " naranu", passos: [`negativa: ${g.nai.k}`, "tira o ない e junta ねば", "junta ならぬ"] }; }
    if (c === "tewa") { const g = Z.dvTewa(v); if (!g) return null; return { k: g.k + "いけない", r: g.r + " ikenai", passos: [`forma -te: ${g.te.k}`, "junta は (wa)", "junta いけない"] }; }
    if (c === "ba") { const g = Z.dvBa(v); if (!g) return null; return { k: g.k + "いい", r: g.r + " ii", passos: [`condicional em -ba: ${g.k}`, "junta いい"] }; }
    return null; };
  /* o resultado aparece escrito em alguma frase da fonte? */
  Z.dvNaFonte = (k) => Z.dvItens().filter((x) => x.jp.includes(k));

  const tabPot = (sec, ranuki) => `<table class="tb"><tr><th>verbo</th><th>pela regra do site</th><th>a tabela da fonte</th><th></th></tr>${Z.dvPot().filter((x) => x.sec === sec).map((x) => {
    const g = Z.dvPotRegra(x), b = Z.dvPotBate(x), fo = x.pot.map((p, i) => (ranuki ? Z.dvExpande(p.k).map((k) => jp(k, 16)).join(" / ") : jp(p.k, 16)) + ` <i>${p.r}</i>` + (i === 0 ? "" : " <small>(outra forma)</small>")).join("<br>");
    return `<tr><td>${jp(x.k, 18)} <i>${x.r}</i><br><small>${x.pt}</small></td><td>${g ? jp(g.k, 16) : "<small>a regra não decide</small>"}</td><td>${fo}</td><td>${b === "pri" ? "bate" : b === "var" ? "bate com a outra forma" : b === "nao" ? "<b>não bate</b>" : ""}</td></tr>`; }).join("")}</table>`;

  /* nome: "O potencial: a tabela e a regra" · matéria: Japonês · tema: JG17 */
  SIM.jaDvPot = (el, F) => { let sec = "godan", ranuki = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center">${Object.keys(Z.DV_SEC).map((s) => `<button class="bt" data-s="${s}">${Z.DV_SEC[s]}</button>`).join("")}<button class="bt peq" data-a="rn" aria-pressed="false">mostrar com e sem o ら</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ sec, ranuki, linhas: Z.dvPot().filter((x) => x.sec === sec).length, placar: Z.placarDvPot() });
    const desenha = () => { const p = Z.placarDvPot();
      el.querySelectorAll("[data-s]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.s === sec))); q("[data-a=rn]").setAttribute("aria-pressed", String(ranuki));
      q("[data-v=pal]").innerHTML = tabPot(sec, ranuki);
      q("[data-v=lt]").innerHTML = vis("grupo 1: regra = 1ª forma da tabela", `${p.godan.bate} de ${p.godan.total}`) + vis("grupo 2", `${p.ichidan.bate} de ${p.ichidan.total}`) + vis("irregulares", "da tabela");
      q("[data-v=st]").innerHTML = sec === "irreg" ? "Aqui o site não monta nada: a fonte diz que a maioria dos verbos em -suru não tem potencial próprio e usa できる; os outros vêm da tabela."
        : ranuki ? "Com e sem o ら: a fonte escreve (ら) entre parênteses; a forma sem o ら (ra-nuki) é a da fala do dia a dia." : "Tabela da Wikipedia; a tradução do verbo é do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.s) sec = t.dataset.s; else if (t.dataset.a === "rn") ranuki = !ranuki; desenha(); });
    SIM.jaDvPot._ult = { est, poe: (s, r) => { sec = s; ranuki = !!r; desenha(); } }; desenha(); };

  /* nome: "Qual é o potencial?" · matéria: Japonês · tema: JG17 */
  SIM.jaDvPotQuiz = (el, F) => { const P = Z.dvPot().filter((x) => x.sec !== "irreg");
    Z.quiz(el, P, (x) => { const c = x.pot[0].k, base = x.k.slice(0, -1), u = x.k.slice(-1), e = [];
      if (x.sec === "godan") { const i = Z.vbKana(u, "i"), a = Z.vbKana(u, "a"), ee = Z.vbKana(u, "e"); e.push(base + i.h + "れる", base + a.h + "せる", base + ee.h, x.k + "れる"); }
      else e.push(base + "させる", base + "られ", x.k + "れる", base + "ます");
      return { id: x.k, pal: `${jp(x.k, 34)} <i>${x.r}</i> · ${x.pt}<br><small>Qual é a forma potencial ("poder ${x.pt}") que a tabela da fonte escreve?</small>`,
        certa: { v: c, h: jp(c, 20) }, erradas: e.filter((y) => !x.pot.some((p) => p.k === y)).map((y) => ({ v: y, h: jp(y, 20) })),
        dica: x.sec === "godan" ? "Grupo 1: a última letra muda de coluna. Para qual coluna?" : "Grupo 2: tira o る e junta duas letras (uma delas entre parênteses na tabela).",
        porque: `A tabela escreve ${jp(c)} (${x.pot[0].r}). ${(Z.dvPotRegra(x) || { passos: [] }).passos.join("; ")}.` }; }, "jaDvPotQuiz"); };

  /* nome: "Querer: o -tai e as suas formas" · matéria: Japonês · tema: JG17 */
  SIM.jaDvTai = (el, F) => { const L = Z.dvTaiDemo(); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const d = L[sel], g = Z.dvTaiRegra(d); return { k: d.k, tai: d.tai[0], regra: g && (g.kana || g.r), bate: Z.dvTaiBate(d), formas: Z.dvTaiFormas(d.tai[0], Z.romaji(d.tai[0])), placar: Z.placarDvTai() }; };
    const desenha = () => { const d = L[sel], g = Z.dvTaiRegra(d), fs = Z.dvTaiFormas(d.tai[0], Z.romaji(d.tai[0])), p = Z.placarDvTai(), pa = Z.placarDvTaiAdj();
      q("[data-v=vs]").innerHTML = L.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${jp(x.k, 15)}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(d.k, 30)} ${jp(d.kana, 16)} · ${d.grupo === "irregular" ? "irregular" : Z.VB_CURTO[d.grupo]}</p>
        <p style="text-align:center">a tabela do verbete: <b>${jp(d.tai[0], 26)}</b> <i>${Z.romaji(d.tai[0])}</i>${d.hist ? ` <small>(grafia antiga: ${jp(d.hist, 14)})</small>` : ""}</p>
        <p><small>Pela regra do site: ${g ? g.passos.join(" → ") + (Z.dvTaiBate(d) ? " · <b>bate</b>" : " · <b>não bate</b>") : "a regra não decide"}</small></p>
        <table class="tb"><tr><th>forma</th><th>montada pela regra dos adjetivos em -i</th></tr>${Object.keys(fs).map((f) => `<tr><td>${Z.DV_TAI_F[f]}</td><td>${jp(fs[f].k, 17)} <i>${fs[f].r}</i></td></tr>`).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("-tai pela regra (grupos 1 e 2)", `${p.regra.bate} de ${p.regra.total}`) + vis("irregulares, pela forma polida do JG09", `${p.irreg.bate} de ${p.irreg.total}`) + vis("formas de adjetivo que o verbete escreve", `${pa.bate} de ${pa.total}`);
      q("[data-v=st]").innerHTML = "A forma em -tai é da tabela do verbete たい. As formas de baixo são montagem do site, com a regra do JG11: o verbete diz que o -tai se conjuga como adjetivo e escreve duas delas (死にたくない, 食べたかった)."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaDvTai._ult = { est, poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Querer, poder ou dever? A construção da frase" · matéria: Japonês · tema: JG17 */
  SIM.jaDvQual = (el, F) => { const P = Z.dvItens();
    Z.quiz(el, P, (x) => ({ id: x.jp, pal: `<p>${neg(x.jp, x.neg, 24)}</p><p>${x.pt}</p><small>Que construção está no pedaço destacado?</small>`,
      certa: { v: x.c, h: Z.DV_CONS[x.c] }, erradas: Object.keys(Z.DV_CONS).filter((c) => c !== x.c).map((c) => ({ v: c, h: Z.DV_CONS[c] })),
      dica: "Olhe o fim do pedaço destacado: たい, たがる, -eru / できる, -ba + いい, -nakereba / -neba, -te + は?",
      porque: `Esta frase está em "${x.onde}" na fonte: ${Z.DV_CONS[x.c]}.` }), "jaDvQual"); };

  /* nome: "Dever e não poder: as frases da fonte" · matéria: Japonês · tema: JG17 */
  SIM.jaDvObr = (el, F) => { let modo = "obrig";
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt" data-m="obrig">dever e conselho</button><button class="bt" data-m="proib">proibição</button><button class="bt" data-m="formas">leste e oeste</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lin = (o) => { const g = Z.dvProt(o.neg); return `<tr><td>${neg(o.jp, [o.neg], 18)}<br><small>${o.ro}</small><br><small lang="en">"${o.en}"</small><br>${o.pt}</td><td>${g ? `${g.frente ? jp(g.frente, 15) + " + " : ""}${jp(g.v.k, 15)} → ${jp(g.k, 16)}${g.bate ? "" : " <b>não bate</b>"}` : ""}</td><td>${o.apod ? o.apod.slice(0, 3).map((a) => jp(a.k, 14)).join(" · ") + (o.apod.length > 3 ? " …" : "") : ""}</td></tr>`; };
    const est = () => ({ modo, linhas: modo === "formas" ? DV().obFormas.length : Z.dvLinhas().filter((o) => (modo === "proib") === (o.grupo === "proib")).length, placar: Z.placarDvProt() });
    const desenha = () => { const p = Z.placarDvProt();
      el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === modo)));
      q("[data-v=pal]").innerHTML = modo === "formas" ? `<table class="tb"><tr><th>combinação</th><th>formas, como a fonte escreve</th></tr>${DV().obFormas.map((f) => `<tr><td>${f.pt}<br><small lang="en">${f.en}</small></td><td><small>${f.formas.replace(/\//g, " / ")}</small></td></tr>`).join("")}</table>`
        : `<table class="tb"><tr><th>frase da fonte</th><th>o começo montado pelo site</th><th>${modo === "proib" ? "" : "fins que a tabela aceita"}</th></tr>${Z.dvLinhas().filter((o) => (modo === "proib") === (o.grupo === "proib")).map(lin).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("começos montados pelas regras", `${p.bate} de ${p.total}`) + vis("frases de dever e conselho", DV().obr.length) + vis("de proibição", DV().proib.length);
      q("[data-v=st]").innerHTML = modo === "formas" ? "A fonte separa as formas do leste e do oeste do Japão (“eastern”, “western”). O site não diz qual é melhor." : "Frases, leitura e tradução inglesa: da Wikipedia. A tradução em português é do site; o verbo de cada frase também é leitura do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.m) { modo = t.dataset.m; desenha(); } });
    SIM.jaDvObr._ult = { est, poe: (m) => { modo = m; desenha(); } }; desenha(); };

  /* nome: "Montador: querer, poder e dever com qualquer verbo" · matéria: Japonês · tema: JG17 */
  SIM.jaDvMonta = (el, F) => { const V = Z.vbs(); let sel = V.findIndex((v) => v.k === "書く"), c = "nakereba";
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="vs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center;flex-wrap:wrap;gap:4px">${Object.keys(Z.DV_MONTA).map((k) => `<button class="bt peq" data-c="${k}">${Z.DV_MONTA[k]}</button>`).join("")}</div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const v = V[sel], g = Z.dvMonta(v, c); return { k: v.k, c, res: g && g.k, r: g && g.r, fonte: g ? Z.dvNaFonte(g.k).length : 0 }; };
    const desenha = () => { const v = V[sel], g = Z.dvMonta(v, c), na = g ? Z.dvNaFonte(g.k) : [];
      q("[data-v=vs]").innerHTML = V.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${jp(x.k, 14)}</button>`).join("");
      el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c === c)));
      q("[data-v=pal]").innerHTML = `<p>${jp(v.k, 28)} <i>${v.r}</i> · ${v.pt} · ${Z.VB_CURTO[v.grupo]}</p>` + (g ? `<p>${g.passos.join(" → ")}</p><p><b>${jp(g.k, 28)}</b> <i>${g.r}</i></p>` : `<p>O site não monta esta forma para este verbo${c === "neba" ? ": a fonte não escreve o -neba dos irregulares" : ""}.</p>`);
      q("[data-v=st]").innerHTML = !g ? "" : g.fonte ? "Esta forma vem da tabela do JG09." : na.length ? `Montagem do site; esta forma aparece escrita numa frase da fonte: ${neg(na[0].jp, [g.k], 15)}` : "Montagem do site, com as regras do JG09 ao JG12: a fonte não escreve esta forma para este verbo."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.i !== undefined) sel = +t.dataset.i; else if (t.dataset.c) c = t.dataset.c; desenha(); });
    SIM.jaDvMonta._ult = { est, poe: (k, cc) => { const i = V.findIndex((v) => v.k === k); if (i >= 0) sel = i; if (cc) c = cc; desenha(); } }; desenha(); };
})();
