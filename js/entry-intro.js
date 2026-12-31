/* KIM portfolio entry intro: breathing name over a moving grain gradient */
(()=>{
const host=document.querySelector('#entry-intro');if(!host)return;
let seen=false;try{seen=sessionStorage.getItem('kim-intro')==='1'}catch(e){}
if(seen||location.search||location.hash||matchMedia('(prefers-reduced-motion:reduce)').matches){host.remove();return}
try{sessionStorage.setItem('kim-intro','1')}catch(e){}
function liquidWord(text,FONT,WEIGHT,LS,FS){
 const PAD=FS*.7,cv=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true});
 const font=`${WEIGHT} ${FS}px ${FONT}`;c.font=font;const at=i=>c.measureText(text.slice(0,i)).width+i*LS*FS;const tw=at(text.length);
 const W=cv.width=Math.ceil(tw+PAD*2),H=cv.height=Math.ceil(FS*2.2),N=W*H;
 c.font=font;c.textBaseline='middle';c.fillStyle='#fff';[...text].forEach((ch,i)=>c.fillText(ch,(W-tw)/2+at(i),H/2));
 const src=c.getImageData(0,0,W,H).data,sharp=new Float32Array(N);for(let i=0;i<N;i++)sharp[i]=src[i*4+3]/255;
 function blur(a,r){let s=a.slice(),d=new Float32Array(N);
  const pass=(from,to,len,lines,step,stride)=>{for(let l=0;l<lines;l++){const o=l*stride;let sum=0;
   for(let i=-r;i<=r;i++)sum+=from[o+Math.min(len-1,Math.max(0,i))*step];
   for(let i=0;i<len;i++){to[o+i*step]=sum/(2*r+1);sum+=from[o+Math.min(len-1,i+r+1)*step]-from[o+Math.max(0,i-r)*step]}}};
  for(let k=0;k<3;k++){pass(s,d,W,H,1,W);pass(d,s,H,W,W,1)}return s}
 const soft=blur(sharp,Math.round(FS*.065)),haze=blur(sharp,Math.round(FS*.14));
 const img=c.createImageData(W,H),o=img.data;
 // Skip permanently transparent pixels; share each column's breathing weight.
 const visible=[];for(let i=0;i<N;i++)if(haze[i]>=.004||sharp[i]!==0)visible.push(i);
 const active=new Uint32Array(visible),weights=new Float32Array(W);
 const smooth=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
 /* weight(x,y) 0..1 in font-size units from the word centre: how melted that spot is */
 function update(weight,spread){
  for(let x=0;x<W;x++)weights[x]=weight((x-W/2)/FS);
  for(let j=0;j<active.length;j++){
   const i=active[j],p=i*4,w=weights[i%W];
   if(w<.01){o[p]=o[p+1]=o[p+2]=255;o[p+3]=sharp[i]*255;continue}
   const f=sharp[i]+(soft[i]-sharp[i])*Math.min(1,w*1.6);
   const th=Math.max(.13,.5-.3*w*spread),e=.04+.09*w*spread,a=smooth(th-e,th+e,f);
   const hot=1-(1-smooth(th,th+.34,f))*Math.min(1,w*1.4);
   /* coloured haze spreading beyond the swollen letters */
   const g=Math.min(.85,haze[i]*w*spread*1.25)*(1-a),al=a+g;
   if(al<.004){o[p+3]=0;continue}
   o[p]=255;o[p+1]=((132+123*hot)*a+104*g)/al;o[p+2]=((96+159*hot)*a+66*g)/al;o[p+3]=al*255;
  }
  c.putImageData(img,0,0);
 }
 return{cv,update,tw,FS};
}
/* The same renderer continues behind the main hero after the intro. */
function backdrop(x,W,H,t,k){window.KimHeroBackground.phase=t;window.KimHeroBackground.paint(x,W,H,t,k);}

const SPREAD=1.3,BG=1.0,BREATH=5,MOVE=.9;
const cl=v=>Math.max(0,Math.min(1,v));
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const weight=(t,half)=>x=>{const s=Math.sin((t/BREATH-(x+half)/(half*2)*.35)*Math.PI*2-Math.PI/2)*.5+.5;
 return s*s*.8*cl((BREATH-.1-t)/.7)};          /* every letter is sharp before the name moves */

host.querySelector('.entry-stage')?.remove();
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:0';host.prepend(cv);
host.style.background='transparent';
const btn=host.querySelector('button');if(btn){btn.style.zIndex=2;btn.style.color='#ddd'}
const x=cv.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
const D=Math.min(devicePixelRatio||1,2),W=host.clientWidth,H=host.clientHeight;
cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);

