
/* ================== DATA ================== */
let PRODUCTS = [
  {id:1,name:"Maracujá com Leite",cat:"frutas",price:15.90,old:null,img:"prod-maracuja.png",desc:"Creme cremoso de maracujá com leite condensado, equilíbrio perfeito entre doce e azedinho.",stock:42,rating:5,tag:"Mais vendido"},
  {id:2,name:"Ninho com Brigadeiro",cat:"classicos",price:15.90,old:18.90,img:"prod-ninho.png",desc:"O clássico leite Ninho combinado com pedaços de brigadeiro cremoso.",stock:8,rating:5,tag:"Promoção"},
  {id:3,name:"Churros com Doce de Leite",cat:"classicos",price:15.90,old:null,img:"prod-churros.png",desc:"Sabor churros com canela e um recheio irresistível de doce de leite.",stock:25,rating:4,tag:null},
  {id:4,name:"Zero ao Leite com Avelãs",cat:"nozes",price:17.90,old:null,img:"prod-avela.png",desc:"Creme zero ao leite com avelãs crocantes, leve e saboroso.",stock:15,rating:5,tag:"Novo"},
  {id:5,name:"Chocolate Belga",cat:"chocolate",price:16.90,old:null,img:"hero-chocolate.png",desc:"Chocolate belga intenso com uma textura aveludada incomparável.",stock:30,rating:5,tag:"Mais vendido"},
  {id:6,name:"Pistache Cremoso",cat:"nozes",price:19.90,old:22.90,img:"prod-pistache.png",desc:"Creme sofisticado de pistache com pedaços crocantes por cima.",stock:5,rating:5,tag:"Premium"},
];
const CATEGORIES = [
  {id:"todos",name:"Todos",emoji:"🍮",count:PRODUCTS.length},
  {id:"chocolate",name:"Chocolate",emoji:"🍫",count:1},
  {id:"frutas",name:"Frutas",emoji:"🍇",count:1},
  {id:"classicos",name:"Clássicos",emoji:"🥛",count:2},
  {id:"nozes",name:"Nozes",emoji:"🌰",count:2},
];
const REVIEWS = [
  {name:"Mariana Souza",text:"Simplesmente divino! O creme de pistache é surreal, virei cliente fiel da Creme Gurmer.",rating:5},
  {name:"Carlos Eduardo",text:"Entrega super rápida e o sabor é impecável. Recomendo o de churros com doce de leite!",rating:5},
  {name:"Fernanda Lima",text:"Textura aveludada, dá pra sentir que é feito com carinho. Virou tradição em casa.",rating:4},
];
const FAQS = [
  {q:"Qual o prazo de entrega?",a:"Entregamos em até 24h para capitais e 48h para o interior, dependendo da região."},
  {q:"Os produtos precisam ser refrigerados?",a:"Sim, todos os nossos cremes devem ser mantidos refrigerados e consumidos em até 5 dias após o recebimento."},
  {q:"Vocês oferecem opções sem açúcar?",a:"Sim! Temos a linha Zero ao Leite, ideal para quem busca opções com menos açúcar."},
  {q:"Como funciona a troca ou devolução?",a:"Por serem produtos perecíveis, trocas só são aceitas em caso de avarias no transporte, mediante fotos em até 24h."},
];
let COUPONS = {"GURMER10":10,"BEMVINDO15":15};

/* ================== STATE (localStorage) ================== */
const state = {
  cart: JSON.parse(localStorage.getItem('cg_cart')||'[]'),
  favs: JSON.parse(localStorage.getItem('cg_favs')||'[]'),
  user: JSON.parse(localStorage.getItem('cg_user')||'null'),
  coupon: null,
};
function persist(){
  localStorage.setItem('cg_cart', JSON.stringify(state.cart));
  localStorage.setItem('cg_favs', JSON.stringify(state.favs));
  localStorage.setItem('cg_user', JSON.stringify(state.user));
}

/* ================== LOADING SCREEN ================== */
window.addEventListener('load',()=>{
  setTimeout(()=>{document.getElementById('loading-screen').classList.add('hidden');initApp();},900);
});

/* ================== TOAST ================== */
function toast(msg,icon='✅'){
  const wrap=document.getElementById('toastWrap');
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML=`<span>${icon}</span><span>${msg}</span>`;
  wrap.appendChild(t);
  setTimeout(()=>t.remove(),3000);
}

/* ================== RIPPLE ================== */
document.addEventListener('click',(e)=>{
  const btn=e.target.closest('.btn');
  if(!btn) return;
  const rect=btn.getBoundingClientRect();
  const ripple=document.createElement('span');
  ripple.className='ripple';
  const size=Math.max(rect.width,rect.height);
  ripple.style.width=ripple.style.height=size+'px';
  ripple.style.left=(e.clientX-rect.left-size/2)+'px';
  ripple.style.top=(e.clientY-rect.top-size/2)+'px';
  btn.appendChild(ripple);
  setTimeout(()=>ripple.remove(),650);
});

