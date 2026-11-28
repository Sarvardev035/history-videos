// Episode 9: "Selfie Crab" — backfire. Pip wants one perfect beach selfie. A crab photobombs every shot, steals the phone, and takes a selfie with its own family.
const DUR=24.0, THUMB_T=6.3;
const SNAPS=[[2.9,.8],[6.0,.8],[9.6,.8],[17.6,1.2],[22.0,1.2]];
const CUES=[[0.2,'wind'],[0.4,'tiptoe'],[1.8,'whistle'],[2.6,'pop'],[2.9,'click'],[3.7,'slidedown'],[3.9,'question'],[4.8,'tiptoe'],[5.7,'boing'],[6.0,'click'],
 [6.9,'whoosh'],[7.1,'slidedown'],[7.4,'thud'],[7.7,'thud'],[8.3,'whoosh'],[8.6,'clang'],[9.0,'boing'],[9.6,'click'],[10.4,'ding'],[10.8,'magic'],
 [11.4,'zip'],[11.6,'alert'],[11.8,'tiptoe'],[12.4,'tiptoe'],[13.0,'whoosh'],[14.3,'thud'],[14.5,'bonk'],[15.2,'pop'],[15.5,'pop'],[15.8,'pop'],[16.2,'boing'],
 [17.6,'click'],[18.0,'laugh'],[19.2,'whoosh'],[19.6,'boing'],[20.2,'wobble'],[21.0,'ding2'],[21.4,'tiptoe'],[22.0,'click'],[22.4,'crowd'],[22.5,'clap'],[23.2,'magic']];
const MUSIC={bpm:124,duck:[[11.4,12.2,.4],[14.2,14.8,.3]]};
const PIP={body:'#b197fc',w:210,h:250,legLen:55,armLen:85,hat:'cap',hatColor:'#ff922b',cheeks:true,brows:true,shoe:'#1c7ed6'};
const FLOOR=1500,HOLE=650,ROCK=900;
function phone(){rrect(-26,-50,52,96,10,'#222',OUT,6);rrect(-18,-40,36,70,4,'#74c0fc',null)}
function beach(t){const g=ctx.createLinearGradient(0,-300,0,1200);g.addColorStop(0,'#4dabf7');g.addColorStop(1,'#d0ebff');ctx.fillStyle=g;ctx.fillRect(-500,-500,W+1000,1800);
 ell(860,330,90,90,'#ffe066','#fab005',8);
 for(const[cx,cy,s]of[[200,380,1],[700,560,.7]]){const x=cx+Math.sin(t*.3)*30;ell(x,cy,90*s,45*s,'#fff',null);ell(x+70*s,cy-20*s,70*s,50*s,'#fff',null);ell(x-70*s,cy+5*s,60*s,35*s,'#fff',null)}
 ctx.fillStyle='#1971c2';ctx.fillRect(-500,1080,W+1000,260);ctx.fillStyle='#339af0';ctx.beginPath();ctx.moveTo(-500,1340);for(let x=-500;x<=W+500;x+=40)ctx.lineTo(x,1250+Math.sin(x*.02+t*2)*18);ctx.lineTo(W+500,1340);ctx.fill();
 ctx.fillStyle='#fff';for(let x=-500;x<=W+500;x+=40){ctx.beginPath();ctx.arc(x,1252+Math.sin(x*.02+t*2)*18,9,0,2*PI);ctx.fill()}
 ctx.fillStyle='#ffe8a3';ctx.fillRect(-500,1320,W+1000,1000);ctx.fillStyle='#f5d77a';for(let i=0;i<60;i++)ctx.fillRect(-400+rnd(i)*1900,1360+rnd(i+50)*800,10,6);
 // umbrella + towel left
 line([90,FLOOR-20,150,FLOOR-520],OUT,12);ctx.beginPath();ctx.moveTo(-60,FLOOR-470);ctx.quadraticCurveTo(150,FLOOR-760,360,FLOOR-570);ctx.closePath();path('#ff6b6b');
 // rock
 ctx.beginPath();ctx.moveTo(ROCK-170,FLOOR+20);ctx.quadraticCurveTo(ROCK-160,FLOOR-200,ROCK,FLOOR-210);ctx.quadraticCurveTo(ROCK+170,FLOOR-200,ROCK+180,FLOOR+20);ctx.closePath();path('#868e96');
 ell(HOLE,FLOOR+4,46,14,'#7a5c1e',OUT,5);ell(560,FLOOR+40,40,12,'#7a5c1e',OUT,5)}
