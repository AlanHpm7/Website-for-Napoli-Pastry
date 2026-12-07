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

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Settings from js/site-config.js ----------
const CFG = Object.assign({ membershipForm: "", memberOffer: "", phone: "", instagram: "", facebook: "", tiktok: "", googleReviews: "", email: "", openingDate: "",
  hours: { mon: [9, 20], tue: [9, 20], wed: [9, 20], thu: [9, 20], fri: [9, 20], sat: [10, 18], sun: [10, 17] },
  showPrices: true }, window.SITE || (typeof SITE !== 'undefined' ? SITE : {}));

// Contact links: fill the ones that exist, hide the ones that are empty
(function applyContacts() {
  const href = {
    phone: CFG.phone && 'tel:' + CFG.phone.replace(/[^0-9+]/g, ''),
    instagram: CFG.instagram, facebook: CFG.facebook, tiktok: CFG.tiktok, googleReviews: CFG.googleReviews,
    membershipForm: CFG.membershipForm,
    email: CFG.email && 'mailto:' + CFG.email
  };
  document.querySelectorAll('[data-contact]').forEach(a => {
    const key = a.dataset.contact;
    if (href[key]) {
      a.href = href[key];
      if (a.hasAttribute('data-show-value')) a.textContent = CFG[key];
    } else {
      // remove the link, and its list bullet too, so no empty bullets are left behind
      const li = a.closest('li');
      if (li && li.querySelectorAll('a').length === 1) li.remove(); else a.remove();
    }
  });
  document.querySelectorAll('[data-contact-row]').forEach(el => { if (!href[el.dataset.contactRow]) el.remove(); });
  // "Ask us in store" only when there is no way to contact the shop online
  const anyContact = href.phone || href.instagram || href.facebook || href.email;
  document.querySelectorAll('[data-contact-fallback]').forEach(el => { if (anyContact) el.remove(); });
  if (!href.membershipForm) document.querySelectorAll('a[href="#members"]').forEach(a => a.remove());
  const offer = document.getElementById('member-offer');
  if (offer && CFG.memberOffer) offer.textContent = CFG.memberOffer;
  // sections that only make sense with links (Instagram / reviews band)
  document.querySelectorAll('[data-contact-group]').forEach(el => { if (!el.querySelector('[data-contact]')) el.remove(); });
})();

