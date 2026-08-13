const products = [
  {id: 'engine', name: 'Engine — Longblock', price: 2499.00, desc: 'Complete longblock engine, remanufactured to factory specs.', image: 'https://images.unsplash.com/photo-1601758123927-5c2a1b9b8f2a?auto=format&fit=crop&w=800&q=60'},
  {id: 'windshield', name: 'Windshield', price: 399.00, desc: 'Laminated windshield with built-in antenna channels.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=60'},
  {id: 'headlight', name: 'Headlight Assembly', price: 199.00, desc: 'LED headlight assembly (left or right) with mounting hardware.', image: 'https://images.unsplash.com/photo-1517148815978-75f6acaaff5d?auto=format&fit=crop&w=800&q=60'},
  {id: 'stickers', name: 'Custom Stickers Pack', price: 24.99, desc: 'High-quality vinyl stickers — set of 6 custom designs.', image: 'https://images.unsplash.com/photo-1520975698518-3f0a2fa8f7c9?auto=format&fit=crop&w=800&q=60'},
  {id: 'head-cushion', name: 'Head Cushion (Seat)', price: 49.99, desc: 'Comfort head cushion with OEM-fit for front seats.', image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=60'}
];

function formatPrice(n){ return '$' + n.toFixed(2); }
function getCart(){ try{ return JSON.parse(localStorage.getItem('spareCart')||'[]') }catch(e){ return [] }}
function setCart(c){ localStorage.setItem('spareCart', JSON.stringify(c)); updateCount(); }
function addToCart(id){ const p = products.find(x=>x.id===id); if(!p) return; const cart = getCart(); cart.push({id:p.id,name:p.name,price:p.price}); setCart(cart); showToast(`${p.name} added to cart`); }
function updateCount(){ const el = document.getElementById('spare-cart-count'); if(!el) return; el.textContent = getCart().length; }
function showToast(msg){ // simple feedback
  if(window.alert) { /* keep simple */ alert(msg); return }
}

function render(){
  const grid = document.querySelector('[data-spare-grid]');
  if(!grid) return;
  grid.innerHTML = products.map(p=>`
    <article class="spare-card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <p class="price">${formatPrice(p.price)}</p>
      <button class="btn btn--primary add-to-cart" data-id="${p.id}">Add to cart</button>
    </article>
  `).join('');

  grid.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.id;
      addToCart(id);
    });
  });
  updateCount();
}

document.addEventListener('DOMContentLoaded', render);
