(function(){
  const menu=document.querySelector('.ns-menu'), nav=document.querySelector('.ns-header nav');
  if(menu) menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu');});
  document.querySelectorAll('.ns-header nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');if(menu){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}}));
})();

(function(){
  const form=document.getElementById('enquiry'); if(!form) return;
  const status=document.getElementById('formStatus'), btn=form.querySelector('button[type=submit]');
  const pre=new URLSearchParams(location.search).get('service');
  if(pre){const box=form.querySelector('input[data-key="'+pre.replace(/[^a-z]/g,'')+'"]'); if(box){box.checked=true; setTimeout(()=>form.querySelector('input[name=name]').focus({preventScroll:true}),400);}}
  function modal(note){
    const last=document.activeElement, m=document.createElement('div');
    m.className='tt-modal'; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-labelledby','ttModalTitle');
    m.innerHTML='<div class="tt-modal-box"><div class="tt-modal-check"></div><h2 id="ttModalTitle">Thanks for reaching out</h2><p>Our team will contact you shortly.</p>'+(note?'<small>'+note+'</small>':'')+'<button class="ns-btn ns-btn-primary" type="button">Close</button></div>';
    document.body.appendChild(m); const close=()=>{m.remove(); if(last&&last.focus) last.focus();};
    m.querySelector('button').addEventListener('click',close); m.addEventListener('click',e=>{if(e.target===m) close();});
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});
    m.querySelector('button').focus();
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    status.className='tt-form-status'; status.textContent='';
    form.querySelectorAll('[data-req]').forEach(f=>f.classList.remove('is-missing'));
    const fd=new FormData(form), name=(fd.get('name')||'').trim(), phone=(fd.get('phone')||'').trim();
    const services=fd.getAll('service'), size=fd.get('size'), missing=[];
    if(!name) missing.push('your name');
    if(!services.length){missing.push('a service');form.querySelector('[data-req=service]').classList.add('is-missing');}
    if(!size){missing.push('a project size');form.querySelector('[data-req=size]').classList.add('is-missing');}
    if(phone.replace(/\D/g,'').length<10) missing.push('a valid WhatsApp number');
    if(missing.length){status.classList.add('err');status.textContent='Please add '+missing.join(', ')+'.';const first=!name?form.querySelector('input[name=name]'):!services.length?form.querySelector('[data-req=service] input'):!size?form.querySelector('[data-req=size] input'):form.querySelector('input[name=phone]');first.focus();return;}
    if(/github\.io$/.test(location.hostname)){form.reset();modal('Preview only: messages are delivered by email once the site is live on tefnotech.com.');return;}
    btn.disabled=true; btn.textContent='Sending…';
    try{
      const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()});
      if(!res.ok) throw new Error('HTTP '+res.status);
      form.reset(); modal();
    }catch(err){
      status.classList.add('err'); status.textContent='Your message could not be sent. Check your connection and try again, or email contact@tefnotech.com.';
    }finally{btn.disabled=false; btn.textContent='Send message';}
  });
})();

(function(){
  const slides=[...document.querySelectorAll('.ns-mobile-slide')];
  const dots=[...document.querySelectorAll('.ns-mobile-dots button')];
  const counter=document.querySelector('.ns-mobile-counter');
  if(!slides.length) return;
  let index=0;
  function show(i){
    index=(i+slides.length)%slides.length;
    slides.forEach((el,n)=>el.classList.toggle('is-active',n===index));
    dots.forEach((el,n)=>el.classList.toggle('active',n===index));
    if(counter) counter.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  }
  dots.forEach((dot,n)=>dot.addEventListener('click',()=>{show(n);reset();}));
  let timer=setInterval(()=>show(index+1),4200);
  function reset(){clearInterval(timer);timer=setInterval(()=>show(index+1),4200);}
})();

