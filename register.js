let currentRole = 'supplier';
 
function switchRole(role) {
  currentRole = role;
 
  document.getElementById('btn-supplier').classList.toggle('active', role === 'supplier');
  document.getElementById('btn-vendor').classList.toggle('active', role === 'vendor');
 
  document.querySelectorAll('.supplier-only').forEach(el => {
    el.style.display = role === 'supplier' ? 'block' : 'none';
  });
  document.querySelectorAll('.vendor-only').forEach(el => {
    el.style.display = role === 'vendor' ? 'block' : 'none';
  });
}
 
document.addEventListener('DOMContentLoaded', function () {
  switchRole('supplier');
 
  document.getElementById('btn-supplier').addEventListener('click', function () {
    switchRole('supplier');
  });
  document.getElementById('btn-vendor').addEventListener('click', function () {
    switchRole('vendor');
  });
});
 
function showError(id, msgId) {
  document.getElementById(id).classList.add('error');
  document.getElementById(msgId).classList.add('show');
}
 
function clearError(id, msgId) {
  document.getElementById(id).classList.remove('error');
  document.getElementById(msgId).classList.remove('show');
}
 
function validate() {
  let valid = true;
 
  const fields = [
    { id: 'business-name', msg: 'err-business-name', check: v => v.trim() !== '' },
    { id: 'industry',      msg: 'err-industry',      check: v => v !== '' },
    { id: 'country',       msg: 'err-country',       check: v => v !== '' },
    { id: 'first-name',    msg: 'err-first-name',    check: v => v.trim() !== '' },
    { id: 'last-name',     msg: 'err-last-name',     check: v => v.trim() !== '' },
    { id: 'email',         msg: 'err-email',         check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'password',      msg: 'err-password',      check: v => v.length >= 8 },
  ];
 
  fields.forEach(({ id, msg, check }) => {
    const val = document.getElementById(id).value;
    if (!check(val)) { showError(id, msg); valid = false; }
    else clearError(id, msg);
  });
 
  const pw = document.getElementById('password').value;
  const cpw = document.getElementById('confirm-password').value;
  if (pw.length >= 8 && pw !== cpw) {
    showError('confirm-password', 'err-confirm-password');
    valid = false;
  } else {
    clearError('confirm-password', 'err-confirm-password');
  }
 
  if (!document.getElementById('terms').checked) {
    alert('Please agree to the Terms of Service to continue.');
    valid = false;
  }
 
  return valid;
}
 
document.getElementById('signup-form').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validate()) return;
 
  const btn = document.getElementById('submit-btn');
  btn.textContent = 'Creating account...';
  btn.disabled = true;
 
  setTimeout(() => {
    const userData = {
      role: currentRole,
      businessName: document.getElementById('business-name').value,
      industry: document.getElementById('industry').value,
      country: document.getElementById('country').value,
      firstName: document.getElementById('first-name').value,
      lastName: document.getElementById('last-name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      productsSupplied: document.getElementById('products-supplied') ? document.getElementById('products-supplied').value : '',
      productsNeeded: document.getElementById('products-needed') ? document.getElementById('products-needed').value : '',
    };
    localStorage.setItem('userData', JSON.stringify(userData));
 
    document.getElementById('success-msg').classList.add('show');
    btn.textContent = 'Account created!';
    setTimeout(() => { window.location.href = 'account.html'; }, 1500);
  }, 1000);
});
 
// Live clear errors on input
['business-name','industry','country','first-name','last-name','email','password','confirm-password'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => {
    el.classList.remove('error');
    const msg = document.getElementById('err-' + id);
    if (msg) msg.classList.remove('show');
  });
});