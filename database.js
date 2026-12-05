const DB_KEYS = {
  ACCOUNTS: 'kings_man_logs_accounts_v2',
  SERVICES: 'kings_man_logs_services_v2',
  ORDERS: 'kings_man_logs_orders_v2',
  USER: 'kings_man_logs_user_v2',
  CART: 'kings_man_logs_cart_v2'
};

const defaultAccounts = [
  {
    id: 'ACC-101',
    platform: 'Facebook',
    title: 'Facebook with Create Page',
    oldPrice: 8000,
    price: 6000,
    specs: 'Page Creation Ready • Clean Profile • Instant Delivery',
    link: '#'
  },
  {
    id: 'ACC-102',
    platform: 'Facebook',
    title: 'Facebook with 1k Followers',
    oldPrice: 13000,
    price: 10000,
    specs: '1,000+ Followers • Active Profile • Instant Transfer',
    link: '#'
  },
  {
    id: 'ACC-103',
    platform: 'Twitter',
    title: 'Twitter with 6k Followers',
    oldPrice: 9000,
    price: 6000,
    specs: '6,000+ Followers • Clean History • Instant Login',
    link: '#'
  },
  {
    id: 'ACC-104',
    platform: 'Instagram',
    title: 'Instagram with 1k Followers',
    oldPrice: 16500,
    price: 13500,
    specs: '1,000+ Followers • Clean Email • Instant Delivery',
    link: '#'
  },
  {
    id: 'ACC-105',
    platform: 'Instagram',
    title: 'Instagram with 500 Followers',
    oldPrice: 9500,
    price: 7000,
    specs: '500+ Followers • Active & Clean • Instant Transfer',
    link: '#'
  },
  {
    id: 'ACC-106',
    platform: 'WhatsApp',
    title: 'USA (+1) Aged WhatsApp Business Number',
    oldPrice: 22000,
    price: 18500,
    specs: 'Clean SMS • 2FA Ready • Instant Delivery',
    link: '#'
  },
  {
    id: 'ACC-107',
    platform: 'TikTok',
    title: 'UK TikTok Account (Monetizable)',
    oldPrice: 45000,
    price: 35000,
    specs: 'Clean History • Original Email Included',
    link: '#'
  }
];

const defaultServices = [
  {
    id: 'SRV-201',
    platform: 'Facebook',
    title: 'Facebook Ads Campaign & Page Promotion Setup',
    price: 10000,
    delivery: '24 Hours',
    description: 'Targeted Facebook ads setup for sales, leads, WhatsApp traffic & brand awareness.'
  },
  {
    id: 'SRV-202',
    platform: 'Boost',
    title: 'Account Followers & Engagement Boost Pack',
    price: 6000,
    delivery: '12-24 Hours',
    description: 'Boost your Facebook, Instagram, TikTok, or Twitter/X account numbers & reach fast.'
  },
  {
    id: 'SRV-203',
    platform: 'Facebook',
    title: 'Facebook Page Creation & Setup',
    price: 6000,
    delivery: '24 Hours',
    description: 'Professional Facebook page creation, bio & business settings setup.'
  },
  {
    id: 'SRV-204',
    platform: 'Instagram',
    title: 'Instagram Bio & Page Optimization',
    price: 7000,
    delivery: '24 Hours',
    description: 'Clean profile branding, highlights setup, and growth checklist.'
  },
  {
    id: 'SRV-205',
    platform: 'Twitter',
    title: 'Twitter / X Profile Branding & Pin Setup',
    price: 6000,
    delivery: '24 Hours',
    description: 'Header, bio optimization, and pinned post formatting.'
  },
  {
    id: 'SRV-206',
    platform: 'WhatsApp',
    title: 'WhatsApp Business Catalog & Auto-Reply',
    price: 10000,
    delivery: '24 Hours',
    description: 'Automated greeting, quick replies, and product catalog setup.'
  }
];

function initDatabase() {
  if (!localStorage.getItem(DB_KEYS.ACCOUNTS)) {
    localStorage.setItem(DB_KEYS.ACCOUNTS, JSON.stringify(defaultAccounts));
  }
  if (!localStorage.getItem(DB_KEYS.SERVICES)) {
    localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(defaultServices));
  }
  if (!localStorage.getItem(DB_KEYS.ORDERS)) {
    localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.CART)) {
    localStorage.setItem(DB_KEYS.CART, JSON.stringify([]));
  }
}

function getAccounts() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.ACCOUNTS));
}

function saveAccounts(list) {
  localStorage.setItem(DB_KEYS.ACCOUNTS, JSON.stringify(list));
}

function getServices() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.SERVICES));
}

function saveServices(list) {
  localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(list));
}

function getOrders() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.ORDERS));
}

function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify(orders));
}

function getCart() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.CART));
}

function saveCart(cart) {
  localStorage.setItem(DB_KEYS.CART, JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      type: item.type || 'Item',
      platform: item.platform || 'General',
      title: item.title,
      price: Number(item.price),
      qty: 1
    });
  }
  saveCart(cart);
}

function updateCartQty(id, delta) {
  const cart = getCart()
    .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
    .filter((item) => item.qty > 0);
  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter((item) => item.id !== id));
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + Number(item.qty), 0);
}

function setCurrentUser(user) {
  localStorage.setItem(DB_KEYS.USER, JSON.stringify(user));
}

function getCurrentUser() {
  const raw = localStorage.getItem(DB_KEYS.USER);
  return raw ? JSON.parse(raw) : { name: 'Guest Buyer', email: 'buyer@example.com', role: 'Buyer' };
}

initDatabase();