(function(){
 const root=document.querySelector('.ns-dashboard'); if(!root) return;
 const slides=[...root.querySelectorAll('[data-dash-slide]')], tabs=[...root.querySelectorAll('[data-dash]')], dots=[...root.querySelectorAll('[data-dash-dot]')];
 let current=0, timer;
 function show(i){current=i; slides.forEach((s,n)=>s.classList.toggle('active',n===i)); tabs.forEach((b,n)=>{b.classList.toggle('active',n===i);b.setAttribute('aria-selected',n===i?'true':'false')}); dots.forEach((b,n)=>b.classList.toggle('active',n===i));}
 function restart(){clearInterval(timer);timer=setInterval(()=>show((current+1)%slides.length),6000)}
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{show(i);restart()})); dots.forEach((b,i)=>b.addEventListener('click',()=>{show(i);restart()}));
 show(0); restart();
})();

(function(){
  const AUTO=['.ns-heading','.ns-feature-grid > *','.ns-map-showcase','.ns-parking','.ns-phone-demo-copy','.ns-mobile-slider','.ns-dashboard','.ns-real-industry > *','.ns-price-card','.ns-faq-section details','.tt-problem > *','.tt-grid > *','.tt-values li','.tt-steps li','.tt-product > *','.tt-industries li','.ns-final-cta .ns-container > *','.tt-intro-grid > div:first-child'];
  document.querySelectorAll(AUTO.join(',')).forEach(e=>{if(!e.hasAttribute('data-reveal')&&!(e.parentElement&&e.parentElement.closest('[data-reveal]'))&&!e.closest('.tt-hero-l,.tt-svc-hero2,.tt-ns-hero'))e.setAttribute('data-reveal','');});
  const els=document.querySelectorAll('[data-reveal]');
  if(!els.length||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('tt-js');
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const sibs=[...e.target.parentElement.children].filter(c=>c.hasAttribute('data-reveal'));
    e.target.style.transitionDelay=(Math.max(0,sibs.indexOf(e.target))*90)+'ms';
    e.target.classList.add('is-in'); io.unobserve(e.target);
    setTimeout(()=>{e.target.style.transitionDelay='';},1200);
  }),{rootMargin:'0px 0px -8% 0px',threshold:.12});
  els.forEach(el=>io.observe(el));
})();

(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      if(!card.classList.contains('is-in')&&card.hasAttribute('data-reveal')) return;
      const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      card.classList.add('is-tilting');
      card.style.transform='perspective(1000px) rotateX('+((.5-y)*8).toFixed(2)+'deg) rotateY('+((x-.5)*10).toFixed(2)+'deg) translateY(-6px)';
      card.style.setProperty('--gx',(x*100)+'%'); card.style.setProperty('--gy',(y*100)+'%');
    });
    card.addEventListener('pointerleave',()=>{card.classList.remove('is-tilting');card.style.transform='';});
  });
  const hero=document.querySelector('.tt-hero3d'), stage=document.querySelector('.tt-stage-inner');
  if(hero&&stage){
    hero.addEventListener('pointermove',e=>{
      const r=hero.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      stage.style.transform='rotateX('+(14-y*8).toFixed(2)+'deg) rotateY('+(-22+x*12).toFixed(2)+'deg) rotateZ(3deg)';
    });
    hero.addEventListener('pointerleave',()=>{stage.style.transform='';});
  }
})();

