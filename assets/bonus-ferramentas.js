/* Conteúdo das seções da barra Bônus (α 8.6, pedido do autor: "faz os sugeridos mais o 9 ... toma cuidado: se uma pessoa só tem acesso a química,
   no bônus não pode ter a opção de fazer algo de mat ... se só tem japonês, não pode ter de química, mat ou física").
   Quem decide se uma seção aparece é a lista SECOES de assets/bonus.js (J.bonusPode). Aqui, além disso, cada LISTA filtra tema por tema (J.podeTema):
   - Continuar de onde parei: o último tema de cada aba (chaves <prefixo>:ultimo:<aba>, que o motor já grava), os mais recentes primeiro.
   - Refazer os erros com ●: exercícios cuja primeira tentativa foi errada e que estavam marcados com ● (certeza). Só lê; não muda nada.
   - Foco rápido: liga o mesmo relógio do modo foco dos temas (J.foco, assets/estudo.js); ele continua quando se abre um tema.
   - Bloco de notas: texto puro em jarvis:notas (até 5000 letras; de cada perfil).
   - Ferramentas especiais: o Ábaco (só com a Matemática; abre a matéria #/abaco, que pede o interruptor da Matemática ligado), o cálculo mental (só com a Matemática; assets/bonus-calculo.js) e a folha de simulado (jarvis:simulados; de cada perfil).
   Texto digitado pela pessoa sempre vai para a página com textContent ou value, nunca como HTML. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const por = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const tira = (k) => { try { localStorage.removeItem(k); } catch (e) {} };
  const json = (k, d) => { try { const v = JSON.parse(ler(k)); return v == null ? d : v; } catch (e) { return d; } };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const F = () => window.F;
  const mats = () => (window.MATERIAS || []).filter((m) => m.prefixo);

  /* ---------- janela grande, ao lado da barra (uma de cada vez; Esc ou × fecham) ---------- */
  let janela = null;
  J.bonusFecha = () => { if (janela) { if (janela._sai) janela._sai(); janela.remove(); janela = null; } };
  J.bonusJanela = (titulo, monta, onde) => {
    J.bonusFecha();
    const j = document.createElement("div"); j.className = "bn-janela"; j.setAttribute("role", "dialog"); j.setAttribute("aria-label", titulo);
    j.innerHTML = `<div class="bn-jan-cab"><b></b><button type="button" class="bn-jan-x" aria-label="fechar">×</button></div><div class="bn-jan-corpo"></div>`;
    j.querySelector("b").textContent = titulo;
    (onde || document.body).appendChild(j); janela = j;
    j.querySelector(".bn-jan-x").addEventListener("click", J.bonusFecha);
    j.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); J.bonusFecha(); } });
    monta(j.querySelector(".bn-jan-corpo"), j);
    const f = j.querySelector(".bn-jan-corpo button, .bn-jan-corpo input, .bn-jan-corpo textarea"); if (f) f.focus();
    return j;
  };

  /* ---------- continuar de onde parei ---------- */
  J.bonusContinuar = () => {
    const out = [], AREAS = window.AREAS || [];
    mats().forEach((m) => {
      const p = m.prefixo + ":ultimo:";
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith(p)) continue;
        const ar = AREAS.find((a) => a.id === k.slice(p.length)); if (!ar || (ar.materia || "fisica") !== m.id) continue;
        const v = json(k, null); if (!v || typeof v.cod !== "string" || !J.podeTema(v.cod, m.id)) continue;
        const t = F().achar(v.cod, m.id); out.push({ cod: t.cod, nome: t.nome, mat: m.id, matNome: m.nome, cor: m.cor, secao: typeof v.secao === "string" ? v.secao : "", t: +v.t || 0 }); } } catch (e) {}
    });
    return out.sort((a, b) => b.t - a.t);
  };

  /* ---------- erros com ● ---------- */
  J.bonusErros = () => {
    const out = [];
    mats().forEach((m) => {
      const p = m.prefixo + ":marca:";
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith(p)) continue;
        if (json(k, "") !== "●") continue;
        const ex = k.slice(p.length), r = json(m.prefixo + ":resultado:" + ex, null); if (!r || r.r !== "errado") continue;
        const mm = ex.match(/^(.*)-(\d+)$/); if (!mm || !J.podeTema(mm[1], m.id)) continue;
        const t = F().achar(mm[1], m.id); out.push({ cod: t.cod, nome: t.nome, n: +mm[2], mat: m.id, matNome: m.nome, cor: m.cor, t: +r.dada || 0 }); } } catch (e) {}
    });
    return out.sort((a, b) => b.t - a.t || (a.cod < b.cod ? -1 : a.cod > b.cod ? 1 : a.n - b.n));
  };

  /* ---------- α 10.3: revisão da semana (os últimos 7 dias, contando hoje; data do computador) ----------
     Lê o que já está salvo: jarvis:dias (dias estudados e foco), <prefixo>:feitos (quando o tema foi marcado como feito),
     <prefixo>:resultado:COD-n (primeira tentativa; a data "t" só existe desde a α 10.3), marca:, tipoerro:. Só conta e lista; não dá ponto. */
  J.bonusSemana = (hoje) => {
    hoje = hoje ? new Date(hoje) : new Date();
    const ini = new Date(hoje); ini.setHours(0, 0, 0, 0); ini.setDate(ini.getDate() - 6);
    const fim = new Date(hoje); fim.setHours(23, 59, 59, 999);
    const dentro = (t) => t >= ini.getTime() && t <= fim.getTime();
    const chave = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const D = json("jarvis:dias", {}) || {}, out = { ini, fim, dias: 0, foco: 0, aberturas: 0, feitos: [], certo: 0, errado: 0, graves: 0, tipos: { conteudo: 0, pressa: 0, pegadinha: 0, sem: 0 }, revisar: [], semData: 0 };
    for (let i = 0; i < 7; i++) { const d = new Date(ini); d.setDate(ini.getDate() + i); const o = D[chave(d)]; if (o && typeof o === "object" && (+o.a > 0 || +o.f > 0 || o.m)) { out.dias++; out.foco += +o.f > 0 ? +o.f : 0; out.aberturas += +o.a > 0 ? +o.a : 0; } }
    out.foco = Math.round(out.foco / 60);
    const rev = {};
    mats().forEach((m) => {
      const p = m.prefixo + ":", f = json(p + "feitos", {}) || {};
      Object.entries(f).forEach(([cod, t]) => { if (typeof t === "number" && dentro(t) && J.podeTema(cod, m.id)) { const T = F().achar(cod, m.id); out.feitos.push({ cod: T.cod, nome: T.nome, mat: m.id, matNome: m.nome, cor: m.cor, t }); } });
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith(p + "resultado:")) continue;
        const r = json(k, null), ex = k.slice((p + "resultado:").length), mm = ex.match(/^(.*)-(\d+)$/); if (!r || !mm || !J.podeTema(mm[1], m.id)) continue;
        if (typeof r.t !== "number") { out.semData++; continue; }
        if (!dentro(r.t)) continue;
        if (r.r === "certo") out.certo++; else if (r.r === "errado") {
          out.errado++;
          if (json(p + "marca:" + ex, "") === "●") out.graves++;
          const tp = json(p + "tipoerro:" + ex, ""); out.tipos[tp === "conteudo" || tp === "pressa" || tp === "pegadinha" ? tp : "sem"]++;
          const T = F().achar(mm[1], m.id), id = m.id + "/" + T.cod; (rev[id] = rev[id] || { cod: T.cod, nome: T.nome, mat: m.id, matNome: m.nome, cor: m.cor, n: 0 }).n++;
        } } } catch (e) {}
    });
    out.feitos.sort((a, b) => b.t - a.t);
    out.revisar = Object.values(rev).sort((a, b) => b.n - a.n || (a.cod < b.cod ? -1 : 1));
    return out;
  };

  const linkTema = (x, anc, extra) => `<a class="bn-item" href="${esc(F().href(x.cod, x.mat, anc))}" style="--c:var(${esc(x.cor)})"><span class="bn-item-m">${esc(x.matNome)}</span><span class="bn-item-t">${esc(x.cod)} · ${esc(x.nome)}</span>${extra ? `<span class="bn-item-e">${esc(extra)}</span>` : ""}</a>`;

  const T = (J.bonusFerr = {});
  /* α 10.0: números do projeto. Versões: assets/versoes-dados.js (do histórico do Git); temas, exercícios e laboratórios:
     assets/projeto-dados.js (tools/gera-projeto.js abre cada tema e conta). Matéria que a pessoa não pode abrir não aparece, nem no total. */
  T.proj = { monta(c) {
    const R = J.versoesResumo ? J.versoesResumo() : null, P = window.PROJETO_NUM, A = window.ACESSO, fmt = (n) => n.toLocaleString("pt-BR");
    const mats = (window.MATERIAS || []).filter((m) => P && P.materias[m.id] && A && A.materia(m.id) && (!m.oculta || (J.abacoLigado && J.abacoLigado())));
    const tot = mats.reduce((a, m) => { const x = P.materias[m.id]; a.t += x.temas; a.e += x.ex; a.l += x.labs; return a; }, { t: 0, e: 0, l: 0 });
    c.innerHTML = (R ? `<div class="bn-proj"><div><b>${R.total}</b><span>versões</span></div><div><b>${R.beta}</b><span>beta</span></div><div><b>${R.alfa}</b><span>alfa</span></div><div><b>${R.dias}</b><span>dias</span></div></div>
      <p class="bn-mini">Desde ${esc(R.primeiraTxt)}. <a href="#/versoes">Ver a linha do tempo</a></p>` : "")
      + (mats.length ? `<table class="bn-proj-tab"><thead><tr><th></th><th>temas</th><th>exercícios</th><th>labs</th></tr></thead><tbody>${mats.map((m) => { const x = P.materias[m.id]; return `<tr style="--c:var(${esc(m.cor)})"><th>${esc(m.nome)}</th><td>${fmt(x.temas)}</td><td>${fmt(x.ex)}</td><td>${fmt(x.labs)}</td></tr>`; }).join("")}
        ${mats.length > 1 ? `<tr class="tot"><th>Total</th><td>${fmt(tot.t)}</td><td>${fmt(tot.e)}</td><td>${fmt(tot.l)}</td></tr>` : ""}</tbody></table>
        <p class="bn-mini">Só as matérias que você pode abrir. Contados abrindo cada tema em ${esc(P.data.split("-").reverse().join("/"))}.</p>` : "");
  } };
  T.cont = { monta(c) {
    const l = J.bonusContinuar().slice(0, 3);
    c.innerHTML = l.length ? `<div class="bn-lista">${l.map((x) => linkTema(x, x.secao)).join("")}</div><p class="bn-mini">O último tema que você abriu em cada aba, os mais recentes primeiro.</p>` : `<p class="bn-mini">Ainda não há tema aberto. Quando você abrir um, ele aparece aqui.</p>`;
  } };
  T.erros = { monta(c) {
    const l = J.bonusErros(), MAX = 8;
    c.innerHTML = l.length ? `<p class="bn-mini">${l.length === 1 ? "1 exercício" : l.length + " exercícios"} errado${l.length === 1 ? "" : "s"} na primeira tentativa com a marca ● (certeza): o erro mais grave do mapa de erros.</p><div class="bn-lista">${l.slice(0, MAX).map((x) => linkTema(x, "exercicios", "exercício " + x.n)).join("")}</div>${l.length > MAX ? `<p class="bn-mini">E mais ${l.length - MAX}. A lista inteira por tema está na <a href="#/perfil">página do perfil</a>.</p>` : ""}`
      : `<p class="bn-mini">Nenhum erro com ● por enquanto. Quando você errar um exercício que marcou com ●, ele aparece aqui.</p>`;
  } };
  T.sem = { monta(c) {
    const S = J.bonusSemana(), dm = (d) => String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"), pl = (n, um, v) => n + " " + (n === 1 ? um : v);
    const tent = S.certo + S.errado;
    const tipos = S.errado ? ["conteudo", "pressa", "pegadinha", "sem"].filter((k) => S.tipos[k]).map((k) => ({ conteudo: "conteúdo", pressa: "conta na pressa", pegadinha: "pegadinha", sem: "sem tipo" })[k] + " " + S.tipos[k]).join(" · ") : "";
    c.innerHTML = `<p class="bn-mini">De ${dm(S.ini)} a ${dm(S.fim)} (os últimos 7 dias).</p>
      <div class="bn-proj bn-sem"><div><b data-sem="dias">${S.dias}</b><span>dias com estudo</span></div><div><b data-sem="foco">${S.foco}</b><span>min de foco</span></div><div><b data-sem="feitos">${S.feitos.length}</b><span>temas feitos</span></div><div><b data-sem="tent">${tent}</b><span>exercícios</span></div></div>
      ${tent ? `<p class="bn-mini" data-sem="acerto">Primeira tentativa: ${pl(S.certo, "acerto", "acertos")} e ${pl(S.errado, "erro", "erros")}${S.graves ? `, ${S.graves} com ● (o mais grave)` : ""}.${tipos ? " Tipos: " + tipos + "." : ""}</p>` : ""}
      ${S.revisar.length ? `<p class="bn-mini"><b>Para revisar</b> (temas com erro nesta semana):</p><div class="bn-lista">${S.revisar.slice(0, 5).map((x) => linkTema(x, "exercicios", pl(x.n, "erro", "erros"))).join("")}</div>` : ""}
      ${S.feitos.length ? `<p class="bn-mini"><b>Feitos nesta semana:</b></p><div class="bn-lista">${S.feitos.slice(0, 5).map((x) => linkTema(x)).join("")}</div>` : ""}
      ${!S.dias && !tent && !S.feitos.length ? `<p class="bn-mini">Nada estudado nos últimos 7 dias ainda.</p>` : ""}
      <p class="bn-mini">Conta só o que está salvo neste navegador, no seu perfil. ${S.semData ? `As tentativas só ganharam data na α 10.3: ${pl(S.semData, "tentativa antiga fica", "tentativas antigas ficam")} fora daqui.` : "As tentativas só ganharam data na α 10.3."}</p>`;
  } };
  T.foco = { vale: () => !!J.foco, monta(c) {
    c.innerHTML = `<div class="bts bn-bts"><button type="button" class="bt peq" data-m="25">25 min</button><button type="button" class="bt peq" data-m="50">50 min</button></div><p class="bn-mini" aria-live="polite">O relógio aparece no canto da tela e continua quando você abre um tema. O tempo entra no calendário.</p>`;
    c.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => {
      if (!J.foco) return; const e = J.foco.estado();
      if (!e.on && !J.foco.liga()) { c.querySelector(".bn-mini").textContent = "Não dá para ligar o foco durante um simulado."; return; }
      J.foco.acao(b.dataset.m); J.foco.acao("vai");
      c.querySelector(".bn-mini").textContent = "Foco de " + b.dataset.m + " min ligado. Bom estudo!";
    }));
  } };
  const K_NOTAS = "jarvis:notas", MAX_NOTAS = 5000;
  T.notas = { monta(c) {
    c.innerHTML = `<label class="bn-mini" for="bn-notas-txt">Anotações que não são de um tema só (ficam só neste navegador, no seu perfil).</label><textarea id="bn-notas-txt" class="bn-notas" rows="6" maxlength="${MAX_NOTAS}" spellcheck="true"></textarea><p class="bn-mini bn-notas-st" aria-live="polite"></p>`;
    const ta = c.querySelector("textarea"), st = c.querySelector(".bn-notas-st"); let tm = null;
    const v = ler(K_NOTAS); ta.value = typeof v === "string" ? v.slice(0, MAX_NOTAS) : "";
    const salva = () => { const t = ta.value.slice(0, MAX_NOTAS); if (t.trim()) { st.textContent = por(K_NOTAS, t) ? "salvo" : "não deu para salvar (memória do navegador cheia?)"; } else { tira(K_NOTAS); st.textContent = ""; } };
    ta.addEventListener("input", () => { clearTimeout(tm); st.textContent = "…"; tm = setTimeout(salva, 400); });
    ta.addEventListener("blur", () => { clearTimeout(tm); salva(); });
  } };

  /* ferramentas grandes: cada uma diz de que precisa (mesma regra das seções) */
  const FERR = [
    /* α 8.7: o ábaco virou uma matéria de tela inteira (#/abaco) e só abre com o interruptor ao lado do título da Matemática ligado */
    { id: "abaco", tit: "Ábaco (soroban)", req: "matematica", desc: "Abre o Ábaco em tela inteira.", vai: () => (J.abacoLigado && J.abacoLigado() ? "#/abaco" : "#/matematica"), descDe: () => (J.abacoLigado && J.abacoLigado() ? "Abre o Ábaco em tela inteira." : "Desligado: ligue o interruptor ao lado do título da Matemática.") },
    { id: "calc", tit: "Cálculo mental", req: "matematica", desc: "Contas rápidas contra o relógio.", abre: (c) => J.bonusCalculo && J.bonusCalculo(c) },
    { id: "folha", tit: "Folha de simulado", req: "algum", desc: "Anote as respostas com ● X / e corrija depois.", abre: (c) => J.bonusFolha(c) },
  ];
  J.BONUS_FERR = FERR;
  J.bonusFerrVisiveis = () => FERR.filter((f) => J.bonusPode(f.req) && (f.id !== "abaco" || J.abacoCfg) && (f.id !== "calc" || J.bonusCalculo));
  T.ferr = { vale: () => J.bonusFerrVisiveis().length > 0, monta(c, onde) {
    const l = J.bonusFerrVisiveis();
    c.innerHTML = `<div class="bn-ferr">${l.map((f) => `<button type="button" class="bn-ferr-bt" data-f="${f.id}"><b>${esc(f.tit)}</b><span>${esc(f.descDe ? f.descDe() : f.desc)}</span></button>`).join("")}</div>`;
    c.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { const f = FERR.find((x) => x.id === b.dataset.f); if (!f || !J.bonusPode(f.req)) return; if (f.vai) { location.hash = f.vai(); return; } J.bonusJanela(f.tit, f.abre, onde); }));
  } };

  /* ---------- folha de simulado ----------
     Formato das respostas (o do autor): "1C● 2AX 3D/" — número, letra (A a E) e a marca: ● (ou o, *, •) certeza, X dúvida, / chute; sem marca vale.
     "5-" ou "5_" = em branco. O gabarito pode vir numerado ("1C 2B") ou em sequência ("CBDAE").
     Enquanto anota, a folha NÃO diz nada de certo ou errado (regra do autor durante simulado); só depois de colar o gabarito e pedir a correção. */
  const K_SIM = "jarvis:simulados", MAX_SIM = 40;
  const MARCA = { "●": "●", "•": "●", o: "●", O: "●", "*": "●", x: "X", X: "X", "/": "/" };
  J.folhaLe = (txt) => {
    const out = {}; const re = /(\d{1,3})\s*[.)-]?\s*([A-Ea-e]|[-_])\s*([●•oO*xX\/])?/g; let m;
    String(txt || "").replace(re, (t, n, l, k) => { n = +n; if (n > 0) out[n] = { l: /[-_]/.test(l) ? "" : l.toUpperCase(), m: k ? MARCA[k] : "" }; return t; });
    return out;
  };
  J.folhaGab = (txt) => {
    const s = String(txt || "").trim(); const out = {};
    if (/\d/.test(s)) { const r = J.folhaLe(s); Object.keys(r).forEach((n) => { if (r[n].l) out[n] = r[n].l; }); }
    else s.replace(/[^A-Ea-e]/g, "").toUpperCase().split("").forEach((l, i) => { out[i + 1] = l; });
    return out;
  };
  J.folhaCorrige = (resp, gab) => {
    const r = { total: 0, certo: 0, errado: 0, branco: 0, grave: [], fragil: [], chuteCerto: [], porMarca: {} };
    ["●", "X", "/", ""].forEach((k) => { r.porMarca[k] = { certo: 0, errado: 0 }; });
    Object.keys(gab).map(Number).sort((a, b) => a - b).forEach((n) => {
      r.total++; const a = resp[n];
      if (!a || !a.l) { r.branco++; return; }
      const ok = a.l === gab[n]; r[ok ? "certo" : "errado"]++; r.porMarca[a.m || ""][ok ? "certo" : "errado"]++;
      if (!ok && a.m === "●") r.grave.push(n);
      if (ok && (a.m === "X" || a.m === "/")) r.fragil.push(n + a.m);
    });
    return r;
  };
  const minutos = (a, b) => { const p = (s) => { const m = String(s || "").match(/^(\d{1,2})[:h](\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; }; const x = p(a), y = p(b); if (x == null || y == null) return null; let d = y - x; if (d < 0) d += 24 * 60; return d; };
  const durTxt = (d) => (d == null ? "" : d >= 60 ? Math.floor(d / 60) + "h" + String(d % 60).padStart(2, "0") : d + " min");
  const sims = () => { const l = json(K_SIM, []); return Array.isArray(l) ? l.filter((s) => s && typeof s === "object" && Array.isArray(s.b)).slice(0, MAX_SIM) : []; };
  const gravaSims = (l) => por(K_SIM, JSON.stringify(l.slice(0, MAX_SIM)));
  const novoId = () => "s" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
  const hojeTxt = () => { const d = new Date(); return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear(); };

  J.bonusFolha = (c) => {
    let atual = null;
    const lista = () => {
      const l = sims();
      c.innerHTML = `<p class="bn-mini">Durante o simulado a folha só guarda: não diz nada de certo ou errado. A correção só aparece quando você colar o gabarito e pedir.</p>
        <div class="bts"><button type="button" class="bt" data-a="novo">+ Novo simulado</button></div>
        <div class="fs-lista">${l.length ? l.map((s) => `<div class="fs-li"><button type="button" class="fs-abre" data-id="${esc(s.id)}"></button><span class="bn-mini">${esc(s.d || "")}</span><button type="button" class="fs-apaga" data-id="${esc(s.id)}" aria-label="apagar este simulado">apagar</button></div>`).join("") : `<p class="bn-mini">Nenhum simulado salvo.</p>`}</div>`;
      c.querySelectorAll(".fs-abre").forEach((b) => { const s = l.find((x) => x.id === b.dataset.id); b.textContent = (s && s.nome) || "(sem nome)"; b.addEventListener("click", () => abre(b.dataset.id)); });
      c.querySelectorAll(".fs-apaga").forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.conf !== "1") { b.dataset.conf = "1"; b.textContent = "apagar mesmo?"; return; }
        gravaSims(sims().filter((x) => x.id !== b.dataset.id)); lista(); }));
      c.querySelector("[data-a=novo]").addEventListener("click", () => { const s = { id: novoId(), nome: "Simulado " + hojeTxt(), d: hojeTxt(), b: [{ m: "", ini: "", fim: "", r: "", g: "" }] }; gravaSims([s].concat(sims())); abre(s.id); });
    };
    const salva = () => { const l = sims(), i = l.findIndex((x) => x.id === atual.id); if (i >= 0) l[i] = atual; else l.unshift(atual); gravaSims(l); };
    const abre = (id) => {
      atual = sims().find((x) => x.id === id); if (!atual) return lista();
      c.innerHTML = `<div class="fs-topo"><button type="button" class="bt peq" data-a="volta">‹ simulados</button><label>nome <input type="text" class="fs-nome" maxlength="60"></label></div>
        <p class="bn-mini">Respostas no seu formato: <code>1C● 2AX 3D/</code> (● certeza, X dúvida, / chute; <code>5-</code> em branco). Horários como 14:05.</p>
        <div class="fs-blocos"></div><div class="bts"><button type="button" class="bt peq" data-a="mais">+ matéria</button></div>
        <h4 class="fs-h">Correção</h4><p class="bn-mini">Cole o gabarito de cada matéria (<code>1C 2B 3D</code> ou <code>CBD…</code>) e peça a correção.</p>
        <div class="bts"><button type="button" class="bt" data-a="corrige">Corrigir</button></div><div class="fs-res" aria-live="polite"></div>`;
      const nome = c.querySelector(".fs-nome"); nome.value = atual.nome || "";
      nome.addEventListener("input", () => { atual.nome = nome.value.slice(0, 60); salva(); });
      c.querySelector("[data-a=volta]").addEventListener("click", lista);
      c.querySelector("[data-a=mais]").addEventListener("click", () => { atual.b.push({ m: "", ini: "", fim: "", r: "", g: "" }); salva(); blocos(); });
      c.querySelector("[data-a=corrige]").addEventListener("click", corrige);
      blocos();
    };
    const blocos = () => {
      const box = c.querySelector(".fs-blocos"); box.innerHTML = "";
      atual.b.forEach((bl, i) => {
        const d = document.createElement("div"); d.className = "fs-bloco";
        d.innerHTML = `<div class="fs-linha"><label>matéria <input type="text" data-k="m" maxlength="40"></label><label>início <input type="text" data-k="ini" maxlength="5" placeholder="14:00" inputmode="numeric"></label><label>fim <input type="text" data-k="fim" maxlength="5" placeholder="15:40" inputmode="numeric"></label>${atual.b.length > 1 ? `<button type="button" class="fs-tira" aria-label="tirar esta matéria">×</button>` : ""}</div>
          <label class="fs-lab">respostas <textarea data-k="r" rows="3" maxlength="2000" spellcheck="false"></textarea></label><p class="bn-mini fs-conta"></p>
          <label class="fs-lab">gabarito (depois do simulado) <textarea data-k="g" rows="2" maxlength="1000" spellcheck="false"></textarea></label>`;
        d.querySelectorAll("[data-k]").forEach((inp) => { inp.value = bl[inp.dataset.k] || ""; inp.addEventListener("input", () => { bl[inp.dataset.k] = inp.value; salva(); conta(); }); });
        const conta = () => { const r = J.folhaLe(bl.r), ns = Object.keys(r), mk = { "●": 0, X: 0, "/": 0 }; ns.forEach((n) => { if (r[n].m) mk[r[n].m]++; }); const dur = durTxt(minutos(bl.ini, bl.fim));
          d.querySelector(".fs-conta").textContent = ns.length ? `${ns.length} anotada${ns.length === 1 ? "" : "s"} · ● ${mk["●"]} · X ${mk.X} · / ${mk["/"]}${dur ? " · " + dur : ""}` : dur ? dur : ""; };
        conta();
        const x = d.querySelector(".fs-tira"); if (x) x.addEventListener("click", () => { atual.b.splice(i, 1); salva(); blocos(); });
        box.appendChild(d);
      });
    };
    const corrige = () => {
      const res = c.querySelector(".fs-res"); res.innerHTML = "";
      let algum = false;
      atual.b.forEach((bl, i) => {
        const g = J.folhaGab(bl.g); if (!Object.keys(g).length) return; algum = true;
        const r = J.folhaCorrige(J.folhaLe(bl.r), g), dur = durTxt(minutos(bl.ini, bl.fim));
        const card = document.createElement("div"); card.className = "fs-card";
        card.innerHTML = `<h5></h5><p><b>${r.certo}</b> de ${r.total} certas${r.branco ? ` · ${r.branco} em branco` : ""}${dur ? ` · ${dur}` : ""}</p>
          <table class="tb fs-tb"><tr><th>marca</th><th>certas</th><th>erradas</th></tr>${["●", "X", "/", ""].map((k) => `<tr><td>${k || "sem marca"}</td><td>${r.porMarca[k].certo}</td><td>${r.porMarca[k].errado}</td></tr>`).join("")}</table>
          <p class="fs-grave">${r.grave.length ? `Erro com ● (o mais grave: conceito errado ou transcrição): questões ${r.grave.join(", ")}.` : "Nenhum erro com ●."}</p>
          <p class="fs-fragil">${r.fragil.length ? `Acerto com X ou / (ponto frágil): ${r.fragil.join(", ")}.` : "Nenhum acerto com X ou /."}</p>`;
        card.querySelector("h5").textContent = bl.m || "Matéria " + (i + 1);
        res.appendChild(card);
      });
      if (!algum) res.innerHTML = `<p class="bn-mini">Cole o gabarito de pelo menos uma matéria.</p>`;
    };
    lista();
    return { abre, lista, atual: () => atual };
  };
})();
