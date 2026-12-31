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
// Page background disabled; intro still uses the shared renderer.
})();
