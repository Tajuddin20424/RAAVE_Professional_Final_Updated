/* Shared enhancement: local navigation, product gallery and accessibility. */
(()=>{'use strict';
const ready=()=>{
 const current=location.pathname.split('/').pop()||'home.html';
 document.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href');if(!href||href==='#'||href.startsWith('javascript:'))return;
  if(href.toLowerCase()==='index.html')a.setAttribute('href','home.html');
 });
 const main=document.getElementById('mainProductImage');
 if(main){
  const thumbs=[...document.querySelectorAll('.thumbnail[data-image],.thumb[data-image]')];
  thumbs.forEach((t,i)=>{
   if(!t.hasAttribute('tabindex'))t.tabIndex=0;
   if(t.tagName!=='BUTTON')t.setAttribute('role','button');
   t.setAttribute('aria-label',t.querySelector('img')?.alt||`View product image ${i+1}`);
   const swap=()=>{const src=t.dataset.image||t.querySelector('img')?.getAttribute('src');if(!src)return;
    const probe=new Image();probe.onload=()=>{main.src=src;main.style.opacity='1';thumbs.forEach(x=>x.classList.toggle('active',x===t))};
    probe.onerror=()=>{const fallback=t.querySelector('img')?.getAttribute('src');if(fallback){main.src=fallback;main.style.opacity='1'}};
    main.style.opacity='.7';probe.src=src;
   };
   t.addEventListener('click',swap);
   t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();swap()}});
  });
 }
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();

