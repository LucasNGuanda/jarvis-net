/* Conversação (aba-ferramenta do Sânscrito, #/sanscrito-conversa; pedido do autor, 22/12/2026: "criar o modo conversação
   em alemão e sânscrito agora"). Também se entra pelo modo Ultimate ("modo conversação" → "sânscrito").
   Mesma tela do russo, do japonês e do alemão (motor comum, assets/conversa-motor.js). Ninguém conversa em sânscrito no
   dia a dia e o Tatoeba tem poucas frases na língua: as três cenas foram montadas em volta delas (dito na tela).
   A fala aparece em devanágari, com a leitura em IAST embaixo (feita na hora pelo transliterador medido do site,
   SIM.sa.iast; o botão "IAST" esconde a leitura). A resposta pode ser digitada em devanágari, em IAST ou em letras
   simples (jalam, shishya), e é lida por palavras-chave, sem IA, com a normalização do gerador.
   Voz: só com uma voz de sânscrito no navegador (língua "sa"), que quase nenhum navegador tem; sem ela, o texto aparece e
   nunca se usa voz de outra língua. O microfone pede sânscrito (sa-IN) ao reconhecimento do navegador; se o navegador não
   aceitar, aparece o aviso e é só digitar.
   Dados em conversa-dados.js (SIM.SAC, GERADO por tools/sanscrito/gera-conversa.py); cenários em conversa-cenas.js.
   Este arquivo não traz palavra em sânscrito nenhuma. Configurações em san:conversa. */
