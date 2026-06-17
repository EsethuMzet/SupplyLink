function safeGet(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    localStorage.removeItem(key);
    return [];
  }
}

console.log("JS is connected");
const button = document.getElementById("supplier-button");
if (button) {
button.addEventListener("click", function () {
    button.classList.toggle("active");
    window.location.href = "register.html";
});
}

const btn = document.getElementById("vendor-button");
if (btn) {
btn.addEventListener("click", function () {
    btn.classList.toggle("active");
    window.location.href = "register.html";
});
}


/*categories page script*/

document.querySelectorAll('.ctc').forEach(button => {
  button.addEventListener('click', function () {
    if (!this.dataset.name || !this.dataset.price || !this.dataset.img) return;
    
    const item = {
      name: this.dataset.name,
      price: this.dataset.price,
      img: this.dataset.img,
      quantity: 1
    };

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(p => p.name === item.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    this.textContent = 'Added!';
    setTimeout(() => {
      this.textContent = 'Add to Cart';
      window.location.href = 'cart.html';
    }, 800);
  });
});

/********** cart page script **********/
document.querySelectorAll('.split-btn').forEach(button => {
  button.addEventListener('click', function () {
    const name    = this.dataset.name;
    const total   = parseFloat(this.dataset.total);
    const splits  = parseInt(this.dataset.splits);
    const img     = this.dataset.img;
    const perHead = (total / splits).toFixed(2);

    // Get existing split orders or start empty
    const splitOrders = JSON.parse(localStorage.getItem('splitOrders')) || [];

    // Check if this item already has a split order running
    const existing = splitOrders.find(o => o.name === name);

    if (existing) {
      // Add current vendor to the existing split
      existing.joined += 1;
      existing.vendors.push('You');

      if (existing.joined >= existing.splits) {
        alert(`Split complete! All ${splits} vendors have joined. Order for "${name}" is being placed.`);
        // Remove from split orders once complete
        const index = splitOrders.indexOf(existing);
        splitOrders.splice(index, 1);
      } else {
        const remaining = existing.splits - existing.joined;
        alert(`You joined the split! ${remaining} more vendor(s) needed.`);
      }
    } else {
      // Start a new split order
      splitOrders.push({
        name,
        img,
        total,
        splits,
        perHead: perHead,
        joined: 1,
        vendors: ['You']
      });
      alert(`Split started! You pay R${perHead}. Waiting for ${splits - 1} more vendor(s).`);
    }

    localStorage.setItem('splitOrders', JSON.stringify(splitOrders));
    if (typeof renderSplitOrders === 'function') {
    renderSplitOrders();
    }
  });
});