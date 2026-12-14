import { products, euros } from './content.mjs';

for (const gallery of document.querySelectorAll('[data-work-gallery]')) {
  const photos = [...gallery.querySelectorAll('[data-work-photo]')];
  if (photos.length < 2) continue;

  const position = gallery.querySelector('.work-position');
  let current = 0;
  for (const button of gallery.querySelectorAll('[data-work-step]')) {
    button.addEventListener('click', () => {
      photos[current].hidden = true;
      current = (current + Number(button.dataset.workStep) + photos.length) % photos.length;
      photos[current].hidden = false;
      position.textContent = `${current + 1} / ${photos.length}`;
    });
    button.disabled = false;
  }
}

const search = document.querySelector('.artist-search');
if (search) {
  const input = search.querySelector('input');
  const cards = [...document.querySelectorAll('[data-artist]')];
  const featured = document.querySelectorAll("[data-featured]");
  const empty = document.querySelector('.directory-empty');
  const status = document.querySelector('[data-result-count]');
  const normalize = value => value.toLocaleLowerCase('de-AT').normalize('NFD').replace(/\p{M}/gu, '');

  const filter = () => {
    const query = input.value.trim();
    for (const element of featured) element.hidden = Boolean(query);
    const terms = normalize(query).split(/\s+/);
    let count = 0;
    for (const card of cards) {
      const text = normalize(card.textContent);
      card.hidden = !terms.every(term => text.includes(term));
      if (!card.hidden) count += 1;
    }
    empty.hidden = count > 0;
    status.textContent = query ? `${count} Profile gefunden.` : '';
  };
  search.hidden = false;
  input.addEventListener('input', filter);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') document.querySelector('#az-title').scrollIntoView();
  });
  window.addEventListener('pageshow', filter);
  filter();
}

const video = document.querySelector('.hero-video');
if (video) {
  const toggle = document.querySelector('.video-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const playVideo = () => {
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {});
  };
  const updateToggle = () => {
    toggle.setAttribute('aria-label', video.paused ? 'Video abspielen' : 'Video pausieren');
    toggle.firstElementChild.textContent = video.paused ? '▶' : 'Ⅱ';
  };
  video.addEventListener('play', updateToggle);
  video.addEventListener('pause', updateToggle);
  video.addEventListener('error', () => { toggle.hidden = true; });
  toggle.addEventListener('click', () => {
    if (video.paused) playVideo();
    else video.pause();
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) video.pause();
    else playVideo();
  });
  updateToggle();
  toggle.hidden = false;
  if (!reducedMotion.matches) playVideo();
}

const application = document.querySelector('#a27-application');
if (application) {
  const status = application.querySelector('[data-application-status]');
  application.addEventListener('submit', event => {
    event.preventDefault();
    const empty = [...application.querySelectorAll('[required]')].find(field => !field.value.trim());
    if (empty) {
      status.textContent = 'Bitte fülle das markierte Pflichtfeld aus.';
      empty.focus();
      return;
    }

    const entries = [...new FormData(application)]
      .filter(([, value]) => value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`);
    const draft = ['Utopia Annum 2027 – Bewerbungsentwurf', '', ...entries].join('\n');
    const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'utopia-a27-bewerbung.txt';
    application.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Der Download deines Bewerbungsentwurfs wurde gestartet.';
  });
  for (const control of application.querySelectorAll('fieldset, button[type="submit"]')) {
    control.disabled = false;
  }
}

const storageKey = 'utopia-shop';
const cart = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey)) ?? {};
  for (const { id } of products) {
    if (Number.isInteger(saved[id]) && saved[id] > 0) cart[id] = Math.min(saved[id], 99);
  }
} catch {
  // The cart remains usable in memory if browser storage is unavailable.
}
const dialog = document.querySelector('.cart');
const counts = document.querySelectorAll('[data-cart-count]');
const status = document.querySelector('[data-cart-status]');

function renderCart() {
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  for (const label of counts) label.textContent = count;
  if (!dialog) return;

  const items = dialog.querySelector('[data-cart-items]');
  const total = products.reduce((sum, product) => sum + (cart[product.id] ?? 0) * product.price, 0);
  items.innerHTML = count ? products.filter(product => cart[product.id]).map(product => {
    const quantity = cart[product.id];
    return `<div class="cart-row"><div><strong>${product.name}</strong><small>${euros(product.price * quantity)}</small></div>
      <div class="quantity"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Ein Stück ${product.name} entfernen">−</button>
      <span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Ein Stück ${product.name} hinzufügen"${quantity === 99 ? ' disabled' : ''}>+</button></div></div>`;
  }).join('') + `<p class="cart-total"><strong>Summe</strong><strong>${euros(total)}</strong></p>` : '<p>Dein Warenkorb ist leer.</p>';
}
renderCart();

function changeQuantity(id, amount) {
  const quantity = Math.min(99, (cart[id] ?? 0) + amount);
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch {
    // Quantity changes still apply while this page is open.
  }
  renderCart();
}

if (dialog) {
  const openCart = () => {
    if (!dialog.open) dialog.showModal();
  };
  document.querySelector('[data-open-cart]').addEventListener('click', openCart);
  document.querySelector('.header-shop').addEventListener('click', event => {
    event.preventDefault();
    openCart();
  });
  if (location.hash === '#warenkorb') openCart();

  for (const button of document.querySelectorAll('[data-add]')) {
    button.addEventListener('click', () => {
      const product = products.find(item => item.id === button.dataset.add);
      const full = cart[product.id] === 99;
      if (!full) changeQuantity(product.id, 1);
      status.textContent = full ? 'Höchstmenge erreicht.' : `${product.name} im Warenkorb · ${cart[product.id]} Stück.`;
    });
  }

  dialog.addEventListener('click', event => {
    const button = event.target.closest('[data-quantity]');
    if (!button) return;
    const { quantity: id, change } = button.dataset;
    changeQuantity(id, Number(change));
    const replacement = dialog.querySelector(`[data-quantity="${id}"][data-change="${change}"]:not(:disabled)`);
    (replacement ?? dialog.querySelector('.close')).focus();
  });
}
