/* Google Analytics, loaded only after the visitor accepts cookies */
(function(){
  const ID='G-QRV0QEZ29D', KEY='tt-analytics';

  function start(){
    window['ga-disable-'+ID]=false;
    if(window.gtag||location.hostname!=='tefnotech.com') return; // previews stay out of the reports
    window.dataLayer=[]; window.gtag=function(){dataLayer.push(arguments);};
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
  }

  function stop(){
    window['ga-disable-'+ID]=true;
    document.cookie.split('; ').forEach(c=>{if(c.startsWith('_ga')) document.cookie=c.split('=')[0]+'=; Max-Age=0; path=/; domain=tefnotech.com';});
  }

  function ask(){
    if(document.querySelector('.tt-cookies')) return;
    const b=document.createElement('section'); b.className='tt-cookies'; b.setAttribute('aria-label','Cookie choice');
    b.innerHTML='<style>.tt-cookies{position:fixed;right:16px;bottom:16px;z-index:150;max-width:400px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;box-shadow:var(--shadow);font-size:14px;line-height:1.6;color:#4d5c5d}.tt-cookies p{margin:0 0 14px}.tt-cookies a{color:#8a6334;text-decoration:underline}.tt-cookies div{display:flex;gap:10px}.tt-cookies button{flex:1;min-height:44px;border:1px solid #8a6334;border-radius:9px;background:#fff;color:#162122;font:inherit;font-weight:700;cursor:pointer}.tt-cookies button[value=yes]{background:#8a6334;color:#fff}@media(max-width:760px){.tt-cookies{left:16px;bottom:76px;max-width:none}}</style>'
      +'<p>We would like to use analytics cookies to see how visitors use this site. They stay off unless you accept. <a href="privacy">Privacy and cookies</a></p>'
      +'<div><button type="button" value="yes">Accept</button><button type="button" value="no">Decline</button></div>';
    b.addEventListener('click',e=>{
      const v=e.target.value; if(!v) return;
      try{localStorage.setItem(KEY,v);}catch(err){}
      b.remove(); v==='yes'?start():stop();
    });
    document.body.prepend(b);
  }

  let choice=null; try{choice=localStorage.getItem(KEY);}catch(err){}
  if(choice==='yes') start(); else if(!choice) ask();

  const change=document.getElementById('cookie-choice');
  if(change) change.addEventListener('click',ask);

  /* leads: taps on WhatsApp, phone or email, and sent enquiries */
  document.addEventListener('click',e=>{
    const a=e.target.closest('a'); if(!a||!window.gtag) return;
    const method=a.hostname==='wa.me'?'whatsapp':a.protocol==='tel:'?'phone':a.protocol==='mailto:'?'email':'';
    if(method) gtag('event','contact_click',{method:method});
  });
  const form=document.getElementById('enquiry');
  if(form) form.addEventListener('reset',()=>{if(window.gtag) gtag('event','generate_lead');}); // site.js resets the form only after it is sent
})();
