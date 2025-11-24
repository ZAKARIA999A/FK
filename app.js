/* ShoeShop demo JS: loads products, handles cart, search, sort */
const PRODUCTS_PATH = 'data/products.json'
let PRODUCTS = []
let CART = {}

const $ = id => document.getElementById(id)

function showToast(msg){
  const t = $('toast')
  t.textContent = msg
  t.classList.add('show')
  setTimeout(()=>t.classList.remove('show'),1800)
}

function saveCart(){
  localStorage.setItem('shoe_cart_v1', JSON.stringify(CART))
  updateCartUI()
}

function loadCart(){
  try{ CART = JSON.parse(localStorage.getItem('shoe_cart_v1')) || {} }catch(e){ CART = {} }
  updateCartUI()
}

function updateCartUI(){
  const count = Object.values(CART).reduce((s,i)=>s+(i.qty||0),0)
  $('cart-count').textContent = count
  $('cart-total').textContent = Object.values(CART).reduce((sum,i)=>sum + (i.price * i.qty),0).toFixed(2)
  const itemsWrap = $('cart-items')
  itemsWrap.innerHTML = ''
  if(count===0){ itemsWrap.innerHTML = '<p style="opacity:.7">Your cart is empty. Add some shoes!</p>'; return }
  for(const id in CART){
    const it = CART[id]
    const div = document.createElement('div'); div.className='cart-item'
    div.innerHTML = `
      <img src="${it.image}" alt="${it.name}" />
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between"><strong>${it.name}</strong><div class="price">$${it.price.toFixed(2)}</div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
          <div class="qty">
            <button data-id="${id}" class="dec">−</button>
            <div>${it.qty}</div>
            <button data-id="${id}" class="inc">+</button>
          </div>
          <button data-id="${id}" class="remove" style="background:transparent;border:none;color:var(--muted)">Remove</button>
        </div>
      </div>
    `
    itemsWrap.appendChild(div)
  }
  // attach events
  itemsWrap.querySelectorAll('.inc').forEach(b=>b.onclick = e=>{ const id=e.target.dataset.id; CART[id].qty++; saveCart(); })
  itemsWrap.querySelectorAll('.dec').forEach(b=>b.onclick = e=>{ const id=e.target.dataset.id; CART[id].qty--; if(CART[id].qty<=0) delete CART[id]; saveCart(); })
  itemsWrap.querySelectorAll('.remove').forEach(b=>b.onclick = e=>{ const id=e.target.dataset.id; delete CART[id]; saveCart(); })
}

function openCart(){
  $('cart-drawer').classList.add('open')
  $('cart-drawer').setAttribute('aria-hidden','false')
}
function closeCart(){
  $('cart-drawer').classList.remove('open')
  $('cart-drawer').setAttribute('aria-hidden','true')
}

async function loadProducts(){
  try{
    const res = await fetch(PRODUCTS_PATH)
    if(!res.ok) throw new Error('fetch fail')
    PRODUCTS = await res.json()
  }catch(err){
    // fallback embedded sample
    PRODUCTS = [
      {id:'s1',name:'Fallback Runner',price:99.00,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',popular:90}
    ]
  }
  renderProducts(PRODUCTS)
}

function renderProducts(list){
  const wrap = $('products')
  wrap.innerHTML = ''
  if(list.length===0){ wrap.innerHTML = '<p style="opacity:.7">No products found</p>'; return }
  list.forEach(p=>{
    const card = document.createElement('div'); card.className='card'
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <div style="flex:1">
        <div class="meta"><div>${p.name}</div><div class="price">$${p.price.toFixed(2)}</div></div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <small style="color:var(--muted)">${p.category||''} · ⭐ ${p.rating||4.5}</small>
          <button class="add-btn" data-id="${p.id}">Add</button>
        </div>
      </div>
    `
    wrap.appendChild(card)
  })
  // attach add events
  wrap.querySelectorAll('.add-btn').forEach(b=>b.onclick = e=>{
    const id = e.target.dataset.id
    const prod = PRODUCTS.find(x=>x.id===id)
    if(!prod) return showToast('Product not found')
    if(CART[id]) CART[id].qty++
    else CART[id] = {...prod, qty:1}
    saveCart()
    showToast('Added to cart')
  })
}

function applySearchSort(){
  const q = $('search').value.trim().toLowerCase()
  const sort = $('sort').value
  let out = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q))
  if(sort==='price-asc') out.sort((a,b)=>a.price-b.price)
  else if(sort==='price-desc') out.sort((a,b)=>b.price-a.price)
  else out.sort((a,b)=> (b.popular||0)-(a.popular||0))
  renderProducts(out)
}

// wire UI
window.addEventListener('DOMContentLoaded', async ()=>{
  $('cart-btn').onclick = openCart
  $('close-cart').onclick = closeCart
  $('checkout').onclick = ()=>{
    const total = Object.values(CART).reduce((s,i)=>s+i.price*i.qty,0)
    if(total===0) return showToast('Cart is empty')
    // mock checkout
    CART = {}
    saveCart()
    closeCart()
    showToast('Thanks! Order placed (demo)')
  }
  $('search').addEventListener('input', applySearchSort)
  $('sort').addEventListener('change', applySearchSort)

  loadCart()
  await loadProducts()
})
