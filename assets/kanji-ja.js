/* Kanji (aba-ferramenta do Japonês, #/japones-kanji): os 80 kanji do primeiro ano da lista escolar japonesa, a ficha de cada um e um treino.
   É uma página, não um tema: o motor a chama pelo campo opcional "pagina" da área (window.PAGINAS.kanjiJa).
   Todos os dados vêm de SIM.JA.KANJI (assets/sims/japones/dados.js, GERADO): sentido, leituras em letras latinas e número de traços são os da
   tabela da Wikipedia em inglês ("Kyōiku kanji"); a leitura em kana é a do verbete do Wiktionary, e só aparece quando as duas fontes concordam.
   Nenhum kanji, leitura ou sentido é escrito aqui. A tradução do sentido é do site (o inglês da fonte vai ao lado).
   A ordem dos traços NÃO é mostrada (o site não tem esse desenho); só o número de traços, que é dado da fonte.
   Salvo em jap:kanji (kanji já abertos, o último e a ordem escolhida); entra no exportar/importar. Som: só com voz japonesa do navegador. */
(function () {
  "use strict";
  const CHAVE = "jap:kanji";
  const JA = "'Noto Sans JP','Hiragino Sans','Yu Gothic','Meiryo',sans-serif";
  const CSS = `
  body.pg-ferramenta .menu{display:none}body.pg-ferramenta .pagina{max-width:none}body.pg-ferramenta .principal{margin-left:0;padding-left:32px;padding-right:32px;padding-bottom:40px}
  .kz-cab{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin:0 0 14px}.kz-cab h1{font-size:30px;margin:0;line-height:1.15}.kz-cab p{margin:0;color:var(--ink2);font-size:14.5px;max-width:760px}
  .kzx{display:grid;grid-template-columns:minmax(0,1fr) 392px;gap:18px;align-items:start}
  .kz-cx{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
  .kz-cx h2{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 10px}
  .kz-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.kz-bar span{font-size:12.5px;color:var(--ink3)}
  .kz-bar button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:5px 13px;font:500 12.5px var(--f-text);cursor:pointer}
  .kz-bar button[aria-pressed=true]{background:color-mix(in srgb,var(--mJA) 26%,var(--card));border-color:var(--mJA);color:var(--ink)}
  .kz-grp{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.07em;color:var(--ink3);margin:12px 0 6px}.kz-grp:first-child{margin-top:0}
  .kz-tab{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px}
  .kz-b{appearance:none;border:1px solid color-mix(in srgb,var(--mJA) 40%,var(--line));background:color-mix(in srgb,var(--mJA) 9%,var(--card));color:var(--ink);border-radius:10px;padding:5px 2px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;position:relative;min-height:74px;justify-content:center;transition:transform .12s,background .12s}
  .kz-b b{font:500 31px/1.25 ${JA}}.kz-b i{font:500 11px/1.2 var(--f-text);font-style:normal;color:var(--ink2);text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 3px}
  .kz-b:hover{transform:translateY(-2px);background:color-mix(in srgb,var(--mJA) 22%,var(--card))}.kz-b:focus-visible{outline:2px solid var(--mJA);outline-offset:2px}
  .kz-b[aria-pressed=true]{background:color-mix(in srgb,var(--mJA) 38%,var(--card));border-color:var(--mJA);box-shadow:0 0 0 2px color-mix(in srgb,var(--mJA) 45%,transparent)}
  .kz-b.vista::after{content:"";position:absolute;top:5px;right:6px;width:5px;height:5px;border-radius:50%;background:var(--mJA);opacity:.75}
  .kz-fi{position:sticky;top:76px;max-height:calc(100vh - 92px);overflow:auto}
  .kz-top{display:flex;gap:14px;align-items:center}.kz-gl{font:500 92px/1.15 ${JA};min-width:124px;text-align:center;padding:4px 10px;border-radius:14px;background:color-mix(in srgb,var(--mJA) 16%,var(--bg2));border:1px solid color-mix(in srgb,var(--mJA) 50%,var(--line))}
  .kz-nm b{font:700 24px/1.15 var(--f-text);display:block}.kz-nm span{font:500 13px var(--f-text);color:var(--ink3)}
  .kz-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}.kz-chip{font:500 12px var(--f-text);padding:4px 9px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);color:var(--ink2)}.kz-chip b{color:var(--ink);font-weight:600}
  .kz-sec{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.kz-sec h3{font:600 11px var(--f-text);text-transform:uppercase;letter-spacing:.08em;color:var(--ink3);margin:0 0 8px}
  .kz-le{display:flex;align-items:center;gap:10px;padding:5px 0;flex-wrap:wrap}.kz-le b{font:600 16px var(--f-text);min-width:86px}.kz-le span.k{font:500 21px/1.2 ${JA}}.kz-le span.f{font:500 21px/1.2 ${JA};padding:1px 8px;border-radius:8px;background:var(--bg2);border:1px solid var(--line)}.kz-le small{font-size:12px;color:var(--ink3)}
  .kz-le button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:2px 10px;font:500 12px var(--f-text);cursor:pointer}
  .kz-obs{font-size:12.5px;color:var(--ink3);line-height:1.5;margin:8px 0 0}
  .kz-tre{margin-top:18px}.kz-qz{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.kz-qg{font:500 84px/1.15 ${JA};min-width:170px;text-align:center;padding:6px 14px;border-radius:14px;background:var(--bg2);border:1px solid var(--line)}.kz-qg.lat{font:700 30px/1.3 var(--f-text);padding:26px 14px;max-width:300px}
  .kz-qo{display:grid;grid-template-columns:repeat(2,minmax(140px,1fr));gap:8px;flex:1;min-width:300px;max-width:520px}.kz-qo button{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:10px;padding:8px;font:600 16px var(--f-text);cursor:pointer;min-height:56px}.kz-qo button.jp{font:500 34px/1.2 ${JA}}
  .kz-qo button:hover{border-color:var(--mJA)}.kz-qo button.certa{background:color-mix(in srgb,var(--ok) 28%,var(--card));border-color:var(--ok)}.kz-qo button.errada{background:color-mix(in srgb,var(--bad) 24%,var(--card));border-color:var(--bad)}
  .kz-pl{font-size:13.5px;color:var(--ink2);margin:10px 0 0}.kz-ft{font-size:12px;color:var(--ink3);margin-top:14px;line-height:1.6}.kz-ft a{color:var(--ink2)}
  @media (max-width:1100px){.kzx{grid-template-columns:1fr}.kz-fi{position:static;max-height:none}.kz-tab{grid-template-columns:repeat(8,minmax(0,1fr))}}
  @media (max-width:700px){.kz-tab{grid-template-columns:repeat(5,minmax(0,1fr))}body.pg-ferramenta .principal{padding-left:12px;padding-right:12px}}
  @media (prefers-reduced-motion:reduce){.kz-b{transition:none}.kz-b:hover{transform:none}}`;
  const le = () => { try { return JSON.parse(localStorage.getItem(CHAVE) || "{}") || {}; } catch (e) { return {}; } };
  const grava = (o) => { try { localStorage.setItem(CHAVE, JSON.stringify(o)); } catch (e) {} };
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const limpaR = (r) => r.replace(/-/g, "");
  /* forma escrita de uma leitura kun: kanji + o que vem depois do corte, quando as duas fontes cortam no mesmo lugar */
  const forma = (K, l) => { if (!l.kana || !l.corte || !l.corte.includes("-")) return null; const [a, ...r] = l.corte.split("-"), cauda = r.join("").replace(/\./g, ""), wp = l.r.split("-"); if (!cauda || wp.length < 2) return null; const Z = window.SIM.ja; return Z.romaji(a, true) === wp[0] || Z.romaji(a, false) === wp[0] ? K.k + cauda : null; };

  function pagina(el, F) {
    const SIM = window.SIM, KS = SIM.JA.KANJI, Z = SIM.ja, S0 = le();
    if (!document.getElementById("kz-css")) { const st = document.createElement("style"); st.id = "kz-css"; st.textContent = CSS; document.head.appendChild(st); }
    document.body.classList.add("pg-ferramenta");
    const E = { atual: KS.some((x) => x.k === S0.ultimo) ? S0.ultimo : KS[0].k, vistos: new Set((S0.vistos || []).filter((k) => KS.some((x) => x.k === k))), ordem: S0.ordem === "tracos" ? "tracos" : "lista",
      quiz: { modo: "sentido", filtro: "tudo", atual: null, ops: [], certas: 0, total: 0, feito: false, rnd: Math.random } };
    const salva = () => grava({ ultimo: E.atual, vistos: [...E.vistos], ordem: E.ordem });
    const de = (k) => KS.find((x) => x.k === k);
    const grupos = () => { if (E.ordem === "lista") return [0, 1, 2, 3].map((i) => ({ t: `${i * 20 + 1} a ${i * 20 + 20}`, l: KS.slice(i * 20, i * 20 + 20) })); const ts = [...new Set(KS.map((x) => x.tracos))].sort((a, b) => a - b); return ts.map((t) => ({ t: `${t} traço${t > 1 ? "s" : ""}`, l: KS.filter((x) => x.tracos === t) })); };
    const nConf = KS.reduce((s, x) => s + x.on.concat(x.kun).filter((l) => l.kana).length, 0), nLei = KS.reduce((s, x) => s + x.on.length + x.kun.length, 0);
    el.innerHTML = `<div class="kz-cab"><h1>Kanji: os 80 do primeiro ano</h1><p>Os kanji que a lista escolar japonesa põe no primeiro ano, com o sentido, as leituras e o número de traços. Clique num kanji para ver a ficha.</p></div>
      <div class="kzx"><div><div class="kz-cx"><div class="kz-bar"><span>ordem:</span><button data-ord="lista">a da lista</button><button data-ord="tracos">por número de traços</button></div><div data-v="grade"></div></div>
        <div class="kz-cx kz-tre"><h2>Treino</h2><div class="kz-bar"><button data-modo="sentido">kanji → sentido</button><button data-modo="kanji">sentido → kanji</button><button data-modo="leitura">kanji → leitura</button><span>&nbsp;quais:</span><button data-fil="tudo">todos</button><button data-fil="0">1 a 20</button><button data-fil="1">21 a 40</button><button data-fil="2">41 a 60</button><button data-fil="3">61 a 80</button><button data-fil="vistos">só os que já abri</button></div>
          <div class="kz-qz"><div class="kz-qg" data-v="qg"></div><div class="kz-qo" data-v="qo"></div></div><p class="kz-pl" data-v="pl"></p></div></div>
        <div class="kz-cx kz-fi" data-v="ficha"></div></div>
      <p class="kz-ft">Fontes: a lista, o sentido, as leituras em letras latinas e o número de traços são da tabela "First grade" do artigo "Kyōiku kanji" da Wikipedia em inglês; a leitura em kana é a do verbete de cada kanji no Wiktionary em inglês (as duas CC BY-SA 4.0; ver <a href="#/creditos">créditos</a>). O site só mostra a leitura em kana quando, lida pela regra do tema JG02, ela dá a mesma leitura latina da Wikipedia: ${nConf} de ${nLei} leituras. A tradução do sentido para o português é do site. Cada kanji tem mais leituras e mais sentidos do que os desta tabela; a ordem dos traços não é mostrada aqui.</p>`;
    const q = (s) => el.querySelector(s);
    const grade = () => { q("[data-v=grade]").innerHTML = grupos().map((g) => `<div class="kz-grp">${g.t}</div><div class="kz-tab">${g.l.map((x) => `<button class="kz-b${E.vistos.has(x.k) ? " vista" : ""}" data-k="${x.k}" aria-pressed="${x.k === E.atual}" title="${x.pt}"><b lang="ja">${x.k}</b><i>${x.pt.split(",")[0]}</i></button>`).join("")}</div>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => abre(b.dataset.k))); el.querySelectorAll("[data-ord]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ord === E.ordem)); };
    const linha = (K, l, tipo) => { const f = tipo === "kun" ? forma(K, l) : null; return `<div class="kz-le"><b>${l.r}</b>${l.kana ? `<span class="k" lang="ja">${l.kana}</span>${f ? `<span class="f" lang="ja" title="como se escreve com o kanji">${f}</span>` : ""}<button type="button" data-ouvir="${l.kana}">ouvir</button>` : `<small>${K.wt ? "sem leitura em kana que as duas fontes confirmem" : "leitura em kana ainda não conferida"}</small>`}</div>`; };
    const ficha = () => { const K = de(E.atual), temF = K.kun.some((l) => forma(K, l));
      q("[data-v=ficha]").innerHTML = `<div class="kz-top"><div class="kz-gl" lang="ja">${K.k}</div><div class="kz-nm"><b>${K.pt}</b><span>na fonte: "${K.en}"</span></div></div>
        <div class="kz-chips"><span class="kz-chip">nº na lista <b>${K.n}</b></span><span class="kz-chip">traços <b>${K.tracos}</b></span><span class="kz-chip">leituras on <b>${K.on.length}</b></span><span class="kz-chip">leituras kun <b>${K.kun.length}</b></span></div>
        <div class="kz-sec"><h3>Leitura on (sino-japonesa)</h3>${K.on.map((l) => linha(K, l, "on")).join("") || `<p class="kz-obs">A tabela não traz leitura on.</p>`}</div>
        <div class="kz-sec"><h3>Leitura kun (nativa)</h3>${K.kun.map((l) => linha(K, l, "kun")).join("") || `<p class="kz-obs">A tabela não traz leitura kun.</p>`}${temF ? `<p class="kz-obs">Na caixa: a palavra escrita com o kanji. O traço da leitura marca onde o kanji acaba; o que vem depois continua em hiragana.</p>` : ""}</div>
        <p class="kz-obs" data-v="voz"></p>`;
      Z.ligaOuvir(q("[data-v=ficha]"), q("[data-v=voz]")); };
    const abre = (k) => { if (!de(k)) return; E.atual = k; E.vistos.add(k); salva(); grade(); ficha(); };
    /* ---------- treino ---------- */
    const QZ = E.quiz, fonte = () => { const f = QZ.filtro; let l = f === "tudo" ? KS : f === "vistos" ? KS.filter((x) => E.vistos.has(x.k)) : KS.slice(+f * 20, +f * 20 + 20); if (QZ.modo === "leitura") l = l.filter((x) => x.kun.length || x.on.length); return l.length >= 4 ? l : KS; };
    const leit = (K) => (K.kun[0] || K.on[0]), rotL = (l) => limpaR(l.r) + (l.kana ? ` · ${l.kana}` : "");
    const emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(QZ.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const nova = () => { const L = fonte(); let K; do { K = L[Math.floor(QZ.rnd() * L.length)]; } while (L.length > 1 && QZ.atual && K.k === QZ.atual); QZ.atual = K.k; QZ.feito = false;
      const m = QZ.modo, chave = (x) => (m === "sentido" ? x.pt : m === "kanji" ? x.k : rotL(leit(x))), minhas = new Set(K.on.concat(K.kun).map((l) => limpaR(l.r)));
      const outros = emb(KS.filter((x) => x.k !== K.k && (m !== "leitura" || ((x.kun.length || x.on.length) && !minhas.has(limpaR(leit(x).r)))))), vistos = new Set([chave(K)]), er = [];
      for (const x of outros) { const c = chave(x); if (!vistos.has(c)) { vistos.add(c); er.push(c); } if (er.length === 3) break; }
      QZ.ops = emb(er.concat([chave(K)])); QZ.certa = chave(K); quiz(); };
    const quiz = (msg) => { const K = de(QZ.atual), m = QZ.modo, g = q("[data-v=qg]"); g.className = "kz-qg" + (m === "kanji" ? " lat" : ""); g.textContent = m === "kanji" ? K.pt : K.k; if (m !== "kanji") g.lang = "ja"; else g.removeAttribute("lang");
      q("[data-v=qo]").innerHTML = QZ.ops.map((t, i) => `<button data-o="${i}" class="${m === "kanji" ? "jp" : ""}${QZ.feito ? (t === QZ.certa ? " certa" : i === QZ.dada ? " errada" : "") : ""}" ${QZ.feito ? "disabled" : ""}>${t}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.o)));
      el.querySelectorAll("[data-modo]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.modo === m)); el.querySelectorAll("[data-fil]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.fil === QZ.filtro));
      q("[data-v=pl]").innerHTML = (msg ? msg + " " : "") + `Acertos nesta sessão: <b>${QZ.certas} de ${QZ.total}</b>.` + (QZ.feito ? ` <button class="bt peq" data-v="prox">próxima</button>` : m === "leitura" ? " A leitura pedida é a primeira que a tabela dá (kun, se houver)." : "");
      const pr = q("[data-v=prox]"); if (pr) pr.addEventListener("click", nova); };
    const responde = (i) => { if (QZ.feito || i < 0 || i >= QZ.ops.length) return; QZ.feito = true; QZ.dada = i; QZ.total++; const ok = QZ.ops[i] === QZ.certa; if (ok) QZ.certas++; const K = de(QZ.atual);
      quiz(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} <span lang="ja" style="font-family:${JA};font-size:1.3em">${K.k}</span>: ${K.pt}; ${K.on.concat(K.kun).map((l) => limpaR(l.r)).join(", ")}.`); };
    el.querySelectorAll("[data-ord]").forEach((b) => b.addEventListener("click", () => { E.ordem = b.dataset.ord; salva(); grade(); }));
    el.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => { QZ.modo = b.dataset.modo; nova(); }));
    el.querySelectorAll("[data-fil]").forEach((b) => b.addEventListener("click", () => { QZ.filtro = b.dataset.fil; nova(); }));
    const tecla = (ev) => { if (!/^Arrow/.test(ev.key) || /INPUT|TEXTAREA/.test((ev.target || {}).tagName || "")) return; const l = grupos().flatMap((g) => g.l), i = l.findIndex((x) => x.k === E.atual), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[ev.key]; if (!d || !l[i + d]) return; ev.preventDefault(); abre(l[i + d].k); };
    document.addEventListener("keydown", tecla);
    window.KANJIJA = { abre, forma: (k, i) => forma(de(k), de(k).kun[i]), ordem: (o) => { E.ordem = o === "tracos" ? "tracos" : "lista"; salva(); grade(); }, modo: (m) => { QZ.modo = m; nova(); }, filtro: (f) => { QZ.filtro = String(f); nova(); }, nova, responde,
      semente: (n) => { QZ.rnd = gera(n); QZ.certas = 0; QZ.total = 0; QZ.atual = null; nova(); }, est: () => ({ atual: E.atual, vistos: [...E.vistos], ordem: E.ordem, grupos: grupos().map((g) => [g.t, g.l.map((x) => x.k).join("")]), quiz: { modo: QZ.modo, filtro: QZ.filtro, atual: QZ.atual, ops: QZ.ops.slice(), certa: QZ.certa, certas: QZ.certas, total: QZ.total, feito: QZ.feito } }) };
    F.aoSair(() => { document.body.classList.remove("pg-ferramenta"); document.removeEventListener("keydown", tecla); delete window.KANJIJA; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} });
    grade(); ficha(); nova();
  }
  window.PAGINAS = window.PAGINAS || {}; window.PAGINAS.kanjiJa = pagina;
})();
