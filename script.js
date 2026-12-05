(()=>{
  const loader=document.querySelector('.loader');
  const panels=[...document.querySelectorAll('.panel')];
  const progress=document.querySelector('.progress span');
  const hint=document.querySelector('.scroll-hint');
  const nav=document.querySelector('nav');
  const menu=document.querySelector('.menu-toggle');

  window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),350));
  setTimeout(()=>loader?.classList.add('done'),2200);

  function update(){
    const root=document.documentElement;
    const max=Math.max(0,root.scrollHeight-window.innerHeight);
    const pos=window.scrollY||root.scrollTop;
    if(progress)progress.style.width=(max?Math.min(100,pos/max*100):0)+'%';
    if(hint)hint.style.opacity=pos>=max-24?'0':'1';
    const marker=window.innerHeight*.48;
    let active=panels[0],distance=Infinity;
    panels.forEach(panel=>{
      const rect=panel.getBoundingClientRect();
      const d=Math.abs(rect.top+rect.height/2-marker);
      if(d<distance){distance=d;active=panel;}
    });
    panels.forEach(panel=>panel.classList.toggle('is-active',panel===active));
  }

  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  menu?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.textContent=open?'CLOSE':'MENU';
  });
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    if(menu)menu.textContent='MENU';
  }));
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
    const target=document.querySelector(link.getAttribute('href'));
    if(!target)return;
    event.preventDefault();
    target.scrollIntoView({behavior:'smooth',block:'start'});
  }));
  const hintArrow=hint?.querySelector('i');
  if(hintArrow)hintArrow.textContent='↓';
  update();
})();