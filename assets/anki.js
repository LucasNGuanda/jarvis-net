/* Exportar para o Anki (α 10.3; o botão estava previsto desde a β 3.8 na aba Leitura do russo).
   Gera um arquivo de texto que o Anki importa (File > Import, no Anki em inglês), no formato do manual do Anki
   (docs.ankiweb.net, "Importing Text Files"): cabeçalhos #separator, #html, #tags e #columns no começo
   (Anki 2.1.54 ou mais novo), campos separados por tabulação, cada campo entre aspas com as aspas de dentro dobradas,
   texto em UTF-8. Nada é enviado a lugar nenhum: o arquivo é montado no navegador e baixado.
   Não é repetição espaçada dentro do site (o autor não quer): o site só entrega a lista, e o Anki cuida do resto.
   As palavras são as dos vocabulários da aba Leitura de cada idioma (as mesmas tabelas dos temas, com fonte). */
(function () {
  "use strict";
  const GEN_RU = { m: "masc.", f: "fem.", n: "neutro" };
  const GEN_DE = { m: "masc.", f: "fem.", n: "neutro" };
  const lista = (x) => (Array.isArray(x) ? x : []);
  const junta = (a) => a.filter((t) => t != null && String(t).trim() !== "").join(" · ");
  const pl = (x) => (Array.isArray(x) ? x.join(", ") : x || "");

  /* por idioma: área da aba Leitura, rótulo, listas (nome, como pegar, de que tema vem) e como montar cada cartão */
  const L = {
    russo: {
      area: "rusleit", nome: "russo", tag: "russo",
      listas: [
        ["Vocabulário de matemática (RL04)", () => (window.SIM && SIM.RU && SIM.RU.VOCM) || []],
        ["Vocabulário de física (RL05)", () => (window.SIM && SIM.RU && SIM.RU.VOCF) || []],
        ["Falsos amigos e armadilhas (RL08)", () => (window.SIM && SIM.RU && SIM.RU.ARMA) || []],
      ],
      cartao: (x) => [x.ac || x.w, x.pt, junta([GEN_RU[x.g], x.gen ? "gen. " + x.gen : "", x.pl ? "pl. " + x.pl : "", x.parece ? "parece o inglês “" + x.ing + "”" : ""]), x.grp || ""],
    },
    alemao: {
      area: "deuleit", nome: "alemão", tag: "alemao",
      listas: [
        ["Vocabulário de física (DL04)", () => (window.SIM && SIM.DE && SIM.DE.VOCF) || []],
        ["Vocabulário de matemática (DL05)", () => (window.SIM && SIM.DE && SIM.DE.VOCM) || []],
        ["Falsos amigos (DL07)", () => (window.SIM && SIM.DE && SIM.DE.ARMA) || []],
      ],
      cartao: (x) => {
        const Z = window.SIM && SIM.de, frente = Z && Z.vcCom ? Z.vcCom(x) : x.w;
        return [frente, x.pt, junta([x.cl === "substantivo" ? GEN_DE[x.g] : x.cl, x.cl === "substantivo" && pl(x.pl) ? "pl. " + pl(x.pl) : "", x.ing ? "parece o inglês “" + x.ing + "”" : ""]), x.grupo || ""];
      },
    },
    japones: {
      area: "japleit", nome: "japonês", tag: "japones",
      listas: [
        ["Vocabulário de matemática (JL04)", () => (window.SIM && SIM.JA && SIM.JA.VOCM) || []],
        ["Vocabulário de física (JL05)", () => (window.SIM && SIM.JA && SIM.JA.VOCF) || []],
        ["Palavras das frases da Leitura (JL01 a JL07)", () => (window.SIM && SIM.JA && SIM.JA.LEX) || []],
      ],
      cartao: (x) => {
        const ro = window.SIM && SIM.ja && SIM.ja.romaji && x.kana ? SIM.ja.romaji(x.kana) : "";
        return [x.k, x.pt, junta([x.kana && x.kana !== x.k ? x.kana : "", ro, x.cl || ""]), x.grupo || ""];
      },
    },
  };

  const limpa = (t) => String(t == null ? "" : t).replace(/[\t\r\n]+/g, " ").trim();
  const campo = (t) => '"' + limpa(t).replace(/"/g, '""') + '"';

  /* monta o texto do arquivo; escolhidas = índices das listas */
  function texto(id, escolhidas) {
    const C = L[id]; if (!C) return null;
    const vistos = new Set(), linhas = [];
    (escolhidas || C.listas.map((_, i) => i)).forEach((i) => {
      const par = C.listas[i]; if (!par) return;
      lista(par[1]()).forEach((x) => {
        const c = C.cartao(x); if (!c || !limpa(c[0]) || !limpa(c[1])) return;
        const k = limpa(c[0]) + "\u0000" + limpa(c[1]); if (vistos.has(k)) return; vistos.add(k);
        linhas.push(c.map(campo).join("\t"));
      });
    });
    const cab = ["#separator:tab", "#html:false", "#tags:jarvis " + C.tag, "#columns:Frente\tVerso\tDetalhe\tGrupo"];
    return { texto: cab.concat(linhas).join("\n") + "\n", n: linhas.length };
  }

  function baixa(id, escolhidas) {
    const r = window.ANKI.texto(id, escolhidas); if (!r || !r.n) return r;
    const blob = new Blob([r.texto], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "jarvis-" + L[id].tag + "-vocabulario.txt";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    window.ANKI._ultimo = { id, n: r.n, nome: a.download, texto: r.texto };
    return r;
  }

  function caixa(id) {
    const C = L[id];
    const marcas = C.listas.map((par, i) => { const n = lista(par[1]()).length; return `<label class="anki-l"><input type="checkbox" data-anki-lista="${i}" checked> ${par[0]} <span class="anki-n">${n} palavras</span></label>`; }).join("");
    return `<div class="cartao anki-caixa" data-anki="${id}" style="margin-top:14px"><b>Exportar palavras para o Anki</b>
      <div class="anki-txt">O vocabulário fica no Anki. Escolha as listas e baixe um arquivo de texto; no Anki, importe esse arquivo (no Anki em inglês: File &gt; Import; precisa do Anki 2.1.54 ou mais novo). Cada cartão traz a palavra, a tradução, um detalhe e o grupo; as repetições ficam de fora.</div>
      <div class="anki-ls">${marcas}</div>
      <div class="bts"><button class="bt anki-bt" type="button">Exportar para o Anki</button><span class="anki-aviso" aria-live="polite"></span></div></div>`;
  }

  document.addEventListener("click", (e) => {
    const bt = e.target.closest && e.target.closest(".anki-bt"); if (!bt) return;
    const cx = bt.closest(".anki-caixa"), id = cx && cx.dataset.anki, av = cx.querySelector(".anki-aviso");
    const esc = [...cx.querySelectorAll("[data-anki-lista]")].filter((i) => i.checked).map((i) => +i.dataset.ankiLista);
    if (!esc.length) { av.textContent = "Marque pelo menos uma lista."; return; }
    const r = baixa(id, esc);
    av.textContent = r && r.n ? `Arquivo baixado: ${r.n} ${r.n === 1 ? "cartão" : "cartões"}.` : "Nenhuma palavra para exportar.";
  });

  /* a caixa entra como "extra" da página inicial da aba Leitura (o motor escreve ar.extra embaixo da barra de progresso) */
  Object.keys(L).forEach((id) => {
    const ar = (window.AREAS || []).find((a) => a.id === L[id].area); if (!ar) return;
    Object.defineProperty(ar, "extra", { get: () => caixa(id), configurable: true, enumerable: true });
  });

  window.ANKI = { idiomas: Object.keys(L), texto, baixa, caixa };
})();
