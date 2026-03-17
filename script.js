(() => {
  // Elements
  const cartToggle = document.getElementById('cartToggle');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCart = document.getElementById('closeCart');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartCountEl = document.getElementById('cartCount');
  const addToCartButtons = document.querySelectorAll('.add-to-cart');

  // State
  let cart = [];

  // Helpers
  const formatMoney = (n) => Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const saveCart = () => {
    localStorage.setItem('shopx_cart', JSON.stringify(cart));
  };

  const loadCart = () => {
    const data = localStorage.getItem('shopx_cart');
    if (data) {
      cart = JSON.parse(data);
      renderCart();
    }
  };

  const updateCartCount = () => {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalQty;
  };

  const renderCart = () => {
    // Clear
    cartItemsEl.innerHTML = '';

    // Render items
    cart.forEach((item, idx) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="item-info" style="min-width:0">
          <div style="font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:180px;">${item.name}</div>
          <div style="font-size:12px; color:#6b7280;">
            ${item.price} x ${item.qty}
          </div>
        </div>
        <div class="qty" aria-label="Quantity" data-index="${idx}">
          <button class="btn" data-action="decrement" style="padding:4px 8px">−</button>
          <span>${item.qty}</span>
          <button class="btn" data-action="increment" style="padding:4px 8px">＋</button>
        </div>
      `;
      cartItemsEl.appendChild(li);
    });

    // Bind quantity controls
    cartItemsEl.querySelectorAll('[data-action="increment"]').forEach(btn => btn.addEventListener('click', (e) => {
      const idx = Number(e.target.parentElement.getAttribute('data-index'));
      cart[idx].qty += 1;
      renderCart();
      saveCart();
    }));
    cartItemsEl.querySelectorAll('[data-action="decrement"]').forEach(btn => btn.addEventListener('click', (e) => {
      const idx = Number(e.target.parentElement.getAttribute('data-index'));
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      renderCart();
      saveCart();
      updateCartCount();
    }));

    // Total
    const total = cart.reduce((sum, item) => sum + item.qty * Number(item.price), 0);
    cartTotalEl.textContent = formatMoney(total);

    updateCartCount();
  };

  const addToCart = (product) => {
    const id = product.dataset.id;
    const name = product.dataset.name;
    const price = Number(product.dataset.price);
    const image = product.dataset.image;

    const idx = cart.findIndex(i => i.id === id);
    if (idx >= 0) {
      cart[idx].qty += 1;
    } else {
      cart.push({ id, name, price, image, qty: 1 });
    }

    renderCart();
    saveCart();
  };

  // Initialize product buttons
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const productEl = btn.closest('.product');
      addToCart(productEl);
    });
  });

  // Cart drawer controls
  const openCart = () => {
    cartDrawer.setAttribute('aria-hidden', 'false');
  };
  const closeCartFn = () => {
    cartDrawer.setAttribute('aria-hidden', 'true');
  };

  cartToggle.addEventListener('click', openCart);
  closeCart.addEventListener('click', closeCartFn);
  // Clicking outside cart to close could be added if desired

  // Checkout (demo)
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    alert('Checkout flow would go here. This is a demo.');
  });

  // Init
  loadCart();
})();