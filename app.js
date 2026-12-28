const $ = s=>document.querySelector(s), $$ = s=>[...document.querySelectorAll(s)];
const hero=$('.hero'), universe=$('.universe'), canvas=$('#stars'), ctx=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const sky=$('.sky'), flares=$('.flares');
function stars(){
 const w=hero.offsetWidth,h=hero.offsetHeight,d=Math.min(devicePixelRatio,2,3200/w);
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
 const mobile=getComputedStyle(hero).display==='block';
 const radius=universe.offsetWidth*.405, cx=universe.offsetLeft;
 const cy=universe.offsetTop+(mobile?universe.offsetWidth/2:0);
 sky.style.setProperty('--cx',cx+'px');
 sky.style.setProperty('--cy',cy+'px');
 sky.style.setProperty('--radius',radius+'px');
 let seed=671;
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function glow(x,y,r,color,strength){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,'rgba('+color+','+strength+')');
   g.addColorStop(.35,'rgba('+color+','+strength*.38+')');
   g.addColorStop(1,'rgba('+color+',0)');
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
 }
 const palette=['219,221,255','200,173,255','175,207,255','255,245,239'];
 function point(x,y,r,alpha){
   const color=palette[Math.floor(rand()*palette.length)];
   if(r>1)glow(x,y,r*6,color,alpha*.42);
   ctx.fillStyle='rgba('+color+','+alpha+')';
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 }
 // Keep the type easy to read, with a denser band of dust along the planet's orbit.
 const area=Math.min(w*h,2700000);
 for(let i=0;i<area/580;i++){
   const x=w*rand(),y=h*rand();
   const quiet=y<h*.12||y>h*.88||(mobile?y<h*.47:(x<w*.47&&y<h*.76&&y>h*.25));
   point(x,y,.23+rand()**5*1.12,(.3+rand()*.65)*(quiet ? .4 : 1));
 }
 const track=x=>cy+radius*(mobile ? .08 : .26)-(x-cx)*.51+Math.sin(x/w*12)*h*.034;
 for(let i=0;i<65;i++){
   const x=rand()*w;
   glow(x,track(x)+(rand()-.5)*h*.17, Math.min(w,h)*(.04+.14*rand()),i%2?'120,69,206':'93,107,208',.047);
 }
 for(let i=0;i<area/280;i++){
   const x=w*rand(),y=track(x)+(rand()+rand()+rand()-1.5)*h*.16;
   point(x,y,.18+rand()**3*.62,.18+rand()*.55);
 }
 const anchors=mobile?
 [[.89,.155,6],[.065,.51,5],[.23,.56,8],[.87,.49,5],[.085,.84,7],[.32,.90,5],[.77,.91,4]]:
 [[.42,.211,8],[.535,.17,4],[.944,.173,6],[.28,.86,5],[.035,.371,5],[.67,.153,4],[.978,.726,7],[.17,.155,4],[.35,.663,4],[.69,.874,5],[.395,.805,9],[.465,.707,5],[.535,.345,5],[.11,.921,4],[.835,.85,4]];
 flares.replaceChildren();
 for(const [a,b,size] of anchors){
   if(Math.hypot(w*a-cx,h*b-cy)<radius)continue;
   const star=document.createElement('i');
   star.style.cssText='left:'+a*100+'%;top:'+b*100+'%;width:'+size*2+'px;animation-duration:'+(3+rand()*4)+'s;animation-delay:-'+rand()*6+'s';
   flares.append(star);
 }
}
const skySize=new ResizeObserver(stars);
skySize.observe(hero);skySize.observe(universe);
let px=0,py=0,x=0,y=0,frame;
function move(){
 frame=0;
 const sy=Math.min(scrollY,hero.offsetHeight);
 x+=(px-x)*.075;y+=(py-y)*.075;
 hero.style.setProperty('--x',reduce.matches?'0px':x+'px');
 hero.style.setProperty('--y',reduce.matches?'0px':(y+.19*sy)+'px');
 sky.style.setProperty('--drift',reduce.matches?'0px':sy*.39+'px');
 if(Math.abs(x-px)+Math.abs(y-py)>.1)requestMove()
}
function requestMove(){if(!frame) frame=requestAnimationFrame(move)}
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduce.matches)return;
 px=20*(e.clientX/innerWidth-.5);py=18*(e.clientY/innerHeight-.5);requestMove()
});
hero.addEventListener('pointerleave',()=>{px=py=0;requestMove()});
reduce.addEventListener('change',requestMove);
const nav=$$('nav a');
function track(){
 $('header').classList.toggle('scrolled',scrollY>35);
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-4?null:nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.32).pop();
 nav.forEach(a=>a.classList.toggle('active',a===active));
 if(scrollY<=hero.offsetHeight+80)requestMove()
}
addEventListener('scroll',track,{passive:true});track();
function menu(open){
 $('header').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open);
}
$('.menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const panel=$('#panel'),dialog=$('dialog');
function show(title,contents,label=''){
 panel.innerHTML='<div class="eyebrow">'+label+'</div><h3 id="modalTitle">'+title+'</h3>'+contents;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()
};
const scenes=$$('.art img');
const facts=[
 'Сатурн — шестая планета от Солнца. Его кольца состоят из бесчисленных частиц льда с примесью пыли и камня. Ближе к планете частицы движутся быстрее, чем на внешнем краю колец.',
 'Нептун — самая далёкая от Солнца планета Солнечной системы. Один оборот по орбите занимает около 165 земных лет. После открытия в 1846 году Нептун завершил свой первый полный оборот в 2011 году.',
 'Луна делает оборот вокруг своей оси за то же время, что и вокруг Земли. Поэтому мы видим в основном одно её полушарие. Из-за небольших видимых покачиваний, либраций, с Земли можно рассмотреть около 59 % лунной поверхности.'
];
let scene=0;
function slide(direction){
 scene=(scene+direction+scenes.length)%scenes.length;
 scenes.forEach((s,i)=>s.classList.toggle('live',i===scene));
 $('#hotspot span').textContent=scenes[scene].alt;
 $('#current').textContent='0'+(scene+1);
 $('.progress').style.setProperty('--step',scene*100+'%');
}
$('.next').onclick=()=>slide(1);$('.prev').onclick=()=>slide(-1);
$('#hotspot').onclick=()=>show(scenes[scene].alt,'<p>'+facts[scene]+'</p><div class="night"><img class="spacepic" src="'+scenes[scene].src+'" alt=""></div>','Астрономия / 0'+(scene+1));
let start;
hero.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
hero.addEventListener('touchend',e=>{
 const end=e.changedTouches[0], dx=start.clientX-end.clientX;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.5)slide(Math.sign(dx))
});
hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)});

