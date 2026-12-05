(() => {
 const body=document.body,nav=document.querySelector('#nav'),menu=document.querySelector('.menu-toggle'),progress=document.querySelector('.scroll-line span');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE':'MENU'});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='MENU'}));
 const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project-card')];
 function applyFilter(value){filters.forEach(b=>{const active=b.dataset.filter===value;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});cards.forEach(card=>card.classList.toggle('is-hidden',value!=='all'&&card.dataset.kind!==value))}
 filters.forEach(b=>b.addEventListener('click',()=>applyFilter(b.dataset.filter)));applyFilter('analytics');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const reveal=document.querySelectorAll('.intro-grid,.project-card,.method-step,.tool-list article,.journey-row');
 if('IntersectionObserver'in window&&!reduced){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -25px'});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('is-visible'));
 let raf=false;const update=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';raf=false};addEventListener('scroll',()=>{if(!raf){requestAnimationFrame(update);raf=true}},{passive:true});update();
})();