/* ================== PARTICLES ================== */
function initParticles(){
  const container=document.getElementById('particles');
  for(let i=0;i<28;i++){
    const p=document.createElement('div');
    p.className='particle';
    const size=Math.random()*4+2;
    p.style.width=p.style.height=size+'px';
    p.style.left=Math.random()*100+'%';
    p.style.bottom='-20px';
    p.style.animationDuration=(Math.random()*6+6)+'s';
    p.style.animationDelay=(Math.random()*6)+'s';
    container.appendChild(p);
  }
}

/* ================== SCROLL REVEAL ================== */
function initReveal(){
  const els=document.querySelectorAll('.reveal');
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){en.target.classList.add('in'); obs.unobserve(en.target);} });
  },{threshold:0.15});
  els.forEach(el=>obs.observe(el));
}

/* ================== PARALLAX (subtle, mouse) ================== */
document.addEventListener('mousemove',(e)=>{
  const stage=document.querySelector('.product-img-wrap');
  if(!stage) return;
  const x=(e.clientX/window.innerWidth-0.5)*14;
  const y=(e.clientY/window.innerHeight-0.5)*14;
  stage.style.transform=`translate(${x}px,${y}px)`;
});

/* ================== HEADER SCROLL SHADOW / NAV ACTIVE ================== */
window.addEventListener('scroll',()=>{
  const sections=document.querySelectorAll('main section, .hero');
  let current='home';
  sections.forEach(sec=>{ if(scrollY>=sec.offsetTop-160) current=sec.id; });
  document.querySelectorAll('.main-nav a').forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href')==='#'+current);
  });
});

function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
  document.getElementById('mainNav').classList.remove('mobile-open');
}
document.getElementById('burgerBtn').addEventListener('click',()=>{
  document.getElementById('mainNav').classList.toggle('mobile-open');
});

/* ================== RENDER CATEGORIES ================== */
function renderCategories(activeCat='todos'){
  const grid=document.getElementById('catGrid');
  grid.innerHTML=CATEGORIES.map(c=>`
    <div class="cat-card reveal in ${c.id===activeCat?'active':''}" onclick="filterByCategory('${c.id}')">
      <div class="emoji">${c.emoji}</div>
      <h4>${c.name}</h4>
      <span>${c.count} sabor${c.count>1?'es':''}</span>
    </div>`).join('');
}

/* ================== RENDER FILTERS ================== */
let currentFilter='todos';
function renderFilters(){
  const bar=document.getElementById('filtersBar');
  bar.innerHTML=CATEGORIES.map(c=>`<button class="chip ${currentFilter===c.id?'active':''}" onclick="filterByCategory('${c.id}')">${c.emoji} ${c.name}</button>`).join('');
}
function filterByCategory(cat){
  currentFilter=cat;
  renderFilters();
  renderCategories(cat);
  renderProducts();
  document.getElementById('sabores').scrollIntoView({behavior:'smooth'});
}

