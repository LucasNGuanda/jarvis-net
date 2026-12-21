/* Japonês · adjetivos (JG11).
   Tudo sai de SIM.JA.ADJS (GERADO): os adjetivos que as fontes escrevem com leitura e sentido, e as formas que elas escrevem
   (tabelas de flexão de あつい e へん da página "Japanese adjectives", tabela das conjugações comuns de 安い e 静か da "Japanese
   grammar", linhas de adjetivo das tabelas do JG10, advérbios e frases de exemplo).
   Do site, e medido contra essas formas (o placar é calculado na hora): a regra de flexão, que é a da fonte por escrito
   ("tira o い e põe a terminação"; "tira o な e põe a forma da cópula"), com as terminações lidas nas próprias tabelas;
   e o caso de いい, que nas outras formas volta a ser よい (frase da fonte). Forma que as fontes não escrevem é sempre marcada
   como montada pelo site. Nada de comparativo: a fonte diz que o japonês não tem essa flexão. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;

  Z.ajs = () => J().ADJS.lista;
  Z.aj = (k) => Z.ajs().find((a) => a.k === k) || null;
  Z.AJ_FORMAS = ["pres", "past", "neg", "negpast", "pol", "polpast", "polneg", "polnegpast", "atr", "adv", "te", "ba", "tara", "vol", "sa"];
  Z.AJ_TIPO = { i: "adjetivo em -i", na: "adjetivo em -na", attr: "atributivo (só antes de substantivo)" };
  Z.ajNorm = (r) => String(r).toLowerCase().replace(/[\s.\-]/g, "");
  const kana = (k) => /^[\u3040-\u309f]+$/.test(k);
  /* raiz do adjetivo em -i: tira o い; os terminados em いい (いい, かっこいい) voltam a よ (frase da fonte) */
  Z.ajRaiz = (a) => { if (a.tipo !== "i") return null; if (a.k.endsWith("いい") && a.r.endsWith("ii")) return { k: a.k.slice(0, -2) + "よ", r: a.r.slice(0, -2) + "yo", ii: true }; return { k: a.k.slice(0, -1), r: a.r.slice(0, -1), ii: false }; };
  /* terminações: [kana, letras], na ordem em que o site as oferece; a primeira é a "forma do site" */
  Z.AJ_FIM = {
    i: { past: [["かった", "katta"]], neg: [["くない", "ku nai"], ["くはない", "ku wa nai"]], negpast: [["くなかった", "ku nakatta"], ["くはなかった", "ku wa nakatta"]], polpast: [["かったです", "katta desu"]],
      polneg: [["くないです", "ku nai desu"], ["くありません", "ku arimasen"]], polnegpast: [["くなかったです", "ku nakatta desu"], ["くありませんでした", "ku arimasen deshita"]],
      adv: [["く", "ku"]], te: [["くて", "kute"]], ba: [["ければ", "kereba"]], tara: [["かったら", "kattara"]], vol: [["かろう", "karō"]], sa: [["さ", "sa"]] },
    na: { pres: [["だ", " da"]], past: [["だった", " datta"]], neg: [["ではない", " de wa nai"], ["でない", " de nai"]], negpast: [["ではなかった", " de wa nakatta"], ["でなかった", " de nakatta"]],
      pol: [["です", " desu"]], polpast: [["でした", " deshita"]], polneg: [["ではありません", " de wa arimasen"], ["ではないです", " de wa nai desu"]], polnegpast: [["ではありませんでした", " de wa arimasen deshita"], ["ではなかったです", " de wa nakatta desu"]],
      atr: [["な", " na"]], adv: [["に", " ni"]], te: [["で", " de"]], ba: [["なら", " nara"], ["ならば", " naraba"]], tara: [["だったら", " dattara"]], vol: [["だろう", " darō"]], sa: [["さ", "sa"]] } };
  /* regra do site: { alts: [{k, r}], passos } ou null */
  Z.ajRegra = (a, forma) => {
    if (a.tipo === "na") { const L = Z.AJ_FIM.na[forma]; if (!L) return null; return { alts: L.map(([k, r]) => ({ k: a.k + k, r: a.r + r })), passos: [`adjetivo em -na: a palavra ${a.k} fica como está`, `junta ${L[0][0]} (${L[0][1].trim()})`] }; }
    if (forma === "pres" || forma === "atr") return { alts: [{ k: a.k, r: a.r }], passos: ["a forma de dicionário, sem mudar nada"] };
    if (forma === "pol") return { alts: [{ k: a.k + "です", r: a.r + " desu" }], passos: ["a forma simples fica como está", "junta です (desu), só para dar polidez"] };
    const L = Z.AJ_FIM.i[forma], b = Z.ajRaiz(a); if (!L || !b) return null;
    return { alts: L.map(([k, r]) => ({ k: b.k + k, r: b.r + r })), passos: [b.ii ? `${a.k} é do tipo いい: nas outras formas volta a ser よい; raiz ${b.k} (${b.r})` : `tira o い: ${a.k} → ${b.k} (${b.r})`, `junta ${L[0][0]} (${L[0][1]})`] }; };
  Z.ajBateUma = (a, forma, f) => { const g = Z.ajRegra(a, forma); if (!g) return false; return g.alts.some((x) => Z.ajNorm(x.r) === Z.ajNorm(f.r) && (x.k === f.k || kana(f.k))); };
  Z.placarAj = (o) => { o = o || {}; const p = { total: 0, bate: 0, foge: [] }; Z.ajs().forEach((a) => Object.keys(a.f).forEach((forma) => a.f[forma].forEach((f) => { p.total++;
    const ok = Z.ajBateUma(a, forma, f); if (ok) p.bate++; else p.foge.push(`${a.k} ${forma}`); }))); return p; };
  /* casas da tabela de um adjetivo: forma da fonte quando há, senão a do site */
  Z.ajCasas = (a) => { const c = {}; Z.AJ_FORMAS.forEach((forma) => { const g = Z.ajRegra(a, forma); if (!g) return; const fs = a.f[forma];
    c[forma] = fs && fs.length ? { k: fs[0].k, r: fs[0].r, fonte: true, onde: fs[0].onde, outras: fs.slice(1) } : { k: g.alts[0].k, r: g.alts[0].r, fonte: false }; }); return c; };
  /* opções erradas: a regra do outro tipo, a raiz sem tirar o い, a terminação de verbo */
  Z.ajErradas = (a, forma) => { const out = [], certas = (Z.ajRegra(a, forma) || { alts: [] }).alts.map((x) => Z.ajNorm(x.r)).concat((a.f[forma] || []).map((x) => Z.ajNorm(x.r)));
    const poe = (k, r) => { if (!certas.includes(Z.ajNorm(r)) && !out.some((x) => x.k === k)) out.push({ k, r }); };
    const outro = Object.assign({}, a, { tipo: a.tipo === "i" ? "na" : "i" }); if (outro.tipo === "i" && !a.k.endsWith("い")) { const L = Z.AJ_FIM.i[forma]; if (L) poe(a.k + L[0][0], a.r + L[0][1]); }
    else { const g = Z.ajRegra(outro, forma); if (g) g.alts.forEach((x) => poe(x.k, x.r)); }
    if (a.tipo === "i") { const L = Z.AJ_FIM.i[forma]; if (L) poe(a.k + L[0][0], a.r + L[0][1]); poe(a.k + "でした", a.r + " deshita"); poe(a.k + "じゃない", a.r + " ja nai"); poe(a.k.slice(0, -1) + "ない", a.r.slice(0, -1) + "nai"); }
    else { poe(a.k + "くない", a.r + "ku nai"); poe(a.k + "かった", a.r + "katta"); poe(a.k + "の", a.r + " no"); poe(a.k + "い", a.r + "i"); }
    return out; };
  Z.ajFrases = () => J().ADJS.frases;

  /* nome: "Todas as formas de um adjetivo" · matéria: Japonês · tema: JG11 */
  SIM.jaAjTabela = (el, F) => { const A = Z.ajs(), FP = J().ADJS.formaPt; let sel = A.findIndex((a) => a.k === "安い"), esconde = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="as" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="esc" aria-pressed="false">esconder e lembrar</button></div><div class="palco" data-v="pal" style="padding:10px;overflow-x:auto"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const a = A[sel], c = Z.ajCasas(a); return { k: a.k, tipo: a.tipo, casas: c, placar: Z.placarAj(), esconde }; };
    const desenha = () => { const a = A[sel], c = Z.ajCasas(a), p = Z.placarAj(), nf = Object.values(c).filter((x) => x.fonte).length;
      q("[data-v=as]").innerHTML = A.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}" lang="ja" style="font-family:${JA}">${y.k}</button>`).join("");
      q("[data-v=pal]").innerHTML = `${jp(a.k, 30)} <i>${a.r}</i> · ${a.pt} · ${Z.AJ_TIPO[a.tipo]}<table class="tb" style="margin:8px auto"><tr><th>forma</th><th>japonês</th><th>leitura</th><th>de onde</th></tr>${Z.AJ_FORMAS.filter((f) => c[f]).map((f) => { const x = c[f];
        return `<tr><td>${FP[f]}</td><td>${esconde ? `<span data-rev style="cursor:pointer;color:var(--ink3)">clique para ver</span><span hidden>${jp(x.k, 18)}</span>` : jp(x.k, 18)}</td><td>${esconde ? "" : `<i>${x.r}</i>`}</td><td><small>${x.fonte ? "fonte" + (x.outras.length ? ` (também ${x.outras.map((o) => o.r).join(", ")})` : "") : "montada pelo site"}</small></td></tr>`; }).join("")}</table>`;
      q("[data-v=lt]").innerHTML = vis("formas da fonte neste adjetivo", nf) + vis("a regra refaz as formas das fontes", `${p.bate} de ${p.total}`);
      q("[data-v=st]").innerHTML = nf ? "As formas marcadas \"fonte\" são as que as fontes escrevem; as outras foram montadas pela regra." : "As fontes não escrevem nenhuma forma deste adjetivo além da de dicionário: todas as outras foram montadas pela regra."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button,[data-rev]"); if (!t) return;
      if (t.dataset.i !== undefined) { sel = +t.dataset.i; desenha(); } else if (t.dataset.a === "esc") { esconde = !esconde; t.setAttribute("aria-pressed", String(esconde)); desenha(); }
      else if (t.hasAttribute("data-rev")) { t.nextElementSibling.hidden = false; t.remove(); } });
    SIM.jaAjTabela._ult = { est, poe: (k) => { const i = A.findIndex((a) => a.k === k); if (i >= 0) { sel = i; desenha(); } } }; desenha(); };

  /* nome: "Em -i, em -na ou atributivo?" · matéria: Japonês · tema: JG11 */
  SIM.jaAjTipo = (el, F) => { const IT = Z.ajs().map((a) => ({ k: a.k, r: a.r, pt: a.pt, tipo: a.tipo })).concat(J().ADJS.attr.map((a) => ({ k: a.k, r: a.r, pt: a.pt, tipo: "attr" })));
    let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0; const OPS = ["i", "na", "attr"];
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="prox">outra palavra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ k: IT[k].k, certa: OPS.indexOf(IT[k].tipo), feito, certas, total, n: IT.length });
    const desenha = (msg) => { const x = IT[k]; q("[data-v=pal]").innerHTML = `${jp(x.k, 36)} <i>${x.r}</i> · "${x.pt}"<br><small>Que tipo de palavra é esta, segundo as fontes?</small>`;
      q("[data-v=ops]").innerHTML = OPS.map((o, i) => `<button class="bt" data-o="${i}"${feito ? " disabled" : ""}>${Z.AJ_TIPO[o]}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras no sorteio", IT.length); q("[data-v=st]").innerHTML = msg || "Dica: olhe o fim da palavra, mas desconfie dos que terminam em な."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * IT.length); } while (n === k && IT.length > 1); k = n; feito = false; desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const x = IT[k], ok = OPS[i] === x.tipo; if (ok) certas++;
      const por = x.tipo === "i" ? "termina em い e flexiona sozinho." : x.tipo === "na" ? `precisa da cópula: ${x.k}だ, ${x.k}な + substantivo.` : "só aparece antes de substantivo; nunca fecha a frase.";
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(x.k)} é ${Z.AJ_TIPO[x.tipo]}: ${por}`); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.o !== undefined) responde(+t.dataset.o); else if (t.dataset.a === "prox") nova(); });
    SIM.jaAjTipo._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Qual é a forma do adjetivo?" · matéria: Japonês · tema: JG11 */
  SIM.jaAjQuiz = (el, F) => { const FP = J().ADJS.formaPt, FS = ["past", "neg", "negpast", "pol", "polpast", "polneg", "atr", "adv"];
    const P = Z.ajs().flatMap((a) => FS.filter((f) => Z.ajRegra(a, f) && Z.ajErradas(a, f).length >= 3 && (f !== "atr" || a.f.atr)).map((f) => ({ a, f })));
    let rnd = Math.random, k = -1, feito = false, certas = 0, total = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ops" style="justify-content:center;flex-wrap:wrap"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="prox">outra pergunta</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const certaDe = (x) => { const c = Z.ajCasas(x.a)[x.f]; return { k: c.k, r: c.r, fonte: c.fonte }; };
    const est = () => { const x = P[k]; return { k: x.a.k, forma: x.f, certa: certaDe(x), ops: ops.map((o) => o.r), feito, certas, total, n: P.length }; };
    const desenha = (msg) => { const x = P[k]; q("[data-v=pal]").innerHTML = `${jp(x.a.k, 34)} <i>${x.a.r}</i> · ${x.a.pt} · ${Z.AJ_TIPO[x.a.tipo]}<br><small>Qual é a forma <b>${FP[x.f]}</b>?</small>`;
      q("[data-v=ops]").innerHTML = ops.map((o, i) => `<button class="bt" data-o="${i}"${feito ? " disabled" : ""}>${jp(o.k, 18)} <i>${o.r}</i></button>`).join("");
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("perguntas possíveis", P.length); q("[data-v=st]").innerHTML = msg || "As opções erradas misturam as regras dos dois tipos."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k && P.length > 1); k = n; feito = false; const x = P[k], c = certaDe(x);
      ops = emb([{ k: c.k, r: c.r, ok: true }].concat(emb(Z.ajErradas(x.a, x.f), rnd).slice(0, 3)), rnd); desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const x = P[k], c = certaDe(x), ok = !!ops[i].ok; if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(c.k)} <i>${c.r}</i> (${c.fonte ? "forma da fonte" : "montada pelo site"}). ${Z.ajRegra(x.a, x.f).passos.join("; ")}.`); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.o !== undefined) responde(+t.dataset.o); else if (t.dataset.a === "prox") nova(); });
    SIM.jaAjQuiz._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
