// Lightweight client-only marketplace using localStorage
const selectors = {
  tabShop: '#tab-shop', tabSeller: '#tab-seller', shopSection: '#shop-section', sellerSection: '#seller-section',
  products: '#products', filterType: '#filter-type', searchInput: '#search-input', cartBtn: '#cart-btn', cartCount: '#cart-count',
  cartModal: '#cart-modal', cartItems: '#cart-items', cartTotal: '#cart-total', checkoutBtn: '#checkout-btn', closeCart: '#close-cart',
  productForm: '#product-form', pName: '#p-name', pType: '#p-type', pPrice: '#p-price', pStock: '#p-stock', pDesc: '#p-desc', pImg: '#p-img', pSubmit: '#p-submit', pCancel: '#p-cancel',
  sellerProducts: '#seller-products', ordersList: '#orders-list', year: '#year'
};

let products = [];
let orders = [];
let cart = [];
let editingId = null;

function save(){localStorage.setItem('hg_products',JSON.stringify(products));localStorage.setItem('hg_orders',JSON.stringify(orders));localStorage.setItem('hg_cart',JSON.stringify(cart));}
function load(){products = JSON.parse(localStorage.getItem('hg_products')||'null')|| sampleProducts(); orders = JSON.parse(localStorage.getItem('hg_orders')||'null')||[]; cart = JSON.parse(localStorage.getItem('hg_cart')||'null')||[]}

function sampleProducts(){return [
  {id:genId(),name:'Antimicrobial Gown',type:'Gown',price:8.5,stock:120,desc:'Comfortable single-use antimicrobial gown',img:''},
  {id:genId(),name:'Cotton Scrub Set',type:'Scrub',price:12.0,stock:60,desc:'Durable cotton scrub set for staff',img:''}
]}

function genId(){return 'i'+Math.random().toString(36).slice(2,10)}

/* Rendering */
function renderProducts(){
  const out=document.querySelector(selectors.products); out.innerHTML='';
  const q=document.querySelector(selectors.searchInput).value.trim().toLowerCase();
  const type=document.querySelector(selectors.filterType).value;
  const filtered=products.filter(p=>{
    if(type && p.type !== type) return false;
    if(!q) return true;
    return p.name.toLowerCase().includes(q)||p.type.toLowerCase().includes(q)|| (p.desc||'').toLowerCase().includes(q);
  });
  if(filtered.length===0){ out.innerHTML='<div class="card">No matching products</div>'; return }
  filtered.forEach(p=>{
    const el=document.createElement('article'); el.className='product';
    el.innerHTML=`
      <img src="${p.img||'https://via.placeholder.com/400x300?text=Garment'}" alt="${escapeHtml(p.name)}">
      <h4>${escapeHtml(p.name)}</h4>
      <div class="meta">Type: ${escapeHtml(p.type)} · Stock: ${p.stock}</div>
      <p class="price">$${p.price.toFixed(2)}</p>
      <div class="actions">
        <button class="primary" data-add="${p.id}">Add to cart</button>
      </div>`;
    out.appendChild(el);
  });
}

function renderTypeOptions(){
  const sel=document.querySelector(selectors.filterType); const types=[...new Set(products.map(p=>p.type))];
  sel.innerHTML='<option value="">All types</option>' + types.map(t=>`<option value="${t}">${t}</option>`).join('');
}

function renderSellerProducts(){
  const el=document.querySelector(selectors.sellerProducts); el.innerHTML='';
  products.forEach(p=>{
    const node=document.createElement('div'); node.className='list-item';
    node.innerHTML=`<div>
      <strong>${escapeHtml(p.name)}</strong>
      <div class="meta">${escapeHtml(p.type)} • $${p.price.toFixed(2)} • ${p.stock} in stock</div>
    </div>
    <div>
      <button data-edit="${p.id}" class="secondary">Edit</button>
      <button data-delete="${p.id}" class="secondary">Delete</button>
    </div>`;
    el.appendChild(node);
  });
}