// crab: y = ground under it. o: claws peace|up|down|hold, mouth grin|smile|o, sink 0..1, s scale, flip
function crab(x,y,s,t,o={}){const col=o.col||'#ff6b6b';ctx.save();
 if(o.sink){ctx.beginPath();ctx.rect(x-400,y-800,800,800+6);ctx.clip()}
 ctx.translate(x,y+(o.sink||0)*190*s);ctx.scale(s*(o.flip?-1:1),s);
 const wig=Math.sin(t*14)*6;
 for(const sd of[-1,1])for(let i=0;i<3;i++)line([sd*40,-40,sd*(70+i*14),-30+wig*(i%2?1:-1),sd*(80+i*16),0],OUT,8);
 const claw=(sd,cx,cy,open)=>{line([sd*55,-60,cx,cy+20],OUT,10);ctx.save();ctx.translate(cx,cy);ell(0,0,26,30,col,OUT,6);ctx.beginPath();ctx.moveTo(-8*sd,-28);ctx.lineTo(0,-6+open);ctx.lineTo(10*sd,-30);ctx.closePath();path('#fff3bf',OUT,5);ctx.restore()};
 const cl=o.claws||'down';
 let L=[-100,-60],R=[100,-60];
 if(cl==='peace'){L=[-90,-80];R=[95,-190+wig]}
 if(cl==='up'){L=[-100,-170+wig];R=[100,-170-wig]}
 if(cl==='hold'){L=[-95,-70];R=[90,-200]}
 claw(-1,L[0],L[1],0);claw(1,R[0],R[1],cl==='peace'?10:0);
 if(cl==='hold'){ctx.save();ctx.translate(R[0],R[1]-70);phone();ctx.restore()}
 for(const sd of[-1,1]){line([sd*16,-70,sd*24,-130],OUT,8);ell(sd*24,-140,17,19,'#fff',OUT,5);ell(sd*24+(o.look||0)*5,-138,7,8,OUT,null)}
 ell(0,-50,72,46,col,OUT,7);ctx.save();ctx.globalAlpha=.35;ell(-20,-66,24,10,'#fff',null);ctx.restore();
 const m=o.mouth||'smile';if(m==='grin'){ctx.beginPath();ctx.arc(0,-48,22,.05*PI,.95*PI);ctx.closePath();path('#7a1f1f',OUT,5)}else if(m==='o')ell(0,-36,9,11,'#7a1f1f',OUT,4);else{ctx.beginPath();ctx.arc(0,-50,18,.15*PI,.85*PI);path(null,OUT,6)}
 if(o.glasses){rrect(-46,-152,40,24,8,'#222',OUT,4);rrect(6,-152,40,24,8,'#222',OUT,4);line([-6,-142,6,-142],OUT,5)}
 ctx.restore()}
