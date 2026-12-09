(function(){
const $=id=>document.getElementById(id);
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h1b=document.querySelector('.hero h1 b');
if(h1b){const t=h1b.textContent;h1b.innerHTML=[...t].map((c,i)=>c===' '?' ':'<span class="ch" style="animation-delay:'+(0.3+i*0.05)+'s">'+c+'</span>').join('')}
const sf=$('sframe');
for(let i=0;i<14;i++){const s=document.createElement('i');s.className='twinkle';s.style.left=Math.random()*95+'%';s.style.top=(10+Math.random()*55)+'%';s.style.animationDelay=(Math.random()*2.4)+'s';const z=2+Math.random()*5;s.style.width=s.style.height=z+'px';sf.appendChild(s)}
const st=document.querySelector('.stext');
new MutationObserver(()=>{st.classList.remove('anim');void st.offsetWidth;st.classList.add('anim');const a=$('sart');a.style.animation='none';void a.offsetWidth;a.style.animation=''}).observe($('sh'),{childList:true,characterData:true,subtree:true});
st.classList.add('anim');
const stage=document.querySelector('.stage');
[[300,9,'o1'],[360,14,'o2'],[250,6,'o3']].forEach(([d,s,c],i)=>{const o=document.createElement('div');o.className='orbit '+c;o.style.width=o.style.height=d+'px';o.style.margin=(-d/2)+'px 0 0 '+(-d/2)+'px';o.style.animationDuration=s+'s';o.style.transform='rotateX(70deg)';o.style.animationDirection=i%2?'reverse':'normal';stage.appendChild(o)});
const roll=$('roll'),cube=$('cube');
roll.addEventListener('click',()=>{cube.classList.add('rolling');setTimeout(()=>cube.classList.remove('rolling'),1700)});
if(!rm&&matchMedia('(hover:hover)').matches){
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');document.querySelectorAll('.card').forEach(k=>{if(k!==c)k.style.transform=''});if(!c)return;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-6px)'});
 let last=0;document.addEventListener('pointermove',e=>{const n=performance.now();if(n-last<40)return;last=n;const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.background=['#ffd23f','#ff5a4e','#5ef0ff','#2fbf71'][Math.random()*4|0];s.style.setProperty('--dx',(Math.random()*40-20)+'px');s.style.setProperty('--dy',(Math.random()*40+10)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)});
}
document.addEventListener('click',e=>{if(!e.target.closest('.btn,.opt,.tab,.obj'))return;for(let i=0;i<10;i++){const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.background=['#ffd23f','#ff5a4e','#5ef0ff'][i%3];const a=Math.random()*6.28,d=30+Math.random()*40;s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}});
const tabs=$('tabs');tabs.addEventListener('click',()=>{document.querySelectorAll('.panel').forEach(p=>{if(!p.hidden){p.style.animation='none';void p.offsetWidth;p.style.animation=''}})});
})();
