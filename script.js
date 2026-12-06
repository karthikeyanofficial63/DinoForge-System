/* Dino Forge Systems - scripts */
const VIDEO_URL=""; // paste your hosted .mp4 link to use a real video background
const v=document.getElementById('bgv'),c=document.getElementById('cv');
if(VIDEO_URL){v.src=VIDEO_URL;v.style.display='block';c.style.display='none';}
else{const x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,P=[],R=0;
 function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=Array.from({length:Math.min(70,Math.floor(W*H/22000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));}
 function globe(){const r=Math.max(W*.62,H*.9),cx=W*.5,cy=H+r*.62;x.lineWidth=1;
  for(let k=0;k<18;k++){const a=R+k*Math.PI/9;x.beginPath();let on=false;for(let t=-90;t<=90;t+=4){const la=t*Math.PI/180,X=Math.cos(la)*Math.sin(a),Z=Math.cos(la)*Math.cos(a),Y=Math.sin(la);if(Z<0){on=false;continue;}const px=cx+X*r,py=cy-Y*r;on?x.lineTo(px,py):x.moveTo(px,py);on=true;}x.strokeStyle='rgba(30,144,255,.28)';x.stroke();}
  for(let t=-60;t<=80;t+=20){const la=t*Math.PI/180,rr=Math.cos(la)*r,yy=cy-Math.sin(la)*r;x.beginPath();x.ellipse(cx,yy,rr,rr*.12,0,Math.PI,2*Math.PI);x.strokeStyle='rgba(30,144,255,.22)';x.stroke();}
  x.strokeStyle='rgba(60,200,255,.9)';x.lineWidth=2;x.shadowColor='#1E90FF';x.shadowBlur=24;x.beginPath();x.arc(cx,cy,r,Math.PI*1.2,Math.PI*1.8);x.stroke();x.shadowBlur=0;}
 function draw(){x.clearRect(0,0,W,H);globe();R+=still?0:.0025;
  for(const p of P){if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}x.fillStyle='rgba(120,200,255,.8)';x.beginPath();x.arc(p.x,p.y,1.5,0,6.3);x.fill();}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d=dx*dx+dy*dy;if(d<21000){x.strokeStyle='rgba(60,160,255,'+(.25*(1-d/21000))+')';x.lineWidth=1;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke();}}
  if(!still)requestAnimationFrame(draw);}
 size();draw();addEventListener('resize',()=>{size();if(still)draw();});}
const hd=document.getElementById('hd'),nav=document.getElementById('nav');
const links=[...nav.querySelectorAll('a[href^="#"]')].filter(a=>!a.closest('.mega'));
function onS(){hd.classList.toggle('solid',scrollY>50);let cur='#home';
 for(const a of links){const s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<140)cur=a.getAttribute('href');}
 links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===cur));}
addEventListener('scroll',onS,{passive:true});onS();
const io=new IntersectionObserver(e=>e.forEach(i=>{if(i.isIntersecting){i.target.classList.add('on');io.unobserve(i.target);}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+'ms';io.observe(el);});
document.getElementById('bb').onclick=()=>{nav.classList.toggle('open');hd.classList.add('solid');};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
