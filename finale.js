(()=>{
 const movie=document.getElementById('greeting'), song=document.querySelector('audio'),
 finale=document.getElementById('finale'), sparks=finale.querySelector('.sparks');
 let resume=false, fadeFrame, near=false;
 function fade(to){
   cancelAnimationFrame(fadeFrame);
   const from=song.volume, start=performance.now();
   function step(now){
     const t=Math.min(1,Math.max(0,(now-start)/650));
     song.volume=from+(to-from)*t;
     if(t<1 && !song.paused)fadeFrame=requestAnimationFrame(step);
   }
   if(!song.paused) fadeFrame=requestAnimationFrame(step);
 }
 new IntersectionObserver(([entry])=>{
   near=entry.intersectionRatio>.55 && !movie.ended;
   fade(near ? .18 : 1);
 },{threshold:[0,.55,.6]}).observe(movie);
 movie.addEventListener('play',()=>{
   cancelAnimationFrame(fadeFrame);
   resume=resume||!song.paused;
   song.pause();
   document.querySelector('#cards video')?.pause();
   finale.hidden=true;
   sparks.replaceChildren();
 });
 song.addEventListener('play',()=>{
   resume=false;
   if(!movie.paused)movie.pause();
   fade(near ? .18 : 1);
 });
 function restore(){
   if(!resume)return;
   resume=false;
   song.volume=0;
   song.play().catch(()=>{song.volume=1});
 }
 movie.addEventListener('error',()=>{
   document.getElementById('direct').hidden=false;
   restore();
 });
 if(movie.error)document.getElementById('direct').hidden=false;
 function fire(x,y,color,delay){
   const radius=Math.min(innerWidth*.21,165);
   for(let j=0;j<36;j++){
     const star=document.createElement('i'), a=j*Math.PI/18, r=radius*(.54+Math.random()*.46);
     star.style.cssText='left:'+x+'%;top:'+y+'%;color:'+color;
     sparks.append(star);
     const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
     const shift=(k,g)=>'translate('+dx*k+'px,'+(dy*k+g)+'px)';
     const anim=star.animate([
       {opacity:0,transform:'translateY(90px)'},
       {opacity:1,transform:'scale(1.6)',offset:.18},
       {opacity:.85,transform:shift(.8,2),offset:.56},
       {opacity:0,transform:shift(1,40)}
     ],{duration:1650+Math.random()*370,delay,fill:'both'});
     anim.onfinish=()=>star.remove();
   }
 }
 movie.addEventListener('ended',()=>{
   near=false;
   restore();
   finale.hidden=false;
   finale.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
   if(reduced||!sparks.animate)return;
   ['#ff98ba','#ffe095','#dbacff','#ffbf9d','#ff8eb1','#ffe4aa'].forEach((c,i)=>{
     fire(i%2?84:15,[21,72,78,16,45,46][i],c,350+i*600);
   });
   for(let j=0;j<22;j++){
     const heart=document.createElement('i');
     heart.className='heart';
     heart.style.left=((j%2?80:2)+Math.random()*15)+'%';
     heart.style.top='100%';
     sparks.append(heart);
     const anim=heart.animate([{opacity:0},{opacity:1,offset:.24},{transform:'translateY(-'+finale.offsetHeight+'px) rotate(34deg)',opacity:0}],{delay:400+j*135,duration:3200+Math.random()*1700,fill:'both'});
     anim.onfinish=()=>heart.remove();
   }
 });
})();
