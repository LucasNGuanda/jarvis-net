/* Perfis (α 8.3, pedido do autor): cada pessoa cria um perfil com um nome de até 10 caracteres e uma senha.
   - O site é estático e não tem servidor: os perfis ficam SÓ neste navegador, em jarvis:perfis (entra no exportar/importar,
     como tudo o que começa com jarvis:). O perfil aberto fica em jarvis:perfil. Não é segurança de verdade.
   - A senha nunca é guardada: guarda-se só o resultado do PBKDF2-SHA256 (150 000 voltas) com um sal sorteado para cada perfil.
   - O perfil "ADM" é do autor e vem pronto no código (só o sal e o resultado; a senha não está em nenhum arquivo). Ninguém cria
     outro perfil com esse nome. Entrar nele libera o acesso de ADM (o mesmo do código de ADM, com a mesma animação);
     sair do perfil não tira o acesso (para isso existe "voltar a visitante" na página de códigos).
   - Na primeira visita o painel abre sozinho uma vez, já em "Criar perfil" (jarvis:perfil-convite).
   - O nome digitado vai para a tela sempre com textContent, nunca como HTML. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const K_LISTA = "jarvis:perfis", K_ATUAL = "jarvis:perfil", K_CONVITE = "jarvis:perfil-convite";
  const VOLTAS = 150000, MAX_NOME = 10, MIN_SENHA = 4;
  const ADM = { n: "ADM", s: "541695bb8e91ac5021cdbee9c253a6dc", h: "abe967108b267137778a74cf1cea44c5499afb3c9a37e0a21d0bb4e56abac123", it: 150000 };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const por = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const limpaNome = (t) => String(t || "").normalize("NFC").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  const chave = (t) => limpaNome(t).toLocaleLowerCase("pt-BR");
  const tamanho = (t) => Array.from(t).length; /* conta letras, não unidades de UTF-16 */
  const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
  const deHex = (h) => new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)));
  const temCripto = () => !!(window.crypto && crypto.subtle && crypto.getRandomValues);
  async function deriva(senha, salHex, voltas) {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(senha)), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: deHex(salHex), iterations: voltas }, k, 256));
  }
  const iguais = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
  /* lista guardada: [{ n, s, h, it, c }]; o que estiver estragado é ignorado, sem quebrar a página */
  const lista = () => { try { const v = JSON.parse(ler(K_LISTA)); return Array.isArray(v) ? v.filter((p) => p && typeof p.n === "string" && /^[0-9a-f]{32}$/.test(p.s) && /^[0-9a-f]{64}$/.test(p.h) && p.it > 0) : []; } catch (e) { return []; } };
  const atual = () => { const n = ler(K_ATUAL); if (!n) return null; if (chave(n) === chave(ADM.n)) return ADM.n; const p = lista().find((x) => chave(x.n) === chave(n)); return p ? p.n : null; };
  function daAdm() { /* devolve true se o acesso de ADM era novo */
    let ch = []; try { const o = JSON.parse(ler("jarvis:acesso")); if (o && Array.isArray(o.chaves)) ch = o.chaves; } catch (e) {}
    if (ch.includes("adm")) return false;
    por("jarvis:acesso", JSON.stringify({ chaves: ch.concat("adm") })); return true;
  }
  const P = (J.perfil = {
    MAX_NOME, MIN_SENHA, atual, nomes: () => lista().map((p) => p.n),
    async criar(nome, senha, senha2) {
      const n = limpaNome(nome);
      if (!n) return { ok: false, erro: "Escreva um nome." };
      if (tamanho(n) > MAX_NOME) return { ok: false, erro: "O nome pode ter no máximo " + MAX_NOME + " caracteres." };
      if (String(senha || "").length < MIN_SENHA) return { ok: false, erro: "A senha precisa de pelo menos " + MIN_SENHA + " caracteres." };
      if (senha2 !== undefined && senha !== senha2) return { ok: false, erro: "As duas senhas não são iguais." };
      if (chave(n) === chave(ADM.n) || lista().some((p) => chave(p.n) === chave(n))) return { ok: false, erro: "Já existe um perfil com esse nome." };
      if (!temCripto()) return { ok: false, erro: "Este navegador não permite usar perfis aqui." };
      const s = hex(crypto.getRandomValues(new Uint8Array(16))), h = await deriva(senha, s, VOLTAS);
      const L = lista(); L.push({ n, s, h, it: VOLTAS, c: new Date().toISOString().slice(0, 10) }); por(K_LISTA, JSON.stringify(L)); por(K_ATUAL, n);
      return { ok: true, nome: n };
    },
    async entrar(nome, senha) {
      const n = limpaNome(nome), falha = { ok: false, erro: "Nome ou senha não conferem." }; /* sem dizer qual dos dois */
      if (!n || !senha) return falha;
      if (!temCripto()) return { ok: false, erro: "Este navegador não permite usar perfis aqui." };
      const reg = chave(n) === chave(ADM.n) ? ADM : lista().find((p) => chave(p.n) === chave(n));
      if (!reg) { await deriva(senha, ADM.s, 1000); return falha; } /* um pouco de conta, para não responder na hora */
      if (!iguais(await deriva(senha, reg.s, reg.it), reg.h)) return falha;
      por(K_ATUAL, reg.n);
      return { ok: true, nome: reg.n, admNovo: reg === ADM ? daAdm() : false };
    },
    sair() { por(K_ATUAL, null); }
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
    let modo = "entrar", ocupado = false;
    const pintaBotao = () => { const n = atual(), av = bt.querySelector(".jv-pf-av");
      if (n) { av.textContent = Array.from(n)[0].toLocaleUpperCase("pt-BR"); av.classList.add("letra"); } else { av.innerHTML = ICONE; av.classList.remove("letra"); }
      bt.querySelector(".jv-pf-nome").textContent = n || "Entrar"; bt.title = n ? "Perfil: " + n : "Entrar ou criar um perfil"; };
    const abre = (v) => { painel.hidden = !v; bt.setAttribute("aria-expanded", String(v)); caixa.classList.toggle("aberto", v); if (v) pintaPainel(); };
    function pintaPainel() {
      const n = atual();
      if (n) {
        painel.innerHTML = `<p class="jv-pf-ola">Você está no perfil <b></b>.</p><div class="jv-pf-acoes"><button type="button" data-a="trocar">Trocar de perfil</button><button type="button" data-a="sair">Sair</button></div>`;
        painel.querySelector("b").textContent = n;
        painel.querySelector("[data-a=trocar]").addEventListener("click", () => { P.sair(); modo = "entrar"; pintaBotao(); pintaPainel(); });
        painel.querySelector("[data-a=sair]").addEventListener("click", () => { P.sair(); pintaBotao(); abre(false); bt.focus(); });
        return;
      }
      const criar = modo === "criar";
      painel.innerHTML = `<div class="jv-pf-abas" role="group" aria-label="Escolha"><button type="button" data-m="entrar" aria-pressed="${!criar}">Entrar</button><button type="button" data-m="criar" aria-pressed="${criar}">Criar perfil</button></div>
        <form class="jv-pf-form" novalidate>
          <label>Nome <span class="jv-pf-dica">até ${MAX_NOME} caracteres</span><input name="nome" type="text" maxlength="${MAX_NOME}" autocomplete="username" spellcheck="false" required></label>
          <label>Senha${criar ? ` <span class="jv-pf-dica">pelo menos ${MIN_SENHA} caracteres</span>` : ""}<input name="senha" type="password" autocomplete="${criar ? "new-password" : "current-password"}" required></label>
          ${criar ? `<label>Repetir a senha<input name="senha2" type="password" autocomplete="new-password" required></label>` : ""}
          <button type="submit" class="jv-pf-ok">${criar ? "Criar e entrar" : "Entrar"}</button>
          <p class="jv-pf-msg" aria-live="polite"></p>
        </form>
        <p class="jv-pf-nota">O perfil fica guardado só neste navegador. Se esquecer a senha, não há como recuperar.</p>`;
      painel.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { modo = b.dataset.m; pintaPainel(); painel.querySelector("input").focus(); }));
      const f = painel.querySelector("form"), msg = painel.querySelector(".jv-pf-msg");
      f.addEventListener("submit", async (e) => {
        e.preventDefault(); if (ocupado) return; ocupado = true; msg.textContent = criar ? "criando…" : "conferindo…"; msg.className = "jv-pf-msg";
        const d = (k) => (f.elements[k] ? f.elements[k].value : undefined);
        let r; try { r = criar ? await P.criar(d("nome"), d("senha"), d("senha2")) : await P.entrar(d("nome"), d("senha")); } catch (err) { r = { ok: false, erro: "Não deu para usar o perfil neste navegador." }; }
        ocupado = false;
        if (!r.ok) { msg.textContent = r.erro; msg.className = "jv-pf-msg erro"; f.elements.senha.value = ""; if (f.elements.senha2) f.elements.senha2.value = ""; return; }
        pintaBotao(); abre(false);
        if (r.admNovo) { /* mesmo efeito do código de ADM: a tela é refeita com tudo aberto e roda o buraco negro */
          const pg = document.getElementById("pagina"); if (pg && J.home) J.home(pg);
          if (J._anim && J._anim.buraco) J._anim.buraco();
        } else if (J.toastAcesso) J.toastAcesso((criar ? "perfil criado · " : "bem-vindo · ") + r.nome);
      });
    }
    bt.addEventListener("click", () => abre(painel.hidden));
    const fora = (e) => { if (!document.body.contains(caixa)) { document.removeEventListener("pointerdown", fora, true); document.removeEventListener("keydown", tecla); return; } if (!painel.hidden && !caixa.contains(e.target)) abre(false); };
    const tecla = (e) => { if (e.key === "Escape" && document.body.contains(caixa) && !painel.hidden) { abre(false); bt.focus(); } };
    document.addEventListener("pointerdown", fora, true); /* pointerdown: um campo desativado (o do Jarvis, para o visitante) não gera click */ document.addEventListener("keydown", tecla);
    pintaBotao();
    if (!atual() && !ler(K_CONVITE)) { por(K_CONVITE, "1"); modo = "criar"; abre(true); }
  };
})();
