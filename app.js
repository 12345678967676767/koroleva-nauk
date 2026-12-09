(function(){
const $=id=>document.getElementById(id);
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;

const sky=$('sky'),sx=sky.getContext('2d');let P=[];
function sizeSky(){sky.width=sky.clientWidth*devicePixelRatio;sky.height=sky.clientHeight*devicePixelRatio;P=Array.from({length:40},()=>({x:Math.random()*sky.width,y:Math.random()*sky.height,r:(Math.random()*3+1)*devicePixelRatio,v:(Math.random()*.4+.1)*devicePixelRatio,a:Math.random()*6}))}
new ResizeObserver(sizeSky).observe(sky);
function drawSky(){sx.clearRect(0,0,sky.width,sky.height);for(const p of P){p.y-=p.v;p.a+=.01;if(p.y<-10)p.y=sky.height+10;const x=p.x+Math.sin(p.a)*20;sx.fillStyle='rgba(255,255,255,.5)';sx.beginPath();sx.arc(x,p.y,p.r,0,7);sx.fill();if(p.r>3*devicePixelRatio){sx.strokeStyle='rgba(255,210,63,.45)';sx.lineWidth=devicePixelRatio;sx.beginPath();sx.ellipse(x,p.y,p.r*4,p.r*1.4,p.a,0,7);sx.stroke()}}if(!rm)requestAnimationFrame(drawSky)}
requestAnimationFrame(drawSky);

const queen=(c)=>`<g class="rise"><path d="M100 640 L140 330 H220 L260 640Z" fill="${c}"/><g fill="#fff" opacity=".25"><circle cx="180" cy="460" r="14"/><ellipse cx="180" cy="460" rx="50" ry="16" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="180" cy="460" rx="50" ry="16" fill="none" stroke="#fff" stroke-width="4" transform="rotate(60 180 460)"/><ellipse cx="180" cy="460" rx="50" ry="16" fill="none" stroke="#fff" stroke-width="4" transform="rotate(120 180 460)"/></g><circle cx="180" cy="280" r="54" fill="#ffd8b5"/><path d="M126 270 Q130 200 180 205 Q232 200 234 270 Q220 240 180 238 Q140 240 126 270Z" fill="#5a2b12"/><circle cx="162" cy="285" r="6" fill="#0b1233"/><circle cx="198" cy="285" r="6" fill="#0b1233"/><path d="M166 308 Q180 318 194 308" stroke="#0b1233" stroke-width="4" fill="none"/><circle cx="150" cy="302" r="8" fill="#ff9a9a" opacity=".6"/><circle cx="210" cy="302" r="8" fill="#ff9a9a" opacity=".6"/><path class="float" d="M132 210 L124 150 L155 178 L180 130 L205 178 L236 150 L228 210Z" fill="#ffd23f"/><circle cx="180" cy="180" r="9" fill="#ff5a4e"/><path d="M270 470 V300" stroke="#ffd23f" stroke-width="8"/><path class="float" d="M262 250 L290 250 L272 280 L292 280 L256 330 L268 290 L250 290Z" fill="#ffd23f"/></g>`;
const S=[
 {bg:'#1d3bd1',h:'Жила-была королева',p:'Ее зовут Физика. Она правит всеми науками уже больше двух тысяч лет.',art:()=>queen('#ff5a4e')},
 {bg:'#ff5a4e',h:'Ее владения огромны',p:'Свет и звук, тепло и электричество, атомы и звезды. Все подчиняется ее законам.',art:()=>`<g class="rise"><circle cx="180" cy="230" r="80" fill="#ffd23f"/>${[0,40,80,120,160,200,240,280,320].map(a=>`<path d="M${180+100*Math.cos(a*Math.PI/180)} ${230+100*Math.sin(a*Math.PI/180)} L${180+130*Math.cos(a*Math.PI/180)} ${230+130*Math.sin(a*Math.PI/180)}" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M40 440 Q100 380 160 440 T280 440 T400 440" stroke="#fff" stroke-width="8" fill="none"/><circle cx="90" cy="120" r="10" fill="#fff"/><circle cx="290" cy="90" r="6" fill="#fff"/></g>`},
 {bg:'#0b1233',h:'Ее верные рыцари',p:'Архимед, Ньютон и Эйнштейн служили ей и открыли ее главные тайны.',art:()=>`<g>${[[90,'#ffd23f','A'],[180,'#ff5a4e','N'],[270,'#2fbf71','E']].map(([x,c,l],i)=>`<g style="animation-delay:${i*.2}s" class="rise"><circle cx="${x}" cy="230" r="40" fill="#ffd8b5"/><path d="M${x-50} 420 L${x-30} 280 H${x+30} L${x+50} 420Z" fill="${c}"/><text x="${x}" y="370" text-anchor="middle" font-size="44" font-weight="800" fill="#0b1233" font-family="Unbounded">${l}</text></g>`).join('')}<circle cx="180" cy="120" r="16" fill="#ff5a4e"/><path d="M180 104 q8 -14 16 -8" stroke="#2fbf71" stroke-width="5" fill="none"/></g>`},
 {bg:'#2fbf71',h:'Она живет у тебя дома',p:'Когда кипит чайник или горит лампа, это работает королева Физика.',art:()=>`<g class="rise"><rect x="90" y="300" width="180" height="30" fill="#333"/><path d="M110 300 Q110 180 180 180 Q250 180 250 300Z" fill="#ff5a4e"/><path d="M250 240 L300 215" stroke="#ff5a4e" stroke-width="16"/><path class="float" d="M300 190 q-14 -24 0 -48 q14 -24 0 -48" stroke="#fff" stroke-width="8" fill="none"/><circle cx="180" cy="180" r="10" fill="#ffd23f"/></g>`},
 {bg:'#1d3bd1',h:'Узнай ее тайны',p:'Брось волшебный кубик и сыграй в игры. Собери корону и стань наследником королевы!',art:()=>`<g class="rise"><g class="float"><rect x="110" y="170" width="140" height="140" rx="22" fill="#fff" stroke="#ffd23f" stroke-width="6"/><circle cx="145" cy="205" r="12" fill="#ff5a4e"/><circle cx="215" cy="205" r="12" fill="#ff5a4e"/><circle cx="180" cy="240" r="12" fill="#ff5a4e"/><circle cx="145" cy="275" r="12" fill="#ff5a4e"/><circle cx="215" cy="275" r="12" fill="#ff5a4e"/></g><path d="M110 150 L100 100 L140 125 L180 80 L220 125 L260 100 L250 150Z" fill="#ffd23f"/></g>`}
];
let si=0,st=null,start=0;const DUR=5000;
$('bars').innerHTML=S.map(()=>'<i><b></b></i>').join('');
const bars=[...$('bars').children].map(i=>i.firstChild);
function showStory(i){si=i;const s=S[i];$('sframe').style.background=s.bg;$('sart').innerHTML=s.art();$('sh').textContent=s.h;$('sp').textContent=s.p;bars.forEach((b,k)=>b.style.width=k<i?'100%':'0');start=performance.now()}
function tick(t){if($('stories').hidden)return;const p=Math.min(1,(t-start)/DUR);bars[si].style.width=p*100+'%';if(p>=1){si<S.length-1?showStory(si+1):closeStory()}st=requestAnimationFrame(tick)}
function openStory(){$('stories').hidden=false;showStory(0);cancelAnimationFrame(st);st=requestAnimationFrame(tick)}
function closeStory(){$('stories').hidden=true;cancelAnimationFrame(st)}
$('openStory').onclick=openStory;$('sclose').onclick=closeStory;
$('tapR').onclick=()=>si<S.length-1?showStory(si+1):closeStory();
$('tapL').onclick=()=>showStory(Math.max(0,si-1));
addEventListener('keydown',e=>{if($('stories').hidden)return;if(e.key==='Escape')closeStory();if(e.key==='ArrowRight')$('tapR').click();if(e.key==='ArrowLeft')$('tapL').click()});
openStory();

const F=[
{t:"Опишите",s:"Что изучает физика",p:"Физика изучает движение, силы, свет, звук, тепло, электричество и строение атома. Она объясняет все от чайника на плите до полета ракеты.",d:'<g class="spin"><circle cx="90" cy="85" r="34" fill="#ffd23f"/><g stroke="#ffd23f" stroke-width="5">'+[0,45,90,135,180,225,270,315].map(a=>`<line x1="${90+44*Math.cos(a*Math.PI/180)}" y1="${85+44*Math.sin(a*Math.PI/180)}" x2="${90+58*Math.cos(a*Math.PI/180)}" y2="${85+58*Math.sin(a*Math.PI/180)}"/>`).join('')+'</g></g><path d="M180 130 L240 40 L260 130Z" fill="#fff"/><g class="float"><circle cx="320" cy="70" r="16" fill="#ff5a4e"/></g>'},
{t:"Сравните",s:"Физика и другие науки",p:"Математика дает физике язык формул. Химия изучает вещества, а физика объясняет атомы, из которых они состоят. Без физики не было бы и астрономии.",d:'<rect x="40" y="40" width="80" height="90" rx="12" fill="#fff"/><text x="80" y="98" text-anchor="middle" font-size="40" font-weight="800" fill="#1d3bd1">∑</text><g class="float"><rect x="150" y="20" width="100" height="130" rx="12" fill="#ffd23f"/><text x="200" y="102" text-anchor="middle" font-size="54" font-weight="800" fill="#1d3bd1">F</text></g><rect x="280" y="40" width="80" height="90" rx="12" fill="#fff"/><text x="320" y="98" text-anchor="middle" font-size="32" font-weight="800" fill="#1d3bd1">H₂O</text>'},
{t:"Объясните",s:"Почему корабль не тонет",p:"По закону Архимеда вода выталкивает тело с силой, равной весу вытесненной воды. Корпус корабля вытесняет много воды, поэтому он держится на плаву.",d:'<rect y="100" width="400" height="70" fill="#4f7cff"/><g class="float"><path d="M110 100 L130 130 H270 L290 100Z" fill="#fff"/><rect x="170" y="60" width="50" height="40" fill="#ffd23f"/><rect x="185" y="35" width="10" height="25" fill="#ff5a4e"/></g><path d="M0 100 Q50 92 100 100 T200 100 T300 100 T400 100" fill="none" stroke="#fff" stroke-width="3"/>'},
{t:"Расскажите",s:"История физики",p:"Архимед крикнул «Эврика!» в ванне. Ньютон открыл закон тяготения. Эйнштейн создал теорию относительности. Сегодня физика помогает строить смартфоны и роботов.",d:'<path d="M30 110 H370" stroke="#fff" stroke-width="4"/>'+[["III в. до н.э.",60],["1687",160],["1905",260],["сейчас",350]].map(([y,x],i)=>`<circle cx="${x}" cy="110" r="14" fill="${i==3?'#ff5a4e':'#ffd23f'}"/><text x="${x}" y="150" text-anchor="middle" font-size="14" fill="#fff" font-weight="700">${y}</text>`).join('')+'<g class="float"><circle cx="160" cy="55" r="16" fill="#ff5a4e"/></g>'},
{t:"Проанализируйте",s:"Плюсы и минусы открытий",p:"Физика подарила людям электричество, интернет и медицинские приборы. Но из ее открытий появилось и опасное оружие. Знания нужно использовать ответственно.",d:'<path d="M200 30 V140" stroke="#fff" stroke-width="5"/><g class="float"><path d="M90 60 H310" stroke="#fff" stroke-width="5"/><path d="M60 60 L120 60 L90 105Z" fill="#2fbf71"/><path d="M280 60 L340 60 L310 100Z" fill="#ff5a4e"/></g><text x="90" y="135" text-anchor="middle" font-size="16" fill="#fff" font-weight="800">польза</text><text x="310" y="135" text-anchor="middle" font-size="16" fill="#fff" font-weight="800">риск</text>'},
{t:"Подведите итоги",s:"Почему королева",p:"Физика нужна каждому человеку. Она с нами каждый день и помогает понять мир. Другие науки опираются на нее, поэтому физика по праву королева наук.",d:'<g class="float"><path d="M110 130 L90 50 L150 90 L200 30 L250 90 L310 50 L290 130Z" fill="#ffd23f"/><rect x="110" y="130" width="180" height="22" rx="6" fill="#ffd23f"/><circle cx="200" cy="100" r="12" fill="#ff5a4e"/></g>'}
];
$('cards').innerHTML=F.map((f,i)=>`<article class="card" id="c${i}"><svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">${f.d}</svg><div class="in"><span class="num">Грань ${i+1} · ${f.t}</span><h3>${f.s}</h3><p>${f.p}</p></div></article>`).join('');
$('tb').innerHTML=F.map((f,i)=>`<tr><td><b>${i+1}. ${f.t}</b></td><td>${f.s}</td><td contenteditable="true">${f.p}</td></tr>`).join('');
const R=[[0,0],[0,-90],[-90,0],[0,-180],[0,90],[90,0]];let spins=0;
$('roll').onclick=()=>{const k=Math.floor(Math.random()*6);spins+=2;const [x,y]=R[k];
 $('cube').style.transform=`rotateX(${x+360*spins}deg) rotateY(${y+360*spins}deg)`;$('res').textContent='Кубик катится…';
 document.querySelectorAll('.card').forEach(c=>c.classList.remove('hit'));
 setTimeout(()=>{$('res').innerHTML='';const b=document.createElement('b');b.textContent=`Грань ${k+1}: ${F[k].t}. `;$('res').append(b,F[k].p);const c=$('c'+k);c.classList.add('hit');c.scrollIntoView({behavior:'smooth',block:'center'})},1700)};

const cf=$('confetti'),cx=cf.getContext('2d');let bits=[];
function boom(){cf.width=innerWidth;cf.height=innerHeight;bits=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*14,vy:Math.random()*-14-4,c:['#ffd23f','#ff5a4e','#2fbf71','#1d3bd1'][Math.random()*4|0],r:Math.random()*6+4,a:Math.random()*6}));if(!rm)requestAnimationFrame(cfl)}
function cfl(){cx.clearRect(0,0,cf.width,cf.height);bits.forEach(b=>{b.vy+=.35;b.x+=b.vx;b.y+=b.vy;b.a+=.2;cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);cx.fillStyle=b.c;cx.fillRect(-b.r/2,-b.r/2,b.r,b.r*1.6);cx.restore()});bits=bits.filter(b=>b.y<cf.height+20);if(bits.length)requestAnimationFrame(cfl);else cx.clearRect(0,0,cf.width,cf.height)}

