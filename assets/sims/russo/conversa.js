/* Conversação (aba-ferramenta do Russo, #/russo-conversa; pedido do autor, 22/12/2026). Também se entra pelo modo
   Ultimate ("modo conversação" → "de qual idioma?" → russo).
   O Jarvis vira um personagem (atendente do café, alguém na rua, um colega novo). Ele fala em russo; embaixo aparece uma
   ORDEM, sempre em russo, e o aluno tem de obedecer respondendo em russo, falando (reconhecimento de voz do navegador,
   ru-RU) ou digitando (teclado cirílico da tela). A resposta é lida por palavras-chave, sem IA:
     - cumpriu a ordem → a cena anda;
     - entendeu-se a resposta, mas ela contraria a ordem (pediu cartão quando a ordem mandava dinheiro) → "ordem não cumprida";
     - nada reconhecido → o personagem diz que não entendeu, e a resposta fica guardada (rus:conversa-naoentendi) para o
       autor mandar e a palavra que faltou entrar na lista.
   Três níveis: fácil (a fala aparece em russo e em português), médio (só em russo), difícil (só a voz; sem voz russa no
   navegador, ou com a voz desligada, o texto aparece). No fim, a conversa fica marcada como concluída (rus:conversa-feitas)
   e vêm as perguntas de compreensão sobre o que o personagem disse (o que ele diz muda a cada vez, por sorteio).
   Todos os dados vêm de assets/sims/russo/conversa-dados.js (SIM.RUC, GERADO por tools/russo/gera-conversa.py): as falas
   são frases do Tatoeba, literais; as ordens são montadas pelo site, com cada palavra conferida nas fontes; as traduções
   são do site. Os cenários estão em conversa-cenas.js. Este arquivo não traz palavra russa nenhuma.
   O cenário de cada conversa é sorteado entre três (pedido do autor). Configurações em rus:conversa (voz e nível). */
