(function(){var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=d.querySelector('.hero'),cv=d.getElementById('sph'),x=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),active=true,mx=0,my=0,ax=.3,ay=0;
function rs(){W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);if(!chips.init)place()}
// esfera 3D de puntos
var N=150,pts=[];for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.399963;pts.push([Math.cos(t)*r,y,Math.sin(t)*r])}
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5);my=((e.clientY-r.top)/r.height-.5)});
function draw(t){var R=Math.min(W,H)*.34,cx=W/2,cy=H*.52,sy=Math.sin(ay),cy_=Math.cos(ay),sx=Math.sin(ax),cx_=Math.cos(ax),pr=[];x.clearRect(0,0,W,H);
for(var i=0;i<N;i++){var p=pts[i],X=p[0]*cy_+p[2]*sy,Z=-p[0]*sy+p[2]*cy_,Y=p[1]*cx_-Z*sx;Z=p[1]*sx+Z*cx_;var k=1/(1.9-Z*.5);pr.push([cx+X*R*k*1.5,cy+Y*R*k*1.5,Z,k])}
x.lineWidth=1;for(var i=0;i<N;i++){for(var j=i+1;j<N;j++){var dx=pr[i][0]-pr[j][0],dy=pr[i][1]-pr[j][1],q=dx*dx+dy*dy,m=R*R*.16;if(q<m){var a=(1-q/m)*.4*(0.5+(pr[i][2]+pr[j][2])*.25);x.strokeStyle='rgba(164,108,251,'+Math.max(0,a)+')';x.beginPath();x.moveTo(pr[i][0],pr[i][1]);x.lineTo(pr[j][0],pr[j][1]);x.stroke()}}}
for(var i=0;i<N;i++){var p=pr[i],g=i%11===0;x.fillStyle=g?'rgba(92,240,0,'+(.45+p[2]*.4)+')':'rgba(255,255,255,'+(.3+p[2]*.4)+')';x.beginPath();x.arc(p[0],p[1],(g?2.8:1.8)*p[3]*1.4,0,6.3);x.fill()}}
// fichas con física
var chips=[].slice.call(d.querySelectorAll('.chip')).filter(function(el){return el.offsetWidth>0||!matchMedia('(max-width:760px)').matches||el.matches(':nth-child(-n+5)')}).map(function(el){return{el:el,x:0,y:0,vx:0,vy:0,w:0,h:0,drag:0}});chips.init=0;
function place(){if(!W)return;chips.forEach(function(c,i){c.w=c.el.offsetWidth;c.h=c.el.offsetHeight;c.x=W*.08+((i*W*.83/chips.length)%(W*.8));c.y=-c.h-i*90;c.vx=(Math.random()-.5)*3;c.vy=0});chips.init=1;
if(rm){chips.forEach(function(c,i){c.x=W*.06+(i%4)*(W*.23);c.y=H-c.h-20-Math.floor(i/4)*(c.h+10);c.el.style.transform='translate('+c.x+'px,'+c.y+'px)'})}}
function step(){var G=.55,E=.38,F=.985;chips.forEach(function(c){if(c.drag)return;c.vy+=G;c.vx*=F;c.x+=c.vx;c.y+=c.vy;if(c.x<0){c.x=0;c.vx*=-E}if(c.x+c.w>W){c.x=W-c.w;c.vx*=-E}if(c.y+c.h>H-6){c.y=H-6-c.h;c.vy*=-E;c.vx*=.9;if(Math.abs(c.vy)<1.2)c.vy=0}});
for(var k=0;k<3;k++)for(var i=0;i<chips.length;i++)for(var j=i+1;j<chips.length;j++){var a=chips[i],b=chips[j],ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(ox>0&&oy>0){if(ox<oy){var s=a.x<b.x?-1:1;if(!a.drag)a.x+=s*ox/2;if(!b.drag)b.x-=s*ox/2;var t=a.vx;a.vx=b.vx*.6;b.vx=t*.6}else{var s2=a.y<b.y?-1:1;if(!a.drag)a.y+=s2*oy/2;if(!b.drag)b.y-=s2*oy/2;var t2=a.vy;a.vy=b.vy*.4;b.vy=t2*.4;if(s2<0&&!a.drag&&Math.abs(a.vy)<1)a.vy=0}}}
chips.forEach(function(c){c.el.style.transform='translate('+c.x.toFixed(1)+'px,'+c.y.toFixed(1)+'px)'})}
chips.forEach(function(c){var px,py;c.el.addEventListener('pointerdown',function(e){c.drag=1;c.vx=c.vy=0;px=e.clientX;py=e.clientY;c.el.setPointerCapture(e.pointerId);c.el.classList.add('g')});
c.el.addEventListener('pointermove',function(e){if(!c.drag)return;c.vx=(e.clientX-px)*.9;c.vy=(e.clientY-py)*.9;c.x=Math.max(0,Math.min(W-c.w,c.x+e.clientX-px));c.y=Math.max(0,Math.min(H-c.h,c.y+e.clientY-py));px=e.clientX;py=e.clientY});
function up(){c.drag=0;c.el.classList.remove('g')}c.el.addEventListener('pointerup',up);c.el.addEventListener('pointercancel',up)});
d.addEventListener('tab',function(e){active=e.detail===0;if(active)setTimeout(function(){rs();if(!chips.init)place()},30)});
addEventListener('resize',function(){var ow=W;rs();chips.forEach(function(c){c.w=c.el.offsetWidth;c.h=c.el.offsetHeight;c.x=Math.min(c.x,W-c.w);c.y=Math.min(c.y,H-c.h)})});
rs();if(W&&!chips.init)place();
if(rm){draw(0);return}
(function f(t){if(active&&W){ay+=.0035+mx*.01;ax+=(.25+my*.8-ax)*.03;draw(t);step()}requestAnimationFrame(f)})(0);
})();
