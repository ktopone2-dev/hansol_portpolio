/* Native dialog supplies focus containment and Escape dismissal. */
(()=>{
 const trigger=document.querySelector('.mobile-nav-toggle');
 const dialog=document.querySelector('.mobile-navigation');
 const closeButton=dialog.querySelector('.mobile-nav-close');
 const mobile=matchMedia('(max-width:850px)');
 dialog.querySelector('.mobile-about-content').innerHTML='<a href="about.html" class="mobile-about-page-link">소개 · 역량 · 경력 보기</a>';
 function close(restore=true){if(!dialog.open)return;dialog.close();document.body.classList.remove('mobile-nav-open');trigger.setAttribute('aria-expanded','false');if(restore&&mobile.matches)trigger.focus({preventScroll:true});}
 trigger.addEventListener('click',()=>{closeIndex();closeAbout();dialog.showModal();document.body.classList.add('mobile-nav-open');trigger.setAttribute('aria-expanded','true');closeButton.focus({preventScroll:true});});
 closeButton.addEventListener('click',()=>close());
 dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
 dialog.addEventListener('close',()=>{document.body.classList.remove('mobile-nav-open');trigger.setAttribute('aria-expanded','false');});
 dialog.addEventListener('click',event=>{const link=event.target.closest('a');if(!link)return;if(link.hash&&link.getAttribute('href').startsWith('#')){event.preventDefault();const target=document.querySelector(link.hash);if(!target)return;close(false);if(!detail.hidden){fromList=false;originLink=null;showList();}history.replaceState(null,'',location.pathname+link.hash);requestAnimationFrame(()=>{target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});}else close(false);});
 mobile.addEventListener('change',()=>{close(false);closeIndex();closeAbout();});
})();

// The independently blended logo also returns from project detail to the home top.
document.querySelector('body>.wordmark').addEventListener('click',event=>{
 event.preventDefault();closeIndex();closeAbout();
 if(!detail.hidden){fromList=false;originLink=null;showList();}
 history.replaceState(null,'',location.pathname+'#top');
 requestAnimationFrame(()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
});

// Scroll to the contact block after layout has settled.
document.querySelector('.header-contact').addEventListener('click',event=>{event.preventDefault();closeIndex();closeAbout();if(!detail.hidden){fromList=false;originLink=null;showList();}history.replaceState(null,'',location.pathname+'#contact');requestAnimationFrame(()=>document.querySelector('#contact').scrollIntoView({block:'start',behavior:'smooth'}));});
