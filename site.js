(function(){
  const menu=document.querySelector('.ns-menu'), nav=document.querySelector('.ns-header nav');
  if(menu) menu.addEventListener('click',()=>nav.classList.toggle('open'));
  document.querySelectorAll('.ns-header nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
})();

(function(){
  const form=document.getElementById('contactForm'); if(!form) return;
  const status=document.getElementById('formStatus'), btn=form.querySelector('button');
  const fail='Your message could not be sent. Please email contact@tefnotech.com or WhatsApp +91 93604 71562.';
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return;}
    btn.disabled=true; btn.textContent='Sending...'; status.className='tt-form-status'; status.textContent='';
    const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),15000);
    try{
      const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString(),signal:ctrl.signal});
      if(!res.ok) throw new Error('HTTP '+res.status);
      form.reset(); status.classList.add('ok'); status.textContent='Thank you. Your message has been sent and we will get back to you soon.';
    }catch(err){
      status.classList.add('err'); status.textContent=fail;
    }finally{clearTimeout(timer); btn.disabled=false; btn.textContent='Send message';}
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