/* 3D building hero: floors, lift and a live route (no libraries) */
(function(){
  const cv=document.querySelector('.tt-building'); if(!cv||!cv.getContext) return;
  const ctx=cv.getContext('2d'), hero=cv.closest('.tt-hero3d'), vis=cv.parentElement;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,running=true,t0=performance.now(),mx=0,my=0,tmx=0,tmy=0;
  function size(){const d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);}
  size(); addEventListener('resize',size);
  const FL=5,SP=.62,BW=1.7,BD=1.15;
  const fy=i=>(i-2)*SP;
  const LIFT=[1.28,-.78];
  const route=[[-1.45,fy(0),.95],[-.35,fy(0),.95],[-.35,fy(0),-.78],[LIFT[0],fy(0),LIFT[1]],[LIFT[0],fy(3),LIFT[1]],[.45,fy(3),LIFT[1]],[.45,fy(3),.45],[-.95,fy(3),.45]];
  const seg=[];let total=0;for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);seg.push(l);total+=l;}
  function at(u){let d=u*total;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const a=route[i],b=route[i+1],k=d/seg[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];}d-=seg[i];}return route[route.length-1];}
  let ry=-.62,rx=.5;
  function P(p){const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
    let x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y=p[1];const y2=y*cx-z*sx,z2=y*sx+z*cx;
    const f=9,s=Math.min(W*.62,H)*.24*f/(f+z2);return[W*.5+x*s,H*.5-y2*s];}
  function line(a,b){const p=P(a),q=P(b);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);}
  function poly(pts){pts.forEach((p,i)=>{const q=P(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();}
  function draw(now){
    const t=(now-t0)/1000;
    mx+=(tmx-mx)*.06;my+=(tmy-my)*.06;
    ry=-.62+(still?0:Math.sin(t*.18)*.22)+mx*.35; rx=.5+my*.18;
    ctx.clearRect(0,0,W,H);
    // pillars
    ctx.beginPath();ctx.strokeStyle='rgba(203,169,127,.14)';ctx.lineWidth=1;
    [[-BW,-BD],[BW,-BD],[BW,BD],[-BW,BD]].forEach(c=>line([c[0],fy(0),c[1]],[c[0],fy(FL-1),c[1]]));ctx.stroke();
    // lift shaft
    ctx.beginPath();ctx.strokeStyle='rgba(217,180,127,.35)';
    [[-.12,-.12],[.12,-.12],[.12,.12],[-.12,.12]].forEach(o=>line([LIFT[0]+o[0],fy(0),LIFT[1]+o[1]],[LIFT[0]+o[0],fy(FL-1),LIFT[1]+o[1]]));ctx.stroke();
    for(let i=0;i<FL;i++){
      const y=fy(i),act=(i===0||i===3);
      ctx.beginPath();poly([[-BW,y,-BD],[BW,y,-BD],[BW,y,BD],[-BW,y,BD]]);
      ctx.fillStyle=act?'rgba(203,169,127,.10)':'rgba(203,169,127,.035)';ctx.fill();
      ctx.strokeStyle=act?'rgba(226,190,140,.7)':'rgba(203,169,127,.28)';ctx.lineWidth=act?1.4:1;ctx.stroke();
      ctx.beginPath();ctx.strokeStyle=act?'rgba(203,169,127,.28)':'rgba(203,169,127,.12)';ctx.lineWidth=1;
      line([-.55,y,-BD],[-.55,y,BD]);line([.6,y,-BD],[.6,y,BD]);line([-BW,y,0],[-.55,y,0]);line([.6,y,.2],[BW,y,.2]);line([-.55,y,-.3],[.6,y,-.3]);ctx.stroke();
    }
    // route
    ctx.save();ctx.beginPath();route.forEach((p,i)=>{const q=P(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});
    ctx.strokeStyle='rgba(240,190,120,.9)';ctx.lineWidth=2.4;ctx.setLineDash([7,9]);ctx.lineDashOffset=still?0:-t*28;ctx.shadowColor='rgba(240,170,90,.9)';ctx.shadowBlur=12;ctx.stroke();ctx.restore();
    // walker
    const u=still?.62:(t*.09)%1,w=P(at(u));
    ctx.beginPath();ctx.arc(w[0],w[1],9,0,7);ctx.fillStyle='rgba(255,200,130,.25)';ctx.fill();
    ctx.beginPath();ctx.arc(w[0],w[1],4.5,0,7);ctx.fillStyle='#ffd6a0';ctx.shadowColor='#f0a24f';ctx.shadowBlur=16;ctx.fill();ctx.shadowBlur=0;
    // start + destination
    const s0=P(route[0]);ctx.beginPath();ctx.arc(s0[0],s0[1],4,0,7);ctx.fillStyle='#7fd1ff';ctx.fill();
    const e=P(route[route.length-1]),pr=still?0:(t%1.8)/1.8;
    ctx.beginPath();ctx.arc(e[0],e[1],6+pr*18,0,7);ctx.strokeStyle='rgba(255,120,90,'+(1-pr)*.8+')';ctx.lineWidth=1.5;ctx.stroke();
    ctx.beginPath();ctx.arc(e[0],e[1],5,0,7);ctx.fillStyle='#ff6f59';ctx.fill();
    if(running&&!still) requestAnimationFrame(draw);
  }
  if(hero){
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tmx=(e.clientX-r.left)/r.width-.5;tmy=(e.clientY-r.top)/r.height-.5;vis.style.setProperty('--mx',tmx.toFixed(3));vis.style.setProperty('--my',tmy.toFixed(3));});
    hero.addEventListener('pointerleave',()=>{tmx=tmy=0;vis.style.setProperty('--mx',0);vis.style.setProperty('--my',0);});
    if('IntersectionObserver' in window) new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!running){running=true;requestAnimationFrame(draw);}running=v;}).observe(hero);
  }
  requestAnimationFrame(draw);
})();

