const products=[
{id:1,name:'Caiet A4',category:'Caiete',description:'Pentru notițe, exerciții și teme.',price:12.99,emoji:'📓',tag:'POPULAR'},
{id:2,name:'Pix cu gel',category:'Instrumente de scris',description:'Scrie fin și clar.',price:5.99,emoji:'🖊️',tag:'RECOMANDAT'},
{id:3,name:'Ghiozdan',category:'Ghiozdane',description:'Încăpător, cu mai multe compartimente.',price:89.99,emoji:'🎒',tag:'PREFERAT'},
{id:4,name:'Set 24 de carioci',category:'Artă și hobby',description:'Culori variate pentru desene și proiecte.',price:24.99,emoji:'🖍️',tag:'COLORAT'},
{id:5,name:'Jurnal cu lacăt',category:'Caiete',description:'Pentru gânduri și amintiri personale.',price:29.99,emoji:'📔',tag:'NOU'}
];
let cart=[];
const grid=document.getElementById('productGrid'), searchInput=document.getElementById('searchInput'), sortSelect=document.getElementById('sortSelect');
const money=n=>n.toLocaleString('ro-RO',{style:'currency',currency:'RON'});
function renderProducts(){
 let list=products.filter(p=>(activeCategory==='Toate'||p.category===activeCategory)&&(p.name+' '+p.description+' '+p.category).toLowerCase().includes(searchInput.value.toLowerCase()));
 if(sortSelect.value==='low')list.sort((a,b)=>a.price-b.price);
 if(sortSelect.value==='high')list.sort((a,b)=>b.price-a.price);
 if(sortSelect.value==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'ro'));
 grid.innerHTML=list.map(p=>`<article class="product"><div class="product-art"><span class="tag">${p.tag}</span>${p.emoji}</div><div class="product-info"><span class="category-name">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="price-row"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">＋ Adaugă</button></div></div></article>`).join('');
 document.getElementById('emptyState').hidden=list.length>0;
}
let activeCategory='Toate';
document.querySelectorAll('.category').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.category').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.category;renderProducts()}));
searchInput.addEventListener('input',renderProducts);sortSelect.addEventListener('change',renderProducts);
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('produse').scrollIntoView({behavior:'smooth'})});
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=Number(b.dataset.add),found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();toast('Produs adăugat în coș!')});
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById('cartCount').textContent=count;document.getElementById('cartTotal').textContent=money(total);
 const box=document.getElementById('cartItems');
 box.innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-line"><div class="cart-emoji">${p.emoji}</div><div><strong>${p.name}</strong><small>${money(p.price)} / buc.</small><div class="qty"><button data-qty="${p.id}" data-change="-1">−</button>${x.qty}<button data-qty="${p.id}" data-change="1">＋</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(''):'<p class="empty-cart">Coșul tău este gol 🛒<small>Adaugă primul produs!</small></p>';
}
document.getElementById('cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const item=cart.find(x=>x.id===Number(b.dataset.qty));item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);renderCart()});
const drawer=document.getElementById('drawer'),shade=document.getElementById('shade');
function openCart(){drawer.classList.add('show');shade.classList.add('show')}function closeCart(){drawer.classList.remove('show');shade.classList.remove('show')}
document.getElementById('openCart').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;shade.onclick=closeCart;
document.getElementById('checkout').onclick=()=>toast(cart.length?'Comanda demo este pregătită!':'Coșul este gol.');
renderProducts();renderCart();