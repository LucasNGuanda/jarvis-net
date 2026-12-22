/* Conversação em japonês (aba-ferramenta do Japonês, #/japones-conversa; pedido do autor, 22/12/2026: "cria aí o modo
   conversação em japonês"). Também se entra pelo modo Ultimate ("modo conversação" → "de qual idioma?" → japonês).
   A tela é o motor comum (assets/conversa-motor.js, window.CONVMOTOR), o mesmo do russo; aqui fica só o que é do japonês:
     - as falas aparecem com a furigana revisada da fonte (botão "furigana ligada/desligada"); a ordem, montada pelo site,
       também traz furigana nos kanji;
     - a resposta pode ser falada (reconhecimento de voz do navegador, ja-JP) ou digitada em kana, kanji ou rōmaji; o
       rōmaji vira kana pela tabela do kana do site (SIM.JA.KANA), e embaixo do campo aparece como ficou;
     - a leitura das respostas é por palavras-chave, sem IA, com a normalização descrita em tools/japones/gera-conversa.py
       (a mesma do gerador; o teste confere os exemplos de SIM.JAC.normTeste): katakana vira hiragana, e o traço e a vogal
       que só alonga a anterior saem, para コーヒー, koohii e kohi valerem o mesmo. Regra do site, não da língua;
     - a voz é a japonesa do navegador (SIM.ja.fala); sem ela, nada é lido com voz de outra língua.
   Dados em assets/sims/japones/conversa-dados.js (SIM.JAC, GERADO por tools/japones/gera-conversa.py); cenários em
   conversa-cenas.js. Este arquivo não traz palavra japonesa nenhuma (as letras do kana usadas na regra estão em código). */
