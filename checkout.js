document.addEventListener('DOMContentLoaded', function () {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const userData = JSON.parse(localStorage.getItem('userData'));

  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const orderRef = 'SL-' + Date.now().toString().slice(-6);

  // Render order items
  const itemsContainer = document.getElementById('checkout-items');
  let subtotal = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const num = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    const lineTotal = isNaN(num) ? 0 : num * item.quantity;
    subtotal += lineTotal;
    return `
      <div style="display:flex; align-items:center; gap:16px; padding:14px 16px; border-bottom:1px solid #e2e0d8;">
        <img src="${item.img}" alt="${item.name}" style="width:56px; height:56px; object-fit:cover; border-radius:8px; background:#f4f3ef;">
        <div style="flex:1;">
          <p style="font-size:14px; font-weight:600; margin-bottom:2px;">${item.name}</p>
          <p style="font-size:13px; color:#7a7870;">${item.price} × ${item.quantity}</p>
        </div>
        <span style="font-size:14px; font-weight:600;">R${lineTotal.toFixed(2)}</span>
      </div>
    `;
  }).join('');

  document.getElementById('checkout-total').textContent = 'R' + subtotal.toFixed(2);
  document.getElementById('pay-amount').textContent = 'R' + subtotal.toFixed(2);

  // Delivery info
  const deliveryInfo = document.getElementById('delivery-info');
  if (userData) {
    deliveryInfo.innerHTML = `
      <div class="profile-grid">
        <div class="profile-field"><label>Name</label><span>${userData.firstName} ${userData.lastName}</span></div>
        <div class="profile-field"><label>Business</label><span>${userData.businessName}</span></div>
        <div class="profile-field"><label>Email</label><span>${userData.email}</span></div>
        <div class="profile-field"><label>Phone</label><span>${userData.phone || '—'}</span></div>
        <div class="profile-field"><label>Country</label><span>${userData.country}</span></div>
        <div class="profile-field"><label>Order Ref</label><span style="color:#1a5cff; font-weight:700;">${orderRef}</span></div>
      </div>
    `;
  } else {
    deliveryInfo.innerHTML = `<p style="font-size:13px; color:#7a7870;">No account found. <a href="signup.html" style="color:#1a5cff;">Sign up</a> to save your details.</p>`;
  }

  // Format card number with spaces
  document.getElementById('card-number').addEventListener('input', function () {
    let val = this.value.replace(/\D/g, '').substring(0, 16);
    this.value = val.match(/.{1,4}/g)?.join(' ') || val;
  });

  // Format expiry MM / YY
  document.getElementById('card-expiry').addEventListener('input', function () {
    let val = this.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
      this.value = val.substring(0, 2) + ' / ' + val.substring(2);
    } else {
      this.value = val;
    }
  });

  // CVV numbers only
  document.getElementById('card-cvv').addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').substring(0, 4);
  });

  // Validate form
  function validate() {
    let valid = true;

    const cardNum = document.getElementById('card-number').value.replace(/\s/g, '');
    const cardName = document.getElementById('card-name').value.trim();
    const expiry = document.getElementById('card-expiry').value;
    const cvv = document.getElementById('card-cvv').value;

    if (cardNum.length !== 16) {
      document.getElementById('err-card').style.display = 'block';
      valid = false;
    } else {
      document.getElementById('err-card').style.display = 'none';
    }

    if (cardName === '') {
      document.getElementById('err-name').style.display = 'block';
      valid = false;
    } else {
      document.getElementById('err-name').style.display = 'none';
    }

    if (!/^\d{2} \/ \d{2}$/.test(expiry)) {
      document.getElementById('err-expiry').style.display = 'block';
      valid = false;
    } else {
      document.getElementById('err-expiry').style.display = 'none';
    }

    if (cvv.length < 3) {
      document.getElementById('err-cvv').style.display = 'block';
      valid = false;
    } else {
      document.getElementById('err-cvv').style.display = 'none';
    }

    return valid;
  }

  // Pay button
  document.getElementById('pay-btn').addEventListener('click', function () {
    if (!validate()) return;

    // Show processing
    document.getElementById('processing-banner').style.display = 'block';
    document.getElementById('pay-btn').disabled = true;
    document.getElementById('pay-btn').textContent = 'Processing...';

    // Simulate payment processing delay (2 seconds)
    setTimeout(() => {
      // Save order
      const order = {
        ref: orderRef,
        date: new Date().toLocaleDateString('en-ZA'),
        items: cart,
        total: subtotal.toFixed(2),
        status: 'Paid'
      };
      const orders = JSON.parse(localStorage.getItem('orders')) || [];
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));

      // Clear cart
      localStorage.removeItem('cart');

      // Hide processing, show success
      document.getElementById('processing-banner').style.display = 'none';
      document.getElementById('success-banner').style.display = 'block';
      document.getElementById('success-ref').textContent = orderRef;

      document.getElementById('success-banner').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
  });
});