const books=[
 [69,'Физика','Учебник','Учебник рекомендован Экспертным советом УМО для всех специальностей и профессий среднего профессионального образования, в том числе для профессий из списка ТОП-50. В 2021 году получил диплом книжной премии «Золотой фонд» в номинации «Признанный лидер». К этому учебнику я также подготовила практикум по физике.',1.45,'0%','0%'],
 [67,'Астрономия','Учебник','Учебник для всех специальностей среднего профессионального образования. В 2019 и 2020 годах отмечен дипломами «Золотого фонда» в номинации «Признанный лидер». В 2021 году ту же награду получил комплект из учебника и практикума.',1.28,'3%','-3%'],
 [66,'Астрономия','Практикум','Учебно-практическое пособие к курсу астрономии. В 2019 году получило диплом «Открытие года» Всероссийской книжной премии «Золотой фонд», а в 2020 году — «Признанный лидер».',1.32,'4%','-1%'],
 [70,'Естествознание','Учебное пособие','В соавторстве с О. Е. Саенко и Т. П. Трушиной. На обложке этого издания моя фамилия — Арутюнян. Пособие рекомендовано Федеральным институтом развития образования для программ начального и среднего профессионального образования. Удостоено диплома «За высокий интерес и востребованность у образовательного сообщества России».',1.09,'0%','0%'],
 [68,'Естествознание','Практикум','В соавторстве с О. Е. Саенко и С. С. Буровой. Победитель федерального конкурса «Учебник года» в номинации «Лучший практикум» и обладатель диплома «Открытие года» премии «Золотой фонд» в 2019 году.',1.33,'1%','-3%']
];
$('.library').innerHTML=books.map(([id,title,kind,,z,l,t])=>`
 <button class="book" aria-haspopup="dialog">
  <span class="cover"><span style="--zoom:${z};--left:${l};--top:${t}"><img loading="lazy" src="assets/${id}.webp" alt=""></span></span>
  <strong>${title}</strong><small>${kind} ↗</small>
 </button>`).join('');
