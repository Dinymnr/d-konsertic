// Build event cards, search, and simple cart
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
navToggle?.addEventListener('click', ()=>{
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

const events = window.DK_EVENTS || [];
const cards = document.getElementById('cards');

function render(eventsToRender){
  cards.innerHTML = '';
  eventsToRender.forEach(e => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img alt="${e.artist} poster" src="${e.img}"/>
      <div class="pad">
        <h3>${e.artist}</h3>
        <div class="meta">${e.title}</div>
        <div class="meta">📍 ${e.city} · ${e.venue}</div>
        <div class="meta">📅 ${new Date(e.date).toLocaleDateString()}</div>
        <div class="price-row">
          <span class="price">${e.price}</span>
          <button class="btn add" data-id="${e.id}">Add to cart</button>
        </div>
      </div>
    `;
    cards.appendChild(el);
  });
}
render(events);

// Search
const search = document.getElementById('search');
search.addEventListener('input', ()=>{
  const q = search.value.toLowerCase();
  const filtered = events.filter(e =>
    e.artist.toLowerCase().includes(q) ||
    e.city.toLowerCase().includes(q) ||
    e.title.toLowerCase().includes(q)
  );
  render(filtered);
});

// Cart
const cartList = document.getElementById('cart-list');
const cart = [];
function renderCart(){
  if(cart.length===0){
    cartList.classList.add('empty');
    cartList.textContent = 'Cart is empty.';
    return;
  }
  cartList.classList.remove('empty');
  cartList.innerHTML = '';
  cart.forEach((item, idx)=>{
    const row = document.createElement('div');
    row.className='cart-item';
    row.innerHTML = `<span>${item.artist} — ${item.city} (${item.date})</span>
                     <button class="btn ghost" data-remove="${idx}">Remove</button>`;
    cartList.appendChild(row);
  });
}

cards.addEventListener('click', (e)=>{
  const btn = e.target.closest('.btn.add');
  if(!btn) return;
  const id = btn.getAttribute('data-id');
  const item = events.find(x=>x.id===id);
  if(item){
    cart.push(item);
    renderCart();
  }
});

cartList.addEventListener('click', (e)=>{
  const target = e.target;
  if(target.matches('[data-remove]')){
    const idx = Number(target.getAttribute('data-remove'));
    cart.splice(idx,1);
    renderCart();
  }
});

document.getElementById('clear-cart').addEventListener('click', ()=>{
  cart.length = 0; renderCart();
});

document.getElementById('checkout').addEventListener('click', (e)=>{
  const url = new URL('https://example.com/checkout');
  url.searchParams.set('items', JSON.stringify(cart));
  e.target.setAttribute('href', url.toString());
});

document.getElementById('contact-form').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Thanks! Message sent. We will reply via email soon.');
  e.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
