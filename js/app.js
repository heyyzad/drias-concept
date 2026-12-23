{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const I={
search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>',
pin:'<path d="M12 21.5s7-6.6 7-12a7 7 0 1 0-14 0c0 5.400 7 12 7 12Z"/><circle cx="12" cy="9.500" r="2.500"/>',
prev:'<path d="M20 12H4m6-6-6 6 6 6"/>',next:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 4.500v15l12-7.500-12-7.500Z"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',
ruler:'<path d="M2 8h20v8H2z"/><path d="M6 8v3m4-3v4m4-4v3m4-3v4"/>',
globe:'<circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500c5 5.500 5 13.500 0 19M12 2.500c-5 5.500-5 13.500 0 19"/>',
lock:'<path d="M5 10.500h14V21H5z"/><path d="M8 10.500V7a4 4 0 0 1 8 0v3.500M12 14.500v2.500"/>',
ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><path d="M17.200 6.800h.01"/>',
tt:'<path d="M14 3v11.500a4 4 0 1 1-4-4M14 3c.3 3 2.300 5 5.500 5.200"/>',
wa:'<path d="M3 21l1.500-4.600A9 9 0 1 1 8 19.700L3 21Z"/><path d="M8.700 7.800c-.8 3.200 3.900 8 7.300 7.500l.6-1.900-2.300-1.200-1 1c-1.300-.6-2.200-1.500-2.800-2.800l1-1-1.100-2.200-1.700.6Z"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
$$('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ic(e.dataset.i)));

const CATS=[['new','New In'],['raya','Raya 2027'],['kurung','Kurung'],['kebaya','Kebaya'],['tops','Tops'],['bottoms','Bottoms'],['bags','Bags'],['sale','Sale']];
const rm=n=>'RM'+(n%1?n.toFixed(2):n);
const by=id=>PRODUCTS.find(p=>p.id===id);
const vars=p=>p.k.flatMap(k=>k.s);
const live=p=>vars(p).some(v=>v[1]);
const price=p=>{const a=vars(p).map(v=>v[2]),lo=Math.min(...a);return (Math.max(...a)>lo?'From ':'')+rm(lo)};
const inCat=(p,c)=>c==='new'?!p.c.includes('sale'):p.c.includes(c);
// in stock first, sold out last
const pick=c=>PRODUCTS.filter(p=>inCat(p,c)).sort((a,b)=>live(b)-live(a));

const sizes=p=>{
  const m=new Map();
  for(const [s,ok] of vars(p))m.set(s,m.get(s)||ok);
  if(m.size===1)return '';
  return `<span class="sz">${[...m].map(([s,ok])=>`<i class="${ok?'':'no'}">${s.replace(/ \(.*/,'')}</i>`).join('')}</span>`;
};
const card=p=>`<button type="button" class="card ${live(p)?'':'out'}" data-p="${p.id}"><span class="pic"><img src="img/${p.g[0]}" alt="${p.n}" loading="lazy">${p.g[1]?`<img src="img/${p.g[1]}" alt="" loading="lazy">`:''}${!live(p)?'<span class="tag">Sold out</span>':p.c.includes('raya')?'<span class="nw">New</span>':''}</span><span class="nm">${p.n}</span><span class="pr">${price(p)} ${p.k.length>1?`<span class="ck">&nbsp;${p.k.length} colours</span>`:''}</span>${live(p)?sizes(p):''}</button>`;
const grid=(l,c='')=>`<div class="grid ${c}">${l.map(card).join('')}</div>`;
const arrows=t=>`<button type="button" data-${t}="-1" aria-label="Previous">${ic('prev')}</button><button type="button" data-${t}="1" aria-label="Next">${ic('next')}</button>`;

const pic=(n,alt,p,pm)=>`<picture style="--p:${p};--pm:${pm}"><source media="(max-width:760px)" srcset="img/${n}-m.webp"><img src="img/${n}.webp" alt="${alt}"></picture>`;
const SLIDES_A=[
 [pic('camp-miring','Kebaya Miring in yellow and dark floral, worn with baju Melayu','50% 27%','50% 30%'),'Warna Raya 2027','New kurung and kebaya, in sizes up to 5XL.','raya','Shop Raya 2027'],
 [pic('camp-cempaka','Kurung Cempaka Sari in pink and blue','50% 33%','50% 30%'),'Kurung Cempaka Sari','Worn with its own selendang. RM199.','p:warna0','View Cempaka Sari'],
 [`<div class="trio">${['koleksi5-4','koleksi5-5','koleksi5-1'].map(i=>`<img src="img/p/${i}.webp" alt="Kebaya Sri Tanjung">`).join('')}</div>`,'Lebaran 2026, last pieces','Kurung and kebaya sets at RM85.','sale','Shop the sale']];
const SLIDES_B=[
 [SLIDES_A[1][0],'Warna Raya 2027','Kurung and kebaya in soft florals, in sizes up to 5XL.','raya','Shop the collection'],
 [SLIDES_A[0][0],'Kebaya Miring','Short and long cuts in nine colours, from RM179.','p:warna5','View Kebaya Miring'],
 [SLIDES_A[2][0],'Lebaran 2026','The last kurung and kebaya sets, at RM85.','sale','Shop the last pieces']];
const isB=()=>document.documentElement.dataset.look==='b';
let SLIDES=SLIDES_A;
const link=(to,t,c)=>to.startsWith('p:')?`<button type="button" class="btn ${c||''}" data-p="${to.slice(2)}">${t}</button>`:`<a class="btn ${c||''}" href="#/${to}">${t}</a>`;

const hero=()=>`<div class="hero" id="hero" aria-roledescription="carousel"><div class="track">${SLIDES.map((s,i)=>`<div class="slide"${i?' inert':''}>${s[0]}<div class="say"><h${i?2:1}>${s[1]}</h${i?2:1}><p>${s[2]}</p>${link(s[3],s[4])}</div></div>`).join('')}</div>
<div class="ctl">${arrows('hero')}<button type="button" id="hold" aria-label="Pause slides">${ic('pause')}</button><span id="pos">1 / ${SLIDES.length}</span></div></div>
`;
const homeA=()=>hero()+`<section><div class="head"><h2>New for Raya</h2><div class="arr"><a href="#/raya">View all</a>${arrows('row')}</div></div><div class="row" id="row">${pick('raya').map(card).join('')}</div></section>
<section class="cats">${[['kurung','Kurung','p/warna1-1'],['kebaya','Kebaya','p/warna4-1'],['tops','Tops','p/casual4-1'],['bottoms','Bottoms','p/pants7-1'],['bags','Bags','p/handbags3-1']].map(([c,n,i])=>`<a href="#/${c}"><span class="pic"><img src="img/${i}.webp" alt="" loading="lazy"></span><b>${n}</b></a>`).join('')}</section>
<section class="look"><div class="ph"><img src="img/camp-family.webp" alt="Family in the Warna Raya 2027 campaign" loading="lazy"><button type="button" class="dot" style="left:52%;top:54%" data-p="warna0" aria-label="View Kurung Cempaka Sari"></button></div><div class="side"><h2>Shop the look</h2><p>Soft blue and pink from the Raya 2027 campaign. Tap the dot on the photo to see the set.</p>${grid([by('warna0'),by('warna5')])}</div></section>
<section><div class="head"><h2>Everyday wear</h2><div class="tabs">${[['tops','Tops'],['bottoms','Bottoms'],['bags','Bags']].map(([c,n],i)=>`<button type="button" data-tab="${c}" aria-pressed="${!i}">${n}</button>`).join('')}</div></div><div id="tab">${grid(pick('tops'))}</div></section>
<section><div class="head"><h2>Lebaran 2026, last pieces at RM85</h2><a href="#/sale">View all</a></div>${grid(['koleksi6','koleksi4','koleksi9','koleksi11'].map(by),'sq')}</section>
<section class="svc">${[['globe','Worldwide shipping','Order from wherever you are'],['lock','Secure payments','Card, Fiuu or Maybank QRPay'],['ruler','Size charts','On each clothing product'],['wa','Need help with sizing?','WhatsApp us at 018-666 1970']].map(([i,t,d])=>`<div>${ic(i)}<p><b>${t}</b><span>${d}</span></p></div>`).join('')}</section>
<section class="studio" id="studio"><div class="txt"><h2>Visit the studio</h2><p>D-20-01 Jalan Atmosphere 6, Pusat Perniagaan The Atmosphere, Seri Kembangan, Selangor.</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Jalan+Atmosphere+6+Seri+Kembangan">Open map</a></div><span class="pic"><img src="img/p/pants2-1.webp" alt="Inside the D'Rias studio" loading="lazy"></span></section>`;

// Design B uses only section types from EasyStore's theme guide, named in each comment
const homeB=()=>hero()+/* Slider */`
<section class="b-say"><p>Quality materials, good designs, craftsmanship and sustainability.</p></section>${/* Rich Text */''}
<section class="b-col"><h2>New for Raya</h2>${grid(['warna1','warna2','warna5','warna3','warna4','warna6'].map(by),'g3')}<a class="more" href="#/raya">View all Raya 2027</a></section>${/* Featured Collection, 3 per row */''}
<section class="b-duo">${[['kurung','Kurung','p/koleksi6-3'],['kebaya','Kebaya','p/koleksi5-1']].map(([c,n,i])=>`<a href="#/${c}"><span class="pic"><img src="img/${i}.webp" alt="" loading="lazy"></span><b>${n}</b><span class="more">Shop ${n.toLowerCase()}</span></a>`).join('')}</section>${/* Multicolumn */''}
<section class="b-it"><div class="tx"><h2>Kurung Cempaka Sari</h2><p>Pink or blue, worn with its own selendang. RM199.</p>${link('p:warna0','View Cempaka Sari','dark')}</div><img src="img/camp-family.webp" alt="Family in the Warna Raya 2027 campaign" loading="lazy"></section>${/* Image with Text */''}
<section class="b-col"><h2>Everyday wear</h2><p class="lnk"><a href="#/tops">Tops</a><a href="#/bottoms">Bottoms</a><a href="#/bags">Bags</a></p>${grid(['casual4','pants7','handbags3','casual5'].map(by))}</section>${/* Featured Collection, 4 per row */''}
<section class="b-pro"><h2>Lebaran 2026, last pieces</h2><p>Kurung and kebaya sets at RM85, while sizes last.</p><a class="btn" href="#/sale">Shop the sale</a></section>${/* Promotion */''}
<section class="b-tri" id="studio">${[['Visit the studio','D-20-01 Jalan Atmosphere 6, Pusat Perniagaan The Atmosphere, Seri Kembangan.','https://www.google.com/maps/search/?api=1&query=Jalan+Atmosphere+6+Seri+Kembangan','Open map'],['Help with sizing','Every clothing product has a size chart. Not sure? Send us your measurements.','https://wa.me/60186661970','WhatsApp us'],['See more on Instagram','New colours and the full Raya 2027 campaign.','https://www.instagram.com/drias.official/','@drias.official']].map(([t,d,u,l])=>`<div><h3>${t}</h3><p>${d}</p><a class="more" target="_blank" rel="noopener" href="${u}">${l}</a></div>`).join('')}</section>`;/* Multicolumn */

const list=(title,l,sub)=>`<section class="list"><div class="head"><h1>${title}</h1><p class="sub">${sub}</p></div>${l.length?grid(l):'<p class="empty">No products found. Try another word, such as kurung or jeans.</p>'}</section>`;

let tick,at=0,held=false,rowHeld=false;
const stop=()=>clearInterval(tick);
function go(n){
  const t=$('.track'),N=SLIDES.length,put=i=>t.style.transform=`translateX(${-100*i}%)`;
  // the first slide is repeated at the end, so the loop always moves forward
  if(n<0){t.style.transition='none';put(N);t.offsetWidth;t.style.transition='';n=N-1}
  else if(at===0&&n===1){t.style.transition='none';put(0);t.offsetWidth;t.style.transition=''}
  put(n);at=n%N;
  $$('.slide').forEach((s,i)=>s.inert=i!==at&&!(i===SLIDES.length&&at===0));
  $('#pos').textContent=`${at+1} / ${SLIDES.length}`;
}
function slideRow(d){
  const r=$('#row');if(!r)return;const w=r.firstElementChild.getBoundingClientRect().width+14,end=r.scrollWidth-r.clientWidth-8;
  r.scrollTo({left:d>0&&r.scrollLeft>=end?0:d<0&&r.scrollLeft<8?end+8:r.scrollLeft+d*w,behavior:'smooth'});
}
function start(){
  stop();let n=0;
  tick=setInterval(()=>{
    if(document.hidden||$('dialog[open]'))return;
    if(++n%2===0&&!held)go(at+1);
    if(n%2&&n>1&&!rowHeld)slideRow(1);
  },2200);
}
function route(){
  stop();
  const c=location.hash.slice(2),k=CATS.find(x=>x[0]===c);
  $('#nav').innerHTML=CATS.map(([i,n])=>`<a href="#/${i}" class="${i}"${i===c?' aria-current="page"':''}>${n}</a>`).join('');
  if(k){const l=pick(c);$('#main').innerHTML=list(k[1],l,`${l.filter(live).length} products in stock`)}
  else{
    SLIDES=isB()?SLIDES_B:SLIDES_A;$('#main').innerHTML=isB()?homeB():homeA();const c1=$('.slide').cloneNode(true);c1.setAttribute('aria-hidden','true');c1.querySelector('h1').outerHTML='<h2>'+SLIDES[0][1]+'</h2>';$('.track').append(c1);at=0;held=rowHeld=false;start();
    $('#row')?.addEventListener('pointerdown',()=>rowHeld=true);
    let x0;const h=$('#hero');
    h.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    h.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){go(at-Math.sign(d));start()}});
  }
  if(location.hash==='#studio')$('#studio').scrollIntoView();else scrollTo({top:0,behavior:'instant'});
}

const bag=[];let cur,col,size,shot,chart;
const only=()=>{const ok=cur.k[col].s.filter(v=>v[1]);return ok.length===1?ok[0][0]:null};
function pdp(){
  const p=cur,K=p.k[col],v=K.s.find(x=>x[0]===size);
  $('#pdp').innerHTML=`<div class="pdp"><div class="gal"><img src="img/${p.g[shot]}" alt="${p.n}">${p.g.length>1?`<div class="arr">${arrows('shot')}</div><div class="th">${p.g.map((g,i)=>`<button type="button" data-go="${i}" aria-pressed="${i===shot}" aria-label="Photo ${i+1}"><img src="img/${g}" alt=""></button>`).join('')}</div>`:''}</div>
  <div class="info"><button type="button" class="x" data-close aria-label="Close">${ic('x')}</button><div><h2>${p.n}</h2><p class="rm">${v?rm(v[2]):price(p)}</p>${p.m?`<p class="ck">Material: ${p.m}</p>`:''}</div>
  <div><p class="lg">Colour: ${K.n}</p><div class="opts">${p.k.map((k,i)=>`<button type="button" class="cl" data-col="${i}" aria-pressed="${i===col}" aria-label="${k.n}" title="${k.n}" ${k.s.some(y=>y[1])||!live(p)?'':'disabled'}><img src="img/${p.g[k.i]}" alt=""></button>`).join('')}</div></div>
  <div><p class="lg"><span>Size</span>${p.z?`<button type="button" class="lk" id="sc" aria-expanded="${chart}">${ic('ruler')}${chart?'Hide size chart':'Size chart'}</button>`:''}</p><div class="opts">${K.s.map(([s,ok])=>`<button type="button" data-size="${s}" aria-pressed="${s===size}" ${ok?'':'disabled'}>${s}</button>`).join('')}</div></div>
  ${chart?`<div class="chart"><img src="img/${p.z}" alt="Size chart for ${p.n}"></div>`:''}
  <button type="button" class="btn dark add" id="add" ${v&&v[1]?'':'disabled'}>${!live(p)?'Sold out':v?ic('bag')+'Add to bag':'Choose a size'}</button></div></div>`;
}
function open(id){
  cur=by(id);col=0;shot=0;chart=false;size=only();
  pdp();$('#pdp').showModal();$('#pdp').scrollTop=0;
}
function cart(){
  $('#count').textContent=bag.length;$('#count').hidden=!bag.length;
  $('#cart').innerHTML=`<div class="cart"><button type="button" class="x" data-close aria-label="Close">${ic('x')}</button><h2>Your bag</h2><ul>${bag.map((b,i)=>`<li><img src="img/${b.img}" alt=""><div>${b.p.n}<br>${b.col}, ${b.size}<br><button type="button" data-rm="${i}">Remove</button></div><span>${rm(b.price)}</span></li>`).join('')||'<li style="display:block">Your bag is empty.</li>'}</ul><p class="tot"><span>Total</span><span>${rm(bag.reduce((a,b)=>a+b.price,0))}</span></p><button type="button" class="btn dark" disabled>Checkout</button><small>Checkout is off in this concept. The live store keeps the EasyStore checkout.</small></div>`;
}

document.addEventListener('click',e=>{
  const t=e.target,b=t.closest('button,a');
  if(t.tagName==='DIALOG')return t.close();
  if(!b)return;
  const d=b.dataset;
  if(d.p)open(d.p);
  else if('close' in d)b.closest('dialog').close();
  else if(d.hero){go(at+ +d.hero);start()}
  else if(d.row){rowHeld=true;slideRow(+d.row)}
  else if(b.id==='hold'){held=!held;rowHeld=held;b.innerHTML=ic(held?'play':'pause');b.ariaLabel=held?'Play slides':'Pause slides'}
  else if(d.tab){$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tab').innerHTML=grid(pick(d.tab))}
  else if(d.shot){shot=(shot+ +d.shot+cur.g.length)%cur.g.length;pdp()}
  else if(d.go){shot=+d.go;pdp()}
  else if(d.col){col=+d.col;shot=cur.k[col].i;if(!cur.k[col].s.some(v=>v[0]===size&&v[1]))size=only();pdp()}
  else if(d.size){size=d.size;pdp()}
  else if(b.id==='sc'){chart=!chart;pdp()}
  else if(b.id==='add'){const K=cur.k[col],v=K.s.find(x=>x[0]===size);bag.push({p:cur,col:K.n,size,price:v[2],img:cur.g[K.i]});$('#pdp').close();cart();$('#cart').showModal()}
  else if(d.rm){bag.splice(+d.rm,1);cart()}
  else if(b.id==='bag'){cart();$('#cart').showModal()}
  else if(b.id==='find'){const s=$('#search');s.hidden=!s.hidden;if(!s.hidden)$('#q').focus()}
});
$('#search').addEventListener('submit',e=>e.preventDefault());
$('#q').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();
  if(!q)return route();
  stop();
  const l=PRODUCTS.filter(p=>(p.n+' '+p.c.join(' ')+' '+p.k.map(k=>k.n).join(' ')).toLowerCase().includes(q)).sort((a,b)=>live(b)-live(a));
  $('#main').innerHTML=list('Search results',l,l.length===1?'1 product':`${l.length} products`);
});
$('#fnav').innerHTML=CATS.slice(1).map(([i,n])=>`<li><a href="#/${i}">${n}</a></li>`).join('');
addEventListener('hashchange',()=>{$('#search').hidden=true;$('#q').value='';route()});
route();

// Design A/B switch: ?look=b opens B directly
const root=document.documentElement,bs=$$('.ab button');
const paint=()=>bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.look===root.dataset.look));
bs.forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.look===root.dataset.look)return;
  root.dataset.look=b.dataset.look;paint();
  const u=new URL(location.href);
  isB()?u.searchParams.set('look','b'):u.searchParams.delete('look');
  history.replaceState(history.state,'',u);
  const q=$('#q');q.value.trim()?q.dispatchEvent(new Event('input')):route();
}));
paint();
}
