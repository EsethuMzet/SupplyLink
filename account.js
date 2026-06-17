document.addEventListener('DOMContentLoaded', function () {
  const userData = JSON.parse(localStorage.getItem('userData'));
 
  if (!userData) {
    window.location.href = 'signup.html';
    return;
  }
 
  const isSupplier = userData.role === 'supplier';
  const fullName = userData.firstName + ' ' + userData.lastName;
  const initials = (userData.firstName[0] + userData.lastName[0]).toUpperCase();
 
  // --- Page title & header ---
  document.title = isSupplier ? 'Supplier Account' : 'Vendor Account';
 
  const accountSection = document.querySelector('.account-section h1');
  if (accountSection) accountSection.textContent = isSupplier ? 'Supplier Account' : 'Vendor Account';
 
  const accountDesc = document.querySelector('.account-section p');
  if (accountDesc) accountDesc.textContent = isSupplier
    ? 'Welcome to your supplier dashboard. Manage your products, view orders, and update your profile.'
    : 'Welcome to your vendor dashboard. Browse suppliers, manage requests, and update your profile.';
 
  // --- Page header ---
  document.querySelector('.page-header h1').textContent = isSupplier ? 'Supplier Dashboard' : 'Vendor Dashboard';
  document.querySelector('.page-header p').textContent = 'Welcome back, ' + userData.businessName;
 
  // --- Header button ---
  document.querySelector('.btn-primary').textContent = isSupplier ? '+ Add Product' : '+ Post Request';
 
  // --- Metrics ---
  const metricLabels = document.querySelectorAll('.metric-label');
  if (metricLabels[0]) metricLabels[0].textContent = isSupplier ? 'Total Revenue' : 'Total Spent';
  if (metricLabels[1]) metricLabels[1].textContent = isSupplier ? 'Active Orders' : 'Open Requests';
  if (metricLabels[2]) metricLabels[2].textContent = isSupplier ? 'Connected Vendors' : 'Connected Suppliers';
 
  // --- Orders table heading ---
  const ordersSectionTitle = document.querySelectorAll('.section-title')[0];
  if (ordersSectionTitle) ordersSectionTitle.textContent = isSupplier ? 'Recent Orders' : 'My Sourcing Requests';
 
  const ordersThead = document.querySelector('#orders-table thead tr');
  if (ordersThead) {
    ordersThead.innerHTML = isSupplier
      ? '<th>Order ID</th><th>Vendor</th><th>Product</th><th>Amount</th><th>Status</th>'
      : '<th>Request ID</th><th>Supplier</th><th>Item Needed</th><th>Budget</th><th>Status</th>';
  }
 
  // --- Inventory table heading ---
  const inventorySectionTitle = document.querySelectorAll('.section-title')[1];
  if (inventorySectionTitle) inventorySectionTitle.textContent = isSupplier ? 'Inventory' : 'Sourcing List';
 
  const inventoryThead = document.querySelector('#inventory-table thead tr');
  if (inventoryThead) {
    inventoryThead.innerHTML = isSupplier
      ? '<th>Product</th><th>SKU</th><th>Price</th><th>Stock</th>'
      : '<th>Item</th><th>Category</th><th>Budget</th><th>Status</th>';
  }
 
  // --- Profile fields ---
  const pf = document.querySelectorAll('.profile-field span');
  if (pf[0]) pf[0].textContent = userData.businessName || '—';
  if (pf[1]) pf[1].textContent = userData.industry || '—';
  if (pf[2]) pf[2].textContent = userData.country || '—';
  if (pf[3]) pf[3].textContent = new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });
  if (pf[4]) pf[4].textContent = userData.email || '—';
 
  // Update profile label + value for role-specific field
  const profileFields = document.querySelectorAll('.profile-field');
  if (profileFields[5]) {
    const label = profileFields[5].querySelector('label');
    const span = profileFields[5].querySelector('span');
    if (isSupplier) {
      if (label) label.textContent = 'Products Supplied';
      if (span) span.textContent = userData.productsSupplied || '—';
    } else {
      if (label) label.textContent = 'Looking to Source';
      if (span) span.textContent = userData.productsNeeded || '—';
    }
  }
});
 