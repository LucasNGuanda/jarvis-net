/* Conversação (aba-ferramenta do Russo, #/russo-conversa; pedido do autor, 22/12/2026). Também se entra pelo modo
   Ultimate ("modo conversação" → "de qual idioma?" → russo).
   O Jarvis vira um personagem (atendente do café, alguém na rua, um colega novo). Ele fala em russo; embaixo aparece uma
   ORDEM, sempre em russo, e o aluno tem de obedecer respondendo em russo, falando (reconhecimento de voz do navegador,
   ru-RU) ou digitando (teclado cirílico da tela). A resposta é lida por palavras-chave, sem IA:
     - cumpriu a ordem → a cena anda;
     - entendeu-se a resposta, mas ela contraria a ordem (pediu cartão quando a ordem mandava dinheiro) → "ordem não cumprida";
     - nada reconhecido → o personagem diz que não entendeu, e a resposta fica guardada (rus:conversa-naoentendi) para o
       autor mandar e a palavra que faltou entrar na lista.
   Três níveis: fácil (a fala aparece em russo e em português), médio (só em russo), difícil (só a voz; sem voz russa no
   navegador, ou com a voz desligada, o texto aparece). No fim, a conversa fica marcada como concluída (rus:conversa-feitas)
   e vêm as perguntas de compreensão sobre o que o personagem disse (o que ele diz muda a cada vez, por sorteio).
   Todos os dados vêm de assets/sims/russo/conversa-dados.js (SIM.RUC, GERADO por tools/russo/gera-conversa.py): as falas
   são frases do Tatoeba, literais; as ordens são montadas pelo site, com cada palavra conferida nas fontes; as traduções
   são do site. Os cenários estão em conversa-cenas.js. Este arquivo não traz palavra russa nenhuma.
   A tela em si é o motor comum (assets/conversa-motor.js, window.CONVMOTOR), que serve também ao japonês; aqui fica só o
   que é do russo: a leitura das respostas, a voz, o teclado e as cores dos cenários.
   O cenário de cada conversa é sorteado entre três (pedido do autor). Configurações em rus:conversa (voz e nível). */
(function () {
  "use strict";
  /* ---------------- palavras-chave (sem IA): mesmo jeito das perguntas do modo Ultimate ---------------- */
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300\u0301]/g, "").normalize("NFC").replace(/\u0451/g, "\u0435").replace(/[^a-z\u0430-\u044f0-9]+/g, " ").trim();
  const casa = (n, w) => { const pre = /\*\s*$/.test(w), t = norm(String(w).replace(/\*\s*$/, "")); if (!t) return false; return new RegExp("(^| )" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (pre ? "" : "( |$)")).test(n); };
  const grupos = (n, gs) => Array.isArray(gs) && gs.length > 0 && gs.every((g) => g.some((w) => casa(n, w)));
  /* devolve "ok" (cumpriu a ordem), "contra" (entendeu-se, mas contraria a ordem) ou "nada" */
  function avalia(o, txt) {
    const n = norm(txt); if (!n) return "nada";
    if (grupos(n, o.aceita) && !(o.nao || []).some((w) => casa(n, w))) return "ok";
    if ((o.contra || []).some((g) => grupos(n, [g]))) return "contra";
    return "nada";
  }
  SIM.ruConvAvalia = avalia;
  SIM.ruConvNorm = norm;
  const CORES = `.cv[data-fundo=cafe1]{--cv1:#4a2f1c;--cva:#e0a64e}.cv[data-fundo=cafe2]{--cv1:#2a1838;--cva:#ff4fa0}.cv[data-fundo=cafe3]{--cv1:#2f5240;--cva:#e5533d}.cv[data-fundo=rua1]{--cv1:#1b2a4a;--cva:#ef5350}.cv[data-fundo=rua2]{--cv1:#1c2440;--cva:#e57373}.cv[data-fundo=rua3]{--cv1:#1f3f5c;--cva:#42a5f5}.cv[data-fundo=escola1]{--cv1:#1f4030;--cva:#61d168}.cv[data-fundo=escola2]{--cv1:#2a3a2a;--cva:#9ccc65}.cv[data-fundo=escola3]{--cv1:#4a3426;--cva:#e3c06a}`;
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.conversaRu = window.CONVMOTOR({
    pre: "rus", global: "RUCONV", nome: "russo", vozNome: "russa", lang: "ru", sr: "ru-RU", sess: "jarvis:conv-ultimate", cores: CORES,
    dados: () => SIM.RUC, cenas: () => SIM.ruConvCenas, avalia: () => SIM.ruConvAvalia,
    fala: (t) => SIM.ruFala(t), temVoz: () => { try { return !!(SIM.ruVoz && SIM.ruVoz()); } catch (e) { return false; } },
    txt: (f) => f.ru, ordemTxt: (o) => o.ru,
    teclado: { rot: "teclado russo", html: (F) => F.tecladoRu(), liga: (baixo, inp, F) => F.ligaTecladoRu(baixo, inp) },
  });
})();