/* ================== RENDER PRODUCTS ================== */
function starString(n){ return '★'.repeat(n)+'☆'.repeat(5-n); }
function renderProducts(){
  const track=document.getElementById('prodCarousel');
  const list = currentFilter==='todos' ? PRODUCTS : PRODUCTS.filter(p=>p.cat===currentFilter);
  track.innerHTML = list.map(p=>productCardHTML(p)).join('');
}
function productCardHTML(p){
  const isFav=state.favs.includes(p.id);
  return `
  <div class="card reveal in">
    <div class="card-img">
      ${p.tag?`<span class="card-tag">${p.tag}</span>`:''}
      <button class="fav-btn ${isFav?'active':''}" onclick="toggleFav(${p.id},this)">
        <svg viewBox="0 0 24 24" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <img src="${p.img}" alt="${p.name}" loading="lazy" onclick="openDetail(${p.id})">
    </div>
    <div class="card-body">
      <div class="card-stars">${starString(p.rating)}</div>
      <h4 onclick="openDetail(${p.id})">${p.name}</h4>
      <div class="desc">${p.desc.slice(0,48)}...</div>
      <div class="card-foot">
        <div class="price">${p.old?`<small>R$ ${p.old.toFixed(2)}</small>`:''}R$ ${p.price.toFixed(2)}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}
function scrollCarousel(dir){
  document.getElementById('prodCarousel').scrollBy({left:dir*280,behavior:'smooth'});
}

/* ================== FAVORITES ================== */
function toggleFav(id,btn){
  const idx=state.favs.indexOf(id);
  if(idx>-1){ state.favs.splice(idx,1); if(btn)btn.classList.remove('active'); toast('Removido dos favoritos','💔'); }
  else{ state.favs.push(id); if(btn)btn.classList.add('active'); toast('Adicionado aos favoritos','❤️'); }
  persist(); updateCounts(); renderFavDrawer();
}
function renderFavDrawer(){
  const body=document.getElementById('favBody');
  if(state.favs.length===0){ body.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">Nenhum favorito ainda.</p>'; return; }
  body.innerHTML = state.favs.map(id=>{
    const p=PRODUCTS.find(x=>x.id===id);
    return `<div class="cart-item"><img src="${p.img}"><div class="info"><h5>${p.name}</h5><div class="price">R$ ${p.price.toFixed(2)}</div>
      <button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="addToCart(${p.id})">Adicionar</button></div></div>`;
  }).join('');
}

/* ================== CART ================== */
function addToCart(id){
  const item=state.cart.find(i=>i.id===id);
  if(item) item.qty++;
  else state.cart.push({id,qty:1});
  persist(); updateCounts(); renderCartDrawer();
  toast('Produto adicionado ao carrinho','🛒');
}
function changeQty(id,delta){
  const item=state.cart.find(i=>i.id===id);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) state.cart=state.cart.filter(i=>i.id!==id);
  persist(); updateCounts(); renderCartDrawer();
}
function removeFromCart(id){
  state.cart=state.cart.filter(i=>i.id!==id);
  persist(); updateCounts(); renderCartDrawer();
}
function cartTotal(){
  return state.cart.reduce((sum,i)=>{ const p=PRODUCTS.find(x=>x.id===i.id); return sum+p.price*i.qty; },0);
}
function renderCartDrawer(){
  const body=document.getElementById('cartBody');
  const foot=document.getElementById('cartFoot');
  if(state.cart.length===0){
    body.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">Seu carrinho está vazio.</p>';
    foot.innerHTML='';
    return;
  }
  body.innerHTML = state.cart.map(i=>{
    const p=PRODUCTS.find(x=>x.id===i.id);
    return `<div class="cart-item">
      <img src="${p.img}">
      <div class="info">
        <h5>${p.name}</h5>
        <div class="price">R$ ${(p.price*i.qty).toFixed(2)}</div>
        <div class="qty-ctrl">
          <button onclick="changeQty(${p.id},-1)">-</button><span>${i.qty}</span><button onclick="changeQty(${p.id},1)">+</button>
        </div>
        <span class="remove-x" onclick="removeFromCart(${p.id})">Remover</span>
      </div>
    </div>`;
  }).join('');
  const total=cartTotal();
  const discount = state.coupon ? total*(state.coupon/100) : 0;
  foot.innerHTML=`
    <div class="cart-summary-row"><span>Subtotal</span><span>R$ ${total.toFixed(2)}</span></div>
    ${state.coupon?`<div class="cart-summary-row"><span>Desconto (${state.coupon}%)</span><span>-R$ ${discount.toFixed(2)}</span></div>`:''}
    <div class="cart-summary-row total"><span>Total</span><span>R$ ${(total-discount).toFixed(2)}</span></div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:14px;" onclick="openCheckout()">Finalizar Compra</button>`;
}
function updateCounts(){
  document.getElementById('cartCount').textContent = state.cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('favCount').textContent = state.favs.length;
}

/* ================== DRAWERS / OVERLAY ================== */
function openCart(){ closeModals(); document.getElementById('overlay').classList.add('show'); document.getElementById('cartDrawer').classList.add('show'); renderCartDrawer(); }
function openFavDrawer(){ closeModals(); document.getElementById('overlay').classList.add('show'); document.getElementById('favDrawer').classList.add('show'); renderFavDrawer(); }
function closeDrawers(){
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('cartDrawer').classList.remove('show');
  document.getElementById('favDrawer').classList.remove('show');
}
document.getElementById('overlay').addEventListener('click',()=>{closeDrawers();closeModals();});
document.getElementById('cartBtn').addEventListener('click',openCart);
document.getElementById('favBtn').addEventListener('click',openFavDrawer);

/* ================== MODALS ================== */
function openModal(id){ document.getElementById('overlay').classList.add('show'); document.getElementById(id).classList.add('show'); }
function closeModals(){
  document.querySelectorAll('.modal').forEach(m=>m.classList.remove('show'));
  if(!document.getElementById('cartDrawer').classList.contains('show') && !document.getElementById('favDrawer').classList.contains('show')){
    document.getElementById('overlay').classList.remove('show');
  }
}
document.getElementById('searchBtn').addEventListener('click',()=>{ openModal('searchModal'); document.getElementById('searchInput').focus(); renderSearch(''); });
document.getElementById('userBtn').addEventListener('click',()=>{ state.user? openProfile() : openAuthModal(); });

