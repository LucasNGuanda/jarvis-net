/* Perfis (α 8.3; α 8.4, pedido do autor: "tira a opção de criar uma conta, deixa apenas entrar usuário").
   - Os perfis são FIXOS, cadastrados aqui pelo autor: não se cria perfil pela tela. Cada um tem um nome (até 10 caracteres),
     o sal e o resultado do PBKDF2-SHA256 (150 000 voltas) da senha, e as chaves de acesso que ele libera ao entrar.
     A senha nunca está em arquivo nenhum do repositório. Não é segurança de verdade (site estático, repositório público).
   - "ADM" (o autor) libera o acesso de ADM, com a animação do buraco negro. Os perfis dos amigos (α 8.4) liberam só o japonês
     (no cartão Línguas), a busca do Jarvis e a engrenagem de personalização, SEM animação (pedido do autor).
   - Sair do perfil VOLTA A VISITANTE (α 8.5, pedido do autor): o acesso inteiro é apagado; o progresso de estudo fica.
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
  const PERFIS = [
    { n: "ADM", s: "541695bb8e91ac5021cdbee9c253a6dc", h: "abe967108b267137778a74cf1cea44c5499afb3c9a37e0a21d0bb4e56abac123", it: 150000, chaves: ["adm"], anim: "adm" },
    { n: "miranda", s: "9a3f49481873d6bafa55f8fdefab82ab", h: "98f904ea4adec6ef3bd0796da68beae6e5ab7f88a358331b87d2c0b032a510ad", it: 150000, chaves: JAP },
    { n: "giovanni", s: "c4d693e81669edf49adafd0b7a9cc3e3", h: "8afa8fa54a43769de3fb0fcab3c2a97bd6844de15338b5888e6fbb752ac4b472", it: 150000, chaves: JAP },
    { n: "enzo", s: "54bc0bf71054eedf85f01e7b9f32a282", h: "d22776e790d7d18f85411fd321e7688764d4328339ae99c1182d95c880b281bd", it: 150000, chaves: JAP },
    { n: "beijocas", s: "92463a1c2163a58c8dcf6453a60813b1", h: "62ed8a4b8c6b6fcfec7d3a1081fa31bd442825b22b81a5c5a541223d6b85e174", it: 150000, chaves: JAP },
    { n: "modene", s: "7780584debfa449d9661b3050f23d48c", h: "4ce15e096cb9958cec59a41c78d5acb3559b15bab39902b6a355fbc8078fd72f", it: 150000, chaves: JAP },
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
  const P = (J.perfil = {
    MAX_NOME, PERFIS, atual, nomes: () => PERFIS.map((p) => p.n),
    async entrar(nome, senha) {
      const n = limpaNome(nome), sen = String(senha || "").trim(), falha = { ok: false, erro: "Nome ou senha não conferem." }; /* sem dizer qual dos dois */
      if (!n || !sen) return falha;
      if (!temCripto()) return { ok: false, erro: "Este navegador não permite usar perfis aqui." };
      const reg = acha(n);
      if (!reg) { await deriva(sen, PERFIS[0].s, 1000); return falha; } /* um pouco de conta, para não responder na hora */
      if (!iguais(await deriva(sen, reg.s, reg.it), reg.h)) return falha;
      por(K_ATUAL, reg.n);
      const novas = libera(reg.chaves);
      return { ok: true, nome: reg.n, novas, anim: novas.length ? reg.anim || null : null };
    },
    /* α 8.5 (pedido do autor: "quando sai da conta mantém as coisas, não tem sentido nenhum; faz perder tudo quando sai"):
       sair do perfil volta a VISITANTE: apaga o acesso inteiro (jarvis:acesso), inclusive códigos digitados à parte. O progresso de estudo fica. */
    sair() { por(K_ATUAL, null); if (window.ACESSO && window.ACESSO.zerar) window.ACESSO.zerar(); else por("jarvis:acesso", null); }
  });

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
    const pintaBotao = () => { const n = atual(), av = bt.querySelector(".jv-pf-av");
      if (n) { av.textContent = Array.from(n)[0].toLocaleUpperCase("pt-BR"); av.classList.add("letra"); } else { av.innerHTML = ICONE; av.classList.remove("letra"); }
      bt.querySelector(".jv-pf-nome").textContent = n || "Entrar"; bt.title = n ? "Perfil: " + n : "Entrar num perfil"; };
    const abre = (v) => { painel.hidden = !v; bt.setAttribute("aria-expanded", String(v)); caixa.classList.toggle("aberto", v); if (v) pintaPainel(); };
    function pintaPainel() {
      const n = atual();
      if (n) {
        painel.innerHTML = `<p class="jv-pf-ola">Você está no perfil <b></b>.</p><div class="jv-pf-acoes"><button type="button" data-a="trocar">Trocar de perfil</button><button type="button" data-a="sair">Sair</button></div>`;
        painel.querySelector("b").textContent = n;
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
