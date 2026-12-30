/* Jogo da espera na tela da Cakto.
   Incluir DEPOIS do Gleap:  <script src="https://ENDERECO-DO-JOGO/cakto-jogo.js"></script>
   No chat, o botao ou link do convite usa:  gleap://action/jogar
   Nao le dado do cliente. Recebe do Gleap so a quantidade de mensagens nao lidas e registra nele, no contato,
   os eventos de medicao: jogo_aberto, jogo_corrida (metros, segundos, posicao) e jogo_fechado (segundos, motivo). */
(() => {
  const base = new URL('.', document.currentScript.src).href, origem = new URL(base).origin;
  const conta = (nome, dados) => { try { window.Gleap && Gleap.trackEvent && Gleap.trackEvent(nome, dados || {}); } catch (e) { } }; let inicio = 0;
  let caixa = null, quadro = null, token = null, naoLidas = 0, foco = null, rolagem = '';
  const manda = tipo => quadro && quadro.contentWindow && quadro.contentWindow.postMessage({ fonte: 'cakto-tela', tipo }, origem);
  function abrir(conversa) {
    token = conversa || token; if (caixa) return; inicio = Date.now(); conta('jogo_aberto');
    window.Gleap && Gleap.close && Gleap.close();
    foco = document.activeElement; rolagem = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    caixa = document.createElement('div'); caixa.setAttribute('role', 'dialog'); caixa.setAttribute('aria-modal', 'true'); caixa.setAttribute('aria-label', 'Jogo da espera');
    caixa.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#050807';
    quadro = document.createElement('iframe'); quadro.title = 'Cakto Grand Prix'; quadro.allow = 'autoplay; fullscreen'; quadro.style.cssText = 'width:100%;height:100%;border:0;display:block';
    quadro.src = base + 'index.html?chat=1'; caixa.append(quadro); document.body.append(caixa);
  }
  function fechar(voltaAoChat) {
    if (!caixa) return; conta('jogo_fechado', { segundos: Math.round((Date.now() - inicio) / 1000), motivo: voltaAoChat ? 'voltou_ao_chat' : 'fechou' }); caixa.remove(); caixa = quadro = null; document.documentElement.style.overflow = rolagem;
    if (voltaAoChat && window.Gleap) token ? Gleap.openConversation(token) : Gleap.openConversations(false); else if (foco && foco.focus) foco.focus();
  }
  addEventListener('message', e => {
    if (e.origin !== origem || !quadro || e.source !== quadro.contentWindow || !e.data || e.data.fonte !== 'cakto-jogo') return;
    if (e.data.tipo === 'pronto') { quadro.focus(); if (naoLidas > 0) manda('resposta'); } else if (e.data.tipo === 'evento' && e.data.nome === 'jogo_corrida') { const d = e.data.dados || {}, o = {}; for (const k of ['metros', 'segundos', 'vendas', 'missoes', 'posicao']) if (Number.isFinite(d[k])) o[k] = d[k]; conta('jogo_corrida', o); } else if (e.data.tipo === 'chat') fechar(true); else if (e.data.tipo === 'fechar') fechar(false);
  });
  function liga() {
    Gleap.on('unread-count-changed', n => { const antes = naoLidas; naoLidas = Number(n) || 0; if (naoLidas > antes) manda('resposta'); else if (!naoLidas) manda('lida'); });
    Gleap.registerCustomAction(a => { if (a && a.name === 'jogar') abrir(a.shareToken); });
  }
  if (window.Gleap) liga(); else console.warn('cakto-jogo.js: inclua este arquivo depois do Gleap.');
  window.CaktoJogo = { abrir, fechar };
})();
