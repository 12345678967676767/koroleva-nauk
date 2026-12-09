(function(){
const $=id=>document.getElementById(id);
const box=$('cards');const cards=[...box.querySelectorAll('.card')];
const names=['Опишите','Сравните','Объясните','Расскажите','Проанализируйте','Подведите итоги'];
cards.forEach((c,i)=>{c.style.animation='none';const cv=document.createElement('div');cv.className='cover';cv.innerHTML='<div><b>'+(i+1)+'</b><span>'+names[i]+'</span><small>Нажми или брось кубик</small></div>';cv.onclick=()=>reveal(i);c.appendChild(cv)});
const nav=document.createElement('div');nav.className='gnav';
nav.innerHTML='<button class="garrow" id="gprev" aria-label="Назад">←</button><div class="gdots" id="gdots">'+cards.map((c,i)=>'<button class="gdot" aria-label="Грань '+(i+1)+'"></button>').join('')+'</div><button class="garrow" id="gnext" aria-label="Дальше">→</button>';
box.after(nav);
const cnt=document.createElement('div');cnt.className='gcount';cnt.id='gcount';nav.after(cnt);
const dots=[...$('gdots').children];
let cur=0;
function go(i){i=Math.max(0,Math.min(cards.length-1,i));const c=cards[i];box.scrollTo({left:c.offsetLeft-(box.clientWidth-c.offsetWidth)/2,behavior:'smooth'})}
function mark(){const mid=box.scrollLeft+box.clientWidth/2;let best=0,bd=1e9;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});cur=best;cards.forEach((c,i)=>{c.classList.toggle('cur',i===cur);c.style.setProperty('--ry',(i<cur?18:-18)+'deg')});dots.forEach((d,i)=>{d.classList.toggle('on',i===cur);d.classList.toggle('open',cards[i].classList.contains('open'))});cnt.textContent=(cur+1)+' из '+cards.length+' · открыто '+cards.filter(c=>c.classList.contains('open')).length}
box.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});
$('gprev').onclick=()=>go(cur-1);$('gnext').onclick=()=>go(cur+1);
dots.forEach((d,i)=>d.onclick=()=>go(i));
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
box.tabIndex=0;
function reveal(i){const c=cards[i];if(c.classList.contains('open'))return go(i);go(i);const cv=c.querySelector('.cover');setTimeout(()=>{cv.classList.add('go'+(i+1));c.classList.add('open');setTimeout(()=>{cv.remove();mark()},1050);mark()},cur===i?0:450)}
new MutationObserver(ms=>{ms.forEach(m=>{const c=m.target;if(c.classList.contains('hit')){const i=cards.indexOf(c);if(i>=0){box.closest('section').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>reveal(i),500)}}})}).observe(box,{attributes:true,subtree:true,attributeFilter:['class']});
const orig=Element.prototype.scrollIntoView;
cards.forEach(c=>{c.scrollIntoView=function(){}});
mark();addEventListener('resize',mark);
})();
