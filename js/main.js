/* Web Plzen, funkce stránky: menu, ukázky a poptávkový formulář. */

/* Akce s datem konce: prvky s třídou "akce" a data-konec="RRRR-MM-DD" se po tomto dni samy skryjí. */
document.querySelectorAll('.akce[data-konec]').forEach(el => {
  const [r, m, d] = el.dataset.konec.split('-').map(Number);
  if (new Date() > new Date(r, m - 1, d, 23, 59, 59)) el.hidden = true;
});

const dialog = document.querySelector('#demo-dialog');
const demoContent = document.querySelector('#demo-content');
const goal = document.querySelector('#goal');
const form = document.querySelector('#inquiry');
document.querySelector('#privacy-link').addEventListener('click', () => {
  const policy = document.querySelector('#gdpr');
  policy.open = true;
  policy.querySelector('summary').focus();
});
const feedback = document.querySelector('#form-status');
const send = form.querySelector('button[type="submit"]');
document.querySelector('#mobile-menu').addEventListener('change', event => {
  const menu = event.currentTarget;
  if (menu.value) location.hash = menu.value;
  menu.value = '';
});
document.querySelectorAll('[data-goal]').forEach(link => link.addEventListener('click', () => {
  goal.value = link.dataset.goal;
}));
document.querySelectorAll('[data-feature]').forEach(link => link.addEventListener('click', () => {
  document.getElementById(link.dataset.feature).open = true;
}));
/* ---------- ODESLÁNÍ POPTÁVKY ----------
   Způsob odeslání se nastavuje v js/config.js (formular.zpusob). */
const nastaveni = (window.WEB_CONFIG && window.WEB_CONFIG.formular) || {};
const CHYBA = 'Poptávku se nepodařilo odeslat. Zkuste to znovu nebo zavolejte na 775 123 466.';

/* Když služba do 15 sekund neodpoví, ukáže se chyba (návštěvník nečeká donekonečna). */
const puvodniFetch = window.fetch.bind(window);
const fetch = (url, opt = {}) => {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 15000);
  return puvodniFetch(url, {...opt, signal: c.signal}).finally(() => clearTimeout(t));
};

async function odesliPoptavku(data) {
  const sluzba = goal.selectedOptions[0] ? goal.selectedOptions[0].textContent : data.goal;
  if (nastaveni.zpusob === 'formsubmit') {
    const response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(nastaveni.email), {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
      body: JSON.stringify({
        _subject: nastaveni.predmet || 'Nová poptávka z webu',
        _template: 'table', _captcha: 'false', _replyto: data.contact.includes('@') ? data.contact : undefined,
        'Služba': sluzba, 'Jméno nebo firma': data.name, 'Kontakt': data.contact, 'Popis': data.message
      })
    });
    let result = {};
    try { result = await response.json(); } catch (e) { /* odpověď bez JSON */ }
    if (response.ok && String(result.success) === 'true') return;
    const zprava = String(result.message || '');
    if (/activat/i.test(zprava)) throw new Error('Formulář čeká na aktivaci. Potvrďte prosím odkaz v e-mailu od FormSubmit a odešlete poptávku znovu.');
    console.warn('FormSubmit odpověď:', response.status, result);
    throw new Error(CHYBA + (zprava ? ' (' + zprava + ')' : ''));
  }
  if (nastaveni.zpusob === 'web3forms') {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
      body: JSON.stringify({
        access_key: nastaveni.web3formsKlic,
        subject: nastaveni.predmet || 'Nová poptávka z webu',
        from_name: 'Web Plzen',
        replyto: data.contact.includes('@') ? data.contact : undefined,
        'Služba': sluzba, 'Jméno nebo firma': data.name, 'Kontakt': data.contact, 'Popis': data.message
      })
    });
    let result = {};
    try { result = await response.json(); } catch (e) {}
    if (response.ok && result.success === true) return;
    console.warn('Web3Forms odpověď:', response.status, result);
    throw new Error(CHYBA + (result.message ? ' (' + result.message + ')' : ''));
  }
  if (nastaveni.zpusob === 'formspree') {
    const response = await fetch('https://formspree.io/f/' + encodeURIComponent(nastaveni.formspreeId), {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
      body: JSON.stringify({
        _subject: nastaveni.predmet || 'Nová poptávka z webu',
        _replyto: data.contact.includes('@') ? data.contact : undefined,
        'Služba': sluzba, 'Jméno nebo firma': data.name, 'Kontakt': data.contact, 'Popis': data.message
      })
    });
    let result = {};
    try { result = await response.json(); } catch (e) {}
    if (response.ok && result.ok !== false) return;
    console.warn('Formspree odpověď:', response.status, result);
    const chyby = (result.errors || []).map(e => e.message).join(', ');
    throw new Error(CHYBA + (chyby ? ' (' + chyby + ')' : ''));
  }
  if (nastaveni.zpusob === 'php') {
    const response = await fetch(nastaveni.phpAdresa || 'poptavka.php', {method: 'POST', body: new URLSearchParams({...data, sluzba})});
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error(result.error || CHYBA);
    return;
  }
  throw new Error('Formulář je zatím vypnutý. Napište prosím na ' + (nastaveni.email || 'shlavaty@seznam.cz') + ' nebo zavolejte na 775 123 466.');
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  if (data.web_url) return; /* past na roboty, skryté pole vyplní jen robot */
  delete data.web_url;
  send.disabled = true;
  feedback.hidden = true;
  try {
    await odesliPoptavku(data);
    form.reset();
    feedback.textContent = 'Odesláno';
    feedback.className = 'sent';
    if (window.zaznamenej) window.zaznamenej('poptavka_odeslana');
  } catch (error) {
    feedback.textContent = error instanceof SyntaxError || error instanceof TypeError || error.name === 'AbortError' ? CHYBA : error.message;
    feedback.className = 'send-error';
  } finally {
    feedback.hidden = false;
    send.disabled = false;
  }
});

/* ---------- MODELOVÉ UKÁZKY (truhlář, salon, keramika) ---------- */
function setupDemo(kind) {
  const demo = demoContent.querySelector('form');
  const result = demo.querySelector('.result');
  if (kind === 'salon') {
    const service = demo.elements.service;
    const slot = demo.elements.slot;
    const updateSlots = () => {
      const times = service.value === 'cut' ? ['Úterý 10:00', 'Středa 15:30', 'Pátek 13:15'] : ['Středa 14:00', 'Pátek 10:30'];
      slot.replaceChildren(...times.map(time => new Option(time)));
      result.textContent = '';
    };
    service.addEventListener('change', updateSlots);
    updateSlots();
  }
  demo.addEventListener('submit', event => {
    event.preventDefault();
    if (kind === 'wood') result.textContent = 'Ukázka dokončena. Údaje a fotografie zůstaly v tomto prohlížeči.';
    if (kind === 'salon') result.textContent = 'Vybráno: ' + demo.elements.slot.value + '. Jde o ukázkový termín.';
    if (kind === 'shop') {
      const total = Number(demo.elements.quantity.value) * Number(demo.elements.size.value);
      result.textContent = 'Ukázkový košík: ' + total.toLocaleString('cs-CZ') + ' Kč.';
    }
  });
}
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => {
  const kind = button.dataset.demo;
  demoContent.replaceChildren(document.querySelector('#demo-' + kind).content.cloneNode(true));
  setupDemo(kind);
  dialog.showModal();
}));
dialog.addEventListener('close', () => demoContent.replaceChildren());
