/* Shared intro/hero palette and grain. Intro parameters and drawing remain unchanged. */
(()=>{
/* slow drifting glow with fine film grain */
const grainTile=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),im=x.createImageData(256,256);let s=7;
 for(let i=0;i<im.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);return c})();
function backdrop(x,W,H,t,k){
 x.fillStyle='#100b0b';x.fillRect(0,0,W,H);
 const m=Math.max(W,H),a=t*Math.PI*2/10;   /* seamless 10s loop */
 [[.34+.30*Math.sin(a),.36+.24*Math.cos(a),.50,'214,66,26',.46],
  [.68+.28*Math.cos(a+1),.62+.28*Math.sin(a+1),.56,'150,32,20',.52],
  [.50+.40*Math.sin(a+2.4),.80+.18*Math.cos(2*a),.38,'255,112,56',.30],
  [.50-.34*Math.cos(a+.6),.20+.18*Math.sin(2*a+1),.34,'110,22,30',.50]].forEach(([px,py,r,c,al],i)=>{
   const rr=r*m*(1+.14*Math.sin(2*a+i*1.6)),g=x.createRadialGradient(px*W,py*H,0,px*W,py*H,rr);
   g.addColorStop(0,`rgba(${c},${al*k})`);g.addColorStop(.5,`rgba(${c},${al*k*.4})`);g.addColorStop(1,`rgba(${c},0)`);
   x.fillStyle=g;x.fillRect(0,0,W,H)});
 /* grain jumps 24 times a second, like film */
 const f=Math.floor(t*24),ox=(f*97)%256,oy=(f*57+f*f*13)%256;
 x.save();x.globalCompositeOperation='overlay';x.globalAlpha=.09*Math.min(1.3,k);
 x.translate(-ox,-oy);x.fillStyle=x.createPattern(grainTile,'repeat');x.fillRect(0,0,W+256,H+256);x.restore();
}


const shared=window.KimHeroBackground={paint:backdrop,phase:0};
const hero=document.querySelector('#portfolio-main>#top'),scene=hero?.querySelector('.horizon-scene');if(!hero||!scene)return;
const canvas=document.createElement('canvas');canvas.className='hero-flow-canvas';canvas.setAttribute('aria-hidden','true');scene.append(canvas);
const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,progress=0,phase=0,last=0,lastDraw=0,raf=0,visible=true;
const clamp=v=>Math.max(0,Math.min(1,v));
function introRunning(){return !!document.querySelector('#entry-intro:not([hidden])')}
function draw(){if(!W||!H||introRunning()||!running())return;ctx.clearRect(0,0,W,H);ctx.save();if(!reduce.matches)ctx.translate(0,-progress*H*.12);backdrop(ctx,W,H*(1+(reduce.matches?0:progress*.12)),reduce.matches?0:phase+progress*2.2,1);ctx.restore();}
function running(){return visible&&progress<1&&!document.hidden&&!document.body.classList.contains('detail-open')}
function request(){if(!raf&&running())raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(!running()){last=0;return}if(introRunning()){phase=shared.phase;last=now;request();return}if(last)phase+=Math.min(100,now-last)/1000;last=now;if(now-lastDraw>=1000/30){lastDraw=now;draw()}if(!reduce.matches)request();}
function scroll(){const r=hero.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,hero.offsetHeight*.8));progress=p*p*(3-2*p);hero.style.setProperty('--hero-progress',String(progress));draw();request();}
function resize(){W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);last=0;scroll();}
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;last=0}else{scroll();request()}},{rootMargin:'24px'}).observe(hero);
new MutationObserver(()=>{if(!introRunning())phase=Math.max(phase,shared.phase);last=0;scroll();request()}).observe(document.body,{childList:true,attributes:true,attributeFilter:['class']});
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{last=0;request()});reduce.addEventListener('change',()=>{last=0;draw();request()});resize();
})();
