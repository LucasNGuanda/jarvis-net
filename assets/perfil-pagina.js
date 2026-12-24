/* Página do perfil, #/perfil (α 8.5, ideias 12 e 18 do autor: "página do perfil com estatísticas" e "mapa de erros visual").
   - Só lê o que já está salvo no navegador; não guarda nada novo. Conta o progresso do perfil aberto (ou do visitante):
     temas marcados como feitos (feitos), exercícios com a primeira tentativa (resultado:COD-n), marcas de certeza
     (marca:COD-n, ● X /), chefões vencidos (vencido:COD) e dias do calendário da barra Bônus (jarvis:dias).
   - Mapa de erros: cruza a primeira tentativa com a marca, como no método do autor. Erro com ● é o mais grave
     (conceito errado ou pressa); acerto com X ou / é ponto frágil. Só entram os exercícios que têm as duas coisas salvas.
   - Os números são contados na hora; nada é escrito à mão. Texto vindo do navegador vai para a tela com textContent. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const json = (k, d) => { try { const v = JSON.parse(ler(k)); return v == null ? d : v; } catch (e) { return d; } };
  const MARCAS = ["●", "X", "/"];

  /* junta tudo por matéria: { id, nome, cor, feitos, certo, errado, marcas {●,X,/}, cruz {marca: {certo, errado}}, chefoes, temasErro {cod: n} } */
  J.perfilDados = () => {
    const mats = (window.MATERIAS || []).filter((m) => m.prefixo && (!window.ACESSO || window.ACESSO.materia(m.id))); /* α 8.6: só as matérias que a pessoa pode abrir (o progresso herdado do navegador não mostra matéria trancada) */
    const out = mats.map((m) => {
      const p = m.prefixo + ":", d = { id: m.id, nome: m.nome, cor: m.cor, feitos: 0, certo: 0, errado: 0, marcas: { "●": 0, X: 0, "/": 0 }, cruz: {}, chefoes: 0, temasErro: {}, tipos: { conteudo: 0, pressa: 0, pegadinha: 0, sem: 0 } };
      MARCAS.concat("sem").forEach((k) => { d.cruz[k] = { certo: 0, errado: 0 }; });
      const f = json(p + "feitos", {}); if (f && typeof f === "object") d.feitos = Object.keys(f).length;
      const fv = json(p + "favoritos", {}); d.favs = fv && typeof fv === "object" && !Array.isArray(fv) ? Object.keys(fv).filter((c) => !J.podeTema || J.podeTema(c, m.id)) : []; d.notas = [];
      const res = {}, mar = {}, tip = {};
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i); if (!k || !k.startsWith(p)) continue;
          const r = k.slice(p.length);
          if (r.startsWith("resultado:")) { const v = json(k, null); if (v && (v.r === "certo" || v.r === "errado")) res[r.slice(10)] = v.r; }
          else if (r.startsWith("tipoerro:")) { const v = json(k, ""); if (v === "conteudo" || v === "pressa" || v === "pegadinha") tip[r.slice(9)] = v; }
          else if (r.startsWith("marca:")) { const v = json(k, ""); if (MARCAS.includes(v)) mar[r.slice(6)] = v; }
          else if (r.startsWith("vencido:")) { if (json(k, false) === true) d.chefoes++; }
          else if (r.startsWith("nota:")) { const v = json(k, ""); if (typeof v === "string" && v.trim() && (!J.podeTema || J.podeTema(r.slice(5), m.id))) d.notas.push(r.slice(5)); }
        }
      } catch (e) {}
      Object.entries(res).forEach(([ex, r]) => {
        d[r]++;
        d.cruz[mar[ex] || "sem"][r]++;
        if (r === "errado") d.tipos[tip[ex] || "sem"]++;
        if (r === "errado") { const cod = ex.replace(/-\d+$/, ""); if (!J.podeTema || J.podeTema(cod, m.id)) d.temasErro[cod] = (d.temasErro[cod] || 0) + 1; }
      });
      Object.values(mar).forEach((v) => { d.marcas[v]++; });
      return d;
    });
    const dias = json("jarvis:dias", {}), ks = dias && typeof dias === "object" ? Object.keys(dias) : [];
    const foco = ks.reduce((t, k) => t + (dias[k] && +dias[k].f > 0 ? +dias[k].f : 0), 0);
    return { mats: out, dias: ks.length, diasLista: ks.sort(), focoMin: Math.round(foco / 60) };
  };

  const pl = (n, um, varios) => n + " " + (n === 1 ? um : varios);
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const nomeTema = (cod, mid) => { const F = window.F, t = F && F.achar ? F.achar(cod, mid) : null; return t ? t.nome : cod; };
  const hrefTema = (cod, mid) => { const F = window.F, t = F && F.achar ? F.achar(cod, mid) : null; return t && F.href ? F.href(t.cod, t.mat) : "#/home"; };

  /* α 10.3: mapa de calor do ano (o mesmo jarvis:dias do calendário da barra Bônus) */
  const chaveDia = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  J.perfilPontos = (o) => (o && typeof o === "object" ? (+o.a > 0 ? +o.a : 0) + (+o.f > 0 ? +o.f / 600 : 0) + (o.m ? 1 : 0) : 0);
  J.perfilNivel = (pts) => (pts <= 0 ? 0 : pts < 2 ? 1 : pts < 4 ? 2 : pts < 7 ? 3 : 4);
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  J.perfilAno = (caixa, hoje) => {
    if (!caixa) return;
    const dias = json("jarvis:dias", {}), D = dias && typeof dias === "object" ? dias : {};
    hoje = hoje ? new Date(hoje) : new Date(); hoje.setHours(12, 0, 0, 0);
    const ini = new Date(hoje); ini.setDate(ini.getDate() - 52 * 7 - hoje.getDay()); /* começa num domingo, 53 colunas */
    const Q = 11, G = 2, X0 = 26, Y0 = 16; let svg = "", meses = "", mesAnt = -1, colMes = -9, n = 0, ativos = 0;
    for (let i = 0; ; i++) {
      const d = new Date(ini); d.setDate(ini.getDate() + i); if (d > hoje) break;
      const col = Math.floor(i / 7), lin = d.getDay(), k = chaveDia(d), o = D[k], pts = J.perfilPontos(o), nv = J.perfilNivel(pts); n++; if (nv) ativos++;
      if (lin === 0 && d.getMonth() !== mesAnt) { mesAnt = d.getMonth(); if (col < 52 && col - colMes >= 3) { colMes = col; meses += `<text x="${X0 + col * (Q + G)}" y="10" class="pp-ano-mes">${MESES[d.getMonth()]}</text>`; } }
      const partes = []; if (o && +o.a > 0) partes.push(+o.a === 1 ? "1 tema aberto" : `${+o.a} temas abertos`); if (o && +o.f > 0) partes.push(`${Math.round(+o.f / 60)} min de foco`); if (o && o.m) partes.push("marcado à mão");
      const tit = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}: ${partes.length ? partes.join(", ") : "sem estudo"}`;
      svg += `<rect class="pp-dia n${nv}" data-dia="${k}" data-n="${nv}" x="${X0 + col * (Q + G)}" y="${Y0 + lin * (Q + G)}" width="${Q}" height="${Q}" rx="2"><title>${tit}</title></rect>`;
    }
    const W = X0 + 53 * (Q + G), H = Y0 + 7 * (Q + G);
    const rot = ["", "seg", "", "qua", "", "sex", ""].map((t, i) => (t ? `<text x="0" y="${Y0 + i * (Q + G) + 9}" class="pp-ano-mes">${t}</text>` : "")).join("");
    const leg = [0, 1, 2, 3, 4].map((v) => `<span class="pp-leg n${v}"></span>`).join("");
    caixa.innerHTML = `<svg class="pp-ano-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Dias estudados nas últimas 53 semanas: ${ativos} de ${n}">${meses}${rot}${svg}</svg>
      <div class="pp-ano-rod"><span>${ativos} ${ativos === 1 ? "dia" : "dias"} com estudo nas últimas 53 semanas</span><span class="pp-ano-leg">menos ${leg} mais</span></div>`;
    return { dias: n, ativos };
  };

  J.paginaPerfil = (pag) => {
    const P = J.perfil, nome = P && P.atual ? P.atual() : null, v = nome && P.visual ? P.visual(nome) : { av: "letra", cor: "--acc" };
    const D = J.perfilDados(), ativos = D.mats.filter((m) => m.feitos || m.certo || m.errado || m.chefoes || m.marcas["●"] + m.marcas.X + m.marcas["/"]);
    const tot = D.mats.reduce((a, m) => ({ feitos: a.feitos + m.feitos, certo: a.certo + m.certo, errado: a.errado + m.errado, chefoes: a.chefoes + m.chefoes }), { feitos: 0, certo: 0, errado: 0, chefoes: 0 });
    pag.innerHTML = `<div class="pp">
      <a class="pp-volta" href="#/home">← tela inicial</a>
      <header class="pp-cab"><span class="pp-av" style="--pf:var(${v.cor})"></span><div><h1 class="pp-nome"></h1><p class="pp-sub"></p></div></header>
      <div class="pp-numeros">
        <div class="pp-num"><b data-conta="${tot.feitos}">0</b><span>temas feitos</span></div>
        <div class="pp-num"><b data-conta="${tot.certo + tot.errado}">0</b><span>exercícios tentados</span></div>
        <div class="pp-num"><b data-conta="${pct(tot.certo, tot.certo + tot.errado)}">0</b><span>% de acerto na 1ª tentativa</span></div>
        <div class="pp-num"><b data-conta="${tot.chefoes}">0</b><span>chefões vencidos</span></div>
        <div class="pp-num"><b data-conta="${D.dias}">0</b><span>dias estudados</span></div>
        <div class="pp-num"><b data-conta="${D.focoMin}">0</b><span>minutos no modo foco</span></div>
      </div>
      <section class="pp-sec pp-ano-sec"><h2>O seu ano</h2><div class="pp-ano"></div>
        <p class="pp-nota">Cada quadradinho é um dia das últimas 53 semanas. A cor fica mais forte com mais temas abertos e mais tempo no modo foco (regra do site para a cor: um tema aberto conta 1, 10 minutos de foco contam 1 e a marca feita à mão no calendário conta 1). Não é placar nem sequência.</p></section>
      <section class="pp-sec"><h2>Por matéria</h2><div class="pp-mats"></div></section>
      <section class="pp-sec"><h2>Mapa de erros</h2>
        <p class="pp-nota">Cruza a primeira tentativa de cada exercício com a sua marcação. <b>Erro com ●</b> é o mais grave (conceito errado ou conta na pressa); <b>acerto com X ou /</b> é ponto frágil. Só entram os exercícios que você marcou e tentou.</p>
        <div class="pp-mapa"></div>
        <div class="pp-tipos"></div></section>
      <section class="pp-sec"><h2>Onde você mais errou</h2><ol class="pp-erros"></ol></section>
      <section class="pp-sec"><h2>Favoritos e notas</h2><ul class="pp-favs"></ul></section>
      <p class="pp-nota pp-fim">Tudo aqui é contado com o que está salvo neste navegador${nome ? ", no perfil aberto" : ""}. Nada sai do computador.</p>
    </div>`;
    const av = pag.querySelector(".pp-av");
    if (nome && P.avatarHtml) { av.innerHTML = P.avatarHtml(nome, v.av); const l = av.querySelector(".jv-pf-letra"); if (l) l.textContent = Array.from(nome)[0].toLocaleUpperCase("pt-BR"); }
    else av.textContent = "?";
    pag.querySelector(".pp-nome").textContent = nome || "Visitante";
    pag.querySelector(".pp-sub").textContent = (P && P.saudacao ? P.saudacao() + ". " : "") + (nome ? "Este é o seu progresso." : "Você não está num perfil: o progresso abaixo é o deste navegador sem perfil.");

    /* matérias: barras de acerto */
    const caixa = pag.querySelector(".pp-mats");
    if (!ativos.length) caixa.innerHTML = `<p class="pp-vazio">Ainda não há progresso salvo. Abra um tema, faça os exercícios e marque ● X / para o mapa aparecer.</p>`;
    ativos.forEach((m) => {
      const n = m.certo + m.errado, d = document.createElement("div"); d.className = "pp-mat"; d.style.setProperty("--c", `var(${m.cor})`);
      d.innerHTML = `<div class="pp-mat-cab"><b></b><span>${pl(m.feitos, "feito", "feitos")} · ${pl(n, "tentado", "tentados")} · ${pl(m.chefoes, "chefão", "chefões")}</span></div>
        <div class="pp-barra" role="img" aria-label="${m.certo} certos e ${m.errado} errados"><i class="ok" style="--w:${pct(m.certo, n)}%"></i><i class="no" style="--w:${pct(m.errado, n)}%"></i></div>
        <div class="pp-leg"><span>${m.certo} certos</span><span>${m.errado} errados</span></div>`;
      d.querySelector("b").textContent = m.nome; caixa.appendChild(d);
    });

    /* mapa de erros: tabela marca × resultado, somando as matérias */
    const cz = {}; MARCAS.concat("sem").forEach((k) => { cz[k] = { certo: 0, errado: 0 }; D.mats.forEach((m) => { cz[k].certo += m.cruz[k].certo; cz[k].errado += m.cruz[k].errado; }); });
    const rot = { "●": "● certeza", X: "X dúvida", "/": "/ chutei", sem: "sem marca" };
    const tipo = (k, r) => (k === "●" && r === "errado" ? "grave" : (k === "X" || k === "/") && r === "certo" ? "fragil" : r === "certo" ? "bom" : "erro");
    const maxC = Math.max(1, ...Object.values(cz).map((o) => Math.max(o.certo, o.errado)));
    pag.querySelector(".pp-mapa").innerHTML = `<table class="pp-tab"><thead><tr><th></th><th>acertou</th><th>errou</th></tr></thead><tbody>${MARCAS.concat("sem").map((k) => `<tr><th>${rot[k]}</th>${["certo", "errado"].map((r) => `<td class="pp-cel ${tipo(k, r)}" style="--a:${(0.12 + 0.6 * cz[k][r] / maxC).toFixed(2)}" data-k="${k}" data-r="${r}"><b>${cz[k][r]}</b>${tipo(k, r) === "grave" ? "<small>mais grave</small>" : tipo(k, r) === "fragil" ? "<small>ponto frágil</small>" : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

    J.perfilAno(pag.querySelector(".pp-ano"));

    /* α 10.3: tipo de cada erro da primeira tentativa (quem diz é a pessoa, no próprio exercício) */
    const tp = D.mats.reduce((a, m) => { Object.keys(a).forEach((k) => { a[k] += m.tipos[k]; }); return a; }, { conteudo: 0, pressa: 0, pegadinha: 0, sem: 0 });
    const totE = tp.conteudo + tp.pressa + tp.pegadinha + tp.sem, ROT = { conteudo: "erro de conteúdo", pressa: "conta na pressa", pegadinha: "interpretação ou pegadinha", sem: "sem tipo escolhido" };
    pag.querySelector(".pp-tipos").innerHTML = totE ? `<h3 class="pp-h3">Que tipo de erro</h3><div class="pp-tbarras">${["conteudo", "pressa", "pegadinha", "sem"].map((k) => `<div class="pp-tb pp-tb-${k}" data-tipo="${k}" data-n="${tp[k]}"><span>${ROT[k]}</span><i style="width:${(100 * tp[k]) / totE}%"></i><b>${tp[k]}</b></div>`).join("")}</div><p class="pp-nota">Depois de errar a primeira tentativa, o próprio exercício pergunta que tipo de erro foi. Conta só o que você escolheu.</p>` : "";

    /* temas com mais erros */
    const lista = [];
    D.mats.forEach((m) => Object.entries(m.temasErro).forEach(([cod, n]) => lista.push({ cod, n, mid: m.id, cor: m.cor, mat: m.nome })));
    lista.sort((a, b) => b.n - a.n || a.cod.localeCompare(b.cod));
    const ol = pag.querySelector(".pp-erros");
    if (!lista.length) ol.outerHTML = `<p class="pp-vazio">Nenhum erro salvo ainda.</p>`;
    lista.slice(0, 8).forEach((t) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = hrefTema(t.cod, t.mid); a.textContent = nomeTema(t.cod, t.mid); li.style.setProperty("--c", `var(${t.cor})`);
      const s = document.createElement("span"); s.textContent = `${t.mat} · ${t.n} ${t.n === 1 ? "erro" : "erros"}`;
      li.append(a, s); ol.appendChild(li);
    });

    /* favoritos e temas com nota (a nota em si fica no tema; aqui só o começo, como texto) */
    const ul = pag.querySelector(".pp-favs"), itens = [];
    D.mats.forEach((m) => { const cods = new Set(m.favs.concat(m.notas)); cods.forEach((cod) => itens.push({ cod, m, fav: m.favs.includes(cod), nota: m.notas.includes(cod) })); });
    if (!itens.length) ul.outerHTML = `<p class="pp-vazio">Nenhum favorito nem nota ainda. Use a estrela e o botão "Notas" no alto de cada tema.</p>`;
    itens.forEach((t) => {
      const li = document.createElement("li"), a = document.createElement("a"); li.style.setProperty("--c", `var(${t.m.cor})`);
      a.href = hrefTema(t.cod, t.m.id); a.textContent = (t.fav ? "★ " : "") + nomeTema(t.cod, t.m.id);
      const s = document.createElement("span"); s.textContent = t.m.nome; li.append(a, s);
      if (t.nota) { const q = document.createElement("q"); const v = json(t.m.id === "fisica" ? "fisica:nota:" + t.cod : (window.MATERIAS.find((x) => x.id === t.m.id) || {}).prefixo + ":nota:" + t.cod, ""); q.textContent = String(v).slice(0, 120) + (String(v).length > 120 ? "…" : ""); li.appendChild(q); }
      ul.appendChild(li);
    });

    /* números sobem contando (sem movimento: aparecem prontos) */
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    pag.querySelectorAll("[data-conta]").forEach((b) => {
      const fim = +b.dataset.conta;
      if (calmo || !fim) { b.textContent = String(fim); return; }
      const t0 = performance.now(), dur = 700;
      const passo = (t) => { if (!document.body.contains(b)) return; const x = Math.min(1, (t - t0) / dur); b.textContent = String(Math.round(fim * (1 - Math.pow(1 - x, 3)))); if (x < 1) requestAnimationFrame(passo); };
      requestAnimationFrame(passo);
    });
    requestAnimationFrame(() => pag.querySelector(".pp") && pag.querySelector(".pp").classList.add("pronto"));
  };
})();
