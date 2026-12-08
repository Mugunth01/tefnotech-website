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
