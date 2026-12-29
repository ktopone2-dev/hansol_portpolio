(()=>{
function addDrag(track){if(!track.matches('.content-slider-track')||track.dataset.dragReady)return;track.dataset.dragReady='true';let drag=null,blocked=false;
track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft,moved:false}});
track.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<6)return;drag.moved=true;track.setPointerCapture(e.pointerId);track.scrollLeft=drag.left-dx;e.preventDefault()});
function release(){if(drag?.moved){blocked=true;setTimeout(()=>blocked=false,300)}drag=null}track.addEventListener('pointerup',release);track.addEventListener('pointercancel',release);track.addEventListener('lostpointercapture',release);track.addEventListener('dragstart',e=>e.preventDefault());track.addEventListener('click',e=>{if(blocked){e.preventDefault();e.stopImmediatePropagation()}},true)}
function enhance(){document.querySelectorAll('.content-slider-track').forEach(addDrag)}
enhance();new MutationObserver(enhance).observe(document.querySelector('#category-sections'),{childList:true,subtree:true});})();
