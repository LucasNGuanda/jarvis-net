/* Alfabeto devanágari (aba-ferramenta do Sânscrito, #/sanscrito-alfabeto): a tabela das letras arrumada pela boca (varṇamālā),
   a ficha de cada letra ao lado (como na tabela periódica) e um treino de reconhecimento.
   É uma página, não um tema: o motor a chama pelo campo opcional "pagina" da área (window.PAGINAS.alfabetoSa).
   Todos os dados vêm de assets/sims/sanscrito/dados.js (SIM.SA), GERADO por tools/sanscrito/gera-sanscrito.py: nada de letra, leitura,
   pronúncia, palavra ou frase é escrito aqui. Salvo em san:alfabeto (letras já abertas e a última escolhida); entra no exportar/importar. */
(function () {
  "use strict";
  const CHAVE = "san:alfabeto";
  const DEVA = "'Noto Sans Devanagari','Nirmala UI','Mangal','FreeSans',sans-serif";
  const COLS = [
    { g: "v", t: "breve" }, { g: "v", t: "longa" }, { g: "v", t: "composta" }, { g: "v", t: "composta" },
    { g: "ms", t: "não aspirada" }, { g: "ms", t: "aspirada" }, { g: "mn", t: "não aspirada" }, { g: "mn", t: "aspirada" },
    { g: "na", t: "nasal" }, { g: "se", t: "semivogal" }, { g: "si", t: "sibilante" }, { g: "ha", t: "aspirada" },
  ];
  const CSS = `
  body.pg-ferramenta .menu{display:none}body.pg-ferramenta .pagina{max-width:none}body.pg-ferramenta .principal{margin-left:0;padding-left:32px;padding-right:32px;padding-bottom:40px}
  .as-cab{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin:0 0 14px}.as-cab h1{font-size:30px;margin:0;line-height:1.15}.as-cab p{margin:0;color:var(--ink2);font-size:14.5px}
  .asx{display:grid;grid-template-columns:minmax(0,1fr) 372px;gap:18px;align-items:start}
  .as-cx{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
  .as-cx h2{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 10px}
  .as-tab{display:grid;grid-template-columns:74px repeat(12,minmax(0,1fr));gap:5px;align-items:stretch}
  .as-g{font:600 10.5px var(--f-text);text-transform:uppercase;letter-spacing:.07em;color:var(--ink2);text-align:center;padding:5px 2px;border-radius:7px;background:color-mix(in srgb,var(--c) 16%,var(--bg2));border-bottom:2px solid var(--c)}
  .as-s{font:500 10.5px var(--f-text);color:var(--ink3);text-align:center;line-height:1.2;padding:2px 0 3px;display:flex;align-items:flex-end;justify-content:center}
  .as-l{font:600 12px var(--f-text);color:var(--ink2);display:flex;flex-direction:column;justify-content:center;line-height:1.2}.as-l small{font:400 10.5px var(--f-text);color:var(--ink3)}
  .as-b{appearance:none;border:1px solid color-mix(in srgb,var(--c) 45%,var(--line));background:color-mix(in srgb,var(--c) 11%,var(--card));color:var(--ink);border-radius:10px;padding:5px 2px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:0;min-height:74px;justify-content:center;position:relative;transition:transform .12s ease,background-color .15s ease,border-color .15s ease}
  .as-b b{font:500 31px/1.25 ${DEVA}}.as-b i{font:500 12px var(--f-text);font-style:normal;color:var(--ink2)}
  .as-b:hover{transform:translateY(-2px);background:color-mix(in srgb,var(--c) 24%,var(--card))}
  .as-b:focus-visible{outline:2px solid var(--c);outline-offset:2px}
  .as-b[aria-pressed=true]{background:color-mix(in srgb,var(--c) 40%,var(--card));border-color:var(--c);box-shadow:0 0 0 2px color-mix(in srgb,var(--c) 45%,transparent)}
  .as-b.vista::after{content:"";position:absolute;top:5px;right:6px;width:5px;height:5px;border-radius:50%;background:var(--c);opacity:.75}
  .as-vz{border:1px dashed var(--line);border-radius:10px;min-height:74px;opacity:.35}
  .as-sin{display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap}.as-sin .as-b{width:74px}.as-sin p{margin:0;font-size:13px;color:var(--ink2);flex:1;min-width:260px;line-height:1.5}
  .as-leg{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:12.5px;color:var(--ink2)}.as-leg span{display:inline-flex;align-items:center;gap:6px}.as-leg i{width:11px;height:11px;border-radius:3px;background:var(--c);display:inline-block}
  .as-fi{position:sticky;top:76px;max-height:calc(100vh - 92px);overflow:auto}
  .as-top{display:flex;gap:14px;align-items:center}.as-gl{font:500 78px/1.15 ${DEVA};min-width:104px;text-align:center;padding:4px 8px;border-radius:14px;background:color-mix(in srgb,var(--c) 16%,var(--bg2));border:1px solid color-mix(in srgb,var(--c) 50%,var(--line))}
  .as-nm b{font:700 30px/1.1 var(--f-text);display:block}.as-nm span{font:500 15px var(--f-text);color:var(--ink2)}
  .as-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}.as-chip{font:500 12px var(--f-text);padding:4px 9px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);color:var(--ink2)}.as-chip b{color:var(--ink);font-weight:600}
  .as-dl{margin:10px 0 0;display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:13.5px}.as-dl dt{color:var(--ink3)}.as-dl dd{margin:0;color:var(--ink)}
  .as-sec{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.as-sec h3{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 8px}
  .as-sil{display:flex;flex-wrap:wrap;gap:5px}.as-sil span{display:flex;flex-direction:column;align-items:center;min-width:38px;padding:3px 4px;border-radius:8px;background:var(--bg2);border:1px solid var(--line)}.as-sil b{font:500 21px/1.3 ${DEVA}}.as-sil i{font:500 11px var(--f-text);font-style:normal;color:var(--ink2)}
  .as-pal{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.as-pal b{font:500 30px/1.3 ${DEVA}}.as-pal i{font:600 16px var(--f-text);font-style:normal}.as-pal small{color:var(--ink3);font-size:12.5px}
  .as-fr{font:500 19px/1.6 ${DEVA};margin:0}.as-fr b,.as-tr b,.as-pt b{color:var(--c);font-weight:700}.as-fr mark{background:color-mix(in srgb,var(--c) 35%,transparent);color:inherit;border-radius:4px;padding:0 1px}
  .as-tr{font:500 13.5px/1.5 var(--f-text);color:var(--ink2);margin:4px 0 0}.as-pt{font-size:14px;line-height:1.55;margin:8px 0 0}.as-en{font-size:12.5px;line-height:1.5;color:var(--ink3);margin:6px 0 0}
  .as-obs{font-size:12.5px;color:var(--ink3);line-height:1.5;margin:8px 0 0}
  .as-tre{margin-top:18px}.as-qz{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.as-qg{font:500 84px/1.15 ${DEVA};min-width:150px;text-align:center;padding:6px 14px;border-radius:14px;background:var(--bg2);border:1px solid var(--line)}.as-qg.lat{font:700 54px/1.6 var(--f-text)}
  .as-qo{display:grid;grid-template-columns:repeat(2,minmax(120px,1fr));gap:8px;flex:1;min-width:280px;max-width:460px}.as-qo button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:10px;padding:8px;font:600 18px var(--f-text);cursor:pointer;min-height:54px}.as-qo button.dv{font:500 30px/1.2 ${DEVA}}
  .as-qo button:hover{border-color:var(--mSA)}.as-qo button.certa{background:color-mix(in srgb,var(--ok) 28%,var(--card));border-color:var(--ok)}.as-qo button.errada{background:color-mix(in srgb,var(--bad) 24%,var(--card));border-color:var(--bad)}
  .as-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.as-bar button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:5px 12px;font:500 12.5px var(--f-text);cursor:pointer}.as-bar button[aria-pressed=true]{background:color-mix(in srgb,var(--mSA) 30%,var(--card));border-color:var(--mSA);color:var(--ink)}
  .as-pl{font-size:13.5px;color:var(--ink2);margin:10px 0 0}.as-ft{font-size:12px;color:var(--ink3);margin-top:14px;line-height:1.6}.as-ft a{color:var(--ink2)}
  @media (max-width:1100px){.asx{grid-template-columns:1fr}.as-fi{position:static;max-height:none}}
  @media (prefers-reduced-motion:reduce){.as-b{transition:none}.as-b:hover{transform:none}}`;
  const GR = { v: ["Vogais", "--mSA"], ms: ["Mudas surdas", "--mA"], mn: ["Mudas sonoras", "--mC"], na: ["Nasais", "--mO"], se: ["Semivogais", "--mK3"], si: ["Sibilantes", "--mT"], ha: ["Aspirada", "--mK5"], sn: ["Sinais", "--mF"] };
  const grupo = (L) => (L.tipo === "vogal" ? "v" : L.tipo === "sinal" ? "sn" : L.col < 2 ? "ms" : L.col < 4 ? "mn" : L.col === 4 ? "na" : L.col === 5 ? "se" : L.col === 6 ? "si" : "ha");
  const coluna = (L) => (L.tipo === "vogal" ? L.col : 4 + L.col);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const le = () => { try { return JSON.parse(localStorage.getItem(CHAVE) || "{}") || {}; } catch (e) { return {}; } };
  const grava = (o) => { try { localStorage.setItem(CHAVE, JSON.stringify(o)); } catch (e) {} };

  function pagina(el, F) {
    const S = window.SIM && window.SIM.SA;
    if (!document.getElementById("as-css")) { const st = document.createElement("style"); st.id = "as-css"; st.textContent = CSS; document.head.appendChild(st); }
    document.body.classList.add("pg-ferramenta");
    if (!S) { el.innerHTML = "<p>Os dados do alfabeto não foram carregados.</p>"; return; }
    const LS = S.LETRAS, salvo = le(), vistas = new Set(salvo.vistas || []);
    const VOGS = LS.filter((x) => x.tipo === "vogal"), CONS = LS.filter((x) => x.tipo === "consoante");
    const E = { sel: LS.find((x) => x.d === salvo.sel) ? salvo.sel : "क", quiz: { modo: "ler", filtro: "tudo", atual: null, ops: [], certas: 0, total: 0, respondeu: false } };
    const cel = (L) => `<button class="as-b${vistas.has(L.d) ? " vista" : ""}" data-l="${L.d}" aria-pressed="${L.d === E.sel}" style="--c:var(${GR[grupo(L)][1]})" title="${L.iast}"><b lang="sa">${L.d}</b><i>${L.iast}</i></button>`;
    /* a grade: linha = lugar de articulação; coluna = classe */
    let g = `<div></div><div class="as-g" style="grid-column:span 4;--c:var(--mSA)">Vogais</div><div class="as-g" style="grid-column:span 2;--c:var(--mA)">Mudas surdas</div><div class="as-g" style="grid-column:span 2;--c:var(--mC)">Mudas sonoras</div><div class="as-g" style="--c:var(--mO)">Nasal</div><div class="as-g" style="--c:var(--mK3)">Semiv.</div><div class="as-g" style="--c:var(--mT)">Sibil.</div><div class="as-g" style="--c:var(--mK5)">Aspir.</div>`;
    g += `<div></div>` + COLS.map((c, i) => `<div class="as-s">${i < 8 ? c.t : i === 10 ? "surda" : i === 11 ? "sonora" : "sonora"}</div>`).join("");
    const OBS = ["garganta", "céu da boca", "língua virada para trás", "dentes", "lábios"];
    S.LINHAS.forEach((nome, li) => { g += `<div class="as-l">${nome}<small>${OBS[li]}</small></div>`; for (let c = 0; c < 12; c++) { const L = LS.find((x) => x.linha === li && x.tipo !== "sinal" && coluna(x) === c); g += L ? cel(L) : `<div class="as-vz"></div>`; } });
    const sinais = LS.filter((x) => x.tipo === "sinal");
    el.innerHTML = `<div class="as-cab"><h1>Alfabeto devanágari</h1><p>As letras do sânscrito arrumadas pelo lugar da boca em que cada som nasce. Clique numa letra para ver a ficha dela.</p></div>
      <div class="asx"><div><div class="as-cx"><h2>Varṇamālā: a "guirlanda de letras"</h2><div class="as-tab" role="group" aria-label="Tabela das letras">${g}</div>
        <div class="as-sin">${sinais.map(cel).join("")}<p><b>Dois sinais</b> que só aparecem depois de uma vogal (aqui, depois de <span lang="sa">अ</span>): o ponto em cima (anusvāra, <i>ṃ</i>), que nasaliza, e os dois pontos (visarga, <i>ḥ</i>), um sopro no fim da sílaba.</p></div>
        <div class="as-leg">${["v", "ms", "mn", "na", "se", "si", "ha", "sn"].map((k) => `<span style="--c:var(${GR[k][1]})"><i></i>${GR[k][0]}</span>`).join("")}<span style="margin-left:auto;color:var(--ink3)" data-v="cont"></span></div></div>
        <div class="as-cx as-tre"><h2>Treino: reconhecer as letras</h2><div data-v="quiz"></div></div>
        <p class="as-ft">Fontes dos dados: ${S.FONTES.map((f) => `<a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a> (${f[2]})`).join("; ")}. As palavras em itálico depois de cada classe (kaṇṭhya, sparśa, aghoṣa…) são os nomes sânscritos que a fonte dá. A tradução das frases para o português é do site, feita a partir da tradução inglesa da fonte, que aparece logo abaixo dela. O som não é tocado: o site não tem gravação de sânscrito.</p></div>
      <aside class="as-cx as-fi" data-v="ficha" aria-live="polite"></aside></div>`;
    const q = (s) => el.querySelector(s);
    /* marca a PALAVRA inteira em que a letra aparece (marcar só a letra quebraria as ligaduras do devanágari) */
    const marcaLetra = (txt, alvo) => txt.split(" ").map((w) => (w.includes(alvo) ? `<mark>${w}</mark>` : w)).join(" ");
    const silabas = (L) => { const base = L.d; return [[base, L.iast], ...VOGS.filter((v) => v.iast !== "a").map((v) => [base + v.matra.slice(1), L.iast.slice(0, -1) + v.iast]), [base + "्", L.iast.slice(0, -1)]]; };
    const ficha = () => { const L = LS.find((x) => x.d === E.sel), c = `var(${GR[grupo(L)][1]})`, P = L.pal;
      const chips = L.tipo === "vogal" ? [["vogal", L.composta ? "longa (composta)" : L.longa ? "longa" : "breve"], ["lugar", `${L.lugar} <i>${L.lugarSa}</i>`]] : L.tipo === "consoante" ? [["consoante", `${L.modo} <i>${L.modoSa}</i>`], ["lugar", `${L.lugar} <i>${L.lugarSa}</i>`], ["voz", `${L.voz} <i>${L.vozSa}</i>`], ["sopro", `${L.asp} <i>${L.aspSa}</i>`]] : [["sinal", L.iast === "ṃ" ? "anusvāra" : "visarga"]];
      let h = `<div class="as-top" style="--c:${c}"><div class="as-gl" lang="sa">${L.d}</div><div class="as-nm"><b>${L.iast}</b><span>${L.ipa ? `[${L.ipa}]` : L.ipaDev}</span></div></div>
        <div class="as-chips">${chips.map(([k, v]) => `<span class="as-chip">${k}: <b>${v}</b></span>`).join("")}</div>
        <dl class="as-dl">${L.aprox ? `<dt>som parecido</dt><dd>${esc(L.aprox)} <small style="color:var(--ink3)">(exemplo da fonte, em inglês)</small></dd>` : `<dt>som parecido</dt><dd style="color:var(--ink3)">sem dado na fonte</dd>`}
          ${L.tipo !== "sinal" && L.lugarObs !== L.lugar ? `<dt>na fonética</dt><dd>${L.lugarObs}</dd>` : ""}</dl>`;
      if (L.tipo === "vogal") h += `<div class="as-sec"><h3>Depois de uma consoante</h3><div class="as-sil"><span><b lang="sa">${L.d}</b><i>${L.iast}</i></span><span><b lang="sa">प</b><i>pa</i></span><span style="border-color:${c}"><b lang="sa">${L.matra}</b><i>p${L.iast}</i></span></div><p class="as-obs">${L.iast === "a" ? "O <i>a</i> breve não tem sinal: toda consoante escrita sozinha já se lê com ele (प = <i>pa</i>)." : `No começo da palavra a vogal se escreve inteira (<span lang="sa">${L.d}</span>). Depois de uma consoante ela vira um sinal preso à consoante: <span lang="sa">प</span> + <i>${L.iast}</i> = <span lang="sa">${L.matra}</span>.`}${L.iast === "ḹ" ? " Segundo a fonte, esta vogal não é um som real do sânscrito: entrou na lista só para completar o par breve e longa." : ""}</p></div>`;
      if (L.tipo === "consoante") h += `<div class="as-sec"><h3>Com cada vogal</h3><div class="as-sil">${silabas(L).map(([d, t]) => `<span><b lang="sa">${d}</b><i>${t}</i></span>`).join("")}</div><p class="as-obs">Sozinha, a letra já se lê com <i>a</i>. Os sinais em volta trocam a vogal; o tracinho embaixo (virāma) tira a vogal e deixa só a consoante.</p></div>`;
      if (L.tipo === "sinal") h += `<div class="as-sec"><h3>Como se escreve</h3><div class="as-sil"><span><b lang="sa">प</b><i>pa</i></span><span style="border-color:${c}"><b lang="sa">प${L.sinal}</b><i>pa${L.iast}</i></span></div><p class="as-obs">${L.iast === "ṃ" ? "O ponto vai em cima da sílaba. A fonte registra que há controvérsia sobre o som exato que ele representa em sânscrito (uma nasal do mesmo lugar da consoante seguinte, ou a vogal nasalizada, conforme o contexto)." : "Os dois pontos vão depois da sílaba. Segundo a fonte, representam um sopro surdo depois da vogal, quase sempre no fim da palavra; algumas tradições de recitação repetem um eco da vogal depois do sopro."}</p></div>`;
      h += `<div class="as-sec" style="--c:${c}"><h3>Uma palavra com esta letra</h3>`;
      if (P) h += `<div class="as-pal"><b lang="sa">${P.d}</b><i>${P.iast}</i><small>${P.classe}${P.gen ? ", " + P.gen.split(",").map((x) => ({ m: "masculino", f: "feminino", n: "neutro", mf: "masculino ou feminino" }[x] || x)).join(" e ") : ""}</small></div><p class="as-pt" style="margin-top:2px"><b style="color:var(--ink)">${P.pt}</b></p><p class="as-en">No dicionário (<a href="${P.url}" target="_blank" rel="noopener" style="color:inherit">Wiktionary</a>): ${esc(P.en)}${P.acento ? ` · com o acento védico: ${P.acento}` : ""}</p>` + (P.comoSinal ? `<p class="as-obs">Aqui a vogal está depois de uma consoante, na forma de sinal (<span lang="sa">${L.matra.slice(1)}</span>): nenhuma das palavras conferidas na fonte começa por ela.</p>` : "");
      else h += `<p class="as-obs">Sem palavra de exemplo: nenhuma das palavras conferidas na fonte usa esta letra (ela é rara).</p>`;
      h += `</div><div class="as-sec" style="--c:${c}"><h3>${L.frase ? "Uma frase com essa palavra" : "Uma frase em que a letra aparece"}</h3>`;
      const fr = L.frase || (L.fraseDe && S.FRASES[L.fraseDe]);
      if (fr) { const alvo = L.sinal || L.d, sa = L.frase ? fr.sa : fr.sa.map((x) => marcaLetra(x.replace(/<\/?b>/g, ""), alvo));
        h += (L.frase ? "" : `<p class="as-obs" style="margin:0 0 8px">A fonte não traz frase com a palavra de cima. Nesta outra, estão marcadas as palavras em que a letra aparece.</p>`) + `<p class="as-fr" lang="sa">${sa.join("<br>")}</p><p class="as-tr">${(L.frase ? fr.iast : fr.iast.map((x) => x.replace(/<\/?b>/g, ""))).join("<br>")}</p><p class="as-pt">${L.frase ? fr.pt : fr.pt.replace(/<\/?b>/g, "")}</p><p class="as-en">${fr.ref}. Tradução da fonte (inglês): ${L.frase ? fr.en : fr.en.replace(/<\/?b>/g, "")}</p>`; }
      else h += `<p class="as-obs">Sem frase: nenhuma das frases conferidas na fonte tem esta letra.</p>`;
      h += `</div>`;
      q("[data-v=ficha]").innerHTML = h; q("[data-v=ficha]").scrollTop = 0; };
    const conta = () => { q("[data-v=cont]").textContent = `${vistas.size} de ${LS.length} letras abertas`; };
    const abre = (d) => { if (!LS.find((x) => x.d === d)) return; E.sel = d; vistas.add(d); el.querySelectorAll(".as-b").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.l === d); if (vistas.has(b.dataset.l)) b.classList.add("vista"); }); ficha(); conta(); grava({ sel: d, vistas: [...vistas] }); };
    el.querySelectorAll(".as-b").forEach((b) => b.addEventListener("click", () => abre(b.dataset.l)));
    /* setas do teclado andam pela grade */
    const tab = q(".as-tab"); tab.addEventListener("keydown", (ev) => { const d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[ev.key]; if (!d) return; const L = LS.find((x) => x.d === (document.activeElement && document.activeElement.dataset.l)); if (!L || L.tipo === "sinal") return; let li = L.linha, c = coluna(L); for (let k = 0; k < 12; k++) { li += d[0]; c += d[1]; if (li < 0 || li > 4 || c < 0 || c > 11) return; const N = LS.find((x) => x.linha === li && x.tipo !== "sinal" && coluna(x) === c); if (N) { ev.preventDefault(); const b = tab.querySelector(`[data-l="${N.d}"]`); b.focus(); abre(N.d); return; } } });

    /* ---------- treino ---------- */
    const FILTROS = [["tudo", "todas"], ["v", "vogais"], ["c0", "guturais"], ["c1", "palatais"], ["c2", "cerebrais"], ["c3", "dentais"], ["c4", "labiais"], ["solt", "semivogais e sibilantes"]];
    const conjunto = (f) => (f === "v" ? VOGS : f === "solt" ? CONS.filter((x) => x.col >= 5) : /^c\d$/.test(f) ? CONS.filter((x) => x.linha === +f[1] && x.col < 5) : VOGS.concat(CONS));
    let rnd = Math.random; const sorteia = (a) => a[Math.floor(rnd() * a.length)];
    const nova = () => { const Q = E.quiz, base = conjunto(Q.filtro); let L; do { L = sorteia(base); } while (base.length > 1 && Q.atual && L.d === Q.atual.d); const ops = [L]; const reserva = base.length >= 4 ? base : VOGS.concat(CONS); while (ops.length < 4) { const o = sorteia(reserva); if (!ops.includes(o)) ops.push(o); } for (let i = ops.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ops[i], ops[j]] = [ops[j], ops[i]]; } Q.atual = L; Q.ops = ops; Q.respondeu = false; quiz(); };
    const quiz = () => { const Q = E.quiz, ler = Q.modo === "ler";
      q("[data-v=quiz]").innerHTML = `<div class="as-bar"><button data-m="ler" aria-pressed="${ler}">ver a letra, achar a leitura</button><button data-m="escrever" aria-pressed="${!ler}">ver a leitura, achar a letra</button><span style="width:10px"></span>${FILTROS.map(([k, t]) => `<button data-f="${k}" aria-pressed="${Q.filtro === k}">${t}</button>`).join("")}</div>
        <div class="as-qz"><div class="as-qg${ler ? "" : " lat"}" ${ler ? 'lang="sa"' : ""} data-v="perg">${ler ? Q.atual.d : Q.atual.iast}</div><div class="as-qo">${Q.ops.map((o) => `<button class="${ler ? "" : "dv"}" data-o="${o.d}" ${ler ? "" : 'lang="sa"'}>${ler ? o.iast : o.d}</button>`).join("")}</div></div>
        <p class="as-pl" data-v="placar">${Q.total ? `Nesta sessão: ${Q.certas} de ${Q.total}.` : "Escolha a resposta. O placar vale só para esta sessão."}</p>`;
      el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { Q.modo = b.dataset.m; nova(); }));
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { Q.filtro = b.dataset.f; nova(); }));
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o))); };
    const responde = (d) => { const Q = E.quiz; if (Q.respondeu) return; Q.respondeu = true; Q.total++; const certo = d === Q.atual.d; if (certo) Q.certas++;
      el.querySelectorAll("[data-o]").forEach((b) => { if (b.dataset.o === Q.atual.d) b.classList.add("certa"); else if (b.dataset.o === d) b.classList.add("errada"); b.disabled = true; });
      const pl = q("[data-v=placar]"); pl.innerHTML = `${certo ? "Certo." : `Era <b lang="sa" style="font-family:${DEVA}">${Q.atual.d}</b> = <b>${Q.atual.iast}</b>.`} Nesta sessão: ${Q.certas} de ${Q.total}. <button class="bt peq" data-v="prox" style="margin-left:8px">próxima →</button> <button class="bt peq" data-v="ver">ver a ficha</button>`;
      q("[data-v=prox]").addEventListener("click", nova); q("[data-v=ver]").addEventListener("click", () => { abre(Q.atual.d); window.scrollTo({ top: 0, behavior: "smooth" }); }); };
    nova(); ficha(); conta();
    window.ALFASA = { abre, est: () => ({ sel: E.sel, vistas: [...vistas], quiz: { modo: E.quiz.modo, filtro: E.quiz.filtro, atual: E.quiz.atual.d, ops: E.quiz.ops.map((o) => o.d), certas: E.quiz.certas, total: E.quiz.total } }), responde, nova, modo: (m, f) => { if (m) E.quiz.modo = m; if (f) E.quiz.filtro = f; nova(); }, semente: (n) => { let s = n | 0; rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; E.quiz.atual = null; nova(); }, silabas: (d) => silabas(LS.find((x) => x.d === d)) };
    F.aoSair(() => { document.body.classList.remove("pg-ferramenta"); delete window.ALFASA; });
  }
  window.PAGINAS = window.PAGINAS || {}; window.PAGINAS.alfabetoSa = pagina;
})();
