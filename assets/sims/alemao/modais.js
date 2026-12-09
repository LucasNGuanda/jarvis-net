/* Alemão · verbos modais (DG13). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.MODS (as seis linhas de glosa da Wikipedia "German verbs", a segunda lista da mesma página, os
   sentidos tirados das definições dos verbetes do Wiktionary, o que cada verbete diz do particípio, as linhas da negação, e as frases das
   fontes com o modal marcado, cada marca conferida pelo gerador contra as tabelas); SIM.DE.PASS.modais (a tabela de presente e passado dos
   seis, da Wikipedia); e as tabelas de cada verbete (VERB … VERB4).
   Regras medidas aqui, sempre na hora (o tema mostra o placar; números do dia da escrita no PROGRESSO.md):
     · presente: ich = er, sem terminação (placarMdPres), nos seis e no banco inteiro;
     · a vogal muda no singular (placarMdVogal): a fonte diz "most";
     · passado com as terminações dos fracos e sem trema; Konjunktiv II com o trema de volta (placarMdPret);
     · nas frases, o infinitivo no fim e a posição do modal (placarMdFim);
     · o particípio: o que a tabela e as definições do verbete trazem (placarMdPart).
   O que é do site e é dito na tela: trocar o modal de uma frase da fonte (mdTroca) e as frases de negação por pessoa (mdNeg).
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const cor = (s) => `<span style="color:var(--materia)">${esc(s)}</span>`;
  const sn = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "sim" : "não"}</td>`;
  const baixo = (s) => s[0].toLowerCase() + s.slice(1), Mai = (s) => s[0].toUpperCase() + s.slice(1);

  /* ---------- núcleo ---------- */
  Z.mdSeis = () => DE().MODS.seis.slice();
  Z.mdGlosa = (w) => DE().MODS.glosas[w];
  Z.mdSent = (w) => DE().MODS.sent[w];
  Z.MD_TEMPOS = [["pres", "presente"], ["pret", "Präteritum"], ["sub2", "Konjunktiv II"]];
  Z.mdTempoNome = (t) => Z.MD_TEMPOS.find((x) => x[0] === t)[1];
  Z.mdForma = (w, tempo, i) => Z.fv(w)[tempo][i][0];
  /* a primeira vogal (ou grupo de vogais) de uma forma */
  Z.mdV1 = (s) => (s.match(/[aeiouäöü]+/) || [""])[0];
  Z.mdVogal = (w) => { const V = Z.fv(w), sg = Z.mdV1(V.pres[0][0]), pl = Z.mdV1(V.pres[3][0]); return { sg, pl, muda: sg !== pl, tres: [0, 1, 2].every((i) => Z.mdV1(V.pres[i][0]) === sg), plural: [3, 4, 5].every((i) => Z.mdV1(V.pres[i][0]) === pl) }; };
  Z.placarMdVogal = () => { const L = Z.mdSeis(); return { n: L.length, mudam: L.filter((w) => Z.mdVogal(w).muda), nao: L.filter((w) => !Z.mdVogal(w).muda), tres: L.filter((w) => Z.mdVogal(w).tres && Z.mdVogal(w).plural).length }; };
  /* presente: ich = er, e as duas sem -e e sem -t (as terminações do pretérito dos fortes); du = ich + st */
  Z.mdIchEr = (w) => { const V = Z.fv(w); return V.pres[0][0] === V.pres[2][0]; };
  Z.mdDuSt = (w) => { const V = Z.fv(w); return V.pres[1][0] === V.pres[0][0] + "st"; };
  Z.placarMdPres = () => { const L = Z.mdSeis(), B = Z.fvTodos().filter(Z.mdIchEr); return { n: L.length, ichEr: L.filter(Z.mdIchEr).length, banco: B, total: Z.fvTodos().length, fora: B.filter((w) => !L.includes(w)), duSt: L.filter(Z.mdDuSt), duNao: L.filter((w) => !Z.mdDuSt(w)), classe: Z.fvTodos().filter((w) => Z.fv(w).classe === "preterite-present") }; };
  /* passado: terminações dos fracos sobre a forma de ich; sem trema; Konjunktiv II: o trema volta nos que têm trema no infinitivo */
  Z.MD_FINS = ["", "st", "", "n", "t", "n"];
  Z.mdPretRegra = (w) => { const b = Z.fv(w).pret[0][0]; return Z.MD_FINS.map((f) => b + f); };
  Z.mdTrema = (s) => /[äöü]/.test(s);
  Z.placarMdPret = () => { const L = Z.mdSeis(), V = Z.fv, comT = L.filter(Z.mdTrema);
    return { n: L.length, te: L.filter((w) => /te$/.test(V(w).pret[0][0])).length, fins: L.filter((w) => Z.mdPretRegra(w).every((f, i) => V(w).pret[i].includes(f))).length, semTrema: L.filter((w) => V(w).pret.every((l) => !Z.mdTrema(l[0]))).length,
      comTrema: comT, voltam: comT.filter((w) => V(w).sub2.every((l, i) => l[0] === Z.k2Trema(V(w).pret[i][0].replace(/(e|est|en|et)$/, "")) + V(w).pret[i][0].match(/(e|est|en|et)$/)[0])), iguais: L.filter(Z.k2IgualPret) }; };
  /* as duas listas da página */
  Z.placarMdListas = () => { const A = Z.mdSeis(), B = DE().MODS.lista7; return { seis: A, sete: B, comuns: A.filter((w) => B.includes(w)), soSeis: A.filter((w) => !B.includes(w)), soSete: B.filter((w) => !A.includes(w)) }; };
  /* frases */
  Z.MD_TIPOS = [["inf", "modal + infinitivo no fim"], ["so", "modal sem outro verbo"], ["perf", "Perfekt: haben + infinitivo + modal no infinitivo"], ["part", "Perfekt: haben + particípio do modal"]];
  Z.mdTipoNome = (t) => Z.MD_TIPOS.find((x) => x[0] === t)[1];
  Z.mdFrases = (tipos) => DE().MODS.frases.filter((f) => !tipos || tipos.includes(f.tipo));
  Z.mdPalavras = (f) => f.f.replace(/[.,!?]/g, "").split(" ");
  Z.mdFraseHtml = (f, tam, lacuna) => Z.sepFraseHtml(f, tam, lacuna);
  Z.placarMdFim = () => { const L = Z.mdFrases(["inf"]), pos = (f) => Z.sepAlvo(f)[0]; return { n: L.length, fim: L.filter((f) => Z.mdPalavras(f).slice(-1)[0] === f.v).length, prim: L.filter((f) => pos(f) === 0), seg: L.filter((f) => pos(f) === 1), outro: L.filter((f) => pos(f) > 1), perguntas: L.filter((f) => /\?$/.test(f.f)).length, primPerg: L.filter((f) => pos(f) === 0 && /\?$/.test(f.f)).length }; };
  Z.mdPorque = (f) => { const m = `${f.m} (${Z.mdGlosa(f.m).pt})`, t = Z.mdTempoNome(f.tempo);
    if (f.tipo === "inf") return `${f.p[0].t} … ${f.p[1].t}: ${t} de ${m} + infinitivo de ${f.v} (${Z.fvPt(f.v)}), que fecha a frase${f.igualPret ? "; a forma é igual à do Präteritum, e é a frase que decide" : ""}`;
    if (f.tipo === "so") return `${f.p[0].t}: ${t} de ${m}, sem outro verbo na frase`;
    if (f.tipo === "perf") return `${f.p.map((p) => p.t).join(" … ")}: ${f.tempo === "sub2" ? "Konjunktiv II" : "presente"} de haben + infinitivo de ${f.v} + ${f.m} no infinitivo, no lugar do particípio`;
    return `${f.p.map((p) => p.t).join(" … ")}: presente de haben + particípio de ${m}; não há outro verbo, e o modal leva o particípio com ge-`; };
  /* o particípio: o que as fontes trazem */
  Z.placarMdPart = () => { const L = Z.mdSeis(), P = Z.mdFrases(["perf"]), Q = Z.mdFrases(["part"]); return { n: L.length, ge: L.filter((w) => Z.fv(w).part2.some((x) => /^ge/.test(x))).length, infNaTabela: L.filter((w) => Z.fv(w).part2.includes(w)), comDef: L.filter((w) => DE().MODS.partDef[w].length), perf: P.length, perfFim: P.filter((f) => Z.mdPalavras(f).slice(-1)[0] === f.m).length, part: Q.length, partFim: Q.filter((f) => Z.fv(f.m).part2.includes(Z.mdPalavras(f).slice(-1)[0])).length }; };
  /* montagens do site */
  Z.mdTroca = (f, w2) => { const p = f.p[0], nova = Z.mdForma(w2, f.tempo, f.pes), maius = p.t[0] !== p.t[0].toLowerCase(); return f.f.slice(0, p.i) + (maius ? Mai(nova) : nova) + f.f.slice(p.i + p.t.length); };
  Z.mdTrocaveis = () => Z.mdFrases(["inf"]).filter((f) => f.tempo === "pres");
  Z.mdNeg = (i, qual) => `${Z.PRONV[i]} ${Z.mdForma(qual === "darf" ? "dürfen" : "müssen", "pres", i)} nicht`;
  Z.MD_NEG = [["muss", "não é obrigado, não precisa"], ["darf", "é proibido, não pode"]];
  Z.mdQuiz = () => Z.mdFrases(["inf"]).filter((f) => f.quiz);

  /* ---------- laboratórios ---------- */
  const tb6 = (fs) => `<table class="tb" style="margin:6px auto"><tbody>${[0, 1, 2].map((i) => `<tr>${[i, i + 3].map((j) => `<td style="text-align:right;color:var(--ink2);padding-right:6px;white-space:nowrap" lang="de">${Z.PESV[j][0].split(",")[0]}</td><td lang="de" style="text-align:left;font-size:17px;font-weight:700;white-space:nowrap" data-c="${j}">${fs[j]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const bloco = (tit, corpo, sub) => `<div style="flex:1 1 auto;min-width:200px;border:1px solid var(--line);border-radius:10px;padding:6px 8px"><p style="margin:2px 0;text-align:center;font-weight:700">${tit}</p>${corpo}${sub ? `<p style="margin:2px 0;text-align:center;font-size:13px;color:var(--ink2)">${sub}</p>` : ""}</div>`;
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const btMod = (w, at) => `<button class="bt peq" lang="de" data-a="${w}" aria-pressed="${w === at}">${w}</button>`;

  /* nome: "Os seis modais: formas e sentidos" · matéria: Alemão · tema: DG13 */
  SIM.deMdTabela = (el, F) => { let w = "können";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const V = Z.fv(w), g = Z.mdGlosa(w), vg = Z.mdVogal(w);
      q("[data-v=vs]").innerHTML = Z.mdSeis().map((x) => btMod(x, w)).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(w)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">glosa da Wikipedia: <span lang="en">"${esc(g.en)}"</span> · ${esc(g.pt)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        ${bloco("presente", tb6(V.pres.map((x) => esc(x.join(" ou ")))), vg.muda ? `singular com ${vg.sg}, plural com ${vg.pl}` : "a mesma vogal em tudo")}
        ${bloco("Präteritum", tb6(V.pret.map((x) => esc(x.join(" ou ")))), "terminações dos fracos, sem trema")}
        ${bloco("Konjunktiv II", tb6(V.sub2.map((x) => esc(x.join(" ou ")))), Z.k2IgualPret(w) ? "igual ao Präteritum" : "o trema volta")}</div>
        <table class="tb" style="margin:8px auto"><thead><tr><th>sentido (rótulo do site)</th><th>definição do verbete, em inglês</th></tr></thead><tbody>${Z.mdSent(w).map((s) => `<tr data-s="1"><td>${esc(s.pt)}</td><td lang="en" style="color:var(--ink2)">${esc(s.en)}</td></tr>`).join("")}</tbody></table></div>`;
      q("[data-v=st]").textContent = `${w}: particípio na tabela do verbete: ${V.part2.join(" ou ")}; auxiliar ${V.aux.join(" ou ")}. As formas são as da tabela do dicionário; os sentidos são definições do verbete, escolhidas pelo site (o verbete traz outras).`; };
    SIM.deMdTabela._ult = { poe: (x) => { w = x; desenha(); }, est: () => ({ w, pres: Z.fv(w).pres.map((x) => x[0]), blocos: el.querySelectorAll("[data-v=lt] [data-c]").length, sentidos: el.querySelectorAll("[data-s]").length, muda: Z.mdVogal(w).muda }) }; desenha(); };

  /* nome: "As regras dos modais contra o dicionário" · matéria: Alemão · tema: DG13 */
  SIM.deMdRegra = (el, F) => { let modo = "pres"; const MS = [["pres", "presente: ich = er"], ["vogal", "a vogal no singular"], ["pret", "passado e Konjunktiv II"], ["listas", "as duas listas da fonte"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
    const desenha = () => { const V = Z.fv, L = Z.mdSeis();
      if (modo === "pres") { const p = Z.placarMdPres();
        q("[data-v=lt]").innerHTML = tab(["verbo", "ich", "er", "ich = er?", "du", "du = ich + st?"], p.banco.map((w) => `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}${L.includes(w) ? "" : " <small style=\"font-weight:400;color:var(--ink2)\">(fora dos seis)</small>"}</th><td lang="de">${esc(V(w).pres[0][0])}</td><td lang="de">${esc(V(w).pres[2][0])}</td>${sn(true)}<td lang="de">${esc(V(w).pres[1][0])}</td>${sn(Z.mdDuSt(w))}</tr>`).join(""));
        q("[data-v=st]").textContent = `Nos ${p.n} modais, ich e er têm a mesma forma no presente, sem terminação, em ${p.ichEr} de ${p.n}. No banco inteiro (${p.total} verbos) isso acontece em ${p.banco.length}: os seis e ${p.fora.join(", ") || "nenhum outro"}. O dicionário chama esses ${p.classe.length} de "preterite-present". "du = ich + st" vale em ${p.duSt.length} dos seis (foge ${p.duNao.join(", ") || "nenhum"}).`; }
      else if (modo === "vogal") { const p = Z.placarMdVogal();
        q("[data-v=lt]").innerHTML = tab(["verbo", "ich", "du", "er", "wir", "ihr", "sie", "a vogal muda no singular?"], L.map((w) => `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th>${V(w).pres.map((x) => `<td lang="de">${esc(x[0])}</td>`).join("")}${sn(Z.mdVogal(w).muda)}</tr>`).join(""));
        q("[data-v=st]").textContent = `A fonte diz que a maioria dos modais troca a vogal no singular. Medido agora: ${p.mudam.length} de ${p.n} (não troca: ${p.nao.join(", ") || "nenhum"}). Nos ${p.tres} em que se pode comparar, as três pessoas do singular têm a mesma vogal, e as três do plural têm a do infinitivo.`; }
      else if (modo === "pret") { const p = Z.placarMdPret();
        q("[data-v=lt]").innerHTML = tab(["verbo", "Präteritum (ich)", "termina em -te?", "tem trema?", "Konjunktiv II (ich)", "igual ao Präteritum?"], L.map((w) => `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th><td lang="de">${esc(V(w).pret[0][0])}</td>${sn(/te$/.test(V(w).pret[0][0]))}<td>${Z.mdTrema(V(w).pret[0][0]) ? "sim" : "não"}</td><td lang="de" style="font-weight:700">${esc(V(w).sub2[0][0])}</td><td>${Z.k2IgualPret(w) ? "sim" : "não"}</td></tr>`).join(""));
        q("[data-v=st]").textContent = `Passado com as terminações dos fracos (-te, -test, -te, -ten, -tet, -ten): ${p.fins} de ${p.n}. Nenhuma forma do Präteritum tem trema: ${p.semTrema} de ${p.n}. Dos ${p.comTrema.length} que têm trema no infinitivo, o Konjunktiv II é o Präteritum com o trema de volta em ${p.voltam.length}; nos outros (${p.iguais.join(", ")}) as duas tabelas são iguais.`; }
      else { const p = Z.placarMdListas();
        q("[data-v=lt]").innerHTML = tab(["verbo", "na lista com glosa (seis)", "na lista dos infinitivos (sete)", "classe no dicionário"], p.seis.concat(p.soSete).map((w) => `<tr data-w="${w}"><th lang="de" style="text-align:left">${w}</th>${sn(p.seis.includes(w))}${sn(p.sete.includes(w))}<td lang="en">${esc(V(w).classe)}</td></tr>`).join(""));
        q("[data-v=st]").textContent = `A mesma página da Wikipedia dá duas listas: seis modais com glosa e, em outra seção, sete ("some modal verbs"). Estão nas duas: ${p.comuns.length}. Só na primeira: ${p.soSeis.join(", ")}. Só na segunda: ${p.soSete.join(", ")}, que o dicionário não classifica como os outros. Este tema trata dos seis.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deMdRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, naos: [...el.querySelectorAll("[data-v=lt] td")].filter((x) => x.textContent === "não" && x.style.fontWeight === "700").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Troque o modal: a mesma frase, outro sentido" · matéria: Alemão · tema: DG13 */
  SIM.deMdTroca = (el, F) => { const FS = Z.mdTrocaveis(); let k = 0, w = null;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts" data-v="vs"></div></div><div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra frase</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = FS[k], at = w || f.m, nova = Z.mdTroca(f, at), g = Z.mdGlosa(at), p = f.p[0], forma = nova.substr(p.i, Z.mdForma(at, f.tempo, f.pes).length);
      q("[data-v=vs]").innerHTML = Z.mdSeis().map((x) => btMod(x, at)).join("");
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.a; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="font-size:22px;font-weight:600" data-v="fr">${esc(nova.slice(0, p.i))}<b style="color:var(--materia)">${esc(forma)}</b>${esc(nova.slice(p.i + forma.length))}</span></p>
        <p style="text-align:center;margin:4px 0"><span lang="de">${esc(at)}</span>: <span lang="en">"${esc(g.en)}"</span> · ${esc(g.pt)}</p>
        ${at === f.m ? `<p style="text-align:center;margin:4px 0;color:var(--ok);font-weight:700">Esta é a frase da fonte.</p>` + creditoFrase(f) : `<p style="text-align:center;margin:4px 0;color:var(--ink2)">Frase montada pelo site: a da fonte (${esc(f.fonte)}) usa <span lang="de">${esc(f.p[0].t)}</span>. Só o modal mudou; o infinitivo <span lang="de">${esc(f.v)}</span> continua no fim. O site não traduz a frase montada: o sentido novo é o da glosa.</p>`}</div>`;
      q("[data-v=st]").textContent = `Frase ${k + 1} de ${FS.length} (as do presente com modal + infinitivo). A forma do modal é a casa de ${Z.PRONV[f.pes]} da tabela do verbete. Trocar o modal não mexe em mais nada na frase.`; };
    q("[data-v=prox]").addEventListener("click", () => { k = (k + 1) % FS.length; w = null; desenha(); });
    SIM.deMdTroca._ult = { poe: (i, x) => { k = i; w = x || null; desenha(); }, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, m: w || FS[k].m, texto: q("[data-v=fr]").textContent, daFonte: (w || FS[k].m) === FS[k].m }) }; desenha(); };

  /* nome: "Que modal falta nesta frase?" · matéria: Alemão · tema: DG13 */
  SIM.deMdQue = (el, F) => { const FS = Z.mdQuiz(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { const m = pick(r, [...new Set(FS.map((f) => f.m))]), L = FS.map((f, i) => i).filter((i) => FS[i].m === m && i !== k); k = L.length ? pick(r, L) : FS.findIndex((f) => f.m === m); res = null; desenha(); };
    const responde = (m) => { if (res !== null) return; res = m; feitos++; if (m === FS[k].m) certos++; desenha(); };
    const desenha = () => { const f = FS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:22px;font-weight:600">${res === null ? esc(f.f.slice(0, f.p[0].i)) + cor("____") + esc(f.f.slice(f.p[0].i + f.p[0].t.length)) : Z.mdFraseHtml(f, 22)}</span></p>
        <p style="text-align:center;margin:4px 0">Tradução do dicionário: <span lang="en">"${esc(f.en)}"</span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Qual modal a fonte usa? (As formas abaixo são as de ${Z.PRONV[f.pes]}, no ${Z.mdTempoNome(f.tempo)}.)</p>` : fb(res === f.m, `<span lang="de">${esc(f.p[0].t)}</span>, de ${esc(f.m)}`) + `<p style="text-align:center;margin:4px 0">${esc(Z.mdPorque(f))}.</p>` + creditoFrase(f)}</div>`;
      q("[data-v=ops]").innerHTML = Z.mdSeis().map((m) => `<button class="bt" lang="de" data-o="${m}" ${res !== null ? "disabled" : ""} style="${res !== null && m === f.m ? "border-color:var(--ok)" : ""}">${esc(Z.mdForma(m, f.tempo, f.pes))}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Entram aqui só as ${FS.length} frases em que a tradução inglesa da fonte aponta um único modal (can, must, may, should, want…). A resposta aceita é a palavra da fonte; em outras frases mais de um modal caberia.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deMdQue._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, m: FS[k].m, res, certos, feitos }) }; prox(); };

  /* nome: "Nas frases da fonte: clique no modal e no infinitivo" · matéria: Alemão · tema: DG13 */
  SIM.deMdFrase = (el, F) => { const FS = Z.mdFrases(["inf", "so"]); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.sepAlvo(FS[k]);
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique no modal e, se houver, no infinitivo que ele comanda. Há frases em que o modal está sozinho. Depois confira.</p>` : fb(res, `<span lang="de">${esc(f.p.map((p) => p.t).join(" … "))}</span> · ${Z.mdTipoNome(f.tipo)}`) + `<p style="text-align:center;margin:4px 0">${esc(Z.mdPorque(f))}.</p>` + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      const P = Z.placarMdFim(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FS.length} frases copiadas das fontes. Nas ${P.n} com modal + infinitivo, o infinitivo é a última palavra em ${P.fim}; o modal é a primeira palavra em ${P.prim.length} (todas perguntas), a segunda em ${P.seg.length} e vem mais adiante em ${P.outro.length}.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deMdFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "muss nicht ou darf nicht?" · matéria: Alemão · tema: DG13 */
  SIM.deMdNao = (el, F) => { const PT = ["eu", "você", "ele", "nós", "vocês", "eles"]; let r = rng(1), it = { i: 0, q: "muss" }, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n; do { n = { i: Math.floor(r() * 6), q: pick(r, ["muss", "darf"]) }; } while (n.i === it.i && n.q === it.q); it = n; res = null; desenha(); };
    const responde = (x) => { if (res !== null) return; res = x; feitos++; if (x === it.q) certos++; desenha(); };
    const desenha = () => { const N = DE().MODS.neg, nome = Z.MD_NEG.find((x) => x[0] === it.q)[1];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;font-size:20px">Sujeito: <b lang="de">${Z.PRONV[it.i]}</b> (${PT[it.i]}). Sentido pedido: <b>${nome}</b>.</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Qual das duas negações diz isso?</p>` : fb(res === it.q, `<span lang="de">${esc(Z.mdNeg(it.i, it.q))}</span>`) + `<p style="text-align:center;margin:4px 0">Na fonte: <span lang="de">${esc(N[1].de)}</span> = <span lang="en">"${esc(N[1].en)}"</span>; <span lang="de">${esc(N[2].de)}</span> = <span lang="en">"${esc(N[2].en)}"</span>.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.MD_NEG.map((x) => `<button class="bt" lang="de" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === it.q ? "border-color:var(--ok)" : ""}">${esc(Z.mdNeg(it.i, x[0]))}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. As duas frases de cada pessoa são montadas pelo site (pronome + forma da tabela + nicht), a partir das linhas da fonte para ich. Quem vem do inglês erra aqui: "must not" não é muss nicht.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deMdNao._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i, x) => { it = { i, q: x }; res = null; desenha(); }, responde, est: () => ({ ...it, certa: Z.mdNeg(it.i, it.q), res, certos, feitos }) }; desenha(); };

  /* nome: "No Perfekt: o modal no infinitivo ou no particípio?" · matéria: Alemão · tema: DG13 */
  SIM.deMdPart = (el, F) => { const FS = Z.mdFrases(["perf", "part"]); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), ult = (f) => f.p[f.p.length - 1], ge = (f) => Z.fv(f.m).part2.find((x) => /^ge/.test(x));
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === FS[k].tipo) certos++; desenha(); };
    const desenha = () => { const f = FS[k], u = ult(f);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:22px;font-weight:600">${res === null ? esc(f.f.slice(0, u.i)) + cor("____") + esc(f.f.slice(u.i + u.t.length)) : Z.mdFraseHtml(f, 22)}</span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">A lacuna é o modal <b lang="de">${esc(f.m)}</b> no Perfekt. Que forma a fonte usa?</p>` : fb(res === f.tipo, `<span lang="de">${esc(u.t)}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(Z.mdPorque(f))}.</p>` + creditoFrase(f)}</div>`;
      q("[data-v=ops]").innerHTML = [["perf", f.m], ["part", ge(f)]].map((x) => `<button class="bt" lang="de" data-o="${x[0]}" ${res !== null ? "disabled" : ""} style="${res !== null && x[0] === f.tipo ? "border-color:var(--ok)" : ""}">${esc(x[1])}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      const P = Z.placarMdPart(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São só ${FS.length} frases das fontes: ${P.perf} com outro infinitivo (o modal fica no infinitivo, no fim) e ${P.part} sem outro verbo (particípio com ge-). Olhe se há outro infinitivo antes da lacuna.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deMdPart._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, tipo: FS[k].tipo, res, certos, feitos }) }; desenha(); };

  /* nome: "Escreva a forma do modal" · matéria: Alemão · tema: DG13 */
  SIM.deMdEscreve = (el, F) => { let modo = "pres", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(Z.MD_TEMPOS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;width:260px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const certa = () => Z.fv(it.w)[modo][it.i];
    const prox = () => { let n; do { n = { w: pick(r, Z.mdSeis()), i: Math.floor(r() * 6) }; } while (it && n.w === it.w && n.i === it.i); it = n; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().includes(inp.value.trim().normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const g = Z.mdGlosa(it.w);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(Z.PRONV[it.i])} ____</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">verbo <b lang="de">${esc(it.w)}</b> (${esc(g.pt)}) · ${Z.mdTempoNome(modo)}</p>${res === null ? "" : fb(res, `<span lang="de">${esc(certa().join(" ou "))}</span>`) + (res ? "" : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">Você escreveu: <span lang="de">${esc(inp.value)}</span></p>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Uma palavra só, sem o pronome. A resposta é a casa da tabela do verbete (${Z.mdTempoNome(modo)}).`; };
    liga(el, "m", (m) => { modo = m; prox(); });
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deMdEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); prox(); }, poe: (w, i) => { it = { w, i: i || 0 }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, modo, certa: certa(), res, certos, feitos }) }; prox(); };
})();
