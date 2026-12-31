/* Expanded panel wins over the current page: exactly one neutral selection. */
(()=>{
 const group=document.querySelector('.header-menu-group');if(!group)return;
 const pill=document.createElement('span');pill.className='nav-active-pill';pill.setAttribute('aria-hidden','true');group.prepend(pill);
 function update(){const controls=[...group.querySelectorAll('a,button')],active=controls.find(e=>e.getAttribute('aria-expanded')==='true')||controls.find(e=>e.getAttribute('aria-current')==='page');for(const el of controls)el.classList.toggle('is-nav-active',el===active);const visible=active&&active.getClientRects().length;pill.style.opacity=visible?'1':'0';if(visible){pill.style.width=active.offsetWidth+'px';pill.style.height=active.offsetHeight+'px';pill.style.transform=`translate(${active.offsetLeft}px,${active.offsetTop}px)`;}}
 new MutationObserver(update).observe(group,{subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-current','hidden']});new ResizeObserver(update).observe(group);document.fonts.ready.then(update);update();
})();
