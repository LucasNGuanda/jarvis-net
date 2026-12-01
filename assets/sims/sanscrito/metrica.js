/* Sânscrito · métrica: o śloka (SG15).
   Dados: SIM.SA.METRO (GERADO por tools/sanscrito/gera-sanscrito.py): os dois versos de exemplo da Wikipedia em inglês, "Shloka", com a escansão que a fonte
   marca (Bhagavad Gita I.1 e a abertura do Harṣacarita), os 8 gaṇas e a tabela dos sete metros de "Sanskrit prosody", e as frases de regra (NOTAS.mt_*).
   A regra de peso é a da fonte: uma sílaba é LEVE só se a vogal é breve e vem no máximo uma consoante antes da vogal seguinte; com anusvāra ou visarga é
   sempre PESADA; todas as outras são pesadas (vogal longa, ou vogal breve antes de grupo de consoantes).
   Acrescenta ao núcleo SIM.sa: msons, escande (sílabas de um pāda, com peso e motivo), marcasDe, placarMetro (o escansor MEDIDO contra as marcas da fonte:
   64 de 64 sílabas no dia da escrita), padasDe (corta uma linha em pādas de 8 sílabas), regrasSloka (as duas regras que a fonte diz valerem sempre),
   gana (nome do padrão de três sílabas), matras, versosMetro (os da fonte e os da Gita que o site já tinha, estes sem escansão da fonte para comparar).
   Laboratórios: SIM.saMetroVerso, SIM.saMetroPeso, SIM.saMetroGana, SIM.saMetroLivre. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const rng = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const LONGAS = ["ai", "au", "ā", "ī", "ū", "ṝ", "e", "o"], BREVES = ["a", "i", "u", "ṛ", "ḷ"], C2 = ["kh", "gh", "ch", "jh", "ṭh", "ḍh", "th", "dh", "ph", "bh"];
  const ehV = (x) => LONGAS.includes(x) || BREVES.includes(x), limpa = (t) => String(t || "").replace(/<[^>]+>/g, "").normalize("NFC").toLowerCase();
  /* os sons de um trecho (só letras; espaço, hífen, apóstrofo e barras não contam) */
  Z.msons = (t) => { t = limpa(t); const out = []; let i = 0; while (i < t.length) { const x = LONGAS.concat(C2).find((v) => t.startsWith(v, i)) || t[i]; i += x.length; if (/\p{L}/u.test(x)) out.push(x); } return out; };
  Z.MOTIVO = { longa: "vogal longa", sinal: "anusvāra ou visarga", posicao: "vogal breve antes de duas ou mais consoantes", leve: "vogal breve e no máximo uma consoante antes da vogal seguinte", final: "vogal breve no fim, sem nada pesado depois" };
  /* as sílabas de um pāda: [{ sil, vogal, peso: "L" | "H", motivo }]. seguinte = o texto que vem logo depois (o pāda seguinte da mesma linha), para o fim do pāda */
  Z.escande = (texto, seguinte) => { const s = Z.msons(texto), n0 = s.length, s2 = s.concat(Z.msons(seguinte)), out = []; let ini = 0;
    for (let i = 0; i < n0; i++) { if (!ehV(s[i])) continue; let j = i + 1; const cons = []; while (j < s2.length && !ehV(s2[j])) cons.push(s2[j++]); const prox = j < s2.length;
      const motivo = LONGAS.includes(s[i]) ? "longa" : cons[0] === "ṃ" || cons[0] === "ḥ" ? "sinal" : prox && cons.length >= 2 ? "posicao" : prox ? "leve" : "final";
      /* a sílaba escrita: as consoantes de antes, a vogal e as consoantes de depois menos a última (que abre a sílaba seguinte); no fim, todas */
      const dentroN = cons.filter((c, k) => i + 1 + k < n0).length, fim = i + 1 + (j < n0 ? Math.max(0, cons.length - 1) : dentroN);
      out.push({ sil: s.slice(ini, fim).join(""), vogal: s[i], peso: motivo === "leve" || motivo === "final" ? "L" : "H", motivo }); ini = fim; }
    return out; };
  Z.marcasDe = (texto, seguinte) => Z.escande(texto, seguinte).map((x) => x.peso).join("");
  Z.sinal = (p) => (p === "H" ? "–" : "u"); Z.marcasTxt = (m) => [...m].map(Z.sinal).join(" ");
  /* corta uma linha em pādas de 8 sílabas, num espaço ou hífen */
  Z.padasDe = (linha) => { const t = limpa(linha).replace(/[|/।॥]+/g, " ").replace(/\s+/g, " ").trim(), peds = t.split(/(?<=[ -])/); const out = []; let a = "";
    peds.forEach((p) => { if (Z.escande(a + p).length > 8 && a.trim()) { out.push(a.trim()); a = p; } else { a += p; if (Z.escande(a).length === 8) { out.push(a.trim()); a = ""; } } }); if (a.trim()) out.push(a.trim()); return out; };
  /* todos os versos do site: os dois da fonte (com as marcas dela) e os da Gita que já estavam no banco (sem marcas da fonte) */
  Z.versosMetro = () => { const D = S(), out = D.METRO.versos.map((v) => ({ ref: v.ref, padas: v.padas, fonte: v.marcas, en: v.en, pt: v.pt })); D.METRO.gita.forEach((k) => { const f = D.FRASES[k]; if (!f) return; const padas = f.iast.flatMap((l) => Z.padasDe(l)); out.push({ ref: f.ref, padas, fonte: null, pt: f.pt, en: f.en || "" }); }); return out; };
  Z.escandeVerso = (v) => v.padas.map((p, k) => Z.escande(p, k % 2 === 0 ? v.padas[k + 1] : ""));
  Z.placarMetro = () => { const out = { ok: 0, n: 0, ruins: [] }; S().METRO.versos.forEach((v) => v.padas.forEach((p, k) => { const m = Z.marcasDe(p, k % 2 === 0 ? v.padas[k + 1] : ""); [...v.marcas[k]].forEach((c, i) => { out.n++; if (m[i] === c) out.ok++; else out.ruins.push(v.ref + " " + (k + 1) + "." + (i + 1)); }); })); return out; };
  /* as duas regras que a fonte diz valerem sempre no śloka: (1) nos dois pādas, as sílabas 2 e 3 não são "u u"; (2) no segundo pāda, as sílabas 2 a 4 não são "– u –" */
  Z.regrasSloka = (m1, m2) => ({ r1: m1.slice(1, 3) !== "LL" && m2.slice(1, 3) !== "LL", r2: m2.slice(1, 4) !== "HLH" });
  Z.gana = (p3) => (S().METRO.ganas.find((g) => g.padrao === p3) || {}).nome || null;
  Z.matras = (m) => [...m].reduce((t, c) => t + (c === "H" ? 2 : 1), 0);
  const caixas = (sils, fonte, marca) => `<div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap">${sils.map((x, i) => `<div data-s="${i}" style="min-width:52px;border-radius:9px;padding:5px 6px;border:1.5px solid ${marca === i ? "var(--mSA)" : "var(--line)"};background:${x.peso === "H" ? "color-mix(in srgb,var(--mSA) 26%,var(--card2))" : "var(--card2)"}"><div style="font:600 17px var(--f-text)">${x.sil}</div><div style="font:700 16px var(--f-text);color:var(--ink2)">${Z.sinal(x.peso)}</div>${fonte ? `<div style="font-size:11.5px;color:${fonte[i] === x.peso ? "var(--ink3)" : "var(--mSA)"}">fonte ${Z.sinal(fonte[i])}</div>` : ""}</div>`).join("")}</div>`;

  /* nome: "Escansão de um verso: leve e pesada" · matéria: Sânscrito · tema: SG15 */
  SIM.saMetroVerso = (el, F) => { const VS = Z.versosMetro(); let iv = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">verso: ${VS.map((v, i) => `<button class="bt peq" data-p="${i}">${v.ref}</button>`).join("")}</div>`);
    const est = () => { const v = VS[iv], E = Z.escandeVerso(v), ms = E.map((p) => p.map((x) => x.peso).join("")); return { ref: v.ref, padas: v.padas.length, sil: E.map((p) => p.length).join(), marcas: ms.join("|"), fonte: v.fonte ? v.fonte.join("|") : null, regras: [0, 2].filter((k) => ms[k + 1]).map((k) => { const r = Z.regrasSloka(ms[k], ms[k + 1]); return (r.r1 ? "1" : "x") + (r.r2 ? "2" : "x"); }).join(), placar: Z.placarMetro().ok + "/" + Z.placarMetro().n }; };
    const desenha = () => { const v = VS[iv], E = Z.escandeVerso(v), e = est(), pl = Z.placarMetro(); el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === iv));
      q("[data-v=pal]").innerHTML = v.padas.map((p, k) => `<div style="margin-bottom:10px"><div style="font-size:13px;color:var(--ink2);margin-bottom:3px">pāda ${k + 1}: <i>${p}</i> <span lang="sa" style="font:500 17px ${DEVA}">${p.replace(/'/g, "").split(/[ -]+/).filter(Boolean).map((w) => Z.deva(w)).join(" ")}</span></div>${caixas(E[k], v.fonte ? v.fonte[k] : null)}</div>`).join("");
      q("[data-v=lt]").innerHTML = vis("sílabas por pāda", e.sil.split(",").join(" · ")) + vis("escansor × fonte", v.fonte ? (e.marcas === e.fonte ? "igual nas 32 sílabas" : "há diferença") : "a fonte não marca este verso") + vis("as duas regras fixas", e.regras.split("").every((c) => c !== "x") ? "cumpridas" : "há quebra") + vis("placar do escansor", `${pl.ok} de ${pl.n}`);
      q("[data-v=st]").innerHTML = `Caixa escura = sílaba pesada (–); clara = leve (u). ${v.fonte ? `Embaixo de cada sílaba, a marca que a <b>fonte</b> dá para este verso: o escansor do site, que só aplica a regra de peso, acerta ${pl.ok} de ${pl.n} sílabas nos dois versos que a fonte escande.` : `A fonte não traz a escansão deste verso: o que se vê é só o escansor do site (o mesmo que acerta ${pl.ok} de ${pl.n} nos versos que a fonte escande).`} Tradução do site, feita da inglesa${v.en ? "" : " da fonte do verso"}: ${v.pt}${v.en ? ` <span style="color:var(--ink3)">(na fonte: "${v.en}")</span>` : ""}`; };
    const poe = (o) => { if (o.verso !== undefined) { const i = typeof o.verso === "number" ? o.verso : VS.findIndex((v) => v.ref === o.verso); if (i >= 0) iv = i; } desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ verso: +b.dataset.p })));
    SIM.saMetroVerso._ult = { poe, est }; desenha(); };

  /* nome: "Leve ou pesada? Uma sílaba por vez" · matéria: Sânscrito · tema: SG15 */
  SIM.saMetroPeso = (el, F) => { const VS = Z.versosMetro(), TODAS = VS.flatMap((v) => Z.escandeVerso(v).flatMap((E, k) => E.map((x, i) => ({ v, k, i, x, E })))); let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="gap:8px"><button class="bt" data-r="L" aria-pressed="false">leve (u)</button><button class="bt" data-r="H" aria-pressed="false">pesada (–)</button></div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outra sílaba</button></div>`);
    const nova = () => { const peso = rnd() < 0.5 ? "L" : "H", l = TODAS.filter((t) => t.x.peso === peso); at = l[Math.floor(rnd() * l.length)]; feito = false; esc = null; desenha(); };
    const est = () => ({ ref: at.v.ref, pada: at.k + 1, pos: at.i + 1, sil: at.x.sil, peso: at.x.peso, motivo: at.x.motivo, certas, total, feito, n: TODAS.length });
    const desenha = (msg) => { el.querySelectorAll("[data-r]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.r === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div style="font-size:13px;color:var(--ink2);margin-bottom:6px">${at.v.ref}, pāda ${at.k + 1}: <i>${at.v.padas[at.k]}</i></div><div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap">${at.E.map((x, i) => `<div style="min-width:52px;border-radius:9px;padding:6px;border:1.5px solid ${i === at.i ? "var(--mSA)" : "var(--line)"};background:var(--card2);opacity:${i === at.i ? 1 : 0.55}"><div style="font:${i === at.i ? 700 : 500} ${i === at.i ? 22 : 16}px var(--f-text)">${x.sil}</div><div style="font:700 15px var(--f-text);color:var(--ink2)">${feito && i === at.i ? Z.sinal(x.peso) : i === at.i ? "?" : "·"}</div></div>`).join("")}</div>`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("sílaba", `${at.i + 1}ª do pāda`);
      q("[data-v=st]").innerHTML = msg || `A sílaba em destaque é leve ou pesada? Olhe a vogal (breve ou longa) e conte as consoantes até a vogal seguinte, mesmo que estejam na palavra seguinte.`; };
    const escolhe = (r) => { if (feito) return; feito = true; esc = r; total++; const ok = r === at.x.peso; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} <i>${at.x.sil}</i> é <b>${at.x.peso === "H" ? "pesada" : "leve"}</b>: ${Z.MOTIVO[at.x.motivo]} (a vogal é <i>${at.x.vogal}</i>).`); };
    el.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.r))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saMetroPeso._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Os oito gaṇas: três sílabas, um nome" · matéria: Sânscrito · tema: SG15 */
  SIM.saMetroGana = (el, F) => { const GS = S().METRO.ganas; let rnd = Math.random, at = null, certas = 0, total = 0, feito = false, esc = null;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:6px">${GS.map((g) => `<button class="bt peq" data-g="${g.nome}" aria-pressed="false">${g.nome}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-v="prox">outro padrão</button></div>`);
    const nova = () => { at = GS[Math.floor(rnd() * GS.length)]; feito = false; esc = null; desenha(); };
    const est = () => ({ padrao: at.padrao, nome: at.nome, certas, total, feito });
    const desenha = (msg) => { el.querySelectorAll("[data-g]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.g === esc); b.disabled = feito; });
      q("[data-v=pal]").innerHTML = `<div style="font:700 44px var(--f-text);letter-spacing:10px">${Z.marcasTxt(at.padrao)}</div><div style="margin-top:10px;font:600 17px var(--f-text);color:var(--ink2)">ya · mā · tā · rā · ja · bhā · na · sa · la · gā</div>${feito ? `<div style="margin-top:6px;font:600 19px var(--f-text)">${at.sil.map((s) => `<span style="color:var(--mSA)">${s}</span>`).join(" · ")}</div>` : ""}`;
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("mātrās do padrão", Z.matras(at.padrao));
      q("[data-v=st]").innerHTML = msg || `Que gaṇa é este? A fonte dá a palavra de memória <i>yamātārājabhānasalagā</i>: cada gaṇa é a sua sílaba mais as duas seguintes, e nela <i>a</i> é leve e <i>ā</i> é pesada.`; };
    const escolhe = (g) => { if (feito) return; feito = true; esc = g; total++; const ok = g === at.nome; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não</b> (você escolheu ${g}).`} ${Z.marcasTxt(at.padrao)} é o <b>${at.nome}</b>-gaṇa: na palavra de memória, <i>${at.sil.join("-")}</i>.`); };
    el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.g))); q("[data-v=prox]").addEventListener("click", nova);
    SIM.saMetroGana._ult = { est, nova, escolhe, semente: (n) => { rnd = rng(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "Escanda o que você escrever" · matéria: Sânscrito · tema: SG15, SL02, SL04 */
  SIM.saMetroLivre = (el, F) => { el.insertAdjacentHTML("beforeend", `<div style="display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:6px 0"><input data-v="in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="um pāda em letras latinas (IAST)" style="font:600 18px var(--f-text);padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);width:min(560px,90%)"></div><div data-v="tec" style="display:flex;justify-content:center"></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"); Z.teclado(inp, q("[data-v=tec]"));
    const est = () => { const E = Z.escande(inp.value), m = E.map((x) => x.peso).join(""); return { texto: inp.value, n: E.length, marcas: m, matras: Z.matras(m), sils: E.map((x) => x.sil).join("|") }; };
    const desenha = () => { const E = Z.escande(inp.value), e = est(), gs = []; for (let i = 0; i + 3 <= e.marcas.length; i += 3) gs.push(Z.gana(e.marcas.slice(i, i + 3)));
      q("[data-v=pal]").innerHTML = E.length ? caixas(E, null) : `<span style="color:var(--ink3)">escreva um pāda acima</span>`;
      q("[data-v=lt]").innerHTML = vis("sílabas", e.n) + vis("marcas", Z.marcasTxt(e.marcas) || "—") + vis("mātrās (leve 1, pesada 2)", e.matras) + vis("em gaṇas (de 3 em 3)", gs.length ? gs.join(" · ") + (e.marcas.length % 3 ? " + " + Z.marcasTxt(e.marcas.slice(gs.length * 3)) : "") : "—");
      q("[data-v=st]").innerHTML = `O escansor aplica só a regra de peso da fonte ao que estiver escrito, com os sinais do IAST (ā, ī, ū, ṛ, ṃ, ḥ…; as teclas abaixo do campo ajudam). Ele não sabe se a palavra existe nem se o texto está certo. ${e.n === 8 ? "São 8 sílabas: o tamanho de um pāda de śloka." : e.n ? `São ${e.n} sílabas; um pāda de śloka tem 8.` : ""}`; };
    inp.addEventListener("input", desenha); inp.value = op0(); function op0() { return S().METRO.versos[0].padas[0]; }
    SIM.saMetroLivre._ult = { est, poe: (o) => { if (o.texto !== undefined) inp.value = o.texto; desenha(); } }; desenha(); };
})();
