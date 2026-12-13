(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,main=d.querySelector('main');var done=function(){d.documentElement.classList.remove('pre')};if(!main){done();return}
var h1=main.querySelector('h1'),resp=main.querySelector('.resp');if(!h1||!resp){done();return}
var step=main.querySelector('.step'),isHome=!!main.querySelector('.grid .card h2');
var NS='http://www.w3.org/2000/svg';
// ---------- HERO ----------
var hero=d.createElement('section');hero.className='hero';
var inn=d.createElement('div');inn.className='hero-in';
var txt=d.createElement('div');txt.className='hero-tx';
if(step)txt.appendChild(step);txt.appendChild(h1);txt.appendChild(resp);
var acts=d.createElement('div');acts.className='hero-acts';
var fin=[].slice.call(main.querySelectorAll(':scope > p > a.btn, :scope > .grid .card a.btn'));
fin.forEach(function(a,i){var c=a.cloneNode(true);c.dataset.cta=(a.dataset.cta||'cta')+'-hero';if(isHome&&i>0)c.classList.add('alt');acts.appendChild(c)});
if(!isHome&&!fin.length){var a=d.createElement('a');a.className='btn';a.href='#form';a.textContent='Ir al formulario';a.dataset.cta='hero-formulario';acts.appendChild(a)}
txt.appendChild(acts);
var art=d.createElement('div');art.className='hero-art';art.setAttribute('aria-hidden','true');
art.innerHTML='<svg class="rings" viewBox="0 0 600 600"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A46CFB"/><stop offset="1" stop-color="#5CF000"/></linearGradient></defs>'
+'<g fill="none" stroke="url(#g1)" stroke-width="1.5"><circle cx="300" cy="300" r="270" opacity=".35"/><circle cx="300" cy="300" r="210" opacity=".5" stroke-dasharray="6 10"/><circle cx="300" cy="300" r="150" opacity=".7"/><circle cx="300" cy="300" r="90" opacity=".9" stroke-dasharray="2 8"/></g>'
+'<g class="hex" fill="none" stroke="#A46CFB" stroke-width="1.2" opacity=".55"><polygon points="300,60 508,180 508,420 300,540 92,420 92,180"/><polygon points="300,120 456,210 456,390 300,480 144,390 144,210" stroke="#5CF000" opacity=".6"/></g>'
+'<g font-family="Consolas,monospace" font-size="15" fill="#d6d0e0" opacity=".85"><text x="196" y="270">const reto = 32;</text><text x="196" y="296" fill="#5CF000">hackathon.start("19 feb");</text><text x="196" y="322">equipo.build(idea);</text><text x="196" y="348" fill="#A46CFB">// demo en vivo</text></g></svg>';
var chips=[['32 h','de trabajo',.12,.14],['19–21 feb','2027',.62,.08],['Cumbayá','USFQ',.70,.62],['3.ª','edición',.08,.66]];
var cs=chips.map(function(c){var e=d.createElement('div');e.className='chip';e.innerHTML='<b>'+c[0]+'</b><span>'+c[1]+'</span>';art.appendChild(e);return{e:e,fx:c[2],fy:c[3],x:0,y:0,vx:0,vy:0,drag:0}});
inn.appendChild(txt);inn.appendChild(art);hero.appendChild(inn);
var cue=d.createElement('a');cue.className='cue';cue.href='#c1';cue.setAttribute('aria-label','Bajar al contenido');cue.innerHTML='<i></i>';hero.appendChild(cue);
main.parentNode.insertBefore(hero,main);
// ---------- BANDAS ----------
var kids=[].slice.call(main.children),bands=[],cur=null,cta=null;
kids.forEach(function(k){
  if(k.tagName==='H2'){cur=d.createElement('section');cur.className='band';var n=bands.length+1;cur.id='c'+n;cur.innerHTML='<span class="num" aria-hidden="true">0'+n+'</span>';cur.appendChild(k);bands.push(cur)}
  else if(k.tagName==='P'&&k.querySelector('a.btn')&&!k.querySelector('iframe')&&!isHome){cta=k}
  else if(k.querySelector&&k.querySelector('iframe')){var b=d.createElement('section');b.className='band';b.id='form';b.appendChild(k);bands.push(b);cur=null}
  else if(k.classList.contains('grid')&&isHome){var b2=d.createElement('section');b2.className='band';b2.id='c1';b2.innerHTML='<span class="num" aria-hidden="true">01</span><h2>Elige tu recorrido</h2>';b2.appendChild(k);bands.push(b2);cur=null}
  else if(cur){cur.appendChild(k)}
  else{var b3=d.createElement('section');b3.className='band';b3.id=bands.length?'':'c1';b3.appendChild(k);bands.push(b3);cur=b3}
});
main.textContent='';bands.forEach(function(b){main.appendChild(b)});
if(!d.getElementById('c1')&&bands[0])bands[0].id='c1';
if(cta){var cb=d.createElement('section');cb.className='cta-band';var hh=d.createElement('h2');hh.textContent='Siguiente paso';cb.appendChild(hh);cb.appendChild(cta);main.appendChild(cb)}
main.classList.add('wide');
// reaparecer al hacer scroll (bandas y tarjetas)
d.documentElement.classList.add('js');
var sel=main.querySelectorAll('.band > *:not(.num)');sel.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});sel.forEach(function(e){io.observe(e)})}else sel.forEach(function(e){e.classList.add('in')});
// ---------- BOTÓN FLOTANTE ----------
var tgt=hero.querySelector('.btn');
if(tgt&&!isHome&&fin.length){var fl=tgt.cloneNode(true);fl.classList.add('float');fl.dataset.cta=(tgt.dataset.cta||'cta').replace('-hero','')+'-flotante';d.body.appendChild(fl)}
// ---------- SCROLL ----------
var ticking=false;function onS(){ticking=false;var y=scrollY,h=hero.offsetHeight,p=Math.min(1,y/(h*.8));
 inn.style.opacity=(1-p*1.1).toFixed(3);inn.style.transform='translateY('+(y*.25).toFixed(1)+'px) scale('+(1-p*.06).toFixed(3)+')';
 art.style.setProperty('--py',(y*-.12).toFixed(1)+'px');
 var f=d.querySelector('.btn.float');if(f){var cb=d.querySelector('.cta-band'),vis=cb&&cb.getBoundingClientRect().top<innerHeight;f.classList.toggle('show',y>h*.7&&!vis)}}
