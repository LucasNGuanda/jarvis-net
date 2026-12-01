/* Sânscrito · compostos (SG13).
   Dados: SIM.SA.COMP (GERADO por tools/sanscrito/gera-sanscrito.py): os 72 exemplos das tabelas da Wikipedia em inglês, "Sanskrit compound", em 12 tipos de
   quatro famílias (tatpuruṣa, dvandva, bahuvrīhi, avyayībhāva), cada um com o corte que a fonte marca (·), o sentido em inglês da fonte e a tradução do
   site; e os 3 pares em que o mesmo composto muda de tipo com o acento. Nenhum composto é escrito aqui.
   Acrescenta ao núcleo SIM.sa: compTodos, compTipo, parteNoBanco (a parte é uma palavra das tabelas do site?), desfazY (y, v antes de vogal ← i, u: regra do
   SG02), numeroDv (número de um dvandva pela terminação, comparada com as tabelas de deva e de phala), cortes (os cortes possíveis de uma palavra).
   Laboratórios: SIM.saCompTipos, SIM.saCompCorta, SIM.saCompFamilia, SIM.saCompCaso. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const dvg = (t, px = 46, cor = "var(--ink)") => `<span lang="sa" style="font:500 ${px}px/1.35 ${DEVA};color:${cor}">${t}</span>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const rng = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  Z.FAMS = ["tatpuruṣa", "dvandva", "bahuvrīhi", "avyayībhāva"];
  Z.FAM_PT = { "tatpuruṣa": "determinativo: a primeira parte determina a segunda", dvandva: "coordenativo: as partes se somam com \"e\"", "bahuvrīhi": "possessivo: fala de alguém ou algo de fora, que tem aquilo", "avyayībhāva": "adverbial: um indeclinável mais um nome, e o conjunto é advérbio" };
  Z.compTipo = (id) => S().COMP.tipos.find((t) => t.id === id);
  Z.compTodos = () => S().COMP.tipos.flatMap((t) => t.exemplos.map((e) => ({ ...e, tipo: t.id, fam: t.fam, nomeTipo: t.nome })));
  Z.comp = (w) => Z.compTodos().find((e) => e.w === w || e.junto === w) || null;
  /* a parte é uma palavra das tabelas do site? (substantivo, pronome ou particípio passado; tema em -an pode vir sem o n) */
  Z.parteNoBanco = (p) => { const D = S(), L = D.DECL.find((x) => x.iast === p) || D.DECL.find((x) => x.tema === "an" && x.iast.slice(0, -1) === p); if (L) return { tipo: "substantivo", iast: L.iast, pt: L.pt, d: L.d }; const P = D.PRON.find((x) => x.iast === p); if (P) return { tipo: "pronome", iast: P.iast, pt: P.pt, d: P.d }; const Q = (D.PP || []).find((x) => x.iast === p); if (Q) return { tipo: "particípio passado", iast: Q.iast, pt: Q.pt, d: Q.d }; return null; };
  /* y, v antes de vogal ← i, u (encontro de vogais, SG02): hasty-aśva ← hasti; devolve a parte como estaria sozinha, ou null se não é o caso */
  Z.desfazY = (p, seguinte) => (/[^aāiīuūṛeo]y$/.test(p) && /^[aāiīuūṛeo]/.test(seguinte || "") ? p.slice(0, -1) + "i" : /[^aāiīuūṛeo]v$/.test(p) && /^[aāiīuūṛeo]/.test(seguinte || "") ? p.slice(0, -1) + "u" : null);
  /* número de um dvandva pela terminação, comparada com as tabelas do site: -au = nominativo dual de deva; -āḥ (a fonte escreve -ās) = plural de deva; -āni = plural de phala; -am = singular de phala */
  Z.numeroDv = (w) => { const f = w.replace(/·/g, "").replace(/s$/, "ḥ"), fim = (L, c, k) => Z.forma(L, c, k)[0].iast.slice(Z.raiz(Z.lema(L)).length); if (f.endsWith(fim("deva", "nom", 1))) return "dual"; if (f.endsWith(fim("phala", "nom", 2))) return "plural"; if (f.endsWith(fim("deva", "nom", 2))) return "plural"; if (f.endsWith(fim("phala", "nom", 0))) return "singular neutro"; return null; };
  /* todos os cortes de uma palavra em duas partes (entre sons) */
  Z.cortes = (junto) => { const ss = Z.sons(junto), out = []; for (let i = 1; i < ss.length; i++) out.push(ss.slice(0, i).join("") + "·" + ss.slice(i).join("")); return out; };
  Z.REL_PT = { acc: "acusativo", ins: "instrumental", dat: "dativo", abl: "ablativo", gen: "genitivo", loc: "locativo" };
  const marca = (e) => e.w.split("·").map((p) => `<b>${p}</b>`).join(`<span style="color:var(--mSA)">·</span>`);

  /* nome: "Os tipos de composto, com os exemplos da fonte" · matéria: Sânscrito · tema: SG13 */
  SIM.saCompTipos = (el, F) => { const TS = S().COMP.tipos; let it = 0, ie = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">tipo: ${TS.map((t, i) => `<button class="bt peq" data-t="${i}">${t.nome}</button>`).join("")}</div>`);
    const est = () => { const t = TS[it], e = t.exemplos[ie]; return { tipo: t.id, fam: t.fam, n: t.exemplos.length, w: e.w, partes: e.partes.join("+"), noBanco: e.partes.map((p) => (Z.parteNoBanco(p) || {}).iast || "-").join(), pt: e.pt, en: e.en, rel: e.rel || null }; };
    const desenha = () => { const t = TS[it], e = t.exemplos[ie]; el.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.t === it));
      const tab = `<table class="tb" style="font-size:14.5px;text-align:left"><tr><th>composto</th><th>sentido (tradução do site)</th><th>na fonte, em inglês</th>${t.exemplos.some((x) => x.rel) ? "<th>relação</th>" : ""}${t.exemplos.some((x) => x.res) ? "<th>resolução</th>" : ""}</tr>${t.exemplos.map((x, i) => `<tr><td style="padding:3px"><button class="bt peq" data-e="${i}" aria-pressed="${i === ie}" style="width:100%;text-align:left">${marca(x)}</button></td><td>${x.pt}</td><td style="color:var(--ink2)">${x.en}</td>${x.rel ? `<td>${Z.REL_PT[x.rel]}</td>` : t.exemplos.some((y) => y.rel) ? "<td></td>" : ""}${x.res ? `<td><i>${x.res}</i></td>` : ""}</tr>`).join("")}</table>`;
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(e.junto), 44)}</div><div style="font:700 24px var(--f-text);margin-bottom:10px">${marca(e)} <span style="font:500 15px var(--f-text);color:var(--ink2)">${e.pt}</span></div>${tab}`;
      el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ ex: +b.dataset.e })));
      const partes = e.partes.map((p, i) => { const b = Z.parteNoBanco(p), y = Z.desfazY(p, e.partes[i + 1]), by = y ? Z.parteNoBanco(y) : null; return `<i>${p}</i>` + (b ? ` (no site: ${Z.dv(b.d)} ${b.iast}, ${b.pt})` : by ? ` (antes de vogal; sozinha seria <i>${y}</i>; no site: ${by.iast}, ${by.pt})` : y ? ` (antes de vogal; sozinha seria <i>${y}</i>)` : ""); });
      q("[data-v=lt]").innerHTML = vis("família", t.fam) + vis("tipo", t.nome) + vis("partes", e.partes.length) + vis("exemplos da fonte neste tipo", t.exemplos.length);
      q("[data-v=st]").innerHTML = `<b>${t.fam}</b>: ${Z.FAM_PT[t.fam]}. Nome da seção na fonte: "${t.titulo}". Partes de <i>${e.w.replace(/·/g, "")}</i>, como a fonte as separa: ${partes.join(" + ")}.${e.base ? ` A fonte dá a palavra de base, <i>${e.base}</i>: o primeiro membro está no ${Z.REL_PT[e.rel]}${e.conf ? ", e a tabela do dicionário confirma (" + e.partes[0] + " é o " + Z.REL_PT[e.rel] + " singular de " + e.base + ")" : ""}.` : ""}${e.w.indexOf("·") < 0 && !e.res ? " A fonte escreve este composto sem ponto de separação: as vogais das duas partes se fundiram no encontro." : ""} O alfabeto devanágari de cima é montado pelo site a partir da leitura.`; };
    const poe = (o) => { if (o.tipo !== undefined) { const i = typeof o.tipo === "number" ? o.tipo : TS.findIndex((t) => t.id === o.tipo); if (i >= 0) { it = i; ie = 0; } } if (o.ex !== undefined) ie = Math.max(0, Math.min(TS[it].exemplos.length - 1, +o.ex)); desenha(); };
    el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => poe({ tipo: +b.dataset.t })));
    SIM.saCompTipos._ult = { poe, est }; desenha(); };

  /* nome: "Onde se corta o composto?" · matéria: Sânscrito · tema: SG13 */
  SIM.saCompCorta = (el, F) => { const LS = Z.compTodos().filter((e) => e.partes.length === 2 && Z.sons(e.junto).length >= 5); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = -1;
    const q = base(el, `<div class="bts"><button class="bt peq" data-v="prox">outro composto</button></div>`);
    const emb = (a) => a.map((v) => [rnd(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const nova = () => { const e = LS[Math.floor(rnd() * LS.length)], outros = emb(Z.cortes(e.junto).filter((c) => c !== e.w)).slice(0, 3); at = { e, ops: emb([e.w].concat(outros)) }; feito = false; esc = -1; desenha(); };
    const est = () => ({ junto: at.e.junto, certo: at.e.w, ops: at.ops, certas, total, feito, n: LS.length });
    const desenha = (msg) => { const e = at.e;
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(e.junto), 54)}</div><div style="font:700 26px var(--f-text)">${feito ? marca(e) : e.junto}</div><div style="color:var(--ink2);font-size:14px">${e.pt}</div><div class="bts escolha" style="justify-content:center;margin-top:12px;gap:8px;flex-wrap:wrap">${at.ops.map((o, i) => `<button class="bt" data-o="${i}" aria-pressed="${esc === i}" ${feito ? "disabled" : ""} style="font-size:17px">${o.replace("·", " · ")}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => escolhe(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("tipo", feito ? e.nomeTipo : "?");
      q("[data-v=st]").innerHTML = msg || `O sentido está dado. Onde termina a primeira parte? Num texto não há ponto: é o leitor que corta. O corte certo é o que a fonte marca.`; };
    const escolhe = (i) => { if (feito || !at.ops[i]) return; feito = true; esc = i; total++; const ok = at.ops[i] === at.e.w; if (ok) certas++; const bs = at.e.partes.map((p) => Z.parteNoBanco(p)).filter(Boolean); desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você cortou em <i>${at.ops[i]}</i>).`} A fonte separa <b>${at.e.w}</b>: ${at.e.pt} ("${at.e.en}"). É um ${at.e.nomeTipo}.${bs.length ? ` Das partes, o site tem a tabela de ${bs.map((b) => `<i>${b.iast}</i> (${b.pt})`).join(" e de ")}.` : ""}`); };
    q("[data-v=prox]").addEventListener("click", nova);
    SIM.saCompCorta._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "De que família é o composto?" · matéria: Sânscrito · tema: SG13 */
  SIM.saCompFamilia = (el, F) => { const LS = Z.compTodos().filter((e) => e.tipo !== "es"); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:6px">${Z.FAMS.map((f) => `<button class="bt" data-f="${f}" aria-pressed="false">${f}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outro composto</button></div>`);
    const nova = () => { const f = Z.FAMS[Math.floor(rnd() * Z.FAMS.length)], l = LS.filter((e) => e.fam === f); at = l[Math.floor(rnd() * l.length)]; feito = false; esc = null; desenha(); };
    const est = () => ({ w: at.w, fam: at.fam, tipo: at.tipo, certas, total, feito });
    const desenha = (msg) => { el.querySelectorAll("[data-f]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.f === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(at.junto), 50)}</div><div style="font:700 24px var(--f-text)">${marca(at)}</div><div style="color:var(--ink2);font-size:15px">${at.pt}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("tipo, dentro da família", feito ? at.nomeTipo : "?");
      q("[data-v=st]").innerHTML = msg || `Pelo sentido: o composto nomeia a própria segunda parte, de um certo tipo (tatpuruṣa)? Soma as partes com "e" (dvandva)? Fala de alguém de fora, que tem aquilo (bahuvrīhi)? Ou é um advérbio (avyayībhāva)?`; };
    const escolhe = (f) => { if (feito) return; feito = true; esc = f; total++; const ok = f === at.fam; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu ${f}).`} <i>${at.w}</i> ("${at.en}") é <b>${at.fam}</b>: ${Z.FAM_PT[at.fam]}. Na fonte, está entre os exemplos de ${at.nomeTipo}.`); };
    el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.f))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saCompFamilia._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Tatpuruṣa: que caso liga as duas partes?" · matéria: Sânscrito · tema: SG13 */
  SIM.saCompCaso = (el, F) => { const LS = Z.compTodos().filter((e) => e.rel), RS = Object.keys(Z.REL_PT); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:6px">${RS.map((r) => `<button class="bt peq" data-r="${r}" aria-pressed="false">${Z.REL_PT[r]}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outro composto</button></div>`);
    const nova = () => { at = LS[Math.floor(rnd() * LS.length)]; feito = false; esc = null; desenha(); };
    const est = () => ({ w: at.w, rel: at.rel, tipo: at.tipo, certas, total, feito, n: LS.length });
    const desenha = (msg) => { el.querySelectorAll("[data-r]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.r === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div>${dvg(Z.deva(at.junto), 50)}</div><div style="font:700 24px var(--f-text)">${marca(at)}</div><div style="color:var(--ink2);font-size:15px">${at.pt}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("tipo", at.nomeTipo);
      q("[data-v=st]").innerHTML = msg || `Desfaça o composto numa frase: em que caso ficaria a primeira parte? "Dado <b>pelos</b> deuses" pede instrumental; "caído <b>do</b> céu", ablativo; "nascido <b>na</b> casa", locativo.`; };
    const escolhe = (r) => { if (feito) return; feito = true; esc = r; total++; const ok = r === at.rel; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu ${Z.REL_PT[r]}).`} A fonte dá a relação de <i>${at.w}</i> ("${at.en}") como <b>${Z.REL_PT[at.rel]}</b>.${at.base ? ` Aqui o primeiro membro nem está em forma de tema: é a própria forma de caso de <i>${at.base}</i> (aluk-tatpuruṣa).` : ` No composto, a primeira parte fica no tema, sem terminação: o caso é o leitor que repõe.`}`); };
    el.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.r))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saCompCaso._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };
})();
