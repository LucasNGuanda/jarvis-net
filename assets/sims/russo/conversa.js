/* Conversação (aba-ferramenta do Russo, #/russo-conversa; pedido do autor, 22/12/2026).
   O Jarvis vira um personagem (atendente do café, alguém na rua, um colega novo). Ele fala em russo; embaixo aparece uma
   ORDEM, sempre em russo, e o aluno tem de obedecer respondendo em russo, falando (reconhecimento de voz do navegador,
   ru-RU) ou digitando (teclado cirílico da tela). A resposta é lida por palavras-chave, sem IA:
     - cumpriu a ordem → a cena anda;
     - entendeu-se a resposta, mas ela contraria a ordem (pediu cartão quando a ordem mandava dinheiro) → "ordem não cumprida";
     - nada reconhecido → o personagem diz que não entendeu, e a resposta fica guardada (rus:conversa-naoentendi) para o
       autor mandar e a palavra que faltou entrar na lista.
   Todos os dados vêm de assets/sims/russo/conversa-dados.js (SIM.RUC, GERADO por tools/russo/gera-conversa.py): as falas
   são frases do Tatoeba, literais; as ordens são montadas pelo site, com cada palavra conferida nas fontes; as traduções
   são do site. Este arquivo não traz palavra russa nenhuma.
   Voz: o personagem só fala com voz russa do navegador (SIM.ruFala); a explicação do Jarvis, só com voz em português.
   Sem a voz, só o texto. Configurações em rus:conversa (voz ligada, tradução à mostra). */
