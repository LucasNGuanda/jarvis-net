/* Sânscrito · sandhi de vogais (SG02): a regra, o caminho de volta e os laboratórios.
   Acrescenta ao núcleo SIM.sa: deva (IAST → devanágari, medido por ida e volta: SIM.sa.placarDeva), sandhiV (encontro de duas vogais, a mesma regra do
   gerador; medida na tela contra os exemplos de Whitney: SIM.sa.placarSandhi), paresDe (todos os pares de vogais que dão um certo resultado), VG (as vogais).
   Fonte das regras e dos exemplos: W. D. Whitney, Sanskrit Grammar, §125 a §138 (Wikisource), em SIM.SA.SANDHI (GERADO). Whitney não traduz os exemplos:
   o site também não. Laboratórios: SIM.saSandhiTabela, SIM.saSandhiJunta, SIM.saSandhiVolta. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, VIR = "्", DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  /* ---------- IAST → devanágari ---------- */
  let TB = null;
  const tb = () => { if (TB) return TB; const C = {}, V = {}, M = {}; S().LETRAS.forEach((x) => { if (x.tipo === "consoante") C[x.iast.slice(0, -1)] = x.d; else if (x.tipo === "vogal") { V[x.iast] = x.d; M[x.iast] = x.matra.slice(1); } }); return (TB = { C, V, M, cs: Object.keys(C).sort((a, b) => b.length - a.length), vs: Object.keys(V).sort((a, b) => b.length - a.length) }); };
  Z.deva = (t) => { const { C, V, M, cs, vs } = tb(); t = String(t).normalize("NFC"); let o = "", i = 0, pend = false; /* pend: a última letra escrita foi consoante ainda sem vogal */
    const fecha = () => { if (pend) { o += VIR; pend = false; } };
    while (i < t.length) { const c = cs.find((k) => t.startsWith(k, i)); if (c) { fecha(); o += C[c]; pend = true; i += c.length; continue; }
      const v = vs.find((k) => t.startsWith(k, i)); if (v) { if (pend) { o += M[v]; pend = false; } else o += V[v]; i += v.length; continue; }
      const ch = t[i]; if (ch === "ṃ") { fecha(); o += "ं"; } else if (ch === "ḥ") { fecha(); o += "ः"; } else if (ch === "'") { fecha(); o += "ऽ"; } else if (ch === "|") { fecha(); o += "।"; } else { fecha(); o += ch; } i++; }
    fecha(); return o; };
  Z.placarDeva = () => { const D = S(), lista = D.PALAVRAS.map((p) => p.d).concat(D.CONJ.map((c) => c.d), D.LETRAS.filter((x) => x.tipo !== "sinal").map((x) => x.d), D.SANDHI.map((x) => x.d)); let ok = 0; const ruins = []; lista.forEach((d) => { const lim = d.replace(/[‌‍]/g, ""); if (Z.deva(Z.iast(lim)) === lim) ok++; else ruins.push(lim); }); return { ok, n: lista.length, ruins }; };
  /* ---------- a regra ---------- */
  const VOGS = ["ai", "au", "a", "ā", "i", "ī", "u", "ū", "ṛ", "ṝ", "e", "o"], CL = { a: "A", ā: "A", i: "I", ī: "I", u: "U", ū: "U", ṛ: "R", ṝ: "R" }, LONGA = { A: "ā", I: "ī", U: "ū", R: "ṝ" }, SEMI = { I: "y", U: "v", R: "r" };
  Z.VG = ["a", "ā", "i", "ī", "u", "ū", "ṛ", "e", "ai", "o", "au"];
  const fim = (w) => VOGS.find((v) => w.endsWith(v)) || null, ini = (w) => VOGS.find((v) => w.startsWith(v)) || null;
  /* a termina em vogal, b começa por vogal; modo "palavras", "composto" (mesmas regras) ou "interno". Devolve { res, par, nome, tipo } ou null */
  Z.sandhiV = (a, b, modo = "palavras") => { const f = fim(a), i = ini(b); if (!f || !i) return null; const A = a.slice(0, a.length - f.length), B = b.slice(i.length), cf = CL[f], ci = CL[i], R = (res, par, nome, tipo) => ({ res, par, nome, tipo, f, i });
    if (cf && cf === ci) return R(A + LONGA[cf] + B, "126", "fusão em vogal longa", "fusao");
    if (cf === "A") { if (ci === "I") return R(A + "e" + B, "127", "guṇa", "guna"); if (ci === "U") return R(A + "o" + B, "127", "guṇa", "guna"); if (ci === "R") return R(A + "ar" + B, "127", "guṇa", "guna"); if (i === "e" || i === "ai") return R(A + "ai" + B, "127", "vṛddhi", "vrddhi"); if (i === "o" || i === "au") return R(A + "au" + B, "127", "vṛddhi", "vrddhi"); }
    if (SEMI[cf]) return R(A + SEMI[cf] + b, "129", "vogal vira semivogal", "semi");
    if (modo === "interno") return R(A + { e: "ay", o: "av", ai: "āy", au: "āv" }[f] + b, "131", "ditongo se abre em vogal + semivogal", "abre");
    if ((f === "e" || f === "o") && i === "a") return R(a + " '" + B, "135", "o a inicial some", "elisao");
    if (f === "e") return R(A + "a " + b, "133", "o e perde o fim e fica o hiato", "hiato");
    if (f === "ai") return R(A + "ā " + b, "133", "o ai perde o fim e fica o hiato", "hiato");
    if (f === "au") return R(A + "āv" + b, "134b", "o au vira āv", "av");
    return null; };
  Z.junta = (t) => String(t).replace(/[\s']/g, "");
  Z.placarSandhi = () => { const L = S().SANDHI; let ok = 0; const ruins = []; L.forEach((x) => { const r = Z.sandhiV(x.a, x.b, x.modo); if (r && Z.junta(x.lido).endsWith(Z.junta(r.res)) && r.par === x.par && Z.junta(Z.iast(x.d)).endsWith(Z.junta(r.res))) ok++; else ruins.push(x.a + "+" + x.b); }); return { ok, n: L.length, ruins }; };
  /* o caminho de volta: todos os pares (final, inicial) que, entre palavras, dão o mesmo encontro (comparado com consoantes neutras em volta) */
  Z.paresDe = (f, i, modo = "palavras") => { const alvo = Z.sandhiV("k" + f, i + "t", modo); if (!alvo) return []; const out = []; Z.VG.forEach((x) => Z.VG.forEach((y) => { const r = Z.sandhiV("k" + x, y + "t", modo); if (r && r.res === alvo.res) out.push([x, y]); })); return out; };
  Z.NOMES = { fusao: "fusão", guna: "guṇa", vrddhi: "vṛddhi", semi: "semivogal", abre: "abre o ditongo", elisao: "o a some", hiato: "hiato", av: "āv" };
  const CORES = { fusao: "var(--mSA)", guna: "var(--mA)", vrddhi: "var(--mC)", semi: "var(--mK3)", abre: "var(--mO)", elisao: "var(--mT)", hiato: "var(--mK5)", av: "var(--mO)" };
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const dvg = (t, px = 54, cor = "var(--ink)") => `<span lang="sa" style="font:500 ${px}px/1.3 ${DEVA};color:${cor}">${t}</span>`;
  const EXPL = { fusao: "Duas vogais do mesmo tipo (breves ou longas, tanto faz) viram <b>uma longa</b>.", guna: "Um <i>a</i> (breve ou longo) seguido de <i>i</i>, <i>u</i> ou <i>ṛ</i> dá <b>e</b>, <b>o</b> ou <b>ar</b>: a vogal seguinte sobe um grau (o grau <i>guṇa</i>).", vrddhi: "Um <i>a</i> seguido de <i>e</i>, <i>ai</i>, <i>o</i> ou <i>au</i> dá <b>ai</b> ou <b>au</b>: o grau mais forte (<i>vṛddhi</i>).", semi: "<i>i</i>, <i>u</i> e <i>ṛ</i>, antes de uma vogal diferente, viram a semivogal do mesmo lugar da boca: <b>y</b>, <b>v</b>, <b>r</b>. A vogal seguinte fica como está.", abre: "Dentro da palavra, o ditongo se abre: <i>e</i> → <b>ay</b>, <i>o</i> → <b>av</b>, <i>ai</i> → <b>āy</b>, <i>au</i> → <b>āv</b>.", elisao: "Depois de <i>e</i> ou <i>o</i> final, o <i>a</i> inicial <b>some</b>; na escrita fica o sinal ऽ (avagraha) no lugar dele.", hiato: "Entre palavras, o <i>e</i> final vira <b>a</b> e o <i>ai</i> final vira <b>ā</b>; as duas vogais ficam lado a lado, sem se juntar (hiato), e as palavras se escrevem separadas.", av: "O <i>au</i> final vira <b>āv</b> antes de vogal, e o <i>v</i> se mantém." };

  /* nome: "A tabela do encontro de vogais" · matéria: Sânscrito · tema: SG02 */
  SIM.saSandhiTabela = (el, F) => { const V = Z.VG; let f = "a", i = "i", modo = "palavras";
    const q = base(el, `<div class="bts escolha">onde: <button class="bt peq" data-m="palavras" aria-pressed="true">entre duas palavras</button><button class="bt peq" data-m="interno" aria-pressed="false">dentro da palavra</button></div><div data-v="grade" style="margin-top:10px;overflow:auto"></div>`);
    const est = () => { const r = Z.sandhiV("k" + f, i + "t", modo); return { final: f, inicial: i, modo, res: r ? r.res : null, par: r ? r.par : null, tipo: r ? r.tipo : null, nome: r ? r.nome : null, celula: r ? r.res.slice(1, -1).trim() : null, pares: Z.paresDe(f, i, modo).length }; };
    const cel = (x, y) => { const r = Z.sandhiV("k" + x, y + "t", modo); return r ? r.res.slice(1, -1).replace(/ (?!')/, " · ") : "—"; };
    const desenha = () => { const e = est(); el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === modo));
      q("[data-v=grade]").innerHTML = `<table class="tb" style="width:auto;margin:0 auto;font-size:13.5px"><tr><th style="text-align:right;white-space:nowrap">final ↓ · inicial →</th>${V.map((y) => `<th style="text-align:center">${y}-</th>`).join("")}</tr>${V.map((x) => `<tr><th style="text-align:right">-${x}</th>${V.map((y) => { const r = Z.sandhiV("k" + x, y + "t", modo), sel = x === f && y === i; return `<td style="padding:2px"><button class="bt peq" data-c="${x}|${y}" aria-pressed="${sel}" style="min-width:46px;padding:3px 4px;border-color:${r ? CORES[r.tipo] : "var(--line)"};${sel ? `background:color-mix(in srgb,${r ? CORES[r.tipo] : "var(--line)"} 40%,var(--card))` : ""}">${cel(x, y)}</button></td>`; }).join("")}</tr>`).join("")}</table>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { const [x, y] = b.dataset.c.split("|"); poe({ final: x, inicial: y }); }));
      if (!e.res) { q("[data-v=pal]").innerHTML = `<div style="font:600 20px var(--f-text);color:var(--ink2)">-${f} + ${i}-</div>`; q("[data-v=lt]").innerHTML = vis("encontro", `-${f} + ${i}-`) + vis("resultado", "fora das regras deste tema"); q("[data-v=st]").innerHTML = `O <i>o</i> final antes de vogal (que não seja <i>a</i>) quase não acontece: a gramática de Whitney diz que o <i>o</i> é um final raro, a não ser quando vem de <i>-as</i>, e esse caso é do tema do visarga (${F.ret("sanscrito/SG03")}).`; return; }
      const a = "k" + f, b = i + "t";
      q("[data-v=pal]").innerHTML = `<div style="display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap">${dvg(Z.deva(a), 54, "var(--ink2)")}<span style="font-size:24px;color:var(--ink3)">+</span>${dvg(Z.deva(b), 54, "var(--ink2)")}<span style="font-size:24px;color:var(--ink3)">=</span>${dvg(Z.deva(e.res), 84)}</div><div style="font:700 22px var(--f-text)">${a} + ${b} = ${e.res}</div>`;
      q("[data-v=lt]").innerHTML = vis("encontro", `-${f} + ${i}-`) + vis("resultado", e.celula.replace(/ (?!')/, " · ")) + vis("regra", `${e.nome} (§${e.par})`) + vis("pares que dão o mesmo", e.pares);
      q("[data-v=st]").innerHTML = `${EXPL[e.tipo]} O exemplo de cima usa consoantes neutras (<i>k</i> antes, <i>t</i> depois) só para a vogal ter onde se apoiar. Na tabela, cada cor é um tipo de regra; o traço "·" marca um hiato (as palavras ficam separadas) e o apóstrofo, a vogal que sumiu. Repare em quantas casas têm o mesmo resultado: é isso que torna o caminho de volta ambíguo. O número entre parênteses é o parágrafo da gramática de Whitney.`; };
    const poe = (o) => { if (o.final !== undefined && V.includes(o.final)) f = o.final; if (o.inicial !== undefined && V.includes(o.inicial)) i = o.inicial; if (o.modo !== undefined) modo = o.modo === "interno" ? "interno" : "palavras"; desenha(); };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => poe({ modo: b.dataset.m })));
    SIM.saSandhiTabela._ult = { poe, est }; desenha(); };

  /* nome: "Junte as palavras: os exemplos da gramática" · matéria: Sânscrito · tema: SG02 */
  SIM.saSandhiJunta = (el, F) => { const L = S().SANDHI; let k = 6, ver = false;
    const q = base(el, `<div class="bts"><button class="bt peq" data-a="ant">← anterior</button><button class="bt peq" data-a="prox">próximo →</button><button class="bt" data-a="ver">juntar</button></div>`);
    const est = () => { const x = L[k], r = Z.sandhiV(x.a, x.b, x.modo); return { k, n: L.length, a: x.a, b: x.b, modo: x.modo, res: r.res, par: r.par, tipo: r.tipo, fonte: x.d, lido: x.lido, visto: ver }; };
    const desenha = () => { const e = est(), MOD = { palavras: "duas palavras", composto: "partes de um composto", interno: "dentro da palavra (radical + terminação)" };
      q("[data-v=pal]").innerHTML = `<div style="display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap">${dvg(Z.deva(e.a), 46, "var(--ink2)")}<span style="font-size:24px;color:var(--ink3)">+</span>${dvg(Z.deva(e.b), 46, "var(--ink2)")}<span style="font-size:24px;color:var(--ink3)">=</span>${ver ? dvg(e.fonte, 60) : `<span style="font:700 46px var(--f-text);color:var(--ink3)">?</span>`}</div><div style="font:700 20px var(--f-text)">${e.a} + ${e.b} = ${ver ? e.res : "?"}</div>`;
      q("[data-v=lt]").innerHTML = vis("exemplo", `${k + 1} de ${e.n}`) + vis("situação", MOD[e.modo]) + vis("vogais que se encontram", `-${Z.sandhiV(e.a, e.b, e.modo).f} + ${Z.sandhiV(e.a, e.b, e.modo).i}-`) + vis("regra", ver ? `${Z.NOMES[e.tipo]} (§${e.par})` : "?");
      q("[data-v=st]").innerHTML = ver ? `${EXPL[e.tipo]} A gramática escreve ${Z.dv(e.fonte)}, que se lê <b>${Z.iast(e.fonte)}</b>: é o que a regra dá.` : `Olhe só para a última vogal da primeira parte e a primeira vogal da segunda. Decida o que acontece e depois clique em "juntar". Os exemplos são os que a gramática de Whitney dá em cada regra; ela não os traduz, e o site também não.`; };
    const poe = (o) => { if (o.k !== undefined) { k = ((+o.k % L.length) + L.length) % L.length; ver = false; } if (o.visto !== undefined) ver = !!o.visto; desenha(); };
    el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { const a = b.dataset.a; if (a === "ant") poe({ k: k - 1 }); else if (a === "prox") poe({ k: k + 1 }); else poe({ visto: true }); }));
    SIM.saSandhiJunta._ult = { poe, est }; desenha(); };

  /* nome: "O caminho de volta: que vogais estavam aqui?" · matéria: Sânscrito · tema: SG02 */
  SIM.saSandhiVolta = (el, F) => { const RES = ["ā", "ī", "ū", "e", "o", "ar", "ai", "au", "ya", "va", "ra"]; let ir = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">o que se vê no texto: ${RES.map((r, i) => `<button class="bt peq" data-r="${i}" aria-pressed="${i === 0}">${r}</button>`).join("")}</div>`);
    const pares = (r) => { const out = []; Z.VG.forEach((x) => Z.VG.forEach((y) => { const s = Z.sandhiV("k" + x, y + "t", "palavras"); if (s && s.res === "k" + r + "t") out.push([x, y, s.tipo]); })); return out; };
    const est = () => { const r = RES[ir], ps = pares(r); return { res: r, pares: ps.map((p) => p[0] + "+" + p[1]), n: ps.length, tipos: [...new Set(ps.map((p) => p[2]))] }; };
    const desenha = () => { const e = est(), ps = pares(e.res); el.querySelectorAll("[data-r]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.r === ir));
      q("[data-v=pal]").innerHTML = `<div style="font:700 22px var(--f-text);margin-bottom:8px">…k<span style="color:var(--mSA)">${e.res}</span>t… pode ter sido:</div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${ps.map(([x, y, t]) => `<span style="border:1px solid ${CORES[t]};border-radius:10px;padding:6px 10px;background:color-mix(in srgb,${CORES[t]} 14%,var(--card2))"><span lang="sa" style="font:500 22px ${DEVA}">${Z.deva("k" + x)} + ${Z.deva(y + "t")}</span><br><b style="font-size:14px">-${x} + ${y}-</b></span>`).join("")}</div>`;
      q("[data-v=lt]").innerHTML = vis("no texto", e.res) + vis("pares possíveis", e.n) + vis("regra", e.tipos.map((t) => Z.NOMES[t]).join(", "));
      q("[data-v=st]").innerHTML = `Quem lê faz o caminho contrário de quem escreve: vê o resultado e precisa achar as duas palavras. As regras não decidem sozinhas: <b>${e.res}</b> pode ter vindo de ${e.n} ${e.n === 1 ? "par" : "pares"} diferentes. O que decide é o vocabulário: só um dos cortes dá duas palavras que existem (e que fazem sentido ali). Por isso o dicionário e a prática de leitura contam tanto. ${["ya", "va", "ra"].includes(e.res) ? "Atenção: <i>y</i>, <i>v</i> e <i>r</i> antes de vogal também podem ser simplesmente letras da palavra, sem encontro nenhum." : "E uma vogal longa ou um <i>e</i>, <i>o</i>, <i>ai</i>, <i>au</i> também pode ser só a vogal da própria palavra, sem encontro nenhum."}`; };
    const poe = (o) => { if (o.res !== undefined) { const i = typeof o.res === "number" ? o.res : RES.indexOf(o.res); if (i >= 0) ir = i; } desenha(); };
    el.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => poe({ res: +b.dataset.r })));
    SIM.saSandhiVolta._ult = { poe, est }; desenha(); };
})();
