/* Conversação (aba-ferramenta do Alemão, #/alemao-conversa; pedido do autor, 22/12/2026: "criar o modo conversação em
   alemão e sânscrito agora"). Também se entra pelo modo Ultimate ("modo conversação" → "alemão").
   Mesma tela do russo e do japonês (motor comum, assets/conversa-motor.js): o Jarvis faz um personagem, fala em alemão, e
   embaixo aparece uma ORDEM em alemão; o aluno responde em alemão, falando (reconhecimento de voz do navegador, de-DE) ou
   digitando (tecladinho com ä ö ü ß). A resposta é lida por palavras-chave, sem IA.
   Dados em assets/sims/alemao/conversa-dados.js (SIM.DEC, GERADO por tools/alemao/gera-conversa.py): falas = frases do
   Tatoeba, literais; ordens montadas pelo site, cada palavra conferida nas fontes alemãs; traduções do site. Cenários em
   conversa-cenas.js. A voz é só a alemã do navegador (SIM.deFala): sem ela, o texto aparece e nunca se usa voz de outra
   língua. Este arquivo não traz palavra alemã nenhuma. Configurações em ale:conversa. */
(function () {
  "use strict";
  /* normalização das respostas: a mesma do gerador (minúsculas; ß → ss; ä ö ü → a o u; ae oe ue → a o u) */
  const norm = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/\u00df|\u1e9e/g, "ss").replace(/\u00e4/g, "a").replace(/\u00f6/g, "o").replace(/\u00fc/g, "u").replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u").replace(/[^a-z0-9]+/g, " ").trim();
  const casa = (n, w) => { const pre = /\*\s*$/.test(w), t = norm(String(w).replace(/\*/g, "")); if (!t) return false; return new RegExp("(^| )" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (pre ? "" : "( |$)")).test(n); };
  const grupos = (n, gs) => Array.isArray(gs) && gs.length > 0 && gs.every((g) => g.some((w) => casa(n, w)));
  function avalia(o, txt) {
    const n = norm(txt); if (!n) return "nada";
    if (grupos(n, o.aceita) && !(o.nao || []).some((w) => casa(n, w))) return "ok";
    if ((o.contra || []).some((g) => grupos(n, [g]))) return "contra";
    return "nada";
  }
  SIM.deConvAvalia = avalia;
  SIM.deConvNorm = norm;
  const CORES = `.cv[data-fundo=backerei1]{--cv1:#5a3420;--cva:#e0a64e}.cv[data-fundo=backerei2]{--cv1:#6b4a2a;--cva:#f0b955}.cv[data-fundo=backerei3]{--cv1:#1d2a4f;--cva:#e5533d}.cv[data-fundo=bahnhof1]{--cv1:#2a4a6b;--cva:#5aa9e6}.cv[data-fundo=bahnhof2]{--cv1:#141f3a;--cva:#ffd98a}.cv[data-fundo=bahnhof3]{--cv1:#2b3d55;--cva:#e5533d}.cv[data-fundo=schule1]{--cv1:#5a3a1c;--cva:#e0892e}.cv[data-fundo=schule2]{--cv1:#24453a;--cva:#7ecb8f}.cv[data-fundo=schule3]{--cv1:#2f5a2a;--cva:#9ccc65}`;
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.conversaDe = window.CONVMOTOR({
    pre: "ale", global: "DECONV", nome: "alemão", vozNome: "alemã", lang: "de", sr: "de-DE", sess: "jarvis:conv-ultimate-de", cores: CORES,
    dados: () => SIM.DEC, cenas: () => SIM.deConvCenas, avalia: () => SIM.deConvAvalia,
    fala: (t) => SIM.deFala(t), temVoz: () => { try { return !!(SIM.deVoz && SIM.deVoz()); } catch (e) { return false; } },
    txt: (f) => f.de, ordemTxt: (o) => o.de,
    teclado: { rot: "\u00e4 \u00f6 \u00fc \u00df", html: (F) => F.tecladoDe(), liga: (baixo, inp, F) => F.ligaTecladoRu(baixo, inp) },
  });
})();
