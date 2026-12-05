(()=>{
  const loader=document.querySelector('.loader');
  const track=document.querySelector('.horizontal-track');
  const panels=[...document.querySelectorAll('.panel')];
  const progress=document.querySelector('.progress span');
  const hint=document.querySelector('.scroll-hint');
  const nav=document.querySelector('nav');
  const menu=document.querySelector('.menu-toggle');
  if(!track||!panels.length)return;

  const isMobile=()=>window.matchMedia('(max-width:680px)').matches;
  const desktop=()=>!isMobile();
  const maxScroll=()=>Math.max(0,track.scrollWidth-track.clientWidth);
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));

  window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),350));
  setTimeout(()=>loader?.classList.add('done'),2200);

  function update(){
    const max=desktop()?maxScroll():Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    const pos=desktop()?track.scrollLeft:window.scrollY;
    if(progress)progress.style.width=(max?clamp(pos/max*100,0,100):0)+'%';
    if(hint)hint.style.opacity=pos>=max-24?'0':'1';
  }
  function active(){
    const center=desktop()?window.innerWidth/2:window.innerHeight*.48;
    let best=panels[0],dist=Infinity;
    panels.forEach(panel=>{
      const r=panel.getBoundingClientRect();
      const point=desktop()?r.left+r.width/2:r.top+r.height/2;
      const d=Math.abs(point-center);
      if(d<dist){dist=d;best=panel;}
    });
    panels.forEach(panel=>panel.classList.toggle('is-active',panel===best));
  }
  function onScroll(){update();active();}
  function goTo(panel){
    if(!panel)return;
    if(desktop())track.scrollTo({left:panel.offsetLeft,behavior:'smooth'});
    else panel.scrollIntoView({behavior:'smooth',block:'start'});
  }

  // Listen in capture phase so nested cards and links cannot swallow the laptop wheel.
  document.addEventListener('wheel',event=>{
    if(!desktop()||event.ctrlKey)return;
    const vertical=Math.abs(event.deltaY);
    const horizontal=Math.abs(event.deltaX);
    if(vertical<1||vertical<=horizontal)return;
    const max=maxScroll();
    if(max<=0)return;
    event.preventDefault();
    const unit=event.deltaMode===1?16:event.deltaMode===2?window.innerWidth:1;
    const delta=event.deltaY*unit;
    track.scrollLeft=clamp(track.scrollLeft+delta*.9,0,max);
  },{passive:false,capture:true});

  track.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('scroll',onScroll,{passive:true});

  let dragging=false,startX=0,startLeft=0,pointerId=null;
  track.addEventListener('pointerdown',event=>{
    if(!desktop()||event.target.closest('a,button,input,textarea,select'))return;
    dragging=true;pointerId=event.pointerId;startX=event.clientX;startLeft=track.scrollLeft;
    track.classList.add('is-dragging');
    try{track.setPointerCapture(pointerId);}catch(_){}
  });
  track.addEventListener('pointermove',event=>{
    if(dragging)track.scrollLeft=clamp(startLeft-(event.clientX-startX),0,maxScroll());
  });
  const stopDrag=()=>{
    dragging=false;pointerId=null;track.classList.remove('is-dragging');
  };
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>track.addEventListener(type,stopDrag));

  window.addEventListener('keydown',event=>{
    if(!desktop()||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;
    if(['ArrowRight','PageDown'].includes(event.key)){event.preventDefault();track.scrollBy({left:window.innerWidth,behavior:'smooth'});}
    if(['ArrowLeft','PageUp'].includes(event.key)){event.preventDefault();track.scrollBy({left:-window.innerWidth,behavior:'smooth'});}
    if(event.key==='Home'){event.preventDefault();track.scrollTo({left:0,behavior:'smooth'});}
    if(event.key==='End'){event.preventDefault();track.scrollTo({left:maxScroll(),behavior:'smooth'});}
  });

  menu?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.textContent=open?'CLOSE':'MENU';
  });
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');menu.textContent='MENU';
  }));
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{
    const panel=document.querySelector(a.getAttribute('href'));
    if(!panel)return;
    if(desktop()){event.preventDefault();goTo(panel);}
  }));
  window.addEventListener('resize',onScroll);
  update();active();
})();