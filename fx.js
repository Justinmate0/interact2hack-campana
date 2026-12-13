(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
// progreso del embudo
var s=d.querySelector('.step');if(s){var m=s.textContent.match(/(\d) de (\d)/);if(m){var p=d.createElement('div');p.className='prog';p.setAttribute('aria-hidden','true');p.innerHTML='<i></i>';var mn=d.querySelector('main');mn.parentNode.insertBefore(p,mn);setTimeout(function(){p.firstChild.style.width=(m[1]/m[2]*100)+'%'},100)}}
// nav activa
var cur=location.pathname.split('/').pop()||'index.html';d.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===cur)a.setAttribute('aria-current','page')});
// aparecer al hacer scroll
var els=d.querySelectorAll('main h2,main .card,main .resp,main details,main table,main p.sub');els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=(i%4)*70+'ms'});
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
// contadores
d.querySelectorAll('.card b').forEach(function(b){var t=b.textContent.trim(),n=parseFloat(t.replace(/[^\d.]/g,''));if(isNaN(n)||rm)return;var suf=t.replace(/[\d.]+/,'');var done=0;var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=1;var a=performance.now();(function f(now){var q=Math.min(1,(now-a)/1100);b.textContent=Math.round(n*(1-Math.pow(1-q,3)))+suf;if(q<1)requestAnimationFrame(f)})(a)}});io2.observe(b)});
// luz que sigue al cursor en tarjetas
d.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});
// fondo de puntos
if(rm)return;var cv=d.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');d.body.insertBefore(cv,d.body.firstChild);var x=cv.getContext('2d'),W,H,mx=-999,my=-999,dpr=Math.min(2,devicePixelRatio||1);
function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY});
(function f(t){x.clearRect(0,0,W,H);for(var i=24;i<W;i+=44)for(var j=24;j<H;j+=44){var dx=i-mx,dy=j-my,k=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/190),w=Math.sin(t/1600+i*.01+j*.012)*.5+.5;x.fillStyle='rgba(164,108,251,'+(.07+w*.05+k*.55)+')';x.beginPath();x.arc(i,j,1.3+k*2.6,0,6.3);x.fill()}requestAnimationFrame(f)})(0);
})();