/* scroll-linked 3D showcase, spotlight, stat counters */
(function(){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main=document.querySelector('[data-scroll3d]'), side=document.querySelector('[data-scroll3d-side]');
  if(main&&!still){
    let ticking=false;
    const upd=()=>{ticking=false;const r=main.getBoundingClientRect(),vh=innerHeight;let p=(vh-r.top)/(vh*.85);p=Math.max(0,Math.min(1,p));const q=1-p;
      main.style.transform='rotateX('+(q*32).toFixed(2)+'deg) scale('+(.84+.16*p).toFixed(3)+') translateY('+(q*60).toFixed(1)+'px)';
      if(side) side.style.transform='rotateY('+(-q*35).toFixed(2)+'deg) translateX('+(q*120).toFixed(1)+'px) translateZ('+(p*60).toFixed(1)+'px)';};
    addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});upd();
  }
  if(matchMedia('(pointer: fine)').matches) document.querySelectorAll('.tt-process,.tt-show').forEach(sec=>sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();sec.style.setProperty('--sx',(e.clientX-r.left)+'px');sec.style.setProperty('--sy',(e.clientY-r.top)+'px');}));
  const nums=document.querySelectorAll('.tt-stats strong');
  if(nums.length&&'IntersectionObserver' in window&&!still){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,m=el.textContent.match(/^(\d+)(.*)$/);if(!m)return;const end=+m[1],suf=m[2],t0=performance.now();
      const step=n=>{const k=Math.min(1,(n-t0)/1200),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}),{threshold:.6});
    nums.forEach(n=>io.observe(n));
  }
})();

