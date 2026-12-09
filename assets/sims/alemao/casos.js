/* Alemão · os casos na frase (núcleo em SIM.de e os laboratórios do DG04; servem também aos temas do dativo e do genitivo).
   Dados: SIM.DE.CASOS (GERADO): frases da fonte com o papel de cada pedaço marcado (o gerador confere cada marca contra as tabelas do artigo,
   dos pronomes e do substantivo), a tabela de pronomes pessoais do verbete "ich" do Wiktionary, os exemplos por extenso das páginas "Grammatical
   case" e "German nouns" da Wikipedia, e SIM.DE.NOM2 (substantivos que só estes temas usam; ficam fora dos bancos medidos no DG02 e no DG03).
   O que se MEDE aqui, na hora, contra as tabelas do dicionário: em que colunas o artigo muda do nominativo para outro caso (SIM.de.detMuda),
   quantos substantivos mudam de forma (SIM.de.placarMuda) e quanto acerta a regra "masculino terminado em -e, -and, -ant, -ent, -ist"
   (SIM.de.placarFraco): ela é só de letras, e a fonte fala também do sentido (pessoas e animais), por isso erra para os dois lados. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const Mai = (s) => s[0].toUpperCase() + s.slice(1);

  /* ---------- núcleo ---------- */
  Z.pal = (w) => DE().PAL[w] || (DE().NOM || {})[w] || (DE().NOM2 || {})[w] || (DE().NOM3 || {})[w] || (DE().NOM4 || {})[w] || (DE().NOM5 || {})[w] || (DE().NOM6 || {})[w];
  /* substantivos com tabela completa: os do DG03 e os que só os temas dos casos usam */
  Z.nomesCaso = () => Z.nomesDecl().concat(Object.keys(DE().NOM2 || {}).filter((w) => { const p = Z.pal(w); return p.decl && "mfn".includes(p.g) && !p.gs; }));
  Z.mudaNome = (w, caso, num) => { const b = Z.formaCaso(w, caso, num || "sg"), a = Z.formaCaso(w, "nom", num || "sg"); return a && b ? !b.todas.includes(a.f) : null; };
  Z.placarMuda = (caso, num) => { const r = {}; for (const g of "mfn") { const l = Z.nomesCaso().filter((w) => Z.pal(w).g === g && Z.mudaNome(w, caso, num) !== null); r[g] = { n: l.length, mudam: l.filter((w) => Z.mudaNome(w, caso, num)) }; } return r; };
  /* em que colunas (0 m, 1 f, 2 n, 3 plural) a palavra tem, no caso dado, forma diferente da do nominativo */
  Z.detMuda = (id, caso) => [0, 1, 2, 3].filter((i) => Z.detForma(id, "nom", i) !== null && Z.detForma(id, caso, i) !== Z.detForma(id, "nom", i));
  Z.placarDetAcc = () => { const ids = Z.dets(), so = ids.filter((id) => Z.detMuda(id, "acc").join() === "0"), en = ids.filter((id) => /en$/.test(Z.detForma(id, "acc", 0))); return { n: ids.length, soMasc: so.length, emEn: en.length, ids }; };
  /* a regra de letras tirada da frase da fonte sobre os masculinos fracos */
  Z.FRACO_FINS = ["e", "and", "ant", "ent", "ist"];
  Z.fracoRegra = (w) => Z.pal(w).g === "m" && Z.FRACO_FINS.some((f) => w.endsWith(f));
  Z.placarFraco = (fins) => { const F2 = fins || Z.FRACO_FINS, reg = (w) => F2.some((f) => w.endsWith(f)), M = Z.nomesCaso().filter((w) => Z.pal(w).g === "m"), muda = (w) => Z.mudaNome(w, "acc", "sg");
    const acerta = M.filter((w) => reg(w) === muda(w)); return { n: M.length, ok: acerta.length, mudam: M.filter(muda), simMuda: M.filter((w) => reg(w) && muda(w)), simNao: M.filter((w) => reg(w) && !muda(w)), naoMuda: M.filter((w) => !reg(w) && muda(w)) }; };
  /* pronomes pessoais */
  Z.pronTab = () => DE().CASOS.pron;
  Z.pronMuda = (caso) => Z.pronTab().cols.map((c, i) => i).filter((i) => Z.pronTab()[caso][i] !== Z.pronTab().nom[i]);
  /* frases marcadas */
  Z.PAPEL = { suj: ["sujeito", "quem faz, ou de quem se fala", "nom"], pred: ["predicativo", "o que se diz que o sujeito é, depois de sein", "nom"], obj: ["objeto direto", "quem ou o que recebe a ação", "acc"], tempo: ["expressão de tempo", "quando", "acc"],
    ind: ["objeto indireto", "a quem, ou para quem", "dat"], vdat: ["objeto de um verbo que pede dativo", "quem o verbo atinge", "dat"], prepd: ["pedaço depois de preposição, no dativo", "o caso vem da preposição", "dat"], prepa: ["pedaço depois de preposição, no acusativo", "o caso vem da preposição", "acc"],
    gen: ["genitivo que completa um substantivo", "de quem, ou de quê", "gen"], prepg: ["pedaço depois de preposição, no genitivo", "o caso vem da preposição", "gen"] };
  Z.frasesCaso = (papeis, banco) => DE().CASOS[banco || "frases"].filter((f) => !papeis || f.p.some((p) => papeis.includes(p.papel)));
  /* corta a frase em palavras (com a posição de cada uma) e diz a que pedaço marcado cada palavra pertence */
  Z.palavrasDe = (f) => { const l = []; const re = /\S+/g; let m; while ((m = re.exec(f.f))) { const i = m.index, j = i + m[0].length, pi = f.p.findIndex((p) => i < p.i + p.t.length && j > p.i); l.push({ t: m[0], i, pi }); } return l; };
  /* a cor é a do caso: nominativo, acusativo, dativo, genitivo */
  Z.COR_PAPEL = { suj: "var(--ok)", pred: "var(--ok)", obj: "var(--warn)", tempo: "var(--warn)", prepa: "var(--warn)", ind: "var(--materia)", vdat: "var(--materia)", prepd: "var(--materia)", gen: "var(--acc)", prepg: "var(--acc)" };
  Z.fraseMarcada = (f, t) => { let h = "", pos = 0; for (const p of f.p) { h += esc(f.f.slice(pos, p.i)) + `<span style="border-bottom:3px solid ${Z.COR_PAPEL[p.papel]};padding-bottom:1px">${esc(p.t)}</span>`; pos = p.i + p.t.length; }
    return `<span lang="de" style="font-size:${t || 19}px;font-weight:600">${h + esc(f.f.slice(pos))}</span>`; };
  Z.pedacoTxt = (p) => { const caso = Z.casoNome(p.caso);
    if (p.tipo === "pron") return `pronome pessoal no ${caso} (${p.cols.map((i) => Z.pronTab().cols[i][1]).join(" / ")})`;
    if (p.tipo === "dem") return `a forma ${p.t.toLowerCase()} usada sozinha, como pronome: ${caso} ${p.cols.map((i) => Z.COLS[i][1]).join(" ou ")}`;
    return `${Z.derDieDas(p.lema)} é ${Z.GEN[p.g]}; ${caso} ${p.num === "pl" ? "plural" : Z.GEN[p.g]} de ${p.det}`; };
  /* de onde vem o caso do pedaço: do papel na frase, da preposição ou do verbo */
  Z.pedacoPorque = (p) => (p.papel === "prepg" ? `vem depois de ${p.prep}, que na língua formal pede o genitivo` : p.de ? `completa o substantivo ${p.de}: de quem, ou de quê` : p.prep ? `vem depois de ${p.prep}, que ${p.duas ? "aceita dativo ou acusativo" : "pede sempre o " + Z.casoNome(p.caso)}` : p.verbo ? `o verbo ${p.verbo} pede o dativo` : Z.PAPEL[p.papel][1]);
  /* as formas que disputam a lacuna de um pedaço: as dos quatro casos, na coluna da palavra (nos pronomes, a do genitivo só entra quando ela é a resposta) */
  Z.opcoesLacuna = (p) => { const ks = ["nom", "acc", "dat"]; let fs;
    if (p.tipo === "pron") fs = ks.concat(p.caso === "gen" ? ["gen"] : []).map((k) => Z.pronTab()[k][p.cols[0]]);
    else { const id = p.tipo === "dem" ? "der" : p.det, col = p.tipo === "dem" ? p.cols[0] : p.num === "pl" ? 3 : "mfn".indexOf(p.g); fs = ks.map((k) => Z.detForma(id, k, col)).concat(Z.detForma(id, "gen", col)); }
    const prim = p.t.split(" ")[0], mai = prim[0] !== prim[0].toLowerCase() && (p.tipo !== "pron" || p.i === 0 || prim === "Sie");
    return { certa: prim, ops: [...new Set(fs.filter(Boolean).map((f) => (mai && p.i === 0 ? Mai(f) : f)))] }; };

  /* nome: "Quem faz e quem recebe" · matéria: Alemão · tema: DG04, DG05 */
  SIM.deCasoFrase = (el, F, o) => { const FR = Z.frasesCaso(o && (o.papeis || o.so), o && o.banco); let r = rng(1), fi = 0, pi = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra frase</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const SO = o && o.so, alvos = (f) => f.p.map((p, i) => i).filter((i) => !SO || SO.includes(f.p[i].papel));
    const prox = () => { fi = Math.floor(r() * FR.length); const al = alvos(FR[fi]); pi = al[Math.floor(r() * al.length)]; res = null; desenha(); };
    const clica = (k) => { if (res !== null) return; const ws = Z.palavrasDe(FR[fi]); res = k; feitos++; if (ws[k].pi === pi) certos++; desenha(); };
    const desenha = () => { const f = FR[fi], p = f.p[pi], ws = Z.palavrasDe(f), PP = Z.PAPEL[p.papel], certo = res !== null && ws[res].pi === pi;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:6px 0;font-size:17px">Clique numa palavra do <b>${PP[0]}</b> (${Z.pedacoPorque(p)}).</p>
        <div class="bts" style="justify-content:center;gap:6px;margin:10px 0">${ws.map((w, k) => `<button class="bt" lang="de" data-w="${k}" ${res !== null ? "disabled" : ""} style="font-size:20px;${res !== null && w.pi >= 0 ? "border-color:" + Z.COR_PAPEL[f.p[w.pi].papel] : ""}">${esc(w.t)}</button>`).join("")}</div>
        ${res === null ? "" : fb(certo, `o ${PP[0]} é <span lang="de">${esc(p.t)}</span>`) + `<p style="text-align:center;margin:6px 0">${Z.fraseMarcada(f, 20)}</p><p style="text-align:center;margin:4px 0;color:var(--ink2)">${esc(f.pt)}</p>
          <ul style="margin:8px auto;max-width:640px">${f.p.map((x) => `<li><b lang="de">${esc(x.t)}</b>: ${Z.PAPEL[x.papel][0]}${x.prep || x.verbo ? " (" + Z.pedacoPorque(x) + ")" : ""}, no <b>${Z.casoNome(x.caso)}</b>. ${Mai(Z.pedacoTxt(x))}.</li>`).join("")}</ul>
          <p style="text-align:center;margin:4px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}.${f.en ? ` Tradução da fonte: <span lang="en">${esc(f.en)}</span>` : ""} A tradução para o português é do site.</p>`}</div>`;
      el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.w)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São ${FR.length} frases copiadas das fontes; o papel de cada pedaço foi marcado pelo site e conferido, pelo gerador, contra as tabelas do artigo, dos pronomes e do substantivo.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCasoFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (a, b) => { fi = a; pi = b; res = null; desenha(); }, clica, n: () => FR.length, est: () => ({ fi, pi, f: FR[fi].f, pedaco: FR[fi].p[pi].t, papel: FR[fi].p[pi].papel, palavras: Z.palavrasDe(FR[fi]).map((w) => ({ t: w.t, pi: w.pi })), res, certos, feitos }) }; prox(); };

  /* nome: "Do nominativo ao acusativo: o que muda" · matéria: Alemão · tema: DG04 */
  SIM.deCasoTroca = (el, F, o) => { const caso = (o && o.caso) || "acc", IDS = ["der", "ein", "kein", "mein", "dieser"], COLQ = [["m", "masculino"], ["f", "feminino"], ["n", "neutro"], ["p", "plural"], ["x", "masculinos que mudam"]];
    let id = "der", col = "m", r = rng(1), w = "Hund";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">palavra da frente</p><div class="bts">${botoes(IDS.map((k) => [k, k]), "d", id)}</div></div><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">substantivo</p><div class="bts">${botoes(COLQ, "g", col)}<button class="bt peq" data-v="prox">outro</button></div></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), num = () => (col === "p" ? "pl" : "sg");
    const pool = () => { const ws = Z.nomesCaso().filter((x) => !Z.genConflito(x, caso)); return col === "x" ? ws.filter((x) => Z.pal(x).g === "m" && Z.mudaNome(x, caso, "sg")) : col === "p" ? ws.filter((x) => Z.sintagma("der", x, "nom", "pl") && Z.sintagma("der", x, caso, "pl")) : ws.filter((x) => Z.pal(x).g === col); };
    const prox = () => { const p = pool(); w = p[Math.floor(r() * p.length)]; desenha(); };
    const par = () => { const usa = id === "ein" && num() === "pl" ? "kein" : id; return { usa, a: Z.sintagma(usa, w, "nom", num()), b: Z.sintagma(usa, w, caso, num()) }; };
    const dif = (x, y) => (x === y ? esc(y) : `<span style="color:var(--warn)">${esc(y)}</span>`);
    const desenha = () => { const { usa, a, b } = par(), p = Z.pal(w), pm = Z.placarMuda(caso, "sg"), mudaDet = a.det !== b.det, mudaN = a.nome !== b.nome;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;color:var(--ink2)">${Z.derDieDas(w)} · ${p.pt} · ${Z.GEN[p.g]}${num() === "pl" ? " · no plural" : ""}</p>
        <div style="display:flex;justify-content:center;gap:28px;align-items:center;flex-wrap:wrap;margin:10px 0"><div style="text-align:center"><div style="font-size:13px;color:var(--ink3)">nominativo</div><div lang="de" style="${GRANDE}">${esc(a.txt)}</div></div><div style="font-size:26px;color:var(--ink3)">→</div><div style="text-align:center"><div style="font-size:13px;color:var(--ink3)">${Z.casoNome(caso)}</div><div lang="de" style="${GRANDE}">${dif(a.det, b.det)} ${dif(a.nome, b.nome)}</div></div></div>
        <p style="text-align:center;margin:6px 0">${mudaDet ? `A palavra da frente muda: <b lang="de">${esc(a.det)}</b> → <b lang="de">${esc(b.det)}</b>.` : "A palavra da frente não muda."} ${mudaN ? `O substantivo também muda: <b lang="de">${esc(a.nome)}</b> → <b lang="de">${esc(b.nome)}</b> (tabela do dicionário).` : "O substantivo não muda."}${usa !== id ? " (ein não tem plural: aqui está kein.)" : ""}</p></div>`;
      q("[data-v=st]").innerHTML = `Contado agora nas tabelas do dicionário, no singular: dos ${pm.m.n} masculinos do banco, <b>${pm.m.mudam.length}</b> mudam de forma no ${Z.casoNome(caso)}; dos ${pm.f.n} femininos, <b>${pm.f.mudam.length}</b>; dos ${pm.n.n} neutros, <b>${pm.n.mudam.length}</b>. A palavra da frente (${esc(id)}) muda ${Z.detMuda(id, caso).length ? "na coluna do " + Z.detMuda(id, caso).map((i) => Z.COLS[i][1]).join(", do ") : "em nenhuma coluna"}. Artigo + substantivo é combinação montada pelo site com as duas tabelas.`; };
    liga(el, "d", (k) => { id = k; desenha(); }); liga(el, "g", (k) => { col = k; prox(); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCasoTroca._ult = { semente: (n) => { r = rng(n); prox(); }, poe: (i2, c2, w2) => { id = i2; col = c2; w = w2; desenha(); }, est: () => ({ id, col, w, caso, ...par(), pool: pool().length, placar: Z.placarMuda(caso, "sg") }) }; desenha(); };

  /* nome: "Complete a frase: que forma entra?" · matéria: Alemão · tema: DG04, DG05 */
  SIM.deCasoLacuna = (el, F, o) => { const FR = Z.frasesCaso(o && o.papeis, o && o.banco); const ITENS = []; FR.forEach((f, fi) => f.p.forEach((p, pi) => { if (Z.opcoesLacuna(p).ops.length > 1 && (!o || !o.so || o.so.includes(p.papel))) ITENS.push([fi, pi]); }));
    let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), it = () => { const [fi, pi] = ITENS[k]; return { f: FR[fi], p: FR[fi].p[pi] }; };
    const comLacuna = () => { const { f, p } = it(), prim = p.t.split(" ")[0]; return esc(f.f.slice(0, p.i)) + `<span style="color:var(--materia)">${res === null ? "____" : esc(prim)}</span>` + esc(f.f.slice(p.i + prim.length)); };
    const prox = () => { k = Math.floor(r() * ITENS.length); res = null; desenha(); };
    const responde = (v) => { if (res !== null) return; res = v; feitos++; if (v === Z.opcoesLacuna(it().p).certa) certos++; desenha(); };
    const desenha = () => { const { f, p } = it(), op = Z.opcoesLacuna(p), PP = Z.PAPEL[p.papel];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div lang="de" style="${GRANDE};text-align:center">${comLacuna()}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${esc(f.pt)}</p>
        ${res === null ? `<p style="text-align:center;margin:6px 0">${p.tipo === "det" ? `O substantivo é ${Z.derDieDas(p.lema)} (${Z.GEN[p.g]}).` : "Falta um pronome."} Que forma entra na lacuna?</p>` : fb(res === op.certa, `<span lang="de">${esc(op.certa)}</span>`) + `<p style="text-align:center;margin:4px 0">O pedaço <b lang="de">${esc(p.t)}</b> é o ${PP[0]} (${Z.pedacoPorque(p)}): <b>${Z.casoNome(p.caso)}</b>. ${Mai(Z.pedacoTxt(p))}.</p><p style="text-align:center;margin:4px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = op.ops.map((x) => `<button class="bt" lang="de" data-o="${esc(x)}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:84px;${res !== null && x === op.certa ? "border-color:var(--ok)" : ""}">${esc(x)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${ITENS.length} lacunas em ${FR.length} frases das fontes. As opções são as formas da mesma palavra em outros casos.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCasoLacuna._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (n) => { k = n; res = null; desenha(); }, responde, n: () => ITENS.length, est: () => ({ k, f: it().f.f, pedaco: it().p.t, papel: it().p.papel, caso: it().p.caso, ...Z.opcoesLacuna(it().p), res, certos, feitos }) }; prox(); };

  /* nome: "Pronomes pessoais: do nominativo ao acusativo" · matéria: Alemão · tema: DG04 */
  SIM.dePronCasos = (el, F, o) => { const KS = (o && o.casos) || ["nom", "acc"]; let escondido = false, vistos = new Set(), sel = null;
    el.insertAdjacentHTML("beforeend", `<div data-v="tb" style="overflow-x:auto"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="esc" aria-pressed="false">esconder e lembrar</button><button class="bt peq" data-v="ver">mostrar tudo</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), T = Z.pronTab();
    const clica = (k, i) => { vistos.add(k + i); sel = { k, i }; desenha(); };
    const desenha = () => {
      q("[data-v=tb]").innerHTML = `<table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th></th>${T.cols.map((c) => `<th style="font-weight:500;font-size:12px;max-width:86px">${c[1]}</th>`).join("")}</tr></thead><tbody>${KS.map((k) => `<tr><th style="text-align:left">${Z.casoNome(k)}</th>${T.cols.map((c, i) => { const f = T[k][i], vis = k === "nom" || !escondido || vistos.has(k + i), mudou = k !== "nom" && f !== T.nom[i];
        return `<td><button class="bt peq" lang="de" data-k="${k}" data-i="${i}" aria-pressed="${!!(sel && sel.k === k && sel.i === i)}" style="min-width:62px;font-size:17px;${vis && mudou ? "border-color:var(--warn)" : ""}">${vis ? esc(f) : "?"}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.k, +b.dataset.i)));
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${sel ? `<p style="margin:6px 0;text-align:center"><b lang="de" style="font-size:20px">${esc(T[sel.k][sel.i])}</b>: ${Z.casoNome(sel.k)} de <b lang="de">${esc(T.nom[sel.i])}</b> (${T.cols[sel.i][1]}). ${sel.k === "nom" ? "" : T[sel.k][sel.i] === T.nom[sel.i] ? "Igual ao nominativo." : "Diferente do nominativo."}</p>` : `<p style="margin:6px 0;text-align:center;color:var(--ink2)">Clique numa casa. Com "esconder e lembrar", tente dizer a forma antes de clicar.</p>`}</div>`;
      q("[data-v=st]").innerHTML = KS.filter((k) => k !== "nom").map((k) => { const m = Z.pronMuda(k); return `No ${Z.casoNome(k)}, ${m.length} das ${T.cols.length} colunas têm forma diferente da do nominativo (${m.map((i) => `${T.nom[i]} → ${T[k][i]}`).join(", ")})`; }).join(". ") + ". Contado agora na tabela do dicionário (verbete ich). As casas com borda colorida são as que mudam."; };
    q("[data-v=esc]").addEventListener("click", (ev) => { escondido = !escondido; vistos = new Set(); sel = null; ev.target.setAttribute("aria-pressed", escondido); desenha(); });
    q("[data-v=ver]").addEventListener("click", () => { KS.forEach((k) => T.cols.forEach((c, i) => vistos.add(k + i))); desenha(); });
    SIM.dePronCasos._ult = { clica, esconde: (v) => { escondido = v; vistos = new Set(); sel = null; desenha(); }, est: () => ({ casos: KS, sel, escondido, vistos: vistos.size, mudam: KS.filter((k) => k !== "nom").map((k) => Z.pronMuda(k)) }) }; desenha(); };

  /* nome: "O substantivo muda? A regra das letras contra o dicionário" · matéria: Alemão · tema: DG04 */
  SIM.deNomeFraco = (el, F) => { let modo = "simMuda";
    const MODOS = [["simMuda", "a regra diz que muda, e muda"], ["simNao", "a regra diz que muda, e não muda"], ["naoMuda", "a regra não avisa, e muda"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(MODOS, "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const p = Z.placarFraco(), l = p[modo];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr><th>nominativo</th><th>acusativo (dicionário)</th><th>sentido</th></tr></thead><tbody>${l.map((w) => { const s = Z.sintagma("der", w, "acc", "sg"); return `<tr><td lang="de">${esc(Z.derDieDas(w))}</td><td lang="de">${esc(s.aceitas.join(" ou "))}</td><td>${esc(Z.pal(w).pt)}</td></tr>`; }).join("")}</tbody></table></div>`;
      q("[data-v=st]").innerHTML = `Regra de letras: "masculino terminado em ${Z.FRACO_FINS.map((f) => "-" + f).join(", ")} muda no acusativo". Nos ${p.n} masculinos do banco ela acerta <b>${p.ok}</b> (diz certo se muda ou não). Dos ${p.mudam.length} que mudam, avisa ${p.simMuda.length}; dá ${p.simNao.length} alarmes falsos. Contado agora. A fonte fala de sentido (pessoas e animais) e de "alguns outros": só pelas letras não se decide, e a forma certa é a do dicionário.`; };
    liga(el, "m", (k) => { modo = k; desenha(); });
    SIM.deNomeFraco._ult = { modo: (k) => { modo = k; desenha(); }, est: () => ({ modo, lista: Z.placarFraco()[modo], placar: Z.placarFraco() }) }; desenha(); };
})();
