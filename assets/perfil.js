/* Perfis (α 8.3; α 8.4, pedido do autor: "tira a opção de criar uma conta, deixa apenas entrar usuário").
   - Os perfis são FIXOS, cadastrados aqui pelo autor: não se cria perfil pela tela. Cada um tem um nome (até 10 caracteres),
     o sal e o resultado do PBKDF2-SHA256 (150 000 voltas) da senha, e as chaves de acesso que ele libera ao entrar.
     A senha nunca está em arquivo nenhum do repositório. Não é segurança de verdade (site estático, repositório público).
   - "ADM" (o autor) libera o acesso de ADM, com a animação do buraco negro. Os perfis dos amigos (α 8.4) liberam só o japonês
     (no cartão Línguas), a busca do Jarvis e a engrenagem de personalização, SEM animação (pedido do autor).
   - Sair do perfil VOLTA A VISITANTE (α 8.5, pedido do autor): o acesso inteiro é apagado.
   - Progresso separado por perfil (α 8.5, ideia 11 do autor): só as chaves de PROGRESSO (temas feitos, marcas ● X /, primeira
     tentativa, chefões, "onde parei", favoritos, notas, marca-texto e o calendário) trocam de lugar; configurações e estados de ferramenta continuam comuns.
     O progresso de quem está no navegador fica nas próprias chaves; o dos outros fica guardado em jarvis:espaco:<nome>
     (jarvis:espaco:~visitante para quem não está em perfil); o dono do que está nas chaves fica em jarvis:espaco-dono.
     Na PRIMEIRA vez que um perfil entra, ele herda o progresso que já estava no navegador (o visitante não abre nada, então
     não perde nada; e o ADM fica com o progresso de antes). Antes da primeira troca, uma cópia de segurança vai para
     jarvis:backup:antes-perfis. A troca só apaga as chaves depois de conseguir guardar a cópia (sem espaço, não troca).
   - Desenho e cor do perfil (ideias 9 e 10): jarvis:perfil-visual = { nome em minúsculas: { av, cor } }, comum ao navegador.
   - O perfil aberto fica em jarvis:perfil. A lista jarvis:perfis da α 8.3 (perfis criados no navegador) não é mais lida nem apagada.
   - A senha é conferida sem os espaços do começo e do fim.
   - Na primeira visita o painel abre sozinho uma vez (jarvis:perfil-convite).
   - Para pôr um perfil novo: gerar o sal e o resultado em Python (hashlib.pbkdf2_hmac("sha256", senha, sal, 150000, 32))
     e acrescentar uma linha em PERFIS, com as chaves (ids de assets/acesso-config.js). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const K_ATUAL = "jarvis:perfil", K_CONVITE = "jarvis:perfil-convite";
  const MAX_NOME = 10;
  const JAP = ["japones", "jarvis", "config"]; /* japonês, busca do Jarvis, engrenagem */
  /* tudo o que os códigos avulsos liberam (22/12/2026, perfil da avó do autor: "liberação de tudo, porém não coloca o nome de adm").
     Os exclusivos do ADM (figura "buraco negro", título dourado) continuam só do ADM: nenhum outro código os libera (fixo no motor). */
  const TUDO = ["fisica", "matematica", "quimica", "idiomas", "config", "alemao", "sanscrito", "japones", "jarvis"];
  const PERFIS = [
    { n: "ADM", s: "541695bb8e91ac5021cdbee9c253a6dc", h: "abe967108b267137778a74cf1cea44c5499afb3c9a37e0a21d0bb4e56abac123", it: 150000, chaves: ["adm"], anim: "adm" },
    { n: "miranda", s: "9a3f49481873d6bafa55f8fdefab82ab", h: "98f904ea4adec6ef3bd0796da68beae6e5ab7f88a358331b87d2c0b032a510ad", it: 150000, chaves: JAP },
    { n: "giovanni", s: "c4d693e81669edf49adafd0b7a9cc3e3", h: "8afa8fa54a43769de3fb0fcab3c2a97bd6844de15338b5888e6fbb752ac4b472", it: 150000, chaves: JAP },
    { n: "enzo", s: "54bc0bf71054eedf85f01e7b9f32a282", h: "d22776e790d7d18f85411fd321e7688764d4328339ae99c1182d95c880b281bd", it: 150000, chaves: JAP },
    { n: "beijocas", s: "92463a1c2163a58c8dcf6453a60813b1", h: "62ed8a4b8c6b6fcfec7d3a1081fa31bd442825b22b81a5c5a541223d6b85e174", it: 150000, chaves: JAP },
    { n: "modene", s: "7780584debfa449d9661b3050f23d48c", h: "4ce15e096cb9958cec59a41c78d5acb3559b15bab39902b6a355fbc8078fd72f", it: 150000, chaves: JAP },
    { n: "maisa", s: "44d985b03e8b143dd8a9585ac80c9fe0", h: "98ef2a843d9ecdbd9e32ae7193f42832de1466addc7f931aef8fbc0e15b92015", it: 150000, chaves: TUDO, tutorial: "maisa" },
  ];
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const por = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const limpaNome = (t) => String(t || "").normalize("NFC").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  const chave = (t) => limpaNome(t).toLocaleLowerCase("pt-BR");
  const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
  const deHex = (h) => new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)));
  const temCripto = () => !!(window.crypto && crypto.subtle);
  async function deriva(senha, salHex, voltas) {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(senha)), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: deHex(salHex), iterations: voltas }, k, 256));
  }
  const iguais = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
  const acha = (n) => PERFIS.find((p) => chave(p.n) === chave(n)) || null;
  const atual = () => { const p = acha(ler(K_ATUAL)); return p ? p.n : null; };
  function libera(novas) { /* acrescenta as chaves que faltam em jarvis:acesso; devolve as que eram novas */
    let ch = []; try { const o = JSON.parse(ler("jarvis:acesso")); if (o && Array.isArray(o.chaves)) ch = o.chaves; } catch (e) {}
    const falta = novas.filter((c) => !ch.includes(c) && !ch.includes("adm"));
    if (falta.length) por("jarvis:acesso", JSON.stringify({ chaves: ch.concat(falta) }));
    return falta;
  }
  /* ---------- progresso separado por perfil ---------- */
  const K_DONO = "jarvis:espaco-dono", K_BACKUP = "jarvis:backup:antes-perfis", VISIT = "~visitante";
  const PROG = /^(fisica|mat|qui|rus|ale|san|jap):(feitos$|favoritos$|ultimo:|marca:|resultado:|tipoerro:|chefao:|vencido:|nota:|grifo:|tutorial$)/; /* α 8.6: jap:tutorial ("nunca mais mostrar" do tutorial do Japonês) é de cada perfil */
  const ehProg = (k) => k === "jarvis:dias" || k === "jarvis:notas" || k === "jarvis:simulados" || PROG.test(k); /* α 8.6: bloco de notas e folhas de simulado da barra Bônus também são de cada perfil */
  const chavesProg = () => { const o = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (ehProg(k)) o.push(k); } } catch (e) {} return o; };
  const grava = (k, v) => { try { localStorage.setItem(k, v); return localStorage.getItem(k) === v; } catch (e) { return false; } };
  /* põe nas chaves o progresso de "alvo" (nome do perfil ou null = visitante); devolve false se não conseguiu guardar a cópia */
  function trocaEspaco(alvoNome) {
    const dono = ler(K_DONO) || VISIT, alvo = alvoNome ? chave(alvoNome) : VISIT;
    if (dono === alvo) return true;
    const ks = chavesProg(), agora = {}; ks.forEach((k) => { agora[k] = ler(k); });
    if (!ler(K_BACKUP) && ks.length && !grava(K_BACKUP, JSON.stringify(agora))) return false;
    const kAlvo = "jarvis:espaco:" + alvo, guardado = ler(kAlvo);
    if (guardado === null && alvo !== VISIT && dono === VISIT) { /* primeira vez deste perfil: herda o que já está no navegador */
      if (!grava("jarvis:espaco:" + VISIT, "{}")) return false;
      return grava(K_DONO, alvo);
    }
    if (!grava("jarvis:espaco:" + dono, JSON.stringify(agora))) return false; /* sem a cópia, nada é apagado */
    let novo = {}; try { const o = JSON.parse(guardado || "{}"); if (o && typeof o === "object" && !Array.isArray(o)) novo = o; } catch (e) {}
    ks.forEach((k) => { try { localStorage.removeItem(k); } catch (e) {} });
    Object.keys(novo).forEach((k) => { if (ehProg(k) && typeof novo[k] === "string") por(k, novo[k]); });
    por(kAlvo, null);
    return grava(K_DONO, alvo);
  }
  /* ---------- desenho e cor do perfil ---------- */
  const K_VIS = "jarvis:perfil-visual";
  const AVATARES = {
    letra: null,
    atomo: `<ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>`,
    planeta: `<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10" ry="3.2" transform="rotate(-18 12 12)"/>`,
    foguete: `<path d="M12 3c3 2.5 4.5 6 4.5 10l-2 3h-5l-2-3C7.5 9 9 5.5 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9.5 16l-2.5 3.5M14.5 16l2.5 3.5M12 16v4.5"/>`,
    lua: `<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.6A7 7 0 0 1 15.5 3.5z"/>`,
    estrela: `<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6-4.5-4.1 6-.7z"/>`,
    torii: `<path d="M3.5 6.5c5.5 1.2 11.5 1.2 17 0M5.5 10h13M7.5 7.5V20M16.5 7.5V20"/>`,
    onda: `<path d="M2.5 12c2.4-4 4.8-4 7.2 0s4.8 4 7.2 0 3.6-2.6 4.6-1.4"/><path d="M2.5 17c2.4-2.5 4.8-2.5 7.2 0s4.8 2.5 7.2 0" opacity=".55"/>`,
    pi: `<path d="M4.5 7.5h15M9 7.5V19M15 7.5v9.5c0 1.3.8 2 2 2"/>`,
    cristal: `<path d="M12 2.8l6.5 4v10.4L12 21.2l-6.5-4V6.8z"/><path d="M12 2.8v18.4M5.5 6.8l13 10.4M18.5 6.8l-13 10.4" opacity=".5"/>`,
    gato: `<path d="M5 9.5V4l4 3.2h6L19 4v5.5c0 5-3 9-7 9s-7-4-7-9z"/><circle cx="9.5" cy="12" r=".9" fill="currentColor"/><circle cx="14.5" cy="12" r=".9" fill="currentColor"/><path d="M11 15h2"/>`,
    folha: `<path d="M5 19c0-8.5 5.5-14 14-14 0 8.5-5.5 14-14 14z"/><path d="M5 19L14 10"/>`,
    livro: `<path d="M12 6.5c-2-1.4-4.5-2-7.5-2v12.5c3 0 5.5.6 7.5 2 2-1.4 4.5-2 7.5-2V4.5c-3 0-5.5.6-7.5 2z"/><path d="M12 6.5v12.5"/>`,
  };
  const CORES = ["--acc", "--mA", "--mC", "--mN", "--mK2", "--mO", "--mU", "--mR", "--mJA", "--mDE", "--mSA", "--mT"];
  const lerVis = () => { try { const o = JSON.parse(ler(K_VIS)); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const visual = (n) => { const v = lerVis()[chave(n || "")] || {}; return { av: AVATARES[v.av] !== undefined ? v.av : "letra", cor: CORES.includes(v.cor) ? v.cor : "--acc" }; };
  const poeVisual = (n, campo, valor) => { const o = lerVis(), k = chave(n), v = o[k] || {}; v[campo] = valor; o[k] = v; por(K_VIS, JSON.stringify(o)); };
  const avatarHtml = (n, av) => av && AVATARES[av] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AVATARES[av]}</svg>` : `<span class="jv-pf-letra"></span>`;
  /* saudação pela hora do computador */
  const saudacao = (d) => { const h = (d || new Date()).getHours(); return h >= 5 && h < 12 ? "Bom dia" : h >= 12 && h < 18 ? "Boa tarde" : "Boa noite"; };
  const P = (J.perfil = {
    MAX_NOME, PERFIS, atual, nomes: () => PERFIS.map((p) => p.n), visual, poeVisual, AVATARES, CORES, avatarHtml, saudacao, trocaEspaco, ehProg,
    async entrar(nome, senha) {
      const n = limpaNome(nome), sen = String(senha || "").trim(), falha = { ok: false, erro: "Nome ou senha não conferem." }; /* sem dizer qual dos dois */
      if (!n || !sen) return falha;
      if (!temCripto()) return { ok: false, erro: "Este navegador não permite usar perfis aqui." };
      const reg = acha(n);
      if (!reg) { await deriva(sen, PERFIS[0].s, 1000); return falha; } /* um pouco de conta, para não responder na hora */
      if (!iguais(await deriva(sen, reg.s, reg.it), reg.h)) return falha;
      if (!trocaEspaco(reg.n)) return { ok: false, erro: "Não deu para separar o progresso (o navegador está sem espaço)." };
      por(K_ATUAL, reg.n);
      const novas = libera(reg.chaves);
      return { ok: true, nome: reg.n, novas, anim: novas.length ? reg.anim || null : null };
    },
    /* α 8.5 (pedido do autor: "quando sai da conta mantém as coisas, não tem sentido nenhum; faz perder tudo quando sai"):
       sair do perfil volta a VISITANTE: apaga o acesso inteiro (jarvis:acesso), inclusive códigos digitados à parte. O progresso de estudo fica. */
    sair() { trocaEspaco(null); por(K_ATUAL, null); if (window.ACESSO && window.ACESSO.zerar) window.ACESSO.zerar(); else por("jarvis:acesso", null); }
  });

  /* quem já estava num perfil antes da α 8.5 é o dono do progresso que está nas chaves (senão o próximo perfil o herdaria) */
  if (atual() && !ler(K_DONO)) por(K_DONO, chave(atual()));

  /* ---------- botão e painel (tela inicial, canto de cima à esquerda) ---------- */
  const ICONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 19.5c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5"/></svg>`;
  J.perfilBotao = (onde) => {
    if (!onde) return;
    const caixa = document.createElement("div"); caixa.className = "jv-perfil";
    caixa.innerHTML = `<button type="button" class="jv-pf-bt" aria-haspopup="dialog" aria-expanded="false" aria-controls="jv-pf-painel"><span class="jv-pf-av"></span><span class="jv-pf-nome"></span></button>
      <div class="jv-pf-painel" id="jv-pf-painel" role="dialog" aria-label="Perfil" hidden></div>`;
    onde.appendChild(caixa);
    const bt = caixa.querySelector(".jv-pf-bt"), painel = caixa.querySelector(".jv-pf-painel");
    let ocupado = false;
    /* depois de sair, a tela inicial é refeita (tudo volta a trancar); em "trocar de perfil" o painel de entrar abre de novo */
    const refaz = (abrir) => { const pg = document.getElementById("pagina"); if (pg && J.home && location.hash.replace(/^#\/?/, "").split("/")[0] in { "": 1, home: 1 }) { J.home(pg); const nb = pg.querySelector(".jv-pf-bt"); if (nb) { if (abrir) nb.click(); nb.focus(); } } else { pintaBotao(); if (abrir) pintaPainel(); else abre(false); } };
    const pintaAv = (av, n) => { const v = visual(n); av.innerHTML = avatarHtml(n, v.av); const l = av.querySelector(".jv-pf-letra"); if (l) l.textContent = Array.from(n)[0].toLocaleUpperCase("pt-BR"); av.style.setProperty("--pf", `var(${v.cor})`); av.classList.add("letra"); };
    const pintaBotao = () => { const n = atual(), av = bt.querySelector(".jv-pf-av");
      if (n) pintaAv(av, n); else { av.innerHTML = ICONE; av.classList.remove("letra"); av.style.removeProperty("--pf"); }
      bt.querySelector(".jv-pf-nome").textContent = n || "Entrar"; bt.title = n ? "Perfil: " + n : "Entrar num perfil"; };
    const abre = (v) => { painel.hidden = !v; bt.setAttribute("aria-expanded", String(v)); caixa.classList.toggle("aberto", v); if (v) pintaPainel(); };
    function pintaPainel() {
      const n = atual();
      if (n) {
        const v = visual(n);
        painel.innerHTML = `<p class="jv-pf-ola">${saudacao()}, <b></b>.</p>
          <p class="jv-pf-sub">Desenho</p><div class="jv-pf-avs" role="group" aria-label="Desenho do perfil">${Object.keys(AVATARES).map((k) => `<button type="button" class="jv-pf-avop" data-av="${k}" aria-pressed="${v.av === k}" title="${k === "letra" ? "a primeira letra do nome" : k}" style="--pf:var(${v.cor})">${avatarHtml(n, k)}</button>`).join("")}</div>
          <p class="jv-pf-sub">Cor</p><div class="jv-pf-cores" role="group" aria-label="Cor do perfil">${CORES.map((c) => `<button type="button" class="jv-pf-cor" data-cor="${c}" aria-pressed="${v.cor === c}" style="--pf:var(${c})" aria-label="cor ${c.slice(2)}"></button>`).join("")}</div>
          <a class="jv-pf-ver" href="#/perfil">Ver meu perfil e o meu progresso</a>
          <div class="jv-pf-acoes"><button type="button" data-a="trocar">Trocar de perfil</button><button type="button" data-a="sair">Sair</button></div>`;
        painel.querySelector(".jv-pf-ola b").textContent = n;
        painel.querySelectorAll(".jv-pf-letra").forEach((l) => { l.textContent = Array.from(n)[0].toLocaleUpperCase("pt-BR"); });
        painel.querySelectorAll("[data-av]").forEach((b) => b.addEventListener("click", () => { poeVisual(n, "av", b.dataset.av); pintaBotao(); pintaPainel(); const nb = painel.querySelector(`[data-av="${b.dataset.av}"]`); if (nb) nb.focus(); }));
        painel.querySelectorAll("[data-cor]").forEach((b) => b.addEventListener("click", () => { poeVisual(n, "cor", b.dataset.cor); pintaBotao(); pintaPainel(); const nb = painel.querySelector(`[data-cor="${b.dataset.cor}"]`); if (nb) nb.focus(); }));
        painel.querySelector(".jv-pf-ver").addEventListener("click", () => abre(false));
        painel.querySelector("[data-a=trocar]").addEventListener("click", () => { P.sair(); refaz(true); });
        painel.querySelector("[data-a=sair]").addEventListener("click", () => { P.sair(); refaz(false); });
        return;
      }
      painel.innerHTML = `<form class="jv-pf-form" novalidate>
          <label>Nome<input name="nome" type="text" maxlength="${MAX_NOME}" autocomplete="username" spellcheck="false" required></label>
          <label>Senha<input name="senha" type="password" autocomplete="current-password" required></label>
          <button type="submit" class="jv-pf-ok">Entrar</button>
          <p class="jv-pf-msg" aria-live="polite"></p>
        </form>
        <p class="jv-pf-nota">Os perfis são cadastrados pelo autor do site.</p>`;
      const f = painel.querySelector("form"), msg = painel.querySelector(".jv-pf-msg");
      f.addEventListener("submit", async (e) => {
        e.preventDefault(); if (ocupado) return; ocupado = true; msg.textContent = "conferindo…"; msg.className = "jv-pf-msg";
        let r; try { r = await P.entrar(f.elements.nome.value, f.elements.senha.value); } catch (err) { r = { ok: false, erro: "Não deu para usar o perfil neste navegador." }; }
        ocupado = false;
        if (!r.ok) { msg.textContent = r.erro; msg.className = "jv-pf-msg erro"; f.elements.senha.value = ""; return; }
        pintaBotao(); abre(false);
        if (r.novas.length) { const pg = document.getElementById("pagina"); if (pg && J.home) J.home(pg); } /* a tela é refeita com o que o perfil abriu */
        if (r.anim === "adm" && J._anim && J._anim.buraco) J._anim.buraco(); /* só o ADM tem animação; os outros perfis entram sem nenhuma */
        try { window.dispatchEvent(new CustomEvent("jarvis-perfil", { detail: { nome: r.nome } })); } catch (x) {} /* o tutorial da Maisa ouve isto */
      });
    }
    bt.addEventListener("click", () => abre(painel.hidden));
    const fora = (e) => { if (!document.body.contains(caixa)) { document.removeEventListener("pointerdown", fora, true); document.removeEventListener("keydown", tecla); return; } if (!painel.hidden && !caixa.contains(e.target)) abre(false); };
    const tecla = (e) => { if (e.key === "Escape" && document.body.contains(caixa) && !painel.hidden) { abre(false); bt.focus(); } };
    document.addEventListener("pointerdown", fora, true); /* pointerdown: um campo desativado (o do Jarvis, para o visitante) não gera click */ document.addEventListener("keydown", tecla);
    pintaBotao();
    if (!atual() && !ler(K_CONVITE)) { por(K_CONVITE, "1"); abre(true); }
  };
})();
