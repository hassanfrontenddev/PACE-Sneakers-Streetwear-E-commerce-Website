'use strict';
const $ = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
const getProduct = id => PRODUCTS.find(p=>p.id===id);
const iconHeart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.8a5.2 5.2 0 0 0-7.4 0L12 6.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z"/></svg>';

function loadSaved(key) {try {return JSON.parse(localStorage.getItem(key)) || [];}catch(e){return [];}}
let cart = loadSaved('pace-cart-v1');
let wishlist = loadSaved('pace-wishlist-v1');
if(!Array.isArray(cart)) cart=[];
if(!Array.isArray(wishlist)) wishlist=[];
cart=cart.filter(item=>getProduct(item.id)&&Number.isInteger(item.qty)&&item.qty>0&&item.qty<=99);
wishlist=wishlist.filter(id=>!!getProduct(id));
function saveState(){try{localStorage.setItem('pace-cart-v1',JSON.stringify(cart));localStorage.setItem('pace-wishlist-v1',JSON.stringify(wishlist));}catch(e){showToast('Private storage is unavailable in this browser.');}updateCounts();}
function updateCounts(){if($('#cartCount')) $('#cartCount').textContent=cart.reduce((sum,item)=>sum+item.qty,0);if($('#wishCount')) $('#wishCount').textContent=wishlist.length;}
let toastTimer;
function showToast(message){const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3200);}
function hasWish(id){return wishlist.includes(id);}
function toggleWish(id){if(hasWish(id)){wishlist=wishlist.filter(x=>x!==id);showToast('Removed from saved pieces.');}else{wishlist.push(id);showToast('Saved to your wishlist.');}saveState();document.querySelectorAll(`[data-wish="${id}"]`).forEach(btn=>{btn.classList.toggle('is-saved',hasWish(id));btn.setAttribute('aria-label',(hasWish(id)?'Remove ':'Save ')+getProduct(id).name+(hasWish(id)?' from wishlist':' to wishlist'));btn.setAttribute('aria-pressed',String(hasWish(id)));});document.dispatchEvent(new Event('pace:wishlist'));}
function addCart(id,size,color,qty=1){const p=getProduct(id);if(!p)return false;if(p.sizes.length&&!size){showToast('Please choose a size first.');return false;}if(!Number.isInteger(qty)||qty<1||qty>99)return false;const key=cart.find(x=>x.id===id&&x.size===size&&x.color===color);if(key)key.qty=Math.min(99,key.qty+qty);else cart.push({id,size:size||'',color:color||p.colors[0],qty});saveState();showToast(`${p.name} added to your bag.`);return true;}
function addQuick(id){const p=getProduct(id);if(p.sizes.length){window.location.href=`product.html?id=${encodeURIComponent(id)}&choose=1`;return;}addCart(id,'',p.colors[0]);}
function productCard(p){const discount=p.original?Math.round((1-p.price/p.original)*100):0;return `<article class="product-card"><div class="product-media"><a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${p.name}"><img src="${imageUrl(p.image)}" alt="${p.name} product photograph" loading="lazy" onerror="this.onerror=null;this.src=FALLBACK_IMAGE"></a>${discount?`<span class="discount-tag">-${discount}%</span>`:''}<button type="button" class="wish-btn ${hasWish(p.id)?'is-saved':''}" data-wish="${p.id}" aria-label="${hasWish(p.id)?'Remove':'Save'} ${p.name} ${hasWish(p.id)?'from':'to'} wishlist" aria-pressed="${hasWish(p.id)}">${iconHeart}</button></div><div class="product-copy"><div class="product-meta"><span>${p.category.toUpperCase()}</span><span class="stars">★ <b>${p.rating.toFixed(1)}</b></span></div><a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title">${p.name}</a><div class="product-bottom"><div class="price"><strong>${money(p.price)}</strong>${p.original?`<del>${money(p.original)}</del>`:''}</div><button type="button" class="quick-add" data-add="${p.id}" aria-label="${p.sizes.length?'Choose size for':'Add'} ${p.name}">${p.sizes.length?'VIEW OPTIONS ↗':'ADD TO BAG +'}</button></div></div></article>`;}
// Single delegated listener supports freshly-rendered cards on every page.
document.addEventListener('click',event=>{const wish=event.target.closest('[data-wish]');if(wish){toggleWish(wish.dataset.wish);return;}const add=event.target.closest('[data-add]');if(add){addQuick(add.dataset.add);return;}});
document.addEventListener('DOMContentLoaded',()=>{
 updateCounts();
 $('#mobileToggle')?.addEventListener('click',()=>{const nav=$('#mainNav');const open=nav.classList.toggle('open');$('#mobileToggle').setAttribute('aria-expanded',String(open));$('#mobileToggle').setAttribute('aria-label',open?'Close menu':'Open menu');});
 $('#mainNav')?.addEventListener('click',event=>{const link=event.target.closest('a');if(!link)return;$('#mainNav').classList.remove('open');$('#mobileToggle')?.setAttribute('aria-expanded','false');const label=link.dataset.nav;if(label==='sneakers'||label==='clothing'||label==='accessories'||label==='new arrivals'){if(location.pathname.endsWith('index.html')||location.pathname.endsWith('/')){event.preventDefault();if(label==='new arrivals')location.hash='shop?sort=newest';else location.hash='shop?category='+encodeURIComponent(label==='sneakers'?'Sneakers':label==='accessories'?'Accessories':'Clothing');window.dispatchEvent(new Event('hashchange'));$('#shop')?.scrollIntoView({behavior:'smooth'});}else{link.href='index.html#shop?'+(label==='new arrivals'?'sort=newest':'category='+encodeURIComponent(label==='sneakers'?'Sneakers':label==='accessories'?'Accessories':'Clothing'));}}});
 $('#searchToggle')?.addEventListener('click',()=>{const panel=$('#searchPanel');panel.hidden=!panel.hidden;if(!panel.hidden)$('#headerSearch').focus();});
 $('#headerSearchForm')?.addEventListener('submit',event=>{event.preventDefault();const term=$('#headerSearch').value.trim();location.href='index.html#shop?query='+encodeURIComponent(term);if(location.hash.startsWith('#shop'))window.dispatchEvent(new Event('hashchange'));});
 $('#newsletterForm')?.addEventListener('submit',event=>{event.preventDefault();const input=$('#newsletterEmail'),msg=$('#newsletterMessage');const good=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());msg.classList.toggle('error',!good);msg.textContent=good?'You’re in! This is a demo signup, no email was sent.':'Please enter a valid email address.';if(good)input.value='';});
});
