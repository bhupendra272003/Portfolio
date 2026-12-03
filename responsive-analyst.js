/* Responsive analytics workbench and mobile navigation enhancement */
(()=> {
  const hero=document.querySelector('.chapter:first-child .content');
  if(!hero||document.getElementById('analyst-console'))return;
  const intro=hero.querySelector('p');
  const consolePanel=document.createElement('section');
  consolePanel.id='analyst-console';
  consolePanel.setAttribute('aria-label','Data analyst tools and workflow preview');
  consolePanel.innerHTML=`
    <div class="console-top"><div><span class="live-dot"></span>ANALYST WORKBENCH</div><span>DATA → INSIGHT</span></div>
    <div class="console-body">
      <div class="tool-stack" aria-label="Core analytics toolkit">
        <div class="tool"><span class="tool-mark">X</span><div><strong>Excel</strong><small>Pivot · Power Query</small></div></div>
        <div class="tool"><span class="tool-mark">SQL</span><div><strong>MySQL</strong><small>Joins · CTEs</small></div></div>
        <div class="tool"><span class="tool-mark">BI</span><div><strong>Power BI</strong><small>DAX · Dashboards</small></div></div>
        <div class="tool"><span class="tool-mark">Py</span><div><strong>Python</strong><small>Pandas · Cleaning</small></div></div>
      </div>
      <div class="chart-panel" aria-label="Decorative sample bar chart">
        <div class="chart-title">REPORT SNAPSHOT <span>↗</span></div>
        <div class="bars" aria-hidden="true">
          <i style="--h:42%;--delay:.08s"></i><i style="--h:68%;--delay:.16s"></i><i style="--h:53%;--delay:.24s"></i><i style="--h:82%;--delay:.32s"></i><i style="--h:62%;--delay:.4s"></i><i style="--h:94%;--delay:.48s"></i><i style="--h:74%;--delay:.56s"></i>
        </div>
        <div class="chart-caption"><span>WEEK 01</span><span>WEEK 07</span></div>
      </div>
    </div>
    <div class="pipeline"><b>Clean</b><span>→</span><b>Query</b><span>→</span><b>Model</b><span>→</span><b>Visualize</b></div>`;
  if(intro)intro.insertAdjacentElement('afterend',consolePanel);else hero.appendChild(consolePanel);
  document.querySelectorAll('.skills span').forEach((tag,i)=>{tag.setAttribute('data-skill',tag.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-'));});
  const nav=document.getElementById('nav');
  if(nav){nav.setAttribute('aria-label','Portfolio section navigation');[...nav.children].forEach((button,i)=>{button.type='button';button.setAttribute('aria-label','Go to section '+(i+1));});}
  const chapters=[...document.querySelectorAll('.chapter')];
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('in-view');}),{threshold:.12});
    chapters.forEach(section=>observer.observe(section));
  }else chapters.forEach(section=>section.classList.add('in-view'));
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){document.querySelectorAll('.chapter .content').forEach(el=>{el.style.opacity='1';el.style.transform='none';});}
  const canvas=document.querySelector('#scene canvas');
  if(canvas){canvas.setAttribute('aria-hidden','true');canvas.setAttribute('role','presentation');}
})();
