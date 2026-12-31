const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches, secs=all('section');
const go=el=>el.scrollIntoView({behavior:calm?'auto':'smooth'});
$('#sender').textContent=CONFIG.sender;
$('#final').textContent=CONFIG.recipient+",\n\n"+CONFIG.finalMessage;
$('#surprise').textContent=CONFIG.surprise;
$('#open').onclick=()=>{$('#intro').classList.add('gone');document.body.classList.remove('locked')};
secs.forEach(s=>{const b=document.createElement('button');b.title=b.ariaLabel=s.dataset.name;b.onclick=()=>go(s);$('#dots').append(b)});
addEventListener('scroll',()=>{const p=scrollY/(document.body.scrollHeight-innerHeight)||0;$('#bar').style.width=p*100+'%';
 secs.forEach((s,i)=>{const r=s.getBoundingClientRect();$('#dots').children[i].classList.toggle('on',r.top<innerHeight/2&&r.bottom>innerHeight/2)})});

// letter
let typer;
$('#env').onclick=()=>{const e=$('#env');if(e.classList.contains('open'))return;e.classList.add('open');burst(e);
 setTimeout(()=>{e.hidden=true;$('#paper').hidden=false;const t=[...CONFIG.letter];let i=calm?t.length:0;
  typer=setInterval(()=>{$('#letter').textContent=t.slice(0,i).join('');if(i++>=t.length){clearInterval(typer);$('.next').hidden=false}},calm?1:28)},700)};
$('.next').onclick=()=>go(secs[1]);

// gallery
const holder=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#F7DDE5"/><text x="200" y="210" text-anchor="middle" font-size="24" fill="#171D35">Photo ${n} goes here</text></svg>`);
let cur=0;const box=$('#box');
const show=i=>{cur=(i+CONFIG.photos.length)%CONFIG.photos.length;const f=all('#gallery img')[cur],p=CONFIG.photos[cur];box.querySelector('img').src=f.src;box.querySelector('img').alt=p.caption;box.querySelector('p').textContent=[p.caption,p.date].filter(Boolean).join(', ')};
CONFIG.photos.forEach((p,i)=>{const b=document.createElement('button'),m=new Image,c=document.createElement('span');m.alt=p.caption;m.onerror=()=>{m.onerror=null;m.src=holder(i+1)};m.src=p.src;c.textContent=[p.caption,p.date].filter(Boolean).join(', ');b.append(m,c);b.onclick=()=>{show(i);box.showModal()};$('#gallery').append(b)});
all('#box button').forEach(b=>b.onclick=()=>+b.dataset.d?show(cur+ +b.dataset.d):box.close());
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};
let x0;box.ontouchstart=e=>x0=e.touches[0].clientX;box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1))};

// gift
$('#gift').onclick=()=>{$('#gift').classList.add('open');$('#surprise').hidden=false;$('#hint').hidden=true;burst($('#gift'))};
function burst(el){if(calm)return;const r=el.getBoundingClientRect();for(let i=0;i<30;i++){const h=document.createElement('i');h.className='bit';h.textContent=['♥','✦','•'][i%3];h.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--x:${Math.random()*300-150}px;--y:${-Math.random()*260}px`;document.body.append(h);setTimeout(()=>h.remove(),1600)}}

// countdown: fixed Manila target, so it never resets
const target=Date.parse('2027-01-01T00:00:00+08:00');let partying=false,last='';
function tick(){const left=target-Date.now();
 if(left<=0){partying=true;$('#count').hidden=true;$('#party').hidden=false;return}
 const s=Math.floor(left/1000),v=[s/86400|0,(s/3600|0)%24,(s/60|0)%60,s%60],html=['Days','Hours','Minutes','Seconds'].map((n,i)=>`<div><b>${String(v[i]).padStart(2,'0')}</b>${n}</div>`).join('');
 if(html!==last)$('#count').innerHTML=last=html}
tick();setInterval(tick,250);

// stars, gold dust, fireworks, confetti
const c=$('#sky'),g=c.getContext('2d');let W,H,sparks=[],frame=0;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener('resize',size);
const stars=Array.from({length:innerWidth<600?60:120},()=>[Math.random(),Math.random(),Math.random()*1.6+.3,Math.random()*6]);
const dot=(x,y,r,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function draw(t){g.clearRect(0,0,W,H);frame++;
 stars.forEach(([x,y,r,p],i)=>dot(x*W,calm?y*H:((y*H-(i%3?0:t*.01)-scrollY*.05)%H+H)%H,r,i%3?'#FFF5EE':'#D8B46A',calm?.6:.35+.35*Math.sin(t/700+p)));
 const r=secs[3].getBoundingClientRect();
 if(partying&&!calm&&r.top<H/2&&r.bottom>H/2&&frame%35===0){const x=Math.random()*W,y=Math.random()*H*.5,col=['#D8B46A','#F7DDE5','#FFF5EE'][frame%3];
  for(let i=0;i<60;i++){const a=i/60*6.28,v=1+Math.random()*3;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,col})}
  for(let i=0;i<8;i++)sparks.push({x:Math.random()*W,y:0,vx:0,vy:2,l:1,col:'#C98F9F'})}
 sparks=sparks.filter(p=>p.l>0);sparks.forEach(p=>{for(let k=0;k<3;k++)dot(p.x-p.vx*k*2,p.y-p.vy*k*2,2-k*.5,p.col,Math.max(p.l-k*.25,0));p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.l-=.012});
 if(!calm)requestAnimationFrame(draw)}
draw(0);

// music
const au=new Audio(CONFIG.audio);au.volume=.7;au.loop=true;au.preload='metadata';
const title=CONFIG.song+', '+CONFIG.artist;$('#song').textContent=title;
au.onerror=()=>{$('#song').textContent='Add our-song.mp3 to play';$('#play').disabled=true};
$('#play').onclick=()=>au.paused?au.play().catch(()=>{}):au.pause();
au.onplay=au.onpause=()=>{$('#play').textContent=au.paused?'▶':'❚❚';$('#play').ariaLabel=au.paused?'Play music':'Pause music';$('#player').classList.toggle('on',!au.paused)};
au.ontimeupdate=()=>{$('#seek').value=au.currentTime/au.duration*100||0;$('#time').textContent=(au.currentTime/60|0)+':'+String(au.currentTime%60|0).padStart(2,'0')};
$('#seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};$('#vol').oninput=e=>au.volume=e.target.value;

$('#replay').onclick=()=>{clearInterval(typer);$('#env').hidden=false;$('#env').classList.remove('open');$('#paper').hidden=$('.next').hidden=$('#surprise').hidden=true;$('#hint').hidden=false;$('#gift').classList.remove('open');scrollTo(0,0);$('#intro').classList.remove('gone');document.body.classList.add('locked')};
