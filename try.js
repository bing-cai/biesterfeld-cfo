/* Version 8 (CFO): #try, under the value calculator (Richard 2026-12-08: "add this section under the value calculator,
   take it directly from demandmatch.io"). The heading and its note as on demandmatch.io's sales page (#product), in this
   page's type; the window is demandmatch.io's own app in a frame (../shared/dm-try/), because this page already runs an
   older build of the same app under the same names. The frame is only loaded when the section comes near. */
(() => {
  const host = document.getElementById('try'); if (!host) return;
  const lang = () => window.UI?.lang || document.documentElement.lang || 'de';
  const L = (en, de) => (lang() === 'de' ? de : en);
  const base = () => `${window.SHARED_BASE || '../shared/'}dm-try/`;
  const src = () => `${base()}index.html?lang=${lang() === 'de' ? 'de' : 'en'}`;
  // phones: the app does not fit a phone's width, so (as on demandmatch.io) they get the film of its tour instead and
  // never load the app; computers get the app in the frame
  const phone = () => matchMedia('(max-width: 720px)').matches;
  let near = false;
  function render() {
    host.innerHTML = `<div class="wrap">
        <div class="tr-head">
          <h2 class="h2 tr-h">${L('Try our product.', 'Probieren Sie unser Produkt aus.')}</h2>
          <p class="tr-note">${L('Sample data. Right in the browser, no sign-up.', 'Beispieldaten. Direkt im Browser, ohne Anmeldung.')}</p>
        </div>
        <figure class="tr-film"><video src="${base()}video/demo-tour.${lang() === 'de' ? 'de' : 'en'}.mp4" poster="${base()}video/demo-tour.${lang() === 'de' ? 'de' : 'en'}.webp" muted playsinline controls preload="none" aria-label="${L('Demand Match with sample data, a short tour', 'Demand Match mit Beispieldaten, eine kurze Führung')}"></video>
          <figcaption>${L('On a computer: the real product to click through.', 'Am Computer: das echte Produkt zum Durchklicken.')}</figcaption></figure>
        <iframe class="tr-app" title="${L('Demand Match with sample data', 'Demand Match mit Beispieldaten')}" allow="fullscreen" allowfullscreen loading="lazy"${near && !phone() ? ` src="${src()}"` : ''}></iframe>
      </div>`;
  }
  render();
  const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); near = true; if (!phone()) host.querySelector('.tr-app').src = src(); }, { rootMargin: '100% 0px' });
  io.observe(host);
  window.UI?.onLang?.(render);
  matchMedia('(max-width: 720px)').addEventListener?.('change', e => { const f = host.querySelector('.tr-app'); if (near && !e.matches && !f.src) f.src = src(); });
})();
