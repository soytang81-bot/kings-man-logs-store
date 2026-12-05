function formatNaira(amount) {
  return '₦' + Number(amount).toLocaleString();
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = count;
  });
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsList');
  const totalEl = document.getElementById('cartDrawerTotal');
  if (!container || !totalEl) return;

  const cart = getCart();
  totalEl.textContent = formatNaira(getCartTotal());

  if (!cart.length) {
    container.innerHTML = `<p style="color:#666;font-size:0.86rem;text-align:center;margin-top:24px;">Your cart is empty. Tap "+ Cart" on any log or service.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <span>${item.title}</span>
          <button type="button" class="btn btn-outline btn-sm" style="padding:2px 7px;min-height:26px;" onclick="handleRemoveCartItem('${item.id}')">&times;</button>
        </div>
        <div style="font-size:0.74rem;color:#666;margin-top:2px;">${item.type} • ${item.platform}</div>
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn" onclick="handleChangeQty('${item.id}', -1)">-</button>
          <span style="font-size:0.86rem;font-weight:700;">${item.qty}</span>
          <button type="button" class="qty-btn" onclick="handleChangeQty('${item.id}', 1)">+</button>
          <span style="margin-left:auto;font-weight:800;font-size:0.88rem;">${formatNaira(item.price * item.qty)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function openCartDrawer() {
  renderCartDrawer();
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) drawer.classList.add('open');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) drawer.classList.remove('open');
}

function handleAddToCart(item) {
  addToCart(item);
  updateCartBadge();
  renderCartDrawer();
  openCartDrawer();
}

function handleChangeQty(id, delta) {
  updateCartQty(id, delta);
  updateCartBadge();
  renderCartDrawer();
}

function handleRemoveCartItem(id) {
  removeFromCart(id);
  updateCartBadge();
  renderCartDrawer();
}

function startCheckout(item) {
  const cart = getCart();
  if (!cart.some((c) => c.id === item.id)) {
    addToCart(item);
  }
  window.location.href = 'payment.html';
}

function goToCartCheckout() {
  if (!getCart().length) {
    alert('Your cart is empty. Add an account or service first.');
    return;
  }
  window.location.href = 'payment.html';
}

function renderStorefront(categoryFilter = 'ALL', searchTerm = '') {
  const accountsGrid = document.getElementById('accountsGrid');
  const servicesGrid = document.getElementById('servicesGrid');
  const q = searchTerm.trim().toLowerCase();

  if (accountsGrid) {
    const accounts = getAccounts().filter((acc) => {
      const catMatch = categoryFilter === 'ALL' || acc.platform.toLowerCase() === categoryFilter.toLowerCase();
      const searchMatch =
        !q ||
        acc.title.toLowerCase().includes(q) ||
        acc.platform.toLowerCase().includes(q) ||
        acc.specs.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    accountsGrid.innerHTML = accounts.length
      ? accounts
          .map(
            (acc) => `
          <div class="product-card">
            <div>
              <span class="badge">${acc.platform}</span>
              <h3>${acc.title}</h3>
              <p class="product-meta">${acc.specs}</p>
              ${acc.link && acc.link !== '#' ? `<a href="${acc.link}" target="_blank" rel="noopener" style="display:inline-block;font-size:0.75rem;font-weight:700;color:#f68b1e;margin-bottom:6px;">Preview Account Link ↗</a>` : ''}
            </div>
            <div>
              <div>
                <span class="price-now">${formatNaira(acc.price)}</span>
                ${acc.oldPrice ? `<span class="price-old">${formatNaira(acc.oldPrice)}</span>` : ''}
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-outline btn-sm" style="width:100%" onclick='handleAddToCart(${JSON.stringify({
                  id: acc.id,
                  type: 'Social Account',
                  platform: acc.platform,
                  title: acc.title,
                  price: acc.price
                })})'>+ Cart</button>
                <button type="button" class="btn btn-orange btn-sm" style="width:100%" onclick='startCheckout(${JSON.stringify({
                  id: acc.id,
                  type: 'Social Account',
                  platform: acc.platform,
                  title: acc.title,
                  price: acc.price
                })})'>Buy Now</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')
      : `<p style="padding:14px;color:#666;grid-column:1/-1;">No accounts match your filter.</p>`;
  }

  if (servicesGrid) {
    const services = getServices().filter((srv) => {
      const catMatch = categoryFilter === 'ALL' || srv.platform.toLowerCase() === categoryFilter.toLowerCase();
      const searchMatch =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.platform.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    servicesGrid.innerHTML = services.length
      ? services
          .map(
            (srv) => `
          <div class="product-card">
            <div>
              <span class="badge">${srv.platform} Service • ${srv.delivery}</span>
              <h3>${srv.title}</h3>
              <p class="product-meta">${srv.description}</p>
            </div>
            <div>
              <div class="price-now">${formatNaira(srv.price)}</div>
              <div class="card-actions">
                <button type="button" class="btn btn-outline btn-sm" style="width:100%" onclick='handleAddToCart(${JSON.stringify({
                  id: srv.id,
                  type: 'Service',
                  platform: srv.platform,
                  title: srv.title,
                  price: srv.price
                })})'>+ Cart</button>
                <button type="button" class="btn btn-dark btn-sm" style="width:100%" onclick='startCheckout(${JSON.stringify({
                  id: srv.id,
                  type: 'Service',
                  platform: srv.platform,
                  title: srv.title,
                  price: srv.price
                })})'>Order</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')
      : `<p style="padding:14px;color:#666;grid-column:1/-1;">No services match your filter.</p>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartDrawer();

  const searchInput = document.getElementById('globalSearch');
  const searchBtn = document.getElementById('searchBtn');
  const catButtons = document.querySelectorAll('[data-cat]');
  let activeCat = 'ALL';

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      catButtons.forEach((b) => b.classList.remove('active'));
      document.querySelectorAll(`[data-cat="${btn.dataset.cat}"]`).forEach((match) => match.classList.add('active'));
      activeCat = btn.dataset.cat;
      renderStorefront(activeCat, searchInput ? searchInput.value : '');
    });
  });

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
      renderStorefront(activeCat, searchInput.value);
    });
    searchInput.addEventListener('input', () => {
      renderStorefront(activeCat, searchInput.value);
    });
  }

  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCartDrawer();
    });
  }

  renderStorefront();
});