(function () {
  "use strict";
  const CFG = "rus:conversa", NAO = "rus:conversa-naoentendi", FEITAS = "rus:conversa-feitas";
  const NIVEIS = [["facil", "Fácil", "a fala aparece em russo e em português"], ["medio", "Médio", "a fala aparece só em russo"], ["dificil", "Difícil", "só a voz: se vira nos 30"]];
  const CSS = `
  body.pg-ferramenta .menu{display:none}body.pg-ferramenta .pagina{max-width:none}body.pg-ferramenta .principal{margin-left:0;padding-left:32px;padding-right:32px;padding-bottom:40px}
  .cv{--cv1:#1c2433;--cva:var(--mR);max-width:1180px;margin:0 auto;border-radius:18px;padding:18px 20px 22px;background:linear-gradient(180deg,color-mix(in srgb,var(--cv1) 70%,var(--card)),var(--card));border:1px solid var(--line);transition:background .6s ease}
  .cv[data-fundo=cafe1]{--cv1:#4a2f1c;--cva:#e0a64e}.cv[data-fundo=cafe2]{--cv1:#2a1838;--cva:#ff4fa0}.cv[data-fundo=cafe3]{--cv1:#2f5240;--cva:#e5533d}.cv[data-fundo=rua1]{--cv1:#1b2a4a;--cva:#ef5350}.cv[data-fundo=rua2]{--cv1:#1c2440;--cva:#e57373}.cv[data-fundo=rua3]{--cv1:#1f3f5c;--cva:#42a5f5}.cv[data-fundo=escola1]{--cv1:#1f4030;--cva:#61d168}.cv[data-fundo=escola2]{--cv1:#2a3a2a;--cva:#9ccc65}.cv[data-fundo=escola3]{--cv1:#4a3426;--cva:#e3c06a}
  .cv-cab{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0 0 12px}.cv-cab h1{margin:0;font-size:28px}.cv-cab p{margin:0;color:var(--ink2);font-size:14px}
  .cv-op{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 14px}.cv-op span{font-size:13px;color:var(--ink3)}
  .cv-op button,.cv-bt{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:6px 14px;font:500 13px var(--f-text);cursor:pointer}
  .cv-op button[aria-pressed=true]{background:color-mix(in srgb,var(--cva) 26%,var(--card));border-color:var(--cva);color:var(--ink)}
  .cv-bt.forte{background:color-mix(in srgb,var(--cva) 30%,var(--card));border-color:var(--cva);color:var(--ink);font-weight:600}
  .cv-jv{display:flex;gap:12px;align-items:flex-start;background:var(--bg2);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 14px}
  .cv-jv b{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--cva);margin-bottom:3px}.cv-jv p{margin:0;font-size:15px;line-height:1.55}.cv-jv svg{flex:none}
  .cv-cartoes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
  .cv-cartao{appearance:none;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:0 0 12px;cursor:pointer;overflow:hidden;color:var(--ink);transition:transform .2s,border-color .2s}
  .cv-cartao:hover,.cv-cartao:focus-visible{transform:translateY(-3px);border-color:var(--cva);outline:none}
  .cv-cartao svg{display:block;width:100%;height:auto}.cv-cartao b{display:block;font-size:17px;margin:10px 14px 2px}.cv-cartao>span{display:block;font-size:13px;color:var(--ink2);margin:0 14px}
  .cv-selos{display:flex!important;gap:6px;margin:8px 14px 0!important;flex-wrap:wrap}.cv-selo{font-size:11.5px;font-style:normal;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--ink3)}.cv-selo.ok{border-color:#4caf50;color:var(--ink);background:color-mix(in srgb,#4caf50 18%,var(--card))}
  .cv-niveis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 14px}
  .cv-niv{appearance:none;text-align:left;border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:14px;padding:10px 14px;cursor:pointer}
  .cv-niv b{display:block;font-size:16px}.cv-niv span{font-size:12.5px;color:var(--ink2)}.cv-niv[aria-pressed=true]{border-color:var(--cva);background:color-mix(in srgb,var(--cva) 20%,var(--card));box-shadow:0 0 0 2px color-mix(in srgb,var(--cva) 40%,transparent)}
  .cv-palco{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--line);margin:0 0 12px}.cv-palco svg{display:block;width:100%;height:auto}.cv-palco.baixo svg{height:220px}
  .cv-log{display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto;padding:4px 2px;margin:0 0 12px}
  .cv-m{max-width:78%;padding:8px 12px;border-radius:14px;font-size:16px;line-height:1.45}
  .cv-m.npc{align-self:flex-start;background:var(--bg2);border:1px solid var(--line)}.cv-m.eu{align-self:flex-end;background:color-mix(in srgb,var(--cva) 22%,var(--card));border:1px solid color-mix(in srgb,var(--cva) 50%,var(--line))}
  .cv-m.eu.contra{background:color-mix(in srgb,#e0a64e 22%,var(--card));border-color:#e0a64e}.cv-m.eu.nada{opacity:.75;border-style:dashed}
  .cv-m small{display:block;font-size:12.5px;color:var(--ink3);margin-top:3px}.cv-m .cv-tr{color:var(--ink2);font-size:13px}
  .cv-m button{appearance:none;border:none;background:none;color:var(--ink3);cursor:pointer;font-size:13px;padding:0 0 0 6px}
  .cv-m .cv-so{font-style:italic;color:var(--ink2)}
  .cv-aviso{align-self:center;font-size:13px;color:var(--ink2);background:color-mix(in srgb,#e0a64e 14%,var(--card));border:1px solid #e0a64e;border-radius:10px;padding:5px 10px;max-width:90%}
  .cv-ordem{border:2px solid var(--cva);border-radius:14px;padding:10px 14px;background:color-mix(in srgb,var(--cva) 10%,var(--card));margin:0 0 10px}
  .cv-ordem b{display:block;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--cva)}.cv-ordem p{margin:2px 0 0;font-size:21px;font-weight:600}
  .cv-ordem small[hidden]{display:none}.cv-ordem small{display:block;color:var(--ink2);font-size:13px;margin-top:3px}
  .cv-resp{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.cv-resp input{flex:1;min-width:240px;font:500 17px var(--f-text);padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink)}
  .cv-mic[aria-pressed=true]{background:color-mix(in srgb,#ef5350 30%,var(--card));border-color:#ef5350;color:var(--ink)}
  .cv-pe{font-size:12px;color:var(--ink3);line-height:1.55;margin-top:14px}.cv-pe a{color:var(--ink2)}
  .cv-fim{padding:12px 16px;border:1px solid var(--line);border-radius:14px;background:var(--bg2)}.cv-fim h2{font-size:19px;margin:0 0 4px}.cv-fim p{color:var(--ink2);margin:0 0 10px}
  .cv-q{margin:12px 0}.cv-q b{display:block;font-size:16px;margin-bottom:8px}.cv-ops{display:flex;gap:8px;flex-wrap:wrap}
  .cv-ops button{appearance:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:8px 16px;font:500 15px var(--f-text);cursor:pointer}
  .cv-ops button.certa{background:color-mix(in srgb,#4caf50 28%,var(--card));border-color:#4caf50}.cv-ops button.errada{background:color-mix(in srgb,#ef5350 24%,var(--card));border-color:#ef5350}
  .cv-q small{display:block;color:var(--ink2);font-size:13px;margin-top:6px}
  .cv-nao{margin-top:14px}.cv-nao summary{cursor:pointer;color:var(--ink2);font-size:13.5px}.cv-nao ul{margin:8px 0;padding-left:18px;font-size:14px}.cv-nao li small{color:var(--ink3)}
  @media (max-width:900px){.cv-cartoes,.cv-niveis{grid-template-columns:1fr}}`;

  /* ---------------- palavras-chave (sem IA): mesmo jeito das perguntas do modo Ultimate ---------------- */
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300\u0301]/g, "").normalize("NFC").replace(/\u0451/g, "\u0435").replace(/[^a-z\u0430-\u044f0-9]+/g, " ").trim();
  const casa = (n, w) => { const pre = /\*\s*$/.test(w), t = norm(String(w).replace(/\*\s*$/, "")); if (!t) return false; return new RegExp("(^| )" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (pre ? "" : "( |$)")).test(n); };
  const grupos = (n, gs) => Array.isArray(gs) && gs.length > 0 && gs.every((g) => g.some((w) => casa(n, w)));
  /* devolve "ok" (cumpriu a ordem), "contra" (entendeu-se, mas contraria a ordem) ou "nada" */
  function avalia(o, txt) {
    const n = norm(txt); if (!n) return "nada";
    if (grupos(n, o.aceita) && !(o.nao || []).some((w) => casa(n, w))) return "ok";
    if ((o.contra || []).some((g) => grupos(n, [g]))) return "contra";
    return "nada";
  }
  SIM.ruConvAvalia = avalia;
  SIM.ruConvNorm = norm;

  const le = (k, pad) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? pad : v; } catch (e) { return pad; } };
  const grava = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const cfg = () => { const c = Object.assign({ voz: true, nivel: "facil" }, le(CFG, {}) || {}); if (!NIVEIS.some((x) => x[0] === c.nivel)) c.nivel = "facil"; return c; };
  const poeCfg = (o) => grava(CFG, Object.assign(cfg(), o));
  const naoLista = () => { const l = le(NAO, []); return Array.isArray(l) ? l.filter((x) => x && typeof x.t === "string").slice(-30) : []; };
  const anota = (x) => { const l = naoLista(); l.push(x); grava(NAO, l.slice(-30)); };
  const feitas = () => { const f = le(FEITAS, {}); return f && typeof f === "object" && !Array.isArray(f) ? f : {}; };
  /* guarda a melhor marca de cada história em cada nível */
  const marcaFeita = (cena, nivel, acertos, total) => { const f = feitas(); f[cena] = f[cena] && typeof f[cena] === "object" ? f[cena] : {}; const ant = f[cena][nivel];
    if (!ant || acertos >= (ant.a || 0)) f[cena][nivel] = { a: acertos, t: total, d: new Date().toISOString().slice(0, 10) }; grava(FEITAS, f); };

  /* voz do Jarvis em português (explicações); sem voz em português, nada */
  const vozPt = () => { try { const vs = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^pt(\b|[-_])/i.test(v.lang || "")); return vs.find((v) => /pt[-_]BR/i.test(v.lang) && /natural|neural|online|google/i.test(v.name)) || vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs[0] || null; } catch (e) { return null; } };
  const falaPt = (t) => { const v = vozPt(); if (!v) return false; try { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };
  const temVozRu = () => { try { return !!(SIM.ruVoz && SIM.ruVoz()); } catch (e) { return false; } };
  const nomeJarvis = () => { try { const c = JSON.parse(localStorage.getItem("jarvis:ultimate-cfg") || "{}"); return c && typeof c.nome === "string" ? c.nome.trim().slice(0, 30) : ""; } catch (e) { return ""; } };

  /* gerador de números com semente (para o teste repetir o mesmo sorteio) */
  const gera = (s) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const ICONE_JV = `<svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--cva)" stroke-width="2"/><circle cx="20" cy="20" r="6" fill="var(--cva)" opacity=".8"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6" stroke="var(--cva)" stroke-width="2"/></svg>`;

  function pagina(el, F) {
    const D = SIM.RUC, CN = SIM.ruConvCenas;
    if (!document.getElementById("cv-css")) { const s = document.createElement("style"); s.id = "cv-css"; s.textContent = CSS; document.head.appendChild(s); }
    document.body.classList.add("pg-ferramenta");
    if (!D || !CN) { el.innerHTML = `<p>Os dados da conversação não carregaram.</p>`; return; }
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    /* cenário: sorteado entre as três versões; nos cartões, um sorteio por abertura da página; na conversa, pela semente */
    const VAR = (c) => CN.VARIANTES[c.fundo] || [c.fundo], cartaoVis = {};
    D.cenas.forEach((c) => { const v = VAR(c); cartaoVis[c.id] = v[Math.floor(Math.random() * v.length) % v.length]; });
    const fundoDe = (c) => (st.cena === c && st.cenario ? st.cenario : cartaoVis[c.id]);
    /* os ids dentro de cada desenho levam um sufixo próprio, para dois desenhos na mesma página não trocarem gradientes */
    let nDes = 0;
    const desenho = (nome, baixo) => { const k = "d" + (++nDes); let s = CN[nome](D.placas).replace(/id="([^"]+)"/g, `id="$1-${k}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${k})`); return baixo ? s.replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ') : s; };
    const st = { tela: "escolha", cenario: null, cena: null, passo: 0, vars: {}, rng: gera((Date.now() % 100000) + 7), conta: { ok: 0, contra: 0, nada: 0 }, naoIdx: 0, log: [], ouvindo: false, resp: [] };
    let doUltimate = false; try { doUltimate = sessionStorage.getItem("jarvis:conv-ultimate") === "1"; sessionStorage.removeItem("jarvis:conv-ultimate"); } catch (e) {}
    const nivel = () => cfg().nivel, nivelNome = () => NIVEIS.find((x) => x[0] === nivel())[1];

    function raiz(fundo) {
      el.innerHTML = `<div class="cv" data-fundo="${fundo || ""}"><div class="cv-cab"><h1>Conversação</h1><p>Você responde em russo; o Jarvis faz o papel do personagem.</p></div>
        <div class="cv-op"><button type="button" data-o="voz" aria-pressed="${cfg().voz}">voz ${cfg().voz ? "ligada" : "desligada"}</button><span class="cv-nivtxt">nível: ${nivelNome()}</span>${st.tela !== "escolha" ? `<button type="button" data-o="voltar">← escolher outra conversa</button>` : ""}</div>
        <div class="cv-corpo"></div>
        <details class="cv-nao"><summary>Respostas que o Jarvis não entendeu (<span class="cv-nn"></span>)</summary><p style="font-size:13px;color:var(--ink3);margin:6px 0">Mande esta lista no chat: a palavra que faltou entra nas palavras-chave da ordem (com fonte).</p><ul class="cv-nl"></ul><button type="button" class="cv-bt" data-o="copia">copiar</button> <button type="button" class="cv-bt" data-o="limpa">limpar</button> <span class="cv-nmsg" style="font-size:12.5px;color:var(--ink3)"></span></details>
        <p class="cv-pe">As falas do personagem são frases do <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR; autor e número de cada frase ao passar o mouse e no fim da conversa). As ordens em russo são montadas pelo site, com cada palavra conferida nas fontes do site; a leitura das respostas é feita por palavras-chave, sem inteligência artificial. As traduções para o português são do site; os cenários são desenhos do site. O reconhecimento de voz é o do navegador: no Chrome, o áudio vai para o serviço do Google e o site recebe só o texto.</p></div>`;
      const q = (s) => el.querySelector(s);
      q("[data-o=voz]").onclick = () => { poeCfg({ voz: !cfg().voz }); if (!cfg().voz) { try { speechSynthesis.cancel(); } catch (e) {} } desenha(); };
      const v = q("[data-o=voltar]"); if (v) v.onclick = () => { st.tela = "escolha"; st.cena = null; try { speechSynthesis.cancel(); } catch (e) {} desenha(); };
      q("[data-o=copia]").onclick = () => { const t = naoLista().map((x) => `${x.t}  (ordem: ${x.ordem})`).join("\n"); const msg = q(".cv-nmsg"); try { navigator.clipboard.writeText(t).then(() => { msg.textContent = "Lista copiada."; }, () => { msg.textContent = "Não deu para copiar."; }); } catch (e) { msg.textContent = "Não deu para copiar."; } };
      q("[data-o=limpa]").onclick = () => { grava(NAO, []); pintaNao(); };
      pintaNao();
      return q(".cv-corpo");
    }
    function pintaNao() {
      const l = naoLista(), ul = el.querySelector(".cv-nl"); if (!ul) return;
      el.querySelector(".cv-nn").textContent = l.length; ul.innerHTML = "";
      l.slice().reverse().forEach((x) => { const li = document.createElement("li"); li.textContent = x.t + " "; const sm = document.createElement("small"); sm.textContent = "(ordem: " + x.ordem + ")"; li.appendChild(sm); ul.appendChild(li); });
    }
    function jarvis(corpo, texto) { const d = document.createElement("div"); d.className = "cv-jv"; d.innerHTML = `${ICONE_JV}<div><b>Jarvis</b><p></p></div>`; d.querySelector("p").textContent = texto; corpo.appendChild(d); if (cfg().voz) falaPt(texto); return d; }

    function telaEscolha() {
      const corpo = raiz("");
      const nome = nomeJarvis();
      jarvis(corpo, doUltimate ? `Modo conversação em russo. ${nome ? nome + ", qual" : "Qual"} conversa você quer: 1, 2 ou 3?` : `${nome ? nome + ", você" : "Você"} quer escolher a conversa 1, 2 ou 3?`);
      doUltimate = false;
      const g = document.createElement("div"); g.className = "cv-cartoes"; const f = feitas();
      D.cenas.forEach((c) => { const b = document.createElement("button"); b.type = "button"; b.className = "cv-cartao"; b.dataset.cena = c.id;
        const selos = NIVEIS.map(([k, nm]) => { const x = f[c.id] && f[c.id][k]; return `<i class="cv-selo${x ? " ok" : ""}" data-niv="${k}">${x ? "✓ " : ""}${nm}${x ? ` · ${x.a}/${x.t}` : ""}</i>`; }).join("");
        b.innerHTML = `${desenho(fundoDe(c))}<b>${c.n}. ${esc(c.nome)}</b><span>Eu sou ${esc(c.papel)}.</span><span class="cv-selos">${selos}</span>`; b.onclick = () => abre(c.id); g.appendChild(b); });
      corpo.appendChild(g);
    }
    function abre(id, semente) {
      const c = D.cenas.find((x) => x.id === id); if (!c) return;
      if (semente != null) st.rng = gera(semente);
      st.cena = c; st.passo = 0; st.tela = "intro"; st.avisouVoz = false; st.conta = { ok: 0, contra: 0, nada: 0 }; st.log = []; st.vars = {}; st.resp = [];
      Object.entries(c.sorteio).forEach(([k, vs]) => { st.vars[k] = vs[Math.floor(st.rng() * vs.length) % vs.length]; });
      const vv = VAR(c); st.cenario = vv[Math.floor(st.rng() * vv.length) % vv.length];
      desenha();
    }
    const escolhe = (bloco) => (bloco && !Array.isArray(bloco) && bloco.vars) ? bloco.v[bloco.vars.map((v) => st.vars[v]).join("|")] : bloco;
    const resolve = (partes) => (partes || []).map((pt) => escolhe(pt)).filter(Boolean);
    const ordemAtual = () => { const p = st.cena && st.tela === "cena" && st.cena.passos[st.passo]; return p ? escolhe(p.ordem) : null; };
    const frase = (i) => D.frases[i];

    function telaIntro() {
      const c = st.cena, corpo = raiz(fundoDe(c));
      const pal = document.createElement("div"); pal.className = "cv-palco"; pal.innerHTML = desenho(fundoDe(c)); corpo.appendChild(pal);
      jarvis(corpo, c.intro);
      const nv = document.createElement("div"); nv.className = "cv-niveis";
      const av = document.createElement("p"); av.className = "cv-avdif"; av.style.cssText = "font-size:13px;color:var(--ink2);margin:-6px 0 12px";
      const avisoDificil = () => { av.textContent = nivel() === "dificil" && !cfg().voz ? "Com a voz desligada, no difícil a fala aparece escrita." : nivel() === "dificil" && !temVozRu() ? "Este navegador não tem voz russa: no difícil, a fala vai aparecer escrita (não dá para ouvir)." : ""; };
      NIVEIS.forEach(([k, nm, ds]) => { const b = document.createElement("button"); b.type = "button"; b.className = "cv-niv"; b.dataset.niv = k; b.setAttribute("aria-pressed", String(nivel() === k)); b.innerHTML = `<b>${nm}</b><span>${ds}</span>`;
        b.onclick = () => { poeCfg({ nivel: k }); nv.querySelectorAll(".cv-niv").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); const s = el.querySelector(".cv-nivtxt"); if (s) s.textContent = "nível: " + nm; avisoDificil(); }; nv.appendChild(b); });
      corpo.appendChild(nv); corpo.appendChild(av); avisoDificil();
      const b = document.createElement("div"); b.className = "cv-op"; b.innerHTML = `<button type="button" class="cv-bt forte" data-o="comeca">Começar a conversa</button>`; corpo.appendChild(b);
      b.querySelector("[data-o=comeca]").onclick = () => { st.tela = "cena"; try { speechSynthesis.cancel(); } catch (e) {} desenha(); npcFala(falasDoPasso()); };
    }
    const falasDoPasso = () => { const p = st.cena.passos[st.passo]; return p ? resolve(p.fala) : []; };

    let LOG = null, PAL = null;
    /* no difícil, o texto fica escondido; aparece se não houver como ouvir (sem voz russa ou com a voz desligada) */
    const soVoz = () => nivel() === "dificil" && cfg().voz && temVozRu();
    function msgNpc(ids) {
      ids.forEach((i) => { const f = frase(i); if (!f) return; st.log.push({ q: "npc", i });
        const d = document.createElement("div"); d.className = "cv-m npc"; d.dataset.f = i; d.title = `Tatoeba nº ${i}, de ${f.autor} (${f.lic})`;
        const t = document.createElement("span"); t.lang = "ru";
        if (soVoz()) { t.className = "cv-so"; t.textContent = "🔊 (só a voz)"; } else t.textContent = f.ru;
        d.appendChild(t);
        const bo = document.createElement("button"); bo.type = "button"; bo.textContent = soVoz() ? "ouvir de novo" : "🔊"; bo.title = "ouvir"; bo.onclick = () => SIM.ruFala(f.ru); d.appendChild(bo);
        if (nivel() === "facil") { const tr = document.createElement("small"); tr.className = "cv-tr"; tr.textContent = f.pt; d.appendChild(tr); }
        LOG.appendChild(d); });
      LOG.scrollTop = LOG.scrollHeight;
    }
    function npcFala(ids) {
      if (!ids || !ids.length) return;
      msgNpc(ids);
      if (cfg().voz) { const ok = SIM.ruFala(ids.map((i) => frase(i).ru).join(" ")); if (PAL) { PAL.classList.add("fala"); setTimeout(() => PAL && PAL.classList.remove("fala"), 600 + 700 * ids.length); } if (!ok && !st.avisouVoz) { st.avisouVoz = true; aviso("Este navegador não tem voz russa: leia a fala na tela."); } }
    }
    function aviso(t) { const a = document.createElement("div"); a.className = "cv-aviso"; a.textContent = t; LOG.appendChild(a); LOG.scrollTop = LOG.scrollHeight; }
    function msgEu(t, tipo) { const d = document.createElement("div"); d.className = "cv-m eu " + tipo; d.textContent = t; LOG.appendChild(d); LOG.scrollTop = LOG.scrollHeight; st.log.push({ q: "eu", t, tipo }); }

    function telaCena() {
      const c = st.cena, corpo = raiz(fundoDe(c));
      PAL = document.createElement("div"); PAL.className = "cv-palco baixo"; PAL.innerHTML = desenho(fundoDe(c), true); corpo.appendChild(PAL);
      LOG = document.createElement("div"); LOG.className = "cv-log"; LOG.setAttribute("aria-live", "polite"); corpo.appendChild(LOG);
      const baixo = document.createElement("div"); baixo.className = "cv-baixo"; corpo.appendChild(baixo);
      pintaOrdem();
    }
    function pintaOrdem() {
      const baixo = el.querySelector(".cv-baixo"); if (!baixo) return;
      const o = ordemAtual(); baixo.innerHTML = "";
      if (!o) { return fim(baixo); }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition, fac = nivel() === "facil";
      baixo.innerHTML = `<div class="cv-ordem"><b>Ordem</b><p class="cv-ord" lang="ru"></p><small class="cv-ordpt"${fac ? "" : " hidden"}></small></div>
        <div class="cv-resp"><input type="text" lang="ru" autocomplete="off" spellcheck="false" aria-label="sua resposta em russo" placeholder="resposta em russo">
        <button type="button" class="cv-bt forte" data-o="manda">Responder</button>${SR ? `<button type="button" class="cv-bt cv-mic" data-o="mic" aria-pressed="false">🎤 falar em russo</button>` : ""}
        <button type="button" class="cv-bt" data-o="tec">teclado russo</button>${fac ? `<button type="button" class="cv-bt" data-o="dica">dica</button>` : ""}</div>
        <div class="cv-tec" hidden>${F.tecladoRu()}</div><div class="cv-dica" style="font-size:14px;color:var(--ink2);margin-top:6px"></div>${SR ? "" : `<p style="font-size:12.5px;color:var(--ink3);margin:6px 0 0">Este navegador não reconhece voz: responda digitando.</p>`}`;
      const q = (s) => baixo.querySelector(s), inp = q("input");
      q(".cv-ord").textContent = o.ru; q(".cv-ordpt").textContent = o.pt;
      q("[data-o=tec]").onclick = () => { const t = q(".cv-tec"); t.hidden = !t.hidden; };
      F.ligaTecladoRu(baixo, inp);
      const dc = q("[data-o=dica]"); if (dc) dc.onclick = () => { const d = q(".cv-dica"); if (o.dica && frase(o.dica)) { d.textContent = "Uma resposta possível (Tatoeba): "; const b = document.createElement("b"); b.lang = "ru"; b.textContent = frase(o.dica).ru; d.appendChild(b); } else { d.textContent = "Sem frase-modelo na fonte para esta ordem: use as palavras da própria ordem, falando de você."; } };
      const manda = () => { const t = inp.value.trim(); if (!t) return; inp.value = ""; responde(t); };
      q("[data-o=manda]").onclick = manda; inp.addEventListener("keydown", (e) => { if (e.key === "Enter") manda(); });
      const mic = q("[data-o=mic]");
      if (mic) mic.onclick = () => {
        if (st.ouvindo && st.rec) { try { st.rec.stop(); } catch (e) {} return; }
        try { const r = new SR(); st.rec = r; r.lang = "ru-RU"; r.interimResults = false; r.maxAlternatives = 1;
          r.onresult = (ev) => { const t = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : ""; if (t) responde(t); };
          r.onend = () => { st.ouvindo = false; mic.setAttribute("aria-pressed", "false"); mic.textContent = "🎤 falar em russo"; };
          r.onerror = (ev) => { aviso(ev && ev.error === "not-allowed" ? "O navegador não deixou usar o microfone." : "Não deu para ouvir: tente de novo ou digite."); };
          st.ouvindo = true; mic.setAttribute("aria-pressed", "true"); mic.textContent = "ouvindo… (clique para parar)"; r.start();
        } catch (e) { aviso("Não deu para ligar o microfone: responda digitando."); }
      };
      inp.focus({ preventScroll: true });
    }
    function responde(t) {
      if (st.tela !== "cena") return null;
      const o = ordemAtual(); if (!o) return null;
      const r = SIM.ruConvAvalia(o, t);
      msgEu(t, r);
      st.conta[r]++;
      if (r === "ok") {
        st.passo++;
        const prox = st.cena.passos[st.passo];
        npcFala(prox ? falasDoPasso() : resolve(st.cena.fim));
        pintaOrdem();
      } else if (r === "contra") {
        aviso("Ordem não cumprida: releia a ordem e responda o que ela pede.");
      } else {
        const i = D.naoEntendi[st.naoIdx++ % D.naoEntendi.length]; npcFala([i]);
        anota({ t: String(t).slice(0, 120), cena: st.cena.id, passo: st.passo + 1, ordem: o.ru, d: new Date().toISOString().slice(0, 10) }); pintaNao();
      }
      return r;
    }
    /* perguntas de compreensão: a ordem das opções é sorteada; a certa é a do sorteio da conversa */
    const certaDe = (q) => (q.var ? st.vars[q.var] : q.certa);
    function respondePergunta(qi, v) {
      const c = st.cena, qs = el.querySelector(".cv-qs"); if (!qs || st.resp[qi] != null || !c.perguntas[qi]) return null;
      const q = c.perguntas[qi], certa = certaDe(q), d = qs.querySelector(`[data-q="${qi}"]`);
      st.resp[qi] = v; d.querySelectorAll("button").forEach((b) => { b.disabled = true; if (b.dataset.v === certa) b.classList.add("certa"); else if (b.dataset.v === v) b.classList.add("errada"); });
      d.querySelector("small").textContent = v === certa ? "Isso mesmo." : "Não: a resposta era “" + q.ops.find((o) => o[0] === certa)[1] + "”.";
      if (c.perguntas.every((x, k) => st.resp[k] != null)) fecha();
      return v === certa;
    }
    function fim(baixo) {
      const c = st.cena;
      st.tela = "perguntas"; st.resp = [];
      baixo.innerHTML = `<div class="cv-fim"><h2>Conversa concluída ✓</h2><p>Ordens cumpridas: ${c.passos.length}. Respostas que contrariaram a ordem: ${st.conta.contra}. Respostas não entendidas: ${st.conta.nada}. Agora, ${c.perguntas.length === 1 ? "uma pergunta" : c.perguntas.length + " perguntas"} para ver se você entendeu o que eu disse:</p><div class="cv-qs"></div><div class="cv-res"></div></div>`;
      const qs = baixo.querySelector(".cv-qs");
      c.perguntas.forEach((q, qi) => {
        const d = document.createElement("div"); d.className = "cv-q"; d.dataset.q = qi; d.innerHTML = `<b></b><div class="cv-ops"></div><small></small>`; d.querySelector("b").textContent = q.q;
        const ops = q.ops.slice(); for (let k = ops.length - 1; k > 0; k--) { const j = Math.floor(st.rng() * (k + 1)) % (k + 1); [ops[k], ops[j]] = [ops[j], ops[k]]; }
        ops.forEach((o) => { const b = document.createElement("button"); b.type = "button"; b.dataset.v = o[0]; b.textContent = o[1]; b.onclick = () => respondePergunta(qi, o[0]); d.querySelector(".cv-ops").appendChild(b); });
        qs.appendChild(d);
      });
    }
    function fecha() {
      const c = st.cena, ids = [...new Set(st.log.filter((x) => x.q === "npc").map((x) => x.i))];
      const ac = c.perguntas.filter((q, qi) => st.resp[qi] === certaDe(q)).length;
      marcaFeita(c.id, nivel(), ac, c.perguntas.length); st.tela = "fim";
      const res = el.querySelector(".cv-res");
      res.innerHTML = `<p><b>${ac} de ${c.perguntas.length}</b> nas perguntas. A conversa ficou marcada como concluída no nível ${nivelNome().toLowerCase()}.</p>
        <button type="button" class="cv-bt forte" data-o="denovo">De novo (as ordens e os comentários mudam)</button> <button type="button" class="cv-bt" data-o="outra">Outra conversa</button>${nivel() !== "facil" ? ` <button type="button" class="cv-bt" data-o="ver">ver o que foi dito, com a tradução</button>` : ""}
        <p class="cv-pe">Frases do Tatoeba nesta conversa: ${ids.map((i) => `nº ${i} (${esc(frase(i).autor)})`).join(", ")}.</p>`;
      res.querySelector("[data-o=denovo]").onclick = () => abre(c.id);
      res.querySelector("[data-o=outra]").onclick = () => { st.tela = "escolha"; desenha(); };
      const ver = res.querySelector("[data-o=ver]"); if (ver) ver.onclick = () => { el.querySelectorAll(".cv-m.npc").forEach((m) => { const f = frase(m.dataset.f), s = m.querySelector("span"); if (f && s) { s.className = ""; s.textContent = f.ru; if (!m.querySelector(".cv-tr")) { const tr = document.createElement("small"); tr.className = "cv-tr"; tr.textContent = f.pt; m.appendChild(tr); } } }); ver.remove(); };
    }
    function desenha() { LOG = null; PAL = null; if (st.tela === "escolha") telaEscolha(); else if (st.tela === "intro") telaIntro(); else telaCena(); }

    desenha();
    window.RUCONV = { abre, responde, pergunta: respondePergunta, comeca: () => { const b = el.querySelector("[data-o=comeca]"); if (b) b.click(); },
      estado: () => ({ tela: st.tela, cena: st.cena && st.cena.id, cenario: st.cenario, passo: st.passo, vars: Object.assign({}, st.vars), conta: Object.assign({}, st.conta), ordem: ordemAtual(), resp: st.resp.slice(), nivel: nivel(), certas: st.cena ? st.cena.perguntas.map(certaDe) : [] }) };
    F.aoSair(() => { document.body.classList.remove("pg-ferramenta"); delete window.RUCONV; try { st.rec && st.rec.abort(); } catch (e) {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} });
  }
  window.PAGINAS = window.PAGINAS || {}; window.PAGINAS.conversaRu = pagina;
})();