// ---------- Hours: weekly table, today's hours, opening soon / open now ----------
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAY_NAMES = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
const fmtHour = h => {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  const suffix = hh >= 12 ? 'PM' : 'AM';
  const h12 = ((hh + 11) % 12) + 1;
  return mm ? `${h12}:${String(mm).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
};
const fmtRange = r => r ? `${fmtHour(r[0])} to ${fmtHour(r[1])}` : 'Closed';

(function showHours() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' }));
  const todayKey = DAYS[now.getDay()];
  const today = CFG.hours[todayKey];
  const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  // Weekly table, grouping days with the same hours (e.g. "Mon to Fri")
  const order = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const groups = [];
  order.forEach(d => {
    const last = groups[groups.length - 1];
    if (last && String(CFG.hours[d]) === String(CFG.hours[last.days[0]])) last.days.push(d);
    else groups.push({ days: [d] });
  });
  const short = d => DAY_NAMES[d].slice(0, 3);
  const table = document.getElementById('hours-table');
  if (table) {
    table.innerHTML = groups.map(g => {
      const label = g.days.length > 1 ? `${short(g.days[0])} to ${short(g.days[g.days.length - 1])}` : DAY_NAMES[g.days[0]];
      const isToday = g.days.includes(todayKey);
      return `<tr${isToday ? ' class="today"' : ''}><th>${label}</th><td>${fmtRange(CFG.hours[g.days[0]])}</td></tr>`;
    }).join('');
  }

  document.querySelectorAll('[data-hours-list]').forEach(el => {
    el.innerHTML = groups.map(g => {
      const label = g.days.length > 1 ? `${short(g.days[0])} to ${short(g.days[g.days.length - 1])}` : DAY_NAMES[g.days[0]];
      return `<p><span>${label}</span> ${fmtRange(CFG.hours[g.days[0]])}</p>`;
    }).join('');
  });

  const status = document.getElementById('open-status');
  const todayHours = document.getElementById('today-hours');
  const eyebrow = document.getElementById('hero-eyebrow');
  const visit = document.getElementById('visit-opening');
  const tile = status && status.closest('.tile');

  let label = '';
  if (!CFG.openingDate) label = 'Opening soon';
  else if (CFG.openingDate > ymd) {
    const d = new Date(CFG.openingDate + 'T12:00:00');
    label = 'Opening ' + d.toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
  }

  if (label) {   // not open yet
    if (status) status.textContent = label;
    if (todayHours) todayHours.textContent = 'Open 7 days a week';
    if (tile) tile.classList.add('is-soon');
    if (eyebrow) eyebrow.textContent = label + ' in Cambridge';
    if (visit) { visit.textContent = label; visit.className = 'soon-pill'; }
    return;
  }
  const h = now.getHours() + now.getMinutes() / 60;
  const open = !!today && h >= today[0] && h < today[1];
  if (status) status.textContent = open ? 'Open now' : 'Closed now';
  if (todayHours) todayHours.textContent = today ? `Today ${fmtRange(today)}` : 'Closed today';
  if (tile) tile.classList.add(open ? 'is-open' : 'is-closed');
})();

// ---------- Build the menu from js/menu-data.js ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const priceHTML = it => CFG.showPrices ? `${esc(it.price)}${it.unit ? ` <small>${esc(it.unit)}</small>` : ''}` : '';
const hasStory = it => Boolean(it.story || (it.ingredients && it.ingredients.length));

function cardHTML(it, key) {
  return `
    <button class="card${it.photo ? '' : ' no-photo'}" data-key="${key}" aria-haspopup="dialog">
      ${it.photo ? `<div class="card-photo"><img src="images/menu/${esc(it.photo)}" alt="" loading="lazy" onerror="this.closest('.card').classList.add('no-photo')"></div>` : ''}
      <div class="card-body">
        <div class="card-row"><h4>${esc(it.name)}</h4><span class="price">${priceHTML(it)}</span></div>
        <p class="tagline">${esc(it.tagline)}</p>
        <div class="card-foot">
          ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : '<span></span>'}
          <span class="more">Details <span aria-hidden="true">›</span></span>
        </div>
      </div>
    </button>`;
}

function rowHTML(it, key) {
  const clickable = hasStory(it);
  const tag = clickable ? 'button' : 'div';
  return `
    <li>
      <${tag} class="row${clickable ? ' row-link' : ''}" ${clickable ? `data-key="${key}" aria-haspopup="dialog"` : ''}>
        <div>
          <h4>${esc(it.name)}</h4>
          ${it.tagline ? `<p>${esc(it.tagline)}</p>` : ''}
        </div>
        <span class="price">${priceHTML(it)}${clickable ? ' <span class="chev" aria-hidden="true">›</span>' : ''}</span>
      </${tag}>
    </li>`;
}

const root = document.getElementById('menu-root');
const tabs = document.querySelector('.chips');
const lookup = {};
MENU.forEach(cat => cat.items.forEach((it, i) => { lookup[`${cat.id}-${i}`] = it; }));

if (root) {
  root.innerHTML = MENU.map((cat, ci) => {
    const items = cat.items.map((it, i) => {
      const key = `${cat.id}-${i}`;
      return cat.layout === 'cards' ? cardHTML(it, key) : rowHTML(it, key);
    }).join('');
    return `
      <section id="${cat.id}" class="category" role="tabpanel" aria-labelledby="tab-${cat.id}" ${ci ? 'hidden' : ''}>
        <div class="category-head">
          <h3>${esc(cat.title)}</h3>
          ${cat.intro ? `<p>${esc(cat.intro)}</p>` : ''}
        </div>
        ${cat.layout === 'cards' ? `<div class="menu-grid">${items}</div>` : `<ul class="price-list">${items}</ul>`}
        ${cat.note ? `<p class="note">${cat.note}</p>` : ''}
      </section>`;
  }).join('');
}

// ---------- Category tabs: one category visible at a time ----------
function showCategory(id) {
  if (!tabs) return;
  tabs.querySelectorAll('[role="tab"]').forEach(b => {
    const on = b.getAttribute('aria-controls') === id;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  });
}
if (tabs && root) {
  tabs.innerHTML = MENU.map((cat, ci) =>
    `<button role="tab" id="tab-${cat.id}" aria-controls="${cat.id}" aria-selected="${ci === 0}" class="${ci === 0 ? 'active' : ''}">${esc(cat.title.split(' & ')[0])}</button>`
  ).join('');
  tabs.addEventListener('click', e => {
    const btn = e.target.closest('[role="tab"]');
    if (!btn) return;
    showCategory(btn.getAttribute('aria-controls'));
    btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    history.replaceState(null, '', '#' + btn.getAttribute('aria-controls'));
  });
  // open a category straight from a link, e.g. menu.html#baklava
  const wanted = location.hash.slice(1);
  if (wanted && MENU.some(c => c.id === wanted)) showCategory(wanted);
}

// ---------- Customer favourites on the Home page ----------
const featured = document.getElementById('featured');
if (featured && typeof FEATURED !== 'undefined') {
  featured.innerHTML = FEATURED.map(name => {
    const key = Object.keys(lookup).find(k => lookup[k].name === name);
    return key ? cardHTML(lookup[key], key) : '';
  }).join('');
}

// ---------- Detail sheet ----------
const sheet = document.getElementById('sheet');
const $ = id => document.getElementById(id);

function openSheet(key) {
  const it = lookup[key];
  $('sheet-title').textContent = it.name;
  $('sheet-tagline').textContent = it.tagline || '';
  $('sheet-story').textContent = it.story || '';
  $('sheet-price').innerHTML = priceHTML(it);
  $('sheet-photo').innerHTML = it.photo
    ? `<img src="images/menu/${esc(it.photo)}" alt="${esc(it.name)}" onerror="this.parentElement.hidden = true">` : '';
  $('sheet-photo').hidden = !it.photo;

  const ing = it.ingredients || [];
  $('sheet-ingredients-block').hidden = !ing.length;
  $('sheet-ingredients').innerHTML = ing.map(x => `<li>${esc(x)}</li>`).join('');
  $('sheet-contains').textContent = it.contains && it.contains.length ? `Contains: ${it.contains.join(', ')}` : '';

  sheet.showModal();
}

if (sheet) {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-key]');
    if (el) openSheet(el.dataset.key);
  });
  sheet.addEventListener('click', e => {
    // close on the X or when tapping the dimmed backdrop
    if (e.target === sheet || e.target.closest('[data-close]')) sheet.close();
  });
}

// ---------- Motion ----------
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Marquee: duplicate the strip content once so it loops seamlessly
const track = document.querySelector('.strip-track');
if (track) track.innerHTML += track.innerHTML;

// 2. Scroll reveal: fade things up as they come into view, siblings one after another
const revealTargets = document.querySelectorAll(
  '.featured-head, .category-head, .card, .price-list li, .info, .map, ' +
  '.members-copy > *, .members-card, .allergy-note'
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

// 3. Header shadow + gentle drift of the hero badge while scrolling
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

// 5. About: the photo stack fans out once it comes into view
const stack = document.querySelector('.about-photos');
if (stack) {
  if ('IntersectionObserver' in window && !calm) {
    const fan = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { stack.classList.add('fanned'); fan.disconnect(); }
    }, { threshold: 0.35 });
    fan.observe(stack);
  } else {
    stack.classList.add('fanned');
  }
}
