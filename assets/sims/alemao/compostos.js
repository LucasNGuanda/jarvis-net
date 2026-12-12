/* Alemão DL06 · palavras compostas: como desmontar.
   Nada de memória. O corte de cada palavra é o que a ETIMOLOGIA do verbete do Wiktionary em inglês escreve ("Haus + Tür",
   "Arbeit + -s- + Zeit"): SIM.DE.CPS.etim, GERADO por tools/alemao/gera-alemao.py. O site nunca corta por conta própria nos dados.
   Gênero, plural e sentido de cada composto e de cada parte: tabelas dos verbetes (bancos de substantivos; NOMC = compostos só
   deste tema, lista CP_PT; NOMP e CPS.partes = partes só deste tema, lista CPP_PT). As frases de regra são da Wikipedia em inglês
   ("German nouns": notas cp_*).
   O que o site calcula, e diz na tela que é conta dele:
   - "como colou" (Z.cpCola): comparação de LETRAS entre a primeira parte do dicionário e o começo do composto (inteira; com uma
     ligação s, es, n, en, er, e; com letra perdida; com trema). O dicionário às vezes escreve a ligação no corte e às vezes não.
   - o cortador (Z.cpCorta): tenta todos os cortes em que o fim é um substantivo do banco e o começo é palavra do banco, com ou sem
     ligação. É regra do site, e por isso é MEDIDA contra os cortes do dicionário (Z.placarCpCorta), na hora.
   Medidas da fonte, calculadas na hora: o gênero do composto é o da última parte (Z.placarCpGenero); as terminações que a fonte
   liga ao "s" de ligação (Z.placarCpS; a lista de terminações é lida da própria frase da fonte). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.de, DE = () => SIM.DE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const emb = (lista, r) => { const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 38px/1.2 Inter,system-ui,sans-serif", GEN = { m: "masculino", f: "feminino", n: "neutro" }, ART = { m: "der", f: "die", n: "das" };
  const curto = (pt) => pt.split(/[,;(]/)[0].trim(), mai = (s) => s[0].toUpperCase() + s.slice(1), semTrema = (s) => s.replace(/\u00e4/g, "a").replace(/\u00f6/g, "o").replace(/\u00fc/g, "u");
  const nomeMapa = (c) => (c.length <= 19 ? c : c.slice(0, 19).replace(/\s+\S*$/, "").replace(/\s+d[eao]s?$/, "") + "…");
  const BANCOS = /^(PAL|NOM\d*|NOML|NOMC|NOMP)$/, FUG = ["s", "es", "n", "en", "er", "e"];

  /* ---------- núcleo ---------- */
  Z.CP_FUG = FUG; Z.CP_TIPOS = { inteira: "as partes inteiras, coladas", fuga: "com um elemento de ligação", perde: "a primeira parte perde letra", outra: "as letras não fecham com o corte" };
  Z.cpTipo = (p) => (/^-.+-$/.test(p) ? "fuga" : /-$/.test(p) ? "pre" : /^-/.test(p) ? "suf" : "pal");
  Z.cpTipoNome = { pal: "palavra", pre: "prefixo", suf: "sufixo", fuga: "elemento de ligação" };
  // um substantivo, em qualquer banco do site (com gênero m, f ou n)
  Z.cpNome = (w) => { const K = DE(); for (const k of Object.keys(K)) if (BANCOS.test(k) && K[k][w] && K[k][w].g && "mfn".includes(K[k][w].g) && (!K[k][w].cl || K[k][w].cl === "substantivo")) return K[k][w]; return null; };
  // o que o site sabe de uma parte do corte (na forma em que o dicionário a escreve)
  Z.cpParte = (p) => { const t = Z.cpTipo(p); if (t !== "pal") return { w: p, tipo: t, cl: Z.cpTipoNome[t], pt: "" };
    const n = Z.cpNome(p); if (n) return { w: p, tipo: t, cl: "substantivo", g: n.g, pt: n.pt, pl: n.pl || [] };
    const r = (Z.leIndice().get(p) || []).find((y) => y.lema === p); if (r) return { w: p, tipo: t, cl: r.cl, pt: r.pt };
    const m = ((DE().CPS || {}).partes || {})[p]; if (m) return { w: p, tipo: t, cl: m.cl, pt: m.pt };
    const N = Z.cpNome(mai(p)); if (N && p !== mai(p)) return { w: mai(p), tipo: t, cl: "substantivo", g: N.g, pt: N.pt, pl: N.pl || [], minus: true };
    return { w: p, tipo: t, cl: "", pt: "" }; };
  let _lista = null;
  // os substantivos compostos: o corte do dicionário começa e termina em PALAVRA (duas palavras, ou duas com um elemento de ligação no meio)
  Z.cpLista = () => { if (_lista) return _lista; const E = (DE().CPS || {}).etim || {};
    _lista = Object.keys(E).map((w) => { const n = Z.cpNome(w), q = E[w].partes, t = q.map(Z.cpTipo); if (!n || t[0] !== "pal" || t[t.length - 1] !== "pal" || (q.length === 3 && t[1] !== "fuga") || q.length > 3) return null;
      return { w, g: n.g, pt: n.pt, pl: n.pl || [], en: n.en || "", partes: q, et: E[w].et, a: q[0], b: q[q.length - 1], fugaDic: q.length === 3 ? q[1].replace(/-/g, "") : "" }; }).filter(Boolean).sort((x, y) => Z.chaveOrdem(x.w) < Z.chaveOrdem(y.w) ? -1 : 1);
    return _lista; };
  Z.cpZera = () => { _lista = null; };
  Z.cp = (w) => Z.cpLista().find((x) => x.w === w) || null;
  Z.cpEtim = (w) => ((DE().CPS || {}).etim || {})[w] || null;
  // o corte do dicionário, continuado dentro de cada parte enquanto o dicionário cortar
  Z.cpArvore = (w, n = 0) => { const e = Z.cpEtim(w); if (!e || n > 3) return w; return (n ? "(" : "") + e.partes.map((p) => (Z.cpTipo(p) === "pal" ? Z.cpArvore(p, n + 1) : p)).join(" + ") + (n ? ")" : ""); };
  // os derivados (palavra + sufixo, prefixo + palavra): servem de contraste, não são compostos
  Z.cpDerivados = () => { const E = (DE().CPS || {}).etim || {}; return Object.keys(E).filter((w) => Z.cpNome(w) && E[w].partes.length === 2 && Z.cpTipo(E[w].partes[0]) === "pal" && Z.cpTipo(E[w].partes[1]) === "suf").map((w) => ({ w, g: Z.cpNome(w).g, pt: Z.cpNome(w).pt, partes: E[w].partes })); };
  // como as partes colaram: conta de letras do site
  Z.cpCola = (x) => { const lw = x.w.toLowerCase(), la = x.a.toLowerCase(), lb = x.b.toLowerCase(); let k = lb.length; while (k >= 3 && !lw.endsWith(lb.slice(0, k))) k--;
    const nada = { tipo: "outra", cabeca: x.w, cauda: "", fuga: "", perdeu: "", trema: false, ultPerdeu: "", escrita: !x.fugaDic };
    if (k < 3) return nada; const head = lw.slice(0, lw.length - k), fs = ["", ...(x.fugaDic ? [x.fugaDic] : []), ...FUG.filter((f) => f !== x.fugaDic)];
    let ac = null; const tenta = (cond) => { if (ac) return; for (const f of fs) { if (!head.endsWith(f) || head.length - f.length < 2) continue; const base = head.slice(0, head.length - f.length), r = cond(base); if (r) { ac = { fuga: f, base, ...r }; return; } } };
    tenta((b) => b === la && { perdeu: "", trema: false }); tenta((b) => b !== la && semTrema(b) === la && { perdeu: "", trema: true });
    tenta((b) => b.length >= 3 && la.startsWith(b) && la.length - b.length <= 2 && { perdeu: la.slice(b.length), trema: false });
    if (!ac) return nada;
    return { tipo: ac.fuga ? "fuga" : ac.perdeu ? "perde" : "inteira", cabeca: x.w.slice(0, head.length), cauda: x.w.slice(head.length), base: x.w.slice(0, ac.base.length), fuga: ac.fuga, perdeu: ac.perdeu, trema: ac.trema, ultPerdeu: lb.slice(k), escrita: ac.fuga === x.fugaDic }; };
  Z.cpColaTxt = (x) => { const c = Z.cpCola(x); if (c.tipo === "outra") return "as letras do composto não fecham com as partes do corte"; const t = [];
    t.push(c.fuga ? `ligação -${c.fuga}-` : "sem ligação"); if (c.perdeu) t.push(`a primeira parte perde -${c.perdeu}`); if (c.trema) t.push("a primeira parte ganha trema"); if (c.ultPerdeu) t.push(`a última parte perde -${c.ultPerdeu}`); return t.join("; "); };
  Z.placarCpCola = () => { const L = Z.cpLista(), P = { n: L.length, inteira: 0, fuga: 0, perde: 0, outra: 0, porFuga: {}, naoEscrita: [], trema: [], outras: [], ultMuda: [] };
    L.forEach((x) => { const c = Z.cpCola(x); P[c.tipo]++; if (c.tipo === "outra") P.outras.push(x.w); if (c.fuga) { P.porFuga[c.fuga] = (P.porFuga[c.fuga] || 0) + 1; if (!c.escrita) P.naoEscrita.push(x.w); } if (c.trema) P.trema.push(x.w); if (c.ultPerdeu) P.ultMuda.push(x.w); });
    P.escrita = P.fuga - P.naoEscrita.length; return P; };
  // a regra da fonte: o composto tem o gênero da última parte
  Z.cpOutra = (p) => ((DE().CPS || {}).outra || {})[p] || null;
  Z.cpGeneroOk = (x) => { const n = Z.cpNome(mai(x.b)), o = Z.cpOutra(mai(x.b)); return !n ? null : n.g === x.g ? "ok" : o && o.g === x.g ? "outra" : "falha"; };
  Z.placarCpGenero = () => { const L = Z.cpLista(), com = L.filter((x) => Z.cpGeneroOk(x)), certas = com.filter((x) => Z.cpGeneroOk(x) !== "falha");
    return { n: com.length, ok: certas.length, outra: com.filter((x) => Z.cpGeneroOk(x) === "outra").map((x) => x.w), falhas: com.filter((x) => !certas.includes(x)).map((x) => ({ w: x.w, g: x.g, b: mai(x.b), gb: Z.cpNome(mai(x.b)).g })), fora: L.filter((x) => !com.includes(x)).map((x) => x.w) }; };
  // o plural do composto termina no plural da última parte? (conta do site, nas tabelas do dicionário)
  Z.cpPluralOk = (x) => { const b = Z.cpNome(mai(x.b)); if (!b || !(x.pl || []).length || !(b.pl || []).length) return null; return x.pl.some((P) => b.pl.some((q) => P.toLowerCase().endsWith(q.toLowerCase()))); };
  Z.placarCpPlural = () => { const L = Z.cpLista().filter((x) => Z.cpNome(mai(x.b))), com = L.filter((x) => Z.cpPluralOk(x) !== null); return { n: com.length, ok: com.filter(Z.cpPluralOk).length, falhas: com.filter((x) => !Z.cpPluralOk(x)).map((x) => x.w), semPl: L.filter((x) => !(x.pl || []).length).map((x) => x.w) }; };
  // as terminações que a frase da fonte liga ao "s": lidas da própria frase (antes de "mostly do take")
  Z.cpSufS = () => { const t = ((DE().NOTAS || {}).cp_fugen_suf || "").split("mostly do take")[0]; return (t.match(/-([a-z\u00e4\u00f6\u00fc]+)/g) || []).map((s) => s.slice(1)).filter((s) => s !== "en"); };
  Z.placarCpS = () => { const S = Z.cpSufS(), L = Z.cpLista().filter((x) => Z.cpCola(x).tipo !== "outra" && Z.cpNome(x.a)), suf = (x) => S.find((s) => x.a.toLowerCase().endsWith(s)), temS = (x) => Z.cpCola(x).fuga === "s";
    const A = L.filter(suf), B = L.filter((x) => !suf(x) && Z.cpNome(x.a).g === "f");
    return { suf: S, comSuf: A.length, comSufS: A.filter(temS).length, semS: A.filter((x) => !temS(x)).map((x) => x.w), fem: B.length, femSemS: B.filter((x) => !temS(x)).length, femComS: B.filter(temS).map((x) => x.w), outrosS: L.filter((x) => temS(x) && !suf(x)).map((x) => x.w) }; };
  // o cortador do site: fim = substantivo do banco; começo = palavra do banco, inteira, com ligação ou com -e / -en a menos
  const lema = (s) => { if (Z.cpNome(s)) return true; if ((Z.leIndice().get(s) || []).some((y) => y.lema === s)) return true; return !!(((DE().CPS || {}).partes || {})[s]); };
  Z.cpCorta = (w) => { const out = [], visto = new Set(); if (!w || w.length < 5) return out;
    for (let i = 2; i <= w.length - 3; i++) { const B = mai(w.slice(i)); if (!Z.cpNome(B)) continue; const h = w.slice(0, i);
      const tenta = (base, f, falta) => { if (base.length < 2) return; for (const c of [mai(base), base[0].toLowerCase() + base.slice(1)]) if (lema(c)) { const k = c + "|" + f + "|" + B; if (!visto.has(k)) { visto.add(k); out.push({ partes: f ? [c, "-" + f + "-", B] : [c, B], a: c, b: B, fuga: f, falta }); } return; } };
      tenta(h, "", ""); FUG.forEach((f) => { if (h.endsWith(f)) tenta(h.slice(0, h.length - f.length), f, ""); }); ["e", "en"].forEach((e) => tenta(h + e, "", e)); }
    return out; };
  Z.cpBate = (x, c) => c.a.toLowerCase() === x.a.toLowerCase() && c.b.toLowerCase() === x.b.toLowerCase();
  Z.placarCpCorta = () => { const L = Z.cpLista(), P = { n: L.length, acha: 0, so: 0, varios: [], nenhum: [], outro: [] };
    L.forEach((x) => { const C = Z.cpCorta(x.w), ok = C.some((c) => Z.cpBate(x, c)); if (ok) { P.acha++; if (C.length === 1) P.so++; else P.varios.push(x.w); } else if (!C.length) P.nenhum.push(x.w); else P.outro.push(x.w); }); return P; };
  // famílias: a mesma palavra em vários compostos
  Z.cpFamilias = (min = 3) => { const M = new Map(); Z.cpLista().forEach((x) => [mai(x.a), mai(x.b)].forEach((p, i) => { if (i === 1 && mai(x.a) === mai(x.b)) return; if (!M.has(p)) M.set(p, []); M.get(p).push(x); }));
    return [...M.entries()].filter(([p, v]) => v.filter((x) => x.w.length <= 16).length >= min && (Z.cpNome(p) || Z.cpParte(p.toLowerCase()).pt)).map(([p, v]) => ({ p, pt: (Z.cpNome(p) || Z.cpParte(p.toLowerCase())).pt, itens: v })).sort((a, b) => b.itens.length - a.itens.length || (a.p < b.p ? -1 : 1)); };
  Z.cpMapa = (fam, pag = 0) => { const I = fam.itens.filter((x) => x.w.length <= 16), P = I.slice(pag * 8, pag * 8 + 8);
    return { centro: fam.p, sub: curto(fam.pt), ramos: P.map((x) => ({ nome: nomeMapa(curto(x.pt)), sub: GEN[x.g], folhas: [{ rot: "", forma: (ART[x.g] + " " + x.w).length <= 15 ? ART[x.g] + " " + x.w : x.w }] })), paginas: Math.max(1, Math.ceil(I.length / 8)) }; };
  // a palavra em blocos coloridos: primeira parte, ligação, última parte
  Z.cpBlocos = (x, tam = 34, o = {}) => { const c = Z.cpCola(x), cx = (t, cor, rot) => `<span style="display:inline-block;text-align:center;margin:0 3px;vertical-align:top"><span lang="de" style="display:block;padding:4px 10px;border-radius:10px;border:2px solid ${cor};font:700 ${tam}px/1.2 Inter,system-ui,sans-serif">${esc(t)}</span>${o.semRot ? "" : `<small style="display:block;margin-top:3px;font-size:12px;color:var(--ink3)">${rot}</small>`}</span>`;
    if (c.tipo === "outra") return cx(x.w, "var(--line)", "inteira");
    return cx(c.base, "var(--materia)", "1ª parte") + (c.fuga ? cx(c.fuga, "var(--acc)", "ligação") : "") + cx(c.cauda, "var(--ok)", "última parte"); };
  const parteTxt = (p) => { const q = Z.cpParte(p); return q.tipo !== "pal" ? `${p}: ${q.cl}` : q.pt ? `${q.cl === "substantivo" ? ART[q.g] + " " : ""}${q.w} (${q.cl}): ${q.pt}` : `${p}: fora das listas do site`; };
  Z.cpParteTxt = parteTxt;
  const sel = (L, rot) => `<select data-v="sel" class="bt peq" lang="de" aria-label="${rot}" style="font-size:15px;padding:5px 8px;max-width:260px">${L.map((x) => `<option value="${esc(x.w)}">${esc(x.w)}</option>`).join("")}</select>`;

  /* ---------- laboratórios ---------- */
  /* nome: "Desmontar: o corte do dicionário, parte por parte" · matéria: Alemão · tema: DL06 */
  SIM.deCpDesmonta = (el, F) => { const L = Z.cpLista(); let r = rng(1), x = L[0];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sel(L, "composto")}<button class="bt peq" data-v="prox">outra</button><button class="bt peq" data-v="ouvir">ouvir</button></div><div data-v="semvoz" style="font-size:12.5px;color:var(--warn);min-height:16px"></div></div></div><div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const poe = (w) => { x = Z.cp(w) || x; desenha(); }, prox = () => { x = L[Math.floor(r() * L.length)]; desenha(); };
    const desenha = () => { const c = Z.cpCola(x), nb = Z.cpNome(mai(x.b)); q("[data-v=sel]").value = x.w;
      q("[data-v=pal]").innerHTML = `<div>${Z.cpBlocos(x)}</div><div style="margin-top:12px;font:600 19px/1.3 Inter,system-ui,sans-serif">${esc(ART[x.g])} ${esc(x.w)}: ${esc(x.pt)}</div><div style="max-width:640px;margin:10px auto 0;text-align:left;font-size:14.5px;color:var(--ink2)">${x.partes.map((p) => `<div lang="de">${esc(parteTxt(p))}</div>`).join("")}</div>`;
      q("[data-v=lt]").innerHTML = vis("corte do dicionário", `<span lang="de">${esc(x.partes.join(" + "))}</span>`) + vis("gênero", GEN[x.g]) + vis("gênero da última parte", nb ? GEN[nb.g] : "não é substantivo do banco") + vis("plural", `<span lang="de">${esc(x.pl.join(", ") || "sem plural no verbete")}</span>`);
      q("[data-v=st]").textContent = `Como colou (conta de letras do site): ${Z.cpColaTxt(x)}.${c.fuga && !c.escrita ? " Neste verbete o dicionário não escreve a ligação no corte; ela aparece comparando as letras." : ""} Etimologia do verbete: "${x.et.replace(/‎/g, "")}". Fonte: Wiktionary em inglês.`; };
    q("[data-v=sel]").addEventListener("change", (ev) => poe(ev.target.value)); q("[data-v=prox]").addEventListener("click", prox); if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => x.w);
    SIM.deCpDesmonta._ult = { poe, prox, semente: (n) => { r = rng(n); prox(); }, lista: () => L, est: () => ({ w: x.w, partes: x.partes.slice(), cola: Z.cpCola(x), pal: q("[data-v=pal]").textContent, lt: q("[data-v=lt]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "O cortador do site contra o dicionário" · matéria: Alemão · tema: DL06 */
  SIM.deCpCortador = (el, F) => { const L = Z.cpLista(); let w = L[0].w;
    el.insertAdjacentHTML("beforeend", `<div class="bts" style="justify-content:center">${sel(L, "composto do banco")}<input type="text" data-v="inp" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="digite uma palavra alemã" placeholder="ou digite uma palavra" style="font-size:18px;padding:6px 10px;width:300px"><button class="bt peq" data-v="vai">cortar</button></div><div data-v="tec" style="display:flex;justify-content:center"></div><div class="palco" data-v="pal" style="padding:14px 12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=inp]"); if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), inp); }
    const poe = (v) => { w = String(v || "").trim().replace(/[^A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df-]/g, "").slice(0, 40) || w; desenha(); };
    const desenha = () => { const C = Z.cpCorta(w), x = Z.cp(w), P = Z.placarCpCorta(), pal = q("[data-v=pal]"); pal.textContent = "";
      const h = document.createElement("div"); h.lang = "de"; h.style.cssText = "text-align:center;" + GRANDE; h.textContent = w; pal.appendChild(h);
      const ul = document.createElement("div"); ul.style.cssText = "max-width:660px;margin:12px auto 0;font-size:15px"; pal.appendChild(ul);
      const linha = (t, cor) => { const d = document.createElement("div"); d.style.cssText = `padding:6px 10px;margin:5px 0;border-radius:8px;border:1px solid ${cor || "var(--line)"};background:var(--card2)`; d.textContent = t; ul.appendChild(d); };
      if (!C.length) linha("O cortador não achou nenhum corte em duas palavras do banco do site."); C.forEach((c) => linha(`cortador: ${c.partes.join(" + ")}${c.falta ? " (a primeira parte perde -" + c.falta + ")" : ""} · ${Z.cpParte(c.a).pt || "?"} + ${Z.cpNome(c.b).pt}${x ? (Z.cpBate(x, c) ? " · igual ao dicionário" : " · diferente do dicionário") : ""}`, x && Z.cpBate(x, c) ? "var(--ok)" : ""));
      if (x) linha(`dicionário: ${x.partes.join(" + ")} · ${x.pt}`, "var(--materia)");
      q("[data-v=sel]").value = x ? w : q("[data-v=sel]").value;
      q("[data-v=lt]").innerHTML = vis("cortes achados", C.length) + vis("no banco de compostos", x ? "sim" : "não") + vis("placar do cortador", `${P.acha} de ${P.n}`) + vis("um corte só, e certo", P.so);
      q("[data-v=st]").textContent = (x ? "" : "Esta palavra não está no banco de compostos: o site mostra os cortes possíveis com as palavras que conhece e não afirma qual é o certo. ") + `O cortador é regra do site (fim = substantivo do banco; começo = palavra do banco, com ou sem ligação). Medido agora nos ${P.n} compostos do banco: acha o corte do dicionário em ${P.acha}; em ${P.so} ele é o único corte; em ${P.varios.length} há mais de um; em ${P.outro.length} só acha outro corte; em ${P.nenhum.length} não acha nenhum.`; };
    q("[data-v=sel]").addEventListener("change", (ev) => { inp.value = ""; poe(ev.target.value); }); q("[data-v=vai]").addEventListener("click", () => poe(inp.value)); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); poe(inp.value); } });
    SIM.deCpCortador._ult = { poe, digita: (s) => { inp.value = s; poe(s); }, est: () => ({ w, cortes: Z.cpCorta(w).map((c) => c.partes.join("+")), pal: q("[data-v=pal]").textContent, html: q("[data-v=pal]").innerHTML, lt: q("[data-v=lt]").textContent, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Onde corta? Clique na primeira letra da última parte" · matéria: Alemão · tema: DL06 */
  SIM.deCpOnde = (el, F) => { const L = Z.cpLista().filter((x) => Z.cpCola(x).tipo !== "outra"); let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 6px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.cpCola(x).cabeca.length;
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); res = null; desenha(); };
    const clica = (i) => { if (res !== null || i < 1) return; res = i; feitos++; if (i === alvo()) certos++; desenha(); };
    const desenha = () => { const a = alvo(), t = Math.max(17, Math.min(30, Math.floor(700 / x.w.length)));
      q("[data-v=pal]").innerHTML = `<div style="display:flex;justify-content:center;flex-wrap:nowrap;gap:2px">${x.w.split("").map((ch, i) => `<button type="button" data-i="${i}" lang="de" ${res !== null || i === 0 ? "disabled" : ""} style="min-width:${t}px;padding:6px 2px;border-radius:6px;cursor:${res === null && i ? "pointer" : "default"};font:700 ${t}px Inter,system-ui,sans-serif;color:var(--ink);background:${res !== null && i >= a ? "color-mix(in srgb,var(--ok) 18%,var(--card2))" : "var(--card2)"};border:2px solid ${res !== null && i === a ? "var(--ok)" : res !== null && i === res ? "var(--bad, #e06666)" : "var(--line)"}">${esc(ch)}</button>`).join("")}</div><div style="font-size:15px;color:var(--ink2);margin-top:10px">${esc(x.pt)}</div>`;
      q("[data-v=pal]").querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.i)));
      q("[data-v=lt]").innerHTML = vis("resultado", res === null ? "?" : res === a ? "certo" : "ainda não") + vis("corte do dicionário", res === null ? "?" : `<span lang="de">${esc(x.partes.join(" + "))}</span>`) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = res === null ? "A última parte diz o que a coisa é. Clique na letra em que ela começa." : `${x.w} = ${x.partes.join(" + ")}: ${Z.cpColaTxt(x)}. ${x.partes.map(parteTxt).join("; ")}.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCpOnde._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, clica, prox, poe: (w) => { x = L.find((y) => y.w === w) || x; res = null; desenha(); }, lista: () => L, est: () => ({ w: x.w, alvo: alvo(), res, certos, feitos, letras: el.querySelectorAll("[data-i]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; prox(); };

  /* nome: "der, die ou das? A última parte manda" · matéria: Alemão · tema: DL06 */
  SIM.deCpGenero = (el, F) => { const L = Z.cpLista().filter((x) => Z.cpNome(mai(x.b))); let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div><div class="bts" style="justify-content:center">${["m", "f", "n"].map((g) => `<button class="bt" lang="de" data-g="${g}">${ART[g]}</button>`).join("")}<button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), A = () => Z.cpParte(x.a), B = () => Z.cpNome(mai(x.b)), artA = () => (A().cl === "substantivo" ? ART[A().g] + " " : "");
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); res = null; desenha(); };
    const responde = (g) => { if (res !== null) return; res = g; feitos++; if (g === x.g) certos++; desenha(); };
    const desenha = () => { const t = Math.min(34, Math.floor(1150 / (x.w.length + x.a.length + x.b.length + 14)));
      q("[data-v=pal]").innerHTML = `<div lang="de" style="font:700 ${t}px/1.3 Inter,system-ui,sans-serif">${artA()}${esc(x.a)} + ${ART[B().g]} ${esc(mai(x.b))} = ${res === null ? "___" : ART[x.g]} ${esc(x.w)}</div><div style="font-size:15px;color:var(--ink2);margin-top:8px">${esc(curto(A().pt) || "?")} + ${esc(curto(B().pt))} = ${esc(x.pt)}</div>`;
      el.querySelectorAll("[data-g]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res === null ? "" : b.dataset.g === x.g ? "var(--ok)" : b.dataset.g === res ? "var(--bad, #e06666)" : ""; });
      q("[data-v=lt]").innerHTML = vis("resultado", res === null ? "?" : res === x.g ? "certo" : "ainda não") + vis("última parte", `<span lang="de">${ART[B().g]} ${esc(mai(x.b))}</span>`) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = res === null ? "Escolha o artigo do composto. O artigo de cada parte que é substantivo está na tela." : B().g === x.g ? `${ART[x.g]} ${x.w}: ${GEN[x.g]}, como ${ART[B().g]} ${mai(x.b)}. A primeira parte (${artA()}${x.a}) não conta.` : Z.cpGeneroOk(x) === "outra" ? `${ART[x.g]} ${x.w} é ${GEN[x.g]}. O verbete de ${mai(x.b)} tem duas entradas: a do banco do site é ${GEN[B().g]} (${B().pt}); a outra é ${GEN[Z.cpOutra(mai(x.b)).g]} (${Z.cpOutra(mai(x.b)).pt}), e é ela que entra neste composto.` : `${ART[x.g]} ${x.w} é ${GEN[x.g]}, e a parte que o dicionário escreve no corte, ${ART[B().g]} ${mai(x.b)}, é ${GEN[B().g]}: aqui a regra não fecha com o corte do verbete.`; };
    el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.g))); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCpGenero._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, responde, prox, poe: (w) => { x = L.find((y) => y.w === w) || x; res = null; desenha(); }, lista: () => L, est: () => ({ w: x.w, g: x.g, gb: B().g, res, certos, feitos, pal: q("[data-v=pal]").textContent, st: q("[data-v=st]").textContent }) }; prox(); };

  /* nome: "Monte o composto: escreva a palavra inteira (a maiúscula conta)" · matéria: Alemão · tema: DL06 */
  SIM.deCpMonta = (el, F) => { const L = Z.cpLista().filter((x) => Z.cpCola(x).tipo !== "outra" && Z.cpParte(x.a).pt && Z.cpParte(x.b).pt); let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0, dica = false;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div>
      <div class="bts" style="justify-content:center"><input type="text" data-v="inp" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="escreva o composto" placeholder="o composto" style="font-size:20px;padding:6px 10px;width:340px"><button class="bt peq" data-v="conf">conferir</button></div>
      <div class="bts" style="justify-content:center"><button class="bt peq" data-v="dica">dica: a ligação</button><button class="bt peq" data-v="prox">outra</button></div><div data-v="tec" style="display:flex;justify-content:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=inp]"); if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), inp); }
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); res = null; dica = false; inp.value = ""; desenha(); };
    const confere = () => { const v = inp.value.trim(); if (!v || res !== null) return; res = v === x.w; feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const A = Z.cpParte(x.a), B = Z.cpParte(x.b);
      q("[data-v=pal]").innerHTML = `<div lang="de" style="font:700 30px/1.3 Inter,system-ui,sans-serif">${esc(A.w)} + ${esc(B.w)}</div><div style="font-size:15px;color:var(--ink2);margin-top:6px">${esc(curto(A.pt))} + ${esc(curto(B.pt))}</div><div style="font:600 20px/1.3 Inter,system-ui,sans-serif;margin-top:12px">= ${esc(x.pt)}</div>${dica ? `<div style="font-size:14px;color:var(--ink2);margin-top:8px">${esc(Z.cpColaTxt(x))}</div>` : ""}`;
      inp.style.borderColor = res === null ? "" : res ? "var(--ok)" : "var(--bad, #e06666)";
      q("[data-v=lt]").innerHTML = vis("resultado", res === null ? "?" : res ? "certo" : "ainda não") + vis("no dicionário", res === null ? "?" : `<span lang="de">${ART[x.g]} ${esc(x.w)}</span>`) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = res === null ? "Escreva uma palavra só, com maiúscula no começo. Entre as partes pode haver uma ligação (s, es, n, en, er, e), e a primeira parte pode perder letra: isso não se deduz, vem do dicionário. A dica mostra como colou." : res ? `Certo: ${ART[x.g]} ${x.w} (${Z.cpColaTxt(x)}).` : `Você escreveu "${inp.value}"; o dicionário dá ${ART[x.g]} ${x.w} (${Z.cpColaTxt(x)}).`; };
    q("[data-v=dica]").addEventListener("click", () => { dica = true; desenha(); }); q("[data-v=prox]").addEventListener("click", prox); q("[data-v=conf]").addEventListener("click", confere); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } });
    SIM.deCpMonta._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, digita: (s) => { inp.value = s; }, confere, prox, poe: (w) => { x = L.find((y) => y.w === w) || x; res = null; dica = false; inp.value = ""; desenha(); }, lista: () => L, est: () => ({ w: x.w, res, certos, feitos, pal: q("[data-v=pal]").textContent, st: q("[data-v=st]").textContent }) }; prox(); };

  /* nome: "O que fica entre as partes? A ligação, composto por composto" · matéria: Alemão · tema: DL06 */
  SIM.deCpLiga = (el, F) => { const L = Z.cpLista().filter((x) => { const c = Z.cpCola(x); return c.tipo !== "outra" && !c.trema && !c.ultPerdeu && !(c.fuga && c.perdeu); }), OPS = [["", "nada"], ...FUG.map((f) => [f, "-" + f + "-"]), ["perde", "perde letra"]]; let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div><div class="bts" style="justify-content:center">${OPS.map(([k, t]) => `<button class="bt" data-k="${k}">${t}</button>`).join("")}<button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => { const c = Z.cpCola(x); return c.fuga || (c.perdeu ? "perde" : ""); };
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); res = null; desenha(); };
    const responde = (k) => { if (res !== null) return; res = k; feitos++; if (k === certa()) certos++; desenha(); };
    const desenha = () => { const A = Z.cpParte(x.a), B = Z.cpParte(x.b), P = Z.placarCpCola();
      q("[data-v=pal]").innerHTML = `<div lang="de" style="font:700 30px/1.3 Inter,system-ui,sans-serif">${esc(A.w)} + ${esc(B.w)}</div><div style="font-size:15px;color:var(--ink2);margin-top:6px">${esc(x.pt)}</div><div style="margin-top:12px;min-height:74px">${res === null ? `<span style="${GRANDE};color:var(--ink3)">?</span>` : Z.cpBlocos(x, 30)}</div>`;
      el.querySelectorAll("[data-k]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res === null ? "" : b.dataset.k === certa() ? "var(--ok)" : b.dataset.k === res ? "var(--bad, #e06666)" : ""; });
      q("[data-v=lt]").innerHTML = vis("resultado", res === null ? "?" : res === certa() ? "certo" : "ainda não") + vis("no banco", `${P.inteira} sem nada · ${P.fuga} com ligação · ${P.perde} perdem letra`) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = res === null ? "As duas partes do corte do dicionário estão na tela. O que aparece entre elas no composto?" : `${x.w}: ${Z.cpColaTxt(x)}. A fonte avisa que o "s" de ligação não se deduz de regra gramatical; o que o site mostra é a conta de letras, composto por composto.`; };
    el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.k))); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCpLiga._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, responde, prox, certa, poe: (w) => { x = L.find((y) => y.w === w) || x; res = null; desenha(); }, lista: () => L, est: () => ({ w: x.w, certa: certa(), res, certos, feitos, pal: q("[data-v=pal]").textContent, st: q("[data-v=st]").textContent }) }; prox(); };

  /* nome: "Mapa mental: a mesma palavra em vários compostos" · matéria: Alemão · tema: DL06 */
  SIM.deCpFamilia = (el, F) => { const G = Z.cpFamilias(3); let g = G[0], pag = 0, ver = true, visto = [];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts"><select data-v="g" class="bt peq" lang="de" aria-label="palavra" style="font-size:15px;padding:5px 8px">${G.map((x) => `<option value="${esc(x.p)}">${esc(x.p)} (${x.itens.length})</option>`).join("")}</select><button class="bt peq" data-v="pag">próximas palavras</button><button class="bt peq" data-v="esc">esconder e lembrar</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0;overflow-x:auto"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), mapa = () => Z.cpMapa(g, pag), nf = () => mapa().ramos.length;
    const poe = (p, pp = 0) => { g = G.find((x) => x.p === p) || g; pag = pp; visto = Array(nf()).fill(ver); desenha(); }, esconde = () => { ver = !ver; visto = Array(nf()).fill(ver); desenha(); }, revela = (i) => { visto[i] = true; desenha(); };
    const desenha = () => { const m = mapa(); q("[data-v=g]").value = g.p; q("[data-v=esc]").textContent = ver ? "esconder e lembrar" : "mostrar tudo"; q("[data-v=pal]").innerHTML = SIM.ruMapaSvg(m, visto).svg;
      q("[data-v=pal]").querySelectorAll("[data-folha]").forEach((y) => y.addEventListener("click", () => revela(+y.dataset.folha)));
      q("[data-v=st]").textContent = `${g.p} (${curto(g.pt)}) aparece em ${g.itens.length} compostos do banco: ${g.itens.map((y) => y.w).join(", ")}. ${ver ? "Cada ramo é o sentido; a folha é o composto." : "Diga o composto de cada sentido e clique no ponto de interrogação para conferir."} Cortes e sentidos: Wiktionary em inglês; o agrupamento por palavra é do site.`; };
    q("[data-v=g]").addEventListener("change", (ev) => poe(ev.target.value, 0)); q("[data-v=pag]").addEventListener("click", () => poe(g.p, (pag + 1) % mapa().paginas)); q("[data-v=esc]").addEventListener("click", esconde);
    SIM.deCpFamilia._ult = { poe, esconde, revela, familias: () => G, est: () => ({ p: g.p, pag, mapa: mapa(), folhas: nf(), vistas: visto.filter(Boolean).length, escondido: !ver, st: q("[data-v=st]").textContent }) }; poe(g.p, 0); };
})();
