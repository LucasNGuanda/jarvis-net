/* Japonês · capítulo dos números de 1 a 100 (aba "Números", #/japones-numeros; pedido do autor, 23/12/2026).
   A tela é o motor comum (assets/numeros-motor.js, window.NUMMOTOR). Aqui fica só o que é do japonês, e nada é escrito de memória:
     - de 1 a 10, as dezenas e o 100: escrita e leitura preferida da tabela "Japanese numerals" (SIM.JA.NUMS.tab, do JG14);
       a ficha mostra também a leitura on da mesma tabela quando ela é outra (4 shi, 7 shichi, 9 ku, 40 shi-jū…);
     - de 11 a 99: o leitor do JG14 (SIM.ja.nmLe), "do maior para o menor, zeros subentendidos" (frase da fonte), medido na
       tela contra os números escritos na fonte (SIM.ja.placarNm);
     - o montador mostra 四 × 十 + 七: é a leitura da regra da fonte (dígito + jū; dez e um) posta em blocos pelo site;
     - o 17 aceita também jū shichi, porque a fonte escreve as duas leituras.
   Voz: a japonesa do navegador (SIM.ja.fala); sem ela, aviso, e nada é lido com voz de outra língua. A resposta escrita aceita
   kanji, kana ou rōmaji (o rōmaji vira kana pela tabela do kana do site, a mesma da Conversação). */
