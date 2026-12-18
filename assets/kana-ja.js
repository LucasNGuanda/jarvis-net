/* Kana (aba-ferramenta do Japonês, #/japones-kana): as duas tabelas de sílabas, hiragana e katakana, na grade das fontes
   (linha = consoante, coluna = vogal), a ficha de cada letra ao lado e um treino de reconhecimento.
   É uma página, não um tema: o motor a chama pelo campo opcional "pagina" da área (window.PAGINAS.kanaJa).
   Todos os dados vêm de assets/sims/japones/dados.js (SIM.JA), GERADO por tools/japones/gera-japones.py: nenhuma letra, leitura
   ou pronúncia é escrita aqui. Salvo em jap:kana (escrita escolhida, letras já abertas e a última); entra no exportar/importar.
   Som: só com voz japonesa do navegador (ja-…); sem ela, aviso na tela, nunca voz de outra língua. */
(function () {
  "use strict";
  const CHAVE = "jap:kana";
  const JA = "'Noto Sans JP','Hiragino Sans','Yu Gothic','Meiryo',sans-serif";
  const CSS = `
  body.pg-ferramenta .menu{display:none}body.pg-ferramenta .pagina{max-width:none}body.pg-ferramenta .principal{margin-left:0;padding-left:32px;padding-right:32px;padding-bottom:40px}
  .kj-cab{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin:0 0 14px}.kj-cab h1{font-size:30px;margin:0;line-height:1.15}.kj-cab p{margin:0;color:var(--ink2);font-size:14.5px}
  .kjx{display:grid;grid-template-columns:minmax(0,1fr) 372px;gap:18px;align-items:start}
  .kj-cx{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
  .kj-cx h2{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 10px}
  .kj-esc{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 12px}
  .kj-esc button,.kj-bar button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:5px 13px;font:500 12.5px var(--f-text);cursor:pointer}
  .kj-esc button[aria-pressed=true],.kj-bar button[aria-pressed=true]{background:color-mix(in srgb,var(--mJA) 26%,var(--card));border-color:var(--mJA);color:var(--ink)}
  .kj-esc span{font-size:12.5px;color:var(--ink3)}
  .kj-tab{display:grid;grid-template-columns:54px repeat(5,minmax(0,1fr)) 10px repeat(3,minmax(0,1fr));gap:5px;align-items:stretch}
  .kj-g{font:600 10.5px var(--f-text);text-transform:uppercase;letter-spacing:.07em;color:var(--ink2);text-align:center;padding:5px 2px;border-radius:7px;background:color-mix(in srgb,var(--c) 16%,var(--bg2));border-bottom:2px solid var(--c)}
  .kj-s{font:600 12px var(--f-text);color:var(--ink3);text-align:center;padding:1px 0 2px}
  .kj-l{font:600 13px var(--f-text);color:var(--ink2);display:flex;align-items:center;justify-content:center}
  .kj-b{appearance:none;border:1px solid color-mix(in srgb,var(--c) 45%,var(--line));background:color-mix(in srgb,var(--c) 11%,var(--card));color:var(--ink);border-radius:10px;padding:4px 2px 3px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:0;position:relative;min-height:62px;justify-content:center;transition:transform .12s,background .15s}
  .kj-b b{font:500 27px/1.25 ${JA}}.kj-b i{font:500 11.5px var(--f-text);font-style:normal;color:var(--ink2)}
  .kj-b:hover{transform:translateY(-2px);background:color-mix(in srgb,var(--c) 24%,var(--card))}
  .kj-b:focus-visible{outline:2px solid var(--c);outline-offset:2px}
  .kj-b[aria-pressed=true]{background:color-mix(in srgb,var(--c) 40%,var(--card));border-color:var(--c);box-shadow:0 0 0 2px color-mix(in srgb,var(--c) 45%,transparent)}
  .kj-b.vista::after{content:"";position:absolute;top:5px;right:6px;width:5px;height:5px;border-radius:50%;background:var(--c);opacity:.75}
  .kj-b.antiga{border-style:dashed;opacity:.6}
  .kj-vz{border:1px dashed var(--line);border-radius:10px;min-height:62px;opacity:.3}
  .kj-sep{grid-column:1/-1;height:6px}
  .kj-leg{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:12.5px;color:var(--ink2)}.kj-leg span{display:inline-flex;align-items:center;gap:6px}.kj-leg i{width:11px;height:11px;border-radius:3px;background:var(--c);display:inline-block}
  .kj-fi{position:sticky;top:76px;max-height:calc(100vh - 92px);overflow:auto}
  .kj-top{display:flex;gap:14px;align-items:center}.kj-gl{font:500 76px/1.15 ${JA};min-width:104px;text-align:center;padding:4px 10px;border-radius:14px;background:color-mix(in srgb,var(--c) 16%,var(--bg2));border:1px solid color-mix(in srgb,var(--c) 50%,var(--line))}
  .kj-nm b{font:700 30px/1.1 var(--f-text);display:block}.kj-nm span{font:500 15px var(--f-text);color:var(--ink2)}
  .kj-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}.kj-chip{font:500 12px var(--f-text);padding:4px 9px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);color:var(--ink2)}.kj-chip b{color:var(--ink);font-weight:600}
  .kj-sec{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.kj-sec h3{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 8px}
  .kj-sil{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.kj-sil button,.kj-sil span.q{appearance:none;display:flex;flex-direction:column;align-items:center;min-width:44px;padding:3px 6px;border-radius:8px;background:var(--bg2);border:1px solid var(--line);color:var(--ink);cursor:pointer}.kj-sil span.q{cursor:default}
  .kj-sil b{font:500 22px/1.3 ${JA}}.kj-sil i{font:500 11px var(--f-text);font-style:normal;color:var(--ink2)}.kj-sil em{font-style:normal;color:var(--ink3);font-size:16px}
  .kj-obs{font-size:12.5px;color:var(--ink3);line-height:1.5;margin:8px 0 0}.kj-pt{font-size:14px;line-height:1.55;margin:0}.kj-en{font-size:12.5px;line-height:1.5;color:var(--ink3);margin:5px 0 0}
  .kj-ouv{margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.kj-ouv small{font-size:12px;color:var(--ink3);line-height:1.4;flex:1;min-width:180px}
  .kj-tre{margin-top:18px}.kj-qz{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.kj-qg{font:500 80px/1.15 ${JA};min-width:150px;text-align:center;padding:6px 14px;border-radius:14px;background:var(--bg2);border:1px solid var(--line)}.kj-qg.lat{font:700 52px/1.4 var(--f-text)}
  .kj-qo{display:grid;grid-template-columns:repeat(2,minmax(120px,1fr));gap:8px;flex:1;min-width:280px;max-width:460px}.kj-qo button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:10px;padding:8px;font:600 19px var(--f-text);cursor:pointer;min-height:54px}.kj-qo button.jp{font:500 30px/1.2 ${JA}}
  .kj-qo button:hover{border-color:var(--mJA)}.kj-qo button.certa{background:color-mix(in srgb,var(--ok) 28%,var(--card));border-color:var(--ok)}.kj-qo button.errada{background:color-mix(in srgb,var(--bad) 24%,var(--card));border-color:var(--bad)}
  .kj-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
  .kj-pl{font-size:13.5px;color:var(--ink2);margin:10px 0 0}.kj-ft{font-size:12px;color:var(--ink3);margin-top:14px;line-height:1.6}.kj-ft a{color:var(--ink2)}
  @media (max-width:1100px){.kjx{grid-template-columns:1fr}.kj-fi{position:static;max-height:none}}
  @media (prefers-reduced-motion:reduce){.kj-b{transition:none}.kj-b:hover{transform:none}}`;
  const COR = { base: "--mJA", marca: "--mC", comb: "--mO" };
  const TIPO = { base: "letra simples", marca: "letra com marca", comb: "som combinado" };
  const VOG = ["a", "i", "u", "e", "o"], COMB = ["ya", "yu", "yo"];
  const le = () => { try { return JSON.parse(localStorage.getItem(CHAVE) || "{}") || {}; } catch (e) { return {}; } };
  const grava = (o) => { try { localStorage.setItem(CHAVE, JSON.stringify(o)); } catch (e) {} };
  const vozes = () => { try { return (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^ja(\b|[-_])/i.test(v.lang || "")); } catch (e) { return []; } };
  /* fala só com voz japonesa; sem ela devolve false */
  const fala = (txt) => { const vs = vozes(); if (!vs.length) return false; try { const u = new SpeechSynthesisUtterance(txt); u.voice = vs[0]; u.lang = vs[0].lang; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };

  function pagina(el, F) {
    const S = window.SIM && window.SIM.JA;
    if (!document.getElementById("kj-css")) { const st = document.createElement("style"); st.id = "kj-css"; st.textContent = CSS; document.head.appendChild(st); }
    document.body.classList.add("pg-ferramenta");
    if (!S) { el.innerHTML = "<p>Os dados do kana não foram carregados.</p>"; return; }
    const KS = S.KANA, salvo = le(), vistas = new Set(salvo.vistas || []);
    const de = (h) => KS.find((x) => x.h === h);
    const E = { sel: de(salvo.sel) ? salvo.sel : "あ", esc: salvo.esc === "k" ? "k" : "h", quiz: { modo: "ler", filtro: "base", atual: null, ops: [], certas: 0, total: 0, respondeu: false } };
    const g = (K) => K[E.esc]; /* a letra na escrita escolhida */
    const nomeEsc = () => (E.esc === "h" ? "hiragana" : "katakana");
    const rotLinha = (L) => (L.so ? "n" : L.c === "" ? "∅" : L.c);
    const cel = (K) => `<button class="kj-b${vistas.has(K.h) ? " vista" : ""}${K.obs === "antiga" ? " antiga" : ""}" data-l="${K.h}" aria-pressed="${K.h === E.sel}" style="--c:var(${COR[K.tipo]})" title="${K.r}${K.obs === "antiga" ? " (antiga)" : ""}"><b lang="ja">${g(K)}</b><i>${K.r}</i></button>`;
    const grade = () => { let h = `<div></div>${VOG.map((v) => `<div class="kj-s">${v}</div>`).join("")}<div></div>${COMB.map((v) => `<div class="kj-s">${v}</div>`).join("")}`;
      S.LINHAS.forEach((L, li) => { if (li && L.marca && !S.LINHAS[li - 1].marca) h += `<div class="kj-sep"></div><div></div><div class="kj-g" style="grid-column:span 5;--c:var(--mC)">Com marca: dakuten ( ゛) e handakuten ( ゜)</div><div></div><div class="kj-g" style="grid-column:span 3;--c:var(--mO)">Combinados</div>`;
        h += `<div class="kj-l">${rotLinha(L)}</div>`;
        for (let c = 0; c < 5; c++) { const K = KS.find((x) => x.lin === li && x.tipo !== "comb" && (x.col === c || (L.so && c === 0))); h += K ? cel(K) : `<div class="kj-vz"></div>`; }
        h += `<div></div>`;
        for (let c = 5; c < 8; c++) { const K = KS.find((x) => x.lin === li && x.col === c); h += K ? cel(K) : `<div class="kj-vz"></div>`; } });
      return `<div></div><div class="kj-g" style="grid-column:span 5;--c:var(--mJA)">Letras simples (gojūon)</div><div></div><div class="kj-g" style="grid-column:span 3;--c:var(--mO)">Combinados (yōon)</div>` + h; };
    const nota = (k) => { const n = S.NOTAS[k]; return n ? `<p class="kj-pt">${n.pt}</p><p class="kj-en">Na fonte (${n.pagina}): “${n.en}”</p>` : ""; };
    el.innerHTML = `<div class="kj-cab"><h1>Hiragana e katakana</h1><p>As duas tabelas de sílabas do japonês, na mesma grade: a linha dá a consoante, a coluna dá a vogal. Clique numa letra para ver a ficha dela.</p></div>
      <div class="kjx"><div><div class="kj-cx"><h2>A grade dos sons</h2>
        <div class="kj-esc" role="group" aria-label="Escrita"><button data-e="h" aria-pressed="${E.esc === "h"}">hiragana <span lang="ja" style="font-family:${JA};color:inherit">あ</span></button><button data-e="k" aria-pressed="${E.esc === "k"}">katakana <span lang="ja" style="font-family:${JA};color:inherit">ア</span></button><span>As duas escritas têm os mesmos sons, letra por letra; só o desenho muda.</span></div>
        <div class="kj-tab" role="group" aria-label="Tabela do kana" data-v="tab"></div>
        <div class="kj-leg">${["base", "marca", "comb"].map((k) => `<span style="--c:var(${COR[k]})"><i></i>${TIPO[k]}</span>`).join("")}<span>borda tracejada: letra antiga, fora de uso</span><span style="margin-left:auto;color:var(--ink3)" data-v="cont"></span></div></div>
        <div class="kj-cx kj-tre"><h2>Treino: reconhecer as letras</h2><div data-v="quiz"></div></div>
        <p class="kj-ft">Fontes dos dados: ${S.FONTES.map((f) => `<a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a> (${f[2]})`).join("; ")}. A leitura em letras latinas é a do sistema Hepburn, como as tabelas da fonte a escrevem; a pronúncia entre colchetes é a da tabela do hiragana (as duas escritas têm os mesmos sons). As frases de regra são tradução do site; a frase em inglês da fonte aparece junto. A ordem dos traços não é mostrada: o site não tem esse desenho.</p></div>
      <aside class="kj-cx kj-fi" data-v="ficha" aria-live="polite"></aside></div>`;
    const q = (s) => el.querySelector(s);
    const mini = (K, extra) => `<button data-ir="${K.h}"><b lang="ja">${g(K)}</b><i>${K.r}</i>${extra || ""}</button>`;
    const ficha = () => { const K = de(E.sel), c = `var(${COR[K.tipo]})`, L = S.LINHAS[K.lin];
      const chips = [["tipo", TIPO[K.tipo]], ["linha", L.so ? "n (sem vogal)" : L.c === "" ? "das vogais" : L.c], ...(K.tipo !== "comb" && !L.so ? [["coluna", VOG[K.col]]] : []), ...(K.obs ? [["uso", K.obs === "antiga" ? "antiga, fora de uso" : "rara fora da partícula"]] : [])];
      let h = `<div class="kj-top" style="--c:${c}"><div class="kj-gl" lang="ja">${g(K)}</div><div class="kj-nm"><b>${K.r}</b><span>[${K.ipa}]</span></div></div>
        <div class="kj-chips">${chips.map(([k, v]) => `<span class="kj-chip">${k}: <b>${v}</b></span>`).join("")}</div>
        <div class="kj-ouv"><button class="bt peq" data-v="ouvir">ouvir</button><small data-v="voz"></small></div>
        <div class="kj-sec"><h3>O mesmo som nas duas escritas</h3><div class="kj-sil"><span class="q"><b lang="ja">${K.h}</b><i>hiragana</i></span><em>=</em><span class="q"><b lang="ja">${K.k}</b><i>katakana</i></span></div></div>`;
      if (K.tipo === "base") { const ms = KS.filter((x) => x.tipo === "marca" && x.de === K.h);
        if (ms.length) h += `<div class="kj-sec"><h3>Com marca</h3><div class="kj-sil"><span class="q"><b lang="ja">${g(K)}</b><i>${K.r}</i></span>${ms.map((m) => `<em>→</em>${mini(m)}`).join("")}</div><div style="margin-top:8px">${nota("dakuten")}${ms.some((m) => m.sinal === "handakuten") ? `<div style="height:8px"></div>${nota("handakuten")}` : ""}</div></div>`; }
      if (K.tipo === "marca") h += `<div class="kj-sec"><h3>De onde vem</h3><div class="kj-sil">${mini(de(K.de))}<em>+ ${K.sinal === "dakuten" ? "゛" : "゜"} →</em><span class="q"><b lang="ja">${g(K)}</b><i>${K.r}</i></span></div><div style="margin-top:8px">${nota(K.sinal)}</div></div>`;
      if (K.tipo !== "comb" && K.col === 1) { const cs = KS.filter((x) => x.tipo === "comb" && x.de === K.h);
        if (cs.length) h += `<div class="kj-sec"><h3>Sons combinados com esta letra</h3><div class="kj-sil">${cs.map((m) => mini(m)).join("")}</div><div style="margin-top:8px">${nota("yoon")}</div></div>`; }
      if (K.tipo === "comb") { const b = de(K.de), p = de({ "ゃ": "や", "ゅ": "ゆ", "ょ": "よ" }[K.peq]);
        h += `<div class="kj-sec"><h3>Como se monta</h3><div class="kj-sil">${mini(b)}<em>+</em>${mini(p, "")}<em>pequeno →</em><span class="q"><b lang="ja">${g(K)}</b><i>${K.r}</i></span></div><div style="margin-top:8px">${nota("yoon")}<div style="height:8px"></div>${nota("yoon2")}</div></div>`; }
      const esp = { "は": "ha", "へ": "he", "を": "wo", "ん": "sokuon_n", "つ": "sokuon" }[K.h];
      if (esp) h += `<div class="kj-sec"><h3>O que a fonte diz desta letra</h3>${nota(esp)}${K.h === "を" ? `<div style="height:8px"></div>${nota("hep_wo")}` : ""}${K.h === "ん" ? `<p class="kj-obs">A tabela da fonte dá várias pronúncias para ん, conforme o som que vem depois: [${K.ipa}].</p>` : ""}</div>`;
      if (K.obs === "antiga") h += `<div class="kj-sec"><h3>O que a fonte diz desta letra</h3>${nota("hep_antigas")}</div>`;
      if (E.esc === "k" && "しつそん".includes(K.h)) h += `<div class="kj-sec"><h3>Cuidado com as parecidas</h3><div class="kj-sil">${["し", "つ", "そ", "ん"].map((x) => mini(de(x))).join("")}</div><div style="margin-top:8px">${nota("kata_parecidas")}</div></div>`;
      const fi = q("[data-v=ficha]"); fi.innerHTML = h; fi.scrollTop = 0;
      fi.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => abre(b.dataset.ir)));
      const vz = q("[data-v=voz]"); vz.textContent = vozes().length ? "Voz japonesa do navegador. O som não foi conferido pelo site." : "";
      q("[data-v=ouvir]").addEventListener("click", () => { E.ultimaFala = K.h; if (!fala(K.h)) vz.textContent = "Este navegador não tem voz japonesa instalada. O site não lê japonês com voz de outra língua."; }); };
    const conta = () => { q("[data-v=cont]").textContent = `${vistas.size} de ${KS.length} abertas`; };
    const salva = () => grava({ sel: E.sel, esc: E.esc, vistas: [...vistas] });
    const liga = () => { q("[data-v=tab]").innerHTML = grade(); el.querySelectorAll(".kj-b").forEach((b) => b.addEventListener("click", () => abre(b.dataset.l))); };
    const abre = (h) => { if (!de(h)) return; E.sel = h; vistas.add(h); el.querySelectorAll(".kj-b").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.l === h); if (vistas.has(b.dataset.l)) b.classList.add("vista"); }); ficha(); conta(); salva(); };
    const escrita = (e) => { E.esc = e === "k" ? "k" : "h"; el.querySelectorAll("[data-e]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.e === E.esc)); liga(); ficha(); salva(); nova(); };
    el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => escrita(b.dataset.e)));
    /* setas do teclado andam pela grade */
    q("[data-v=tab]").addEventListener("keydown", (ev) => { const d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[ev.key]; if (!d) return; const K = de(document.activeElement && document.activeElement.dataset.l); if (!K) return; ev.preventDefault();
      const col = K.col === null ? 0 : K.col; let li = K.lin, co = col; for (let n = 0; n < 16; n++) { li += d[0]; co += d[1]; if (li < 0 || li >= S.LINHAS.length || co < 0 || co > 7) return; const N = KS.find((x) => x.lin === li && (x.col === co || (x.col === null && co === 0))); if (N) { const b = el.querySelector(`.kj-b[data-l="${N.h}"]`); b.focus(); return; } } });

    /* ---------- treino ---------- */
    const MODOS = [["ler", "ver a letra, achar a leitura"], ["achar", "ver a leitura, achar a letra"], ["par", "hiragana ↔ katakana"]];
    const FILTROS = [["base", "letras simples"], ["marca", "com marca"], ["comb", "combinados"], ["tudo", "tudo"]];
    /* fora do treino: as duas letras antigas. No modo "achar", leitura repetida (ji, zu, o…) vale só para a primeira letra da tabela */
    const conjunto = (f, modo) => { let a = KS.filter((x) => x.obs !== "antiga" && (f === "tudo" || x.tipo === f)); if (modo === "achar") a = a.filter((x) => KS.find((y) => y.r === x.r && y.obs !== "antiga") === x); return a; };
    let rnd = Math.random; const sorteia = (a) => a[Math.floor(rnd() * a.length)];
    const nova = () => { const Q = E.quiz, base = conjunto(Q.filtro, Q.modo); let K; do { K = sorteia(base); } while (base.length > 1 && Q.atual && K.h === Q.atual.h);
      const ops = [K]; let guarda = 0; while (ops.length < 4 && guarda++ < 400) { const o = sorteia(base); if (!ops.some((x) => x.h === o.h || x.r === o.r)) ops.push(o); }
      for (let i = ops.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ops[i], ops[j]] = [ops[j], ops[i]]; }
      Q.atual = K; Q.ops = ops; Q.respondeu = false; quiz(); };
    const perg = (K) => (E.quiz.modo === "achar" ? K.r : E.quiz.modo === "par" ? K[E.esc] : g(K));
    const opc = (K) => (E.quiz.modo === "ler" ? K.r : E.quiz.modo === "par" ? K[E.esc === "h" ? "k" : "h"] : g(K));
    const quiz = () => { const Q = E.quiz, lat = Q.modo === "achar", opJp = Q.modo !== "ler";
      q("[data-v=quiz]").innerHTML = `<div class="kj-bar">${MODOS.map(([m, t]) => `<button data-m="${m}" aria-pressed="${Q.modo === m}">${t}</button>`).join("")}</div><div class="kj-bar">${FILTROS.map(([f, t]) => `<button data-f="${f}" aria-pressed="${Q.filtro === f}">${t}</button>`).join("")}<span style="font-size:12.5px;color:var(--ink3)">em ${nomeEsc()}</span></div>
        <div class="kj-qz"><div class="kj-qg${lat ? " lat" : ""}" ${lat ? "" : 'lang="ja"'} data-v="perg">${perg(Q.atual)}</div><div class="kj-qo">${Q.ops.map((o) => `<button class="${opJp ? "jp" : ""}" data-o="${o.h}" ${opJp ? 'lang="ja"' : ""}>${opc(o)}</button>`).join("")}</div></div>
        <p class="kj-pl" data-v="placar">${Q.total ? `Nesta sessão: ${Q.certas} de ${Q.total}.` : "Escolha a resposta. O placar vale só para esta sessão."}</p>`;
      el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { Q.modo = b.dataset.m; nova(); }));
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { Q.filtro = b.dataset.f; nova(); }));
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); };
    const responde = (h) => { const Q = E.quiz; if (Q.respondeu) return; Q.respondeu = true; Q.total++; const certo = h === Q.atual.h; if (certo) Q.certas++;
      el.querySelectorAll("[data-o]").forEach((b) => { if (b.dataset.o === Q.atual.h) b.classList.add("certa"); else if (b.dataset.o === h) b.classList.add("errada"); b.disabled = true; });
      const pl = q("[data-v=placar]"); pl.innerHTML = `${certo ? "Certo." : `Era <b lang="ja" style="font-family:${JA}">${Q.atual.h}</b> / <b lang="ja" style="font-family:${JA}">${Q.atual.k}</b> = <b>${Q.atual.r}</b>.`} Nesta sessão: ${Q.certas} de ${Q.total}. <button class="bt peq" data-v="prox" style="margin-left:8px">próxima</button> <button class="bt peq" data-v="ver">ver a ficha</button>`;
      q("[data-v=prox]").addEventListener("click", nova); q("[data-v=ver]").addEventListener("click", () => { abre(Q.atual.h); window.scrollTo({ top: 0, behavior: "smooth" }); }); };
    liga(); ficha(); conta(); nova();
    /* para os testes */
    window.KANAJA = { abre, escrita, responde, nova, fala, modo: (m) => { E.quiz.modo = m; nova(); }, filtro: (f) => { E.quiz.filtro = f; nova(); },
      semente: (n) => { let s = n >>> 0 || 1; rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; E.quiz.atual = null; nova(); }, /* a mesma semente dá sempre a mesma pergunta */
      est: () => ({ sel: E.sel, esc: E.esc, vistas: [...vistas], ultimaFala: E.ultimaFala || null, quiz: { modo: E.quiz.modo, filtro: E.quiz.filtro, atual: E.quiz.atual.h, perg: perg(E.quiz.atual), ops: E.quiz.ops.map((o) => o.h), rot: E.quiz.ops.map(opc), certas: E.quiz.certas, total: E.quiz.total } }) };
    F.aoSair(() => { document.body.classList.remove("pg-ferramenta"); delete window.KANAJA; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} });
  }
  window.PAGINAS = window.PAGINAS || {}; window.PAGINAS.kanaJa = pagina;
})();
