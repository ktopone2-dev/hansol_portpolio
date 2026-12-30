(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 if(!('IntersectionObserver' in window)||preference.matches)return;
 const selector=['main h1','main h2','main .intro-bottom','main .section-head','.category-heading','.builder-home-copy','.builder-project-banner','.project-card','.content-carousel','.workflow-overview>a','.workflow-change>h4','.workflow-change>p','.renewal-narrative>article','.detail-project-bar','.workflow-detail-heading','.workflow-detail-content .workflow-change','.detail-description','.project-credits','.detail-meta-line','.detail-hero article','.project-screen-gallery>figure','.project-screen-gallery>.project-video','.more-projects>header','.more-projects-grid>a','.kasina-case .sheet-head','.kasina-case .case-card','.kasina-case .problem-goal','.kasina-case .steps>li','.kasina-case .diagram-title','.kasina-case .ia-column','.kasina-case .guide-frame','.kasina-case .actual-ui-labels>div','.kasina-case .actual-builder-ui','.kasina-case .benefits>article','.kasina-case .feature-grid>figure','.kasina-case .impact-chart','.kasina-case .footnote','.kasina-case .facts','.kasina-case .overview-grid>figure','.about-page .cap-copy','.about-page .cap-list>li','.about-page .section>p','.about-page .section>article','.about-page .meta-block','.site-footer>div','.site-footer>p'].join(',');
 const seen=new WeakSet(),pending=new Set();
 const observer=new IntersectionObserver(entries=>{entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;target.classList.add('scroll-revealed');observer.unobserve(target);pending.delete(target);});},{threshold:0,rootMargin:'0px 0px -36px 0px'});
 function scan(){document.querySelectorAll(selector).forEach(el=>{
  if(seen.has(el)||el.closest('.content-carousel-track')||el.closest('dialog,.site-header,.index-panel,#entry-intro')||el.parentElement?.closest('.scroll-reveal'))return;
  seen.add(el);const siblings=[...el.parentElement.children].filter(x=>x.matches(selector));
  el.style.setProperty('--reveal-delay',`${Math.min(siblings.indexOf(el),2)*100}ms`);
  el.classList.add('scroll-reveal');pending.add(el);observer.observe(el);
  el.addEventListener('focusin',()=>{el.classList.add('scroll-revealed');observer.unobserve(el);pending.delete(el);},{once:true});
 });}
 let queued=false;const mutations=new MutationObserver(records=>{if(queued||!records.some(r=>r.addedNodes.length))return;queued=true;requestAnimationFrame(()=>{queued=false;scan();});});
 scan();mutations.observe(document.body,{childList:true,subtree:true});
 preference.addEventListener('change',()=>{if(preference.matches){pending.forEach(el=>el.classList.add('scroll-revealed'));observer.disconnect();mutations.disconnect();}});
})();
