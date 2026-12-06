/* Alemão · o dativo (núcleo em SIM.de e os laboratórios do DG05).
   Dados: SIM.DE.CASOS (GERADO): frasesDat (frases das fontes com cada pedaço marcado e conferido pelo gerador; nas de preposição e de verbo
   de dativo, o gerador confere também que a preposição vem logo antes do pedaço e que ela, ou o verbo, está na lista da fonte), prepDat,
   prepDuasDat e verbosDat (as três listas da página "Dative case" da Wikipedia, com a glosa em inglês da fonte e a tradução do site).
   O que se MEDE aqui, na hora, contra as tabelas do dicionário: as terminações do dativo nas palavras do tipo de der e de ein
   (SIM.de.placarDetDat) e a regra do -n do dativo plural (SIM.de.datPlRegra, SIM.de.placarDatPl). */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;

  /* ---------- núcleo ---------- */
  /* terminações do dativo: masculino -em, feminino -er, neutro -em, plural -en */
  Z.DAT_FINS = ["em", "er", "em", "en"];
  Z.placarDetDat = () => { const ids = Z.dets(), cols = (id) => [0, 1, 2, 3].filter((i) => Z.detForma(id, "dat", i) !== null && Z.detForma(id, "nom", i) !== null);
    return { n: ids.length, ids, fins: ids.filter((id) => cols(id).every((i) => Z.detForma(id, "dat", i).endsWith(Z.DAT_FINS[i]))), todasMudam: ids.filter((id) => Z.detMuda(id, "dat").length === cols(id).length) }; };
  /* dativo plural: a regra da fonte ("quem não termina em -n nem em -s ganha -n"), aplicada ao nominativo plural do dicionário */
  Z.comDatPl = () => Z.nomesCaso().filter((w) => Z.formaCaso(w, "nom", "pl") && Z.formaCaso(w, "dat", "pl"));
  Z.datPlRegra = (w) => { const n = Z.formaCaso(w, "nom", "pl").f; return /[ns]$/.test(n) ? n : n + "n"; };
  Z.placarDatPl = () => { const L = Z.comDatPl(), nomPl = (w) => Z.formaCaso(w, "nom", "pl").f, certo = (w) => Z.formaCaso(w, "dat", "pl").todas.includes(Z.datPlRegra(w));
    return { n: L.length, ok: L.filter(certo), erra: L.filter((w) => !certo(w)), ganha: L.filter((w) => certo(w) && !/[ns]$/.test(nomPl(w))), jaN: L.filter((w) => certo(w) && /n$/.test(nomPl(w))), emS: L.filter((w) => certo(w) && /s$/.test(nomPl(w))) }; };
  /* palavras em que o dicionário dá primeiro uma forma diferente da do nominativo, mas aceita também a igual (não entram em placarMuda) */
  Z.primDifere = (caso, num) => Z.nomesCaso().filter((w) => { const a = Z.formaCaso(w, "nom", num || "sg"), b = Z.formaCaso(w, caso, num || "sg"); return a && b && b.todas.includes(a.f) && b.f !== a.f; });
  /* as três listas de preposições das fontes */
  Z.prepsCaso = () => { const C = DE().CASOS; return C.prepDat.map((p) => ({ p: p[0], en: p[1], pt: p[2], k: "dat" })).concat(C.prepAcc.map((p) => ({ p, en: "", pt: "", k: "acc" })), C.prepDuasDat.map((p) => ({ p: p[0], en: p[1], pt: p[2], k: "duas" }))); };
  Z.PREP_K = { dat: "sempre dativo", acc: "sempre acusativo", duas: "os dois: dativo ou acusativo" };

  /* nome: "Do nominativo ao dativo: o que muda" · matéria: Alemão · tema: DG05 */
  SIM.deDatTroca = (el, F) => { SIM.deCasoTroca(el, F, { caso: "dat" }); SIM.deDatTroca._ult = SIM.deCasoTroca._ult; };

  /* nome: "Pronomes pessoais: nominativo, acusativo e dativo" · matéria: Alemão · tema: DG05 */
  SIM.dePronDat = (el, F) => { SIM.dePronCasos(el, F, { casos: ["nom", "acc", "dat"] }); SIM.dePronDat._ult = SIM.dePronCasos._ult; };

  /* nome: "O -n do dativo plural: a regra contra o dicionário" · matéria: Alemão · tema: DG05 */
  SIM.deDatPlural = (el, F) => { let modo = "ganha", r = rng(1), ini = 0; const N = 10;
    const MODOS = [["ganha", "ganha -n"], ["jaN", "o plural já termina em -n"], ["emS", "o plural termina em -s"], ["erra", "a regra erra"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MODOS, "m", modo)}<button class="bt peq" data-v="prox">outras</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const lista = () => { const l = Z.placarDatPl()[modo]; return l.length <= N ? l : Array.from({ length: N }, (x, i) => l[(ini + i) % l.length]); };
    const desenha = () => { const p = Z.placarDatPl(), l = lista();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${l.length ? `<table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>singular</th><th>nominativo plural</th><th>dativo plural (dicionário)</th><th>a regra diz</th><th>sentido</th></tr></thead><tbody>${l.map((w) => { const a = Z.sintagma("der", w, "nom", "pl"), b = Z.sintagma("der", w, "dat", "pl"), reg = Z.datPlRegra(w), bom = Z.formaCaso(w, "dat", "pl").todas.includes(reg);
        return `<tr><td lang="de">${esc(Z.derDieDas(w))}</td><td lang="de">${esc(a.txt)}</td><td lang="de"><b>${esc(b.det + " " + b.aceitas.map((x) => x.split(" ").slice(1).join(" ")).join(" ou "))}</b></td><td lang="de" style="color:${bom ? "var(--ok)" : "var(--warn)"}">${esc(reg)}</td><td>${esc(Z.pal(w).pt)}</td></tr>`; }).join("")}</tbody></table>` : `<p style="text-align:center;color:var(--ink2)">Nenhuma palavra do banco cai aqui.</p>`}</div>`;
      q("[data-v=st]").innerHTML = `Regra da fonte: "no dativo plural, todo substantivo que ainda não termina em -n ou -s ganha -n". Aplicada ao nominativo plural do dicionário, nos ${p.n} substantivos do banco com plural, ela dá a forma do dicionário em <b>${p.ok.length}</b>: ${p.ganha.length} ganham -n, ${p.jaN.length} já terminam em -n, ${p.emS.length} terminam em -s. Erra em ${p.erra.length}. Contado agora. A tabela mostra até ${N} palavras por vez.`; };
    liga(el, "m", (k) => { modo = k; ini = 0; desenha(); }); q("[data-v=prox]").addEventListener("click", () => { const t = Z.placarDatPl()[modo].length; ini = t ? Math.floor(r() * t) : 0; desenha(); });
    SIM.deDatPlural._ult = { modo: (k) => { modo = k; ini = 0; desenha(); }, semente: (n) => { r = rng(n); }, est: () => ({ modo, lista: lista(), placar: Z.placarDatPl() }) }; desenha(); };

  /* nome: "Depois da preposição: dativo, acusativo ou os dois?" · matéria: Alemão · tema: DG05 */
  SIM.dePrepCaso = (el, F) => { const PS = Z.prepsCaso(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { k = Math.floor(r() * PS.length); res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === PS[k].k) certos++; desenha(); };
    const exemplo = (x) => { const fs = DE().CASOS.frasesDat.filter((f) => f.p.some((p) => p.prep === x.p)); return fs.length ? fs[0] : null; };
    const desenha = () => { const x = PS[k], ex = exemplo(x), C = DE().CASOS;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div lang="de" style="${GRANDE};text-align:center">${esc(x.p)}</div>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que caso vem depois desta preposição?</p>` : fb(res === x.k, Z.PREP_K[x.k]) + `<p style="text-align:center;margin:4px 0">${x.en ? `Glosa da fonte: <span lang="en">${esc(x.en)}</span>. Tradução do site: ${esc(x.pt)}.` : "Está na lista da página do acusativo, que não dá glosa."}${x.k === "duas" ? " Dativo para o lugar onde algo está; acusativo para a direção." : ""}</p>
          ${ex ? `<p style="text-align:center;margin:6px 0">${Z.fraseMarcada(ex, 19)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(ex.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(ex.fonte)}. Tradução do site.</p>` : ""}`}</div>`;
      q("[data-v=ops]").innerHTML = Object.keys(Z.PREP_K).map((v) => `<button class="bt" data-o="${v}" ${res !== null ? "disabled" : ""} style="${res !== null && v === x.k ? "border-color:var(--ok)" : ""}">${Z.PREP_K[v]}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${PS.length} preposições, de três listas das fontes: ${C.prepDat.length} que pedem sempre o dativo, ${C.prepAcc.length} que pedem sempre o acusativo e ${C.prepDuasDat.length} que aceitam os dois.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePrepCaso._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (p) => { k = PS.findIndex((x) => x.p === p); res = null; desenha(); }, responde, n: () => PS.length, est: () => ({ p: PS[k].p, k: PS[k].k, res, certos, feitos, ex: (exemplo(PS[k]) || {}).f || null }) }; prox(); };
})();