$$('.book').forEach((el,i)=>el.onclick=()=>{
 const [id,title,kind,text]=books[i];
 show(title,'<p>'+text+'</p><img src="assets/'+id+'.webp" alt="Издание «'+title+'»">',kind+' / КноРус');
});
const external=(url,title)=>`<a href="${url}" target="_blank" rel="noopener">${title} ↗</a>`;
$('#moreBio').onclick=()=>show('Профессиональный путь',`
 <p>Я работала в школе № 1, Ростовском торгово-экономическом колледже и Ростовском-на-Дону строительном колледже. Для электронного курса естествознания по заказу Института экономики и внешнеэкономических связей Южного федерального университета разработала раздел «Физика».</p>
 <h4>Обмен опытом</h4>
 <p>Делилась с коллегами опытом работы с комплексом «Живая физика», проводила семинар по цифровой лаборатории SensorLab. Выступала с докладами о межпредметных связях, исследовательских работах студентов и безопасности в интернете.</p>
 <h4>Повышение квалификации</h4>
 <ul>
  <li>2024 · Цифровые инструменты в образовании, 72 часа. Цикл занятий «Разговоры о важном» в СПО, 18 часов.</li>
  <li>2023 · Воспитательная работа в системе СПО, ВДЦ «Смена», 88 часов. Первая доврачебная помощь детям и взрослым, 18 часов.</li>
  <li>2022 · Современные образовательные технологии в СПО, 72 часа. «Воспитание в диалоге настоящего и будущего», МДЦ «Артек», 24 часа.</li>
  <li>2021 · Цифровые ресурсы, онлайн-сервисы и платформы для дистанционного обучения, 36 часов.</li>
  <li>2019 · Преподавание физики и информатики по ФГОС, два курса по 108 часов. Безопасное использование сайтов в учебном процессе, 24 часа.</li>
 </ul>
 <h4>За пределами занятий</h4>
 <p>Я увлекаюсь музыкой. Из книг, повлиявших на меня, особенно хочу порекомендовать коллегам «Лекции по общей психологии» А. Н. Леонтьева.</p>
 <h4>Фотоальбомы на nsportal.ru</h4>
 ${albums.map(([title,url])=>external('https://nsportal.ru'+url,title)).join('')}
`,'Обо мне');
const awards=[
 ['2021–2023','Победы студентов на олимпиадах','В 2021/22 учебном году первокурсники заняли первое, второе и третье места во Всероссийской олимпиаде по информатике на портале «Профобразование». Год спустя второкурсники заняли второе и третье места. В 2019–2021 годах студенты также становились призёрами олимпиад по физике.'],
 ['2021–2022','Профессиональные конкурсы','В 2022 году получила диплом III степени конкурса «Лучший сайт педагога» и диплом «Общественное признание». В 2021 году заняла второе место во Всероссийском конкурсе эссе «Мой выбор — профобразование» и третье в конкурсе «Портфолио педагога профессионального образования».'],
 ['2021–2022','Работа в жюри','Оценивала студенческие исследования и эксперименты по физике на областном и международном этапах конкурсов. В 2022 году вошла в жюри конкурса «Путешествие по космическим дорогам» и международного конкурса методических разработок по физике и астрономии.'],
 ['2017–2021','Книжные премии и звание «Заслуженный автор»','Издательство «КноРус» присвоило мне звание заслуженного автора и вручило именную золотую карту «VIP-автор». Учебники и пособия неоднократно получали дипломы «Признанный лидер» и «Открытие года» премии «Золотой фонд». В 2019 году практикум по естествознанию стал лучшим на конкурсе «Учебник года».'],
 ['2017–2019','Исследовательские проекты','Два учебных года подряд мои студенты занимали второе место на территориальном этапе выставки-конкурса исследовательских и экспериментальных работ по физике. В 2019 году получила благодарственное письмо РТЭК за подготовку призёра научно-практической конференции.'],
 ['2015','«Учитель года»','Победила в конкурсе «Учитель года Мясниковского района» и в первом туре конкурса «Учитель года Дона». Получила сертификат на премию главы района «Развитие педагогического потенциала».']
];
$('#timeline').innerHTML=awards.map(([year,name,text])=>`<details><summary><small>${year}</small>${name}<svg><use href="#plus"/></svg></summary><p>${text}</p></details>`).join('');
const docs=[
 [80,'Заслуженный автор «КноРус»'],[83,'«Учитель года Дона»'],[74,'«Учебник года»'],[79,'Премия «Золотой фонд»'],[71,'Астрономия. Практикум'],[72,'Астрономия'],[73,'Естествознание'],[75,'«Признанный лидер»'],[76,'«Признанный лидер»'],[77,'Диплом лауреата'],[78,'«Признанный лидер»'],[84,'Портфолио педагога'],[85,'«Мой выбор — профобразование»'],[86,'Общественное признание'],[87,'Лучший сайт педагога'],[93,'Благодарность']
];
let docIndex=0;
function gallery(i){
 docIndex=(i+docs.length)%docs.length;
 const [id,name]=docs[docIndex];
 const focus=document.activeElement.matches('#panel .next')?'.next':document.activeElement.matches('#panel .prev')?'.prev':null;
 show(name,`<img src="assets/${id}.webp" alt="${name}"><div class="controls">
 <button class="round prev" aria-label="Предыдущая награда"><svg><use href="#arrow"/></svg></button>
 <span aria-live="polite">${docIndex+1} / ${docs.length}</span>
 <button class="round next" aria-label="Следующая награда"><svg><use href="#arrow"/></svg></button></div>`,'Награды');
 if(focus)$('#panel '+focus).focus({preventScroll:true});
 $('#panel .prev').onclick=()=>gallery(docIndex-1);
 $('#panel .next').onclick=()=>gallery(docIndex+1);
}
dialog.addEventListener('keydown',e=>{
 if(!$('#panel .controls'))return;
 if(e.key==='ArrowRight')gallery(docIndex+1);
 if(e.key==='ArrowLeft')gallery(docIndex-1);
});
$('#diplomas').onclick=()=>gallery(0);

const search=$('.search input');
let category=-1,limit=6;
$('.filters').innerHTML=['Все',...categories].map(title=>'<button>'+title+'</button>').join('');
const filters=$$('.filters button');
const normalize=s=>s.toLowerCase().replaceAll('ё','е');
function render(){
 filters.forEach((f,i)=>f.setAttribute('aria-pressed',category===i-1));
 const q=normalize(search.value.trim()).split(/\s+/);
 const list=materials.filter(([c,title])=>(category===-1||category===c)&&q.every(w=>normalize(categories[c]+' '+title).includes(w)));
 $('#count').textContent=list.length+' из '+materials.length;
 $('#results').innerHTML=list.slice(0,limit).map(([c,title,url])=>`<a href="https://nsportal.ru${url}" target="_blank" rel="noopener" class="result"><small>${categories[c]}</small>${title}<svg class="up"><use href="#arrow"/></svg></a>`).join('')||'<p>Ничего не найдено. Измените запрос или выберите другую тему.</p>';
 $('#more').hidden=list.length<=limit
}
filters.forEach((f,i)=>f.onclick=()=>{category=i-1;limit=6;render()});
search.oninput=()=>{limit=6;render()};
$('#more').onclick=()=>{limit+=8;render()};
render();
