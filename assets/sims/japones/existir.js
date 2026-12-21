/* Japonês · existir e estar: aru e iru (JG16).
   Tudo sai de SIM.JA.EXIS (GERADO: verbetes ある e いる do Wiktionary, tabela "Some helper auxiliary verbs" e lista das classes de
   verbo da "Japanese grammar", linha "be (inanimate)" / "be (animate)" da "Honorific speech in Japanese").
   Do site, e medido (placares calculados na hora):
   - as formas de ある e いる pela regra dos grupos (JG09, JG10, JG12): em ある, a regra é procurada na tabela de conjugação do
     verbete (a negativa não bate: a tabela traz ない, 無い); em いる, o verbete não escreve a tabela por extenso (só o modelo do
     grupo 2), e a regra é procurada nos exemplos do próprio verbete;
   - os treinos perguntam "que verbo a FONTE usa nesta frase" e "em que sentido o DICIONÁRIO põe esta frase": o site não diz que a
     outra escolha seria errada. As frases em que o dicionário põe ある com um ser vivo ficam fora do treino e aparecem no tema;
   - a contração de -te iru (い some) é a nota de uso do verbete; aplicada às frases do verbete, é montagem do site, dita na tela. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const E = () => J().EXIS;

  Z.EX_VB = { aru: { k: "ある", kj: "有る", r: "aru", grupo: "godan", pt: "existir, haver (coisas)" }, iru: { k: "いる", kj: "居る", r: "iru", grupo: "ichidan", pt: "existir, estar (seres vivos)" } };
  Z.exSent = (grupo, v) => E().sent.filter((s) => (!grupo || s.grupo === grupo) && (!v || s.v === v));
  Z.exDe = (v, id) => E().sent.find((s) => s.v === v && s.id === id) || null;
  /* todos os exemplos, com o sentido em que o dicionário os põe */
  Z.exExemplos = (grupo) => Z.exSent(grupo).flatMap((s) => s.ex.map((e) => Object.assign({ v: s.v, id: s.id, sent: s.pt, grupo: s.grupo }, e)));
  Z.exHtml = (e, tam, lac) => { const i = e.jp.lastIndexOf(e.alvo); const a = e.jp.slice(0, i), b = e.jp.slice(i + e.alvo.length);
    return jp(a + (lac ? `<b style="color:var(--materia)">＿＿</b>` : `<b style="color:var(--materia)">${e.alvo}</b>`) + b, tam || 22); };

  /* formas pela regra dos grupos (as do site) e o que a fonte escreve */
  Z.EX_FORMAS = { dic: "forma de dicionário", masu: "polida (-masu)", nai: "negativa (-nai)", ta: "passado (-ta)", te: "forma -te" };
  Z.exRegra = (v, f) => { const x = Z.EX_VB[v], y = { k: x.k, r: x.r, grupo: x.grupo };
    if (f === "dic") return { k: x.k, r: x.r, passos: ["a própria forma de dicionário"] };
    if (f === "masu" || f === "nai") { const g = Z.vbRegra(y, f); return g ? { k: g.k, r: g.r, passos: x.grupo === "ichidan" ? ["grupo 2: tira o る", `junta ${g.fim[1]}`] : [`${g.base.sai} → ${g.base.entra} (coluna do ${g.fim[0]})`, `junta ${g.fim[1]}`] } : null; }
    if (f === "ta") return Z.paTaRegra(y); if (f === "te") { const g = Z.teRegra(y); return g ? { k: g.k, r: g.r, passos: g.passos } : null; } return null; };
  /* onde a fonte escreve a forma: na tabela de conjugação (ある) ou num exemplo do verbete (os dois verbos) */
  Z.exNaFrase = (v, kana) => Z.exExemplos().filter((e) => e.v === v && e.alvo === kana);
  Z.exFonte = (v, f) => { if (v === "aru") { const c = E().conj[f]; if (!c) return null; return c.fonte.length ? c.fonte.map((x) => x.kana) : (c.tabela || []).map((x) => x.kana); }
    return null; };
  Z.exBate = (v, f) => { const g = Z.exRegra(v, f); if (!g) return null;
    if (v === "aru") { const fo = Z.exFonte(v, f); return fo && fo.includes(g.k) ? "tabela" : "nao"; }
    return Z.exNaFrase(v, g.k).length ? "frase" : "sem"; };
  Z.placarEx = () => { const p = { aru: { total: 0, bate: 0, nao: [] }, iru: { total: 0, frase: 0, sem: [] } };
    ["masu", "nai", "ta", "te"].forEach((f) => { p.aru.total++; if (Z.exBate("aru", f) === "tabela") p.aru.bate++; else p.aru.nao.push(f);
      p.iru.total++; if (Z.exBate("iru", f) === "frase") p.iru.frase++; else p.iru.sem.push(f); }); return p; };

  /* treino "que verbo a fonte usa": o par de formas (a do outro verbo vem da regra do site, ou da tabela de ある) */
  Z.EX_PAR = [["ある", "いる"], ["あります", "います"], ["ありました", "いました"], ["あった", "いた"], ["あったら", "いたら"], ["ない", "いない"]];
  Z.exOutra = (alvo) => { const p = Z.EX_PAR.find((x) => x.includes(alvo)); return p ? p[p[0] === alvo ? 1 : 0] : null; };
  Z.exAruIruItens = () => Z.exExemplos("existe").filter((e) => Z.exOutra(e.alvo));
  Z.exExcecoes = () => Z.exExemplos("excecao");

  /* treino "em que sentido o dicionário põe a frase" (-te iru e -te aru) */
  Z.exTeItens = () => { const L = Z.exExemplos("teaux"), out = [];
    L.forEach((e) => { const j = out.find((o) => o.jp === e.jp && o.v === e.v); if (j) { j.outros.push(e.sent); j.pts.push(e.pt); } else out.push(Object.assign({ outros: [], pts: [e.pt] }, e)); }); return out; };
  Z.exTeRotulos = (v) => Z.exSent("teaux", v).map((s) => s.pt);

  /* contração: o い de -te iru some (nota de uso do verbete); aplicada às frases do verbete, é montagem do site */
  Z.exContrai = (jpTxt) => { let s = jpTxt; for (const p of E().iru.contr) { const de = p.de.replace("〜", ""), pa = p.para.replace("〜", "");
      s = s.replace(new RegExp("([てで])" + de.slice(1)), "$1" + pa.slice(1)); } return s; };
  Z.exContrItens = () => Z.exExemplos("teaux").filter((e) => e.v === "iru" && /[てで](いる|います|いない)/.test(e.jp)).filter((e, i, a) => a.findIndex((x) => x.jp === e.jp) === i);

  const sentHtml = (s) => `<p><b>${s.pt}</b> <small>${s.kanji.length ? "(" + s.kanji.map((k) => jp(k, 14)).join(", ") + ")" : ""}</small><br><small lang="en">No dicionário: "${s.en}"</small></p>`;
  const exHtml2 = (e) => `<p>${Z.exHtml(e, 22)}<br><small>${jp(e.kana, 13)}</small><br><small lang="en">"${e.en}"${e.lit ? ` (lit. "${e.lit}")` : ""}</small><br>${e.pt} <small>(tradução do site)</small></p>`;

  /* nome: "Os sentidos de aru e iru no dicionário" · matéria: Japonês · tema: JG16 */
  SIM.jaExSentidos = (el, F) => { let v = "aru", sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt" data-v2="aru">ある (aru)</button><button class="bt" data-v2="iru">いる (iru)</button></div><div class="bts" data-v="ss" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const L = Z.exSent(null, v), s = L[sel]; return { v, n: L.length, pt: s.pt, ex: s.ex.length, grupo: s.grupo }; };
    const desenha = () => { const L = Z.exSent(null, v), s = L[sel];
      el.querySelectorAll("[data-v2]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v2 === v)));
      q("[data-v=ss]").innerHTML = L.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${x.pt}</button>`).join("");
      q("[data-v=pal]").innerHTML = sentHtml(s) + s.ex.map(exHtml2).join("");
      q("[data-v=lt]").innerHTML = vis("sentidos usados", L.length) + vis("exemplos deste sentido", s.ex.length) + vis("exemplos dos dois verbos", E().medida.exemplos);
      q("[data-v=st]").innerHTML = s.grupo === "excecao" ? "Atenção: aqui o dicionário põe <b>ある</b> com um ser vivo." : s.grupo === "teaux" ? "Aqui o verbo é auxiliar: vem depois da forma -te de outro verbo." : "Sentido, exemplos e tradução inglesa: do dicionário. A tradução em português é do site."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.v2) { v = t.dataset.v2; sel = 0; } else if (t.dataset.i !== undefined) sel = +t.dataset.i; desenha(); });
    SIM.jaExSentidos._ult = { est, poe: (vv, i) => { v = vv; sel = i || 0; desenha(); } }; desenha(); };

  /* nome: "Aru ou iru? O que a fonte usa" · matéria: Japonês · tema: JG16 */
  SIM.jaExAruIru = (el, F) => { const P = Z.exAruIruItens();
    Z.quiz(el, P, (e) => { const o = Z.exOutra(e.alvo);
      return { id: e.jp, pal: `<p>${Z.exHtml(e, 26, true)}</p><p>${e.pt}</p><small>Que forma a fonte usa na lacuna?</small>`,
        certa: { v: e.alvo, h: jp(e.alvo, 20) }, erradas: [{ v: o, h: jp(o, 20) }],
        dica: "Quem existe ali: uma coisa ou um ser vivo?",
        porque: `A fonte escreve ${jp(e.alvo)}: o dicionário põe esta frase no sentido "${e.sent}".` }; }, "jaExAruIru"); };

  /* nome: "As formas de aru e iru: regra e fonte" · matéria: Japonês · tema: JG16 */
  SIM.jaExFormas = (el, F) => { let v = "aru";
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt" data-v2="aru">ある (aru)</button><button class="bt" data-v2="iru">いる (iru)</button></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ v, linhas: Object.keys(Z.EX_FORMAS).map((f) => ({ f, regra: (Z.exRegra(v, f) || {}).k, bate: Z.exBate(v, f) })), placar: Z.placarEx() });
    const desenha = () => { const x = Z.EX_VB[v], p = Z.placarEx();
      el.querySelectorAll("[data-v2]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v2 === v)));
      const lin = Object.keys(Z.EX_FORMAS).map((f) => { const g = Z.exRegra(v, f), b = Z.exBate(v, f);
        const fo = v === "aru" ? (Z.exFonte(v, f) || [x.k]).map((k) => jp(k, 18)).join(" · ") : (Z.exNaFrase(v, g.k)[0] ? `${jp(g.k, 18)} em ${Z.exHtml(Z.exNaFrase(v, g.k)[0], 15)}` : "o verbete não escreve");
        const cor = b === "nao" ? "var(--materia)" : "inherit";
        return `<tr><td>${Z.EX_FORMAS[f]}</td><td>${jp(g.k, 18)} <i>${g.r}</i></td><td style="color:${cor}">${f === "dic" ? jp(x.k, 18) : fo}</td><td>${f === "dic" ? "" : b === "tabela" ? "bate" : b === "frase" ? "aparece num exemplo" : b === "nao" ? "<b>não bate</b>" : "sem dado"}</td></tr>`; }).join("");
      q("[data-v=pal]").innerHTML = `<p style="text-align:center">${jp(x.k, 30)} <i>${x.r}</i> · ${Z.VB_CURTO[x.grupo]}</p><table class="tb"><tr><th>forma</th><th>pela regra do site</th><th>${v === "aru" ? "tabela do dicionário" : "onde a fonte escreve"}</th><th></th></tr>${lin}</table>`;
      q("[data-v=lt]").innerHTML = v === "aru" ? vis("formas da regra na tabela", `${p.aru.bate} de ${p.aru.total}`) + vis("não bate", p.aru.nao.map((f) => Z.EX_FORMAS[f]).join(", ") || "nenhuma")
        : vis("formas da regra nos exemplos", `${p.iru.frase} de ${p.iru.total}`) + vis("sem exemplo", p.iru.sem.map((f) => Z.EX_FORMAS[f]).join(", ") || "nenhuma");
      q("[data-v=st]").innerHTML = v === "aru" ? "A regra do grupo 1 daria あらない (aranai); a tabela do dicionário traz ない (無い), e aranai não aparece nela." : "O verbete de いる só diz que ele é do grupo 2, sem escrever a tabela: as formas são montagem do site, conferidas nos exemplos do verbete."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.v2) { v = t.dataset.v2; desenha(); } });
    SIM.jaExFormas._ult = { est, poe: (vv) => { v = vv; desenha(); } }; desenha(); };

  /* nome: "-te iru e -te aru: a tabela e os exemplos" · matéria: Japonês · tema: JG16 */
  SIM.jaExTe = (el, F) => { let modo = "tab";
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center"><button class="bt" data-m="tab">tabela da gramática</button><button class="bt" data-m="iru">exemplos de -te iru</button><button class="bt" data-m="aru">exemplos de -te aru</button></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ modo, linhas: modo === "tab" ? E().aux.length : Z.exSent("teaux", modo).reduce((n, s) => n + s.ex.length, 0) });
    const desenha = () => { el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === modo)));
      if (modo === "tab") { q("[data-v=pal]").innerHTML = `<table class="tb"><tr><th>auxiliar</th><th>liga-se a</th><th>o que muda</th><th>exemplo</th></tr>${E().aux.map((a) => `<tr><td>${jp(a.aux, 18)} <i>${a.r}</i></td><td>${a.ligaPt}<br><small lang="en">"${a.liga}"</small></td><td>${a.sentidoPt}<br><small lang="en">"${a.sentido}"</small></td><td>${jp(a.de.k, 16)} → <b>${jp(a.para.k, 16)}</b><br><small>${a.paraPt}</small></td></tr>`).join("")}</table>`;
        q("[data-v=st]").innerHTML = "Tabela \"Some helper auxiliary verbs\" da Wikipedia; a tradução é do site."; }
      else { q("[data-v=pal]").innerHTML = Z.exSent("teaux", modo).map((s) => sentHtml(s) + s.ex.map(exHtml2).join("")).join("<hr>");
        q("[data-v=st]").innerHTML = modo === "iru" ? "Repare: a mesma frase de 朝ご飯 aparece em dois sentidos. Só o contexto decide." : "O dicionário põe o -te aru depois da forma -te de um verbo transitivo."; } };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.m) { modo = t.dataset.m; desenha(); } });
    SIM.jaExTe._ult = { est, poe: (m) => { modo = m; desenha(); } }; desenha(); };

  /* nome: "Em que sentido está o -te iru?" · matéria: Japonês · tema: JG16 */
  SIM.jaExTeQuiz = (el, F) => { const P = Z.exTeItens();
    Z.quiz(el, P, (e) => { const R = Z.exTeRotulos(e.v).filter((r) => r !== e.sent && !e.outros.includes(r));
      return { id: e.jp, pal: `<p>${Z.exHtml(e, 26)}</p><p>${e.pts[0]}</p><small>Em que sentido o dicionário põe esta frase?</small>`,
        certa: { v: e.sent, h: e.sent }, erradas: R.map((r) => ({ v: r, h: r })),
        dica: e.v === "iru" ? "Ação acontecendo, ação que se repete, ou o estado que ficou depois da ação?" : "O resultado ficou, ou foi feito antes de outra coisa?",
        porque: `O dicionário põe esta frase em "${e.sent}"${e.outros.length ? ` e também em "${e.outros.join("\", \"")}" (a mesma frase, com outra tradução: só o contexto decide)` : ""}.` }; }, "jaExTeQuiz"); };

  /* nome: "Te iru → te ru: o い que some" · matéria: Japonês · tema: JG16 */
  SIM.jaExContr = (el, F) => { const L = Z.exContrItens(); let sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="xs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ n: L.length, de: L[sel].jp, para: Z.exContrai(L[sel].jp) });
    const desenha = () => { const e = L[sel];
      q("[data-v=xs]").innerHTML = L.map((x, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${i + 1}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${Z.exHtml(e, 24)}</p><p>${e.pt}</p><p>↓ sem o い</p><p>${jp(Z.exContrai(e.jp), 24)}</p>`;
      q("[data-v=lt]").innerHTML = E().iru.contr.map((p) => vis("nota de uso", `${jp(p.de, 15)} → ${jp(p.para, 15)}`)).join("");
      q("[data-v=st]").innerHTML = "A troca é a nota de uso do verbete de いる (\"coloquialmente, o い do começo muitas vezes some\"). A frase de baixo é montagem do site: o verbete não a escreve."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } });
    SIM.jaExContr._ult = { est, poe: (i) => { sel = i; desenha(); } }; desenha(); };
})();
