/* Maison Violette — Design by Ascend Limitlessly */
{
let uid=0;
const CAPS={gold:['#f3dfaa','#b08a43','#6d5221'],silver:['#f4f4f6','#a7a7b0','#55555e'],black:['#4a4458','#17121f','#050307'],violet:['#c9a3f2','#5b2a86','#2a1145']};
const SH={facet:['M30 120 L60 92 H140 L170 120 L182 255 Q182 290 150 292 H50 Q18 290 18 255 Z','M78 74 H122 V94 H78Z','M70 10 H130 Q136 10 136 16 V74 H64 V16 Q64 10 70 10Z',150,168],
round:['M100 92 C170 92 190 150 190 200 C190 262 152 292 100 292 C48 292 10 262 10 200 C10 150 30 92 100 92Z','M82 72 H118 V96 H82Z','M74 20 H126 Q132 20 132 26 V72 H68 V26 Q68 20 74 20Z',160,178],
oval:['M100 100 C175 100 192 160 192 205 C192 258 160 292 100 292 C40 292 8 258 8 205 C8 160 25 100 100 100Z','M80 80 H120 V104 H80Z','M62 6 Q100 -6 138 6 L134 80 H66Z',150,178],
tall:['M48 92 H152 Q160 92 160 100 V284 Q160 292 152 292 H48 Q40 292 40 284 V100 Q40 92 48 92Z','M80 70 H120 V94 H80Z','M66 0 H134 V70 H66Z',118,150],
flask:['M60 110 Q40 110 34 140 L22 268 Q20 292 46 292 H154 Q180 292 178 268 L166 140 Q160 110 140 110Z','M84 84 H116 V112 H84Z','M60 30 Q100 0 140 30 Q150 60 116 84 H84 Q50 60 60 30Z',165,182],
rect:['M34 96 H166 Q178 96 178 108 V278 Q178 292 164 292 H36 Q22 292 22 278 V108 Q22 96 34 96Z','M80 72 H120 V98 H80Z','M58 14 H142 Q148 14 148 20 V72 H52 V20 Q52 14 58 14Z',128,175]};
function bottle(o){
 const id='b'+(uid++),c=CAPS[o.cap||'gold'],[body,neck,cap,lt,ly]=SH[o.shape||'rect'],w=o.w||170,sc=o.script,lh=o.shape=='tall'?66:52;
 const lab=o.label?`<rect x="60" y="${ly}" width="80" height="${lh}" rx="3" fill="#fbf8ff" opacity="${sc?0:.94}"/><text x="100" y="${ly+lh/2+(sc?2:2)}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="${sc?30:13}" fill="${sc?'rgba(255,255,255,.88)':'#2a1145'}">${o.label}</text><text x="100" y="${ly+lh/2+(sc?22:16)}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="${sc?8:5.5}" letter-spacing="2" fill="${sc?'rgba(255,255,255,.7)':'#7b4fb0'}">MAISON VIOLETTE</text>`:'';
 return `<svg width="${w}" height="${w*320/220}" viewBox="-10 -10 220 320" aria-hidden="true"><defs><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.liq[0]}"/><stop offset="1" stop-color="${o.liq[1]}"/></linearGradient><linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset=".3" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".85" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient><clipPath id="${id}k"><path d="${body}"/></clipPath></defs>
 <ellipse cx="100" cy="298" rx="86" ry="8" fill="#1a0830" opacity=".18"/><path d="${neck}" fill="url(#${id}c)"/><path d="${body}" fill="${o.liq[0]}" fill-opacity=".22" stroke="#fff" stroke-opacity=".75" stroke-width="2.2"/>
 <g clip-path="url(#${id}k)"><rect y="${lt}" width="200" height="200" fill="url(#${id}l)" opacity=".95"/><rect y="${lt}" width="200" height="3" fill="#fff" opacity=".35"/><rect width="200" height="300" fill="url(#${id}g)"/><rect x="34" y="80" width="9" height="220" fill="#fff" opacity=".45" transform="skewX(-4)"/><rect x="50" y="80" width="3" height="220" fill="#fff" opacity=".3"/><rect x="156" y="80" width="5" height="220" fill="#fff" opacity=".22"/><path d="M10 282 Q100 300 190 282 V300 H10Z" opacity=".12"/></g>
 ${lab}<path d="${cap}" fill="url(#${id}c)"/><rect x="${o.shape=='tall'?72:70}" y="${o.shape=='tall'?4:20}" width="6" height="50" rx="3" fill="#fff" opacity=".45"/></svg>`;}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fill=()=>$$('[data-b]').forEach(e=>{if(!e.dataset.done){e.insertAdjacentHTML('beforeend',`<div>${bottle(JSON.parse(e.dataset.b))}</div>`);e.dataset.done=1}});

/* bag + toast */
let bag=0,tt;
function add(n){bag++;$$('.cnt').forEach(c=>{c.textContent=bag;c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')});const t=$('#toast');t.textContent=`${n} added to your bag`;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(b.dataset.add)});

/* hero carousel */
const H=[
 {t:['Le','Luxe','Éternel,'],b:['en'],e:'Flacon',s:'Discover a fragrance that defines your presence. Maison Violette blends Parisian artistry and rare violet absolutes into scents that linger long beyond the moment.',bo:{shape:'facet',liq:['#c9a3f2','#6d33b0'],cap:'silver',label:'Violette',script:1},c:'#a873e6',seed:7},
 {t:['L’Âme','de','la'],b:['Nuit'],e:'Violette',s:'Nuit de Soie — dark plum, black iris and smoked vanilla. Composed for evenings that never quite end.',bo:{shape:'rect',liq:['#8a4fc4','#2a0f4d'],cap:'gold',label:'Nuit de Soie',script:1},c:'#8b4fd0',seed:21},
 {t:['Un','Jardin','de'],b:['Lumière'],e:'d’Or',s:'Lumière d’Or — sunlit orris, golden amber and pear blossom. Light you can wear from morning to midnight.',bo:{shape:'oval',liq:['#f6e3b8','#c9a86a'],cap:'gold',label:'Lumière d’Or',script:1},c:'#c39be8',seed:42}];
const W=(a,cls='')=>a.map(x=>`<span class="w"><span class="${cls}">${x}</span></span>`).join(' ');
$('#slides').innerHTML=H.map((h,i)=>`<div class="slide" aria-label="Slide ${i+1} of 3"><h1 class="h1">${W(h.t)}<br><b>${W(h.b)}</b> <span class="w"><span class="ser">${h.e}</span></span></h1><div class="cta"><a class="btn" href="#shop">Découvrir</a></div><div class="hb"><div>${bottle(Object.assign({w:340},h.bo))}</div></div><p class="sub">${h.s}</p></div>`).join('');
$$('.slide').forEach(s=>s.querySelectorAll('.w>span').forEach((w,i)=>w.style.transitionDelay=(.15+i*.09)+'s'));
$('#dots').innerHTML=H.map((_,i)=>`<button aria-label="Go to slide ${i+1}"><i></i></button>`).join('');
let cur=-1,timer;
function go(n){n=(n+H.length)%H.length;if(n===cur)return;cur=n;$$('.slide').forEach((s,i)=>s.classList.toggle('on',i===n));$$('#dots button').forEach((d,i)=>{d.classList.remove('on');if(i===n){void d.offsetWidth;d.classList.add('on')}});$('#turb').setAttribute('seed',H[n].seed);$('#lc').setAttribute('lighting-color',H[n].c);clearTimeout(timer);timer=setTimeout(()=>go(cur+1),6000)}
$('#hPrev').onclick=()=>go(cur-1);$('#hNext').onclick=()=>go(cur+1);
$$('#dots button').forEach((d,i)=>d.onclick=()=>go(i));
const hero=$('#hero');
hero.addEventListener('mouseenter',()=>{clearTimeout(timer);$('#dots').classList.add('paused')});
hero.addEventListener('mouseleave',()=>{$('#dots').classList.remove('paused');timer=setTimeout(()=>go(cur+1),3500)});
requestAnimationFrame(()=>go(0));

/* hero product mini carousel */
const PC=[['Nuit de Soie','€89.00','rect',['#8a4fc4','#3a1566'],'gold',['Nouveau','Promo']],['Iris Poudré','€165.00','tall',['#b79cd9','#6d3fa6'],'black',['Nouveau']],['Lumière d’Or','€185.00','oval',['#f6e3b8','#cf9f55'],'gold',['Best']]];
const tagH=t=>t.map(x=>`<span class="tag ${x=='Promo'?'s':''}">${x}</span>`).join('');
$('#pcs').innerHTML=PC.map(p=>`<div class="it"><div class="tags">${tagH(p[5])}</div><div class="im">${bottle({w:120,shape:p[2],liq:p[3],cap:p[4],label:p[0]})}</div><div class="kick">Eau de Parfum</div><div class="pn">${p[0]}</div><div class="pr">${p[1]}</div></div>`).join('');
const pcs=$('#pcs');let pi=0;
const pcGo=n=>{pi=(n+PC.length)%PC.length;pcs.scrollTo({left:pi*pcs.clientWidth,behavior:'smooth'});$('#pcI').textContent=`${pi+1} / ${PC.length}`};
$('#pcP').onclick=()=>pcGo(pi-1);$('#pcN').onclick=()=>pcGo(pi+1);
pcs.addEventListener('scroll',()=>{const n=Math.round(pcs.scrollLeft/pcs.clientWidth);if(n!==pi){pi=n;$('#pcI').textContent=`${pi+1} / ${PC.length}`}},{passive:true});

/* menu + sticky bar */
$('#burger').onclick=()=>$('#menu').classList.add('on');$('#mClose').onclick=()=>$('#menu').classList.remove('on');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('on'));

/* mission words */
const M='We are dedicated to {a} redefining modern fragrance {b} blending artistry, craftsmanship, and rare ingredients to {c} create scents that inspire confidence and timeless elegance.';
const CH={a:'linear-gradient(135deg,#d7c2f0,#7b4fb0)',b:'linear-gradient(135deg,#3a1566,#9a6fd0)',c:'linear-gradient(135deg,#efe3c8,#c9a86a)'};
$('#mtext').innerHTML=M.split(' ').map(w=>{const k=w.match(/^\{(.)\}$/);return k?`<span class="chip m" style="background:${CH[k[1]]}"></span>`:`<span class="m">${w}</span>`}).join(' ');
const mw=$$('#mtext .m');

/* marquee */
const mqT=['Made with love','Maison Violette','Nouvelle saison','Fait à Paris','Parfums rares'];
const mqH=mqT.map(t=>`<span>${t}</span><i>✦</i>`).join('');$('#mq').innerHTML=mqH+mqH;

/* shop tabs */
const P={hot:[['Velours Blanc','€135.00','','tall',['#f5eefc','#d8c6ef'],'silver',['Nouveau']],['Iris Poudré','€165.00','','rect',['#b79cd9','#6d3fa6'],'black',[]],['Azur Voilé','€120.00','€155.00','round',['#e2d9ff','#8f86d8'],'silver',['Promo']],['Nuit Marine','€175.00','','flask',['#4b2a82','#1d0b3a'],'silver',['Nouveau']],['Éternelle Lumière','€150.00','€199.00','oval',['#f1dfff','#c49be8'],'gold',['Nouveau','Promo']],['Lumière d’Or','€185.00','','facet',['#f6e3b8','#cf9f55'],'gold',['Nouveau']]],
new:[['Brume Lilas','€165.00','','round',['#efe7fb','#b79cd9'],'silver',['Nouveau']],['Rose Céleste','€145.00','','rect',['#f0c8e6','#9a4f9a'],'gold',['Nouveau']],['Iris Céleste','€190.00','','oval',['#efe6ff','#a77ddc'],'violet',['Nouveau']]],
best:[['Nuit de Soie','€89.00','€120.00','rect',['#8a4fc4','#3a1566'],'gold',['Promo']],['Velours Noir','€150.00','','tall',['#2a1145','#120624'],'black',[]],['Ambre Royal','€170.00','','facet',['#e7c48f','#b07a3a'],'gold',[]],['Lumière d’Or','€185.00','','facet',['#f6e3b8','#cf9f55'],'gold',[]]]};
const card=p=>`<article class="card rv" data-n="${p[0]}"><div class="tags">${tagH(p[6])}</div><div class="im"><div>${bottle({w:160,shape:p[3],liq:p[4],cap:p[5],label:p[0]})}</div></div><div class="kick">Eau de Parfum</div><h3 class="pn">${p[0]}</h3><div class="pr">${p[1]}${p[2]?`<s>${p[2]}</s>`:''}</div><button class="add" data-add="${p[0]}" aria-label="Add ${p[0]} to bag">+</button></article>`;
const grid=$('#grid');
function tab(k,first){grid.classList.add('out');setTimeout(()=>{grid.innerHTML=P[k].map(card).join('');grid.classList.remove('out');grid.querySelectorAll('.rv').forEach((c,i)=>{c.style.transitionDelay=i*.08+'s';first?io.observe(c):requestAnimationFrame(()=>c.classList.add('in'))})},first?0:350)}
$$('#tabs button').forEach(b=>b.onclick=()=>{$$('#tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));tab(b.dataset.t)});

/* features */
const F=[['Precision in every note','Each fragrance is carefully structured — top, heart and base notes harmonised with purpose.','M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z'],['Tested for timelessness','Every composition is refined through meticulous development for depth and longevity.','M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z'],['Quality over quantity','We source rare ingredients — Florentine iris, Parma violet and Mysore sandalwood.','M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11zM12 7v6'],['A signature that defines you','More than fragrance — a personal statement designed to become part of your identity.','M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z']];
$('#fcs').innerHTML=F.map((f,i)=>`<div class="fc rv" style="transition-delay:${i*.12}s"><div class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="${f[2]}"/></svg></div><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('');
$$('#sz button').forEach(b=>b.onclick=()=>{$$('#sz button').forEach(x=>x.classList.toggle('on',x===b));$('#szp').textContent=`€${b.dataset.p}.00`;$('#szp').classList.remove('fade');void $('#szp').offsetWidth;$('#szp').classList.add('fade')});

/* bubbles */
$('#sp').insertAdjacentHTML('afterbegin',Array.from({length:26},(_,i)=>{const a=i*1.1,r=34+((i*37)%14),s=6+((i*7)%14);return `<span class="bub" style="left:${50+Math.cos(a)*r}%;top:${50+Math.sin(a)*r*.85}%;width:${s}px;height:${s}px;--d:${4+i%5}s;--x:${(i%2?1:-1)*(6+i%8)}px"></span>`}).join(''));

/* collection */
const C=[['Nuit Marine','€175.00','flask',['#4b2a82','#1d0b3a'],'silver'],['Velours Blanc','€135.00','tall',['#f5eefc','#d8c6ef'],'silver'],['Lumière d’Or','€185.00','oval',['#f6e3b8','#cf9f55'],'gold'],['Iris Poudré','€165.00','rect',['#b79cd9','#6d3fa6'],'silver'],['Ambre Royal','€170.00','facet',['#e7c48f','#b07a3a'],'gold'],['Rose Céleste','€145.00','round',['#f0c8e6','#9a4f9a'],'gold'],['Velours Noir','€150.00','tall',['#2a1145','#120624'],'black']];
const cs=$('#cs');
cs.innerHTML=C.map((c,i)=>`<button aria-label="${c[0]}">${bottle({w:200,shape:c[2],liq:c[3],cap:c[4],label:c[0]})}</button>`).join('');
const items=[...cs.children];let ci=-1;
function setC(n){if(n===ci)return;ci=n;items.forEach((b,i)=>b.classList.toggle('on',i===n));const c=C[n];$('#ci').innerHTML=`<div class="fade"><div class="kick">Parfum</div><div class="pn">${c[0]}</div><div class="pr">${c[1]}</div></div><button class="add" data-add="${c[0]}" aria-label="Add ${c[0]} to bag">+</button>`}
const cGo=n=>{n=Math.max(0,Math.min(C.length-1,n));items[n].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})};
items.forEach((b,i)=>b.onclick=()=>cGo(i));
$('#cP').onclick=()=>cGo(ci-1);$('#cN').onclick=()=>cGo(ci+1);
cs.addEventListener('keydown',e=>{if(e.key=='ArrowLeft'){e.preventDefault();cGo(ci-1)}if(e.key=='ArrowRight'){e.preventDefault();cGo(ci+1)}});
const near=()=>{const m=cs.scrollLeft+cs.clientWidth/2;let b=0,d=1e9;items.forEach((it,i)=>{const x=Math.abs(it.offsetLeft+it.offsetWidth/2-m);if(x<d){d=x;b=i}});setC(b)};
cs.addEventListener('scroll',near,{passive:true});
requestAnimationFrame(()=>{cs.scrollLeft=items[2].offsetLeft+110-cs.clientWidth/2;near()});

/* reviews */
const T=[['I’ve owned many luxury fragrances, but this one feels different. Refined, elegant and unforgettable.','Sofia R.','Collector','0;top:40px'],['A true statement fragrance. Confident, bold and effortlessly elegant.','Marcus L.','House member','34%;top:-10px'],['The projection is perfect — noticeable without overwhelming. It has become my signature scent.','Daniel M.','Entrepreneur','auto;right:0;top:80px'],['The depth of this fragrance is extraordinary. It evolves beautifully throughout the day.','Adrian K.','Private client','12%;top:480px'],['Every note feels intentional. From the first spray to the dry down, pure sophistication.','Isabella T.','Creative director','42%;top:600px'],['It doesn’t just smell exceptional — it feels intentional. I receive compliments every time.','Amelia V.','Art curator','auto;right:4%;top:500px']];
const av=['#d7c2f0,#7b4fb0','#efe3c8,#c9a86a','#3a1566,#9a6fd0','#b79cd9,#5b2a86','#e9dcf8,#7b4fb0','#c9a86a,#5b2a86'];
$('#tl').innerHTML=T.map((t,i)=>`<figure class="tc" style="left:${t[3]};--d:${6+i%3}s;animation-delay:-${i}s"><div class="st" aria-label="5 stars">★★★★★</div><blockquote>“${t[0]}”</blockquote><figcaption class="who"><span class="av" style="background:linear-gradient(135deg,${av[i]})"></span><span><b>${t[1]}</b><small>${t[2]}</small></span></figcaption></figure>`).join('');

/* FAQ */
const Q=[['How long does a Maison Violette fragrance last?','Our Eau de Parfum compositions are crafted for lasting performance, typically 6–10 hours depending on skin chemistry and environment.'],['What is the difference between Eau de Parfum and Eau de Toilette?','Eau de Parfum holds a higher concentration of perfume oils (15–20%) than Eau de Toilette (5–15%), so it lasts longer and wears richer.'],['How should I apply fragrance for best results?','Spray on pulse points — wrists, neck and behind the ears — from about 15 cm away. Let it dry naturally rather than rubbing.'],['Are your fragrances suitable for both men and women?','Yes. Our compositions are designed to be worn by anyone; each product page describes its character to help you choose.'],['How should I store my fragrance?','Keep bottles away from direct sunlight, heat and humidity, ideally in their box at room temperature.']];
$('#qs').innerHTML=Q.map((q,i)=>`<div class="q rv ${i?'':'on'}"><button aria-expanded="${!i}">${q[0]}<i>+</i></button><div class="a"><p>${q[1]}</p></div></div>`).join('');
$$('.q button').forEach(b=>b.onclick=()=>{const q=b.parentElement,on=!q.classList.contains('on');$$('.q').forEach(x=>{x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded',false)});if(on){q.classList.add('on');b.setAttribute('aria-expanded',true)}});

/* instagram + footer tiles */
const I=[['linear-gradient(135deg,#e9dcf8,#b79cd9)','tall',['#f5eefc','#d8c6ef'],'black'],['linear-gradient(160deg,#2a1145,#5b2a86)','rect',['#9a6fd0','#3a1566'],'gold'],['radial-gradient(circle,#c9a3f2,#5b2a86)','oval',['#efe6ff','#a77ddc'],'silver'],0,['linear-gradient(135deg,#7b4fb0,#2a1145)','facet',['#e7c48f','#b07a3a'],'gold'],['linear-gradient(135deg,#f0e6d4,#c9a86a)','flask',['#7b4fb0','#2a1145'],'gold'],['linear-gradient(135deg,#3a1566,#b79cd9)','round',['#f3e8ff','#b086e0'],'violet'],['linear-gradient(135deg,#efe3ff,#9a6fd0)','rect',['#2a1145','#120624'],'silver']];
const tile=(t,i,w)=>`<a class="tile rv" href="#ig" style="background:${t[0]};transition-delay:${(i%4)*.08}s" aria-label="Instagram post"><div style="transform:rotate(${[-10,6,-4,0,12,-8,5,-12][i%8]}deg)">${bottle({w,shape:t[1],liq:t[2],cap:t[3]})}</div></a>`;
$('#ig').innerHTML=I.map((t,i)=>t?tile(t,i,130):`<div class="tile join rv"><div><h2>Join us for fragrance<b>tips on Instagram</b></h2><a class="btn-o" style="margin-top:18px" href="#ig">Visit Instagram</a></div></div>`).join('');
$('#fim').innerHTML=[['linear-gradient(135deg,#7b2a6a,#2a1145)','rect',['#f0b6d8','#8a2a6a'],'black'],['linear-gradient(135deg,#d9cfe6,#7b6f95)','round',['#b79cd9','#5b2a86'],'gold'],['linear-gradient(135deg,#c9a86a,#5b3a1a)','tall',['#2a1145','#120624'],'gold']].map((t,i)=>tile(t,i,110)).join('');

/* waitlist */
$('#wf').addEventListener('submit',e=>{e.preventDefault();const v=$('#em').value.trim();$('#msg').textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'Merci! You’re on the list for Iris Céleste.':'Please enter a valid email address.';if(/@/.test(v)&&/\./.test(v))$('#em').value=''});

window.MV={bottle,products:P,collection:C,hero:H};
/* product search */
const NOTES={'Velours Blanc':'white musk, cotton flower, soft woods','Iris Poudré':'iris, orris, powdery violet','Azur Voilé':'sea breeze, lavender, bergamot','Nuit Marine':'marine accord, vetiver, cedar','Éternelle Lumière':'peony, pear blossom, white amber','Lumière d’Or':'golden amber, orris, pear blossom, gold','Brume Lilas':'lilac, pear blossom, white musk, cashmere wood','Rose Céleste':'damask rose, pink pepper, musk','Iris Céleste':'iris, violet leaf, bergamot, orris','Nuit de Soie':'dark plum, black iris, smoked vanilla','Velours Noir':'black leather, oud, vanilla','Ambre Royal':'amber, vanilla, sandalwood, gold'};
const CAT=[],seen={};
const push=(n,pr,old,sh,liq,cap,tags)=>{if(seen[n]){tags.forEach(t=>seen[n].tags.includes(t)||seen[n].tags.push(t));return}seen[n]={n,pr,old,sh,liq,cap,tags:[...tags],notes:NOTES[n]||''};CAT.push(seen[n])};
Object.values(P).forEach(l=>l.forEach(p=>push(p[0],p[1],p[2],p[3],p[4],p[5],p[6])));
C.forEach(c=>push(c[0],c[1],'',c[2],c[3],c[4],[]));
const nrm=s=>[...s].map(ch=>ch.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace('’',"'")[0]||ch).join('');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hlt=(txt,q)=>{if(!q)return esc(txt);const i=nrm(txt).indexOf(q);return i<0?esc(txt):esc(txt.slice(0,i))+'<mark>'+esc(txt.slice(i,i+q.length))+'</mark>'+esc(txt.slice(i+q.length))};
const srch=$('#srch'),sq=$('#sq'),sres=$('#sres');let sAct=0,sList=[],sBack=null;
function sRun(){const raw=sq.value.trim(),q=nrm(raw),words=q.split(/\s+/).filter(Boolean);
 sList=CAT.filter(p=>{const hay=nrm(`${p.n} ${p.notes} ${p.tags.join(' ')} eau de parfum`);return words.every(w=>hay.includes(w))})
  .sort((a,b)=>(nrm(b.n).startsWith(q)-nrm(a.n).startsWith(q))||(nrm(b.n).includes(q)-nrm(a.n).includes(q)));
 sAct=0;
 $('#scount').textContent=raw?`${sList.length} result${sList.length==1?'':'s'} for “${raw}”`:`All fragrances · ${CAT.length}`;
 if(!sList.length){sres.innerHTML='';const d=document.createElement('div');d.className='snone';d.innerHTML='No fragrance matches <b></b>. Try a note like iris, rose or amber.';d.querySelector('b').textContent=`“${raw}”`;sres.appendChild(d);return}
 sres.innerHTML=sList.map((p,i)=>`<div class="sr${i?'':' act'}" role="option" data-i="${i}" style="animation-delay:${Math.min(i,8)*.03}s"><div class="th">${bottle({w:46,shape:p.sh,liq:p.liq,cap:p.cap})}</div><div><div class="nm">${hlt(p.n,q)}</div><div class="nt">${p.tags.length?esc(p.tags.join(' · '))+' · ':''}${hlt(p.notes,words.find(w=>nrm(p.notes).includes(w))||'')}</div></div><div class="pr">${esc(p.pr)}${p.old?`<s>${esc(p.old)}</s>`:''}</div><button class="vw" data-v="${i}">View</button><button class="add" data-add="${esc(p.n)}" aria-label="Add ${esc(p.n)} to bag">+</button></div>`).join('')}
function sOpen(){sBack=document.activeElement;srch.classList.add('on');document.body.style.overflow='hidden';sRun();setTimeout(()=>sq.focus(),60)}
function sClose(){srch.classList.remove('on');document.body.style.overflow='';sBack&&sBack.focus&&sBack.focus()}
function sView(p){sClose();const key=Object.keys(P).find(k=>P[k].some(x=>x[0]===p.n));
 if(key){const b=$(`#tabs [data-t="${key}"]`);const cur=b.getAttribute('aria-selected')==='true';if(!cur)b.click();
  setTimeout(()=>{const c=[...$$('#grid .card')].find(x=>x.dataset.n===p.n);if(c){c.classList.add('in');c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.remove('hl');void c.offsetWidth;c.classList.add('hl')}},cur?50:480)}
 else{const i=C.findIndex(c=>c[0]===p.n);$('#collection').scrollIntoView({behavior:'smooth'});setTimeout(()=>cGo(i),500)}}
$$('.sbtn').forEach(b=>b.onclick=sOpen);
$('#sx').onclick=sClose;
srch.addEventListener('click',e=>{if(e.target===srch)sClose();const v=e.target.closest('[data-v]');if(v)sView(sList[+v.dataset.v]);const sg=e.target.closest('.ssug button');if(sg){sq.value=sg.textContent;sRun();sq.focus()}const r=e.target.closest('.sr');if(r&&!e.target.closest('button'))sView(sList[+r.dataset.i])});
sq.addEventListener('input',sRun);
const sMark=()=>{$$('.sr').forEach((r,i)=>r.classList.toggle('act',i===sAct));const a=$('.sr.act');a&&a.scrollIntoView({block:'nearest'})};
document.addEventListener('keydown',e=>{const open=srch.classList.contains('on');
 if(!open&&((e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName))||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)))){e.preventDefault();sOpen();return}
 if(!open)return;
 if(e.key==='Escape'){e.preventDefault();sClose()}
 else if(e.key==='ArrowDown'&&sList.length){e.preventDefault();sAct=(sAct+1)%sList.length;sMark()}
 else if(e.key==='ArrowUp'&&sList.length){e.preventDefault();sAct=(sAct-1+sList.length)%sList.length;sMark()}
 else if(e.key==='Enter'&&document.activeElement===sq&&sList[sAct]){e.preventDefault();sView(sList[sAct])}});

fill();

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(e=>io.observe(e));
tab('hot',true);

/* scroll effects */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tk=false;
function onScroll(){tk=false;const y=scrollY,vh=innerHeight;
 $('#bar').classList.toggle('on',y>hero.offsetHeight*.8);
 const mr=$('#mtext').getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-mr.top)/(mr.height+vh*.35)));
 const n=Math.floor(p*mw.length*1.05);mw.forEach((w,i)=>w.classList.toggle('lit',i<n));
 if(reduce)return;
 const rr=$('#rs').getBoundingClientRect(),q=(vh-rr.top)/(vh+rr.height);
 if(q>-.2&&q<1.2){$('#rsw').style.transform=`translateX(calc(-50% + ${(q-.5)*-260}px))`;$('#rsb').style.transform=`rotate(${-30+q*40}deg) translateY(${(q-.5)*-60}px)`}
 const tr=$('#tw').getBoundingClientRect(),z=(vh-tr.top)/(vh+tr.height);if(z>0&&z<1)$('#tw').style.transform=`scale(${.9+z*.15})`;
}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
}
