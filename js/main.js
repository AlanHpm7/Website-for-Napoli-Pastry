// ---------- Mobile menu toggle ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Build the menu from js/menu-data.js ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nativeLabel = (text, lang, cls = '') =>
  text ? `<span class="${lang === 'fr' ? 'fr' : 'fa'} ${cls}" ${lang === 'fa' ? 'lang="fa"' : ''}>${esc(text)}</span>` : '';
const priceHTML = it => `${esc(it.price)}${it.unit ? ` <small>${esc(it.unit)}</small>` : ''}`;
const hasStory = it => Boolean(it.story || (it.ingredients && it.ingredients.length));

function cardHTML(it, cat, key) {
  return `
    <button class="card" data-key="${key}" aria-haspopup="dialog">
      <div class="card-photo">${it.photo ? `<img src="images/menu/${esc(it.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>
      <div class="card-body">
        <div class="card-row"><h4>${esc(it.name)}</h4><span class="price">${priceHTML(it)}</span></div>
        ${nativeLabel(it.native, cat.lang, 'small-fa')}
        <p class="tagline">${esc(it.tagline)}</p>
        <div class="card-foot">
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : '<span></span>'}
          <span class="more">Story &amp; ingredients <span aria-hidden="true">›</span></span>
        </div>
      </div>
    </button>`;
}

function rowHTML(it, cat, key) {
  const clickable = hasStory(it);
  const tag = clickable ? 'button' : 'div';
  return `
    <li>
      <${tag} class="row${clickable ? ' row-link' : ''}" ${clickable ? `data-key="${key}" aria-haspopup="dialog"` : ''}>
        <div>
          <h4>${esc(it.name)} ${nativeLabel(it.native, cat.lang, 'small-fa')}</h4>
          ${it.tagline ? `<p>${esc(it.tagline)}</p>` : ''}
        </div>
        <span class="price">${priceHTML(it)}${clickable ? ' <span class="chev" aria-hidden="true">›</span>' : ''}</span>
      </${tag}>
    </li>`;
}

const root = document.getElementById('menu-root');
const lookup = {};

root.innerHTML = MENU.map(cat => {
  const items = cat.items.map((it, i) => {
    const key = `${cat.id}-${i}`;
    lookup[key] = { it, cat };
    return cat.layout === 'cards' ? cardHTML(it, cat, key) : rowHTML(it, cat, key);
  }).join('');
  return `
    <section id="${cat.id}" class="category">
      <div class="category-head">
        <h3>${esc(cat.title)}</h3>
        ${nativeLabel(cat.native, cat.lang)}
        <p>${esc(cat.intro)}</p>
      </div>
      ${cat.layout === 'cards' ? `<div class="menu-grid">${items}</div>` : `<ul class="price-list">${items}</ul>`}
      ${cat.note ? `<p class="note">${cat.note}</p>` : ''}
    </section>`;
}).join('');

// ---------- Story sheet ----------
const sheet = document.getElementById('sheet');
const $ = id => document.getElementById(id);

function openSheet(key) {
  const { it, cat } = lookup[key];
  $('sheet-title').textContent = it.name;
  $('sheet-native').innerHTML = nativeLabel(it.native, cat.lang);
  $('sheet-tagline').textContent = it.tagline || '';
  $('sheet-story').textContent = it.story || '';
  $('sheet-price').innerHTML = priceHTML(it);
  $('sheet-photo').innerHTML = it.photo
    ? `<img src="images/menu/${esc(it.photo)}" alt="${esc(it.name)}" onerror="this.remove()">` : '';
  $('sheet-photo').hidden = !it.photo;

  const ing = it.ingredients || [];
  $('sheet-ingredients-block').hidden = !ing.length;
  $('sheet-ingredients').innerHTML = ing.map(x => `<li>${esc(x)}</li>`).join('');
  $('sheet-contains').textContent = it.contains && it.contains.length ? `Contains: ${it.contains.join(', ')}` : '';

  sheet.showModal();
}

root.addEventListener('click', e => {
  const el = e.target.closest('[data-key]');
  if (el) openSheet(el.dataset.key);
});

sheet.addEventListener('click', e => {
  // close on the X or when tapping the dimmed backdrop
  if (e.target === sheet || e.target.closest('[data-close]')) sheet.close();
});

// ---------- Motion ----------
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Marquee: duplicate the strip content once so it loops seamlessly
const track = document.querySelector('.strip-track');
if (track) track.innerHTML += track.innerHTML;

// 2. Scroll reveal: fade things up as they come into view, siblings one after another
const revealTargets = document.querySelectorAll(
  '.section-head > *, .category-head, .card, .price-list li, .steps li, .info, .map, ' +
  '.story-photo, #about .split > div:last-child > *, #cakes .split > div:first-child > *, #visit .split > div:first-child > *, .allergy-note'
);
revealTargets.forEach(el => {
  el.classList.add('reveal');
  const siblings = [...el.parentElement.children];
  el.style.setProperty('--i', Math.min(siblings.indexOf(el), 6));
});
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('in');
      io.unobserve(el);
      // once it has faded in, hand control back to the normal hover animations
      el.addEventListener('transitionend', () => {
        el.classList.remove('reveal', 'in');
        el.style.removeProperty('--i');
      }, { once: true });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}

// 3. Sticky category chips: highlight the category on screen
const chipLinks = [...document.querySelectorAll('.chips a')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      chipLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('.category').forEach(c => spy.observe(c));
}

// 4. Header shadow + gentle drift of the hero badge while scrolling
const header = document.querySelector('.site-header');
const heroArt = document.querySelector('.hero-art');
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    if (heroArt && !calm && y < 900) heroArt.style.transform = `translateY(${y * 0.12}px)`;
    ticking = false;
  });
}, { passive: true });
