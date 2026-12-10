/* Alemão DG21: numerais, horas e datas.
   Dados: SIM.DE.NUMS (gerado). Fontes: a caixa "German numbers" de cada verbete de numeral do Wiktionary em inglês (cardinal, ordinal,
   -mal, -fach, fração), uma frase da Wikipedia "German grammar" (a unidade vem antes da dezena) e a seção "Austria, Germany, Switzerland"
   da Wikipedia "Date and time notation in Europe" (data em algarismos, abreviações de dias e meses, tabela das horas de 14:00 a 15:00).
   Tudo o que é REGRA aqui é modelo e se mede contra essas fontes, na hora:
   - 13 a 19 = unidade + zehn (ingênua) e dezenas = unidade + zig (ingênua): as duas falham em parte, e a tela mostra onde;
   - 21 a 99 = unidade + und + dezena, com "ein" no lugar de "eins": medida nos compostos que as fontes escrevem;
   - ordinal = cardinal + te (até 19) ou + ste (de 20 em diante); -mal, -fach e fração do mesmo jeito;
   - hora de 24 horas = hora + Uhr + minutos; hora relativa (nach, vor, halb, viertel): medidas nas 13 linhas da tabela da fonte;
   - abreviação = 2 primeiras letras do dia, 3 primeiras do mês.
   Montagens do site (ditas na tela): nomes de 23 a 99 que as fontes não escrevem, horas fora da tabela, datas faladas ("der … April").
   Fora, por falta de fonte baixada: como se leem os anos, números acima de 99 por extenso (só hundert, tausend, Million, Milliarde). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: <span style="font-weight:500;color:var(--ink)">${txt}</span></p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const de = (t) => `<span lang="de">${esc(t)}</span>`;
  const L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
  const N = () => DE().NUMS;
  const mai = (w) => w[0].toUpperCase() + w.slice(1), min = (w) => w[0].toLowerCase() + w.slice(1);
  const d2 = (n) => (n < 10 ? "0" : "") + n;

  /* ---------- núcleo: números ---------- */
  Z.nmCard = () => N().card;
  Z.nmDe = (n) => N().card.find((x) => x.n === n) || null;
  // nome de 0 a 99: da caixa do dicionário até 20 e nas dezenas; daí em diante, unidade + und + dezena ("ein", não "eins")
  Z.nmPartes = (n, comEins) => { const u = n % 10, d = n - u; return [u === 1 && !comEins ? N().ein : Z.nmDe(u).w, "und", Z.nmDe(d).w]; };
  Z.nmNome = (n, antes, comEins) => { if (!Number.isInteger(n) || n < 0 || n > 99) return null; if (n <= 20 || n % 10 === 0) return n === 1 && antes ? N().ein : Z.nmDe(n).w; return Z.nmPartes(n, comEins).join(""); };
  Z.nmOrigem = (n) => (Z.nmDe(n) ? "caixa" : N().comp.some((c) => c[0] === n) ? "fontes" : "regra");
  Z.NM_ORIGEM = { caixa: "copiado da caixa do verbete (dicionário)", fontes: "montado pela regra; as fontes escrevem este número e ele bate", regra: "montado pela regra do site (as fontes não escrevem este número)" };
  Z.nmTeenRegra = (n) => Z.nmDe(n - 10).w + "zehn";
  Z.nmDezRegra = (n) => Z.nmDe(n / 10).w + "zig";
  const mede = (lista, regra, real) => { const fora = lista.filter((x) => regra(x) !== real(x)); return { ok: lista.length - fora.length, n: lista.length, fora: fora.map((x) => ({ x, regra: regra(x), real: real(x) })) }; };
  Z.placarNmTeen = () => mede([13, 14, 15, 16, 17, 18, 19], Z.nmTeenRegra, (n) => Z.nmDe(n).w);
  Z.placarNmDez = () => mede([20, 30, 40, 50, 60, 70, 80, 90], Z.nmDezRegra, (n) => Z.nmDe(n).w);
  Z.placarNmComp = (comEins) => mede(N().comp.map((c) => c[0]), (n) => Z.nmNome(n, false, comEins), (n) => N().comp.find((c) => c[0] === n)[1]);
  // derivados: ordinal, -mal, -fach, fração (só números até mil: Million e Milliarde são substantivos e a caixa os trata à parte)
  const base = (n) => (Z.nmDe(n) ? Z.nmDe(n).w : Z.nmNome(n));
  Z.nmOrdRegra = (n) => base(n) + (n < 20 ? "te" : "ste");
  Z.nmMalRegra = (n) => base(n) + "mal";
  Z.nmFachRegra = (n) => base(n) + "fach";
  Z.nmFracRegra = (n) => mai(base(n)) + (n < 20 ? "tel" : "stel");
  Z.NM_DERIV = { ord: ["ordinal", Z.nmOrdRegra, "cardinal + te até 19, + ste de 20 em diante"], adv: ["quantas vezes (-mal)", Z.nmMalRegra, "cardinal + mal"], mult: ["múltiplo (-fach)", Z.nmFachRegra, "cardinal + fach"], frac: ["fração", Z.nmFracRegra, "cardinal com maiúscula + tel até 19, + stel de 20 em diante"] };
  Z.placarNmDeriv = (campo) => mede(N().card.filter((x) => x.n <= 1000 && x[campo]).map((x) => x.n), Z.NM_DERIV[campo][1], (n) => Z.nmDe(n)[campo]);
  // ordinal de qualquer número de 1 a 99: da caixa quando existe; senão, pela regra (medida)
  Z.nmOrd = (n) => (Z.nmDe(n) ? { w: Z.nmDe(n).ord, origem: "caixa" } : { w: Z.nmOrdRegra(n), origem: "regra" });

  /* ---------- núcleo: horas ---------- */
  Z.nmH12 = (h) => Z.nmNome(((h % 12) + 12) % 12 || 12);
  Z.nmH24 = (h, m) => Z.nmNome(h, true) + " Uhr" + (m ? " " + Z.nmNome(m) : "");
  Z.nmRel = (h, m) => { const a = Z.nmH12(h), b = Z.nmH12(h + 1);
    return ({ 0: [a + " Uhr", a, "um " + a], 5: ["fünf nach " + a], 10: ["zehn nach " + a], 15: ["viertel nach " + a], 20: ["zwanzig nach " + a, "zehn vor halb " + b], 25: ["fünf vor halb " + b], 30: ["halb " + b],
      35: ["fünf nach halb " + b], 40: ["zwanzig vor " + b, "zehn nach halb " + b], 45: ["viertel vor " + b], 50: ["zehn vor " + b], 55: ["fünf vor " + b] })[m] || []; };
  Z.nmAbs = (h, m) => { const b = Z.nmH12(h + 1); return ({ 15: "viertel " + b, 30: "halb " + b, 45: "dreiviertel " + b })[m] || null; };
  Z.nmHoras = () => N().horas;
  Z.nmLinha = (h, m) => N().horas.find((x) => x.h === h + ":" + d2(m)) || null;
  Z.placarNmHoras = () => { const H = N().horas.map((x) => { const [h, m] = x.h.split(":").map(Number); return { x, h, m }; });
    const h24 = H.filter(({ x, h, m }) => x.h24[0] === Z.nmH24(h, m)), rel = H.filter(({ x, h, m }) => Z.nmRel(h, m).length && Z.nmRel(h, m).every((v) => x.rel.includes(v)));
    const abs = H.filter(({ x }) => x.abs.length && !/Uhr/.test(x.abs[0])), absOk = abs.filter(({ x, h, m }) => x.abs.includes(Z.nmAbs(h, m)));
    const naFonte = H.flatMap(({ x }) => x.rel), doSite = H.flatMap(({ h, m }) => Z.nmRel(h, m));
    return { n: H.length, h24: h24.length, rel: rel.length, abs: [absOk.length, abs.length], formasFonte: naFonte.length, formasSite: doSite.length, soFonte: naFonte.filter((v) => !doSite.includes(v)), h24Alt: H.flatMap(({ x }) => x.h24.slice(1)) }; };
  // lista de horários "redondos" (de 5 em 5 minutos) para os treinos: a hora vai de 1 a 12
  Z.nmHorarios = () => { const r = []; for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m += 5) r.push({ h, m }); return r; };
  Z.nmRelogioSvg = (h, m, tam) => { const T = tam || 150, c = T / 2, R = c - 6, am = (m / 60) * 2 * Math.PI, ah = (((h % 12) + m / 60) / 12) * 2 * Math.PI, p = (a, r) => `${(c + r * Math.sin(a)).toFixed(1)},${(c - r * Math.cos(a)).toFixed(1)}`;
    let t = ""; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; t += `<line x1="${p(a, R - (i % 3 ? 5 : 10)).split(",")[0]}" y1="${p(a, R - (i % 3 ? 5 : 10)).split(",")[1]}" x2="${p(a, R).split(",")[0]}" y2="${p(a, R).split(",")[1]}" style="stroke:var(--ink3);stroke-width:${i % 3 ? 1.2 : 2.4}"/>`; }
    return `<svg viewBox="0 0 ${T} ${T}" width="${T}" height="${T}" role="img" aria-label="relógio marcando ${h}:${d2(m)}"><circle cx="${c}" cy="${c}" r="${R}" style="fill:var(--card2);stroke:var(--line);stroke-width:2"/>${t}<line x1="${c}" y1="${c}" x2="${p(ah, R * 0.5).split(",")[0]}" y2="${p(ah, R * 0.5).split(",")[1]}" data-pont="h" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/><line x1="${c}" y1="${c}" x2="${p(am, R * 0.8).split(",")[0]}" y2="${p(am, R * 0.8).split(",")[1]}" data-pont="m" style="stroke:var(--materia);stroke-width:3;stroke-linecap:round"/><circle cx="${c}" cy="${c}" r="4" style="fill:var(--ink)"/></svg>`; };

  /* ---------- núcleo: dias, meses e datas ---------- */
  Z.nmDias = () => N().dias; Z.nmMeses = () => N().meses;
  Z.nmAbrRegra = (w, tipo) => w.slice(0, tipo === "dias" ? 2 : 3);
  Z.placarNmAbr = (tipo) => mede(N()[tipo].map((x) => x.w), (w) => Z.nmAbrRegra(w, tipo), (w) => N()[tipo].find((x) => x.w === w).abr);
  Z.placarNmGenero = () => { const T = N().dias.concat(N().meses); return { n: T.length, m: T.filter((x) => x.g === "m").length }; };
  Z.placarNmTag = () => { const D7 = N().dias; return { n: D7.length, tag: D7.filter((x) => /tag$/.test(x.w)).length, fora: D7.filter((x) => !/tag$/.test(x.w)).map((x) => x.w) }; };
  Z.nmData = (d, m, a) => ({ longa: `${d2(d)}.${d2(m)}.${a}`, curta: `${d}.${m}.${d2(a % 100)}` });
  Z.placarNmData = () => { const f = N().datas, s = Z.nmData(15, 4, 1974); return { ok: (f[0] === s.longa ? 1 : 0) + (f[1] === s.curta ? 1 : 0), n: f.length, site: s, fonte: f }; };
  // data falada: molde da frase do dicionário "Es ist der 30. (dreißigste) April." (montagem do site; ordinal da caixa ou da regra)
  Z.nmDataFala = (d, m) => { const o = Z.nmOrd(d), mes = N().meses[m - 1]; return { txt: `Es ist der ${o.w} ${mes.w}.`, escrita: `Es ist der ${d}. ${mes.w}.`, ord: o, mes }; };

  /* ---------- núcleo: frases das fontes ---------- */
  Z.NM_TIPO = { n: "número (cardinal)", h: "hora por extenso", hd: "hora em algarismos", d: "dia da semana", ms: "mês", o: "ordinal", t: "advérbio de tempo" };
  Z.NM_COR = { n: "var(--materia)", h: "var(--ok)", hd: "var(--ok)", d: "var(--acc)", ms: "var(--acc)", o: "var(--warn)", t: "var(--ink2)" };
  Z.nmFrases = (tipos) => N().frases.filter((f) => !tipos || f.m.some((x) => tipos.includes(x.tipo)));
  Z.nmAntes = (f, mk) => { const a = f.f.slice(0, mk.a).trim().split(" "); return a[a.length - 1] || ""; };
  Z.nmFraseHtml = (f, tam, o) => { o = o || {}; let h = "", p = 0;
    f.m.forEach((mk, i) => { let antes = f.f.slice(p, mk.a);
      if (o.lacuna === i) antes = antes.replace(/(\S+)(\s*)$/, "\u0001$2");
      h += esc(antes).replace("\u0001", `<b style="color:var(--warn)">____</b>`) + (o.semCor ? esc(mk.t) : `<b data-mk="${i}" style="color:${Z.NM_COR[mk.tipo]}">${esc(mk.t)}</b>`); p = mk.a + mk.t.length; });
    return `<span lang="de" style="font-size:${tam || 20}px;font-weight:600">${h + esc(f.f.slice(p))}</span>`; };
  Z.nmValor = (mk) => (mk.tipo === "n" || mk.tipo === "o" ? String(mk.v) : mk.tipo === "h" || mk.tipo === "hd" ? mk.v : mk.tipo === "d" ? N().dias.find((x) => x.w === mk.t).pt : mk.tipo === "ms" ? N().meses.find((x) => x.w === mk.t).pt : N().tempo.find((x) => x.w === min(mk.t)).pt);
  Z.nmPorque = (mk) => `${de(mk.t)}: ${Z.NM_TIPO[mk.tipo]} = ${esc(Z.nmValor(mk))}`;
  // a palavra que vem antes do dia, do mês e da hora nas frases das fontes
  Z.NM_PREP = { am: "dia da semana", im: "mês", um: "hora" };
  Z.nmPrepItens = () => N().frases.flatMap((f) => f.m.map((mk, i) => ({ f, mk, i, antes: Z.nmAntes(f, mk).toLowerCase() }))).filter((x) => Z.NM_PREP[x.antes]);
  Z.placarNmPrep = () => { const T = N().frases.flatMap((f) => f.m.map((mk) => ({ g: mk.tipo === "d" ? "d" : mk.tipo === "ms" ? "ms" : mk.tipo === "h" || mk.tipo === "hd" ? "h" : null, antes: Z.nmAntes(f, mk).toLowerCase() }))).filter((x) => x.g);
    const c = (g, p) => T.filter((x) => x.g === g && x.antes === p).length, n = (g) => T.filter((x) => x.g === g).length;
    return { d: { n: n("d"), am: c("d", "am"), im: c("d", "im"), um: c("d", "um") }, ms: { n: n("ms"), am: c("ms", "am"), im: c("ms", "im"), um: c("ms", "um") }, h: { n: n("h"), am: c("h", "am"), im: c("h", "im"), um: c("h", "um") } }; };

  /* ---------- laboratórios ---------- */
  const GRUPOS = { a: ["0 a 12", (x) => x.n <= 12], b: ["13 a 22", (x) => x.n >= 13 && x.n <= 22], c: ["dezenas", (x) => x.n >= 20 && x.n <= 90 && x.n % 10 === 0], d: ["grandes", (x) => x.n >= 100] };
  const milhar = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

  /* nome: "Os numerais do dicionário: cardinal, ordinal, vezes, múltiplo e fração" · matéria: Alemão · tema: DG21 */
  SIM.deNmTabela = (el, F) => { let g = "a";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(Object.keys(GRUPOS).map((k) => [k, GRUPOS[k][0]]), "g", g)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const C = Z.nmCard().filter(GRUPOS[g][1]);
      q("[data-v=lt]").innerHTML = tab(["número", "cardinal", "ordinal", "quantas vezes", "múltiplo", "fração"], C.map((x) => L([milhar(x.n), `<b style="color:var(--materia)">${de(x.w)}</b>${x.alt.length ? ` <span style="color:var(--ink3);font-size:13px">ou ${de(x.alt.join(", "))}</span>` : ""}${x.n === 1 ? ` <span style="color:var(--ink3);font-size:13px">(antes de substantivo: ${de(N().ein)})</span>` : ""}`, de(x.ord), x.adv ? de(x.adv) : "sem dado", x.mult ? de(x.mult) : "sem dado", x.frac ? de(x.frac) : "sem dado"])).join(""));
      q("[data-v=st]").textContent = `${C.length} numerais (${GRUPOS[g][0]}), copiados da caixa "German numbers" de cada verbete do dicionário; ${Z.nmCard().length} ao todo. "sem dado" = a caixa não traz a forma.${g === "d" ? " Million e Milliarde são substantivos femininos (eine Million)." : ""}`; };
    liga(el, "g", (k) => { g = k; desenha(); });
    SIM.deNmTabela._ult = { poe: (k) => { g = k; el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === k)); desenha(); }, est: () => ({ g, linhas: [...el.querySelectorAll("tr[data-w]")].map((tr) => [...tr.children].map((c) => c.textContent)), st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Monte o número: unidade + und + dezena" · matéria: Alemão · tema: DG21 */
  SIM.deNmMonta = (el, F) => { let n = 21;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><label>número: <b data-v="rot"></b><input type="range" min="0" max="99" step="1" value="${n}" data-v="n" aria-label="número de 0 a 99"></label><div class="bts">${botoes([[7, "7"], [16, "16"], [21, "21"], [30, "30"], [47, "47"], [99, "99"]], "x", n)}<button class="bt peq" data-v="ouvir">ouvir</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const w = Z.nmNome(n), or = Z.nmOrigem(n), o = Z.nmOrd(n), comp = n > 20 && n % 10; q("[data-v=rot]").textContent = n;
      const pecas = comp ? Z.nmPartes(n).map((p, i) => `<span style="color:${["var(--materia)", "var(--ink3)", "var(--acc)"][i]}">${esc(p)}</span>`).join(`<span style="color:var(--ink3)"> · </span>`) : "";
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:6px 0;font-size:34px;font-weight:700">${n}</p><p style="text-align:center;margin:6px 0"><span lang="de" data-v="nome" style="font-size:28px;font-weight:700;color:var(--materia)">${esc(w)}</span></p>`
        + (comp ? `<p style="text-align:center;margin:6px 0" lang="de"><span style="font-size:20px;font-weight:600">${pecas}</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">unidade (${n % 10}) + und + dezena (${n - (n % 10)})${n % 10 === 1 ? `: a unidade 1 entra como ${de(N().ein)}, não ${de("eins")}` : ""}</p>` : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">uma palavra só: não se monta</p>`)
        + `<p style="text-align:center;margin:8px 0">ordinal: ${de(o.w)} <span style="color:var(--ink3);font-size:13px">(${o.origem === "caixa" ? "da caixa do dicionário" : "pela regra cardinal + ste"})</span></p></div>`;
      q("[data-v=st]").textContent = `Origem do nome: ${Z.NM_ORIGEM[or]}. A regra de 21 a 99 refaz ${Z.placarNmComp().ok} dos ${Z.placarNmComp().n} compostos que as fontes escrevem.`; };
    const poe = (v) => { n = Math.max(0, Math.min(99, +v)); q("[data-v=n]").value = n; el.querySelectorAll("[data-x]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.x === n)); desenha(); };
    q("[data-v=n]").addEventListener("input", (e) => poe(e.target.value)); el.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => poe(b.dataset.x)));
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => Z.nmNome(n));
    SIM.deNmMonta._ult = { poe, est: () => ({ n, nome: q("[data-v=nome]").textContent, origem: Z.nmOrigem(n), t: q("[data-v=lt]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };

  const foraTxt = (p, rot) => (p.fora.length ? p.fora.map((f) => `${rot ? rot(f.x) : f.x}: a regra daria ${de(f.regra)}, a fonte dá ${de(f.real)}`).join("; ") : "nenhuma");
  /* nome: "Numerais, horas e datas: as contas do tema" · matéria: Alemão · tema: DG21 */
  SIM.deNmRegra = (el, F) => { let modo = "nomes";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["nomes", "os nomes dos números"], ["deriv", "ordinal, vezes, fração"], ["horas", "as horas"], ["cal", "dias, meses e datas"], ["prep", "am, im, um"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { let h = "", st = "";
      if (modo === "nomes") { const a = Z.placarNmTeen(), b = Z.placarNmDez(), c = Z.placarNmComp(), c2 = Z.placarNmComp(true);
        h = tab(["regra", "acerta", "onde foge"], [L(["13 a 19 = unidade + zehn", `${a.ok} de ${a.n}`, foraTxt(a)]), L(["dezenas = unidade + zig", `${b.ok} de ${b.n}`, foraTxt(b)]), L(["21 a 99 = unidade + und + dezena, com ein", `${c.ok} de ${c.n}`, foraTxt(c)]), L(["a mesma, com eins no lugar de ein", `${c2.ok} de ${c2.n}`, foraTxt(c2)])].join(""));
        st = `As duas primeiras regras são ingênuas, de propósito: mostram que 16, 17 e metade das dezenas têm de ser decorados. A terceira é medida nos ${c.n} compostos que as fontes escrevem (caixas de 21 e 22, tabela das horas, frase do rádio); a quarta prova que a medida acusa uma regra errada.`; }
      else if (modo === "deriv") { h = tab(["forma", "regra", "acerta", "onde foge"], Object.keys(Z.NM_DERIV).map((k) => { const p = Z.placarNmDeriv(k); return L([Z.NM_DERIV[k][0], Z.NM_DERIV[k][2], `${p.ok} de ${p.n}`, foraTxt(p)]); }).join(""));
        st = `Medido nas caixas do dicionário, de 0 a 1000 (${Z.nmCard().filter((x) => x.n <= 1000).length} numerais; a fração não existe para o zero). Os que fogem são os mais usados: erste, dritte, siebte, achte, einmal, einfach.`; }
      else if (modo === "horas") { const p = Z.placarNmHoras();
        h = tab(["regra", "acerta"], [L(["24 horas = hora + Uhr + minutos", `${p.h24} de ${p.n} linhas`]), L(["relativa (nach, vor, halb, viertel): toda forma do site está na linha da fonte", `${p.rel} de ${p.n} linhas`]), L(["absoluta (viertel, halb, dreiviertel + a hora seguinte)", `${p.abs[0]} de ${p.abs[1]} linhas`])].join(""))
          + `<p style="text-align:center;margin:6px 0">A fonte escreve ${p.formasFonte} formas relativas; o site monta ${p.formasSite}. Só na fonte: ${p.soFonte.map(de).join(", ")}. Variante de 24 horas sem Uhr: ${p.h24Alt.map(de).join(", ")}.</p>`;
        st = `Medido nas ${p.n} linhas da tabela da fonte (de 14:00 a 15:00). Fora dessa hora, as frases do relógio são montagem do site com as mesmas regras. Frase do rádio, na fonte: "${N().radio.frase}" (${N().radio.h}).`; }
      else if (modo === "cal") { const a = Z.placarNmAbr("dias"), b = Z.placarNmAbr("meses"), g = Z.placarNmGenero(), t = Z.placarNmTag(), dt = Z.placarNmData();
        h = tab(["conta", "resultado", "onde foge"], [L(["abreviação do dia = 2 primeiras letras", `${a.ok} de ${a.n}`, foraTxt(a)]), L(["abreviação do mês = 3 primeiras letras", `${b.ok} de ${b.n}`, foraTxt(b)]), L(["dias e meses masculinos no dicionário", `${g.m} de ${g.n}`, g.m === g.n ? "nenhum" : ""]), L(["dia da semana termina em -tag", `${t.tag} de ${t.n}`, t.fora.map(de).join(", ")]), L(["data em algarismos (dia.mês.ano) refaz os exemplos da fonte", `${dt.ok} de ${dt.n}`, dt.fonte.map(esc).join(" e ")])].join(""));
        st = `Abreviações: frase da Wikipedia (norma DIN 1355). Gênero: verbete de cada palavra.`; }
      else { const p = Z.placarNmPrep(), R = { d: "dia da semana", ms: "mês", h: "hora" };
        h = tab(["o que vem depois", "trechos nas frases", "com am", "com im", "com um", "sem nenhuma das três"], ["d", "ms", "h"].map((k) => L([R[k], p[k].n, p[k].am, p[k].im, p[k].um, p[k].n - p[k].am - p[k].im - p[k].um])).join(""));
        st = `Contado nas ${N().frases.length} frases das fontes (exemplos dos verbetes): a palavra logo antes do dia, do mês ou da hora. As frases mostram am com dia, im com mês e um com hora, e nunca trocado; "sem nenhuma" são frases como Es ist Freitag, bis Donnerstag, Es ist vier Uhr. É o que as frases mostram, não uma regra enunciada por uma fonte.`; }
      q("[data-v=lt]").innerHTML = `<div style="width:100%">${h}</div>`; q("[data-v=st]").textContent = st; };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deNmRegra._ult = { poe: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: [...el.querySelectorAll("tr[data-w]")].map((tr) => [...tr.children].map((c) => c.textContent)), t: q("[data-v=lt]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "O relógio alemão: 24 horas, relativa e absoluta" · matéria: Alemão · tema: DG21 */
  SIM.deNmRelogio = (el, F) => { let h = 14, m = 25;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><label>hora: <b data-v="rh"></b><input type="range" min="1" max="23" step="1" value="${h}" data-v="h" aria-label="hora"></label><label>minutos: <b data-v="rm"></b><input type="range" min="0" max="55" step="5" value="${m}" data-v="m" aria-label="minutos"></label><div class="bts"><button class="bt peq" data-v="ouvir">ouvir (24 horas)</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const rel = Z.nmRel(h, m), abs = Z.nmAbs(h, m), lin = Z.nmLinha(h, m); q("[data-v=rh]").textContent = h; q("[data-v=rm]").textContent = d2(m);
      q("[data-v=lt]").innerHTML = `<div style="display:flex;gap:22px;align-items:center;justify-content:center;flex-wrap:wrap;width:100%"><div>${Z.nmRelogioSvg(h, m, 150)}<p style="text-align:center;margin:4px 0;font-size:22px;font-weight:700" data-v="dig">${h}:${d2(m)}</p></div><div style="min-width:300px">`
        + tab(["jeito", "como se diz"], [L(["24 horas", `<b data-v="h24" style="color:var(--materia)">${de(Z.nmH24(h, m))}</b>`]), L(["relativa (12 horas)", `<span data-v="rel">${rel.map(de).join(" · ")}</span>`]), L(["absoluta (12 horas)", `<span data-v="abs">${abs ? de(abs) : m === 0 ? de(rel[0]) : "não há para estes minutos"}</span>`])].join("")) + `</div></div>`;
      q("[data-v=st]").textContent = (lin ? `Esta é uma linha da tabela da fonte (${lin.h}): a fonte escreve ${lin.h24.join(" / ")}; relativa: ${lin.rel.join(" / ")}${lin.abs.length && m ? "; absoluta: " + lin.abs.join(" / ") : ""}.` : `Fora da tabela da fonte (que vai de 14:00 a 15:00): frases montadas pelo site com as regras medidas nas ${N().horas.length} linhas dela.`) + ` As formas relativas e absolutas usam o relógio de 12 horas: ${h}:${d2(m)} e ${(h + 12) % 24}:${d2(m)} dão a mesma frase. halb e a absoluta contam para a hora SEGUINTE.`; };
    const poe = (a, b) => { h = Math.max(1, Math.min(23, +a)); m = Math.max(0, Math.min(55, Math.round(+b / 5) * 5)); q("[data-v=h]").value = h; q("[data-v=m]").value = m; desenha(); };
    q("[data-v=h]").addEventListener("input", (e) => poe(e.target.value, m)); q("[data-v=m]").addEventListener("input", (e) => poe(h, e.target.value));
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => Z.nmH24(h, m));
    SIM.deNmRelogio._ult = { poe, est: () => ({ h, m, h24: q("[data-v=h24]").textContent, rel: q("[data-v=rel]").textContent, abs: q("[data-v=abs]").textContent, pont: [...el.querySelectorAll("[data-pont]")].map((l) => [l.dataset.pont, +l.getAttribute("x2"), +l.getAttribute("y2")]), st: q("[data-v=st]").textContent }) }; desenha(); };

  // base dos laboratórios de pergunta com botões
  const quiz = (el, o) => { let r = rng(1), k = 0, res = null, certos = 0, feitos = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), I = o.itens;
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === o.certa(I[k])) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${o.mostra(I[k], res)}</div>`;
      q("[data-v=ops]").innerHTML = ops.map(([c, n]) => `<button class="bt" ${o.lang ? 'lang="de"' : ""} data-o="${esc(c)}" ${res !== null ? "disabled" : ""} style="${res !== null && c === o.certa(I[k]) ? "border-color:var(--ok)" : ""}">${esc(n)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${o.rodape}`; };
    const arma = () => { res = null; ops = o.ops(I[k], r); desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k && I.length > 1); k = n; arma(); };
    q("[data-v=prox]").addEventListener("click", prox);
    const U = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; arma(); }, responde, itens: () => I, est: () => ({ k, certa: o.certa(I[k]), ops: ops.map((x) => x[0]), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; arma(); return U; };

  // opções de horário: a certa e três vizinhas que NÃO dão a mesma frase (meia hora antes ou depois, hora seguinte ou anterior)
  Z.nmHoraOps = (x, r) => { const c = x.h + ":" + d2(x.m), f = (h, m) => (((h - 1 + 12) % 12) + 1) + ":" + d2(m), o = [f(x.h + 1, x.m), f(x.h - 1, x.m), f(x.m >= 30 ? x.h : x.h - 1, (x.m + 30) % 60), f(x.h, (x.m + 15) % 60)].filter((v, i, a) => v !== c && a.indexOf(v) === i).slice(0, 3); o.splice(Math.floor(r() * (o.length + 1)), 0, c); return o; };
  /* nome: "Que horas são? Da frase ao relógio" · matéria: Alemão · tema: DG21 */
  SIM.deNmHoraQuiz = (el, F) => { const I = Z.nmHorarios().filter((x) => x.m).flatMap((x) => Z.nmRel(x.h, x.m).concat(Z.nmAbs(x.h, x.m) && !Z.nmRel(x.h, x.m).includes(Z.nmAbs(x.h, x.m)) ? [Z.nmAbs(x.h, x.m)] : []).map((fr) => ({ h: x.h, m: x.m, fr })));
    SIM.deNmHoraQuiz._ult = quiz(el, { itens: I, certa: (x) => x.h + ":" + d2(x.m), ops: (x, r) => Z.nmHoraOps(x, r).map((v) => [v, v]), rodape: `${I.length} frases (relativas e absolutas, de 5 em 5 minutos, horas de 1 a 12), montadas pelo site com as regras medidas na tabela da fonte. A resposta está no relógio de 12 horas.`,
      mostra: (x, res) => `<p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:26px;font-weight:700">${esc(x.fr)}</span></p>` + (res === null ? `<p style="text-align:center;color:var(--ink2)">Que horas são?</p>` : `<div style="display:flex;justify-content:center">${Z.nmRelogioSvg(x.h, x.m, 110)}</div>` + fb(res === x.h + ":" + d2(x.m), `${x.h}:${d2(x.m)}. Em 24 horas, de manhã: ${de(Z.nmH24(x.h, x.m))}.`)) }); };

  /* nome: "Escreva o número por extenso" · matéria: Alemão · tema: DG21 */
  SIM.deNmEscreve = (el, F) => { let r = rng(1), n = 21, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div style="padding:6px 18px"><div class="bts" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="o número por extenso" placeholder="por extenso" style="font-size:18px;padding:6px 10px;width:280px"></div><div data-v="tec"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outro</button><button class="bt peq" data-v="ouvir">ouvir a resposta</button></div></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certas = () => [Z.nmNome(n)].concat(Z.nmDe(n) ? Z.nmDe(n).alt : []);
    if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), q("[data-v=in]")); }
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;font-size:40px;font-weight:700">${n}</p><p style="text-align:center;margin:4px 0;color:var(--ink2)">Escreva este número em alemão, por extenso (uma palavra só, com minúscula).</p>`
      + (res === null ? "" : fb(res, de(certas().join(" / "))) + (n > 20 && n % 10 ? `<p style="text-align:center;margin:4px 0">${Z.nmPartes(n).map(de).join(" + ")}: a unidade vem antes da dezena.</p>` : "")) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Números de 0 a 99: até 20 e nas dezenas, a resposta é a do dicionário; nos outros, a da regra (${Z.placarNmComp().ok} de ${Z.placarNmComp().n} nos compostos das fontes). Maiúsculas não contam aqui.`; };
    const responde = (t) => { if (res !== null) return; res = certas().includes(t.trim().toLowerCase()); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let v; do { v = r() < 0.35 ? Math.floor(r() * 21) : 21 + Math.floor(r() * 79); } while (v === n); n = v; res = null; q("[data-v=in]").value = ""; desenha(); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox);
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => (res === null ? "" : Z.nmNome(n)));
    SIM.deNmEscreve._ult = { semente: (s) => { r = rng(s); certos = feitos = 0; prox(); }, poe: (v) => { n = v; res = null; q("[data-v=in]").value = ""; desenha(); }, responde, est: () => ({ n, certas: certas(), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); };

  const GEN = { m: "masculino (der)", f: "feminino (die)", n: "neutro (das)" };
  /* nome: "Dias da semana e meses: nome, abreviação e gênero" · matéria: Alemão · tema: DG21 */
  SIM.deNmCalendario = (el, F) => { let tipo = "dias", sel = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["dias", "dias da semana"], ["meses", "meses"]], "t", tipo)}<button class="bt peq" data-v="ouvir">ouvir</button></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const T = N()[tipo], x = T[sel];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><div class="bts" style="justify-content:center;flex-wrap:wrap">${T.map((y, i) => `<button class="bt peq" lang="de" data-i="${i}" aria-pressed="${i === sel}">${esc(y.abr)}</button>`).join("")}</div><p style="text-align:center;margin:12px 0 4px"><span lang="de" data-v="w" style="font-size:28px;font-weight:700;color:var(--materia)">${esc(x.w)}</span> <span style="color:var(--ink2)">${esc(x.pt)}</span></p>`
        + tab(["posição", "abreviação (fonte)", `${tipo === "dias" ? 2 : 3} primeiras letras`, "gênero", "genitivo", "plural", "pronúncia"], L([`${sel + 1}º ${tipo === "dias" ? "dia (a semana começa na segunda)" : "mês"}`, de(x.abr), de(Z.nmAbrRegra(x.w, tipo)) + (Z.nmAbrRegra(x.w, tipo) === x.abr ? "" : " (não bate)"), GEN[x.g], x.gen.map(de).join(" / ") || "sem dado", x.pl.map(de).join(" / ") || "sem dado", esc(x.ipa || "sem dado")])) + `</div>`;
      el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.i; desenha(); }));
      const p = Z.placarNmAbr(tipo); q("[data-v=st]").textContent = `Os botões são as abreviações da fonte (${p.ok} de ${p.n} são as ${tipo === "dias" ? 2 : 3} primeiras letras do nome). Nome, gênero, genitivo e plural: verbete do dicionário. A fonte diz que a semana começa na segunda-feira (norma DIN 1355).`; };
    liga(el, "t", (t) => { tipo = t; sel = 0; desenha(); });
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => N()[tipo][sel].w);
    SIM.deNmCalendario._ult = { poe: (t, i) => { tipo = t; sel = i; el.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === t)); desenha(); }, est: () => ({ tipo, sel, w: q("[data-v=w]").textContent, abrs: [...el.querySelectorAll("[data-i]")].map((b) => b.textContent), linha: [...el.querySelectorAll("tr[data-w]")].map((tr) => [...tr.children].map((c) => c.textContent))[0], st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Frases das fontes: números, horas, dias e meses marcados" · matéria: Alemão · tema: DG21 */
  SIM.deNmFrase = (el, F) => { let filtro = "todos", k = 0;
    const FILT = { todos: ["todas", null], n: ["números", ["n"]], h: ["horas", ["h", "hd"]], d: ["dias e meses", ["d", "ms"]], o: ["ordinais", ["o"]], t: ["hoje, amanhã, ontem", ["t"]] };
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(Object.keys(FILT).map((x) => [x, FILT[x][0]]), "f", filtro)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="ant">anterior</button><button class="bt peq" data-v="prox">próxima</button><button class="bt peq" data-v="ouvir">ouvir</button></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), lista = () => Z.nmFrases(FILT[filtro][1]);
    const desenha = () => { const FS = lista(), f = FS[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.nmFraseHtml(f, f.f.length > 48 ? 18 : 22)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><ul style="max-width:520px;margin:8px auto">${f.m.map((mk) => `<li>${Z.nmPorque(mk)}</li>`).join("")}</ul><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)} ("${esc(f.en)}"). Tradução para o português: do site.</p></div>`;
      q("[data-v=st]").textContent = `Frase ${k + 1} de ${FS.length} (${FILT[filtro][0]}); ${N().frases.length} frases ao todo, todas exemplos de verbetes do dicionário. Cada trecho marcado foi conferido pelo gerador: o número contra a caixa do numeral, a hora contra as regras do relógio, o dia e o mês contra as listas.`; };
    liga(el, "f", (x) => { filtro = x; k = 0; desenha(); }); q("[data-v=prox]").addEventListener("click", () => { k = (k + 1) % lista().length; desenha(); }); q("[data-v=ant]").addEventListener("click", () => { k = (k - 1 + lista().length) % lista().length; desenha(); });
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => lista()[k].f);
    SIM.deNmFrase._ult = { poe: (x, i) => { filtro = x; k = i; el.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === x)); desenha(); }, lista, est: () => ({ filtro, k, n: lista().length, f: lista()[k].f, marcas: [...el.querySelectorAll("[data-mk]")].map((b) => b.textContent), itens: [...el.querySelectorAll("li")].map((b) => b.textContent), st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "am, im ou um? A palavra antes do dia, do mês e da hora" · matéria: Alemão · tema: DG21 */
  SIM.deNmPrep = (el, F) => { const I = Z.nmPrepItens();
    SIM.deNmPrep._ult = quiz(el, { itens: I, lang: true, certa: (x) => x.antes, ops: () => [["am", "am"], ["im", "im"], ["um", "um"]], rodape: `${I.length} trechos das frases das fontes em que a palavra de antes é am, im ou um. Nas frases, am vem com dia da semana, im com mês e um com hora.`,
      mostra: (x, res) => `<p style="text-align:center;margin:10px 0">${Z.nmFraseHtml(x.f, x.f.f.length > 48 ? 18 : 22, { lacuna: res === null ? x.i : -1 })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(x.f.pt)}</p>` + (res === null ? `<p style="text-align:center;color:var(--ink2)">Que palavra falta antes de ${de(x.mk.t)}?</p>` : fb(res === x.antes, `${de(x.antes)} antes de ${Z.NM_PREP[x.antes]} (${de(x.mk.t)}).`) + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(x.f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "A data em alemão: algarismos, abreviação e ordinal" · matéria: Alemão · tema: DG21 */
  SIM.deNmData = (el, F) => { let d = 15, m = 4, a = 1974; const DIASMES = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><label>dia: <b data-v="rd"></b><input type="range" min="1" max="31" step="1" value="${d}" data-v="d" aria-label="dia"></label><label>mês: <select data-v="m" lang="de" style="font-size:16px;padding:4px 8px">${N().meses.map((x, i) => `<option value="${i + 1}" ${i + 1 === m ? "selected" : ""}>${esc(x.w)}</option>`).join("")}</select></label><label>ano: <b data-v="ra"></b><input type="range" min="1900" max="2099" step="1" value="${a}" data-v="a" aria-label="ano"></label></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const D = Z.nmData(d, m, a), fa = Z.nmDataFala(d, m), mes = N().meses[m - 1]; q("[data-v=rd]").textContent = d; q("[data-v=ra]").textContent = a;
      q("[data-v=lt]").innerHTML = `<div style="width:100%">` + tab(["jeito", "como fica"], [L(["em algarismos (dia.mês.ano)", `<b data-v="longa" style="color:var(--materia);font-size:20px">${D.longa}</b>`]), L(["curto, como no segundo exemplo da fonte", `<span data-v="curta">${D.curta}</span>`]), L(["com o mês abreviado (3 letras, da fonte)", `<span data-v="abr" lang="de">${d}. ${esc(mes.abr)} ${a}</span>`]), L(["o dia como ordinal", `<span data-v="ord">${de(fa.ord.w)}</span> <span style="color:var(--ink3);font-size:13px">(${fa.ord.origem === "caixa" ? "da caixa do dicionário" : "pela regra cardinal + ste"})</span>`]), L(["numa frase (montagem do site)", `<span data-v="fala">${de(fa.escrita)}</span> = ${de(fa.txt)}`])].join("")) + `</div>`;
      q("[data-v=st]").textContent = `A ordem dia.mês.ano com ponto é a que a fonte descreve como tradicional; ela diz também que os anos de dois algarismos caíram em desuso, que a norma DIN 5008 passou a prever a forma ano-mês-dia (${a}-${d2(m)}-${d2(d)}) e que depois a forma tradicional voltou a ser aceita ao lado dela. A frase segue o molde do exemplo do dicionário "Es ist der 30. (dreißigste) April."; o ponto depois do número marca o ordinal. Como se LÊ o ano não está nas fontes baixadas: o site não escreve.`; };
    const poe = (x, y, z) => { m = Math.max(1, Math.min(12, +y)); d = Math.max(1, Math.min(DIASMES[m - 1], +x)); a = Math.max(1900, Math.min(2099, +z)); q("[data-v=d]").value = d; q("[data-v=m]").value = m; q("[data-v=a]").value = a; desenha(); };
    q("[data-v=d]").addEventListener("input", (e) => poe(e.target.value, m, a)); q("[data-v=m]").addEventListener("change", (e) => poe(d, e.target.value, a)); q("[data-v=a]").addEventListener("input", (e) => poe(d, m, e.target.value));
    SIM.deNmData._ult = { poe, est: () => ({ d, m, a, longa: q("[data-v=longa]").textContent, curta: q("[data-v=curta]").textContent, abr: q("[data-v=abr]").textContent, ord: q("[data-v=ord]").textContent, fala: q("[data-v=fala]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };
})();
