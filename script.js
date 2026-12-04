document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());

  const b=document.querySelector('.menu-toggle'),n=document.querySelector('#site-nav');
  if(b&&n){
    b.addEventListener('click',()=>{
      let o=n.classList.toggle('open');
      b.setAttribute('aria-expanded',o);
    });
    n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      n.classList.remove('open');
      b.setAttribute('aria-expanded','false');
    }));
  }

  let q=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i=document.querySelectorAll('.reveal');
  if(!q&&'IntersectionObserver'in window){
    let o=new IntersectionObserver(e=>e.forEach(x=>{
      if(x.isIntersecting){
        x.target.classList.add('is-visible');
        o.unobserve(x.target);
      }
    }),{threshold:.12});
    i.forEach(x=>o.observe(x));
  }else{
    i.forEach(x=>x.classList.add('is-visible'));
  }

  let f=document.querySelector('[data-mailto]');
  if(f){
    f.addEventListener('submit',e=>{
      e.preventDefault();
      let d=new FormData(f),
          s=`Portfolio enquiry from ${d.get('name')}`,
          m=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`;
      location.href=`mailto:emilrichard252@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(m)}`;
    });
  }

  if(!q&&matchMedia('(hover: hover)').matches){
    document.querySelectorAll('.case-visual,.portrait-mark,.case-frame,.circle-link').forEach(el=>{
      el.addEventListener('mousemove',e=>{
        const r=el.getBoundingClientRect(),
              x=(e.clientX-r.left)/r.width-.5,
              y=(e.clientY-r.top)/r.height-.5;
        el.style.setProperty('--rx',`${(-y*7).toFixed(2)}deg`);
        el.style.setProperty('--ry',`${(x*7).toFixed(2)}deg`);
      });
      el.addEventListener('mouseleave',()=>{
        el.style.setProperty('--rx','0deg');
        el.style.setProperty('--ry','0deg');
      });
    });
  }

  if(!q){
    const secs=[...document.querySelectorAll('main>section:not(.reveal)')];
    let raf=0;
    const upd=()=>{
      raf=0;
      document.body.classList.toggle('is-scrolled',scrollY>60);
      const vh=innerHeight||900;
      secs.forEach(s=>{
        const r=s.getBoundingClientRect(),
              c=r.top+r.height/2-vh/2,
              p=Math.max(-1,Math.min(1,c/vh));
        s.style.setProperty('--sy',`${(p*-10).toFixed(1)}px`);
      });
    };
    const onScroll=()=>{if(!raf)raf=requestAnimationFrame(upd)};
    addEventListener('scroll',onScroll,{passive:true});
    addEventListener('resize',onScroll,{passive:true});
    upd();
  }
});
