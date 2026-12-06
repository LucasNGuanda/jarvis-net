/* Alemão · artigos e determinantes (núcleo em SIM.de e os laboratórios do DG03).
   Dados: SIM.DE.ART.tab (tabelas da Wikipedia "German declension": artigo definido, indefinido, terminações dos dois tipos, dieser, jeder, kein,
   dein, ihr, euer) e SIM.DE.DET (tabela de cada palavra no verbete do Wiktionary). O gerador só grava se as duas páginas da Wikipedia e o
   dicionário derem as mesmas tabelas, e se o artigo escrito em cada tabela de declinação de substantivo do dicionário for o da tabela (SIM.DE.ART.cruzNomes).
   Regra "radical + terminação" = MODELO que se mede: cada casa montada pela regra é comparada com a casa do dicionário (SIM.de.placarDet).
   A forma do substantivo em cada caso vem sempre da tabela do dicionário (SIM.de.formaCaso), nunca de regra. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, emb = Z.emb, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 42px/1.1 Inter,system-ui,sans-serif;letter-spacing:.5px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;

  /* ---------- núcleo ---------- */
  Z.CASOS = [["nom", "nominativo"], ["acc", "acusativo"], ["dat", "dativo"], ["gen", "genitivo"]];
  Z.casoNome = (k) => Z.CASOS.find((c) => c[0] === k)[1];
  Z.COLS = [["m", "masculino"], ["f", "feminino"], ["n", "neutro"], ["p", "plural"]];
  Z.dets = () => Object.keys(DE().DET);
  Z.det = (id) => DE().DET[id];
  Z.detForma = (id, caso, col) => Z.det(id).t[caso][typeof col === "number" ? col : "mfnp".indexOf(col)];
  Z.detCasas = (id) => { const l = []; for (const [k] of Z.CASOS) for (let i = 0; i < 4; i++) { const f = Z.det(id).t[k][i]; if (f) l.push({ caso: k, col: i, f }); } return l; };
  Z.ondeForma = (id, forma) => Z.detCasas(id).filter((c) => c.f === forma);
  Z.detDistintas = (id) => [...new Set(Z.detCasas(id).map((c) => c.f))];
  Z.casaTxt = (c) => `${Z.casoNome(c.caso)} ${Z.COLS[c.col][1]}`;
  /* a regra: radical + terminação da tabela da fonte (as palavras como dieser perdem o -er; as como ein ficam inteiras; o definido é "d" + terminação) */
  Z.detRadical = (id) => { const t = Z.det(id).tipo; return t === "def" ? "d" : t === "der" ? id.slice(0, -2) : id; };
  Z.detRegra = (id) => { const d = Z.det(id), term = DE().ART.tab[d.tipo === "def" || d.tipo === "der" ? "termDer" : "termEin"], r = Z.detRadical(id), t = {};
    for (const [k] of Z.CASOS) t[k] = term[k].map((e, i) => (d.t[k][i] === null ? null : r + (e || "").replace(/^-/, ""))); return t; };
  Z.placarDet = (id) => { const d = Z.det(id), reg = Z.detRegra(id), falhas = []; let n = 0, ok = 0, comVar = 0;
    for (const c of Z.detCasas(id)) { n++; const r = reg[c.caso][c.col]; if (r === c.f) { ok++; comVar++; continue; } const v = ((d.var || {})[c.caso + "." + "mfnp"[c.col]] || []).includes(r); if (v) comVar++; falhas.push({ caso: c.caso, col: c.col, regra: r, dic: c.f, variante: v }); }
    return { id, n, ok, comVar, falhas }; };
  Z.placarDetTotal = (ids) => { let n = 0, ok = 0; const por = (ids || Z.dets()).map(Z.placarDet); por.forEach((p) => { n += p.n; ok += p.ok; }); return { n, ok, por }; };
  /* o substantivo em cada caso: sempre a tabela do dicionário (a primeira forma da casa; as outras são aceitas como variantes) */
  Z.nomesDecl = () => Z.nomes().filter((w) => { const d = Z.pal(w).decl; return d && Z.CASOS.every(([k]) => d[k] && d[k][0]); });
  Z.formaCaso = (w, caso, num) => { const d = Z.pal(w).decl; if (!d || !d[caso]) return null; const bruto = d[caso][num === "pl" ? 1 : 0]; if (!bruto) return null;
    const todas = bruto.split(",").map((s) => s.trim().replace(/\d+$/, "")).filter(Boolean); return { f: todas[0], todas }; };
  Z.sintagma = (id, w, caso, num) => { const col = num === "pl" ? 3 : "mfn".indexOf(Z.pal(w).g), a = Z.detForma(id, caso, col), n = Z.formaCaso(w, caso, num); if (!a || !n) return null;
    return { det: a, nome: n.f, txt: a + " " + n.f, aceitas: n.todas.map((f) => a + " " + f), col }; };
  /* palavra em que o próprio verbete diverge no genitivo singular (cabeçalho × tabela): fica fora dos sorteios do genitivo; a lista vem do gerador */
  Z.genConflito = (w, caso) => caso === "gen" && (((DE().CASOS || {}).genConflito || {}).lista || []).some((c) => c.w === w);
  const DETQ = ["der", "ein", "kein", "dieser", "mein"];

  /* nome: "A tabela de cada artigo" · matéria: Alemão · tema: DG03 */
  SIM.deArtTabela = (el, F) => { let id = "der", sel = null, escondido = false, vistos = new Set();
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">palavra</p><div class="bts">${botoes(Z.dets().map((k) => [k, k]), "d", id)}</div></div></div><div data-v="tb"></div>
      <div class="bts" style="justify-content:center"><button class="bt peq" data-v="esc" aria-pressed="false">esconder e lembrar</button><button class="bt peq" data-v="ver">mostrar tudo</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const d = Z.det(id), iguais = sel ? Z.ondeForma(id, sel.f) : [];
      q("[data-v=tb]").innerHTML = `<table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th></th>${Z.COLS.map((c) => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>${Z.CASOS.map(([k, nome]) => `<tr><th style="text-align:left">${nome}</th>${[0, 1, 2, 3].map((i) => { const f = d.t[k][i], chave = k + i, vis = !escondido || vistos.has(chave), mesma = sel && f === sel.f && vis;
        return f === null ? `<td style="color:var(--ink3)">—</td>` : `<td><button class="bt peq" lang="de" data-c="${k}" data-i="${i}" aria-pressed="${!!(sel && sel.caso === k && sel.col === i)}" style="min-width:86px;font-size:17px;${mesma ? "border-color:var(--ok)" : ""}">${vis ? esc(f) : "?"}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.c, +b.dataset.i)));
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${sel ? `<p style="margin:6px 0;text-align:center"><b lang="de" style="font-size:20px">${esc(sel.f)}</b>: ${Z.casaTxt(sel)}.</p><p style="margin:6px 0;text-align:center">${iguais.length > 1 ? `A mesma forma aparece em ${iguais.length} casas: ${iguais.map(Z.casaTxt).join("; ")}.` : "Esta forma só aparece nesta casa."}</p>` : `<p style="margin:6px 0;text-align:center;color:var(--ink2)">Clique numa casa: o site mostra em que outras casas a mesma forma aparece.</p>`}</div>`;
      const n = Z.detCasas(id).length, dist = Z.detDistintas(id);
      q("[data-v=st]").innerHTML = `<b lang="de">${esc(id)}</b> (${d.pt}): ${n} casas com forma e só <b>${dist.length}</b> formas diferentes (${dist.map(esc).join(", ")}). Contado agora na tabela do dicionário${d.var ? "; o dicionário dá também variantes em algumas casas, que não aparecem aqui" : ""}.${d.t.nom[3] === null ? " Esta palavra não tem plural." : ""}`; };
    const clica = (k, i) => { const f = Z.det(id).t[k][i]; if (f === null) return; vistos.add(k + i); sel = { caso: k, col: i, f }; desenha(); };
    liga(el, "d", (k) => { id = k; sel = null; vistos = new Set(); desenha(); });
    q("[data-v=esc]").addEventListener("click", (ev) => { escondido = !escondido; vistos = new Set(); sel = null; ev.target.setAttribute("aria-pressed", escondido); desenha(); });
    q("[data-v=ver]").addEventListener("click", () => { Z.detCasas(id).forEach((c) => vistos.add(c.caso + c.col)); desenha(); });
    SIM.deArtTabela._ult = { poe: (k) => { id = k; sel = null; vistos = new Set(); desenha(); }, clica, esconde: (v) => { escondido = v; vistos = new Set(); sel = null; desenha(); }, est: () => ({ id, sel, escondido, vistos: vistos.size, distintas: Z.detDistintas(id), iguais: sel ? Z.ondeForma(id, sel.f).length : 0 }) }; desenha(); };

  /* sorteio comum: palavra do banco com tabela, caso, número e determinante (cs = lista de casos, para os temas que treinam só alguns) */
  const sorteia = (r, dq, cs) => { const ws = Z.nomesDecl(), CS = cs || Z.CASOS.map((c) => c[0]); for (let t = 0; t < 200; t++) { const w = ws[Math.floor(r() * ws.length)], caso = CS[Math.floor(r() * CS.length)], id = dq === "todos" ? DETQ[Math.floor(r() * DETQ.length)] : dq, num = r() < 0.25 ? "pl" : "sg";
      if (Z.sintagma(id, w, caso, num) && !Z.genConflito(w, caso) && (caso !== "nom" || num === "pl" || id !== "der")) return { w, caso, num, id }; } return { w: "Tisch", caso: "acc", num: "sg", id: "der" }; };
  const MODQ = [["der", "der, die, das"], ["ein", "ein, eine"], ["kein", "kein, keine"], ["todos", "misturado"]];
  const pede = (it) => { const p = Z.pal(it.w); return `<div lang="de" style="${GRANDE};text-align:center">${esc(Z.derDieDas(it.w))}</div><p style="text-align:center;margin:8px 0;color:var(--ink2)">${p.pt} · ${Z.GEN[p.g]}</p><p style="text-align:center;margin:8px 0;font-size:18px">Com <b lang="de">${esc(it.id)}</b>, no <b>${Z.casoNome(it.caso)}</b> ${it.num === "pl" ? "<b>plural</b>" : "singular"}:</p>`; };

  /* nome: "Qual é a forma do artigo?" · matéria: Alemão · tema: DG03 */
  SIM.deArtQuiz = (el, F, o) => { const CSQ = o && o.casos; let dq = "der", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">artigo</p><div class="bts">${botoes(MODQ, "m", dq)}</div></div></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.sintagma(it.id, it.w, it.caso, it.num);
    const prox = () => { it = sorteia(r, dq, CSQ); res = null; desenha(); };
    const responde = (f) => { if (res !== null) return; res = f; feitos++; if (f === certa().det) certos++; desenha(); };
    const desenha = () => { const c = certa();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${pede(it)}${res === null ? "" : fb(res === c.det, `<span lang="de">${esc(c.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">Na tabela de ${esc(it.id)}: ${Z.casoNome(it.caso)}, coluna do ${Z.COLS[c.col][1]} → <b lang="de">${esc(c.det)}</b>. A forma do substantivo é a do dicionário.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = Z.detDistintas(it.id).map((f) => `<button class="bt" lang="de" data-o="${esc(f)}" ${res !== null ? "disabled" : ""} style="font-size:18px;min-width:84px;${res !== null && f === c.det ? "border-color:var(--ok)" : ""}">${esc(f)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. O gênero é o do dicionário; a forma do artigo é a da tabela da fonte.`; };
    q("[data-v=prox]").addEventListener("click", prox); liga(el, "m", (m) => { dq = m; prox(); });
    SIM.deArtQuiz._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { dq = m; prox(); }, poe: (w, caso, num, id) => { it = { w, caso, num, id }; res = null; desenha(); }, responde, est: () => ({ ...it, certa: certa().det, txt: certa().txt, res, certos, feitos, ops: Z.detDistintas(it.id) }) }; prox(); };

  /* nome: "Radical mais terminação, contra o dicionário" · matéria: Alemão · tema: DG03 */
  SIM.deArtRegra = (el, F) => { let id = "dieser";
    el.insertAdjacentHTML("beforeend", `<div data-v="bts"></div><div data-v="tb"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const tot = Z.placarDetTotal(), p = Z.placarDet(id), d = Z.det(id), reg = Z.detRegra(id), dw = d.tipo === "def" || d.tipo === "der";
      q("[data-v=bts]").innerHTML = `<div class="bts" style="gap:6px">${tot.por.map((x) => `<button class="bt peq" lang="de" data-d="${x.id}" aria-pressed="${x.id === id}" style="${x.ok < x.n ? "border-color:var(--warn)" : ""}">${x.id} <small>${x.ok}/${x.n}</small></button>`).join("")}</div>`;
      el.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { id = b.dataset.d; desenha(); }));
      q("[data-v=tb]").innerHTML = `<table class="tb" style="margin:8px auto;text-align:center"><thead><tr><th></th>${Z.COLS.map((c) => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>${Z.CASOS.map(([k, nome]) => `<tr><th style="text-align:left">${nome}</th>${[0, 1, 2, 3].map((i) => { const f = d.t[k][i], r = reg[k][i]; return f === null ? `<td style="color:var(--ink3)">—</td>` : r === f ? `<td lang="de">${esc(f)}</td>` : `<td lang="de" style="color:var(--warn)"><s>${esc(r)}</s> ${esc(f)}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="margin:6px 0"><b lang="de">${esc(id)}</b>: radical <b lang="de">${esc(Z.detRadical(id))}-</b> mais as terminações da tabela ${dw ? "do tipo de der (-er, -e, -es…)" : "do tipo de ein (sem terminação, -e, -en…)"}. Bate com o dicionário em <b>${p.ok} de ${p.n}</b> casas.</p>${p.falhas.length ? `<p style="margin:6px 0;color:var(--warn)">Em laranja: riscado, o que a regra daria; ao lado, o que o dicionário dá.${p.falhas.some((x) => x.variante) ? ` Em ${p.falhas.filter((x) => x.variante).length} dessas casas o dicionário dá a forma da regra como variante.` : ""}</p>` : ""}</div>`;
      q("[data-v=st]").innerHTML = `Somando as ${tot.por.length} palavras: a regra acerta <b>${tot.ok} de ${tot.n}</b> casas. Contado agora. Onde falha, vale a tabela: o artigo definido não se monta com "d" mais terminação, e euer encurta o radical (a fonte avisa). Além disso, o gerador do site conferiu o artigo escrito em ${DE().ART.cruzNomes.casas} casas das tabelas de ${DE().ART.cruzNomes.nomes} substantivos do dicionário: todas trazem o artigo da tabela.`; };
    SIM.deArtRegra._ult = { escolhe: (k) => { id = k; desenha(); }, est: () => ({ id, placar: Z.placarDet(id), total: Z.placarDetTotal() }) }; desenha(); };

  /* nome: "Escreva o artigo e o substantivo" · matéria: Alemão · tema: DG03, DG04, DG05, DG06 */
  SIM.deArtEscreve = (el, F, o) => { const CSQ = o && o.casos; let dq = "der", r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">artigo</p><div class="bts">${botoes(MODQ, "m", dq)}</div></div></div><div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;min-width:280px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"), certa = () => Z.sintagma(it.id, it.w, it.caso, it.num);
    const prox = () => { it = sorteia(r, dq, CSQ); res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; res = certa().aceitas.includes(inp.value.trim().replace(/\s+/g, " ").normalize("NFC")); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const c = certa();
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${pede(it)}<p style="text-align:center;margin:4px 0;color:var(--ink2)">Escreva as duas palavras; as maiúsculas contam.</p>${res === null ? "" : fb(res, `<span lang="de">${esc(c.aceitas.join(" ou "))}</span>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. O artigo vem da tabela da fonte e o substantivo, da tabela de declinação do dicionário (às vezes ele também muda, e isso é assunto dos próximos temas).`; };
    liga(el, "m", (m) => { dq = m; prox(); }); q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.deArtEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { dq = m; prox(); }, poe: (w, caso, num, id) => { it = { w, caso, num, id }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, est: () => ({ ...it, aceitas: certa().aceitas, res, certos, feitos }) }; prox(); };
})();
