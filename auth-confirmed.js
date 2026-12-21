// This page does not sign in, store tokens or contact another server.
// Verification happens at Supabase before the browser is redirected here.
const query = new URLSearchParams(location.search);
const fragment = new URLSearchParams(location.hash.slice(1));
const failed = query.has('error') || query.has('error_code') ||
  fragment.has('error') || fragment.has('error_code');
// Remove any authorization code or implicit-flow token from the visible URL.
history.replaceState(null, '', location.pathname);
const text = {
  hu: {
    title: 'E-mail-cím megerősítése',
    message: failed ? 'A megerősítő hivatkozás hibát jelzett. Lehet, hogy lejárt vagy már felhasználtad.' : 'Visszatértél a megerősítő hivatkozásból. Nyisd meg a NutriTracket, és jelentkezz be az e-mail-címeddel és jelszavaddal.',
    help: 'A fiók állapotát a bejelentkezés ellenőrzi. Ha már megerősítetted a címedet, nem kell új levél. Ha még megerősítést kér, az appban kérj új hivatkozást a várakozási idő után.',
    privacy: 'Ez az oldal nem ment belépési adatokat, és nem léptet át másik fiókba.',
  },
  ro: {
    title: 'Confirmarea adresei de e-mail',
    message: failed ? 'Linkul de confirmare a raportat o eroare. Poate fi expirat sau deja utilizat.' : 'Ai revenit din linkul de confirmare. Deschide NutriTrack și autentifică-te cu adresa de e-mail și parola.',
    help: 'Autentificarea verifică starea contului. Dacă ai confirmat deja adresa, nu ai nevoie de alt mesaj. Dacă încă se cere confirmarea, solicită un link nou în aplicație după perioada de așteptare.',
    privacy: 'Această pagină nu salvează date de autentificare și nu schimbă contul.',
  },
  en: {
    title: 'Email confirmation',
    message: failed ? 'The confirmation link reported an error. It may have expired or already been used.' : 'You returned from the confirmation link. Open NutriTrack and sign in with your email address and password.',
    help: 'Signing in checks the account status. If your email is already confirmed, no new message is needed. If confirmation is still required, request a new link in the app after the waiting period.',
    privacy: 'This page does not save credentials or switch accounts.',
  },
};
function render(lang) {
  document.documentElement.lang = lang;
  for (const id of ['title','message','help','privacy']) {
    document.getElementById(id).textContent = text[lang][id];
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  }
}
for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => render(button.dataset.lang));
}
render(navigator.language?.startsWith('hu') ? 'hu' : navigator.language?.startsWith('ro') ? 'ro' : 'en');
