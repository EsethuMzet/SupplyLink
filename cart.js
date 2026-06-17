function safeGet(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    localStorage.removeItem(key);
    return [];
  }
}

document.addEventListener('DOMContentLoaded', function () {
  renderCart();
  renderSplitOrders();
 
   const clearCart = document.getElementById('clear-cart');
  if (clearCart) {
    clearCart.addEventListener('click', function () {
      localStorage.removeItem('cart');
      localStorage.removeItem('splitOrders');
      renderCart();
      renderSplitOrders();
    });
  }
  const clearSplits = document.getElementById('clear-splits');
  if (clearSplits) {
    clearSplits.addEventListener('click', function () {
      localStorage.removeItem('splitOrders');
      renderSplitOrders();
    });
  }
});
 
function renderCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartContainer = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
 
 
  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="section">
        <div class="card" style="padding: 2.5rem; text-align: center; color: #7a7870;">
          <p style="font-size: 16px; margin-bottom: 12px;">Your cart is empty.</p>
          <a href="categories.html" class="btn btn-primary">Start Shopping</a>
        </div>
      </div>
    `;
    cartSummary.style.display = 'none';
    return;
  }
 
  cartSummary.style.display = 'block';
 
  cartContainer.innerHTML = `
    <div class="section">
      <div class="section-title">Cart Items</div>
      <div class="card">
        ${cart.map((item, index) => `
          <div class="cart-item" style="display:flex; align-items:center; gap:16px; padding:14px 16px; border-bottom: 1px solid #e2e0d8;">
            <img src="${item.img}" alt="${item.name}" style="width:64px; height:64px; object-fit:cover; border-radius:8px; background:#f4f3ef;">
            <div style="flex:1;">
              <h3 style="font-size:14px; font-weight:600; margin-bottom:4px;">${item.name}</h3>
              <p style="font-size:13px; color:#7a7870;">${item.price}</p>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <button class="btn" style="padding: 4px 10px; font-size:16px;" onclick="changeQty(${index}, -1)">−</button>
              <span style="font-size:14px; font-weight:600; min-width:20px; text-align:center;">${item.quantity}</span>
              <button class="btn" style="padding: 4px 10px; font-size:16px;" onclick="changeQty(${index}, 1)">+</button>
            </div>
            <button class="btn" style="color:#b91c1c; border-color:#fecaca; font-size:12px;" onclick="removeItem(${index})">Remove</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
 
  // Calculate subtotal (extracts numbers from price strings like "R50 / crate")
  let subtotal = 0;
  cart.forEach(item => {
    const num = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    if (!isNaN(num)) subtotal += num * item.quantity;
  });
  document.getElementById('subtotal').textContent = 'R' + subtotal.toFixed(2);
}
 
function changeQty(index, delta) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}
 
function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

function renderSplitOrders() {
  const splitOrders = JSON.parse(localStorage.getItem('splitOrders')) || [];
  const container = document.getElementById('split-orders');
  if (!container) return;

  if (splitOrders.length === 0) {
    container.innerHTML = '';
    return;
  }

 container.innerHTML = `
  <div class="section">
    <div class="section-title">Active Split Orders</div>
    <div class="card">
      ${splitOrders.map(order => `
        <div class="split-order-item">
          <img class="split-order-img" src="${order.img}" alt="${order.name}">
          <div class="split-order-info">
            <h3>${order.name}</h3>
            <p>R${order.perHead} per vendor · ${order.joined} of ${order.splits} joined</p>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width:${(order.joined / order.splits) * 100}%"></div>
            </div>
            <div class="progress-label">
              <span>${order.joined} joined</span>
              <span>${order.splits - order.joined} remaining</span>
            </div>
            <span class="${order.joined >= order.splits ? 'badge-split-complete' : 'badge-split-pending'}">
              ${order.joined >= order.splits ? 'Ready to order' : 'Waiting for vendors'}
            </span>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
`;
}