(function () {
  "use strict";
  const Z = () => SIM.ja, NUMS = () => SIM.JA.NUMS, NT = () => SIM.JA.NOTAS || {};
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tab = (n) => NUMS().tab.find((x) => x.n === n);
  const semH = (r) => String(r).replace(/-/g, "");
  const jp = (t) => `<span lang="ja">${esc(t)}</span>`;
  const le = (n) => Z().nmLe(n);
  const kat2hira = (s) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  /* leituras on da tabela que não são a preferida (ex.: 四 shi; 九 ku; 百 ippyaku) */
  const alts = (n) => { const x = tab(n); if (!x) return []; const pref = semH(x.pref.r), o = [];
    (x.on || []).forEach((y) => { if (semH(y.r) !== pref) o.push({ r: y.r, k: y.k }); });
    (x.onTx || []).forEach((r) => { if (semH(r) !== pref && !o.some((y) => semH(y.r) === semH(r))) o.push({ r, k: null }); });
    return o; };
  /* outras leituras de um número que a fonte escreve nos exemplos (17: jū nana e jū shichi) */
  const exAlt = (n) => { const x = NUMS().ex.find((e) => e.n === n); return x ? x.r.slice(1) : []; };
  const partesDe = (n) => { if (n <= 10 || n === 100 || n % 10 === 0) return [n]; return n < 20 ? [10, n % 10] : [n - (n % 10), n % 10]; };
  const nota = (k) => NT()[k] ? `“${esc(NT()[k].pt)}” <span style="color:var(--ink3)">(${esc(NT()[k].pagina || "Wikipedia")})</span>` : "";
  const pref = (n) => tab(n).pref;

  const L = {
    pre: "jap", global: "JANUM", nome: "japonês", lang: "ja", cor: "--mJA",
    titulo: "Números de 1 a 100 em japonês",
    subtitulo: "Dez kanji e pronto: o resto é encaixar. 四十七 é “quatro dez sete”. Clique em tudo: cada número fala.",
    pronto: () => !!(window.SIM && SIM.JA && SIM.JA.NUMS && SIM.ja && SIM.ja.nmLe && SIM.ja.placarNm),
    flutua: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "百", "47", "99", "100"],
    palavra: (n) => { const x = le(n), ac = [x.kj, x.k].concat(exAlt(n).map((r) => SIM.jaConvRomaji ? SIM.jaConvRomaji(r) : r));
      return { html: jp(x.kj), sub: `${jp(x.k)} · ${esc(x.r)}`, voz: x.k, txt: `${x.kj} ${x.r}`, aceita: [...new Set(ac)] }; },
    opHtml: (n) => { const x = le(n); return `${jp(x.kj)} <small style="color:var(--ink2);font-size:14px">${jp(x.k)}</small>`; },
    realce: (n) => { const k = le(n).kj; if (n > 10 && n < 20) return `<span lang="ja"><span class="nm-hl">${esc(k[0])}</span>${esc(k.slice(1))}</span>`;
      if (n % 10 === 0 && n >= 20 && n <= 90) return `<span lang="ja">${esc(k.slice(0, -1))}<span class="nm-hl">${esc(k.slice(-1))}</span></span>`; return jp(k); },
    foge: () => false,
    blocos: (n) => { const b = (v) => { const t = tab(v); return { v, html: jp(t.k[0]), sub: `${jp(t.pref.k)} ${esc(semH(t.pref.r))}` }; };
      if (n <= 10 || n === 100) return [b(n)];
      const d = Math.floor(n / 10), u = n % 10, o = [];
      if (d > 1) o.push(b(d), { op: "×" }); o.push(b(10)); if (u) o.push({ op: "+" }, b(u)); return o; },
    deTxt: (n) => { const t = tab(n); if (t) return `Escrita e leitura preferida da tabela da fonte (“Japanese numerals”).`;
      const p = Z().placarNm(); return `Montado pelo site com a regra da fonte: do maior para o menor, com as leituras preferidas da tabela. O leitor acerta ${p.bate} de ${p.total} números escritos na fonte.`; },
    extra: (n) => { const ls = [];
      partesDe(n).forEach((v) => { const a = alts(v); if (a.length) ls.push(`${jp(tab(v).k[0])}: ${a.map((y) => (y.k && !/[,、]/.test(y.k) ? jp(y.k) + " " : "") + esc(y.r)).join(", ")}`); });
      const ex = exAlt(n); let h = "";
      if (ls.length) h += `Outras leituras na tabela da fonte: ${ls.join("; ")}. O site usa a preferida.`;
      if (ex.length) h += ` A fonte escreve ${n} também como <b>${esc(ex.join(", "))}</b> (e o treino aceita).`;
      const d = String(n).split("").map(Number);
      if (d.includes(4) || d.includes(7)) h += `<br><span style="font-size:13px">${nota("nm_yon")}</span>`;
      if (n === 100) h += `<br><span style="font-size:13px">${nota("nm_ichi")}</span>`;
      return h; },
    fala: (t) => Z().fala(t), temVoz: () => !!(Z().vozes && Z().vozes().length),
    avisoSemVoz: "Este navegador não tem voz japonesa instalada. O site não lê japonês com voz de outra língua.",
    subNoTreino: true,
    escrever: { pede: "Escreva este número em japonês: kanji, kana ou rōmaji.", ph: "四十七, よんじゅうなな ou yonjuunana",
      norm: (s) => { let t = String(s || "").normalize("NFKC").toLowerCase().replace(/[\s\u30fb\u00b7-]+/g, "");
        if (/[a-z\u0101\u012b\u016b\u0113\u014d]/.test(t) && SIM.jaConvRomaji) t = SIM.jaConvRomaji(t); return kat2hira(t); },
      aoDigitar: (v, box) => { if (!box) return; box.textContent = /[a-z\u0101\u012b\u016b\u0113\u014d]/i.test(v || "") && SIM.jaConvRomaji ? "em kana: " + SIM.jaConvRomaji(String(v).toLowerCase().replace(/\s+/g, "")) : ""; } },
    creditos: "Números, escrita e leituras: Wikipedia em inglês, “Japanese numerals” (CC BY-SA 4.0). Montagens, blocos e textos em português: do site.",
    textos: {
      get tijolos() { return `<p>De <b>1 a 10</b>: dez kanji, cada um com a sua leitura. Clique para ouvir. ${nota("nm_cardinal")}</p>`; },
      get teen() { return `<p>De <b>11 a 19</b>: é só <b>十</b> (dez) e a unidade, nessa ordem. 十一 é “dez um”. O 十 aparece destacado em cada cartão.</p>`; },
      get dezenas() { return `<p>As <b>dezenas</b>: a unidade <b>antes</b> do 十. 二十 é “dois dez”, 四十 é “quatro dez”. E o 100 é um kanji novo, 百.</p>`; },
      get juntar() { return `<p>De <b>21 a 99</b>: dezena + unidade, do maior para o menor. ${nota("nm_maior")} Escolha a dezena e a unidade e veja os blocos se encaixarem.</p>`; },
      get tabuleiro() { return `<p>O <b>tabuleiro de 1 a 100</b>. Clique em qualquer número para ouvir e ver como ele se monta. A cor fica mais forte a cada dezena.</p>`; },
      get treino() { return `<p>Hora de treinar. Quatro modos e o <b>chefão</b>: 10 acertos seguidos, misturando os modos, de 1 a 100. Errou, volta ao zero. O placar é só desta sessão. Para escrever, vale kanji, kana ou rōmaji (yonjuunana ou yonjū nana).</p>`; },
    },
    regras: {
      teen: () => { const ex = NUMS().ex.filter((e) => e.n > 10 && e.n < 20);
        return `<b>Regra:</b> 十 + unidade. Na fonte: ${ex.map((e) => `${jp(e.k)} (${esc(e.r.join(" ou "))}, “${esc(e.en)}”)`).join("; ")}. O site monta os outros do mesmo jeito.`; },
      dezenas: () => { const ts = [20, 30, 40, 50, 60, 70, 80, 90].map(tab);
        return `<b>Regra:</b> unidade + 十. Todas estão na tabela da fonte, com a leitura preferida e a on:<table><tr><th></th><th>preferida</th><th>on</th></tr>${ts.map((t) => `<tr><td>${jp(t.k[0])}</td><td>${esc(t.pref.r)}</td><td>${esc((t.on[0] || {}).r || "")}</td></tr>`).join("")}</table>O 100 é ${jp(tab(100).k[0])} (${esc(tab(100).pref.r)}). ${nota("nm_ichi")}`; },
      juntar: () => { const p = Z().placarNm(); return `<b>Como o site monta:</b> o leitor do JG14 junta os pedaços do maior para o menor e usa as leituras preferidas da tabela. Ele é comparado com todos os números que a fonte escreve com a leitura (de 1 a trilhões): acerta <b>${p.bate} de ${p.total}</b>. Os blocos “× 十 +” são o jeito do site de mostrar essa regra.`; },
    },
  };
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.numerosJa = window.NUMMOTOR(L);
  SIM.jaNumCap = L;
})();
