/* Alemão · aba Leitura e tradução: falsos amigos e palavras de dois sentidos (DL07).
   Dados: SIM.DE.ARMA e SIM.DE.FALS (GERADOS por tools/alemao/gera-alemao.py, listas FA_PT e DS_PT).
   Falso amigo = linha do apêndice "False friends between English and German" do Wiktionary em inglês, que o gerador só aceita se o
   sentido da coluna 2 também estiver numa definição do verbete da palavra. A fonte é inglês × alemão: não existe, entre as fontes
   do site, lista português × alemão, e nada aqui finge que existe.
   Dois sentidos = substantivo cujo verbete traz as duas definições (a comum e a técnica); as duas são exigidas pelo gerador.
   Tradução para o português: do site. Treino na hora, placar só da sessão; nada de repetição espaçada. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.de;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const emb = (lista, r) => { const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 42px/1.15 Inter,system-ui,sans-serif";
  const curto = (pt) => pt.split(/[,;(]/)[0].trim();

  /* ---------- núcleo ---------- */
  Z.faFalsos = () => SIM.DE.ARMA.filter((x) => x.tipo === "falso");
  Z.faDois = () => SIM.DE.ARMA.filter((x) => x.tipo === "dois");
  Z.faDe = (w) => SIM.DE.ARMA.find((x) => x.w === w);
  // a palavra inglesa parecida é IGUAL nas letras (sem contar a maiúscula)?
  Z.faIgual = (x) => x.w.toLowerCase() === x.ing.toLowerCase();
  // medidas, contadas na hora
  Z.placarFa = () => { const A = Z.faFalsos(), B = Z.faDois(), F = SIM.DE.FALS, cl = {};
    A.forEach((x) => { cl[x.cl] = (cl[x.cl] || 0) + 1; });
    return { falsos: A.length, dois: B.length, apx: F.n, resto: F.resto.length, diverg: F.diverg ? 1 : 0, classes: cl, iguais: A.filter(Z.faIgual).length,
      rotTec: B.filter((x) => x.rot).length, rotComum: B.filter((x) => x.comumRot).length }; };
  // quatro opções em português para um falso amigo: o sentido certo, o da palavra inglesa parecida (a armadilha) e dois de outras linhas
  Z.faOpcoes = (x, r) => { const fora = emb(Z.faFalsos().filter((y) => y.w !== x.w && curto(y.pt) !== curto(x.pt) && curto(y.pt) !== curto(x.ingPt)), r).slice(0, 2);
    return emb([{ t: curto(x.pt), tipo: "certa" }, { t: curto(x.ingPt), tipo: "armadilha" }, ...fora.map((y) => ({ t: curto(y.pt), tipo: "outra" }))], r); };
  // quatro palavras de dois sentidos, mostradas com o sentido comum; uma delas tem o sentido técnico pedido
  Z.faQuatro = (x, r) => emb([x, ...emb(Z.faDois().filter((y) => y.w !== x.w), r).slice(0, 3)], r);

  /* ---------- laboratórios ---------- */
  /* nome: "Caiu na armadilha? O que a palavra alemã quer dizer" · matéria: Alemão · tema: DL07 */
  SIM.deFaArmadilha = (el, F) => { const L = Z.faFalsos(); let r = rng(1), fila = [], x = null, ops = [], res = null, certos = 0, caiu = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const monta = () => { ops = Z.faOpcoes(x, r); res = null; desenha(); };
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); monta(); };
    const poe = (w) => { x = Z.faDe(w); monta(); };
    const responde = (k) => { if (res !== null || !ops[k]) return; res = k; feitos++; if (ops[k].tipo === "certa") certos++; if (ops[k].tipo === "armadilha") caiu++; desenha(); };
    const desenha = () => { q("[data-v=pal]").innerHTML = `<div lang="de" style="${GRANDE}">${esc(Z.vcCom(x))}</div><div style="font-size:13px;color:var(--ink2);margin-top:8px">${esc(Z.vcClasse(x))}</div>`;
      q("[data-v=ops]").innerHTML = ops.map((o, k) => `<button class="bt" data-k="${k}">${esc(o.t)}</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => { const o = ops[+b.dataset.k]; b.disabled = res !== null; b.style.borderColor = res === null ? "" : o.tipo === "certa" ? "var(--ok)" : +b.dataset.k === res ? "var(--bad, #e06666)" : ""; b.addEventListener("click", () => responde(+b.dataset.k)); });
      const o = res === null ? null : ops[res];
      q("[data-v=lt]").innerHTML = vis("resultado", !o ? "?" : o.tipo === "certa" ? "certo" : o.tipo === "armadilha" ? "caiu na armadilha" : "ainda não") + vis("o inglês parecido", !o ? "?" : esc(x.ing) + " = " + esc(curto(x.ingPt))) + vis("acertos", `${certos} de ${feitos}`) + vis("armadilhas", String(caiu));
      q("[data-v=st]").textContent = !o ? "Uma das opções é o sentido da palavra inglesa parecida: é a armadilha. Escolha o que a palavra ALEMÃ quer dizer." : `${Z.vcCom(x)}: ${x.pt}. O apêndice dá "${x.apx}". A palavra inglesa "${x.ing}" (${x.ingPt}) se diz em alemão, segundo o apêndice: ${x.ingDe}. Tradução para o português: do site.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFaArmadilha._ult = { semente: (n) => { r = rng(n); fila = []; certos = caiu = feitos = 0; prox(); }, poe, responde, prox, est: () => ({ w: x.w, pt: x.pt, ops: ops.map((o) => o.t), tipos: ops.map((o) => o.tipo), res, certos, caiu, feitos, st: q("[data-v=st]").textContent }) }; prox(); };

  /* nome: "Palavra de todo dia, sentido técnico: qual delas é?" · matéria: Alemão · tema: DL07 */
  SIM.deFaDoisLab = (el, F) => { const L = Z.faDois(); let r = rng(1), fila = [], x = null, ops = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="text-align:center;padding:16px 10px"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const monta = () => { ops = Z.faQuatro(x, r); res = null; desenha(); };
    const prox = () => { if (!fila.length) fila = emb(L, r); x = fila.pop(); monta(); };
    const poe = (w) => { x = Z.faDe(w); monta(); };
    const responde = (k) => { if (res !== null || !ops[k]) return; res = k; feitos++; if (ops[k].w === x.w) certos++; desenha(); };
    const desenha = () => { q("[data-v=pal]").innerHTML = `<div style="font-size:13px;color:var(--ink2)">sentido técnico</div><div style="font:700 32px/1.2 Inter,system-ui,sans-serif;margin-top:4px">${esc(x.pt)}</div><div style="font-size:13px;color:var(--ink2);margin-top:8px">Qual destas palavras de todo dia também quer dizer isso?</div>`;
      q("[data-v=ops]").innerHTML = ops.map((o, k) => `<button class="bt" data-k="${k}"><span lang="de" style="font-weight:700">${esc(Z.vcCom(o))}</span><br><span style="font-size:12px;color:var(--ink2)">${esc(curto(o.comum))}</span></button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => { const o = ops[+b.dataset.k]; b.disabled = res !== null; b.style.borderColor = res === null ? "" : o.w === x.w ? "var(--ok)" : +b.dataset.k === res ? "var(--bad, #e06666)" : ""; b.addEventListener("click", () => responde(+b.dataset.k)); });
      const fez = res !== null, ok = fez && ops[res].w === x.w;
      q("[data-v=lt]").innerHTML = vis("resultado", !fez ? "?" : ok ? "certo" : "ainda não") + vis("rótulo no dicionário", !fez ? "?" : esc(x.rot || "sem rótulo")) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = !fez ? "Embaixo de cada palavra está o sentido comum. Uma delas tem, no mesmo verbete, o sentido técnico pedido." : `${Z.vcCom(x)}: sentido comum "${x.comum}" (o dicionário escreve "${x.comumEn.slice(0, 70)}"); sentido técnico "${x.pt}" (o dicionário escreve "${x.en.slice(0, 70)}"). Tradução para o português: do site.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deFaDoisLab._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe, responde, prox, est: () => ({ w: x.w, pt: x.pt, ops: ops.map((o) => o.w), res, certos, feitos, st: q("[data-v=st]").textContent }) }; prox(); };
})();