(function () {
  "use strict";
  const KANA = () => (window.SIM && SIM.JA && SIM.JA.KANA) || [];
  let ROM = null, CHAVES = null, VOG = null;
  function monta() {
    if (ROM) return;
    ROM = {}; VOG = {};
    KANA().forEach((x) => { if (!(x.r in ROM)) ROM[x.r] = x.h; if (x.h.length === 1 && /[aiueo]$/.test(x.r) && !(x.h in VOG)) VOG[x.h] = x.r.slice(-1); });
    VOG["\u3083"] = "a"; VOG["\u3085"] = "u"; VOG["\u3087"] = "o";
    CHAVES = Object.keys(ROM).sort((a, b) => b.length - a.length);
  }
  const MACRON = { "\u0101": "aa", "\u012b": "ii", "\u016b": "uu", "\u0113": "ee", "\u014d": "ou", "\u00e2": "aa", "\u00ee": "ii", "\u00fb": "uu", "\u00ea": "ee", "\u00f4": "ou" };
  const TROCA = { "\u3090": "\u3044", "\u3091": "\u3048", "\u3092": "\u304a", "\u3062": "\u3058", "\u3065": "\u305a" };
  const VOGAIS = { "\u3042": "a", "\u3044": "i", "\u3046": "u", "\u3048": "e", "\u304a": "o" };
  const N = "\u3093", TSU = "\u3063", CHO = "\u30fc";
  /* letras latinas → hiragana (mesma regra do gerador) */
  function romaji(t) {
    monta();
    t = [...t].map((c) => MACRON[c] || c).join("");
    let out = "", i = 0;
    while (i < t.length) {
      const c = t[i];
      if (!(c >= "a" && c <= "z")) { out += c; i++; continue; }
      if (c === "n" && (i + 1 === t.length || t[i + 1] === "'" || !"aiueoy".includes(t[i + 1]))) { out += N; i += (i + 1 < t.length && t[i + 1] === "'") ? 2 : 1; continue; }
      if (i + 1 < t.length && t[i + 1] === c && !"aiueon".includes(c)) { out += TSU; i++; continue; }
      if (c === "t" && t.slice(i + 1, i + 3) === "ch") { out += TSU; i++; continue; }
      const k = CHAVES.find((x) => t.startsWith(x, i));
      if (k) { out += ROM[k]; i += k.length; } else i++;
    }
    return out;
  }
  const hira = (c) => { const n = c.codePointAt(0); return n >= 0x3041 && n <= 0x3096; };
  const kanji = (c) => { const n = c.codePointAt(0); return (n >= 0x4e00 && n <= 0x9fff) || c === "\u3005" || c === "\u3006"; };
  function norm(t) {
    monta();
    t = romaji(String(t || "").normalize("NFKC").toLowerCase().replace(/-/g, CHO));
    t = [...t].map((c) => { const n = c.codePointAt(0); return n >= 0x30a1 && n <= 0x30f6 ? String.fromCharCode(n - 0x60) : c; }).map((c) => TROCA[c] || c);
    const out = [];
    for (const c of t) {
      if (c === CHO || !(hira(c) || kanji(c))) continue;
      if (VOGAIS[c] && out.length) { const v = VOG[out[out.length - 1]]; if (v && (v === VOGAIS[c] || (v === "o" && c === "\u3046") || (v === "e" && c === "\u3044"))) continue; }
      out.push(c);
    }
    return out.join("");
  }
  const tem = (n, w) => { const t = norm(w); return !!t && n.includes(t); };
  const grupos = (n, gs) => Array.isArray(gs) && gs.length > 0 && gs.every((g) => g.some((w) => tem(n, w)));
  /* devolve "ok" (cumpriu a ordem), "contra" (entendeu-se, mas contraria a ordem) ou "nada" */
  function avalia(o, txt) {
    const n = norm(txt); if (!n) return "nada";
    if (grupos(n, o.aceita) && !(o.nao || []).some((w) => tem(n, w))) return "ok";
    if ((o.contra || []).some((g) => grupos(n, [g]))) return "contra";
    return "nada";
  }
  SIM.jaConvAvalia = avalia;
  SIM.jaConvNorm = norm;
  SIM.jaConvRomaji = (t) => romaji(String(t || "").normalize("NFKC").toLowerCase());

  /* texto com furigana: um <ruby> por pedaço que tem leitura */
  function ruby(no, seg) {
    no.textContent = "";
    (seg || []).forEach(([b, r]) => {
      if (!r) { no.appendChild(document.createTextNode(b)); return; }
      const rb = document.createElement("ruby"); rb.appendChild(document.createTextNode(b));
      const rt = document.createElement("rt"); rt.textContent = r; rb.appendChild(rt); no.appendChild(rb);
    });
  }
  const CORES = `.cv[data-fundo=kissa1]{--cv1:#4a2f1c;--cva:#e0a64e}.cv[data-fundo=kissa2]{--cv1:#2a1838;--cva:#ff4fa0}.cv[data-fundo=kissa3]{--cv1:#16213e;--cva:#e5533d}.cv[data-fundo=eki1]{--cv1:#2c4a5c;--cva:#2e8b57}.cv[data-fundo=eki2]{--cv1:#5a3a24;--cva:#e5533d}.cv[data-fundo=eki3]{--cv1:#1b2440;--cva:#7fb3ff}.cv[data-fundo=gakko1]{--cv1:#2f4a5c;--cva:#f2a5bd}.cv[data-fundo=gakko2]{--cv1:#3a3226;--cva:#9ccc65}.cv[data-fundo=gakko3]{--cv1:#4a3a7a;--cva:#f28c5a}`;
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.conversaJa = window.CONVMOTOR({
    pre: "jap", global: "JACONV", nome: "japonês", vozNome: "japonesa", lang: "ja", sr: "ja-JP", sess: "jarvis:conv-ultimate-ja", cores: CORES,
    furi: true, padrao: { furi: true }, placeholder: "resposta em japonês (kana, kanji ou rōmaji)",
    pe: "As falas trazem a furigana revisada do Tatoeba. Resposta digitada em rōmaji é passada para kana pela tabela do site, e a leitura aceita a resposta sem os sinais de vogal longa (regra do site, não da língua).",
    dados: () => SIM.JAC, cenas: () => SIM.jaConvCenas, avalia: () => SIM.jaConvAvalia,
    fala: (t) => !!(SIM.ja && SIM.ja.fala(t)), temVoz: () => { try { return !!(SIM.ja && SIM.ja.vozes().length); } catch (e) { return false; } },
    txt: (f) => f.jp, ordemTxt: (o) => o.ja,
    poeTexto: (no, f) => ruby(no, f.seg), poeOrdem: (no, o) => ruby(no, o.seg),
    aoDigitar: (v, box) => { if (!box) return; box.textContent = /[a-z\u0101\u012b\u016b\u0113\u014d]/i.test(v || "") ? "em kana: " + SIM.jaConvRomaji(v) : ""; },
  });
})();
