const supplierData = [
  { name: 'FruitMart Ltd.',       category: 'Fruits & Veg', location: 'Cape Town',      initials: 'FM', color: '#dcfce7', textColor: '#15803d' },
  { name: 'GrainCo Wholesalers',  category: 'Grains',       location: 'Johannesburg',   initials: 'GC', color: '#e8eeff', textColor: '#1a5cff' },
  { name: 'DairyFresh SA',        category: 'Dairy',        location: 'Pretoria',       initials: 'DF', color: '#fef3c7', textColor: '#b45309' },
  { name: 'Cape Bakery Supply',   category: 'Bakery',       location: 'Cape Town',      initials: 'CB', color: '#fee2e2', textColor: '#b91c1c' },
  { name: 'SunBev Distributors',  category: 'Beverages',    location: 'Durban',         initials: 'SB', color: '#e8eeff', textColor: '#1a5cff' },
  { name: 'Harvest Farming Co.',  category: 'Farming',      location: 'Port Elizabeth', initials: 'HF', color: '#dcfce7', textColor: '#15803d' },
  { name: 'Joburg Wholesale Hub', category: 'Wholesale',    location: 'Johannesburg',   initials: 'JW', color: '#f4f3ef', textColor: '#7a7870' },
  { name: 'Natal Fresh Produce',  category: 'Fruits & Veg', location: 'Durban',         initials: 'NF', color: '#dcfce7', textColor: '#15803d' },
  { name: 'Highveld Grains',      category: 'Grains',       location: 'Pretoria',       initials: 'HG', color: '#e8eeff', textColor: '#1a5cff' },
  { name: 'SA Dairy Group',       category: 'Dairy',        location: 'Cape Town',      initials: 'SD', color: '#fef3c7', textColor: '#b45309' },
  { name: 'Metro Bakeries',       category: 'Bakery',       location: 'Johannesburg',   initials: 'MB', color: '#fee2e2', textColor: '#b91c1c' },
  { name: 'Refreshment Direct',   category: 'Beverages',    location: 'Cape Town',      initials: 'RD', color: '#e8eeff', textColor: '#1a5cff' },
];
 
// Also pull any supplier who signed up via signup.html
function getRegisteredSuppliers() {
  const userData = JSON.parse(localStorage.getItem('userData'));
  if (userData && userData.role === 'supplier') {
    return [{
      name: userData.businessName,
      category: userData.industry,
      location: userData.country,
      initials: (userData.firstName[0] + userData.lastName[0]).toUpperCase(),
      color: '#e8eeff',
      textColor: '#1a5cff',
      registered: true
    }];
  }
  return [];
}
 
function renderSuppliers(list) {
  const grid = document.getElementById('supplier-grid');
  const noResults = document.getElementById('no-results');
  const count = document.getElementById('results-count');
 
  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    count.textContent = '';
    return;
  }
 
  noResults.style.display = 'none';
  count.textContent = `Showing ${list.length} supplier${list.length !== 1 ? 's' : ''}`;
 
  grid.innerHTML = list.map(supplier => `
    <div class="card" style="padding:1.25rem; display:flex; flex-direction:column; gap:12px; transition: box-shadow 0.15s;"
         onmouseover="this.style.boxShadow='0 4px 16px rgba(0,0,0,0.08)'"
         onmouseout="this.style.boxShadow='none'">
 
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:48px; height:48px; border-radius:12px; background:${supplier.color}; display:flex; align-items:center; justify-content:center; font-size:15px; font-weight:700; color:${supplier.textColor}; flex-shrink:0;">
          ${supplier.initials}
        </div>
        <div>
          <h3 style="font-size:14px; font-weight:700; margin-bottom:2px;">${supplier.name}</h3>
          ${supplier.registered ? '<span style="font-size:10px; background:#dcfce7; color:#15803d; padding:2px 8px; border-radius:20px; font-weight:600;">Registered</span>' : ''}
        </div>
      </div>
 
      <div style="display:flex; flex-direction:column; gap:6px;">
        <div style="display:flex; align-items:center; gap:8px; font-size:13px; color:#7a7870;">
          <span style="font-size:14px;">🏷</span>
          <span>${supplier.category}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px; font-size:13px; color:#7a7870;">
          <span style="font-size:14px;">📍</span>
          <span>${supplier.location}</span>
        </div>
      </div>
 
      <button class="btn btn-primary" style="width:100%; font-size:13px; padding:8px;"
        onclick="alert('Connect feature coming soon for ${supplier.name}!')">
        Connect
      </button>
 
    </div>
  `).join('');
}
 
function filterSuppliers() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const category = document.getElementById('filter-category').value;
  const location = document.getElementById('filter-location').value;
 
  const allSuppliers = [...supplierData, ...getRegisteredSuppliers()];
 
  const filtered = allSuppliers.filter(s => {
    const matchSearch   = s.name.toLowerCase().includes(search) || s.category.toLowerCase().includes(search);
    const matchCategory = category === '' || s.category === category;
    const matchLocation = location === '' || s.location === location;
    return matchSearch && matchCategory && matchLocation;
  });
 
  renderSuppliers(filtered);
}
 
document.addEventListener('DOMContentLoaded', function () {
  filterSuppliers();
 
  document.getElementById('search-input').addEventListener('input', filterSuppliers);
  document.getElementById('filter-category').addEventListener('change', filterSuppliers);
  document.getElementById('filter-location').addEventListener('change', filterSuppliers);
});