/* NaviSpace isometric mall: floors, shops, escalators and people walking, with a live route */
(function(){
  const cv=document.querySelector('.tt-iso'); if(!cv||!cv.getContext) return;
  const ctx=cv.getContext('2d'), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,s=20,ox=0,oy=0,run=true;
  const FH=2.6, ZF=[0,FH,FH*2], X=12, Y=9, AT={x0:4,x1:9,y0:3.5,y1:7};
  function size(){const d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);
    s=Math.min(W/22.5,H/22);ox=W/2-1.1*s;oy=H/2-2.3*s;}
  size(); addEventListener('resize',size);
  const P=(x,y,z)=>[ox+(x-y)*s*.866,oy+(x+y)*s*.5-z*s];
  function poly(pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],p[2]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}}
  function slab(x0,y0,x1,y1,z,t,top,side1,side2){
    poly([[x0,y1,z],[x1,y1,z],[x1,y1,z-t],[x0,y1,z-t]],side1);
    poly([[x1,y0,z],[x1,y1,z],[x1,y1,z-t],[x1,y0,z-t]],side2);
    poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],top,'rgba(255,255,255,.6)',1);
  }
  function box(x0,y0,x1,y1,z0,z1,c){ // visible: top, front (y1), side (x1)
    poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c.f);
    poly([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],c.s);
    poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c.t);
  }
  const AW=['#a47843','#2f5e5a','#c46a4a','#3c5fb8','#7a8b3a','#b08a3c','#5b4a7a','#1f8a7a'];
  // shops: along back wall y (facing +y) and left wall x (facing +x)
  function shopsFor(f){const z=ZF[f],out=[];let k=f*3;
    for(let x=2;x<X-.1;x+=2.5){const x1=Math.min(X,x+2.4);out.push({a:'y',x0:x,x1,y0:0,y1:1.9,z,c:AW[(k++)%AW.length]});}
    for(let y=2;y<Y-.1;y+=2.4){const y1=Math.min(Y,y+2.3);out.push({a:'x',x0:0,x1:1.9,y0:y,y1,z,c:AW[(k++)%AW.length]});}
    out.push({a:'c',x0:0,x1:1.9,y0:0,y1:1.9,z,c:'#cfc7bb'});
    return out.sort((p,q)=>(p.x0+p.y0)-(q.x0+q.y0));}
  const SHOPS=[0,1,2].map(shopsFor);
  function drawShop(o){const h=FH-.35,z=o.z;
    if(o.a==='c'){box(o.x0,o.y0,o.x1,o.y1,z,z+h,{t:'#e9e4dc',f:'#d6cfc4',s:'#cbc3b7'});return;}
    box(o.x0,o.y0,o.x1,o.y1,z,z+h,{t:'#ece7df',f:'#d9d2c7',s:'#c9c1b5'});
    if(o.a==='y'){ // glass front at y1
      poly([[o.x0+.15,o.y1+.01,z],[o.x1-.15,o.y1+.01,z],[o.x1-.15,o.y1+.01,z+h-.55],[o.x0+.15,o.y1+.01,z+h-.55]],'rgba(170,205,210,.75)','rgba(255,255,255,.7)',1);
      poly([[o.x0+.1,o.y1+.02,z+h-.5],[o.x1-.1,o.y1+.02,z+h-.5],[o.x1-.1,o.y1+.02,z+h-.15],[o.x0+.1,o.y1+.02,z+h-.15]],o.c);
      for(let i=0;i<3;i++){const gx=o.x0+.5+i*.6;poly([[gx,o.y1-.6,z],[gx+.35,o.y1-.6,z],[gx+.35,o.y1-.6,z+.7+((i*7)%3)*.2],[gx,o.y1-.6,z+.7+((i*7)%3)*.2]],'rgba(60,70,72,.35)');}
    }else{
      poly([[o.x1+.01,o.y0+.15,z],[o.x1+.01,o.y1-.15,z],[o.x1+.01,o.y1-.15,z+h-.55],[o.x1+.01,o.y0+.15,z+h-.55]],'rgba(160,198,204,.7)','rgba(255,255,255,.7)',1);
      poly([[o.x1+.02,o.y0+.1,z+h-.5],[o.x1+.02,o.y1-.1,z+h-.5],[o.x1+.02,o.y1-.1,z+h-.15],[o.x1+.02,o.y0+.1,z+h-.15]],o.c);
    }
  }
  function floorSlab(f){const z=ZF[f],t=.28,top=f?'#f3f0eb':'#efebe4',s1='#d8d1c6',s2='#c9c1b4';
    if(f===0){slab(0,0,X,Y,z,t,top,s1,s2);return;}
    slab(0,0,X,AT.y0,z,t,top,s1,s2);slab(0,AT.y0,AT.x0,Y,z,t,top,s1,s2);slab(AT.x1,AT.y0,X,Y,z,t,top,s1,s2);}
  function rail(f){const z=ZF[f];if(!f) return;const r=.9,c='rgba(190,220,226,.35)',e='rgba(255,255,255,.85)';
    const R4=(a,b)=>poly([[a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],z+r],[a[0],a[1],z+r]],c,e,1);
    R4([AT.x0,AT.y0],[AT.x1,AT.y0]);R4([AT.x1,AT.y0],[AT.x1,Y]);R4([AT.x0,AT.y0],[AT.x0,Y]);R4([0,Y],[AT.x0,Y]);R4([AT.x1,Y],[X,Y]);R4([X,0],[X,Y]);}
  function esc(x,y0,y1,z0,z1){const w=.75;
    poly([[x,y0,z0],[x+w,y0,z0],[x+w,y1,z1],[x,y1,z1]],'#46504f');
    for(let i=1;i<10;i++){const k=i/10,y=y0+(y1-y0)*k,z=z0+(z1-z0)*k;const a=P(x,y,z),b=P(x+w,y,z);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1;ctx.stroke();}
    poly([[x+w,y0,z0],[x+w,y1,z1],[x+w,y1,z1+.8],[x+w,y0,z0+.8]],'rgba(200,225,230,.45)','rgba(255,255,255,.9)',1);}
  function tree(x,y,z,k){const b=P(x,y,z),t=P(x,y,z+1.1);ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(b[0],b[1],s*.5,s*.25,0,0,7);ctx.fill();
    ctx.strokeStyle='#6b5038';ctx.lineWidth=Math.max(1.5,s*.1);ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(t[0],t[1]);ctx.stroke();
    [[0,0,.62,'#4f7d3c'],[-.3,.25,.45,'#5f9147'],[.3,.2,.42,'#6aa152'],[0,.55,.38,'#7bb35f']].forEach(c=>{ctx.fillStyle=c[3];ctx.beginPath();ctx.arc(t[0]+c[0]*s,t[1]-c[1]*s,c[2]*s*(k||1),0,7);ctx.fill();});}
  function fountain(x,y,t){const c=P(x,y,0);ctx.fillStyle='#d6cfc4';ctx.beginPath();ctx.ellipse(c[0],c[1],s*1.5,s*.78,0,0,7);ctx.fill();
    ctx.fillStyle='#8fd0e0';ctx.beginPath();ctx.ellipse(c[0],c[1]-2,s*1.3,s*.64,0,0,7);ctx.fill();
    for(let i=0;i<5;i++){const a=i/5*6.28+t*.6,h=(.7+.15*Math.sin(t*3+i))*s;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(c[0],c[1]-4);ctx.quadraticCurveTo(c[0]+Math.cos(a)*s*.5,c[1]-h,c[0]+Math.cos(a)*s*.9,c[1]+Math.sin(a)*s*.35-2);ctx.stroke();}}
  // people
  const SK=['#e2b48a','#c99168','#a8724c','#f0c8a0','#8a5a3a'],CL=['#2f5e5a','#a47843','#c46a4a','#3c5fb8','#223233','#e9e4dc','#7a8b3a','#b05a7a','#4f6d8a','#d9b47f'];
  const UP=[[3,8.5],[3,2.75],[11.3,2.75],[11.3,8.5],[11.3,2.75],[3,2.75]];const LOOPS=[[[3,3],[10.6,3],[10.6,8.2],[3,8.2]],UP,UP];
  function loopLen(L){let t=0;for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];t+=Math.hypot(b[0]-a[0],b[1]-a[1]);}return t;}
  const LL=LOOPS.map(loopLen);
  function onLoop(f,u){const L=LOOPS[f];let d=((u%1)+1)%1*LL[f];for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l){const k=d/l;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];}d-=l;}return L[0];}
  let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  const PEOPLE=[];[16,13,11].forEach((n,f)=>{for(let i=0;i<n;i++)PEOPLE.push({f,u:rnd(),v:(rnd()<.5?-1:1)*(.008+rnd()*.012),off:(rnd()-.5)*1.1,sk:SK[(rnd()*SK.length)|0],cl:CL[(rnd()*CL.length)|0],ph:rnd()*6});});
  // a few ground strollers near the front plaza
  for(let i=0;i<7;i++)PEOPLE.push({f:0,free:true,x:6+rnd()*5,y:9.6+rnd()*1.2,vx:(rnd()-.5)*.03,sk:SK[i%5],cl:CL[(i*3)%10],ph:rnd()*6});
  function person(x,y,z,p,t,hl){const b=P(x,y,z),h=s*.9,bob=Math.abs(Math.sin(t*6+p.ph))*s*.05;
    ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.ellipse(b[0],b[1],s*.22,s*.11,0,0,7);ctx.fill();
    const lw=Math.max(1.2,s*.09),sw=Math.sin(t*6+p.ph)*s*.08;ctx.strokeStyle='#3a3f40';ctx.lineWidth=lw;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(b[0]-s*.05,b[1]-h*.42-bob);ctx.lineTo(b[0]-s*.05+sw,b[1]);ctx.moveTo(b[0]+s*.05,b[1]-h*.42-bob);ctx.lineTo(b[0]+s*.05-sw,b[1]);ctx.stroke();
    ctx.fillStyle=hl?'#a47843':p.cl;ctx.beginPath();ctx.roundRect?ctx.roundRect(b[0]-s*.13,b[1]-h*.86-bob,s*.26,h*.46,s*.08):ctx.rect(b[0]-s*.13,b[1]-h*.86-bob,s*.26,h*.46);ctx.fill();
    ctx.fillStyle=p.sk;ctx.beginPath();ctx.arc(b[0],b[1]-h*.98-bob,s*.12,0,7);ctx.fill();
    if(hl){ctx.strokeStyle='rgba(164,120,67,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b[0],b[1],s*.45+Math.sin(t*4)*s*.06,0,7);ctx.stroke();}}
  // highlighted visitor route
  const R=[[11.6,10.2,0],[8,10.2,0],[5.4,9.6,0],[5.4,8.4,0],[5.4,3.3,ZF[1]],[10.4,3.0,ZF[1]],[10.4,8.4,ZF[1]],[10.4,3.3,ZF[2]],[3,2.9,ZF[2]],[3,6.2,ZF[2]],[2.2,6.2,ZF[2]]];
  const RS=[];let RT=0;for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);RS.push(l);RT+=l;}
  function rAt(u){let d=u*RT;for(let i=0;i<RS.length;i++){if(d<=RS[i]){const a=R[i],b=R[i+1],k=d/RS[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];}d-=RS[i];}return R[R.length-1];}
  function label(x,y,z,txt,dark){const p=P(x,y,z);ctx.font='600 '+Math.max(10,s*.55)+'px Inter,sans-serif';const w=ctx.measureText(txt).width+16,hh=Math.max(20,s*1.05);
    ctx.fillStyle=dark?'#1d2b2c':'#fff';ctx.shadowColor='rgba(0,0,0,.2)';ctx.shadowBlur=10;ctx.beginPath();(ctx.roundRect?ctx.roundRect(p[0]-w/2,p[1]-hh-8,w,hh,hh/2):ctx.rect(p[0]-w/2,p[1]-hh-8,w,hh));ctx.fill();ctx.shadowBlur=0;
    ctx.fillStyle=dark?'#fff':'#1d2b2c';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,p[0],p[1]-hh/2-8);}
  function frame(now){const t=now/1000;ctx.clearRect(0,0,W,H);
    // plaza base
    slab(-1.2,-1.2,X+1.4,Y+2.6,-.3,.6,'#e3ddd3','#3a4243','#2e3536');
    for(let f=0;f<3;f++){
      floorSlab(f);
      SHOPS[f].forEach(drawShop);
      if(f===0){fountain(6.6,5.8,t);tree(10.9,5.2,0);tree(3.3,5.6,0,.9);tree(12.3,10.4,-0.02,.8);tree(1,10.3,-0.02,.85);}
      if(f===1){tree(3.2,8.6,ZF[1],.7);}
      if(f===2){tree(11.4,8.5,ZF[2],.75);}
      const list=PEOPLE.filter(p=>p.f===f).map(p=>{let x,y;if(p.free){if(!still)p.x+=p.vx;if(p.x<1||p.x>12.4)p.vx*=-1;x=p.x;y=p.y;}else{if(!still)p.u+=p.v*.25;const q=onLoop(f,p.u);x=q[0]+p.off*.35;y=q[1]+p.off*.35;}return{p,x,y};});
      list.sort((a,b)=>(a.x+a.y)-(b.x+b.y)).forEach(o=>person(o.x,o.y,ZF[f],o.p,still?0:t));
      if(f===0) esc(5.05,8.4,3.3,0,ZF[1]);
      if(f===1) esc(10.05,8.4,3.3,ZF[1],ZF[2]);
      rail(f);
    }
    // route overlay
    ctx.save();ctx.beginPath();R.forEach((p,i)=>{const q=P(p[0],p[1],p[2]+.05);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});
    ctx.strokeStyle='rgba(41,160,255,.95)';ctx.lineWidth=Math.max(2,s*.16);ctx.lineJoin='round';ctx.setLineDash([s*.45,s*.35]);ctx.lineDashOffset=still?0:-t*s*1.6;ctx.shadowColor='rgba(41,160,255,.8)';ctx.shadowBlur=12;ctx.stroke();ctx.restore();
    const u=still?.55:(t*.045)%1,v=rAt(u);person(v[0],v[1],v[2],{sk:'#e2b48a',cl:'#a47843',ph:0},still?0:t,true);
    const e=R[R.length-1],pe=P(e[0],e[1],e[2]),pr=still?0:(t%1.6)/1.6;ctx.strokeStyle='rgba(41,160,255,'+(1-pr)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(pe[0],pe[1],s*(.3+pr*.9),s*(.15+pr*.45),0,0,7);ctx.stroke();
    label(e[0],e[1],e[2]+2.1,'Café, Floor 3',true);label(R[0][0],R[0][1],1.6,'You are here');
    if(run&&!still) requestAnimationFrame(frame);}
  if('IntersectionObserver' in window) new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame);}run=v;}).observe(cv);
  requestAnimationFrame(frame);
})();