const hero=document.querySelector('.hero-name');
const later=[...document.querySelectorAll('.hero-message p,.hero-message span,.site-header,.wordmark,.hero-bottom-meta')];
const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
if(hero)hero.style.visibility='hidden';
later.forEach(e=>e.style.opacity='0');
let word,flyer,done=false,start,dispW,dispH;
const events=['wheel','touchmove','keydown','resize'];

function reveal(){
 if(hero)hero.style.visibility='';
 later.forEach((e,i)=>{e.style.opacity='';e.animate([{opacity:0},{opacity:1}],{duration:500,delay:i*90,easing:'ease-out',fill:'backwards'})});
}
function finish(quick){
 if(done)return;done=true;document.body.style.overflow=oldOverflow;
 events.forEach(n=>removeEventListener(n,skip));
 const end=()=>{host.remove();flyer&&flyer.remove()};
 reveal();
 if(quick)host.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished.then(end,end);else end();
}
function skip(){flyer&&flyer.remove();finish(true)}
btn&&btn.addEventListener('click',skip);
host.addEventListener('click',skip);
events.forEach(n=>addEventListener(n,skip,{passive:true}));

/* a copy of the headline travels from the centre to its real position */
function fly(){
 if(!hero)return;
 const range=document.createRange();range.selectNodeContents(hero);const r=range.getBoundingClientRect(),cs=getComputedStyle(hero);
 flyer=document.createElement('div');flyer.textContent=hero.textContent;flyer.setAttribute('aria-hidden','true');
 ['fontFamily','fontSize','fontWeight','letterSpacing'].forEach(k=>flyer.style[k]=cs[k]);
 Object.assign(flyer.style,{position:'fixed',left:r.left+'px',top:r.top+'px',height:r.height+'px',lineHeight:r.height+'px',
  whiteSpace:'nowrap',color:'#eee',zIndex:10001,pointerEvents:'none',transformOrigin:'50% 50%'});
 document.body.append(flyer);
 const w=flyer.getBoundingClientRect().width,textW=word.tw*(dispW/word.cv.width);
 
 const dx=W/2-(r.left+w/2),dy=H/2-(r.top+r.height/2);
 flyer.animate([{transform:`translate(${dx}px,${dy}px) scale(${textW/w})`},{transform:'none'}],
  {duration:MOVE*1000,easing:'cubic-bezier(.65,0,.35,1)',fill:'both'});
}
function frame(t){
 x.clearRect(0,0,W,H);
 const out=ease(cl((t-BREATH)/MOVE));
 x.save();backdrop(x,W,H,t,BG);x.restore();
 if(out>0){host.style.opacity=1-out;return}
 word.update(weight(t,word.tw/word.FS/2),SPREAD);
 x.globalAlpha=cl(t/.4);x.drawImage(word.cv,(W-dispW)/2,(H-dispH)/2,dispW,dispH);x.globalAlpha=1;
}
function loop(now){
 if(done)return;start??=now;const t=(now-start)/1000;
 if(t>=BREATH&&!flyer){fly();btn&&(btn.style.display='none')}
 frame(t);
 t<BREATH+MOVE?requestAnimationFrame(loop):finish(false);
}
function begin(){
 if(done||word)return;
 const cs=hero?getComputedStyle(hero):null,size=cs?parseFloat(cs.fontSize):100;
 const ls=cs&&cs.letterSpacing!=='normal'?parseFloat(cs.letterSpacing)/size:-.05;
 const text=hero?hero.textContent.trim():'KIMHANSOL',family=cs?cs.fontFamily:'Pretendard,Arial,sans-serif',bold=cs?cs.fontWeight:800;
 const measure=document.createElement('canvas').getContext('2d');measure.font=`${bold} 1000px ${family}`;
 const units=measure.measureText(text).width/1000+text.length*ls;
 // Match the visible text width at the output canvas pixel density, never upscale a fixed bitmap.
 const rasterFS=Math.max(64,Math.ceil(Math.min(W*.82,1000)*Math.max(2,D)/Math.max(1,units)));
 word=liquidWord(text,family,bold,ls,rasterFS);
 const k=Math.min(W*.82,1000)/word.tw;dispW=word.cv.width*k;dispH=word.cv.height*k;
 requestAnimationFrame(loop);
}
backdrop(x,W,H,0,BG);
Promise.race([document.fonts.load('800 40px Pretendard'),new Promise(r=>setTimeout(r,800))]).then(begin,begin);
})();