(function () {
  "use strict";
  /* normalização (a mesma do gerador): devanágari → letras latinas por tabela simples; IAST sem sinais; minúsculas;
     "sh" → "s"; sem espaços nem sinais */
  const CONS = {}, VOG = {}, SIN = {};
  const cs = "\u0915\u0916\u0917\u0918\u0919\u091a\u091b\u091c\u091d\u091e\u091f\u0920\u0921\u0922\u0923\u0924\u0925\u0926\u0927\u0928\u092a\u092b\u092c\u092d\u092e\u092f\u0930\u0932\u0933\u0935\u0936\u0937\u0938\u0939";
  "k kh g gh n c ch j jh n t th d dh n t th d dh n p ph b bh m y r l l v s s s h".split(" ").forEach((l, i) => { CONS[cs[i]] = l; });
  [["\u0905", "a"], ["\u0906", "a"], ["\u0907", "i"], ["\u0908", "i"], ["\u0909", "u"], ["\u090a", "u"], ["\u090b", "r"], ["\u0960", "r"], ["\u090c", "l"], ["\u090f", "e"], ["\u0910", "ai"], ["\u0913", "o"], ["\u0914", "au"]].forEach(([c, l]) => { VOG[c] = l; });
  [["\u093e", "a"], ["\u093f", "i"], ["\u0940", "i"], ["\u0941", "u"], ["\u0942", "u"], ["\u0943", "r"], ["\u0944", "r"], ["\u0962", "l"], ["\u0947", "e"], ["\u0948", "ai"], ["\u094b", "o"], ["\u094c", "au"]].forEach(([c, l]) => { SIN[c] = l; });
  const devaLat = (t) => { let o = ""; for (let i = 0; i < t.length; i++) { const c = t[i]; if (CONS[c] !== undefined) { let nx = t[i + 1]; if (nx === "\u093c") { i++; nx = t[i + 1]; } if (SIN[nx] !== undefined) { o += CONS[c] + SIN[nx]; i++; } else if (nx === "\u094d") { o += CONS[c]; i++; } else o += CONS[c] + "a"; } else if (VOG[c] !== undefined) o += VOG[c]; else if (c === "\u0902" || c === "\u0901") o += "m"; else if (c === "\u0903") o += "h"; else o += c; } return o; };
  const norm = (s) => devaLat(String(s || "").normalize("NFC")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/sh/g, "s").replace(/[^a-z]+/g, "");
  const grupos = (n, gs) => Array.isArray(gs) && gs.length > 0 && gs.every((g) => g.some((w) => { const t = norm(w); return !!t && n.includes(t); }));
  function avalia(o, txt) {
    const n = norm(txt); if (!n) return "nada";
    if (grupos(n, o.aceita) && !(o.nao || []).some((w) => { const t = norm(w); return t && n.includes(t); })) return "ok";
    if ((o.contra || []).some((g) => grupos(n, [g]))) return "contra";
    return "nada";
  }
  SIM.saConvAvalia = avalia;
  SIM.saConvNorm = norm;
  /* voz: só de sânscrito */
  const vozSa = () => { try { return (window.speechSynthesis ? speechSynthesis.getVoices() : []).find((v) => /^sa(\b|[-_])/i.test(v.lang || "")) || null; } catch (e) { return null; } };
  const fala = (t) => { const v = vozSa(); if (!v) return false; try { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };
  const iast = (t) => { try { return SIM.sa && SIM.sa.iast ? SIM.sa.iast(t).replace(/\s*\|+\s*/g, " ").trim() : ""; } catch (e) { return ""; } }; /* o daṇḍa sai da linha em IAST */
  const poe = (no, t) => { no.textContent = ""; const d = document.createElement("span"); d.className = "cv-deva"; d.textContent = t; no.appendChild(d); const l = iast(t); if (l) { const s = document.createElement("span"); s.className = "cv-iast"; s.lang = "sa-Latn"; s.textContent = l; no.appendChild(s); } };
  const CORES = `.cv[data-lingua=san] .cv-deva{font-family:'Noto Sans Devanagari',var(--f-text)}.cv[data-fundo=nadi1]{--cv1:#3a2a4f;--cva:#f0a35a}.cv[data-fundo=nadi2]{--cv1:#5a2a1a;--cva:#ffb347}.cv[data-fundo=nadi3]{--cv1:#13223f;--cva:#9ecbff}.cv[data-fundo=asrama1]{--cv1:#2f4a2a;--cva:#e5b84a}.cv[data-fundo=asrama2]{--cv1:#5a3a1c;--cva:#f2a541}.cv[data-fundo=asrama3]{--cv1:#2a1f3a;--cva:#ffcf6b}.cv[data-fundo=mitra1]{--cv1:#6b3a24;--cva:#ff9f43}.cv[data-fundo=mitra2]{--cv1:#1f4a4a;--cva:#e5533d}.cv[data-fundo=mitra3]{--cv1:#24204a;--cva:#ffd34d}`;
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.conversaSa = window.CONVMOTOR({
    pre: "san", global: "SACONV", nome: "sânscrito", vozNome: "de sânscrito", lang: "sa", sr: "sa-IN", sess: "jarvis:conv-ultimate-sa", cores: CORES,
    dados: () => SIM.SAC, cenas: () => SIM.saConvCenas, avalia: () => SIM.saConvAvalia,
    fala, temVoz: () => !!vozSa(), txt: (f) => f.sa, ordemTxt: (o) => o.sa,
    poeTexto: (no, f) => poe(no, f.sa), poeOrdem: (no, o) => poe(no, o.sa),
    furi: true, furiRot: "IAST", furiFem: false, padrao: { furi: true }, placeholder: "resposta em sânscrito (devanágari ou letras latinas)",
    teclado: { rot: "ā ī ś ṣ ṃ…", html: () => `<div class="cv-tecsa"></div>`, liga: (baixo, inp) => { if (SIM.sa && SIM.sa.teclado) SIM.sa.teclado(inp, baixo.querySelector(".cv-tecsa")); } },
    aoDigitar: (v, box) => { v = String(v || "").trim(); if (!v) { box.textContent = ""; return; } try { box.textContent = /[\u0900-\u097f]/.test(v) ? "em IAST: " + iast(v) : SIM.sa && SIM.sa.deva ? "em devanágari (lendo como IAST): " + SIM.sa.deva(v) : ""; } catch (e) { box.textContent = ""; } },
    pe: "Ninguém conversa em sânscrito no dia a dia, e o Tatoeba tem poucas frases na língua (46 com tradução inglesa direta): as três cenas foram montadas em volta delas. A leitura em IAST embaixo de cada fala é do transliterador do site. Quase nenhum navegador tem voz ou reconhecimento de voz em sânscrito: sem voz, a fala aparece escrita; sem reconhecimento, responda digitando.",
  });
})();
