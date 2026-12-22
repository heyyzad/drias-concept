{
const $=s=>document.querySelector(s);
const CATS=[['new','New In'],['raya','Raya 2027'],['kurung','Kurung'],['kebaya','Kebaya'],['tops','Tops'],['bottoms','Bottoms'],['bags','Bags'],['sale','Sale']];
const rm=n=>'RM'+(n%1?n.toFixed(2):n);
const by=id=>PRODUCTS.find(p=>p.id===id);
const vars=p=>Object.values(p.o).flat();
const live=p=>vars(p).some(v=>v[1]);
const img=(p,n=1)=>`img/${p.id}-${n}.jpg`;
const price=p=>{const a=vars(p).map(v=>v[2]),lo=Math.min(...a);return (Math.max(...a)>lo?'Dari ':'')+rm(lo)};
const inCat=(p,c)=>c==='new'?!p.c.includes('sale'):p.c.includes(c);
// in stock first, sold out last
const pick=c=>PRODUCTS.filter(p=>inCat(p,c)).sort((a,b)=>live(b)-live(a));

const sizes=p=>{
  const m=new Map();
  for(const [s,ok] of vars(p))m.set(s,m.get(s)||ok);
  if(m.size===1&&m.has('Free size'))return '';
  return `<span class="sz">${[...m].map(([s,ok])=>`<i class="${ok?'':'no'}">${s.replace(/ \(.*/,'')}</i>`).join('')}</span>`;
};
const card=p=>`<button type="button" class="card ${live(p)?'':'out'}" data-p="${p.id}"><span class="pic"><img src="${img(p)}" alt="${p.n}" loading="lazy">${p.h?`<img src="${img(p,2)}" alt="" loading="lazy">`:''}${live(p)?'':'<span class="tag">Sold out</span>'}</span><span class="nm">${p.n}</span><span class="pr">${price(p)}</span>${live(p)?sizes(p):''}</button>`;
const grid=(l,c='')=>`<div class="grid ${c}">${l.map(card).join('')}</div>`;

const home=()=>`
<div class="hero" id="hero">${[['warna2','kebaya'],['warna3','kurung'],['warna5','kebaya']].map(([i])=>`<a href="#/raya"><img src="img/${i}-1.jpg" alt="${by(i).n}"></a>`).join('')}</div>
<div class="lead"><h1>Warna Raya 2027</h1><a class="btn" href="#/raya">Shop Raya 2027</a></div>
<section><div class="head"><h2>Baru untuk Raya</h2><a href="#/raya">Lihat semua</a></div>${grid(pick('raya'))}</section>
<section class="cats">${[['kurung','Kurung','warna1'],['kebaya','Kebaya','warna4'],['tops','Tops','casual4'],['bottoms','Bottoms','pants7'],['bags','Bags','handbags3']].map(([c,n,i])=>`<a href="#/${c}"><span class="pic"><img src="img/${i}-1.jpg" alt="" loading="lazy"></span><b>${n}</b></a>`).join('')}</section>
<section class="split"><span class="pic big"><img src="img/casual5-1.jpg" alt="Iris Blouse dengan wide leg pants" loading="lazy"></span><div class="side"><h2>Casual untuk hari biasa</h2><p>Blouse dan pants yang senang dipadankan, untuk office atau weekend.</p>${grid([by('casual4'),by('pants2')])}<a class="btn dark" href="#/tops">Shop casual</a></div></section>
<section><div class="head"><h2>Lebaran 2026, last pieces RM85</h2><a href="#/sale">Lihat semua</a></div>${grid(['koleksi5','koleksi6','koleksi9','koleksi4'].map(by),'sq')}</section>
<section class="studio"><div class="txt"><h2>Nak try dulu? Datang studio.</h2><p>D-20-01 Jalan Atmosphere 6, Pusat Perniagaan The Atmosphere, Seri Kembangan, Selangor.</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Jalan+Atmosphere+6+Seri+Kembangan">Buka peta</a></div><span class="pic"><img src="img/pants2-1.jpg" alt="Studio D'Rias" loading="lazy"></span></section>`;

const list=(title,l,sub)=>`<section class="list"><div class="head"><h1>${title}</h1><p class="sub">${sub}</p></div>${l.length?grid(l):'<p class="empty">Tak jumpa produk. Cuba perkataan lain, contohnya kurung atau jeans.</p>'}</section>`;

let timer;
function route(){
  clearInterval(timer);
  const c=location.hash.slice(2),k=CATS.find(x=>x[0]===c);
  $('#nav').innerHTML=CATS.map(([i,n])=>`<a href="#/${i}" class="${i}"${i===c?' aria-current="page"':''}>${n}</a>`).join('');
  if(k){const l=pick(c);$('#main').innerHTML=list(k[1],l,`${l.filter(live).length} produk ada stok`)}
  else{$('#main').innerHTML=home();slide()}
  scrollTo({top:0,behavior:'instant'});
}
// phone: hero is a swipe strip that moves on its own until touched
function slide(){
  const h=$('#hero');let stop=false;
  h.addEventListener('pointerdown',()=>stop=true);
  timer=setInterval(()=>{if(stop||h.scrollWidth<=h.clientWidth+4)return;
    const n=(Math.round(h.scrollLeft/h.clientWidth)+1)%3;h.scrollTo({left:n*h.clientWidth,behavior:'smooth'})},4000);
}

const bag=[];let cur,col,size;
function pdp(){
  const p=cur,V=p.o[col],v=V.find(x=>x[0]===size);
  $('#pdp').innerHTML=`<div class="pdp"><div class="shots">${[1,2].filter(n=>n===1||p.h).map(n=>`<img src="${img(p,n)}" alt="${p.n}">`).join('')}</div><div class="info"><button type="button" class="x" data-close>Tutup</button><div><h2>${p.n}</h2><p class="rm">${v?rm(v[2]):price(p)}</p></div>
  ${live(p)?`<fieldset><legend>Warna: ${col}</legend><div class="opts">${Object.entries(p.o).map(([c,x])=>`<button type="button" data-col="${c}" aria-pressed="${c===col}" ${x.some(y=>y[1])?'':'disabled'}>${c}</button>`).join('')}</div></fieldset>
  <fieldset><legend>Size</legend><div class="opts">${V.map(([s,ok])=>`<button type="button" data-size="${s}" aria-pressed="${s===size}" ${ok?'':'disabled'}>${s}</button>`).join('')}</div></fieldset>`:'<p>Semua size dah habis.</p>'}
  <button type="button" class="btn dark" id="add" ${v?'':'disabled'}>${!live(p)?'Sold out':v?'Masukkan dalam bag':'Pilih size'}</button></div></div>`;
}
function open(id){
  cur=by(id);col=Object.keys(cur.o)[0];
  const ok=cur.o[col].filter(v=>v[1]);size=ok.length===1?ok[0][0]:null;
  pdp();$('#pdp').showModal();$('#pdp').scrollTop=0;
}
function cart(){
  $('#count').textContent=bag.length;
  $('#cart').innerHTML=`<div class="cart"><button type="button" class="x" data-close>Tutup</button><h2>Bag</h2><ul>${bag.map((b,i)=>`<li><img src="${img(b.p)}" alt=""><div>${b.p.n}<br>${b.col}, ${b.size}<br><button type="button" data-rm="${i}">Buang</button></div><span>${rm(b.price)}</span></li>`).join('')||'<li style="display:block">Bag masih kosong.</li>'}</ul><p class="tot"><span>Jumlah</span><span>${rm(bag.reduce((a,b)=>a+b.price,0))}</span></p><button type="button" class="btn dark" disabled>Checkout</button><small>Checkout tak aktif dalam konsep ini. Di website sebenar, ia guna checkout EasyStore sedia ada.</small></div>`;
}

document.addEventListener('click',e=>{
  const t=e.target,b=t.closest('button,a');
  if(t.tagName==='DIALOG')return t.close();
  if(!b)return;
  const d=b.dataset;
  if(d.p)open(d.p);
  else if('close' in d)b.closest('dialog').close();
  else if(d.col){col=d.col;const k=cur.o[col].find(v=>v[0]===size&&v[1]);if(!k){const ok=cur.o[col].filter(v=>v[1]);size=ok.length===1?ok[0][0]:null}pdp()}
  else if(d.size){size=d.size;pdp()}
  else if(b.id==='add'){const v=cur.o[col].find(x=>x[0]===size);bag.push({p:cur,col,size,price:v[2]});$('#pdp').close();cart();$('#cart').showModal()}
  else if(d.rm){bag.splice(+d.rm,1);cart()}
  else if(b.id==='bag'){cart();$('#cart').showModal()}
  else if(b.id==='find'){const s=$('#search');s.hidden=!s.hidden;if(!s.hidden)$('#q').focus()}
});
$('#search').addEventListener('submit',e=>e.preventDefault());
$('#q').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();
  if(!q)return route();
  clearInterval(timer);
  const l=PRODUCTS.filter(p=>(p.n+' '+p.c.join(' ')).toLowerCase().includes(q)).sort((a,b)=>live(b)-live(a));
  $('#main').innerHTML=list('Hasil carian',l,`${l.length} produk`);
});
$('#fnav').innerHTML=CATS.slice(1).map(([i,n])=>`<li><a href="#/${i}">${n}</a></li>`).join('');
addEventListener('hashchange',()=>{$('#search').hidden=true;$('#q').value='';route()});
route();
}
