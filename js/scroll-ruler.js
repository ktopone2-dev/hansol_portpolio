/* One accessible scrollbar for home, about and URL-addressable project details. */
(()=>{
 let ruler=document.querySelector('.scroll-ruler');
 if(!ruler){ruler=document.createElement('div');ruler.className='scroll-ruler';ruler.innerHTML='<span class="scroll-ruler-thumb" aria-hidden="true"></span>';document.body.append(ruler)}
 ruler.setAttribute('role','scrollbar');ruler.setAttribute('aria-label','페이지 스크롤 위치');ruler.setAttribute('aria-orientation','vertical');ruler.setAttribute('aria-valuemin','0');ruler.setAttribute('aria-valuemax','100');ruler.tabIndex=0;
 const edge=document.createElement('div');edge.className='page-top-fade';edge.setAttribute('aria-hidden','true');document.body.append(edge);
 let pending=0,dragging=false;
 const limit=()=>Math.max(0,(document.scrollingElement||document.documentElement).scrollHeight-innerHeight);
 function paint(){pending=0;edge.style.opacity=String(Math.min(1,Math.max(0,scrollY)/96));const max=limit(),value=max?Math.max(0,Math.min(1,scrollY/max)):0;ruler.style.setProperty('--scroll-position',String(value));ruler.setAttribute('aria-valuenow',String(Math.round(value*100)));ruler.setAttribute('aria-valuetext',`${Math.round(value*100)}%`);const target=document.body.classList.contains('detail-open')?document.querySelector('#project-detail'):document.querySelector('#about-main,#portfolio-main');if(target)ruler.setAttribute('aria-controls',target.id);ruler.hidden=max<1;}
 function queue(){if(!pending)pending=requestAnimationFrame(paint)}
 function seek(e){const box=ruler.getBoundingClientRect(),ratio=Math.max(0,Math.min(1,(e.clientY-box.top-1)/Math.max(1,box.height-2)));window.scrollTo({top:ratio*limit(),behavior:'instant'});queue()}
 ruler.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();dragging=true;ruler.setPointerCapture(e.pointerId);ruler.focus({preventScroll:true});seek(e)});
 ruler.addEventListener('pointermove',e=>{if(dragging)seek(e)});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])ruler.addEventListener(event,()=>{dragging=false});
 ruler.addEventListener('keydown',e=>{let target=scrollY;switch(e.key){case 'ArrowDown':target+=80;break;case 'ArrowUp':target-=80;break;case 'PageDown':target+=innerHeight*.85;break;case 'PageUp':target-=innerHeight*.85;break;case 'Home':target=0;break;case 'End':target=limit();break;default:return}e.preventDefault();window.scrollTo({top:Math.max(0,Math.min(limit(),target)),behavior:'instant'});queue()});
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});addEventListener('pageshow',queue);
 new ResizeObserver(queue).observe(document.body);new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['class']});paint();
})();
