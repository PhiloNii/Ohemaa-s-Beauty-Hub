 const WA_NUMBER = "2330535508676"; // ← your WhatsApp number, no + or spaces
const $ = id => document.getElementById(id);
const store = {get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const toast = m => {const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',3200)};
const wa = m => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(m)}`,'_blank');

/* ---------- DATA (admin would manage this via a database) ---------- */
const services = [
 {n:"Makeup",d:"Weddings, birthdays, parties, photoshoots and special occasions.",p:"from GH₵ 250",img:"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=85"},
 {n:"Massage",d:"Relaxing full-body and targeted massage therapy.",p:"from GH₵ 150",img:"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=85"},
 {n:"Nails",d:"Manicure, pedicure, gel, acrylics and custom nail art.",p:"from GH₵ 80",img:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=85"},
 {n:"Fashion",d:"Curated clothing for men, women and children.",p:"Shop below",img:"https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=85"}
];
const products = [
 {id:1,n:"Kente Wrap Dress",cat:"Women",p:320,c:["Gold","Black"],s:["S","M","L","XL"],img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85"},
 {id:2,n:"Satin Evening Gown",cat:"Women",p:450,c:["Rose","Champagne"],s:["S","M","L"],img:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85"},
 {id:3,n:"Embroidered Kaftan",cat:"Men",p:280,c:["Cream","Black"],s:["M","L","XL","XXL"],img:"https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?auto=format&fit=crop&w=700&q=85"},
 {id:4,n:"Classic Two-Piece Suit",cat:"Men",p:600,c:["Black","Navy"],s:["M","L","XL"],img:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=85"},
 {id:5,n:"Kids Party Dress",cat:"Children",p:150,c:["Pink","Gold"],s:["2-3y","4-5y","6-7y"],img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=85"},
 {id:6,n:"Boys Smart Set",cat:"Children",p:130,c:["Cream","Blue"],s:["2-3y","4-5y","6-7y"],img:"https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=85"}
];
const grad = h => `linear-gradient(135deg,hsl(${h},35%,55%),hsl(${h+30},45%,80%))`;

/* ---------- RENDER ---------- */
$('svcGrid').innerHTML = services.map(s=>`<div class="card service-card reveal"><img src="${s.img}" alt="${s.n} service"><h3>${s.n}</h3><p>${s.d}</p><p class="price">${s.p}</p></div>`).join('');
$('bService').innerHTML = services.slice(0,3).map(s=>`<option>${s.n}</option>`).join('');
const gallery = [
 {t:"Bridal makeup",img:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85"},
 {t:"Fashion",img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85"},
 {t:"Nail art",img:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=85"},
 {t:"Our studio",img:"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=85"},
 {t:"Party glam",img:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85"},
 {t:"Kids wear",img:"https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=85"},
 {t:"Massage room",img:"https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=85"},
 {t:"Gel nails",img:"https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=85"}
];
$('gal').innerHTML = gallery.map(g=>`<div style="background-image:url('${g.img}')"><span>${g.t}</span></div>`).join('');

let cat="All";
$('tabs').innerHTML = ["All","Women","Men","Children"].map(c=>`<button class="${c==cat?'on':''}" onclick="setCat('${c}')">${c}</button>`).join('');
function setCat(c){cat=c;[...$('tabs').children].forEach(b=>b.classList.toggle('on',b.textContent==c));renderProducts()}
function renderProducts(){
 $('products').innerHTML = products.filter(p=>cat=="All"||p.cat==cat).map(p=>`
 <div class="card"><div class="pimg" style="background-image:url('${p.img}')"></div>
 <h3>${p.n}</h3><p class="price">GH₵ ${p.p}</p>
 <div class="sel"><select id="s${p.id}">${p.s.map(x=>`<option>${x}</option>`).join('')}</select>
 <select id="c${p.id}">${p.c.map(x=>`<option>${x}</option>`).join('')}</select></div>
 <button class="btn" style="width:100%" onclick="addCart(${p.id})">Add to Cart</button></div>`).join('');
}
renderProducts();

/* ---------- CART ---------- */
let cart = store.get('cart',[]);
function addCart(id){
 const p=products.find(x=>x.id==id), size=$('s'+id).value, color=$('c'+id).value;
 const ex=cart.find(i=>i.id==id&&i.size==size&&i.color==color);
 ex?ex.q++:cart.push({id,n:p.n,p:p.p,size,color,q:1});
 saveCart();toast(p.n+" added to cart");
}
function rm(i){cart.splice(i,1);saveCart()}
function saveCart(){store.set('cart',cart);
 $('cc').textContent=cart.reduce((a,i)=>a+i.q,0);
 $('total').textContent=cart.reduce((a,i)=>a+i.p*i.q,0);
 $('cartLines').innerHTML=cart.length?cart.map((i,k)=>`<div class="line"><span>${i.q}× ${i.n}<br><small>${i.size} · ${i.color}</small></span><span>GH₵ ${i.p*i.q} <button onclick="rm(${k})">✕</button></span></div>`).join(''):'<p style="color:var(--muted)">Your cart is empty.</p>';
}
const toggleCart = ()=>$('drawer').classList.toggle('open');
saveCart();
function details(){
 if(!cart.length){toast("Your cart is empty");return null}
 const n=$('cName').value.trim(),ph=$('cPhone').value.trim(),a=$('cAddr').value.trim();
 if(!n||!ph||!a){toast("Please enter name, phone and delivery address");return null}
 return {n,ph,a};
}
function orderWA(){
 const d=details();if(!d)return;
 const lines=cart.map(i=>`• ${i.q}× ${i.n} (${i.size}, ${i.color}) – GH₵ ${i.p*i.q}`).join('\n');
 wa(`New order\n${lines}\nTotal: GH₵ ${$('total').textContent}\nName: ${d.n}\nPhone: ${d.ph}\nDelivery: ${d.a}`);
}
function pay(){
 const d=details();if(!d)return;
 /* PRODUCTION: create the order on your server, then open Paystack with an
    access code from your backend (supports MoMo + cards in Ghana):
    PaystackPop.setup({key:'pk_live_xxx',email,amount:total*100,currency:'GHS',
      channels:['mobile_money','card'],callback:r=>verifyOnServer(r.reference)}).openIframe()
    Never confirm payment in front-end code alone. */
 toast("Connect Paystack/Hubtel on your backend to enable payments");
}

/* ---------- BOOKING ---------- */
const times=["09:00","10:30","12:00","13:30","15:00","16:30"];
let bookings=store.get('bookings',[]), pick=null;
const today=new Date().toISOString().split('T')[0];
$('bDate').min=today;$('bDate').value=today;
function drawSlots(){
 const d=$('bDate').value,s=$('bService').value;pick=null;
 $('slots').innerHTML=times.map(t=>{const taken=bookings.some(b=>b.date==d&&b.time==t&&b.status!='Cancelled');
  return `<button ${taken?'disabled':''} onclick="pickSlot(this,'${t}')">${t}</button>`}).join('');
}
function pickSlot(el,t){pick=t;[...$('slots').children].forEach(b=>b.classList.remove('on'));el.classList.add('on')}
$('bDate').onchange=drawSlots;$('bService').onchange=drawSlots;drawSlots();
function submitBooking(){
 const b={service:$('bService').value,date:$('bDate').value,time:pick,name:$('bName').value.trim(),phone:$('bPhone').value.trim(),status:'Pending'};
 if(!b.time||!b.name||!b.phone){toast("Please choose a time and enter your name and phone");return}
 bookings.push(b);store.set('bookings',bookings);drawSlots();
 toast(`Request received for ${b.service} on ${b.date} at ${b.time}`);
 wa(`Hello! Booking request:\nService: ${b.service}\nDate: ${b.date} ${b.time}\nName: ${b.name}\nPhone: ${b.phone}`);
}
function enquiry(){
 const n=$('eName').value.trim(),m=$('eMsg').value.trim();
 if(!n||!m){toast("Please fill in your name and message");return}
 wa(`Enquiry from ${n} (${$('eMail').value}):\n${m}`);
}

/* ---------- SCROLL REVEAL ---------- */
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));