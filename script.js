// Запись: онлайн-запись салона в Яндекс Картах.
// Когда салон даст прямую ссылку на свой сервис записи — заменить здесь.
const BOOKING_URL = 'https://yandex.ru/maps/org/amon_ra/1757851986/?booking%5Bpage%5D=menu&booking%5Bpermalink%5D=1757851986';

document.querySelectorAll('.js-book').forEach((a) => {
  a.href = BOOKING_URL;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Иероглифы: солнце, анх, нефер «красота», Око Гора, вода, лотос, скарабей, золото, хотеп «покой», сокол, звезда, восход, лучи
const GLYPHS = [...'𓇳𓋹𓄤𓂀𓈗𓆸𓆣𓋞𓊵𓅃𓇼𓈌𓇸'];
const glyphRun = (n, step, shift) => Array.from({ length: n }, (_, i) => GLYPHS[(i * step + shift) % GLYPHS.length]).join('');

document.querySelector('.glyph-col--1').textContent = glyphRun(26, 5, 0);
document.querySelector('.glyph-col--2').textContent = glyphRun(26, 5, 3);
document.querySelector('.glyph-col--3').textContent = glyphRun(26, 5, 6);
const wall = glyphRun(900, 7, 2);
document.querySelectorAll('.services__wall').forEach((el) => { el.textContent = wall; });

// Сигнатура: под курсором иероглифы на стене проступают золотом
const services = document.querySelector('.services');
const lit = document.querySelector('.services__wall--lit');
if (matchMedia('(hover: hover)').matches) {
  services.addEventListener('pointermove', (e) => {
    const r = lit.getBoundingClientRect();
    lit.style.setProperty('--x', `${e.clientX - r.left}px`);
    lit.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
  services.addEventListener('pointerleave', () => {
    lit.style.setProperty('--x', '-999px');
    lit.style.setProperty('--y', '-999px');
  });
}

// Появление блоков по мере прокрутки; шаг 50 мс внутри группы
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.list, .reviews__list, .contacts__grid, .facts').forEach((group) => {
  [...group.children].forEach((el, i) => { el.style.setProperty('--d', `${i * 50}ms`); });
});
document.querySelectorAll('.rise').forEach((el) => {
  if (el.closest('.hero')) return;
  io.observe(el);
});

// Первый экран появляется сразу, по лестнице задержек из CSS
requestAnimationFrame(() => {
  document.querySelectorAll('.hero .rise').forEach((el) => el.classList.add('is-in'));
});

// Логотип закреплён: ниже первого экрана получает подложку, чтобы читался на любом фоне
const logo = document.querySelector('.logo');
const onScroll = () => logo.classList.toggle('is-chip', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Cookie: показываем после первого экрана один раз, согласие запоминаем
const cookie = document.querySelector('.cookie');
let agreed = false;
try { agreed = localStorage.getItem('amonra-cookie') === '1'; } catch (e) { /* приватный режим */ }
// Яндекс Метрика. shortcut: только для демо грузится без согласия; на боевом сайте вызывать loadMetrika() после «Принять» (152-ФЗ)
const loadMetrika = () => {
  if (window.ym) return;
  window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://mc.yandex.ru/metrika/tag.js?id=114721997';
  document.head.appendChild(s);
  window.ym(114721997, 'init', { ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
};
loadMetrika();
const showCookie = () => {
  if (agreed || window.scrollY < window.innerHeight * 0.8) return;
  cookie.hidden = false;
  window.removeEventListener('scroll', showCookie);
};
window.addEventListener('scroll', showCookie, { passive: true });
cookie.querySelector('.cookie__ok').addEventListener('click', () => {
  cookie.hidden = true;
  agreed = true;
  try { localStorage.setItem('amonra-cookie', '1'); } catch (e) { /* приватный режим */ }
});
