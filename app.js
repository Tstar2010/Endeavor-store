const cfg = window.STORE_CONFIG;
const naira = n => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(n);
let cart = [];
const $ = id => document.getElementById(id);
const grid = $('productGrid');

function renderProducts(){
  grid.innerHTML = cfg.products.map(p => `
    <article class="product-card">
      <div class="product-image">${p.image ? `<img src="${p.image}" alt="${p.name}">` : `<span class="image-placeholder">ENDEAVOR</span>`}</div>
      <div class="product-meta"><span class="product-name">${p.name}</span><span class="product-price">${naira(p.price)}</span></div>
      <div class="product-sub">${p.description || ''}</div>
      <div class="product-actions">
        <select aria-label="Choose size for ${p.name}" id="size-${p.id}">${p.sizes.map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
        <button data-add="${p.id}">ADD TO BAG</button>
      </div>
    </article>`).join('');
}
function total(){return cart.reduce((s,i)=>s+i.price*i.qty,0)}
function updateCart(){
  $('cartCount').textContent=cart.reduce((s,i)=>s+i.qty,0);
  $('bagCount').textContent=`(${cart.reduce((s,i)=>s+i.qty,0)})`;
  $('subtotal').textContent=naira(total());
  $('checkoutTotal').textContent=naira(total());
  $('cartItems').innerHTML=cart.length?cart.map((i,n)=>`
    <div class="cart-row">
      <div><strong>${i.name}</strong><small>Size: ${i.size} · ${naira(i.price)}</small>
      <div class="qty-controls"><button data-minus="${n}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-plus="${n}" aria-label="Increase quantity">+</button><button class="remove-item" data-remove="${n}">Remove</button></div></div>
      <strong>${naira(i.price*i.qty)}</strong>
    </div>`).join(''):`<p class="empty-cart">Your bag is empty. Explore the collection to find your next piece.</p>`;
}
function openDrawer(id){$(id).classList.add('open');$('scrim').classList.add('active');document.body.classList.add('locked')}
function closeDrawers(){$('menuDrawer').classList.remove('open');$('cartDrawer').classList.remove('open');$('scrim').classList.remove('active');document.body.classList.remove('locked')}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1800)}
grid.addEventListener('click',e=>{
  const id=e.target.dataset.add;if(!id)return;
  const p=cfg.products.find(x=>x.id===id);const size=$('size-'+id).value;
  const found=cart.find(x=>x.id===id&&x.size===size);
  if(found)found.qty++;else cart.push({...p,size,qty:1});
  updateCart();toast('Added to your bag');
});
$('cartItems').addEventListener('click',e=>{
  const i=Number(e.target.dataset.plus ?? e.target.dataset.minus ?? e.target.dataset.remove);
  if(Number.isNaN(i))return;
  if(e.target.dataset.plus!==undefined)cart[i].qty++;
  else if(e.target.dataset.minus!==undefined){cart[i].qty--;if(cart[i].qty<=0)cart.splice(i,1)}
  else cart.splice(i,1);
  updateCart();
});
$('menuOpen').onclick=()=>openDrawer('menuDrawer');
$('cartOpen').onclick=()=>{updateCart();openDrawer('cartDrawer')};
$('menuClose').onclick=$('cartClose').onclick=$('scrim').onclick=closeDrawers;
document.querySelectorAll('.drawer-link').forEach(a=>a.addEventListener('click',closeDrawers));
$('checkoutOpen').onclick=()=>{
  if(!cart.length){toast('Your bag is empty');return}
  closeDrawers();$('checkoutModal').classList.add('active');$('checkoutModal').setAttribute('aria-hidden','false');document.body.classList.add('locked');
};
function closeCheckout(){$('checkoutModal').classList.remove('active');$('checkoutModal').setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
$('checkoutClose').onclick=closeCheckout;
$('checkoutModal').addEventListener('click',e=>{if(e.target===$('checkoutModal'))closeCheckout()});
$('checkoutForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const f=new FormData(form);
  const button=form.querySelector('button[type="submit"]');
  const error=$('formError');
  error.textContent='';
  button.disabled=true;button.textContent='PREPARING SECURE PAYMENT…';
  try{
    const response=await fetch('/api/initialize',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        email:f.get('email'),
        customer:{name:f.get('name'),phone:f.get('phone'),address:f.get('address')},
        items:cart.map(i=>({id:i.id,size:i.size,qty:i.qty}))
      })
    });
    const data=await response.json();
    if(!response.ok||!data.authorization_url)throw new Error(data.message||'Unable to start payment.');
    window.location.href=data.authorization_url;
  }catch(err){error.textContent=err.message||'Something went wrong. Please try again.';button.disabled=false;button.textContent='PAY SECURELY ONLINE';}
});
$('year').textContent=new Date().getFullYear();
$('contactEmail').href='mailto:'+cfg.contactEmail;
renderProducts();updateCart();