/* selected work tabs, hero fold parallax, services layer parallax */
(function(){
  const items=[...document.querySelectorAll('.tt-work-item')], panes=[...document.querySelectorAll('.tt-pane')];
  items.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.show;items.forEach(i=>{const on=i===b;i.classList.toggle('is-on',on);i.setAttribute('aria-selected',on);});panes.forEach(p=>p.classList.toggle('is-on',p.dataset.pane===k));}));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer: fine)').matches) return;
  const hero=document.querySelector('.tt-hero-l');
  if(hero){const gs=[...hero.querySelectorAll('.tt-folds .f')];hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gs.forEach((g,i)=>{g.style.transform='translate('+(x*(i+1)*-14).toFixed(1)+'px,'+(y*(i+1)*-10).toFixed(1)+'px)';});});hero.addEventListener('pointerleave',()=>gs.forEach(g=>g.style.transform=''));}
  const lay=document.querySelector('.tt-layers'), sc=document.querySelector('.tt-layers-scene');
  if(lay&&sc){lay.closest('section').addEventListener('pointermove',e=>{const r=lay.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;sc.style.transform='rotateX('+(58-y*10).toFixed(1)+'deg) rotateZ('+(-42+x*16).toFixed(1)+'deg) translateZ(-170px)';});}
})();
