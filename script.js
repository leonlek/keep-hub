// Keep Hub landing: mobile menu, header shadow, sticky mobile CTA, pricing toggle, reveal on scroll.

const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
const header = document.querySelector('[data-header]');
const mobileCta = document.querySelector('[data-mobile-cta]');
const hero = document.querySelector('.hero');
const pricing = document.getElementById('pricing');

const setMenu = (open) => {
  menuBtn?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('open', open);
};
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// Header border + sticky CTA: shown once the hero is passed, hidden over the pricing cards
// (they carry their own buttons) and the final call to action.
let pricingVisible = false;
const onScroll = () => {
  header?.classList.toggle('scrolled', window.scrollY > 8);
  const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : true;
  const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 420;
  mobileCta?.classList.toggle('show', pastHero && !pricingVisible && !nearEnd);
};
if (pricing && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    ([entry]) => {
      pricingVisible = entry.isIntersecting;
      onScroll();
    },
    { rootMargin: '-20% 0px -20% 0px' },
  ).observe(pricing);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Pricing toggle: monthly ↔ yearly on the Pro card. Each button carries its own (translated)
// texts in data-amount / data-unit / data-note / data-cta, so th and en share this script.
const toggles = document.querySelectorAll('[data-period]');
toggles.forEach((btn) =>
  btn.addEventListener('click', () => {
    toggles.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    for (const key of ['amount', 'unit', 'note', 'cta']) {
      const el = document.querySelector(`.plan-pro [data-${key}]`);
      if (el) el.textContent = btn.dataset[key];
    }
  }),
);

// Reveal on scroll.
const items = document.querySelectorAll('.reveal');
if (
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  !('IntersectionObserver' in window)
) {
  items.forEach((el) => el.classList.add('visible'));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
  );
  items.forEach((el) => io.observe(el));
}

document.querySelector('[data-year]').textContent = new Date().getFullYear();