/* Smart navbar (hide on scroll down / show on scroll up) + footer Follow Us panel. All pages. */
(()=>{'use strict';
const init=()=>{
 const header=document.querySelector('.raave-header');
 if(header){
  /* in-flow header -> sticky, overlay header -> fixed (layout stays the same) */
  header.style.position=getComputedStyle(header).position==='relative'?'sticky':'fixed';
  header.style.top='0';
  let last=window.pageYOffset,ticking=false;
  const overlayOpen=()=>document.body.classList.contains('no-scroll')||document.querySelector('.menu-overlay.active,.search-overlay.active');
  const update=()=>{
   ticking=false;
   const y=Math.max(window.pageYOffset,0),d=y-last;
   if(overlayOpen())return;
   if(y<=0){header.classList.remove('header-hidden');last=y;}
   else if(Math.abs(d)>=6){
    if(d>0&&y>header.offsetHeight)header.classList.add('header-hidden');
    else if(d<0)header.classList.remove('header-hidden');
    last=y;
   }
  };
  update();
  window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 }
 const toggle=document.getElementById('followToggle'),panel=document.getElementById('followSocial');
 if(toggle&&panel){
  const set=open=>{panel.hidden=!open;toggle.setAttribute('aria-expanded',open);if(open)panel.scrollIntoView({behavior:'smooth',block:'nearest'})};
  toggle.addEventListener('click',()=>set(panel.hidden));
  panel.querySelector('.follow-close')?.addEventListener('click',()=>{set(false);toggle.focus()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)set(false)});
 }
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* =========================================================
   PAGE DRAWER (all pages)
   login.html ar email1.html jekhan thekei khola hok
   (header "Log In", footer "Sign up" / "emails" ba onno link),
   page ta DAN PASH theke screen er ORDEK (50%) jure ashe.
   Drawer er vitore login.html <-> email1.html link gulo
   drawer er vitorei khule. Onno page er link pura page e jay
   (login.html / email1.html er nicher "DRAWER MODE" script).
   Mobile (768px er kom) e drawer pura screen.
========================================================= */
(()=>{'use strict';
const PAGES=['login.html','email1.html'];
const fileOf=href=>(href||'').split(/[?#]/)[0].split('/').pop();
const init=()=>{
 if(PAGES.indexOf(fileOf(location.pathname))!==-1||window.self!==window.top)return; /* nijer vitore drawer na */
 const css=document.createElement('style');
 css.textContent=`
.rd-overlay{position:fixed;inset:0;z-index:9000;visibility:hidden;background:rgba(0,0,0,.6);opacity:0;transition:opacity .4s ease,visibility .4s ease}
.rd-overlay.active{visibility:visible;opacity:1}
.rd-panel{position:absolute;top:0;right:0;width:50vw;min-width:480px;height:100%;background:#080808;border-left:1px solid rgba(200,154,93,.35);box-shadow:-20px 0 60px rgba(0,0,0,.55);transform:translateX(100%);transition:transform .45s cubic-bezier(.22,.61,.36,1)}
.rd-overlay.active .rd-panel{transform:none}
.rd-frame{display:block;width:100%;height:100%;border:0;background:#080808}
.rd-close{position:absolute;top:22px;right:24px;z-index:2;width:46px;height:46px;display:flex;align-items:center;justify-content:center;border:1px solid #c89a5d;border-radius:50%;background:rgba(8,8,8,.85);color:#c89a5d;font-size:26px;line-height:1;cursor:pointer;transition:background .3s ease,color .3s ease,transform .3s ease}
.rd-close:hover{background:#c89a5d;color:#080808;transform:rotate(90deg)}
html.rd-lock,html.rd-lock body{overflow:hidden}
@media (max-width:768px){.rd-panel{width:100vw;min-width:0;border-left:0}.rd-close{top:14px;right:14px;width:40px;height:40px;font-size:22px}}`;
 document.head.appendChild(css);
 const ov=document.createElement('div');
 ov.className='rd-overlay';ov.id='raaveDrawer';
 ov.innerHTML='<aside class="rd-panel" role="dialog" aria-modal="true" aria-label="RAAVE account"><button class="rd-close" type="button" aria-label="Close">&times;</button><iframe class="rd-frame" title="RAAVE account"></iframe></aside>';
 document.body.appendChild(ov);
 const frame=ov.querySelector('.rd-frame'),btn=ov.querySelector('.rd-close'),root=document.documentElement;
 let opener=null,timer=null;
 const open=(href,from)=>{
  clearTimeout(timer);opener=from||null;
  frame.src=href;
  ov.classList.add('active');root.classList.add('rd-lock');
  setTimeout(()=>btn.focus(),450);
 };
 const close=()=>{
  if(!ov.classList.contains('active'))return;
  ov.classList.remove('active');root.classList.remove('rd-lock');
  timer=setTimeout(()=>{frame.src='about:blank'},450); /* porer bar abar shuru theke */
  if(opener)opener.focus();
 };
 window.raaveOpenLogin=from=>open('login.html',from);
 /* jekono jaigar login.html / email1.html link */
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||ov.contains(a))return;
  if(PAGES.indexOf(fileOf(a.getAttribute('href')))===-1)return;
  e.preventDefault();open(a.getAttribute('href'),a);
 });
 btn.addEventListener('click',close);
 ov.addEventListener('click',e=>{if(e.target===ov)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 window.addEventListener('message',e=>{if(e.data==='raave-drawer-close')close()});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* =========================================================
   FOOTER PANELS (all pages)
   Footer er "call", "email", "Sign up", "emails" link
   notun page e na giye, Log In er moto dan pash theke panel e khule.
   Link kon page e jay, sei onujayi panel:
     contact_us.html          -> Call Us
     email_us.html, email.html -> Email Us (form)
     email1.html              -> Create Your Account (form)
     login.html               -> Identification (Log In panel)
   JavaScript bondho thakle link aager motoi page e niye jabe.
   Pash: "call" ar "email" (HELP) BAM pash theke ashe,
   "Sign up" ar "emails" DAN pash theke (Log In er moto).
========================================================= */
(()=>{'use strict';
const root=document.documentElement;
const CLOSE_SVG='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l16 16M20 4 4 20"/></svg>';
const GOOGLE_SVG='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.27 5.48-4.79 7.18l7.73 6C44.39 38.03 46.98 31.88 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.51 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6C30.03 37.65 27.26 38.5 24 38.5c-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const EYE='<svg class="lp-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg><svg class="lp-eye-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>';

/* ---------- Panel er vitorer lekha (mul page theke hubohu) ---------- */
const CONTENT={
 call:{title:'Call Us',html:`
<p class="rp-lead">Whenever You Like, Raave Client Advisors Will Be Delighted To Assist You.</p>
<a class="lp-signin rp-btn" href="tel:+8800000000000"><i class="fa-solid fa-mobile-screen"></i> +880 0000 000000</a>
<p class="rp-hours">Monday-Saturday : 10am - 5pm</p>
<div class="rp-options">
 <a class="rp-option" href="email.html" data-rp-open="email"><i class="fa-regular fa-envelope"></i><span>Send An Email</span></a>
 <a class="rp-option" href="#"><i class="fa-regular fa-calendar"></i><span>Apple Message</span></a>
 <a class="rp-option" href="https://wa.me/8801867370111" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i><span>WhatsApp Message</span></a>
</div>
<div class="rp-help">
 <p class="rp-help-title">Need Help ?</p>
 <a href="Ravve_website4.html#faqs">FAQ</a>
 <a href="raave_website9.html">Care Service</a>
 <a href="#">Find A Store</a>
</div>`},

 email:{title:'Email us',html:`
<p class="rp-lead">Please provide the following information and our Client Advisors will respond to your query as soon as possible. You can also visit our <a href="Ravve_website4.html#faqs">FAQ section</a>.</p>
<form class="lp-form rp-form" id="rpEmailForm" novalidate>
 <p class="lp-mandatory">Mandatory fields*</p>
 <label for="rpEuTitle">Title*</label>
 <div class="rp-select"><select id="rpEuTitle" name="title" required><option value="">Select</option><option>Mr</option><option>Mrs</option><option>Ms</option><option>Mx</option></select></div>
 <label for="rpEuFirst">First Name*</label><input id="rpEuFirst" name="firstName" type="text" autocomplete="given-name" required>
 <label for="rpEuLast">Last Name*</label><input id="rpEuLast" name="lastName" type="text" autocomplete="family-name" required>
 <label for="rpEuEmail">Email*</label><input id="rpEuEmail" name="email" type="email" autocomplete="email" required>
 <label for="rpEuPhone">Phone Number</label><input id="rpEuPhone" name="phone" type="tel" autocomplete="tel">
 <label for="rpEuSubject">Subject*</label>
 <div class="rp-select"><select id="rpEuSubject" name="subject" required><option value="">Select</option><option>Product information</option><option>Order</option><option>Delivery</option><option>Returns and exchanges</option><option>Other</option></select></div>
 <label for="rpEuMessage">Your Message*</label><textarea id="rpEuMessage" name="message" rows="6" required></textarea>
 <p class="lp-message rp-error" hidden>Please fill in all the mandatory fields with valid information.</p>
 <button class="lp-signin" type="submit">Send</button>
</form>
<p class="rp-success" hidden>Thank you. Your message has been sent. Our Client Advisors will respond as soon as possible.</p>`},

 register:{title:'Create Your Account',html:`
<button class="lp-google rp-google" type="button">${GOOGLE_SVG}Sign In with Google</button>
<p class="rp-lead rp-gap">Create an account to have access to a personalized experience.</p>
<p class="rp-small">Already have an account? <a href="login.html" data-rp-login>Log in here.</a></p>
<form class="lp-form rp-form" id="rpRegisterForm">
 <p class="lp-mandatory">Required fields*</p>
 <label for="rpRgEmail">Email *</label><input id="rpRgEmail" type="email" placeholder="yourname@domain.com" autocomplete="email" required>
 <label for="rpRgConfirm">Confirm Email *</label><input id="rpRgConfirm" type="email" placeholder="Confirm your email address" required>
 <label for="rpRgPassword">Password *</label>
 <div class="lp-pass"><input id="rpRgPassword" type="password" placeholder="Create password" autocomplete="new-password" minlength="8" required><button class="lp-eye" type="button" aria-label="Show password" aria-pressed="false">${EYE}</button></div>
 <label for="rpRgTitle">Title *</label>
 <div class="rp-select"><select id="rpRgTitle" required><option value="">Select your title</option><option value="Mr">Mr.</option><option value="Mrs">Mrs.</option><option value="Ms">Ms.</option><option value="Dr">Dr.</option><option value="Other">Other</option></select></div>
 <label for="rpRgFirst">First Name *</label><input id="rpRgFirst" type="text" placeholder="First Name" autocomplete="given-name" required>
 <label for="rpRgLast">Last Name *</label><input id="rpRgLast" type="text" placeholder="Last Name" autocomplete="family-name" required>
 <label for="rpRgCountry">Country *</label>
 <div class="rp-select"><select id="rpRgCountry" required><option value="">Please select your country</option><option value="BD">Bangladesh</option><option value="IN">India</option><option value="US">United States</option><option value="GB">United Kingdom</option><option value="AE">United Arab Emirates</option><option value="CA">Canada</option><option value="AU">Australia</option><option value="OTHER">Other</option></select></div>
 <label for="rpRgPhone">Phone Number</label>
 <div class="rp-phone"><div class="rp-select"><select id="rpRgDial" aria-label="Country calling code"><option value="+1">+1</option><option value="+880">+880</option><option value="+91">+91</option><option value="+44">+44</option><option value="+971">+971</option><option value="+61">+61</option></select></div><input id="rpRgPhone" type="tel" placeholder="000-000-0000" autocomplete="tel-national"></div>
 <label for="rpRgDob">Date of Birth</label><input id="rpRgDob" type="text" placeholder="DD/MM/YYYY" inputmode="numeric" maxlength="10">
 <div class="rp-check"><input type="checkbox" id="rpRgSubscribe"><label for="rpRgSubscribe">Subscribe to receive Raave emails. By subscribing, you agree to our Privacy Policy.</label></div>
 <button class="lp-signin" type="submit">Continue</button>
 <p class="rp-small">You will receive an activation code by email to validate your account creation.</p>
 <p class="lp-message rp-msg" role="status" aria-live="polite"></p>
</form>`}
};

/* ---------- Panel banano + khola/bondho ---------- */
const panels={};
let current=null,opener=null;

const close=()=>{
 if(!current)return;
 current.classList.remove('active');root.classList.remove('lp-lock');current=null;
 if(opener){opener.focus();opener=null}
};

/* KON PASH THEKE KHULBE
   side = 'left'  : footer er HELP "call / email" link
   side = 'right' : footer er EMAIL SIGN UP "Sign up / emails" link
   Panel er vitor theke onno panel khulle (Call Us -> Send An Email)
   side deya hoy na, tai aager pash theke-i ashe. */
let side='right';

const setSide=(ov,newSide)=>{
 const panel=ov.querySelector('.lp-panel');
 if(ov.classList.contains('rp-left')===(newSide==='left'))return;
 /* pash bodlanor somoy animation ek muhurto bondho, na hole panel
    porda'r vitor diye onno pash theke hete ashe */
 panel.style.transition='none';
 ov.classList.toggle('rp-left',newSide==='left');
 void panel.offsetWidth;
 panel.style.transition='';
};

const open=(name,from,newSide)=>{
 if(newSide)side=newSide;
 if(name==='login'){
  if(typeof window.raaveOpenLogin!=='function')return false;
  const keep=from||opener;close();window.raaveOpenLogin(keep);return true;
 }
 const ov=panels[name]||(panels[name]=build(name));
 if(!ov)return false;
 if(current&&current!==ov)current.classList.remove('active');
 if(from)opener=from;
 if(!ov.classList.contains('active'))setSide(ov,side);
 void ov.offsetWidth;
 ov.classList.add('active');root.classList.add('lp-lock');current=ov;
 setTimeout(()=>{const f=ov.querySelector('.lp-inner input, .lp-inner select, .lp-google');if(f)f.focus()},400);
 return true;
};

function build(name){
 const c=CONTENT[name];if(!c)return null;
 const id='rp'+name.charAt(0).toUpperCase()+name.slice(1)+'Panel';
 const ov=document.createElement('div');
 ov.className='lp-overlay rp-overlay';ov.id=id;
 ov.innerHTML=`<aside class="lp-panel" role="dialog" aria-modal="true" aria-labelledby="${id}Title"><div class="lp-inner"><div class="lp-top"><h2 id="${id}Title">${c.title}</h2><button class="lp-close" type="button" aria-label="Close">${CLOSE_SVG}</button></div>${c.html}</div></aside>`;
 document.body.appendChild(ov);
 const q=s=>ov.querySelector(s);
 q('.lp-close').addEventListener('click',close);
 ov.addEventListener('click',e=>{if(e.target===ov)close()});
 /* panel er vitor theke onno panel (Send An Email / Log in here) */
 ov.querySelectorAll('[data-rp-open]').forEach(a=>a.addEventListener('click',e=>{if(open(a.dataset.rpOpen))e.preventDefault()}));
 ov.querySelectorAll('[data-rp-login]').forEach(a=>a.addEventListener('click',e=>{if(open('login'))e.preventDefault()}));
 if(name==='email')wireEmail(q);
 if(name==='register')wireRegister(q);
 return ov;
}

/* Email Us form (email_us.html er moto) */
function wireEmail(q){
 const form=q('#rpEmailForm'),err=q('.rp-error'),ok=q('.rp-success');
 form.addEventListener('submit',e=>{
  e.preventDefault();
  let valid=true;
  form.querySelectorAll('[required]').forEach(f=>{if(!f.value.trim()||!f.checkValidity())valid=false});
  err.hidden=valid;
  if(!valid)return;
  form.reset();form.hidden=true;ok.hidden=false;
 });
}

/* Create Your Account form (email1.html er moto) */
function wireRegister(q){
 const form=q('#rpRegisterForm'),msg=q('.rp-msg'),pass=q('#rpRgPassword'),eye=q('.lp-eye');
 eye.addEventListener('click',()=>{
  const show=pass.type==='password';pass.type=show?'text':'password';
  eye.classList.toggle('shown',show);eye.setAttribute('aria-label',show?'Hide password':'Show password');eye.setAttribute('aria-pressed',String(show));
 });
 const codes={BD:'+880',IN:'+91',US:'+1',GB:'+44',AE:'+971',CA:'+1',AU:'+61'};
 q('#rpRgCountry').addEventListener('change',function(){if(codes[this.value])q('#rpRgDial').value=codes[this.value]});
 const say=(t,good)=>{msg.textContent=t;msg.classList.toggle('rp-good',!!good)};
 q('.rp-google').addEventListener('click',()=>say('Google Sign In requires OAuth backend integration.',true));
 form.addEventListener('submit',function(e){
  e.preventDefault();say('');
  if(!this.reportValidity())return;
  if(q('#rpRgEmail').value.trim().toLowerCase()!==q('#rpRgConfirm').value.trim().toLowerCase())return say('Email addresses do not match.');
  if(pass.value.length<8)return say('Password must be at least 8 characters.');
  const dob=q('#rpRgDob').value.trim();
  if(dob){
   const m=dob.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
   if(!m)return say('Enter date of birth as DD/MM/YYYY.');
   const d=+m[1],mo=+m[2],y=+m[3],date=new Date(y,mo-1,d);
   if(date.getFullYear()!==y||date.getMonth()!==mo-1||date.getDate()!==d||date>new Date())return say('Please enter a valid date of birth.');
  }
  say('Form validated. Registration requires backend integration.',true);
 });
}

/* ---------- Footer link gulo ----------
   Ekhon panel khole na: link sorasori nijer page e jay
     call   -> call.html
     email  -> email_us.html
     Sign up / emails -> email1.html
   Sob page er footer e "call" link contact_us.html chilo,
   tai ekhane ek jaigai call.html kore dewa holo (sob page
   alada kore bodlate hoy na). */
const init=()=>{
 document.querySelectorAll('footer .footer-help-text a[href="contact_us.html"]').forEach(a=>{
  a.setAttribute('href','call.html');
 });
 /* EMAIL SIGN UP: "Sign up" ar "emails" dutoi email1.html
    (onno page gulote egulo login.html / email.html e chilo) */
 document.querySelectorAll('footer a.footer-hover-link').forEach(a=>{
  a.setAttribute('href','email1.html');
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current)close()});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* =========================================================
   COOKIES + LEGAL (footer link)
   - footer er "Legal & Privacy" -> legal.html (Privacy Policy tab)
   - footer er "Cookies" -> "Your Cookie Preferences" popup
   - choice browser e save thake (localStorage: raaveCookiePrefs)
   - onno jaygay button e data-open-cookies dile-o popup khule
========================================================= */
(function(){
var KEY='raaveCookiePrefs';
var CATS=[
 {id:'functional',title:'Functional cookies (non-optional)',locked:true,
  text:'These cookies are needed for the website to work properly. They remember your menu position, selected size, wishlist and account session, and help keep the website secure. They cannot be turned off.'},
 {id:'statistics',title:'Statistical analysis cookies',
  text:'These cookies help us understand how visitors use the website (number of visitors, pages viewed, time spent) so we can improve it. By accepting them, you help us make RAAVE better.'},
 {id:'personal',title:'Cookies to personalise the RAAVE experience',
  text:'These cookies let us suggest pieces, services and content that match your preferences, online and during private appointments.'},
 {id:'ads',title:'Advertising and social media cookies',
  text:'These cookies help show RAAVE content on other websites and social networks, matched to your interests, and measure our campaigns. If you refuse them, you may still see advertising, but it will be less relevant to you.'}
];
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}

var css='\
.rv-ck-overlay{position:fixed;inset:0;z-index:7000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.72);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s linear .35s}\
.rv-ck-overlay.open{opacity:1;visibility:visible;transition:opacity .35s ease,visibility 0s}\
.rv-ck-card{position:relative;width:100%;max-width:1060px;max-height:calc(100vh - 40px);overflow-y:auto;padding:52px 60px 40px;background:#0b0b0b;border:1px solid rgba(209,165,116,.4);border-radius:14px;box-shadow:0 0 0 6px #050505,0 0 0 7px rgba(209,165,116,.22),0 30px 80px rgba(0,0,0,.7);color:#fff;font-family:"Inter","Segoe UI",Arial,sans-serif;transform:translateY(18px) scale(.98);transition:transform .45s cubic-bezier(.22,1,.36,1)}\
.rv-ck-overlay.open .rv-ck-card{transform:none}\
.rv-ck-close{position:absolute;top:18px;right:18px;width:38px;height:38px;padding:0;border:1px solid rgba(209,165,116,.45);border-radius:50%;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;transition:color .3s,border-color .3s,transform .3s}\
.rv-ck-close:hover{color:#d1a574;border-color:#d1a574;transform:rotate(90deg)}\
.rv-ck-card h2{margin:0;padding-bottom:26px;border-bottom:1px solid rgba(209,165,116,.2);font-family:"Times New Roman",Tinos,Times,serif;font-size:clamp(24px,2.2vw,32px);font-weight:400;letter-spacing:1px;text-transform:uppercase}\
.rv-ck-card p.rv-ck-p{margin:22px 0 0;color:#bdbdbd;font-size:15px;line-height:1.7}\
.rv-ck-card p.rv-ck-p strong{color:#fff;font-weight:500}\
.rv-ck-list{margin:28px 0 0;padding:0;list-style:none}\
.rv-ck-item{display:flex;gap:22px;align-items:flex-start;margin-bottom:24px}\
.rv-ck-switch{flex:0 0 auto;display:flex;gap:4px}\
.rv-ck-switch button{width:44px;height:44px;padding:0;display:flex;align-items:center;justify-content:center;border:1px solid rgba(209,165,116,.25);background:#161616;color:#777;font-size:16px;cursor:pointer;transition:background .25s,color .25s,border-color .25s}\
.rv-ck-switch button:first-child{border-radius:10px 0 0 10px}\
.rv-ck-switch button:last-child{border-radius:0 10px 10px 0}\
.rv-ck-switch button.on-no{background:linear-gradient(135deg,#8e1f24,#c8343b);color:#fff;border-color:#e0545a}\
.rv-ck-switch button.on-yes{background:linear-gradient(135deg,#806440,#b58d59);color:#fff;border-color:#d1a574}\
.rv-ck-switch.locked button{cursor:not-allowed;opacity:.55}\
.rv-ck-item h3{margin:0 0 6px;font-size:16px;font-weight:600;color:#fff}\
.rv-ck-item p{margin:0;color:#b5b5b5;font-size:14.5px;line-height:1.65}\
.rv-ck-actions{display:flex;gap:14px;margin-top:34px}\
.rv-ck-actions button{flex:1;height:58px;border-radius:999px;font-family:inherit;font-size:16px;cursor:pointer;transition:filter .3s,border-color .3s,color .3s}\
.rv-ck-back{border:1px solid rgba(209,165,116,.55);background:transparent;color:#fff}\
.rv-ck-back:hover{border-color:#d1a574;color:#d1a574}\
.rv-ck-save{border:0;background:linear-gradient(90deg,#644f32 0%,#806440 35%,#9a7a4c 65%,#b58d59 100%);color:#fff;font-weight:600}\
.rv-ck-save:hover{filter:brightness(1.15)}\
.rv-ck-link{color:#d1a574;text-decoration:underline;text-underline-offset:3px}\
.rv-ck-note{margin:30px 0 0;padding-top:24px;border-top:1px solid rgba(209,165,116,.16);color:#bdbdbd;font-size:14.5px;line-height:1.75}\
.rv-ck-note a{color:#fff;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(209,165,116,.6);transition:color .3s}\
.rv-ck-note a:hover{color:#d1a574}\
.rv-ck-toast{position:fixed;left:50%;bottom:28px;z-index:7001;padding:14px 22px;background:#17120c;border:1px solid #c99a53;color:#fff;font-family:"Inter","Segoe UI",Arial,sans-serif;font-size:13px;transform:translate(-50%,100px);opacity:0;transition:.3s ease}\
.rv-ck-toast.show{transform:translate(-50%,0);opacity:1}\
body.rv-ck-lock{overflow:hidden}\
@media (max-width:640px){.rv-ck-card{padding:56px 20px 24px}.rv-ck-item{gap:14px}.rv-ck-switch button{width:38px;height:38px}.rv-ck-actions{flex-direction:column-reverse}.rv-ck-actions button{height:52px}}';

var overlay,state,lastFocus;
function build(){
 if(overlay)return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var items=CATS.map(function(c){
  return '<li class="rv-ck-item"><div class="rv-ck-switch'+(c.locked?' locked':'')+'" role="group" aria-label="'+c.title+'">'+
   '<button type="button" data-cat="'+c.id+'" data-val="0" aria-label="Refuse"'+(c.locked?' disabled':'')+'>&#10005;</button>'+
   '<button type="button" data-cat="'+c.id+'" data-val="1" aria-label="Accept"'+(c.locked?' disabled':'')+'>&#10003;</button></div>'+
   '<div><h3>'+c.title+'</h3><p>'+c.text+'</p></div></li>';
 }).join('');
 overlay=document.createElement('div');
 overlay.className='rv-ck-overlay';
 overlay.setAttribute('aria-hidden','true');
 overlay.innerHTML='<div class="rv-ck-card" role="dialog" aria-modal="true" aria-labelledby="rvCkTitle">'+
  '<button class="rv-ck-close" type="button" aria-label="Close">&times;</button>'+
  '<h2 id="rvCkTitle">Your Cookie Preferences</h2>'+
  '<p class="rv-ck-p"><strong>What is a cookie?</strong></p>'+
  '<p class="rv-ck-p">A cookie is a small text file saved on your computer, tablet or phone when you visit a website. It lets the website recognise your device during its period of validity, which never exceeds 13 months.</p>'+
  '<p class="rv-ck-p">You can accept or refuse the cookies below using the buttons provided. Read more in our <a class="rv-ck-link" href="legal.html#cookies">Cookie Policy</a>.</p>'+
  '<ul class="rv-ck-list">'+items+'</ul>'+
  '<div class="rv-ck-actions"><button class="rv-ck-back" type="button">Back</button><button class="rv-ck-save" type="button">Save</button></div>'+
  '<p class="rv-ck-note">You can change your preferences at any time from the "Cookies" link, or from the "Privacy Policy" section of the "LEGAL &amp; PRIVACY" page. Both links are at the bottom of every RAAVE page.<br>'+
  '<a href="legal.html#cookies">See the list of cookies used on our site</a><br>'+
  'For more information on our cookie policy, please click <a href="legal.html#privacy-4">here</a></p></div>';
 document.body.appendChild(overlay);
 overlay.addEventListener('click',function(e){
  if(e.target===overlay||e.target.closest('.rv-ck-close')||e.target.closest('.rv-ck-back')){close();return}
  var b=e.target.closest('.rv-ck-switch button');
  if(b&&!b.disabled){state[b.getAttribute('data-cat')]=b.getAttribute('data-val')==='1';paint();return}
  if(e.target.closest('.rv-ck-save')){state.savedAt=new Date().toISOString();save(state);close();toast('Your cookie preferences have been saved.')}
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&overlay.classList.contains('open'))close()});
}
function paint(){
 overlay.querySelectorAll('.rv-ck-switch button').forEach(function(b){
  var on=!!state[b.getAttribute('data-cat')],yes=b.getAttribute('data-val')==='1';
  b.classList.toggle('on-yes',yes&&on);b.classList.toggle('on-no',!yes&&!on);
  b.setAttribute('aria-pressed',(yes===on)?'true':'false');
 });
}
function open(){
 build();
 var saved=load()||{};
 state={functional:true,statistics:!!saved.statistics,personal:!!saved.personal,ads:!!saved.ads};
 paint();
 lastFocus=document.activeElement;
 overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');
 document.body.classList.add('rv-ck-lock');
 setTimeout(function(){var c=overlay.querySelector('.rv-ck-close');if(c)c.focus()},50);
}
function close(){
 overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');
 document.body.classList.remove('rv-ck-lock');
 if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
function toast(msg){
 var t=document.createElement('div');t.className='rv-ck-toast';t.textContent=msg;document.body.appendChild(t);
 requestAnimationFrame(function(){t.classList.add('show')});
 setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove()},400)},2400);
}
window.raaveOpenCookies=open;

function wire(){
 document.querySelectorAll('.footer-bottom a, footer a').forEach(function(a){
  var txt=(a.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
  if(txt==='legal & privacy'){a.setAttribute('href','legal.html#privacy')}
  else if(txt==='cookies'){
   a.setAttribute('href','#cookies');a.setAttribute('role','button');
   a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open()});
  }
 });
 document.querySelectorAll('[data-open-cookies]').forEach(function(b){
  if(b.__rvCk)return;b.__rvCk=true;
  b.addEventListener('click',function(e){e.preventDefault();open()});
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
})();