const G=[['gq','Викторина'],['gk','Найди физику'],['ga','Яблоки Ньютона'],['gs','Тонет или плавает']];
const won=[0,0,0,0];
function crown(){const n=won.reduce((a,b)=>a+b,0);const gems=[[75,100],[115,78],[165,78],[205,100]];
 $('crown').innerHTML='<path d="M40 165 L30 60 L90 115 L140 30 L190 115 L250 60 L240 165Z" fill="#ffd23f" stroke="#c99a00" stroke-width="4"/><rect x="40" y="165" width="200" height="28" rx="8" fill="#ffd23f" stroke="#c99a00" stroke-width="4"/>'+gems.map(([x,y],i)=>`<circle cx="${x}" cy="${y+40}" r="15" fill="${won[i]?['#ff5a4e','#2fbf71','#fff','#4f7cff'][i]:'rgba(0,0,0,.18)'}"/>`).join('');
 $('gscore').textContent=n+' / 4';$('gtxt').textContent=n==4?'Корона собрана! Ты наследник королевы 👑':n?'Камней на короне: '+n:'Выиграйте игры, чтобы собрать камни';$('gsub').textContent=G.map((g,i)=>(won[i]?'✓ ':'○ ')+g[1]).join('   ')}
function win(i){if(won[i])return;won[i]=1;crown();boom()}
$('tabs').innerHTML=G.map((g,i)=>`<button class="tab" role="tab" aria-selected="${i==0}" data-i="${i}">${g[1]}</button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',t===b));G.forEach((g,i)=>$(g[0]).hidden=i!=b.dataset.i);if(b.dataset.i==2)sizeCatch()};

const Q=[["Чей закон объясняет, почему корабль не тонет?",["Ньютона","Архимеда","Ома"],1],["Какой раздел физики изучает свет?",["Оптика","Механика","Акустика"],0],["Кто открыл закон всемирного тяготения?",["Эйнштейн","Галилей","Ньютон"],2],["Где физика работает, когда вы готовите еду?",["Только в холодильнике","В нагреве и кипении","Нигде"],1],["Почему физику называют королевой наук?",["Она самая старая","На ней держатся другие науки","Так решил учитель"],1]];
let qi=0,qs=0;
function showQ(){$('qnext').hidden=true;$('fb').textContent='';
 if(qi>=Q.length){$('qt').textContent=qs>=4?'Победа!':'Игра окончена';$('qo').innerHTML='';$('fb').textContent='Верных ответов: '+qs+' из 5. '+(qs>=4?'Камень ваш!':'Нужно 4 из 5 для камня.');if(qs>=4)win(0);$('qnext').hidden=false;$('qnext').textContent='Сыграть снова';return}
 const [t,o,a]=Q[qi];$('qt').textContent=(qi+1)+'. '+t;$('qo').innerHTML=o.map((x,i)=>`<button class="opt" data-i="${i}">${x}</button>`).join('');
 $('qo').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{$('qo').querySelectorAll('.opt').forEach(z=>z.disabled=true);if(+b.dataset.i==a){b.classList.add('ok');qs++;$('fb').textContent='Верно!'}else{b.classList.add('no');$('qo').children[a].classList.add('ok');$('fb').textContent='Не совсем. Верный ответ подсвечен.'}$('qnext').hidden=false;$('qnext').textContent='Дальше →'})}
$('qnext').onclick=()=>{if(qi>=Q.length){qi=0;qs=0}else qi++;showQ()};showQ();

const K=["Чайник: тепло передается воде, и она кипит при 100 °C.","Лампа: электрический ток превращается в свет.","Холодильник: испарение отнимает тепло, и внутри становится холодно.","Телевизор: экран светится тысячами крошечных огоньков разных цветов.","Ложка в стакане кажется сломанной. Это преломление света!"];
const found=new Set();
document.querySelectorAll('#kitchen .obj').forEach(o=>o.onclick=()=>{const k=+o.dataset.k;o.classList.add('found');found.add(k);$('kfb').textContent=`Найдено ${found.size} из 5. ${K[k]}`;if(found.size==5){$('kfb').textContent+=' Вся физика на кухне найдена!';win(1)}});

const cv=$('catch'),c2=cv.getContext('2d');let W=0,H=0,bx=0,apples=[],score=0,running=false,tEnd=0,last=0,spawn=0,keys={};
function sizeCatch(){const d=devicePixelRatio;W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;c2.setTransform(d,0,0,d,0,0);bx=W/2;drawCatch()}
new ResizeObserver(sizeCatch).observe(cv);
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();bx=e.clientX-r.left});
addEventListener('keydown',e=>keys[e.key]=1);addEventListener('keyup',e=>keys[e.key]=0);
function drawCatch(){c2.clearRect(0,0,W,H);c2.fillStyle='#2fbf71';c2.fillRect(0,H-24,W,24);
 c2.fillStyle='#7a4a1f';c2.fillRect(14,20,16,H-44);c2.fillStyle='#2f9e5c';c2.beginPath();c2.arc(22,30,60,0,7);c2.fill();
 apples.forEach(a=>{c2.fillStyle='#ff5a4e';c2.beginPath();c2.arc(a.x,a.y,13,0,7);c2.fill();c2.strokeStyle='#5a2b12';c2.lineWidth=3;c2.beginPath();c2.moveTo(a.x,a.y-12);c2.lineTo(a.x+3,a.y-20);c2.stroke()});
 c2.fillStyle='#c99a00';c2.beginPath();c2.moveTo(bx-46,H-70);c2.lineTo(bx+46,H-70);c2.lineTo(bx+34,H-30);c2.lineTo(bx-34,H-30);c2.fill();c2.fillStyle='#ffd23f';c2.fillRect(bx-48,H-76,96,10);
 c2.fillStyle='#0b1233';c2.font='800 18px Manrope';c2.fillText('Яблок: '+score+' / 15',W-150,30);if(running)c2.fillText('⏱ '+Math.max(0,Math.ceil((tEnd-performance.now())/1000)),W-150,54)}
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;
 if(keys.ArrowLeft)bx-=420*dt;if(keys.ArrowRight)bx+=420*dt;bx=Math.max(46,Math.min(W-46,bx));
 spawn-=dt;if(spawn<=0){apples.push({x:60+Math.random()*(W-100),y:-10,vy:30});spawn=.7+Math.random()*.6}
 apples.forEach(a=>{a.vy+=380*dt;a.y+=a.vy*dt;if(a.y>H-80&&a.y<H-50&&Math.abs(a.x-bx)<46){a.got=1;score++}});
 apples=apples.filter(a=>!a.got&&a.y<H);drawCatch();
 if(t<tEnd)requestAnimationFrame(loop);else{running=false;$('ainfo').textContent=score>=15?`Поймано ${score}! Камень ваш. Ньютон гордится!`:`Поймано ${score}. Нужно 15, попробуйте еще!`;if(score>=15)win(2);$('astart').textContent='Еще раз'}}
$('astart').onclick=()=>{if(running)return;running=true;score=0;apples=[];tEnd=performance.now()+30000;last=performance.now();$('ainfo').textContent='Ловите! 30 секунд.';requestAnimationFrame(loop)};

const SF=[["🪵",1,"Дерево легче воды и плавает."],["🔩",0,"Железо плотнее воды и тонет."],["⚽",1,"Внутри мяча воздух, поэтому он плавает."],["🪨",0,"Камень плотнее воды и тонет."],["🧊",1,"Лед легче воды и плавает. Поэтому айсберги не тонут!"],["🪙",0,"Монета маленькая, но тяжелая и тонет."]];
let fi=0,fs=0,busy=false;const it=$('sitem');
function nextF(){it.className='item';it.textContent=SF[fi][0];busy=false}
document.querySelectorAll('#gs .two .btn').forEach(b=>b.onclick=()=>{if(busy)return;busy=true;const [,ans,why]=SF[fi];const ok=+b.dataset.a===ans;if(ok)fs++;
 requestAnimationFrame(()=>it.classList.add(ans?'drop-float':'drop-sink'));$('sfb').textContent=(ok?'Верно! ':'Ошибка. ')+why;
 setTimeout(()=>{fi++;if(fi>=SF.length){$('sfb').textContent=`Верных ответов: ${fs} из 6. `+(fs>=5?'Камень ваш!':'Нужно 5 из 6.');if(fs>=5)win(3);fi=0;fs=0}nextF()},1900)});
nextF();crown();
})();
