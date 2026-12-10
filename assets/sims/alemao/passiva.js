/* Alemão · voz passiva (DG19). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.PASSV
     · frases: frases da Wikipedia ("German conjugation", "Passive voice", "Impersonal passive voice") e de exemplos do Wiktionary, cada uma
       com o tipo (pres, pret, perf, plus, fut, k2, modal, est), a pessoa, o auxiliar conjugado, o particípio, o infinitivo e, quando há,
       worden / werden, o modal, o agente e a oração subordinada. O gerador confere: a frase na fonte; o particípio na tabela do verbo; o
       auxiliar na tabela de werden, de sein ou do modal, na pessoa dita; worden / werden presentes quando o tipo pede e ausentes quando não;
     · defWerden, defVon, defDurch: as definições do dicionário; inf, dativo, din, errada, rodape, man: linhas da Wikipedia citadas no tema.
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md): onde ficam o particípio, o auxiliar e worden / werden
   (placarPv). A POSIÇÃO não é exigida pelo gerador.
   O que é do site e é dito na tela: a mesma frase em outro tempo (pvMuda: troca o auxiliar pela forma da tabela e põe worden ou werden no
   fim), conferida contra as frases do gramado da Wikipedia (placarPvMuda); as traduções.
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const credito = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const de = (t) => `<span lang="de">${esc(t)}</span>`;
  const min = (w) => w[0].toLowerCase() + w.slice(1), mai = (w) => w[0].toUpperCase() + w.slice(1);

  /* ---------- núcleo ---------- */
  Z.pvFrases = () => DE().PASSV.frases;
  Z.pvV = (w) => Z.rxv(w) || ["VERB6", "VERB7", "VERB8", "VERB9"].map((b) => (DE()[b] || {})[w]).find(Boolean) || null;
  Z.PV_TIPOS = ["pres", "pret", "perf", "plus", "fut", "k2", "modal", "est"];
  Z.PV_NT = { pres: "presente", pret: "Präteritum", perf: "Perfekt", plus: "Plusquamperfekt", fut: "futuro", k2: "Konjunktiv II (würde)", modal: "com verbo modal", est: "passiva de estado (sein)" };
  Z.PV_RECEITA = { pres: "werden no presente + particípio", pret: "werden no Präteritum + particípio", perf: "sein no presente + particípio + worden", plus: "sein no Präteritum + particípio + worden", fut: "werden no presente + particípio + werden",
    k2: "würde + particípio + werden", modal: "modal conjugado + particípio + werden", est: "sein + particípio, sem worden" };
  // palavras da frase, com a pontuação separada
  const corta = (t) => t.split(" ").map((w) => { const m = w.match(/^(.*?)([.,!?]*)$/); return { t: m[1], depois: m[2] }; });
  // onde estão o auxiliar, o particípio, worden / werden e o agente (índices das palavras da frase); ini e fim = a oração da passiva
  Z.pvTokens = (f) => { const toks = corta(f.f); let ini = 0, fim = toks.length - 1;
    if (f.sub) { const n = f.sub.split(" ").length; for (let i = 0; i + n <= toks.length; i++) if (toks.slice(i, i + n).map((t) => t.t).join(" ") === f.sub.replace(/[.,!?]/g, "")) { ini = i; fim = i + n - 1; break; } }
    else { const ipx = toks.findIndex((t) => t.t === f.part); for (let i = ipx; i > 0; i--) if (/,/.test(toks[i - 1].depois)) { ini = i; break; } for (let i = ipx; i < toks.length; i++) if (/,/.test(toks[i].depois)) { fim = i; break; } }
    const dentro = (i) => i >= ini && i <= fim, ip = toks.findIndex((t, i) => dentro(i) && t.t === f.part);
    let inf = -1; if (f.nf) for (let i = fim; i >= ini; i--) if (toks[i].t === f.nf) { inf = i; break; }
    const ia = toks.findIndex((t, i) => dentro(i) && i !== inf && i !== ip && (t.t === f.aux || (i === 0 && min(t.t) === f.aux)));
    let ag = []; if (f.ag) { const A = (f.ag[0] + " " + f.ag[1]).split(" "); for (let i = ini; i + A.length - 1 <= fim; i++) if (A.every((w, j) => toks[i + j].t === w)) { ag = A.map((w, j) => i + j); break; } }
    return { toks, ini, fim, ia, ip, inf, ag }; };
  // a oração da passiva: as palavras e as posições dentro dela
  Z.pvOr = (f) => { const T = Z.pvTokens(f), pal = T.toks.slice(T.ini, T.fim + 1).map((t) => t.t), n = pal.length, ia = T.ia - T.ini, ip = T.ip - T.ini, inf = T.inf < 0 ? -1 : T.inf - T.ini;
    const principal = !f.sub, fimOk = f.sub ? (f.nf ? false : ip === n - 2 && ia === n - 1) : f.nf ? ip === n - 2 && inf === n - 1 : ip === n - 1;
    return { f, pal, n, ia, ip, inf, principal, fimOk, partUlt: ip === n - 1, aux2: ia === 1, aux1: ia === 0 }; };
  Z.pvVerbos = () => [...new Set(Z.pvFrases().map((f) => f.inf))].sort((a, b) => a.localeCompare(b, "de"));
  Z.pvFraseHtml = (f, tam, o) => { o = o || {}; const T = Z.pvTokens(f);
    return `<span lang="de" data-pv style="font-size:${tam || 18}px;font-weight:600">` + T.toks.map((t, i) => { const lac = o.lacuna === i;
      const st = o.semCor ? "" : i === T.ia ? "color:var(--materia);border-bottom:2px solid var(--materia)" : i === T.ip ? "color:var(--acc);border-bottom:2px solid var(--acc)" : i === T.inf ? "color:var(--materia)" : T.ag.includes(i) ? "border-bottom:2px dotted var(--ok)" : "";
      return `<span style="${lac ? "color:var(--acc)" : st}">${lac ? "____" : esc(t.t)}</span>${esc(t.depois)}`; }).join(" ") + `</span>`; };
  Z.pvPorque = (f) => { const base = `${de(f.part)} é o particípio de ${de(f.inf)}`;
    const aux = f.tipo === "modal" ? `${de(f.aux)} é o modal ${de(f.modal)} conjugado` : f.tipo === "perf" || f.tipo === "plus" || f.tipo === "est" ? `${de(f.aux)} é forma de ${de("sein")}` : `${de(f.aux)} é forma de ${de("werden")}`;
    return `${Z.PV_NT[f.tipo]}: ${Z.PV_RECEITA[f.tipo]}. ${mai(aux)}; ${base}${f.nf ? `; no fim, ${de(f.nf)}` : ""}${f.ag ? `. Quem faz a ação: ${de(f.ag[0] + " " + f.ag[1])}` : ""}${f.imp ? ". Passiva sem sujeito" : ""}${f.marca ? `. Nota: ${esc(f.marca)}` : ""}`; };
  Z.placarPv = () => { const FS = Z.pvFrases(), O = FS.map(Z.pvOr), porTipo = {}; Z.PV_TIPOS.forEach((t) => { porTipo[t] = FS.filter((f) => f.tipo === t).length; });
    const pri = O.filter((o) => o.principal), sub = O.filter((o) => !o.principal), simples = pri.filter((o) => !o.f.nf), comNf = pri.filter((o) => o.f.nf), wn = FS.filter((f) => f.tipo === "perf" || f.tipo === "plus");
    const decl = pri.filter((o) => !/\?$/.test(o.f.f)), ag = FS.filter((f) => f.ag), din = FS.filter((f) => f.tipo !== "est");
    return { frases: FS.length, wp: FS.filter((f) => f.wp).length, porTipo, verbos: Z.pvVerbos().length, pri: pri.length, sub: sub.length,
      simples: { n: simples.length, ult: simples.filter((o) => o.partUlt).length, fora: simples.filter((o) => !o.partUlt).map((o) => o.f.f) },
      comNf: { n: comNf.length, ok: comNf.filter((o) => o.fimOk).length, fora: comNf.filter((o) => !o.fimOk).map((o) => o.f.f) },
      subs: { n: sub.length, ok: sub.filter((o) => o.fimOk).length, fora: sub.filter((o) => !o.fimOk).map((o) => o.f.f) },
      ordem: { pri: pri.length, antes: pri.filter((o) => o.ia < o.ip).length, sub: sub.length, depois: sub.filter((o) => o.ia > o.ip).length, aux2: decl.filter((o) => o.aux2).length, decl: decl.length },
      agente: { n: din.length, com: ag.length, von: ag.filter((f) => f.ag[0] !== "durch").length, durch: ag.filter((f) => f.ag[0] === "durch").length, lista: ag.map((f) => f.ag[0] + " " + f.ag[1]) },
      imp: FS.filter((f) => f.imp).map((f) => f.f), worden: { n: wn.length, worden: wn.filter((f) => f.nf === "worden").length, geworden: wn.filter((f) => f.nf === "geworden").map((f) => f.f) },
      est: FS.filter((f) => f.tipo === "est").length, marcas: FS.filter((f) => f.marca).map((f) => ({ f: f.f, marca: f.marca })) }; };

  /* ---------- a mesma frase em outro tempo (montagem do site) ---------- */
  Z.PV_MUDA = ["pres", "pret", "perf", "plus", "fut"];
  // ficam fora: frase com vírgula ou subordinada, frase com nota da fonte, "Ich wurde in Europa geboren." (nascer não se põe no presente nem no futuro sem forçar o sentido) e a frase com gerade ("agora mesmo" não combina com os outros tempos)
  Z.pvMudaveis = () => Z.pvFrases().filter((f) => (f.tipo === "pres" || f.tipo === "pret") && !f.sub && !f.marca && !/,/.test(f.f) && f.inf !== "gebären" && !/ gerade /.test(f.f) && Z.pvOr(f).partUlt);
  Z.pvAux = (tempo, pes) => { const W = Z.pvV("werden"), S = Z.pvV("sein"); return tempo === "pres" || tempo === "fut" ? W.pres[pes][0] : tempo === "pret" ? W.pret[pes][0] : tempo === "perf" ? S.pres[pes][0] : S.pret[pes][0]; };
  Z.pvMuda = (f, tempo) => { const T = Z.pvTokens(f), aux = Z.pvAux(tempo, f.pes), nf = tempo === "perf" || tempo === "plus" ? "worden" : tempo === "fut" ? "werden" : null;
    const W = T.toks.map((t, i) => (i === T.ia ? (i === 0 ? mai(aux) : aux) : t.t) + (i === T.toks.length - 1 ? "" : t.depois)), pont = T.toks[T.toks.length - 1].depois;
    return { f, tempo, aux, nf, txt: W.join(" ") + (nf ? " " + nf : "") + pont }; };
  // conferência contra a Wikipedia: as frases do gramado
  Z.placarPvMuda = () => { const FS = Z.pvFrases(), ach = (t) => FS.find((f) => f.f === t), a = ach("Der Rasen wird gemäht."), b = ach("Der Rasen wurde gemäht."), rod = DE().PASSV.rodape, L = [];
    if (a && b) { L.push(["pres → pret", Z.pvMuda(a, "pret").txt, !!ach(Z.pvMuda(a, "pret").txt)]); L.push(["pret → pres", Z.pvMuda(b, "pres").txt, !!ach(Z.pvMuda(b, "pres").txt)]); L.push(["pres → fut", Z.pvMuda(a, "fut").txt, !!ach(Z.pvMuda(a, "fut").txt)]);
      const p = Z.pvMuda(a, "perf").txt; L.push(["pres → perf", p, rod.includes(min(p).replace(/\.$/, ""))]); }
    return { n: L.length, ok: L.filter((x) => x[2]).length, linhas: L, diverge: (FS.find((f) => f.nf === "geworden") || {}).f || null }; };
  // a palavra que falta: worden / werden no fim, ou o auxiliar conjugado. As erradas nunca são formas que também serviriam.
  Z.pvLacunaItens = () => Z.pvFrases().filter((f) => f.nf !== "geworden");
  Z.pvLacuna = (f) => { const T = Z.pvTokens(f); if (f.nf) return { alvo: "nf", i: T.inf, certa: f.nf, erradas: ["werden", "worden", "wird", "wurde"].filter((w) => w !== f.nf) };   // geworden nunca é opção errada: a Wikipedia o escreve numa frase
    const V = Z.pvV(f.tipo === "est" ? "sein" : "werden"), tempo = f.tipo === "pret" ? "pret" : "pres"; return { alvo: "aux", i: T.ia, certa: f.aux, erradas: [V[tempo][1][0], V[tempo][4][0], "worden"] }; };
  Z.pvOpcoes = (f, r) => { const L = Z.pvLacuna(f), o = L.erradas.slice(); o.splice(Math.floor(r() * 4), 0, L.certa); return o; };

  /* ---------- laboratórios ---------- */
  /* nome: "Voz passiva: as contas do tema" · matéria: Alemão · tema: DG19 */
  SIM.dePvRegra = (el, F) => { let modo = "tipos";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["tipos", "os tempos"], ["lugar", "onde fica cada peça"], ["agente", "quem faz a ação"], ["muda", "a troca de tempo contra a fonte"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
    const desenha = () => { const P = Z.placarPv();
      if (modo === "tipos") { q("[data-v=lt]").innerHTML = tab(["tipo", "receita", "frases", "exemplo da fonte"], Z.PV_TIPOS.map((t) => { const f = Z.pvFrases().find((x) => x.tipo === t && !x.sub && !x.marca); return L([Z.PV_NT[t], Z.PV_RECEITA[t], P.porTipo[t], f ? Z.pvFraseHtml(f, 15) : ""]); }).join(""));
        q("[data-v=st]").textContent = `${P.frases} frases (${P.wp} da Wikipedia), com ${P.verbos} verbos diferentes. Em ${P.worden.n} frases de Perfekt e Plusquamperfekt, o fim é worden em ${P.worden.worden}; a página de conjugação da Wikipedia escreve geworden em: ${P.worden.geworden.join(" ") || "nenhuma"} O dicionário diz que, como auxiliar, o particípio de werden é worden.`; }
      else if (modo === "lugar") { q("[data-v=lt]").innerHTML = tab(["o que se conta", "quantas", "medida"], L(["oração principal sem worden / werden: o particípio é a última palavra", P.simples.n, `${P.simples.ult} de ${P.simples.n}`]) + L(["oração principal com worden / werden: o fim é particípio + worden / werden", P.comNf.n, `${P.comNf.ok} de ${P.comNf.n}`]) + L(["oração subordinada: o fim é particípio + auxiliar", P.subs.n, `${P.subs.ok} de ${P.subs.n}`]) + L(["oração principal: o auxiliar vem ANTES do particípio", P.ordem.pri, `${P.ordem.antes} de ${P.ordem.pri}`]) + L(["oração subordinada: o auxiliar vem DEPOIS do particípio", P.ordem.sub, `${P.ordem.depois} de ${P.ordem.sub}`]));
        q("[data-v=st]").textContent = `O gerador não exige posição: tudo é contado aqui, no texto da fonte. ${P.pri} orações principais e ${P.sub} subordinadas. Nas ${P.ordem.decl} afirmações, o auxiliar é a segunda PALAVRA em ${P.ordem.aux2}: nas outras, o que vem antes dele tem mais de uma palavra (ele ocupa a segunda posição, como no tema da ordem das palavras).`; }
      else if (modo === "agente") { q("[data-v=lt]").innerHTML = tab(["o que se conta", "quantas", "medida"], L(["frases de passiva com werden que dizem quem faz a ação", P.agente.n, `${P.agente.com} de ${P.agente.n}`]) + L(["com von (ou vom)", P.agente.com, P.agente.von]) + L(["com durch", P.agente.com, P.agente.durch]) + L(["passiva sem sujeito", P.frases, P.imp.length]))
          + tab(["frase", "quem faz a ação"], Z.pvFrases().filter((f) => f.ag).map((f) => L([Z.pvFraseHtml(f, 15), de(f.ag[0] + " " + f.ag[1]) + (f.marca ? ` (${esc(f.marca)})` : "")])).join(""));
        q("[data-v=st]").textContent = `O verbete de von traz a definição "${DE().PASSV.defVon}"; o de durch, "${DE().PASSV.defDurch}". Na maioria das frases a passiva não diz quem faz a ação. Sem sujeito: ${P.imp.join(" ")}`; }
      else { const M = Z.placarPvMuda(); q("[data-v=lt]").innerHTML = tab(["troca", "o que o site monta", "está na Wikipedia?"], M.linhas.map((x) => L([x[0], de(x[1]), x[2] ? "sim" : "não"])).join(""));
        q("[data-v=st]").textContent = `A troca de tempo do site (auxiliar pela forma da tabela; worden ou werden no fim) refaz ${M.ok} de ${M.n} frases do gramado da Wikipedia. A divergência: a página de conjugação escreve "${M.diverge}", e a nota de rodapé da página da voz passiva, "der Rasen ist gemäht worden". O site segue o dicionário (worden). ${Z.pvMudaveis().length} frases do tema entram na troca.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.dePvRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Clique no auxiliar e no particípio" · matéria: Alemão · tema: DG19 */
  SIM.dePvAcha = (el, F) => { const FS = Z.pvFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => { const T = Z.pvTokens(FS[k]); return [T.ia, T.ip].concat(T.inf >= 0 ? [T.inf] : []).sort((a, b) => a - b); };
    const desenha = () => { const f = FS[k], T = Z.pvTokens(f), A = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.2">${T.toks.map((t, i) => `<button class="bt peq" lang="de" data-t="${i}" aria-pressed="${sel.includes(i)}" style="font-size:17px;${res !== null && A.includes(i) ? "border-color:var(--ok)" : ""}">${esc(t.t)}</button>${esc(t.depois)}`).join(" ")}</p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">Clique em todas as palavras que formam a passiva: o auxiliar conjugado, o particípio e, quando houver, worden ou werden.</p>` : fb(res, Z.pvPorque(f) + ".") + `<p style="text-align:center">${Z.pvFraseHtml(f, 18)}</p>` + credito(f)) + `</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${FS.length} frases. São duas ou três palavras; nas frases com modal, o modal é o auxiliar conjugado.`; };
    const clica = (i) => { if (res !== null) return; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat(i); desenha(); };
    const confere = () => { if (res !== null) return; const A = alvo(); res = sel.length === A.length && A.every((i) => sel.includes(i)); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePvAcha._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, lista: () => FS, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.pvTokens(FS[k]).toks.map((t) => t.t) }) }; desenha(); };

  // base dos laboratórios de pergunta com botões; o.sorteia(r, k) escolhe o próximo item (padrão: qualquer outro)
  const quiz = (el, o) => { let r = rng(1), k = 0, res = null, certos = 0, feitos = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), I = o.itens;
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === o.certa(I[k])) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${o.mostra(I[k], res)}</div>`;
      q("[data-v=ops]").innerHTML = ops.map(([c, n]) => `<button class="bt" ${o.lang ? 'lang="de"' : ""} data-o="${esc(c)}" ${res !== null ? "disabled" : ""} style="${res !== null && c === o.certa(I[k]) ? "border-color:var(--ok)" : ""}">${esc(n)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${o.rodape}`; };
    const arma = () => { res = null; ops = o.ops(I[k], r); desenha(); };
    const prox = () => { let n; do { n = o.sorteia ? o.sorteia(r) : Math.floor(r() * I.length); } while (n === k && I.length > 1); k = n; arma(); };
    q("[data-v=prox]").addEventListener("click", prox);
    const U = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; arma(); }, responde, itens: () => I, est: () => ({ k, certa: o.certa(I[k]), ops: ops.map((x) => x[0]), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; arma(); return U; };
  const meio = (I, teste) => (r) => { const A = I.map((x, i) => i).filter((i) => teste(I[i])), B = I.map((x, i) => i).filter((i) => !teste(I[i])), P = r() < 0.5 ? A : B; return P[Math.floor(r() * P.length)]; };

  /* nome: "Em que tempo está a passiva?" · matéria: Alemão · tema: DG19 */
  SIM.dePvTempo = (el, F) => { const I = Z.pvFrases().filter((f) => f.tipo !== "est" && f.nf !== "geworden"), T = Z.PV_TIPOS.filter((t) => t !== "est");
    SIM.dePvTempo._ult = quiz(el, { itens: I, certa: (f) => f.tipo, ops: () => T.map((t) => [t, Z.PV_NT[t]]), sorteia: meio(I, (f) => f.tipo === "pres" || f.tipo === "pret"), rodape: `${I.length} frases de passiva com werden. O tempo se lê no auxiliar conjugado e no que fecha a oração: nada, worden ou werden. Metade dos sorteios cai em presente e Präteritum, metade nos outros tipos.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.pvFraseHtml(f, 21, { semCor: res === null })}</p>` + (res === null ? `<p style="text-align:center;color:var(--ink2)">Em que tempo (ou com que construção) está a passiva?</p>` : fb(res === f.tipo, Z.pvPorque(f) + ".") + credito(f)) }); };

  /* nome: "Processo ou estado? werden ou sein" · matéria: Alemão · tema: DG19 */
  SIM.dePvTipo = (el, F) => { const I = Z.pvFrases().filter((f) => !f.sub && (f.tipo === "est" || f.tipo === "perf" || f.tipo === "plus" || f.tipo === "pres" || f.tipo === "pret") && f.nf !== "geworden"), c = (f) => (f.tipo === "est" ? "est" : "din");
    SIM.dePvTipo._ult = quiz(el, { itens: I, certa: c, ops: () => [["din", "processo (passiva com werden)"], ["est", "estado (sein + particípio)"]], sorteia: meio(I, (f) => f.tipo === "est" || f.tipo === "perf" || f.tipo === "plus"), rodape: `${I.length} frases. Cuidado com ist … worden: é o Perfekt da passiva com werden (processo), não a passiva de estado. Metade dos sorteios cai nas frases com sein.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.pvFraseHtml(f, 21, { semCor: res === null })}</p>` + (res === null ? `<p style="text-align:center;color:var(--ink2)">A frase conta um processo ou descreve um estado?</p>` : fb(res === c(f), Z.pvPorque(f) + ".") + credito(f)) }); };

  /* nome: "A frase diz quem faz a ação?" · matéria: Alemão · tema: DG19 */
  SIM.dePvAgente = (el, F) => { const I = Z.pvFrases().filter((f) => f.tipo !== "est"), c = (f) => (f.ag ? "sim" : "nao");
    SIM.dePvAgente._ult = quiz(el, { itens: I, certa: c, ops: () => [["sim", "sim: há um agente"], ["nao", "não diz"]], sorteia: meio(I, (f) => !!f.ag), rodape: `${I.length} frases; só ${I.filter((f) => f.ag).length} dizem quem faz a ação (metade dos sorteios cai nelas). Nem todo von ou durch é agente: em "durch das Sieb" a preposição diz por onde o caldo passa.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.pvFraseHtml(f, 21, { semCor: res === null })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p>` + (res === null ? "" : fb(res === c(f), f.ag ? `quem faz a ação é ${de(f.ag[0] + " " + f.ag[1])}${f.marca ? ` (${esc(f.marca)})` : ""}.` : `a frase não diz quem faz a ação${f.imp ? " (e nem tem sujeito)" : ""}.`) + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "Que palavra falta na passiva?" · matéria: Alemão · tema: DG19 */
  SIM.dePvLacuna = (el, F) => { const I = Z.pvLacunaItens();
    SIM.dePvLacuna._ult = quiz(el, { itens: I, lang: true, certa: (f) => Z.pvLacuna(f).certa, ops: (f, r) => Z.pvOpcoes(f, r).map((w) => [w, w]), sorteia: meio(I, (f) => !!f.nf), rodape: `${I.length} frases. Falta o auxiliar conjugado ou a palavra do fim (worden, werden). As opções erradas nunca são formas que também serviriam: por isso wird e wurde não aparecem juntas, nem ist ao lado de wird.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.pvFraseHtml(f, 21, { lacuna: res === null ? Z.pvLacuna(f).i : -1, semCor: res === null })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p>` + (res === null ? "" : fb(res === Z.pvLacuna(f).certa, Z.pvPorque(f) + ".") + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "A mesma frase em outro tempo" · matéria: Alemão · tema: DG19 */
  SIM.dePvMuda = (el, F) => { const I = Z.pvMudaveis(); let k = 0, tempo = I[0].tipo;
    el.insertAdjacentHTML("beforeend", `<div style="padding:0 18px"><div class="bts" style="margin:4px 0"><button class="bt peq" data-v="ant">◀ frase</button><button class="bt peq" data-v="seg">frase ▶</button></div><div class="bts" style="margin:4px 0">${botoes(Z.PV_MUDA.map((t) => [t, Z.PV_NT[t]]), "k", tempo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = I[k], m = Z.pvMuda(f, tempo), T = Z.pvTokens(f), W = m.txt.replace(/[.!?]$/, "").split(" ");
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;font-size:14px;color:var(--ink3)">Frase da fonte (${Z.PV_NT[f.tipo]}): ${de(f.f)}</p><p style="text-align:center;margin:12px 0"><span lang="de" data-v="txt" style="font-size:22px;font-weight:600">${W.map((w, i) => (i === T.ia || (m.nf && i === W.length - 1) ? `<b style="color:var(--materia)">${esc(w)}</b>` : i === T.ip ? `<span style="color:var(--acc)">${esc(w)}</span>` : esc(w))).join(" ")}${esc(m.txt.slice(-1))}</span></p>`
        + `<p style="text-align:center;margin:6px 0">${Z.PV_NT[tempo]}: ${Z.PV_RECEITA[tempo]}. O auxiliar é ${de(m.aux)}${m.nf ? `; no fim entra ${de(m.nf)}` : "; nada entra no fim"}. O particípio ${de(f.part)} não muda.</p>${tempo === f.tipo ? `<p style="text-align:center;color:var(--ink3);font-size:13.5px">Este é o tempo da frase da fonte.</p>` : ""}</div>`;
      q("[data-v=st]").textContent = `Frase ${k + 1} de ${I.length}. Montagem do site: a frase da fonte com o auxiliar trocado pela forma da tabela (na mesma pessoa) e worden ou werden no fim. A mesma troca refaz as frases do gramado da Wikipedia (laboratório das contas). Ficam fora as frases com vírgula, com nota da fonte, a de "geboren" e a de "gerade".`; };
    q("[data-v=ant]").addEventListener("click", () => { k = (k + I.length - 1) % I.length; desenha(); }); q("[data-v=seg]").addEventListener("click", () => { k = (k + 1) % I.length; desenha(); }); liga(el, "k", (t) => { tempo = t; desenha(); });
    SIM.dePvMuda._ult = { poe: (i, t) => { k = i; tempo = t; el.querySelectorAll("[data-k]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.k === t)); desenha(); }, lista: () => I, est: () => ({ k, tempo, f: I[k].f, txt: q("[data-v=txt]").textContent }) }; desenha(); };

  /* nome: "Escreva a passiva em outro tempo" · matéria: Alemão · tema: DG19 */
  SIM.dePvEscreve = (el, F) => { const I = Z.pvMudaveis().flatMap((f, i) => Z.PV_MUDA.filter((t) => t !== f.tipo).map((t) => [i, t])), FS = Z.pvMudaveis(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div style="padding:6px 18px"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="a frase no tempo pedido" placeholder="a frase inteira" style="font-size:18px;padding:6px 10px;width:100%;box-sizing:border-box"><div data-v="tec"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), atual = () => Z.pvMuda(FS[I[k][0]], I[k][1]), limpa = (t) => t.trim().replace(/\s+/g, " ").replace(/[.!?]$/, "");
    if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), q("[data-v=in]")); }
    const desenha = () => { const m = atual(), f = m.f;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="font-size:21px;font-weight:600">${esc(f.f)}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)} (${Z.PV_NT[f.tipo]})</p><p style="text-align:center;margin:8px 0">Escreva a mesma frase no <b>${Z.PV_NT[m.tempo]}</b>.</p>`
        + (res === null ? "" : fb(res, `<span lang="de">${esc(m.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">${Z.PV_NT[m.tempo]}: ${Z.PV_RECEITA[m.tempo]}. Auxiliar ${de(m.aux)}${m.nf ? `; no fim, ${de(m.nf)}` : ""}.</p><p style="text-align:center;font-size:13px;color:var(--ink3)">Frase montada pelo site a partir de ${esc(f.fonte)}.</p>`) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} trocas (${FS.length} frases × 4 tempos). As maiúsculas contam; o ponto final pode faltar. A resposta é a montagem do site (auxiliar da tabela, worden ou werden no fim).`; };
    const responde = (t) => { if (res !== null) return; res = limpa(t) === limpa(atual().txt); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; q("[data-v=in]").value = ""; desenha(); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePvEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; q("[data-v=in]").value = ""; desenha(); }, responde, lista: () => I.map(([i, t]) => [FS[i].f, t]), est: () => ({ de: FS[I[k][0]].f, tempo: I[k][1], certa: atual().txt, res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Onde entra o particípio?" · matéria: Alemão · tema: DG19 */
  SIM.dePvLugar = (el, F) => { const I = Z.pvFrases().filter((f) => Z.pvOr(f).n >= 4); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = I[k], o = Z.pvOr(f), resto = o.pal.filter((w, j) => j !== o.ip);
      const vaga = (j) => `<button class="bt peq" data-l="${j}" ${res !== null ? "disabled" : ""} style="min-width:26px;padding:2px 6px;${res !== null && j === o.ip ? "border-color:var(--ok);color:var(--ok)" : res === j ? "border-color:var(--warn)" : ""}">${res !== null && j === o.ip ? esc(f.part) : "▾"}</button>`;
      let h = ""; for (let j = 0; j <= resto.length; j++) { if (j >= 1) h += vaga(j) + " "; if (j < resto.length) h += `<span lang="de" style="font-size:19px;font-weight:600">${esc(resto[j])}</span> `; }
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;color:var(--ink2)">${f.sub ? "Oração subordinada" : "Oração principal"} sem o particípio ${de(f.part)}: onde ele entra?</p><p style="text-align:center;margin:10px 0;line-height:2.3">${h}</p>` + (res === null ? "" : fb(res === o.ip, `${de(f.part)} é a ${o.ip + 1}ª palavra de ${o.n}${f.sub ? ": logo antes do auxiliar, que fecha a subordinada" : f.nf ? `: logo antes de ${de(f.nf)}` : ": a última"}.`) + `<p style="text-align:center">${Z.pvFraseHtml(f, 18)}</p>` + credito(f)) + `</div>`;
      el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.l)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} orações com quatro palavras ou mais. Vale o lugar em que o particípio está na frase da fonte.`; };
    const responde = (j) => { if (res !== null) return; res = j; feitos++; if (j === Z.pvOr(I[k]).ip) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePvLugar._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, itens: () => I, est: () => ({ k, f: I[k].f, certa: Z.pvOr(I[k]).ip, vagas: [...el.querySelectorAll("[data-l]")].map((b) => +b.dataset.l), res, certos, feitos }) }; desenha(); };
})();