function renderOrders(){
  const el=document.querySelector(selectors.ordersList); el.innerHTML='';
  if(orders.length===0){ el.innerHTML='<div class="card">No orders yet</div>'; return }
  orders.slice().reverse().forEach(o=>{
    const item=document.createElement('div'); item.className='list-item';
    item.innerHTML=`<div>
      <strong>Order ${o.id}</strong>
      <div class="meta">${new Date(o.date).toLocaleString()} • ${o.hospital||'Hospital'} • $${o.total.toFixed(2)}</div>
      <div class="meta">${o.items.map(it=>escapeHtml(it.name)+" x"+it.qty).join(', ')}</div>
    </div>
    <div>
      <div class="status">${escapeHtml(o.status)}</div>
      <div style="margin-top:8px">
        ${o.status==='Placed'?`<button data-process="${o.id}" class="primary">Process</button>`:''}
        ${o.status!=='Shipped'?`<button data-ship="${o.id}" class="secondary">Mark Shipped</button>`:''}
      </div>
    </div>`;
    el.appendChild(item);
  });
}

function renderCart(){
  const el=document.querySelector(selectors.cartItems); el.innerHTML='';
  if(cart.length===0){ el.innerHTML='<div class="card">Cart is empty</div>'; updateCartCount(); return }
  cart.forEach(ci=>{
    const node=document.createElement('div'); node.className='list-item';
    node.innerHTML=`<div>${escapeHtml(ci.name)} <div class="meta">$${ci.price.toFixed(2)} • ${ci.qty} pcs</div></div>
      <div>
        <button data-dec="${ci.id}" class="secondary">−</button>
        <button data-inc="${ci.id}" class="secondary">+</button>
        <button data-rem="${ci.id}" class="secondary">Remove</button>
      </div>`;
    el.appendChild(node);
  });
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.querySelector(selectors.cartTotal).textContent=total.toFixed(2);
  updateCartCount();
}

function updateCartCount(){document.querySelector(selectors.cartCount).textContent = cart.reduce((s,i)=>s+i.qty,0)}

/* Events */
document.addEventListener('DOMContentLoaded',()=>{
  load();
  renderTypeOptions(); renderProducts(); renderSellerProducts(); renderOrders(); renderCart();
  document.querySelector(selectors.year).textContent = new Date().getFullYear();

  // Tabs
  document.querySelector(selectors.tabShop).addEventListener('click',()=>{ switchTab('shop') });
  document.querySelector(selectors.tabSeller).addEventListener('click',()=>{ switchTab('seller') });

  // Search
  document.querySelector(selectors.searchInput).addEventListener('input',()=>renderProducts());
  document.querySelector(selectors.filterType).addEventListener('change',()=>renderProducts());

  // Add to cart (event delegation)
  document.querySelector(selectors.products).addEventListener('click',e=>{
    const id = e.target.getAttribute('data-add'); if(!id) return; addToCart(id); renderCart(); save();
  });

  // Cart modal
  document.querySelector(selectors.cartBtn).addEventListener('click',()=>openCart());
  document.querySelector(selectors.closeCart).addEventListener('click',()=>closeCart());
  document.querySelector(selectors.checkoutBtn).addEventListener('click',()=>checkout());

  // Cart item controls
  document.querySelector(selectors.cartItems).addEventListener('click',e=>{
    const dec=e.target.getAttribute('data-dec'); const inc=e.target.getAttribute('data-inc'); const rem=e.target.getAttribute('data-rem');
    if(dec) changeCartQty(dec,-1);
    if(inc) changeCartQty(inc,1);
    if(rem) { cart = cart.filter(c=>c.id!==rem); }
    renderCart(); save();
  });

  // Product form (seller)
  document.querySelector(selectors.productForm).addEventListener('submit',e=>{
    e.preventDefault(); const data=getProductForm();
    if(editingId){ const idx=products.findIndex(p=>p.id===editingId); if(idx>-1){ products[idx]=Object.assign({},products[idx],data); editingId=null; document.querySelector(selectors.pSubmit).textContent='Save Product' } }
    else products.push(Object.assign({id:genId()},data));
    save(); renderTypeOptions(); renderProducts(); renderSellerProducts(); e.target.reset();
  });
  document.querySelector(selectors.pCancel).addEventListener('click',()=>{ document.querySelector(selectors.productForm).reset(); editingId=null; document.querySelector(selectors.pSubmit).textContent='Save Product' });

  // Seller products list actions
  document.querySelector(selectors.sellerProducts).addEventListener('click',e=>{
    const idEdit=e.target.getAttribute('data-edit'); const idDel=e.target.getAttribute('data-delete');
    if(idEdit){ const p=products.find(x=>x.id===idEdit); if(p){ fillProductForm(p); editingId=p.id; document.querySelector(selectors.pSubmit).textContent='Update Product' } }
    if(idDel){ products = products.filter(x=>x.id!==idDel); save(); renderProducts(); renderSellerProducts(); }
  });

  // Orders actions
  document.querySelector(selectors.ordersList).addEventListener('click',e=>{
    const pid=e.target.getAttribute('data-process'); const sid=e.target.getAttribute('data-ship');
    if(pid){ updateOrderStatus(pid,'Processing') }
    if(sid){ updateOrderStatus(sid,'Shipped') }
  });
});

