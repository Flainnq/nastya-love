(() => {
 const find = sel => document.querySelector(sel);
 const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
 const layer = (parent, name) => {
   const el = document.createElement('div');
   el.className = name;
   el.setAttribute('aria-hidden', 'true');
   parent.append(el);
   return el;
 };
 const home = find('#home');
 const strands = layer(home, 'trinkets');
 strands.innerHTML = '<i></i>'.repeat(4);
 // The entire stroke is drawn in one movement, ending in a heart.
 find('h1 em').insertAdjacentHTML('beforeend',
   '<svg class="ink" aria-hidden="true" viewBox="0 0 326 40"><path pathLength="1" d="M5 32 Q80 13 212 19 C245 20 267 23 288 31 C275 25 258 11 267 5 C274 0 285 10 288 17 C288 5 299 -3 305 3 C314 11 295 23 288 31 Q302 25 322 27"/></svg>');
 const route = find('.route');
 const mark = document.createElement('span');
 mark.className = 'meeting';
 const heart = [...route.childNodes].find(n => n.nodeType === 3 && n.data.includes('♡'));
 heart.replaceWith(mark);
 mark.append(heart);

 // Deterministic layouts keep the centre clear for the portraits and writing.
 const groups = [home,...document.querySelectorAll('section:not(#personal):not(#finale),footer')];
 const points = [
   [[8,68,16],[32,86,10],[44,56,19],[58,8,11],[93,68,23],[82,87,11],[25,8,9]],
   [[6,13,16],[12,77,20,1],[85,30,18],[89,76,14],[92,57,23,1],[18,33,12],[23,85,11],[78,87,10]],
   [[11,48,30,1],[15,34,13],[20,12,17],[7,62,18],[86,27,22,1],[93,44,12],[83,73,28,1],[86,67,17],[25,82,16]],
   [[18,14,16,1],[12,22,12],[87,20,15],[10,75,18],[90,69,24,1],[77,86,12],[14,82,12,1]],
   [[6,45,18],[20,74,25,1],[12,63,11],[17,25,13,1],[82,31,20],[94,72,8],[77,80,22,1],[73,86,13]]
 ];
 const compact = [
   [[19,14,11],[81,24,12],[7,37,12],[90,40,9],[16,32,8]],
   [[5,8,12],[89,26,13],[6,33,10],[14,93,15,1],[85,92,12]],
   [[9,6,16,1],[14,4,10],[8,84,12],[88,82,16,1],[91,18,10]],
   [[9,21,19,1],[15,27,12],[86,21,9],[87,54,22,1],[82,58,8],[11,77,16,1],[85,80,14],[6,53,11]],
   [[8,9,13],[86,6,17,1],[12,79,18,1],[83,75,12],[74,87,16,1],[8,88,10]]
 ];
 const small = matchMedia('(max-width: 970px), (max-aspect-ratio: 1/1)');
 const skies = groups.map(el => layer(el, 'stars'));
 function decorate() {
   const map = small.matches ? compact : points;
   skies.forEach((sky,index) => {
     sky.replaceChildren();
     map[index].forEach(([x,y,size,gem],j) => {
       const light = document.createElement('i');
       if(gem) light.className = 'petal';
       light.style.cssText = '--x:'+x+'%;--y:'+y+'%;--s:'+size+'px;--speed:'+(gem?4+j%3:1.8+j%3*.7)+'s;--phase:-'+(j*1.35)+'s;--angle:'+(j%2?18:-20)+'deg';
       sky.append(light);
     });
   });
 }
 decorate();
 small.addEventListener('change',decorate);
 const observer = new IntersectionObserver(items => {
   for(const item of items) item.target.classList.toggle('live',item.isIntersecting);
 });
 observer.observe(route);
 observer.observe(find('footer'));

 const dust = layer(document.body, 'dust');
 function burst(x,y,count,drift=0) {
   if(motion.matches || !dust.animate) return;
   for(let j=0;j<count && dust.childElementCount<36;j++) {
     const node = document.createElement('i');
     const size = j%2 ? 7+Math.random()*7 : 12+Math.random()*11;
     if(j%2) node.className = 'glint';
     node.style.cssText = 'left:'+(x-size/2)+'px;top:'+(y-size/2)+'px;width:'+size+'px';
     dust.append(node);
     const dx = (Math.random()-.5)*95 + drift*26;
     const dy = -35 - Math.random()*66;
     const anim = node.animate([
       {transform:'scale(.25)',opacity:0},
       {transform:'translate('+dx*.45+'px,'+dy*.56+'px) rotate('+dx*.3+'deg)',opacity:1,offset:.3},
       {transform:'translate('+dx+'px,'+dy+'px) rotate('+dx+'deg) scale(.6)',opacity:0}
     ],{duration:790+Math.random()*530,easing:'ease-out',delay:j*24,fill:'both'});
     anim.onfinish = () => node.remove();
   }
 }
 // A tap anywhere in the sky and a change of album frame both scatter tiny hearts.
 home.addEventListener('click',e=>{
   if(e.target.closest('button,a,audio') || !e.detail) return;
   burst(e.clientX,e.clientY,7);
 });
 const album = find('#caption');
 new MutationObserver(()=>{
   const bounds = find('.pager').getBoundingClientRect();
   if(bounds.bottom>0 && bounds.top<innerHeight) {
     for(const side of [-1,1]) burst(innerWidth/2+side*Math.min(137,innerWidth*.34),bounds.bottom-3,6,side);
   }
   album.classList.remove('changed');
   requestAnimationFrame(()=>requestAnimationFrame(()=>album.classList.add('changed')));
 }).observe(album,{childList:true});
 const letter = find('dialog');
 const sprinkles = layer(letter,'confetti');
 for(const trigger of document.querySelectorAll('[data-note]')){
   trigger.addEventListener('click',()=>{
     const envelope = trigger.closest('.mail');
     letter.classList.toggle('fromMail', !!envelope);
     if(envelope) trigger.classList.add('opened');
     sprinkles.replaceChildren();
     if(motion.matches) return;
     for(let j=0;j<10;j++){
       const bit = document.createElement('i');
       bit.textContent = j%2 ? '✦' : '♥';
       bit.style.cssText = 'left:'+(7+j*8)+'%;--dx:'+(Math.random()*28-14)+'px;animation-delay:'+(0.4+Math.random()*.55)+'s;font-size:'+(12+j%4*3)+'px';
       sprinkles.append(bit);
     }
   });
 }
 letter.addEventListener('close',()=>{
   find('.mail .opened')?.classList.remove('opened');
   sprinkles.replaceChildren();
 });
})();