function bucket(x,y){ctx.beginPath();ctx.moveTo(x-80,y-130);ctx.lineTo(x+80,y-130);ctx.lineTo(x+60,y);ctx.lineTo(x-60,y);ctx.closePath();path('#ffd43b');rrect(x-86,y-140,172,22,8,'#fab005');ctx.beginPath();ctx.arc(x,y-130,70,PI,2*PI);path(null,OUT,6)}
const FAM=[[ROCK-110,.9,'#ff8787',0],[ROCK+100,.9,'#fa5252',1],[ROCK+20,.55,'#ffa8a8',2]]; // x,scale,col,i (big crab sits at ROCK-20)
function world(t){
 const snapActive=SNAPS.some(([s])=>t>=s-0.15&&t<s+0.05);
 const cam={x:key(t,[[0,420],[1.6,520,'out'],[11.3,520],[13.5,700],[24,720]]),y:key(t,[[0,1050],[1.6,1110,'out'],[24,1110]]),z:key(t,[[0,1.9],[1.6,1.6,'out'],[11.3,1.6],[11.6,1.8,'out'],[12.6,1.55],[24,1.55]]),
  shake:(t>8.6&&t<8.8)||(t>14.3&&t<14.6)?14:0};
 withCam(cam,t,()=>{
  beach(t);
  // ---- Pip ----
  const P={x:key(t,[[0,-200],[1.6,420,'out'],[4.6,420],[5.2,300],[7.2,300],[7.5,560,'out'],[8.0,560],[8.3,HOLE,'out']]),y:FLOOR,mouth:'smile',eyes:'normal',look:[1,0],armL:-60,armR:-60};
  let hasPhone=true;
  if(t<1.6){P.walk=t*1.6;P.lift=Math.abs(Math.sin(t*PI*1.6))*14;P.mouth='whistle'}
  const posing=(t>1.7&&t<3.7)||(t>5.2&&t<6.8)||(t>9.0&&t<10.4);
  if(posing){P.armR=key(t%100,[[0,70]]);P.armR=65;P.reachR=10;P.look=[1,-1];P.mouth='grin';P.eyes='squint';P.armL=20;P.rot=-4}
  if(t>=3.7&&t<5.2){P.armR=10;P.look=[1,-.2];P.mouth='frown';P.brow='angry';P.eyes='normal';if(t>4.2){P.look=[Math.sin(t*8)>0?1:-1,0];P.brow='up';P.mouth='flat'}if(t>4.6){P.walk=t*3}}
  if(t>=6.8&&t<8.3){P.armR=10;P.mouth='frown';P.brow='angry';P.eyes='squint';P.look=[1,1];P.armL=70;P.reachL=0;
   if(t>7.3&&t<7.9){P.lift=Math.abs(Math.sin((t-7.3)*PI*3.3))*40}}
  let bucketOn=t>=8.6;
  if(t>=8.0&&t<8.6){P.armL=-20;P.armR=-20;P.look=[0,1];P.mouth='grin';P.brow='angry';hasPhone=false}
  if(t>=8.6){P.x=HOLE;P.y=FLOOR-130}
  if(t>=8.6&&t<9.0){P.sy=key(t,[[8.6,.8],[9.0,1,'back']]);P.mouth='grin';P.eyes='squint';P.armR=10}
  if(t>=10.4&&t<11.4){P.armR=40;P.reachR=-20;P.mouth='laugh';P.eyes='squint';P.look=[1,-.5];P.rot=Math.sin(t*20)*4}
  if(t>=11.4&&t<13.0){hasPhone=false;P.eyes='big';P.mouth='o';P.brow='up';P.armR=40;P.look=[1,.3];if(t>12.2){P.mouth='wide';P.brow='angry';P.eyes='normal'}}
  if(t>=13.0&&t<14.4){P.y=FLOOR;hasPhone=false;P.x=key(t,[[13.0,HOLE],[14.3,560,'lin']]);P.flip=false;P.walk=t*7;P.mouth='wide';P.brow='angry';P.armL=30;P.armR=30;P.look=[1,0];
   P.x=key(t,[[13.0,HOLE+20],[13.4,HOLE-60],[14.3,560]])}
  if(t>=14.3&&t<19.2){hasPhone=false;P.y=FLOOR;P.x=key(t,[[14.3,560],[14.5,640,'out']]);P.rot=key(t,[[14.3,0],[14.5,85,'out']]);P.eyes='x';P.mouth='o';P.armL=-80;P.armR=-80;P.look=[0,0];
   if(t>18.6){P.rot=key(t,[[18.6,85],[19.2,0,'back']]);P.eyes='spiral'}}
  if(t>=19.2){P.y=FLOOR;P.x=key(t,[[19.2,640],[21.4,640],[21.9,700,'out']]);P.look=[1,-.4];P.mouth='frown';P.eyes='normal';P.brow='sad';hasPhone=t>=19.6;P.armR=hasPhone?20:50;
   if(t>=19.6&&t<21.0){P.look=[1,.2];P.armR=25;P.reachR=-20}
   if(t>20.2){P.mouth='flat';P.brow='none'}if(t>20.8){P.mouth='smile';P.eyes='squint'}
   if(t>21.4){P.armR=65;P.reachR=10;P.armL=40;P.look=[-1,-1];P.mouth='grin';P.eyes='squint';P.rot=6;P.flip=true}}
  if(hasPhone)P.holdR=()=>{ctx.save();ctx.translate(0,-30);phone();ctx.restore()};
  if(bucketOn&&t<14.4)bucket(HOLE,FLOOR);
  // ---- Crab (the photobomber) ----
  let C=null;
  if(t>=2.5&&t<3.9)C={x:HOLE,s:.8,claws:'peace',mouth:'grin',sink:key(t,[[2.5,1],[2.7,0,'back'],[3.7,0],[3.9,1,'in']]),look:-1};
  let onHead=null;
  if(t>=5.5&&t<7.1){const top=FLOOR-55-250;onHead={x:key(t,[[5.5,HOLE],[5.75,300,'out'],[6.9,300],[7.1,HOLE,'in']]),y:key(t,[[5.5,FLOOR],[5.75,top-60,'out'],[5.85,top+8],[6.9,top+8],[7.0,top-80,'out'],[7.1,FLOOR+40,'in']])}}
  if(t>=11.3&&t<15.0){const x=key(t,[[11.3,HOLE+130],[11.9,HOLE+130],[14.0,ROCK-20,'lin']]);C={x,s:.8,claws:'hold',mouth:'grin',sink:key(t,[[11.3,1],[11.5,0,'back']]),flip:false,look:-1};
   if(t>11.5&&t<14.0)C.yOff=-Math.abs(Math.sin(t*16))*12}
  if(t>=14.0&&t<19.4){C={x:ROCK-20,s:.8,claws:'hold',mouth:'grin',look:-1,yOff:-200};if(t>19.0)C.claws='up'}
  if(t>=19.4)C={x:ROCK-20,s:.8,claws:t>21.4?'peace':'down',mouth:'grin',look:-1,yOff:-200};
  // family on the rock
  FAM.forEach(([fx,fs,fc,i])=>{const tin=15.2+i*.3;if(t<tin)return;const pop=key(t,[[tin,1],[tin+.25,0,'back']]);
   crab(fx,FLOOR-200,fs,t+i,{col:fc,claws:t>16.4?(i===2?'up':'peace'):'down',mouth:t>16.2?'grin':'o',sink:pop,look:i===0?1:-1,glasses:i===1&&t>16.2})});
  if(C)crab(C.x,FLOOR+(C.yOff||0),C.s,t,C);
  drawChar(PIP,P,t);
  if(onHead)crab(onHead.x,onHead.y,.55,t,{claws:'peace',mouth:'grin',look:1});
  // phone flying back
  if(t>=19.2&&t<19.6){const k=prog(t,19.2,19.6);ctx.save();ctx.translate(ROCK-20+(720-ROCK+20)*k,FLOOR-480-Math.sin(k*PI)*200);ctx.rotate(k*8);phone();ctx.restore()}
  // effects
  if(t>3.75&&t<4.6)mark(P.x+30,FLOOR-480,.8,'?');
  if(t>7.2&&t<8.0){ctx.save();ctx.globalAlpha=.6;for(let i=0;i<3;i++)ell(P.x+60+i*30,FLOOR-380-((t*2+i*.3)%1)*120,14,14,'#adb5bd',null);ctx.restore()}
  if(t>10.4&&t<11.4){sparkle(P.x+150,FLOOR-500,.9,t);heart(P.x+120,FLOOR-560-(t-10.4)*80,.8)}
  if(t>11.4&&t<12.0)mark(P.x-20,FLOOR-640,1,'!');
  if(t>11.6&&t<14.0)speedLines(C.x-60,FLOOR-80,1,160,5,t);
  if(t>14.3&&t<14.6)burst(700,FLOOR-60,.4,'#fff','#ffd23f');
  if(t>14.6&&t<18.6)dizzy(720,FLOOR-160,t,60);
  if(t>16.2&&t<17.4)for(let i=0;i<3;i++)sparkle(ROCK-150+i*150,FLOOR-480-Math.sin(t*4+i)*20,.6,t+i);
 });
 return snapActive}
function scene(t){
 let snap=null;for(const[s,f]of SNAPS)if(t>=s&&t<s+f)snap=[s,f];
 if(!snap){world(t)}
 else{const[s,f]=snap,k=prog(t,s,s+.25);
  ctx.fillStyle='#343a40';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(540,960);ctx.rotate((SNAPS.findIndex(x=>x[0]===s)%2?1:-1)*.05*k);const sc=1-.16*ease.out(k);ctx.scale(sc,sc);ctx.translate(-540,-960);
  world(s);
  ctx.beginPath();ctx.rect(-60,-60,W+120,H+300);ctx.rect(W,0,-W,H);ctx.fillStyle='#fff';ctx.fill('evenodd');
  ctx.lineWidth=8;ctx.strokeStyle=OUT;ctx.strokeRect(-60,-60,W+120,H+300);ctx.strokeRect(0,0,W,H);
  ctx.restore();
  if(t<s+.12){ctx.fillStyle=`rgba(255,255,255,${1-(t-s)/.12})`;ctx.fillRect(0,0,W,H)}}
 vignette(.2);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>23.2)iris(prog(t,23.2,24.0),540,1100);
}
