/* Japonês · frases para o dia a dia de um intercâmbio (JL07).
   As frases são do Tatoeba (SIM.JA.LEIT, tema JL07), com a furigana e a tradução inglesa da fonte. Do site, e dito na tela: a escolha
   das frases, a tradução para o português e a DIVISÃO EM SITUAÇÕES (Z.SIT07), que é só uma arrumação para estudar: a mesma frase
   serviria em outras situações. O botão "ouvir" usa a voz japonesa do navegador; sem ela, avisa e não lê. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  // divisão do site: situação → números das frases no Tatoeba
  Z.SIT07 = [
    ["pedir e oferecer ajuda", [926739, 11851955, 163312, 4272414, 11464831]],
    ["onde fica?", [79170, 143866, 188894, 9701212, 218870, 220313, 9859466]],
    ["sair, ir e chegar", [1485500, 13115757, 2226546, 8942280, 10142760, 5067234, 10759889]],
    ["horários", [5804556, 5762757, 12304961, 2277964]],
    ["escola", [9932160, 10778311, 12037782]],
    ["quarto e casa", [9483395, 760552, 2225443]],
    ["amigos e família", [3552041, 11071196, 10917227]],
  ];
  Z.sitDe = (f) => (Z.SIT07.find((s) => s[1].includes(f.id)) || [null])[0];
  Z.sitGrupos = (L) => Z.SIT07.map(([nome, ids]) => ({ nome, fr: ids.map((i) => L.find((f) => f.id === i)).filter(Boolean) }));

  /* nome: "Frases por situação: leia, ouça e confira" · matéria: Japonês · tema: JL07 */
  SIM.jaSitLista = (el, F, o) => { const G = Z.sitGrupos(o.frases); let sel = 0, rom = false, trad = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="gs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="rom">romaji</button><button class="bt peq" data-a="trad">tradução</button></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const g = G[sel];
      q("[data-v=gs]").innerHTML = G.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === sel}">${y.nome}</button>`).join("");
      q("[data-a=rom]").setAttribute("aria-pressed", rom); q("[data-a=trad]").setAttribute("aria-pressed", trad);
      q("[data-v=pal]").innerHTML = g.fr.map((f) => `<p style="text-align:center">${Z.ltRuby(f, 22)} ${Z.btOuvir(Z.lxKanaFrase(f))}${rom ? `<br><i>${esc(Z.lxRomaji(f))}</i>` : ""}${trad ? `<br>${esc(f.pt)} <small>(tradução do site; Tatoeba nº ${f.id})</small>` : ""}</p>`).join("");
      Z.ligaOuvir(q("[data-v=pal]"), q("[data-v=st]"));
      q("[data-v=lt]").innerHTML = vis("frases nesta situação", g.fr.length) + vis("situações", G.length) + vis("frases do tema", o.frases.length);
      q("[data-v=st]").innerHTML = "A divisão em situações é do site; a mesma frase serve em outras. Tente ler antes de ligar o romaji e a tradução."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t || t.dataset.ouvir !== undefined) return; if (t.dataset.i !== undefined) sel = +t.dataset.i; else if (t.dataset.a === "rom") rom = !rom; else if (t.dataset.a === "trad") trad = !trad; else return; desenha(); });
    SIM.jaSitLista._ult = { est: () => ({ nome: G[sel].nome, n: G[sel].fr.length, ids: G[sel].fr.map((f) => f.id), rom, trad, txt: q("[data-v=pal]").textContent }), poe: (i) => { sel = i; desenha(); } }; desenha(); };

  /* nome: "Você quer dizer isto: qual é a frase?" · matéria: Japonês · tema: JL07 */
  SIM.jaSitQual = (el, F, o) => { const L = o.frases, P = L.filter((f) => (Z.sitGrupos(L).find((g) => g.fr.includes(f)) || { fr: [] }).fr.length >= 3);
    Z.quiz(el, P, (f) => { const g = Z.sitDe(f), mesma = Z.sitGrupos(L).find((y) => y.nome === g).fr.filter((y) => y !== f && y.pt !== f.pt), outras = L.filter((y) => Z.sitDe(y) !== g && y.pt !== f.pt);
      return { id: f.id, pal: `<p>Situação (divisão do site): <b>${esc(g)}</b>.</p><p>Você quer dizer: «${esc(f.pt)}»</p><small>Qual frase da fonte diz isso?</small>`,
        certa: { v: f.jp, h: Z.ltRuby(f, 20) }, erradas: (mesma.length >= 3 ? mesma : mesma.concat(outras)).map((y) => ({ v: y.jp, h: Z.ltRuby(y, 20) })),
        dica: "As opções são da mesma situação: procure a palavra que muda o sentido (o lugar, o verbo, a pergunta).", porque: `${Z.ltRuby(f, 18)} <i>${esc(Z.lxRomaji(f))}</i>. Tradução inglesa da fonte: <span lang="en">"${esc(f.en)}"</span> (Tatoeba nº ${f.id}).` }; }, "jaSitQual"); };
})();
