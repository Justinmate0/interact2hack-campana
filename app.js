(function(){var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var tabs=[].slice.call(d.querySelectorAll('.tb')),pans=[].slice.call(d.querySelectorAll('main > .pn')),cur=-1,prog=d.getElementById('prog'),ids=tabs.map(function(t){return t.id.slice(2)});
function act(i,o){o=o||{};if(i<0||i>=tabs.length)return;if(i===cur&&!o.force)return;cur=i;
tabs.forEach(function(t,j){var on=j===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
pans.forEach(function(p,j){p.hidden=j!==i});prog.style.width=((i+1)/tabs.length*100)+'%';
var t=tabs[i];if(t.scrollIntoView)t.scrollIntoView({inline:'center',block:'nearest',behavior:rm?'auto':'smooth'});
if(o.push!==false)history.replaceState(null,'','#'+ids[i]);
if(!o.noscroll)scrollTo({top:0,behavior:'auto'});if(o.focus)t.focus();
if(window.gtag)gtag('event','pestana',{nombre:ids[i]});
d.dispatchEvent(new CustomEvent('tab',{detail:i}));if(ids[i]==='registro')loadForm();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){act(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();act((i+1)%tabs.length,{focus:1})}else if(e.key==='ArrowLeft'){e.preventDefault();act((i+tabs.length-1)%tabs.length,{focus:1})}else if(e.key==='Home'){e.preventDefault();act(0,{focus:1})}else if(e.key==='End'){e.preventDefault();act(tabs.length-1,{focus:1})}})});
d.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){e.preventDefault();act(+g.dataset.go)}});
d.addEventListener('keydown',function(e){if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.target.closest('input,textarea,select,[role=tablist],.jt,.tw,.lb'))return;if(e.key==='ArrowRight')act(Math.min(cur+1,tabs.length-1));else if(e.key==='ArrowLeft')act(Math.max(cur-1,0))});
function fromHash(){var h=location.hash.slice(1),i=ids.indexOf(h);return i<0?0:i}addEventListener('hashchange',function(){act(fromHash())});
// flip personas
d.querySelectorAll('.flip').forEach(function(f){var fr=f.querySelector('.front'),bk=f.querySelector('.back');function set(on){f.classList.toggle('on',on);fr.setAttribute('aria-hidden',on);bk.setAttribute('aria-hidden',!on);f.querySelectorAll('.front .fb').forEach(function(b){b.tabIndex=on?-1:0;b.setAttribute('aria-expanded',on)});f.querySelectorAll('.back .fb').forEach(function(b){b.tabIndex=on?0:-1});}
f.querySelectorAll('.fb').forEach(function(b){b.addEventListener('click',function(){set(!f.classList.contains('on'))})});fr.addEventListener('click',function(e){if(!e.target.closest('button'))set(true)})});
// tilt 3D
if(!rm)d.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest('.tilt');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*10).toFixed(2)+'deg');t.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*10).toFixed(2)+'deg')});
d.addEventListener('pointerout',function(e){var t=e.target.closest&&e.target.closest('.tilt');if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}});
// embudos
d.querySelectorAll('.fun').forEach(function(f){var ts=[].slice.call(f.querySelectorAll('.st')),ps=[].slice.call(f.querySelectorAll('.sp')),ls=[].slice.call(f.querySelectorAll('.ly')),stk=f.querySelector('.stack');
function go(i,foc){ts.forEach(function(t,j){var on=i===j;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;ps[j].hidden=!on;ls[j].classList.toggle('on',on)});if(foc)ts[i].focus();if(window.gtag)gtag('event','etapa_embudo',{persona:f.dataset.k,etapa:i+1})}
ts.forEach(function(t,i){t.addEventListener('click',function(){go(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go((i+1)%4,1);else if(e.key==='ArrowLeft')go((i+3)%4,1)})});ls.forEach(function(l,i){l.addEventListener('click',function(){go(i)})});
if(!rm)f.querySelector('.f3d').addEventListener('pointermove',function(e){var r=this.getBoundingClientRect();stk.style.setProperty('--fz',(-24+((e.clientX-r.left)/r.width-.5)*50)+'deg');stk.style.setProperty('--fx',(58+((e.clientY-r.top)/r.height-.5)*-24)+'deg')})});
// journey
var jb=[].slice.call(d.querySelectorAll('[data-j]'));jb.forEach(function(b){b.addEventListener('click',function(){jb.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});d.querySelectorAll('.jt').forEach(function(t){t.hidden=t.dataset.k!==b.dataset.j})})});
// journey: arrastrar con mouse y flechas
d.querySelectorAll('.jt').forEach(function(t){var sx,sl,mv=0,dn=0;t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=1;mv=0;sx=e.clientX;sl=t.scrollLeft});
addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){mv=1;t.classList.add('drag')}if(mv)t.scrollLeft=sl-dx});
addEventListener('pointerup',function(){if(!dn)return;dn=0;t.classList.remove('drag')})});
d.querySelectorAll('.jb').forEach(function(b){b.addEventListener('click',function(){var t=d.querySelector('.jt:not([hidden])');if(t)t.scrollBy({left:+b.dataset.jd*(t.firstElementChild.offsetWidth+16),behavior:rm?'auto':'smooth'})})});
// keywords
var fs={p:'Todas',e:'Todas'},rows=[].slice.call(d.querySelectorAll('#kwt tbody tr')),kc=d.getElementById('kwc');
function filt(){var n=0;rows.forEach(function(r){var ok=(fs.p==='Todas'||r.dataset.p===fs.p||r.dataset.p==='Ambas')&&(fs.e==='Todas'||r.dataset.e===fs.e);r.hidden=!ok;if(ok)n++});kc.textContent='Mostrando '+n+' de '+rows.length+' términos (incluye los de ambas personas).'}
d.querySelectorAll('.filt button').forEach(function(b){b.addEventListener('click',function(){var g=b.dataset.g;fs[g]=b.dataset.f;d.querySelectorAll('.filt button[data-g='+g+']').forEach(function(x){x.classList.toggle('on',x===b)});filt()})});filt();
// lightbox
var lb=d.getElementById('lb'),lbi=d.getElementById('lbi'),lbc=d.getElementById('lbc'),last;
d.querySelectorAll('.shot').forEach(function(s){s.addEventListener('click',function(){last=s;lbi.src=s.dataset.src;lbi.alt=s.dataset.cap;lbc.textContent=s.dataset.cap;lb.hidden=false;d.getElementById('lbx').focus()})});
function clo(){lb.hidden=true;lbi.removeAttribute('src');if(last)last.focus()}d.getElementById('lbx').addEventListener('click',clo);lb.addEventListener('click',function(e){if(e.target===lb)clo()});d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)clo()});
// crm flow
var nds=[].slice.call(d.querySelectorAll('.nd')),ni=[].slice.call(d.querySelectorAll('#ndi > div'));nds.forEach(function(n){n.addEventListener('click',function(){nds.forEach(function(x){x.classList.toggle('on',x===n)});ni.forEach(function(p){p.hidden=p.dataset.n!==n.dataset.d})})});
// kpi tap
d.querySelectorAll('.kpi').forEach(function(k){k.addEventListener('click',function(){k.classList.toggle('on')});k.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();k.classList.toggle('on')}})});
// contadores
function cnt(root){root.querySelectorAll('[data-n]').forEach(function(b){if(b.dataset.d)return;b.dataset.d=1;if(rm)return;var n=+b.dataset.n,s=b.dataset.s||'',a=performance.now();(function f(t){var q=Math.min(1,(t-a)/1200);b.textContent=Math.round(n*(1-Math.pow(1-q,3)))+s;if(q<1)requestAnimationFrame(f)})(a)})}
d.addEventListener('tab',function(e){var p=pans[e.detail];if(p.id==='p-evento')cnt(p)});
// formulario
var fr=d.getElementById('frm'),sw=[].slice.call(d.querySelectorAll('.sw [data-f]'));
function setF(k){if(fr.dataset.cur===k)return;fr.dataset.cur=k;fr.src=fr.dataset[k];sw.forEach(function(b){var on=b.dataset.f===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})}
function loadForm(){setF(fr.dataset.cur||'sofia')}sw.forEach(function(b){b.addEventListener('click',function(){setF(b.dataset.f)})});
act(fromHash(),{push:false,noscroll:true,force:true});
})();

(function(){var d=document,sw=[].slice.call(d.querySelectorAll('[data-tp]')),gs=[].slice.call(d.querySelectorAll('.tpg'));sw.forEach(function(b){b.addEventListener('click',function(){sw.forEach(function(x){var o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-selected',o)});gs.forEach(function(g){g.hidden=g.dataset.tpg!==b.dataset.tp})})});[].slice.call(d.querySelectorAll('.tpb')).forEach(function(b){b.addEventListener('click',function(){var g=b.closest('.tpg');[].slice.call(g.querySelectorAll('.tpb')).forEach(function(x){var o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});[].slice.call(g.querySelectorAll('.tpv')).forEach(function(v){v.hidden=v.dataset.tpv!==b.dataset.tpi})})})})();
