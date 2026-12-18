const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const notes=[
['Настюш,','Я сейчас пытаюсь представить, как ты открываешь эту страницу. Очень надеюсь, что ты улыбаешься. Я бы многое отдал, чтобы сейчас это увидеть.','У нас с тобой уже три месяца. Знаешь, за что я особенно люблю наши голосовые и кружочки? Потому что я могу увидеть свою любимую и услышать свою любимую, даже находясь в Могилёве, и улыбнуться от твоего каждого сообщения, даже если ты мне рассказываешь какую-то мелочь.','Я очень жду 24-го. Хочу наконец обнять тебя и сказать всё это на ушко. А пока скажу здесь. Я тебя очень люблю, моя хорошая.'],
['Иди ко мне','Вот бы сейчас на минутку поменяться местами с твоим телефоном. Ты бы меня обняла, а я бы поцеловал тебя в лобик.','А пока пришли мне кружочек хотя бы на две секунды и просто улыбнись в нём.'],
['Моя хорошая,','Давай ты сейчас на минуточку закроешь все свои конспекты, ляжешь поудобнее, укроешься одеялком и откроешь тикаток. Можешь закидывать меня миленькими видосиками. Я посмотрю каждый из них и буду улыбаться, представляя, как однажды мы будем лежать рядышком и смотреть их с одного телефона. Я очень тобой горжусь, моя маленькая.','Если захочешь рассказать мне, как прошёл твой день, обязательно звони мне, и мы всё обсудим.'],
['Спи сладко, мой котёночек','Представь, что мы вместе засыпаем. Ты легла ко мне на грудь, а я стараюсь не шевелиться, чтобы тебе было удобно. Даже если рука уже затекла.','Целую тебя в лобик, в носик и в губки. Спокойной ночи, Настюш.']
];
const modal=$('dialog')
document.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>{
 const [title,...body]=notes[b.dataset.note];$('#heading').textContent=title;
 $('#message').replaceChildren(...body.map(s=>Object.assign(document.createElement('p'),{textContent:s})))
 modal.showModal();modal.scrollTop=0
})
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()}
const forms=[['день','дня','дней'],['час','часа','часов'],['минута','минуты','минут'],['секунда','секунды','секунд']]
function clock(el,ms){
 const t=Math.max(0,Math.floor(ms/1000))
 el.innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((n,i)=>'<div><b>'+String(n).padStart(2,'0')+'</b>'+forms[i][n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2]+'</div>').join('')
}
function tick(now=Date.now()){
 clock($('#since'),now-Date.parse('2026-09-19T00:00:00+03:00'))
 const left=Date.parse('2027-01-01T00:00:00+03:00')-now
 if(left>0)clock($('#until'),left)
 else{$('#until').style.display='none';$('#end').textContent='С Новым годом, малыш!';$('#promise').textContent='Пусть в этом году у нас будет побольше дней, когда можно сказать «доброе утро» прямо на ушко. Очень жду нашей встречи. Люблю тебя!'}
}
tick();setInterval(tick,1000)
const music=$('#music'),audio=$('audio'),label=music.querySelector('span')
function state(on,title){
 music.setAttribute('aria-pressed',String(on))
 label.textContent=title
}
function failed(){
 state(false,'Повторить')
 $('#fallback').hidden=false
 audio.controls=true
}
audio.onplaying=()=>{state(true,'Пауза');$('#fallback').hidden=true;audio.controls=false}
audio.onwaiting=()=>{if(!audio.paused)state(false,'Загрузка…')}
audio.onpause=()=>state(false,'Музыка')
audio.onerror=failed
audio.ontimeupdate=()=>music.style.setProperty('--played',(100*audio.currentTime/(audio.duration||99))+'%')
music.onclick=()=>{
 if(!audio.paused){audio.pause();return}
 if(audio.error)audio.load()
 audio.muted=false
 state(false,'Загрузка…')
 audio.play().catch(e=>{if(e.name!=='AbortError')failed()})
}
const canvas=$('canvas'),ctx=canvas.getContext('2d'),flakes=Array.from({length:85},()=>[Math.random(),Math.random(),Math.random()*1.65+.35])
function resize(){canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight}
resize();addEventListener('resize',resize)
function draw(t){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.shadowBlur=8;ctx.shadowColor="#ff9d34";for(let [x,y,r] of flakes){ctx.fillStyle="rgba(255,215,132,"+(.36+.33*Math.sin(t*.0016+x*54))+")";ctx.beginPath();ctx.arc(x*canvas.width+Math.sin(t/3000+y*40)*17,((y*canvas.height-t*r*.007)%canvas.height+canvas.height)%canvas.height,r,0,7);ctx.fill()}if(!reduced)requestAnimationFrame(draw)}
draw(0)
const shots=[
 ['us0.jpg','Люблю, когда мы пытаемся быть серьёзными.','Настя в очках и Артём с кошачьими усами'],
 ['us1.jpg','А потом у нас вырастают уши.','Мы с заячьими ушками'],
 ['us2.jpg','У нас с тобой даже усы одинаковые.','Селфи с белыми усиками'],
 ['moment.mp4','Хочу ещё раз прожить эти три секунды.','Наше короткое видео с забавным фильтром'],
 ['us3.jpg','С тобой так легко быть собой.','Мы рядом с блестящими носами'],
 ['us4.jpg','Тебе, кстати, очень идёт эта фуражка.','Настя в фуражке рядом с Артёмом'],
 ['us5.jpg','Покажи мне ещё двоих таких же.','Наше селфи в жёлтых масках'],
 ['us6.jpg','Я бы сейчас под этот плед. К тебе.','Настя и Артём под пледом']
]
const deck=$('#cards')
let current=0,touch
const cards=shots.map(([src,cap,alt],i)=>{
 const btn=document.createElement('button'),video=src.endsWith('mp4'),m=document.createElement(video?'video':'img')
 btn.className='shot';btn.setAttribute('aria-label',alt)
 if(video){m.loop=true;m.muted=true;m.playsInline=true;m.preload='metadata'}else{m.alt=alt;m.loading='lazy'}
 m.src=src;if(video){const frame=document.createElement('div');frame.className='film';frame.append(m);btn.append(frame)}else btn.append(m);deck.append(btn)
 btn.onclick=()=>{if(i===current&&video){if(m.paused)m.play().catch(()=>{});else m.pause()}else show(i===current?i+1:i)}
 return btn
})
function show(n){
 current=(n+cards.length)%cards.length
 cards.forEach((c,i)=>{
 let pos=(i-current+cards.length)%cards.length;if(pos===cards.length-1)pos=-1
 c.dataset.pos=pos;c.inert=Math.abs(pos)>1;c.tabIndex=pos===0?0:-1
 const v=c.querySelector('video')
 if(v){if(pos===0&&!reduced)v.play().catch(()=>{});else v.pause()}
 })
 $('output').textContent=(current+1)+' / '+cards.length
 $('#caption').textContent=shots[current][1]
}
show(0)
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
deck.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true})
deck.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();show(current-Math.sign(dx))}touch=null},{passive:false})
$('#album').onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
if(!reduced){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');obs.unobserve(e.target)}}))
 document.querySelectorAll('section h2,.mail button,footer .sign,.time').forEach(el=>obs.observe(el))
}