/* ---- Search ---- */
function renderSearch(q){
  const results = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));
  document.getElementById('searchResults').innerHTML = results.length? results.map(p=>`
    <div style="display:flex;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer;" onclick="closeModals();openDetail(${p.id})">
      <img src="${p.img}" style="width:50px;height:50px;border-radius:10px;object-fit:cover;">
      <div><b style="font-size:.9rem;">${p.name}</b><div class="price" style="font-size:.85rem;">R$ ${p.price.toFixed(2)}</div></div>
    </div>`).join('') : '<p style="color:var(--text-muted);text-align:center;padding:20px 0;">Nenhum sabor encontrado.</p>';
}
document.getElementById('searchInput').addEventListener('input',e=>renderSearch(e.target.value));

/* ---- Auth ---- */
function openAuthModal(tab='login'){ openModal('authModal'); switchAuthTab(tab); }
function switchAuthTab(tab){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.getElementById('loginTab').classList.toggle('active',tab==='login');
  document.getElementById('registerTab').classList.toggle('active',tab==='register');
}
function doLogin(e){
  e.preventDefault();
  const email=e.target.querySelector('input[type=email]').value;
  state.user={name:email.split('@')[0],email};
  persist(); closeModals(); toast('Login realizado com sucesso!','👋');
}
function doRegister(e){
  e.preventDefault();
  const name=e.target.querySelector('input[type=text]').value;
  const email=e.target.querySelector('input[type=email]').value;
  state.user={name,email};
  persist(); closeModals(); toast('Cadastro realizado com sucesso!','🎉');
}
function openProfile(){
  openModal('profileModal');
  document.getElementById('profileContent').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;">
      <div class="review-avatar" style="width:60px;height:60px;font-size:1.3rem;">${state.user.name[0].toUpperCase()}</div>
      <div><h4>${state.user.name}</h4><p style="color:var(--text-muted);font-size:.85rem;">${state.user.email}</p></div>
    </div>
    <div class="form-group"><label>Pedidos recentes</label>${ORDERS.length? ORDERS.slice(0,4).map(o=>`<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:.85rem;"><span>#${o.id} - ${o.date}</span><span style="color:var(--gold);">R$ ${o.total}</span></div>`).join('') : '<p style="color:var(--text-muted);font-size:.85rem;">Você ainda não fez nenhum pedido.</p>'}</div>
    <div class="form-group"><label>Favoritos</label><p style="color:var(--text-muted);font-size:.85rem;">${state.favs.length} item(ns) salvos</p></div>
    <button class="btn btn-outline" style="width:100%;justify-content:center;" onclick="doLogout()">Sair da conta</button>`;
}
function doLogout(){ state.user=null; persist(); closeModals(); toast('Você saiu da sua conta','👋'); }

/* ---- Product Detail ---- */
function openDetail(id){
  const p=PRODUCTS.find(x=>x.id===id);
  const related=PRODUCTS.filter(x=>x.cat===p.cat && x.id!==id).slice(0,3);
  document.getElementById('detailContent').innerHTML = `
    <div class="pdetail-grid">
      <div class="pdetail-img"><img src="${p.img}" alt="${p.name}"></div>
      <div>
        ${p.tag?`<span class="card-tag" style="position:static;display:inline-block;margin-bottom:10px;">${p.tag}</span>`:''}
        <h3 style="font-size:1.5rem;margin-bottom:8px;">${p.name}</h3>
        <div class="card-stars" style="margin-bottom:12px;">${starString(p.rating)} <span style="color:var(--text-muted);">(120 avaliações)</span></div>
        <p style="color:var(--text-muted);margin-bottom:16px;line-height:1.7;">${p.desc}</p>
        <div class="price" style="font-size:1.5rem;margin-bottom:6px;">${p.old?`<small>R$ ${p.old.toFixed(2)}</small>`:''}R$ ${p.price.toFixed(2)}</div>
        <p style="font-size:.78rem;color:${p.stock<10?'#e08080':'var(--text-muted)'};margin-bottom:10px;">${p.stock<10?`⚠️ Últimas ${p.stock} unidades!`:`${p.stock} unidades em estoque`}</p>
        <div class="qty-select">
          <button onclick="detailQty(-1)">-</button><span id="detailQtyVal">1</span><button onclick="detailQty(1)">+</button>
        </div>
        <div style="display:flex;gap:12px;">
          <button class="btn btn-primary" onclick="addDetailToCart(${p.id})" style="flex:1;justify-content:center;">Adicionar ao carrinho</button>
          <button class="fav-btn ${state.favs.includes(p.id)?'active':''}" style="position:static;" onclick="toggleFav(${p.id})">
            <svg viewBox="0 0 24 24" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
        </div>
      </div>
    </div>
    <div style="margin-top:34px;">
      <h4 style="margin-bottom:16px;">Produtos relacionados</h4>
      <div class="prod-grid">${related.map(r=>productCardHTML(r)).join('')}</div>
    </div>`;
  openModal('detailModal');
}
let detailQtyVal=1;
function detailQty(d){ detailQtyVal=Math.max(1,detailQtyVal+d); document.getElementById('detailQtyVal').textContent=detailQtyVal; }
function addDetailToCart(id){
  const item=state.cart.find(i=>i.id===id);
  if(item) item.qty+=detailQtyVal; else state.cart.push({id,qty:detailQtyVal});
  detailQtyVal=1; persist(); updateCounts(); closeModals(); toast('Produto adicionado ao carrinho','🛒');
}

/* ---- Checkout ---- */
function openCheckout(){
  if(state.cart.length===0){ toast('Seu carrinho está vazio','⚠️'); return; }
  closeDrawers();
  const total=cartTotal();
  document.getElementById('checkoutContent').innerHTML = `
    <h3 style="margin-bottom:20px;">Finalizar Compra</h3>
    <div class="form-group"><label>Nome completo</label><input type="text" value="${state.user?state.user.name:''}" required></div>
    <div class="form-group"><label>Endereço de entrega</label><input type="text" placeholder="Rua, número, bairro" required></div>
    <div style="display:flex;gap:12px;">
      <div class="form-group" style="flex:1;"><label>CEP</label><input type="text" required></div>
      <div class="form-group" style="flex:1;"><label>Cidade</label><input type="text" required></div>
    </div>
    <div class="form-group"><label>Forma de pagamento</label>
      <select id="payMethod"><option>Pix</option><option>Cartão de Crédito</option><option>Boleto</option></select>
    </div>
    <div class="form-group"><label>Cupom de desconto</label>
      <div style="display:flex;gap:10px;">
        <input type="text" id="couponInput" placeholder="Ex: GURMER10">
        <button type="button" class="btn btn-outline btn-sm" onclick="applyCoupon()">Aplicar</button>
      </div>
    </div>
    <div class="cart-summary-row"><span>Subtotal</span><span>R$ ${total.toFixed(2)}</span></div>
    <div class="cart-summary-row total" id="checkoutTotalRow"><span>Total</span><span>R$ ${total.toFixed(2)}</span></div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:14px;" onclick="confirmOrder()">Confirmar Pedido</button>`;
  openModal('checkoutModal');
}
function applyCoupon(){
  const code=document.getElementById('couponInput').value.trim().toUpperCase();
  if(COUPONS[code]){
    state.coupon=COUPONS[code];
    const total=cartTotal();
    const discount=total*(state.coupon/100);
    document.getElementById('checkoutTotalRow').innerHTML=`<span>Total (cupom ${state.coupon}% aplicado)</span><span>R$ ${(total-discount).toFixed(2)}</span>`;
    toast('Cupom aplicado com sucesso!','🎟️');
  } else { toast('Cupom inválido','❌'); }
}
let ORDERS = JSON.parse(localStorage.getItem('cg_orders')||'[]');
function confirmOrder(){
  const total=cartTotal();
  const discount = state.coupon ? total*(state.coupon/100) : 0;
  const order = {
    id: 'CG'+Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString('pt-BR'),
    items: state.cart.map(i=>({...i, name: PRODUCTS.find(p=>p.id===i.id).name})),
    total: (total-discount).toFixed(2),
    status: 'Confirmado'
  };
  ORDERS.unshift(order);
  localStorage.setItem('cg_orders', JSON.stringify(ORDERS));
  state.cart.forEach(i=>{ const p=PRODUCTS.find(x=>x.id===i.id); if(p) p.stock=Math.max(0,p.stock-i.qty); });
  closeModals();
  state.cart=[]; state.coupon=null; persist(); updateCounts(); renderProducts();
  toast('Pedido confirmado! Obrigado pela compra 🎉','✅');
}

