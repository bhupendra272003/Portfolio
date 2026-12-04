(() => {
 const modal=document.querySelector('.lightbox');
 const close=modal?.querySelector('.lightbox-close');
 document.querySelectorAll('[data-gallery]').forEach(tile=>tile.addEventListener('click',()=>{
   const label=tile.dataset.gallery || 'Dashboard screenshot';
   modal.querySelector('h2').textContent=label;
   modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');close?.focus();
 }));
 const shut=()=>{modal?.classList.remove('is-open');modal?.setAttribute('aria-hidden','true')};
 close?.addEventListener('click',shut);
 modal?.addEventListener('click',e=>{if(e.target===modal)shut()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
})();