/* Helpers */
function switchTab(name){
  const shop=document.querySelector(selectors.shopSection); const seller=document.querySelector(selectors.sellerSection);
  document.querySelector(selectors.tabShop).classList.remove('active'); document.querySelector(selectors.tabSeller).classList.remove('active');
  if(name==='seller'){ seller.classList.remove('hidden'); shop.classList.add('hidden'); document.querySelector(selectors.tabSeller).classList.add('active') }
  else{ seller.classList.add('hidden'); shop.classList.remove('hidden'); document.querySelector(selectors.tabShop).classList.add('active') }
}

function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':'&quot;',"'":"&#39;"}[c])) }

function addToCart(id){ const p=products.find(x=>x.id===id); if(!p) return; const existing=cart.find(c=>c.id===id); if(existing){ existing.qty+=1 } else cart.push({id:p.id,name:p.name,price:p.price,qty:1}); save(); }

function changeCartQty(id,delta){ const it=cart.find(c=>c.id===id); if(!it) return; it.qty += delta; if(it.qty<1) cart = cart.filter(c=>c.id!==id); save(); }

function openCart(){ document.querySelector(selectors.cartModal).classList.remove('hidden'); renderCart(); }
function closeCart(){ document.querySelector(selectors.cartModal).classList.add('hidden'); }

function checkout(){ if(cart.length===0){ alert('Cart is empty'); return }
  const hospital = prompt('Enter hospital name or contact for order:','');
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const order = {id:genId(), items:cart.map(i=>({id:i.id,name:i.name,price:i.price,qty:i.qty})), total, hospital, date:Date.now(), status:'Placed'};
  orders.push(order);
  // Decrease stock
  order.items.forEach(it=>{ const p=products.find(x=>x.id===it.id); if(p) p.stock = Math.max(0, p.stock - it.qty) });
  cart = []; save(); renderProducts(); renderSellerProducts(); renderOrders(); renderCart(); closeCart(); alert('Order placed — ID: '+order.id);
}

function getProductForm(){ return { name:document.querySelector(selectors.pName).value.trim(), type:document.querySelector(selectors.pType).value.trim(), price:parseFloat(document.querySelector(selectors.pPrice).value)||0, stock:parseInt(document.querySelector(selectors.pStock).value)||0, desc:document.querySelector(selectors.pDesc).value.trim(), img:document.querySelector(selectors.pImg).value.trim() } }

function fillProductForm(p){ document.querySelector(selectors.pName).value=p.name; document.querySelector(selectors.pType).value=p.type; document.querySelector(selectors.pPrice).value=p.price; document.querySelector(selectors.pStock).value=p.stock; document.querySelector(selectors.pDesc).value=p.desc||''; document.querySelector(selectors.pImg).value=p.img||'' }

function updateOrderStatus(id,status){ const o=orders.find(x=>x.id===id); if(!o) return; o.status=status; save(); renderOrders(); }

// Initialize UI after any data changes
window.addEventListener('storage',()=>{ load(); renderTypeOptions(); renderProducts(); renderSellerProducts(); renderOrders(); renderCart(); });