/* ================== NEWSLETTER / CONTACT ================== */
function submitNewsletter(e){ e.preventDefault(); toast('Inscrição realizada! Confira seu e-mail 🎁','📩'); e.target.reset(); }
function submitContact(e){ e.preventDefault(); toast('Mensagem enviada! Retornaremos em breve.','✉️'); e.target.reset(); }

/* ================== REVIEWS ================== */
function renderReviews(){
  document.getElementById('reviewGrid').innerHTML = REVIEWS.map(r=>`
    <div class="review-card reveal in">
      <div class="review-stars">${starString(r.rating)}</div>
      <p style="color:var(--text-muted);font-size:.9rem;line-height:1.6;">"${r.text}"</p>
      <div class="review-user"><div class="review-avatar">${r.name[0]}</div><div><b style="font-size:.9rem;">${r.name}</b><div style="font-size:.72rem;color:var(--text-muted);">Cliente verificado</div></div></div>
    </div>`).join('');
}

/* ================== FAQ ================== */
function renderFAQ(){
  document.getElementById('faqList').innerHTML = FAQS.map((f,i)=>`
    <div class="faq-item reveal in" onclick="this.classList.toggle('open')">
      <div class="faq-q">${f.q}<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></div>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
}

/* ================== ADMIN PANEL ================== */
const ADMIN_PASSWORD = 'gurmer2026';
let adminUnlocked = sessionStorage.getItem('cg_admin_ok')==='1';
document.getElementById('adminNavLink').addEventListener('click',(e)=>{
  e.preventDefault();
  if(adminUnlocked){ openAdmin(); }
  else { document.getElementById('adminPassError').style.display='none'; document.getElementById('adminPassInput').value=''; openModal('adminLoginModal'); }
});
function checkAdminPassword(e){
  e.preventDefault();
  const val = document.getElementById('adminPassInput').value;
  if(val === ADMIN_PASSWORD){
    adminUnlocked = true;
    sessionStorage.setItem('cg_admin_ok','1');
    closeModals();
    openAdmin();
    toast('Acesso liberado! Bem-vindo ao painel.','🔓');
  } else {
    document.getElementById('adminPassError').style.display='block';
  }
}
function openAdmin(){
  document.getElementById('adminShell').classList.add('show');
  document.getElementById('siteMain').style.display='none';
  document.getElementById('siteFooter').style.display='none';
  document.querySelector('header').style.display='none';
  showAdminTab('dash');
  window.scrollTo(0,0);
}
function closeAdmin(){
  document.getElementById('adminShell').classList.remove('show');
  document.getElementById('siteMain').style.display='';
  document.getElementById('siteFooter').style.display='';
  document.querySelector('header').style.display='';
}
function adminLogout(){
  adminUnlocked = false;
  sessionStorage.removeItem('cg_admin_ok');
  closeAdmin();
  toast('Sessão do admin encerrada.','🔒');
}
function showAdminTab(tab){
  document.querySelectorAll('.admin-link').forEach(l=>l.classList.remove('active'));
  event && event.target.classList.add('active');
  const main=document.getElementById('adminMain');
  if(tab==='dash'){
    const totalStock=PRODUCTS.reduce((s,p)=>s+p.stock,0);
    main.innerHTML=`
      <h2 style="margin-bottom:24px;">Dashboard</h2>
      <div class="admin-cards">
        <div class="admin-card"><b>R$ 12.480</b>Faturamento (mês)</div>
        <div class="admin-card"><b>342</b>Pedidos realizados</div>
        <div class="admin-card"><b>${totalStock}</b>Unidades em estoque</div>
        <div class="admin-card"><b>${PRODUCTS.length}</b>Sabores ativos</div>
      </div>
      <h4 style="margin-bottom:6px;">Vendas por sabor (últimos 30 dias)</h4>
      <div class="bar-chart">
        ${PRODUCTS.map(p=>`<div class="bar" style="height:${20+p.stock*3}px;"><span>${p.name.split(' ')[0]}</span></div>`).join('')}
      </div>`;
  } else if(tab==='estoque'){
    main.innerHTML=`<h2 style="margin-bottom:24px;">Controle de Estoque</h2>
      <table class="admin-table"><thead><tr><th>Produto</th><th>Estoque</th><th>Nível</th><th>Status</th></tr></thead><tbody>
      ${PRODUCTS.map(p=>`<tr><td>${p.name}</td><td>${p.stock} un.</td>
        <td><div class="stock-bar"><div class="stock-fill" style="width:${Math.min(p.stock*2,100)}%;"></div></div></td>
        <td>${p.stock<10?'⚠️ Baixo':'✅ OK'}</td></tr>`).join('')}
      </tbody></table>`;
  } else if(tab==='produtos'){
    main.innerHTML=`<h2 style="margin-bottom:24px;">Produtos / Cardápio</h2>
      <table class="admin-table"><thead><tr><th>Imagem</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Promo</th><th>Estoque</th><th>Tag</th><th>Ações</th></tr></thead><tbody id="adminProdTableBody">
      ${PRODUCTS.map(p=>adminProdRow(p)).join('')}
      </tbody></table>

      <h4 style="margin:30px 0 14px;">🍮 Adicionar novo sabor ao cardápio</h4>
      <div class="admin-card" style="max-width:640px;">
        <div style="display:flex;gap:20px;flex-wrap:wrap;">
          <div style="flex-shrink:0;">
            <div id="newProdPreview" style="width:100px;height:100px;border-radius:14px;background:rgba(255,255,255,.05);border:1px dashed var(--glass-border);display:flex;align-items:center;justify-content:center;overflow:hidden;color:var(--text-muted);font-size:.7rem;text-align:center;">Sem foto</div>
            <input type="file" id="newProdImgFile" accept="image/*" onchange="previewProdImg(this,'newProdPreview')" style="margin-top:8px;font-size:.72rem;color:var(--text-muted);max-width:100px;">
          </div>
          <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:10px;">
            <input id="newProdName" placeholder="Nome do sabor" style="padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
            <div style="display:flex;gap:10px;">
              <select id="newProdCat" style="flex:1;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
                ${CATEGORIES.filter(c=>c.id!=='todos').map(c=>`<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('')}
              </select>
              <select id="newProdTag" style="flex:1;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
                <option value="">Sem tag</option><option value="Novo">Novo</option><option value="Mais vendido">Mais vendido</option><option value="Promoção">Promoção</option><option value="Premium">Premium</option>
              </select>
            </div>
            <textarea id="newProdDesc" placeholder="Descrição do sabor" rows="2" style="padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;resize:vertical;"></textarea>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <input id="newProdPrice" type="number" step="0.10" placeholder="Preço R$" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
              <input id="newProdOldPrice" type="number" step="0.10" placeholder="Preço antigo (opcional)" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
              <input id="newProdStock" type="number" placeholder="Estoque" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
            </div>
            <button class="btn btn-primary btn-sm" style="align-self:flex-start;" onclick="adminAddProduct()">➕ Adicionar ao cardápio</button>
          </div>
        </div>
      </div>`;
  } else if(tab==='cupons'){
    main.innerHTML=`<h2 style="margin-bottom:24px;">Cupons</h2>
      <div style="display:flex;gap:10px;margin-bottom:20px;max-width:420px;">
        <input id="newCouponCode" placeholder="Código (ex: NATAL20)" style="flex:1;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
        <input id="newCouponValue" type="number" placeholder="%" style="width:80px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
        <button class="btn btn-primary btn-sm" onclick="adminAddCoupon()">Criar</button>
      </div>
      <table class="admin-table"><thead><tr><th>Código</th><th>Desconto</th><th>Status</th></tr></thead><tbody id="couponTableBody">
      ${Object.entries(COUPONS).map(([k,v])=>`<tr><td>${k}</td><td>${v}%</td><td>✅ Ativo</td></tr>`).join('')}
      </tbody></table>`;
  } else if(tab==='vendas'){
    main.innerHTML=`<h2 style="margin-bottom:24px;">Relatório de Vendas</h2>
      <div class="admin-cards">
        <div class="admin-card"><b>R$ 39,80</b>Ticket médio</div>
        <div class="admin-card"><b>4.8★</b>Satisfação</div>
        <div class="admin-card"><b>18%</b>Taxa de recompra</div>
        <div class="admin-card"><b>${ORDERS.length}</b>Pedidos totais</div>
      </div>
      <p style="color:var(--text-muted);">Relatórios detalhados de vendas por período, sabor e região disponíveis para exportação.</p>`;
  } else if(tab==='pedidos'){
    main.innerHTML=`<h2 style="margin-bottom:24px;">Pedidos</h2>
      ${ORDERS.length? `<table class="admin-table"><thead><tr><th>Pedido</th><th>Data</th><th>Itens</th><th>Total</th><th>Status</th></tr></thead><tbody>
      ${ORDERS.map(o=>`<tr><td>#${o.id}</td><td>${o.date}</td><td>${o.items.map(i=>i.name+' x'+i.qty).join(', ')}</td><td>R$ ${o.total}</td><td>✅ ${o.status}</td></tr>`).join('')}
      </tbody></table>` : '<p style="color:var(--text-muted);">Nenhum pedido registrado ainda.</p>'}`;
  }
}

/* ================== ADMIN CRUD ================== */
function adminProdRow(p){
  return `<tr>
    <td><img src="${p.img}" style="width:44px;height:44px;border-radius:8px;object-fit:cover;"></td>
    <td>${p.name}</td>
    <td>${p.cat}</td>
    <td>R$ ${p.price.toFixed(2)}</td>
    <td>${p.old?`R$ ${p.old.toFixed(2)}`:'-'}</td>
    <td>${p.stock} un.</td>
    <td>${p.tag||'-'}</td>
    <td style="white-space:nowrap;">
      <button class="btn btn-sm btn-outline" onclick="openAdminEditProduct(${p.id})">Editar</button>
      <button class="btn btn-sm btn-outline" style="color:#e08080;" onclick="adminRemoveProduct(${p.id})">Remover</button>
    </td>
  </tr>`;
}
function previewProdImg(input,targetId){
  const file=input.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=(e)=>{ document.getElementById(targetId).innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;">`; document.getElementById(targetId).dataset.img = e.target.result; };
  reader.readAsDataURL(file);
}
function openAdminEditProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('detailContent').innerHTML = `
    <h3 style="margin-bottom:20px;">✏️ Editar sabor</h3>
    <div style="display:flex;gap:20px;flex-wrap:wrap;">
      <div style="flex-shrink:0;">
        <div id="editProdPreview" style="width:100px;height:100px;border-radius:14px;overflow:hidden;border:1px solid var(--glass-border);"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;"></div>
        <input type="file" accept="image/*" onchange="previewProdImg(this,'editProdPreview')" style="margin-top:8px;font-size:.72rem;color:var(--text-muted);max-width:100px;">
      </div>
      <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:10px;">
        <input id="editProdName" value="${p.name}" style="padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
        <div style="display:flex;gap:10px;">
          <select id="editProdCat" style="flex:1;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
            ${CATEGORIES.filter(c=>c.id!=='todos').map(c=>`<option value="${c.id}" ${c.id===p.cat?'selected':''}>${c.emoji} ${c.name}</option>`).join('')}
          </select>
          <select id="editProdTag" style="flex:1;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
            ${['','Novo','Mais vendido','Promoção','Premium'].map(t=>`<option value="${t}" ${p.tag===t?'selected':''}>${t||'Sem tag'}</option>`).join('')}
          </select>
        </div>
        <textarea id="editProdDesc" rows="2" style="padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;resize:vertical;">${p.desc}</textarea>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <input id="editProdPrice" type="number" step="0.10" value="${p.price}" placeholder="Preço" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
          <input id="editProdOldPrice" type="number" step="0.10" value="${p.old||''}" placeholder="Preço antigo" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
          <input id="editProdStock" type="number" value="${p.stock}" placeholder="Estoque" style="flex:1;min-width:90px;padding:12px 16px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(255,255,255,.05);color:var(--cream);outline:none;">
        </div>
        <button class="btn btn-primary btn-sm" style="align-self:flex-start;" onclick="saveAdminEditProduct(${p.id})">💾 Salvar alterações</button>
      </div>
    </div>`;
  openModal('detailModal');
}
function saveAdminEditProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  p.name=document.getElementById('editProdName').value.trim()||p.name;
  p.cat=document.getElementById('editProdCat').value;
  p.tag=document.getElementById('editProdTag').value||null;
  p.desc=document.getElementById('editProdDesc').value.trim()||p.desc;
  p.price=parseFloat(document.getElementById('editProdPrice').value)||p.price;
  const oldVal=parseFloat(document.getElementById('editProdOldPrice').value);
  p.old = oldVal? oldVal : null;
  p.stock=parseInt(document.getElementById('editProdStock').value)??p.stock;
  const previewImg=document.querySelector('#editProdPreview img');
  if(previewImg && previewImg.src.startsWith('data:')) p.img=previewImg.src;
  closeModals();
  toast('Sabor atualizado com sucesso!','💾');
  renderProducts(); renderCategories(currentFilter);
  showAdminTab('produtos');
}
function adminAddCoupon(){
  const code=document.getElementById('newCouponCode').value.trim().toUpperCase();
  const val=parseFloat(document.getElementById('newCouponValue').value);
  if(!code||!val){ toast('Preencha código e valor do cupom','⚠️'); return; }
  COUPONS[code]=val;
  toast('Cupom criado com sucesso!','🎟️');
  showAdminTab('cupons');
}
function adminAddProduct(){
  const name=document.getElementById('newProdName').value.trim();
  const cat=document.getElementById('newProdCat').value;
  const tag=document.getElementById('newProdTag').value||null;
  const desc=document.getElementById('newProdDesc').value.trim()||'Novo sabor exclusivo da Creme Gurmer.';
  const price=parseFloat(document.getElementById('newProdPrice').value);
  const oldVal=parseFloat(document.getElementById('newProdOldPrice').value);
  const stock=parseInt(document.getElementById('newProdStock').value)||10;
  const preview=document.getElementById('newProdPreview');
  const img = preview && preview.dataset.img ? preview.dataset.img : 'hero-chocolate.png';
  if(!name||!price){ toast('Preencha nome e preço do sabor','⚠️'); return; }
  const id = Math.max(...PRODUCTS.map(p=>p.id))+1;
  PRODUCTS.push({id,name,cat,price,old:oldVal||null,img,desc,stock,rating:5,tag});
  const catObj=CATEGORIES.find(c=>c.id===cat); if(catObj) catObj.count++;
  toast('Sabor adicionado ao cardápio com sucesso!','🍮');
  renderProducts(); renderCategories(currentFilter); renderFilters();
  showAdminTab('produtos');
}
function adminRemoveProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(p){ const catObj=CATEGORIES.find(c=>c.id===p.cat); if(catObj) catObj.count=Math.max(0,catObj.count-1); }
  PRODUCTS = PRODUCTS.filter(p=>p.id!==id);
  toast('Sabor removido do cardápio.','🗑️');
  renderProducts(); renderCategories(currentFilter); renderFilters();
  showAdminTab('produtos');
}

/* ================== INIT ================== */
function initApp(){
  initParticles();
  renderCategories();
  renderFilters();
  renderProducts();
  renderReviews();
  renderFAQ();
  updateCounts();
  initReveal();
}
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape'){closeModals();closeDrawers();} });
