/* Alemão · o genitivo (núcleo em SIM.de e os laboratórios do DG06).
   Dados: SIM.DE.CASOS (GERADO): frasesGen (frases das fontes com cada pedaço marcado e conferido pelo gerador; no genitivo que completa um
   substantivo, o gerador confere que a palavra de antes é um substantivo do banco; depois de preposição, que ela vem logo antes e está na lista
   da fonte), prepGen (as preposições da página "Dative case" da Wikipedia, com a marca de caso do dicionário), genEx e genPron (exemplos e
   pronomes da página "Genitive case", cruzados com o dicionário) e genConflito (palavras em que o cabeçalho e a tabela do verbete divergem).
   O que se MEDE aqui, na hora, contra as tabelas do dicionário: as terminações do genitivo nas palavras do tipo de der e de ein
   (SIM.de.placarDetGen), a regra da fonte "-es com uma sílaba, -s com mais" (SIM.de.genRegra, SIM.de.placarGen), o feminino e o plural, que
   não mudam (SIM.de.placarGenFem, SIM.de.placarGenPl), e os masculinos fracos (SIM.de.placarGenFracos). */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;

  /* ---------- núcleo ---------- */
  /* terminações do genitivo: masculino -es, feminino -er, neutro -es, plural -er */
  Z.GEN_FINS = ["es", "er", "es", "er"];
  Z.placarDetGen = () => { const ids = Z.dets(), cols = (id) => [0, 1, 2, 3].filter((i) => Z.detForma(id, "gen", i) !== null);
    return { n: ids.length, ids, fins: ids.filter((id) => cols(id).every((i) => Z.detForma(id, "gen", i).endsWith(Z.GEN_FINS[i]))), femDat: ids.filter((id) => Z.detForma(id, "gen", 1) === Z.detForma(id, "dat", 1)),
      mascNeutro: ids.filter((id) => Z.detForma(id, "gen", 0) === Z.detForma(id, "gen", 2)), femPlural: ids.filter((id) => Z.detForma(id, "gen", 3) === null || Z.detForma(id, "gen", 1) === Z.detForma(id, "gen", 3)) }; };
  /* substantivos com genitivo singular na tabela, sem os que o próprio verbete escreve de dois jeitos que não se encontram */
  Z.nomesGen = (gs) => Z.nomesCaso().filter((w) => (gs || "mfn").includes(Z.pal(w).g) && Z.formaCaso(w, "gen", "sg") && !Z.genConflito(w, "gen"));
  Z.silabas = (w) => Z.grupos(w).length;
  /* como o genitivo singular (primeira forma do dicionário) sai do nominativo */
  Z.genTipo = (w) => { const n = Z.formaCaso(w, "nom", "sg").f, f = Z.formaCaso(w, "gen", "sg").f; return f === n ? "igual" : f === n + "s" ? "s" : f === n + "es" ? "es" : f === n + "n" || f === n + "en" ? "n" : f === n + "ns" || f === n + "ens" ? "ns" : "outro"; };
  Z.GEN_TIPO = { igual: "igual ao nominativo", s: "ganha -s", es: "ganha -es", n: "ganha -n ou -en", ns: "ganha -ns ou -ens", outro: "outra mudança" };
  /* a regra da fonte: "-es se tem uma sílaba, -s se tem mais" (a sílaba é contada pelos grupos de vogal da escrita, como no DG01) */
  Z.genRegra = (w) => w + (Z.silabas(w) === 1 ? "es" : "s");
  Z.placarGen = () => { const L = Z.nomesGen("mn"), g = (w) => Z.formaCaso(w, "gen", "sg"), prim = (w) => g(w).f === Z.genRegra(w), ace = (w) => g(w).todas.includes(Z.genRegra(w)), uma = L.filter((w) => Z.silabas(w) === 1), mais = L.filter((w) => Z.silabas(w) > 1);
    const tipos = {}; L.forEach((w) => { const t = Z.genTipo(w); (tipos[t] = tipos[t] || []).push(w); });
    return { n: L.length, prim: L.filter(prim), aceita: L.filter(ace), soAceita: L.filter((w) => ace(w) && !prim(w)), erra: L.filter((w) => !ace(w)), duas: L.filter((w) => g(w).todas.includes(w + "s") && g(w).todas.includes(w + "es")),
      uma: { n: uma.length, prim: uma.filter(prim).length, aceita: uma.filter(ace).length }, mais: { n: mais.length, prim: mais.filter(prim).length, aceita: mais.filter(ace).length }, tipos }; };
  Z.placarGenFem = () => { const L = Z.nomesGen("f"); return { n: L.length, iguais: L.filter((w) => Z.genTipo(w) === "igual").length, genDat: L.filter((w) => Z.formaCaso(w, "dat", "sg") && Z.formaCaso(w, "gen", "sg").f === Z.formaCaso(w, "dat", "sg").f).length }; };
  Z.placarGenPl = () => { const L = Z.nomesCaso().filter((w) => Z.formaCaso(w, "nom", "pl") && Z.formaCaso(w, "gen", "pl")); return { n: L.length, iguais: L.filter((w) => Z.formaCaso(w, "gen", "pl").f === Z.formaCaso(w, "nom", "pl").f).length }; };
  /* os masculinos que mudam no acusativo (os fracos do DG04): que terminação têm no genitivo */
  Z.placarGenFracos = () => { const L = Z.nomesGen("m").filter((w) => Z.mudaNome(w, "acc", "sg")), t = (k) => L.filter((w) => Z.genTipo(w) === k); return { n: L.length, lista: L, emN: t("n"), emNs: t("ns"), outros: L.filter((w) => !["n", "ns"].includes(Z.genTipo(w))), genAcc: L.filter((w) => Z.formaCaso(w, "gen", "sg").todas.includes(Z.formaCaso(w, "acc", "sg").f)) }; };
  Z.prepsGen = () => DE().CASOS.prepGen.map((p) => ({ p: p[0], en: p[1], pt: p[2], dic: p[3], alt: p[4], soGen: !/dative/.test(p[3]) }));
  /* "a coisa do dono": combinação montada pelo site com as tabelas do artigo e do substantivo */
  Z.genPosse = (coisa, dono, id) => { const a = Z.sintagma("der", coisa, "nom", "sg"), b = Z.sintagma(id || "der", dono, "gen", "sg"); return a && b ? { a, b, txt: a.txt + " " + b.txt, aceitas: b.aceitas.map((x) => a.txt + " " + x) } : null; };
  const COISAS = ["Auto", "Haus", "Buch", "Hund", "Katze", "Name", "Bild", "Zimmer", "Fahrrad", "Tisch"], DONOS = ["Vater", "Mutter", "Frau", "Mann", "Kind", "Freund", "Schwester", "Bruder", "Lehrer", "Student", "Junge", "Herr", "Mädchen", "Kollege", "Tochter", "Sohn"];
  Z.genPosseListas = () => ({ coisas: COISAS.filter((w) => Z.pal(w) && Z.formaCaso(w, "nom", "sg")), donos: DONOS.filter((w) => Z.pal(w) && Z.formaCaso(w, "gen", "sg") && !Z.genConflito(w, "gen")) });

  /* nome: "Do nominativo ao genitivo: o que muda" · matéria: Alemão · tema: DG06 */
  SIM.deGenTroca = (el, F) => { SIM.deCasoTroca(el, F, { caso: "gen" }); SIM.deGenTroca._ult = SIM.deCasoTroca._ult; };

  /* nome: "Pronomes pessoais: os quatro casos" · matéria: Alemão · tema: DG06, DG08 */
  SIM.dePronGen = (el, F) => { SIM.dePronCasos(el, F, { casos: ["nom", "acc", "dat", "gen"] }); SIM.dePronGen._ult = SIM.dePronCasos._ult; };

  /* nome: "De quem é? Ache o genitivo na frase" · matéria: Alemão · tema: DG06 */
  SIM.deGenFrase = (el, F) => { SIM.deCasoFrase(el, F, { banco: "frasesGen", so: ["gen", "prepg"] }); SIM.deGenFrase._ult = SIM.deCasoFrase._ult; };

  /* nome: "Complete com o genitivo" · matéria: Alemão · tema: DG06 */
  SIM.deGenLacuna = (el, F) => { SIM.deCasoLacuna(el, F, { banco: "frasesGen", so: ["gen", "prepg"] }); SIM.deGenLacuna._ult = SIM.deCasoLacuna._ult; };

  /* nome: "O -s e o -es do genitivo: a regra contra o dicionário" · matéria: Alemão · tema: DG06 */
  SIM.deGenRegra = (el, F) => { let modo = "prim", r = rng(1), ini = 0; const N = 10;
    const MODOS = [["prim", "a regra dá a 1ª forma"], ["soAceita", "a regra dá uma forma aceita"], ["erra", "a regra erra"], ["duas", "o dicionário aceita -s e -es"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MODOS, "m", modo)}<button class="bt peq" data-v="prox">outras</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lista = () => { const l = Z.placarGen()[modo]; return l.length <= N ? l : Array.from({ length: N }, (x, i) => l[(ini + i) % l.length]); };
    const desenha = () => { const p = Z.placarGen(), l = lista();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${l.length ? `<table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>nominativo</th><th>sílabas</th><th>genitivo (dicionário)</th><th>a regra diz</th><th>sentido</th></tr></thead><tbody>${l.map((w) => { const g = Z.formaCaso(w, "gen", "sg"), reg = Z.genRegra(w), bom = g.todas.includes(reg);
        return `<tr><td lang="de">${esc(Z.derDieDas(w))}</td><td>${Z.silabas(w)}</td><td lang="de"><b>${esc("des " + g.todas.join(" ou "))}</b></td><td lang="de" style="color:${bom ? "var(--ok)" : "var(--warn)"}">${esc(reg)}</td><td>${esc(Z.pal(w).pt)}</td></tr>`; }).join("")}</tbody></table>` : `<p style="text-align:center;color:var(--ink2)">Nenhuma palavra do banco cai aqui.</p>`}</div>`;
      q("[data-v=st]").innerHTML = `Regra da fonte: "normalmente -es se a palavra tem uma sílaba, -s se tem mais". Nos ${p.n} masculinos e neutros do banco, ela dá a primeira forma do dicionário em <b>${p.prim.length}</b> e uma forma que o dicionário aceita em <b>${p.aceita.length}</b>; erra em ${p.erra.length}. Com uma sílaba (${p.uma.n} palavras): ${p.uma.prim} na primeira forma, ${p.uma.aceita} aceitas. Com mais de uma (${p.mais.n}): ${p.mais.prim} e ${p.mais.aceita}. O dicionário aceita as duas terminações em ${p.duas.length} palavras. Contado agora; as sílabas são os grupos de vogal da escrita. A tabela mostra até ${N} palavras por vez.`; };
    liga(el, "m", (k) => { modo = k; ini = 0; desenha(); }); q("[data-v=prox]").addEventListener("click", () => { const t = Z.placarGen()[modo].length; ini = t ? Math.floor(r() * t) : 0; desenha(); });
    SIM.deGenRegra._ult = { modo: (k) => { modo = k; ini = 0; desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ modo, lista: lista(), placar: Z.placarGen() }) }; desenha(); };

  /* nome: "De quem é? Monte e escreva o genitivo" · matéria: Alemão · tema: DG06 */
  SIM.deGenMonta = (el, F) => { const LS = Z.genPosseListas(), IDS = [["der", "der, die, das"], ["ein", "ein, eine"], ["mein", "mein, meine"]]; let id = "der", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">palavra na frente do dono</p><div class="bts">${botoes(IDS, "m", id)}</div></div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;width:380px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), certa = () => Z.genPosse(it.coisa, it.dono, id);
    const prox = () => { it = { coisa: LS.coisas[Math.floor(r() * LS.coisas.length)], dono: LS.donos[Math.floor(r() * LS.donos.length)] }; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().aceitas.includes(inp.value.trim().replace(/\s+/g, " ").normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const c = certa(), pc = Z.pal(it.coisa), pd = Z.pal(it.dono), nomDono = Z.sintagma(id, it.dono, "nom", "sg");
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div style="display:flex;justify-content:center;gap:26px;align-items:center;flex-wrap:wrap;margin:8px 0"><div style="text-align:center"><div style="font-size:13px;color:var(--ink3)">a coisa</div><div lang="de" style="${GRANDE}">${esc(c.a.txt)}</div><div style="color:var(--ink2)">${esc(pc.pt)}</div></div><div style="font-size:22px;color:var(--ink3)">de</div><div style="text-align:center"><div style="font-size:13px;color:var(--ink3)">o dono (no nominativo)</div><div lang="de" style="${GRANDE}">${esc(nomDono.txt)}</div><div style="color:var(--ink2)">${esc(pd.pt)} · ${Z.GEN[pd.g]}</div></div></div>
        <p style="text-align:center;margin:4px 0;color:var(--ink2)">Escreva as quatro palavras, com o dono no genitivo; as maiúsculas contam.</p>${res === null ? "" : fb(res, `<span lang="de">${esc(c.aceitas.join(" ou "))}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(id)} no genitivo ${Z.GEN[pd.g]}: <b lang="de">${esc(c.b.det)}</b>. O substantivo: <b lang="de">${esc(Z.formaCaso(it.dono, "nom", "sg").f)}</b> → <b lang="de">${esc(Z.formaCaso(it.dono, "gen", "sg").todas.join(" ou "))}</b> (${Z.GEN_TIPO[Z.genTipo(it.dono)]}; tabela do dicionário).</p>`}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${LS.coisas.length} coisas e ${LS.donos.length} donos do banco. A combinação é montada pelo site com as tabelas do artigo e do substantivo: não é frase copiada de fonte.`; };
    liga(el, "m", (m) => { id = m; res = null; inp.value = ""; desenha(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deGenMonta._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { id = m; res = null; desenha(); }, poe: (coisa, dono, i2) => { it = { coisa, dono }; if (i2) id = i2; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, listas: () => LS, est: () => ({ ...it, id, aceitas: certa().aceitas, txt: certa().txt, res, certos, feitos }) }; prox(); };

  /* nome: "Preposições de genitivo: o que diz a fonte e o que diz o dicionário" · matéria: Alemão · tema: DG06 */
  SIM.deGenPrep = (el, F) => { const PS = Z.prepsGen(); let k = PS[0].p;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(PS.map((x) => [x.p, x.p]), "p", k)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), exs = (p) => DE().CASOS.frasesGen.filter((f) => f.p.some((x) => x.papel === "prepg" && x.prep === p));
    const desenha = () => { const x = PS.find((y) => y.p === k), fs = exs(k), N = DE().NOTAS, col = k === "wegen" ? N.cs_gen_wetter : k === "außerhalb" ? N.cs_gen_von : null;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div lang="de" style="${GRANDE};text-align:center">${esc(x.p)}${x.alt ? ` <span style="font-size:18px;font-weight:500;color:var(--ink2)">(também ${esc(x.alt)})</span>` : ""}</div>
        <p style="text-align:center;margin:6px 0">Glosa da fonte: <span lang="en">${esc(x.en)}</span>. Tradução do site: ${esc(x.pt)}.</p>
        <p style="text-align:center;margin:6px 0">Marca de caso no dicionário: <span lang="en">[with ${esc(x.dic)}]</span>. ${x.soGen ? "O dicionário cita só o genitivo." : "O dicionário cita o genitivo e também o dativo."}</p>
        ${fs.map((f) => `<p style="text-align:center;margin:8px 0 2px">${Z.fraseMarcada(f, 19)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`).join("") || `<p style="text-align:center;margin:8px 0;color:var(--ink2)">As fontes baixadas não trazem frase de exemplo com esta preposição seguida de artigo no genitivo.</p>`}
        ${col ? `<p style="text-align:center;margin:8px auto;max-width:640px;font-size:14px;color:var(--ink2)">A fonte, sobre a língua do dia a dia: <span lang="en">"${esc(col)}"</span></p>` : ""}</div>`;
      q("[data-v=st]").textContent = `São ${PS.length} preposições: quatro da frase da fonte e mais a do exemplo que ela dá. No dicionário, ${PS.filter((y) => !y.soGen).length} trazem também o dativo na marca de caso e ${PS.filter((y) => y.soGen).length} traz só o genitivo. Contado agora.`; };
    liga(el, "p", (p) => { k = p; desenha(); });
    SIM.deGenPrep._ult = { poe: (p) => { k = p; desenha(); }, n: () => PS.length, est: () => ({ p: k, ...PS.find((y) => y.p === k), frases: exs(k).map((f) => f.f) }) }; desenha(); };
})();
