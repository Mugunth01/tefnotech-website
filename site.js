(function(){
  const menu=document.querySelector('.ns-menu'), nav=document.querySelector('.ns-header nav');
  if(menu) menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu');});
  document.querySelectorAll('.ns-header nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');if(menu){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}}));
})();

(function(){
  const form=document.getElementById('enquiry'); if(!form) return;
  const pre=new URLSearchParams(location.search).get('service');
  if(pre){const box=form.querySelector('input[data-key="'+pre.replace(/[^a-z]/g,'')+'"]'); if(box){box.checked=true; setTimeout(()=>form.querySelector('input[name=name]').focus({preventScroll:true}),400);}}
  const status=document.getElementById('formStatus');
  const WA='919360471562';
  form.addEventListener('submit',e=>{
    e.preventDefault();
    status.className='tt-form-status'; status.textContent='';
    form.querySelectorAll('[data-req]').forEach(f=>f.classList.remove('is-missing'));
    const fd=new FormData(form), name=(fd.get('name')||'').trim(), phone=(fd.get('phone')||'').trim();
    const services=fd.getAll('service'), size=fd.get('size');
    const missing=[];
    if(!name) missing.push('your name');
    if(!services.length){missing.push('a service');form.querySelector('[data-req=service]').classList.add('is-missing');}
    if(!size){missing.push('a project size');form.querySelector('[data-req=size]').classList.add('is-missing');}
    if(phone.replace(/\D/g,'').length<10) missing.push('a valid WhatsApp number');
    if(missing.length){status.classList.add('err');status.textContent='Please add '+missing.join(', ')+'.';const first=!name?form.querySelector('input[name=name]'):!services.length?form.querySelector('[data-req=service] input'):!size?form.querySelector('[data-req=size] input'):form.querySelector('input[name=phone]');first.focus();return;}
    const text='Hi TEFNO Tech, I am '+name+'.\nI am interested in: '+services.join(', ')+'.\nProject size: '+size+'.\nMy WhatsApp: '+phone;
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank','noopener');
    try{fetch('/',{method:'POST',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()}).catch(()=>{});}catch(_){}
    status.classList.add('ok'); status.textContent='WhatsApp is open with your enquiry. Tap send there and we will reply soon.';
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
