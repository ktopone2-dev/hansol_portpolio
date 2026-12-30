(()=>{
 const host=document.querySelector('.capability-sphere');if(!host)return;
 const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d'),labels=[...host.querySelectorAll('li')],button=host.querySelector('button');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let size=0,angle=.35,paused=reduced.matches,visible=false,frame=0,last=0;
 const nodes=labels.map((el,i)=>{const y=1-2*(i+.5)/labels.length,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return {el,p:[r*Math.cos(a),y,r*Math.sin(a)]};});
 const project=([x,y,z])=>{const a=x*Math.cos(angle)+z*Math.sin(angle),b=-x*Math.sin(angle)+z*Math.cos(angle),tilt=-.22;return [a,y*Math.cos(tilt)-b*Math.sin(tilt),y*Math.sin(tilt)+b*Math.cos(tilt)];};
 function draw(){
  ctx.clearRect(0,0,size,size);const radius=size*.365,c=size/2;
  const dot=p=>{const [x,y,z]=project(p);ctx.fillStyle=`rgba(232,218,208,${.10+(z+1)*.12})`;ctx.beginPath();ctx.arc(c+x*radius,c+y*radius,.65,0,Math.PI*2);ctx.fill();};
  for(let ring=0;ring<6;ring++)for(let j=0;j<160;j++){const a=j/160*Math.PI*2,b=ring/6*Math.PI;dot([Math.cos(a)*Math.cos(b),Math.sin(a),Math.cos(a)*Math.sin(b)]);}
  const placed=[];
  for(const n of nodes.map(n=>({...n,q:project(n.p)})).sort((a,b)=>b.q[2]-a.q[2])){const [x,y,z]=n.q,scale=.86+(z+1)*.1,px=x*radius;let py=y*radius;const w=n.el.offsetWidth*scale;for(let pass=0;pass<8;pass++){const hit=placed.find(p=>Math.abs(px-p.x)<(w+p.w)/2+5&&Math.abs(py-p.y)<24);if(!hit)break;py=hit.y+(py>=hit.y?25:-25);}placed.push({x:px,y:py,w});n.el.style.transform=`translate(-50%,-50%) translate(${px}px,${py}px) scale(${scale})`;n.el.style.opacity=String(.3+(z+1)*.35);n.el.style.zIndex=String(Math.round((z+1)*10));}
 }
 function tick(t){frame=0;if(!visible||paused||document.hidden)return;if(last){angle+=Math.min(t-last,60)*.000075;}last=t;draw();frame=requestAnimationFrame(tick);}
 function sync(){cancelAnimationFrame(frame);frame=0;last=0;button.textContent=paused?'모션 재생':'모션 일시정지';button.setAttribute('aria-pressed',String(paused));draw();if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick);}
 new ResizeObserver(()=>{size=host.clientWidth;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(size*d);canvas.height=Math.round(size*d);ctx.setTransform(d,0,0,d,0,0);draw();}).observe(host);
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync();},{threshold:.05}).observe(host);
 button.addEventListener('click',()=>{paused=!paused;sync();});reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});document.addEventListener('visibilitychange',sync);
 sync();
})();