if(!rm){addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onS)}},{passive:true});onS()}
// ---------- FÍSICA DE FICHAS ----------
function layout(){var r=art.getBoundingClientRect();cs.forEach(function(c){c.x=c.fx*(r.width-c.e.offsetWidth);c.y=c.fy*(r.height-c.e.offsetHeight)})}
layout();addEventListener('resize',layout);
if(!rm){var last=0,W,H;
cs.forEach(function(c){var px,py;c.e.addEventListener('pointerdown',function(e){c.drag=1;px=e.clientX;py=e.clientY;c.e.setPointerCapture(e.pointerId);c.e.classList.add('grab')});
c.e.addEventListener('pointermove',function(e){if(!c.drag)return;var dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;c.x+=dx;c.y+=dy;c.vx=dx*.9;c.vy=dy*.9});
function up(){c.drag=0;c.e.classList.remove('grab')}c.e.addEventListener('pointerup',up);c.e.addEventListener('pointercancel',up)});
(function f(t){var dt=Math.min(32,t-last)/16;last=t;var r=art.getBoundingClientRect();W=r.width;H=r.height;
 cs.forEach(function(c,i){var w=c.e.offsetWidth,h=c.e.offsetHeight;if(!c.drag){c.vy+=Math.sin(t/1400+i*1.7)*.012*dt;c.vx+=Math.cos(t/1700+i)*.01*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=.985;c.vy*=.985;
  if(c.x<0){c.x=0;c.vx=Math.abs(c.vx)*.7}if(c.x>W-w){c.x=W-w;c.vx=-Math.abs(c.vx)*.7}if(c.y<0){c.y=0;c.vy=Math.abs(c.vy)*.7}if(c.y>H-h){c.y=H-h;c.vy=-Math.abs(c.vy)*.7}}
  });
 cs.forEach(function(a,i){for(var j=i+1;j<cs.length;j++){var b=cs[j],ax=a.x+a.e.offsetWidth/2,ay=a.y+a.e.offsetHeight/2,bx=b.x+b.e.offsetWidth/2,by=b.y+b.e.offsetHeight/2,dx=bx-ax,dy=by-ay,mw=(a.e.offsetWidth+b.e.offsetWidth)/2+8,mh=(a.e.offsetHeight+b.e.offsetHeight)/2+8;if(Math.abs(dx)<mw&&Math.abs(dy)<mh){var ox=mw-Math.abs(dx),oy=mh-Math.abs(dy);if(ox<oy){var sx=(dx<0?-1:1)*ox/2;if(!a.drag)a.x-=sx;if(!b.drag)b.x+=sx;a.vx-=Math.sign(dx)*.4;b.vx+=Math.sign(dx)*.4}else{var sy=(dy<0?-1:1)*oy/2;if(!a.drag)a.y-=sy;if(!b.drag)b.y+=sy;a.vy-=Math.sign(dy)*.4;b.vy+=Math.sign(dy)*.4}}}});
 cs.forEach(function(c){c.e.style.transform='translate('+c.x.toFixed(1)+'px,'+c.y.toFixed(1)+'px)'});
 requestAnimationFrame(f)})(0)}
else cs.forEach(function(c){c.e.style.transform='translate('+c.x+'px,'+c.y+'px)'});
// ratón: el anillo gira con el cursor
if(!rm)hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();art.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5).toFixed(3));art.style.setProperty('--ry',((e.clientY-r.top)/r.height-.5).toFixed(3))});
requestAnimationFrame(function(){requestAnimationFrame(done)});
})();
