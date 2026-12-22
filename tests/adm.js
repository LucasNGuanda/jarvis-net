/* β 4.1: o site começa todo trancado (acesso por código). Os testes antigos rodam como ADM:
   em cada carregamento, se não houver acesso salvo, grava { chaves: ["adm"] }. (Um teste que limpa o localStorage volta a ter ADM
   no próximo carregamento.) tests/tacesso.js testa o visitante. α 8.3: também marca o convite do perfil como visto, para o painel do perfil não abrir sozinho por cima dos testes antigos (tests/tperfil.js testa o convite). α 8.6: e marca "nunca mais mostrar" no aviso do tutorial do Japonês (tests/ttutorialja.js testa o aviso).
   Cuidado: mexer no localStorage no instante em que o documento nasce (direto no addInitScript) faz o Chromium perder, às vezes,
   o que o teste gravou logo antes de recarregar (visto em file://). Por isso a gravação espera o documento ficar "interactive",
   que ainda vem antes dos scripts do site (todos com defer). */
module.exports = (p) => p.addInitScript(() => {
  const poe = () => { try { if (!localStorage.getItem('jarvis:acesso')) localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ['adm'] })); if (!localStorage.getItem('jarvis:perfil-convite')) localStorage.setItem('jarvis:perfil-convite', '1'); if (!localStorage.getItem('jap:tutorial')) localStorage.setItem('jap:tutorial', '"nunca"'); } catch (e) {} };
  document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive') poe(); }, { once: true });
});