(function () {
  "use strict";
  const CFG = "rus:conversa", NAO = "rus:conversa-naoentendi";
  const CSS = `
  body.pg-ferramenta .menu{display:none}body.pg-ferramenta .pagina{max-width:none}body.pg-ferramenta .principal{margin-left:0;padding-left:32px;padding-right:32px;padding-bottom:40px}
  .cv{--cv1:#1c2433;--cv2:#11161f;--cva:var(--mR);max-width:1180px;margin:0 auto;border-radius:18px;padding:18px 20px 22px;background:linear-gradient(180deg,color-mix(in srgb,var(--cv1) 70%,var(--card)),var(--card));border:1px solid var(--line);transition:background .6s ease}
  .cv[data-fundo=cafe]{--cv1:#4a2f1c;--cva:#e0a64e}.cv[data-fundo=rua]{--cv1:#1b2a4a;--cva:#ef5350}.cv[data-fundo=escola]{--cv1:#1f4030;--cva:#61d168}
  .cv-cab{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0 0 12px}.cv-cab h1{margin:0;font-size:28px}.cv-cab p{margin:0;color:var(--ink2);font-size:14px}
  .cv-op{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
  .cv-op button,.cv-bt{appearance:none;border:1px solid var(--line);background:var(--bg2);color:var(--ink2);border-radius:999px;padding:6px 14px;font:500 13px var(--f-text);cursor:pointer}
  .cv-op button[aria-pressed=true]{background:color-mix(in srgb,var(--cva) 26%,var(--card));border-color:var(--cva);color:var(--ink)}
  .cv-bt.forte{background:color-mix(in srgb,var(--cva) 30%,var(--card));border-color:var(--cva);color:var(--ink);font-weight:600}
  .cv-bt:disabled{opacity:.45;cursor:default}
  .cv-jv{display:flex;gap:12px;align-items:flex-start;background:var(--bg2);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 14px}
  .cv-jv b{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--cva);margin-bottom:3px}.cv-jv p{margin:0;font-size:15px;line-height:1.55}
  .cv-jv svg{flex:none}
  .cv-cartoes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
  .cv-cartao{appearance:none;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:0 0 12px;cursor:pointer;overflow:hidden;color:var(--ink);transition:transform .2s,border-color .2s}
  .cv-cartao:hover,.cv-cartao:focus-visible{transform:translateY(-3px);border-color:var(--cva);outline:none}
  .cv-cartao svg{display:block;width:100%;height:auto}.cv-cartao b{display:block;font-size:17px;margin:10px 14px 2px}.cv-cartao span{display:block;font-size:13px;color:var(--ink2);margin:0 14px}
  .cv-palco{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--line);margin:0 0 12px}.cv-palco svg{display:block;width:100%;height:auto}.cv-palco.baixo svg{height:210px}
  .cv-log{display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto;padding:4px 2px;margin:0 0 12px}
  .cv-m{max-width:78%;padding:8px 12px;border-radius:14px;font-size:16px;line-height:1.45}
  .cv-m.npc{align-self:flex-start;background:var(--bg2);border:1px solid var(--line)}.cv-m.eu{align-self:flex-end;background:color-mix(in srgb,var(--cva) 22%,var(--card));border:1px solid color-mix(in srgb,var(--cva) 50%,var(--line))}
  .cv-m.eu.contra{background:color-mix(in srgb,#e0a64e 22%,var(--card));border-color:#e0a64e}.cv-m.eu.nada{opacity:.75;border-style:dashed}
  .cv-m small[hidden]{display:none}.cv-m small{display:block;font-size:12.5px;color:var(--ink3);margin-top:3px}.cv-m .cv-tr{color:var(--ink2);font-size:13px}
  .cv-m button{appearance:none;border:none;background:none;color:var(--ink3);cursor:pointer;font-size:13px;padding:0 0 0 6px}
  .cv-aviso{align-self:center;font-size:13px;color:var(--ink2);background:color-mix(in srgb,#e0a64e 14%,var(--card));border:1px solid #e0a64e;border-radius:10px;padding:5px 10px;max-width:90%}
  .cv-ordem{border:2px solid var(--cva);border-radius:14px;padding:10px 14px;background:color-mix(in srgb,var(--cva) 10%,var(--card));margin:0 0 10px}
  .cv-ordem b{display:block;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--cva)}.cv-ordem p{margin:2px 0 0;font-size:21px;font-weight:600}
  .cv-ordem small{display:block;color:var(--ink2);font-size:13px;margin-top:3px}
  .cv-resp{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.cv-resp input{flex:1;min-width:240px;font:500 17px var(--f-text);padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink)}
  .cv-mic[aria-pressed=true]{background:color-mix(in srgb,#ef5350 30%,var(--card));border-color:#ef5350;color:var(--ink)}
  .cv-pe{font-size:12px;color:var(--ink3);line-height:1.55;margin-top:14px}.cv-pe a{color:var(--ink2)}
  .cv-fim{text-align:center;padding:12px}.cv-fim b{font-size:20px;display:block;margin-bottom:6px}.cv-fim p{color:var(--ink2);margin:0 0 10px}
  .cv-nao{margin-top:14px}.cv-nao summary{cursor:pointer;color:var(--ink2);font-size:13.5px}.cv-nao ul{margin:8px 0;padding-left:18px;font-size:14px}.cv-nao li small{color:var(--ink3)}
  .cv-vapor{animation:cvVapor 3.2s ease-in-out infinite}.cv-vapor.b{animation-delay:1.1s}.cv-vapor.c{animation-delay:2.1s}
  @keyframes cvVapor{0%{opacity:0;transform:translateY(8px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-18px)}}
  .cv-luz{animation:cvLuz 4s ease-in-out infinite}@keyframes cvLuz{50%{opacity:.55}}
  .cv-boca{transform-origin:center;transform-box:fill-box}.cv-palco.fala .cv-boca{animation:cvBoca .22s ease-in-out infinite alternate}@keyframes cvBoca{to{transform:scaleY(2.6)}}
  .cv-folha{animation:cvFolha 5s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes cvFolha{50%{transform:rotate(2deg)}}
  @media (prefers-reduced-motion:reduce){.cv-vapor,.cv-luz,.cv-folha,.cv-palco.fala .cv-boca{animation:none}.cv-cartao{transition:none}}
  @media (max-width:900px){.cv-cartoes{grid-template-columns:1fr}}`;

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
  const cfg = () => Object.assign({ voz: true, trad: false }, le(CFG, {}) || {});
  const poeCfg = (o) => grava(CFG, Object.assign(cfg(), o));
  const naoLista = () => { const l = le(NAO, []); return Array.isArray(l) ? l.filter((x) => x && typeof x.t === "string").slice(-30) : []; };
  const anota = (x) => { const l = naoLista(); l.push(x); grava(NAO, l.slice(-30)); };

  /* voz do Jarvis em português (explicações); sem voz em português, nada */
  const vozPt = () => { try { const vs = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^pt(\b|[-_])/i.test(v.lang || "")); return vs.find((v) => /pt[-_]BR/i.test(v.lang) && /natural|neural|online|google/i.test(v.name)) || vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs[0] || null; } catch (e) { return null; } };
  const falaPt = (t) => { const v = vozPt(); if (!v) return false; try { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };
  const nomeJarvis = () => { try { const c = JSON.parse(localStorage.getItem("jarvis:ultimate-cfg") || "{}"); return c && typeof c.nome === "string" ? c.nome.trim().slice(0, 30) : ""; } catch (e) { return ""; } };

  /* gerador de números com semente (para o teste repetir o mesmo sorteio) */
  const gera = (s) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };

  /* ---------------- cenários (desenhos do site) ---------------- */
  const pessoa = (x, y, cor, extra) => `<g transform="translate(${x},${y})"><rect x="-26" y="40" width="52" height="78" rx="20" fill="${cor}"/>${extra || ""}<circle cx="0" cy="18" r="24" fill="#f1c9a5"/><path d="M-24 12c4-22 44-22 48 0-8-6-40-6-48 0z" fill="#3b2a20"/><circle cx="-8" cy="17" r="2.6" fill="#222"/><circle cx="8" cy="17" r="2.6" fill="#222"/><rect class="cv-boca" x="-6" y="28" width="12" height="2.4" rx="1.2" fill="#8a3b2e"/></g>`;
  const CENARIO = {
    cafe: () => `<svg viewBox="0 0 900 260" aria-label="cenário: café"><defs><linearGradient id="cvc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a22"/><stop offset="1" stop-color="#2c1c12"/></linearGradient></defs><rect width="900" height="260" fill="url(#cvc1)"/>
      ${[120, 300, 480, 660, 840].map((x) => `<g class="cv-luz"><path d="M${x} 0v26" stroke="#2a1a10" stroke-width="2"/><path d="M${x - 16} 26h32l-8 14h-16z" fill="#e0a64e"/><ellipse cx="${x}" cy="44" rx="40" ry="10" fill="#e0a64e" opacity=".18"/></g>`).join("")}
      <rect x="40" y="62" width="250" height="90" rx="8" fill="#1f140c" stroke="#7a5332" stroke-width="3"/>${[0, 1, 2].map((i) => `<g transform="translate(${70 + i * 75},92)"><path d="M0 0h34l-4 30h-26z" fill="#e8dccb"/><path d="M34 6c12 0 12 16 0 16" fill="none" stroke="#e8dccb" stroke-width="3"/></g>`).join("")}
      ${pessoa(560, 70, "#7a2e2e", `<path d="M-20 60h40v58h-40z" fill="#efe6d8"/>`)}
      <rect x="0" y="182" width="900" height="78" fill="#6b4426"/><rect x="0" y="176" width="900" height="10" fill="#8c5a32"/>
      <g transform="translate(700,120)"><rect x="0" y="0" width="90" height="62" rx="6" fill="#9aa3ad"/><rect x="10" y="10" width="70" height="16" rx="3" fill="#3a3f46"/><path d="M30 62v-14h30v14" fill="#3a3f46"/></g>
      <g transform="translate(400,140)"><path d="M0 0h44l-6 38h-32z" fill="#f5efe6"/><path d="M44 10c14 0 14 20 0 20" fill="none" stroke="#f5efe6" stroke-width="4"/><path class="cv-vapor" d="M14 -6c-6-10 6-14 0-24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><path class="cv-vapor b" d="M26 -6c-6-10 6-14 0-24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><path class="cv-vapor c" d="M36 -4c-6-10 6-14 0-22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g></svg>`,
    rua: () => `<svg viewBox="0 0 900 260" aria-label="cenário: rua"><defs><linearGradient id="cvr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22325a"/><stop offset="1" stop-color="#5a4a6e"/></linearGradient></defs><rect width="900" height="260" fill="url(#cvr1)"/>
      ${[[20, 60, 120], [150, 30, 100], [260, 80, 130], [600, 40, 110], [720, 70, 160]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="#1a2238"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${x + 12 + (k % 3) * (w - 30) / 2}" y="${y + 14 + Math.floor(k / 3) * 30}" width="12" height="14" fill="#e8c86a" opacity="${(k * 7 % 5) > 1 ? .8 : .15}"/>`).join("")}`).join("")}
      <rect x="0" y="200" width="900" height="60" fill="#2d2d36"/><path d="M0 230h900" stroke="#c9c9d2" stroke-width="3" stroke-dasharray="30 24" opacity=".5"/>
      <g transform="translate(470,60)"><path d="M0 0v140" stroke="#555" stroke-width="5"/><circle cx="0" cy="-2" r="26" fill="#ef5350"/><text x="0" y="8" text-anchor="middle" style="font:800 30px var(--f-text);fill:#fff">M</text></g>
      <g transform="translate(820,70)" class="cv-luz"><path d="M0 0v130" stroke="#444" stroke-width="5"/><path d="M0 0h-24" stroke="#444" stroke-width="5"/><ellipse cx="-26" cy="8" rx="12" ry="6" fill="#ffe8a0"/><ellipse cx="-26" cy="40" rx="40" ry="40" fill="#ffe8a0" opacity=".1"/></g>
      ${pessoa(330, 82, "#3d5a80", `<path d="M-26 60h52" stroke="#2b4160" stroke-width="10"/>`)}</svg>`,
    escola: () => `<svg viewBox="0 0 900 260" aria-label="cenário: escola"><defs><linearGradient id="cve1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f0"/><stop offset="1" stop-color="#cdebf9"/></linearGradient></defs><rect width="900" height="260" fill="url(#cve1)"/>
      <circle cx="80" cy="50" r="26" fill="#ffe27a"/>
      <g transform="translate(500,40)"><rect x="0" y="40" width="340" height="150" fill="#d98b5f"/><path d="M-12 44l182-44 182 44z" fill="#8c4a33"/>${Array.from({ length: 8 }, (_, k) => `<rect x="${24 + (k % 4) * 80}" y="${64 + Math.floor(k / 4) * 54}" width="40" height="32" fill="#e8f4fb" stroke="#fff" stroke-width="3"/>`).join("")}<rect x="150" y="140" width="40" height="50" fill="#5a3322"/></g>
      <rect x="0" y="210" width="900" height="50" fill="#6fae5a"/>
      <g class="cv-folha" transform="translate(120,90)"><rect x="-8" y="60" width="16" height="70" fill="#7a5232"/><circle cx="0" cy="40" r="46" fill="#3e8e4a"/><circle cx="-30" cy="62" r="30" fill="#4aa058"/><circle cx="30" cy="62" r="30" fill="#4aa058"/></g>
      ${pessoa(330, 92, "#4a6fa5", `<rect x="22" y="50" width="16" height="40" rx="5" fill="#c0392b"/>`)}</svg>`,
  };
  const ICONE_JV = `<svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--cva)" stroke-width="2"/><circle cx="20" cy="20" r="6" fill="var(--cva)" opacity=".8"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6" stroke="var(--cva)" stroke-width="2"/></svg>`;

  function pagina(el, F) {
    const D = SIM.RUC;
    if (!document.getElementById("cv-css")) { const s = document.createElement("style"); s.id = "cv-css"; s.textContent = CSS; document.head.appendChild(s); }
    document.body.classList.add("pg-ferramenta");
    if (!D) { el.innerHTML = `<p>Os dados da conversação não carregaram.</p>`; return; }
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const st = { tela: "escolha", cena: null, passo: 0, vars: {}, rng: gera((Date.now() % 100000) + 7), conta: { ok: 0, contra: 0, nada: 0 }, naoIdx: 0, log: [], ouvindo: false };

    function raiz(fundo) {
      el.innerHTML = `<div class="cv" data-fundo="${fundo || ""}"><div class="cv-cab"><h1>Conversação</h1><p>Você responde em russo; o Jarvis faz o papel do personagem.</p></div>
        <div class="cv-op"><button type="button" data-o="voz" aria-pressed="${cfg().voz}">voz ${cfg().voz ? "ligada" : "desligada"}</button><button type="button" data-o="trad" aria-pressed="${cfg().trad}">tradução ${cfg().trad ? "à mostra" : "escondida"}</button>${st.tela !== "escolha" ? `<button type="button" data-o="voltar">← escolher outra história</button>` : ""}</div>
        <div class="cv-corpo"></div>
        <details class="cv-nao"><summary>Respostas que o Jarvis não entendeu (<span class="cv-nn"></span>)</summary><p style="font-size:13px;color:var(--ink3);margin:6px 0">Mande esta lista no chat: a palavra que faltou entra nas palavras-chave da ordem (com fonte).</p><ul class="cv-nl"></ul><button type="button" class="cv-bt" data-o="copia">copiar</button> <button type="button" class="cv-bt" data-o="limpa">limpar</button> <span class="cv-nmsg" style="font-size:12.5px;color:var(--ink3)"></span></details>
        <p class="cv-pe">As falas do personagem são frases do <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR; autor e número de cada frase ao passar o mouse e no fim da história). As ordens em russo são montadas pelo site, com cada palavra conferida nas fontes do site; a leitura das respostas é feita por palavras-chave, sem inteligência artificial. As traduções para o português são do site. O reconhecimento de voz é o do navegador: no Chrome, o áudio vai para o serviço do Google e o site recebe só o texto.</p></div>`;
      const q = (s) => el.querySelector(s);
      q("[data-o=voz]").onclick = () => { poeCfg({ voz: !cfg().voz }); if (!cfg().voz) { try { speechSynthesis.cancel(); } catch (e) {} } desenha(); };
      q("[data-o=trad]").onclick = () => { poeCfg({ trad: !cfg().trad }); desenha(); };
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
      jarvis(corpo, `${nome ? nome + ", você" : "Você"} quer escolher a história 1, 2 ou 3?`);
      const g = document.createElement("div"); g.className = "cv-cartoes";
      D.cenas.forEach((c) => { const b = document.createElement("button"); b.type = "button"; b.className = "cv-cartao"; b.dataset.cena = c.id; b.innerHTML = `${CENARIO[c.fundo]()}<b>${c.n}. ${esc(c.nome)}</b><span>Eu sou ${esc(c.papel)}.</span>`; b.onclick = () => abre(c.id); g.appendChild(b); });
      corpo.appendChild(g);
    }
    function abre(id, semente) {
      const c = D.cenas.find((x) => x.id === id); if (!c) return;
      if (semente != null) st.rng = gera(semente);
      st.cena = c; st.passo = 0; st.tela = "intro"; st.avisouVoz = false; st.conta = { ok: 0, contra: 0, nada: 0 }; st.log = []; st.vars = {};
      Object.entries(c.sorteio).forEach(([k, vs]) => { st.vars[k] = vs[Math.floor(st.rng() * vs.length) % vs.length]; });
      desenha();
    }
    const escolhe = (bloco) => (bloco && !Array.isArray(bloco) && bloco.vars) ? bloco.v[bloco.vars.map((v) => st.vars[v]).join("|")] : bloco;
    const ordemAtual = () => { const p = st.cena && st.cena.passos[st.passo]; return p ? escolhe(p.ordem) : null; };
    const frase = (i) => D.frases[i];

    function telaIntro() {
      const c = st.cena, corpo = raiz(c.fundo);
      const pal = document.createElement("div"); pal.className = "cv-palco"; pal.innerHTML = CENARIO[c.fundo](); corpo.appendChild(pal);
      jarvis(corpo, c.intro);
      const b = document.createElement("div"); b.className = "cv-op"; b.innerHTML = `<button type="button" class="cv-bt forte" data-o="comeca">Começar a história</button>`; corpo.appendChild(b);
      b.querySelector("[data-o=comeca]").onclick = () => { st.tela = "cena"; try { speechSynthesis.cancel(); } catch (e) {} desenha(); npcFala(falasDoPasso()); };
    }
    const falasDoPasso = () => { const p = st.cena.passos[st.passo]; return p ? (escolhe(p.fala) || []) : []; };

    let LOG = null, PAL = null;
    function msgNpc(ids) {
      ids.forEach((i) => { const f = frase(i); if (!f) return; st.log.push({ q: "npc", i });
        const d = document.createElement("div"); d.className = "cv-m npc"; d.title = `Tatoeba nº ${i}, de ${f.autor} (${f.lic})`;
        const t = document.createElement("span"); t.textContent = f.ru; d.appendChild(t);
        const bo = document.createElement("button"); bo.type = "button"; bo.textContent = "🔊"; bo.title = "ouvir"; bo.onclick = () => SIM.ruFala(f.ru); d.appendChild(bo);
        const tr = document.createElement("small"); tr.className = "cv-tr"; tr.textContent = f.pt; tr.hidden = !cfg().trad; d.appendChild(tr);
        if (!cfg().trad) { const bt = document.createElement("button"); bt.type = "button"; bt.textContent = "traduzir"; bt.onclick = () => { tr.hidden = false; bt.remove(); }; d.appendChild(bt); }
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
      const c = st.cena, corpo = raiz(c.fundo);
      PAL = document.createElement("div"); PAL.className = "cv-palco baixo"; PAL.innerHTML = CENARIO[c.fundo]().replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" '); corpo.appendChild(PAL);
      LOG = document.createElement("div"); LOG.className = "cv-log"; LOG.setAttribute("aria-live", "polite"); corpo.appendChild(LOG);
      const baixo = document.createElement("div"); baixo.className = "cv-baixo"; corpo.appendChild(baixo);
      pintaOrdem();
    }
    function pintaOrdem() {
      const baixo = el.querySelector(".cv-baixo"); if (!baixo) return;
      const o = ordemAtual(); baixo.innerHTML = "";
      if (!o) { return fim(baixo); }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      baixo.innerHTML = `<div class="cv-ordem"><b>Ordem</b><p class="cv-ord" lang="ru"></p><small class="cv-ordpt" hidden></small></div>
        <div class="cv-resp"><input type="text" lang="ru" autocomplete="off" spellcheck="false" aria-label="sua resposta em russo" placeholder="resposta em russo">
        <button type="button" class="cv-bt forte" data-o="manda">Responder</button>${SR ? `<button type="button" class="cv-bt cv-mic" data-o="mic" aria-pressed="false">🎤 falar em russo</button>` : ""}
        <button type="button" class="cv-bt" data-o="tec">teclado russo</button><button type="button" class="cv-bt" data-o="trord">traduzir a ordem</button><button type="button" class="cv-bt" data-o="dica">dica</button></div>
        <div class="cv-tec" hidden>${F.tecladoRu()}</div><div class="cv-dica" style="font-size:14px;color:var(--ink2);margin-top:6px"></div>${SR ? "" : `<p style="font-size:12.5px;color:var(--ink3);margin:6px 0 0">Este navegador não reconhece voz: responda digitando.</p>`}`;
      const q = (s) => baixo.querySelector(s), inp = q("input");
      q(".cv-ord").textContent = o.ru; q(".cv-ordpt").textContent = o.pt;
      q("[data-o=trord]").onclick = () => { q(".cv-ordpt").hidden = false; };
      q("[data-o=tec]").onclick = () => { const t = q(".cv-tec"); t.hidden = !t.hidden; };
      F.ligaTecladoRu(baixo, inp);
      q("[data-o=dica]").onclick = () => { const d = q(".cv-dica"); if (o.dica && frase(o.dica)) { d.textContent = "Uma resposta possível (Tatoeba): "; const b = document.createElement("b"); b.lang = "ru"; b.textContent = frase(o.dica).ru; d.appendChild(b); } else { d.textContent = "Sem frase-modelo na fonte para esta ordem: use as palavras da própria ordem, falando de você."; } };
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
        npcFala(prox ? falasDoPasso() : st.cena.fim);
        pintaOrdem();
      } else if (r === "contra") {
        aviso("Ordem não cumprida: releia a ordem e responda o que ela pede.");
      } else {
        const i = D.naoEntendi[st.naoIdx++ % D.naoEntendi.length]; npcFala([i]);
        anota({ t: String(t).slice(0, 120), cena: st.cena.id, passo: st.passo + 1, ordem: o.ru, d: new Date().toISOString().slice(0, 10) }); pintaNao();
      }
      return r;
    }
    function fim(baixo) {
      const c = st.cena, ids = [...new Set(st.log.filter((x) => x.q === "npc").map((x) => x.i))];
      baixo.innerHTML = `<div class="cv-fim"><b>História concluída!</b><p>Ordens cumpridas: ${c.passos.length}. Respostas que contrariaram a ordem: ${st.conta.contra}. Respostas não entendidas: ${st.conta.nada}.</p>
        <button type="button" class="cv-bt forte" data-o="denovo">De novo (as ordens mudam)</button> <button type="button" class="cv-bt" data-o="outra">Outra história</button>
        <p class="cv-pe" style="text-align:left">Frases do Tatoeba nesta história: ${ids.map((i) => `nº ${i} (${esc(frase(i).autor)})`).join(", ")}.</p></div>`;
      baixo.querySelector("[data-o=denovo]").onclick = () => abre(c.id);
      baixo.querySelector("[data-o=outra]").onclick = () => { st.tela = "escolha"; desenha(); };
    }
    function desenha() { LOG = null; PAL = null; if (st.tela === "escolha") telaEscolha(); else if (st.tela === "intro") telaIntro(); else telaCena(); }

    desenha();
    window.RUCONV = { abre, responde, comeca: () => { const b = el.querySelector("[data-o=comeca]"); if (b) b.click(); }, estado: () => ({ tela: st.tela, cena: st.cena && st.cena.id, passo: st.passo, vars: Object.assign({}, st.vars), conta: Object.assign({}, st.conta), ordem: ordemAtual() }) };
    F.aoSair(() => { document.body.classList.remove("pg-ferramenta"); delete window.RUCONV; try { st.rec && st.rec.abort(); } catch (e) {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} });
  }
  window.PAGINAS = window.PAGINAS || {}; window.PAGINAS.conversaRu = pagina;
})();
