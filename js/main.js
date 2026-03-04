/* ── PejaaK Shared JS ── */

/* Nav scroll */
const n=document.getElementById('nb');window.addEventListener('scroll',()=>{n.classList.toggle('scrolled',window.scrollY>20)});

/* Scroll reveal */
const r=document.querySelectorAll('.rv');const o=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v')})},{threshold:.08,rootMargin:'0px 0px -30px 0px'});r.forEach(e=>o.observe(e));

/* Smooth scroll for same-page anchors */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){const h=this.getAttribute('href');if(h==='#')return;const t=document.querySelector(h);if(t){e.preventDefault();closeMenu();t.scrollIntoView({behavior:'smooth',block:'start'})}})});

/* Mobile menu */
const menuBtn=document.querySelector('.nm'),menu=document.getElementById('menu'),overlay=document.getElementById('menuOverlay'),menuClose=document.getElementById('menuClose');
function openMenu(){menu.classList.add('open');overlay.classList.add('open');menuBtn.classList.add('open');document.body.style.overflow='hidden'}
function closeMenu(){menu.classList.remove('open');overlay.classList.remove('open');menuBtn.classList.remove('open');document.body.style.overflow=''}
menuBtn.addEventListener('click',()=>{menu.classList.contains('open')?closeMenu():openMenu()});
overlay.addEventListener('click',closeMenu);
menuClose.addEventListener('click',closeMenu);
menu.querySelectorAll('.menu-nav a:not(.menu-parent)').forEach(a=>{a.addEventListener('click',()=>{closeMenu()})});
document.querySelectorAll('.menu-parent').forEach(p=>{p.addEventListener('click',function(e){e.preventDefault();const sub=document.getElementById(this.dataset.sub);const isOpen=sub.classList.contains('open');document.querySelectorAll('.menu-sub').forEach(s=>s.classList.remove('open'));document.querySelectorAll('.menu-parent').forEach(mp=>mp.classList.remove('open'));if(!isOpen){sub.classList.add('open');this.classList.add('open')}})});

/* ── Cart (localStorage) ── */
function getCart(){try{return JSON.parse(localStorage.getItem('pejaak_cart'))||[]}catch(e){return[]}}
function saveCart(items){localStorage.setItem('pejaak_cart',JSON.stringify(items))}
function updateCartBadge(){
  const cart=getCart();const badge=document.getElementById('cartBadge');
  badge.textContent=cart.length;badge.dataset.count=cart.length;
  document.getElementById('cartCount').textContent=cart.length+' item'+(cart.length!==1?'s':'');
}
function addToCart(item){const cart=getCart();cart.push(item);saveCart(cart);updateCartBadge()}
function removeFromCart(idx){const cart=getCart();cart.splice(idx,1);saveCart(cart);updateCartBadge();renderCart()}
function openCartDrawer(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('cartOverlay').classList.add('open');document.body.style.overflow='hidden';renderCart()}
function closeCartDrawer(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartOverlay').classList.remove('open');document.body.style.overflow=''}
function renderCart(){
  const cart=getCart();const el=document.getElementById('cartItems');const ft=document.getElementById('cartFooter');
  if(!cart.length){el.innerHTML='<div class="cart-empty">Your cart is empty.<br>Design something unique!</div>';ft.style.display='none';return}
  ft.style.display='';
  let total=0;
  el.innerHTML=cart.map((item,i)=>{
    total+=item.price;
    return '<div class="cart-item"><div class="cart-item-img"><img src="'+item.img+'" alt="'+item.style+'"></div><div class="cart-item-info"><div class="cart-item-name">'+item.style+'</div><div class="cart-item-detail">'+item.type+' &middot; '+item.color+' &middot; '+item.size+(item.engrave?' &middot; "'+item.engrave+'"':'')+'</div><div class="cart-item-price">N$'+item.price+'</div><button class="cart-item-rm" data-idx="'+i+'">Remove</button></div></div>';
  }).join('');
  document.getElementById('cartTotal').textContent='N$'+total;
  const msg=cart.map((item,i)=>(i+1)+'. '+item.style+' ('+item.color+', '+item.size+')'+(item.engrave?' - Engrave: "'+item.engrave+'"':'')+' - N$'+item.price).join('%0A');
  document.getElementById('cartWA').href='https://wa.me/264816652152?text=Hi%20PejaaK!%20I%27d%20like%20to%20order:%0A'+msg+'%0A%0ATotal:%20N$'+total;
  el.querySelectorAll('.cart-item-rm').forEach(btn=>{btn.addEventListener('click',()=>removeFromCart(parseInt(btn.dataset.idx)))});
}
document.getElementById('cartToggle').addEventListener('click',e=>{e.preventDefault();openCartDrawer()});
document.getElementById('cartClose').addEventListener('click',closeCartDrawer);
document.getElementById('cartOverlay').addEventListener('click',closeCartDrawer);
updateCartBadge();
