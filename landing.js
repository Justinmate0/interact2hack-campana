(function(){var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
// reveal
var rv=d.querySelectorAll('.rv');rv.forEach(function(e,i){e.style.transitionDelay=(i%4)*70+'ms'});
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
// contadores
d.querySelectorAll('[data-n]').forEach(function(b){var n=+b.dataset.n,s=b.dataset.s||'';if(rm)return;var done=0,o=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=1;var a=performance.now();(function f(t){var q=Math.min(1,(t-a)/1100);b.textContent=Math.round(n*(1-Math.pow(1-q,3)))+s;if(q<1)requestAnimationFrame(f)})(a)}});o.observe(b)});
// embudos (tabs por etapa)
d.querySelectorAll('.fun').forEach(function(f){var tabs=[].slice.call(f.querySelectorAll('.st')),pn=[].slice.call(f.querySelectorAll('.pn')),bar=f.querySelector('.bar i');
function go(i,foc){tabs.forEach(function(t,j){var on=i===j;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;pn[j].hidden=!on});bar.style.width=((i+1)*25)+'%';if(foc)tabs[i].focus();if(window.gtag)gtag('event','etapa_embudo',{persona:f.dataset.k,etapa:tabs[i].textContent.replace(/^\d/,'')})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go((i+1)%4,1);else if(e.key==='ArrowLeft')go((i+3)%4,1)})})});
// formulario lazy por perfil
var fr=d.getElementById('frm'),sw=[].slice.call(d.querySelectorAll('.sw button'));
function setF(k){fr.src=fr.dataset[k];sw.forEach(function(b){var on=b.dataset.f===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})}
sw.forEach(function(b){b.addEventListener('click',function(){setF(b.dataset.f)})});
if('IntersectionObserver' in window){var fo=new IntersectionObserver(function(es){if(es[0].isIntersecting){setF('sofia');fo.disconnect()}},{rootMargin:'300px'});fo.observe(d.querySelector('.formbox'))}else setF('sofia');
// botón flotante
var fl=d.querySelector('.flt'),h=d.querySelector('.hero'),pr=d.getElementById('preregistro');function sc(){var y=scrollY>h.offsetHeight*.7,r=pr.getBoundingClientRect(),vis=r.top<innerHeight*.6&&r.bottom>0;fl.classList.toggle('show',y&&!vis)}addEventListener('scroll',sc,{passive:true});sc();
// chips arrastrables con inercia
var hero=h,chips=[].slice.call(d.querySelectorAll('.chip')).map(function(c){return{el:c,x:0,y:0,vx:0,vy:0,drag:0}});
function bounds(c){var hr=hero.getBoundingClientRect(),cr=c.el.getBoundingClientRect();return{minx:-(cr.left-c.x-hr.left),maxx:hr.right-(cr.right-c.x),miny:-(cr.top-c.y-hr.top),maxy:hr.bottom-(cr.bottom-c.y)}}
chips.forEach(function(c){var px,py;c.el.addEventListener('pointerdown',function(e){c.drag=1;c.vx=c.vy=0;px=e.clientX;py=e.clientY;c.el.setPointerCapture(e.pointerId);c.el.classList.add('g')});
c.el.addEventListener('pointermove',function(e){if(!c.drag)return;var b=bounds(c);c.vx=e.clientX-px;c.vy=e.clientY-py;c.x=Math.max(b.minx,Math.min(b.maxx,c.x+c.vx));c.y=Math.max(b.miny,Math.min(b.maxy,c.y+c.vy));px=e.clientX;py=e.clientY;c.el.style.transform='translate('+c.x+'px,'+c.y+'px)'});
function up(){c.drag=0;c.el.classList.remove('g')}c.el.addEventListener('pointerup',up);c.el.addEventListener('pointercancel',up)});
if(rm)return;
function phys(){chips.forEach(function(c){if(c.drag||(Math.abs(c.vx)<.05&&Math.abs(c.vy)<.05))return;var b=bounds(c);c.x+=c.vx;c.y+=c.vy;c.vx*=.94;c.vy*=.94;if(c.x<b.minx||c.x>b.maxx){c.x=Math.max(b.minx,Math.min(b.maxx,c.x));c.vx*=-.6}if(c.y<b.miny||c.y>b.maxy){c.y=Math.max(b.miny,Math.min(b.maxy,c.y));c.vy*=-.6}c.el.style.transform='translate('+c.x+'px,'+c.y+'px)'})}
// puntos que reaccionan al cursor
var cv=d.getElementById('dots'),x=cv.getContext('2d'),W,H,mx=-999,my=-999,dpr=Math.min(2,devicePixelRatio||1);
function rs(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
hero.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hero.addEventListener('pointerleave',function(){mx=my=-999});
var vis=true;if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(hero);
(function f(t){if(vis){phys();x.clearRect(0,0,W,H);for(var i=22;i<W;i+=38)for(var j=22;j<H;j+=38){var dx=i-mx,dy=j-my,k=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/170),w=Math.sin(t/1700+i*.012+j*.014)*.5+.5;x.fillStyle='rgba(17,17,17,'+(.09+w*.07+k*.6)+')';x.beginPath();x.arc(i,j,1.2+w*.5+k*2.8,0,6.3);x.fill()}}requestAnimationFrame(f)})(0);
})();
