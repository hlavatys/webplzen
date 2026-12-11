/*
  Měření návštěvnosti a cookie lišta.
  Nastavení je v js/config.js. Když tam nic nevyplníte, tento soubor nic nedělá.
  Funkce window.zaznamenej("nazev_udalosti") pošle událost do zapnutých nástrojů
  (používá ji formulář po úspěšném odeslání: "poptavka_odeslana").
*/
(function () {
  const m = (window.WEB_CONFIG && window.WEB_CONFIG.mereni) || {};
  const KLIC = 'webplzen_souhlas';
  const pridejSkript = (src, attrs = {}) => {
    const s = document.createElement('script');
    s.async = true; s.src = src;
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    document.head.appendChild(s);
  };

  /* Nástroje bez cookies, spouští se hned */
  if (m.goatcounter) pridejSkript('https://gc.zgo.at/count.js', { 'data-goatcounter': 'https://' + m.goatcounter + '.goatcounter.com/count' });
  if (m.plausible) pridejSkript('https://plausible.io/js/script.js', { 'data-domain': m.plausible });
  if (m.umami && m.umami.skript && m.umami.id) pridejSkript(m.umami.skript, { 'data-website-id': m.umami.id });

  /* Nástroje s cookies, jen po souhlasu */
  function spustCookieNastroje() {
    if (m.googleAnalytics) {
      pridejSkript('https://www.googletagmanager.com/gtag/js?id=' + m.googleAnalytics);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', m.googleAnalytics);
    }
    if (m.metaPixel) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', m.metaPixel); fbq('track', 'PageView');
    }
    if (m.sklikRetargeting) {
      pridejSkript('https://c.seznam.cz/js/rc.js');
      const cekej = setInterval(() => {
        if (window.rc && window.rc.retargetingHit) { clearInterval(cekej); window.rc.retargetingHit({ rtgId: Number(m.sklikRetargeting), consent: 1 }); }
      }, 300);
      setTimeout(() => clearInterval(cekej), 10000);
    }
  }

  window.zaznamenej = function (udalost) {
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: udalost, title: udalost === 'poptavka_odeslana' ? 'Poptávka odeslána' : udalost, event: true });
      if (window.plausible) window.plausible(udalost);
      if (window.umami && window.umami.track) window.umami.track(udalost);
      if (window.gtag) window.gtag('event', udalost === 'poptavka_odeslana' ? 'generate_lead' : udalost);
      if (window.fbq && udalost === 'poptavka_odeslana') window.fbq('track', 'Lead');
    } catch (e) { /* měření nesmí rozbít web */ }
  };

  const potrebujeSouhlas = !!(m.googleAnalytics || m.metaPixel || m.sklikRetargeting);
  if (!potrebujeSouhlas) return;

  let ulozeno = null;
  try { ulozeno = localStorage.getItem(KLIC); } catch (e) {}
  if (ulozeno === 'ano') spustCookieNastroje();

  function ukazListu() {
    if (document.getElementById('cookie-lista')) return;
    const l = document.createElement('div');
    l.id = 'cookie-lista'; l.className = 'cookie-bar'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Souhlas s cookies');
    l.innerHTML = '<p>Web používá cookies pro měření návštěvnosti a reklamy. Nezbytné funkce fungují i bez nich.</p>' +
      '<div class="actions"><button class="btn soft" type="button" data-volba="ano">Přijmout</button>' +
      '<button class="btn outline" type="button" data-volba="ne">Odmítnout</button></div>';
    l.addEventListener('click', e => {
      const v = e.target.dataset.volba; if (!v) return;
      try { localStorage.setItem(KLIC, v); } catch (err) {}
      l.remove();
      if (v === 'ano') spustCookieNastroje();
    });
    document.body.appendChild(l);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (ulozeno !== 'ano' && ulozeno !== 'ne') ukazListu();
    /* odkaz v patičce, kterým jde souhlas změnit */
    const pata = document.querySelector('.footer .wrap');
    if (pata) {
      const a = document.createElement('a');
      a.href = '#'; a.textContent = 'Nastavení cookies';
      a.addEventListener('click', e => { e.preventDefault(); try { localStorage.removeItem(KLIC); } catch (err) {} ukazListu(); });
      pata.insertBefore(a, pata.querySelector('.footer-privacy'));
    }
  });
})();
