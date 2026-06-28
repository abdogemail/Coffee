gsap.registerPlugin(ScrollTrigger);

// reveal-on-scroll for any .reveal element not in hero
gsap.utils.toArray('.reveal').forEach(el=>{
  if(el.closest('.hero')) return;
  gsap.to(el,{opacity:1,y:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}});
});

gsap.utils.toArray('.roast-step').forEach((el,i)=>{
  gsap.fromTo(el,{opacity:0,x:30},{opacity:1,x:0,duration:.8,delay:i*0.05,scrollTrigger:{trigger:el,start:'top 88%'}});
});

// hero intro (home page only)
if(document.querySelector('.hero')){
  gsap.timeline({delay:.2})
    .to('.hero-eyebrow',{opacity:1,duration:.6})
    .to('.hero h1',{opacity:1,duration:.9},'-=.3')
    .to('.hero p',{opacity:1,duration:.8},'-=.4')
    .to('.cta',{opacity:1,duration:.8},'-=.5');

  gsap.utils.toArray('.steam').forEach((el,i)=>{
    gsap.to(el,{
      y:-90,x:i%2===0?14:-14,opacity:0,scaleY:1.6,duration:3.2,repeat:-1,delay:i*0.7,ease:'sine.inOut',
      onRepeat:()=>gsap.set(el,{y:0,x:0,opacity:.6,scaleY:1})
    });
  });
}

// page-hero fade in (subpages)
if(document.querySelector('.page-hero')){
  gsap.from('.page-hero .tag',{opacity:0,y:14,duration:.6,delay:.1});
  gsap.from('.page-hero h1',{opacity:0,y:20,duration:.8,delay:.2});
}

// menu tab filter (menu.html)
document.querySelectorAll('.menu-tabs span').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.menu-tabs span').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.cat;
    document.querySelectorAll('.menu-item').forEach(item=>{
      item.style.display = (cat==='all' || item.dataset.cat===cat) ? 'flex' : 'none';
    });
  });
});

// contact form (contact.html) — frontend demo only, no backend wired
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const btn = contactForm.querySelector('.submit-btn');
    btn.textContent = 'تم الإرسال ✓';
    btn.style.background = '#3ee8b5';
    setTimeout(()=>{btn.textContent='إرسال الرسالة';btn.style.background='';},2200);
  });
}

// login/signup form (frontend demo only, no real auth)
const authForm = document.getElementById('authForm');
if(authForm){
  authForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const btn = authForm.querySelector('.submit-btn');
    btn.textContent = 'جاري الدخول...';
    setTimeout(()=>{btn.textContent='تم ✓ (واجهة تجريبية)';},900);
  });
}

// mobile burger (simple toggle)
const burger = document.querySelector('.burger');
if(burger){
  burger.addEventListener('click',()=>{
    const ul = document.querySelector('nav ul');
    ul.style.display = ul.style.display==='flex' ? 'none' : 'flex';
    ul.style.position='absolute';ul.style.top='70px';ul.style.right='6%';
    ul.style.flexDirection='column';ul.style.background='#1b2420';ul.style.padding='20px 28px';
    ul.style.border='1px solid rgba(243,236,226,.14)';ul.style.borderRadius='12px';
  });
}
