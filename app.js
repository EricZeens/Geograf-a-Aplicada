/* =========================================================
   AgroSIG Sinaloa — Portal introductorio
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   ⚙ CONFIGURACIÓN: cambia aquí la dirección de tu sistema.
   Todos los botones "Ir al sistema" / "Abrir este caso de uso"
   apuntarán a esta URL.
   --------------------------------------------------------- */
const SISTEMA_URL = 'sistema.html';

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;

/* ---------- Enlaces hacia el sistema ---------- */
$$('[data-system]').forEach((a) => { a.setAttribute('href', SISTEMA_URL); });

/* ---------- Logos: texto de respaldo si falta la imagen ---------- */
$$('img[data-fallback]').forEach((img) => {
  const swap = () => {
    const span = document.createElement('span');
    span.className = 'logo-fallback';
    span.textContent = img.dataset.fallback;
    span.title = img.alt;
    img.replaceWith(span);
  };
  img.addEventListener('error', swap, { once: true });
  if (img.complete && img.naturalWidth === 0) swap();
});

/* ---------- Imágenes: usa la ilustración si falta la foto ---------- */
$$('img[data-fallback-src]').forEach((img) => {
  const fb = () => { img.src = img.dataset.fallbackSrc; };
  img.addEventListener('error', fb, { once: true });
  if (img.complete && img.naturalWidth === 0) fb();
});

/* ---------- Tema claro / oscuro ---------- */
function storedTheme() { try { return localStorage.getItem('agrosig-theme'); } catch (e) { return null; } }
function saveTheme(t) { try { localStorage.setItem('agrosig-theme', t); } catch (e) { /* sin almacenamiento */ } }
root.setAttribute('data-theme', storedTheme() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  saveTheme(next);
});

/* ---------- Menú móvil ---------- */
const burger = $('#burger'), links = $('#navLinks');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
  links.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', false);
}));

/* ---------- Enlace activo según la sección visible ---------- */
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      $$('#navLinks a:not(.btn)').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'sistema', 'casos', 'metodologia'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

/* ---------- Revelar al hacer scroll ---------- */
const rev = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
}, { threshold: 0.1 });
$$('.reveal').forEach((el) => rev.observe(el));

/* ---------- Contadores de la portada ---------- */
$$('[data-count]').forEach((el) => {
  const target = +el.dataset.count; let cur = 0;
  const step = Math.max(1, Math.ceil(target / 24));
  const t = setInterval(() => {
    cur = Math.min(cur + step, target); el.textContent = cur;
    if (cur >= target) clearInterval(t);
  }, 45);
});

$('#year').textContent = new Date().getFullYear();
