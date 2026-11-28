// Episode 10: "Barber Sneeze" — backfire. A barber sneezes mid-cut, shaves a stripe, then shaves everything. The shiny bald head blinds him and he shaves his own hair.
const DUR=23.6, THUMB_T=6.6;
const CUES=[[0.2,'door'],[0.9,'ding'],[1.8,'whistle'],[2.2,'zip'],[2.7,'zip'],[3.2,'zip'],[3.7,'zip'],[4.3,'inflate'],[4.9,'inflate'],[5.5,'pow'],[5.55,'whoosh'],
 [6.2,'slidedown'],[7.0,'alert'],[7.6,'gulp'],[8.4,'magic'],[9.0,'whoosh'],[9.6,'pop'],[9.9,'sadtrombone'],[10.6,'zip'],[10.9,'zip'],[11.2,'zip'],[11.5,'zip'],[11.8,'zip'],[12.1,'poof'],
 [12.8,'wobble'],[13.4,'ding2'],[13.8,'sparkle'],[14.8,'question'],[15.6,'magic'],[16.0,'laugh'],[16.8,'ding'],[17.1,'alert'],[17.4,'wobble'],[17.9,'thud'],[18.3,'zip'],[18.6,'zip'],
 [19.2,'slidedown'],[19.6,'laugh'],[20.6,'zip'],[20.9,'poof'],[21.4,'ding2'],[21.7,'crowd'],[21.8,'clap'],[22.6,'magic']];
CUES.forEach(c=>{if(c[1]==='sparkle')c[1]='ding'});
const MUSIC={bpm:118,duck:[[4.2,7.4,.3],[16.8,18.0,.4]]};
const FLUFF={body:'#ffa8a8',w:230,h:240,legLen:50,armLen:80,hat:'none',cheeks:true,brows:true,shoe:'#495057'};
const BARB={body:'#63e6be',w:190,h:320,legLen:75,armLen:105,hat:'none',stache:true,brows:true,shoe:'#343a40'};
const FLOOR=1560,FX=500,FY=1340,BX0=820;
function headTop(sp,p){return p.y-(p.lift||0)-sp.legLen*(p.sy??1)-sp.h*(p.sy??1)}
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
// hair puffs: deterministic dome
const AFRO=[];for(let i=0;i<46;i++){const a=PI+rnd(i+1)*PI,r=40+rnd(i+7)*120;AFRO.push([Math.cos(a)*r*1.25,Math.sin(a)*r*.95-10,44+rnd(i+3)*20,rnd(i+11)])}
const POMP=[];for(let i=0;i<22;i++){const a=PI*1.05+rnd(i+21)*PI*.9,r=20+rnd(i+27)*80;POMP.push([Math.cos(a)*r*1.1+20,Math.sin(a)*r*1.3-6,30+rnd(i+23)*14,rnd(i+31)])}
function hair(cx,top,puffs,col,gone){for(const[dx,dy,r,k]of puffs){if(gone(dx,dy,k))continue;ell(cx+dx,top+dy,r,r,col,OUT,6)}
 for(const[dx,dy,r,k]of puffs){if(gone(dx,dy,k))continue;ell(cx+dx,top+dy,r-8,r-8,col,null)}}
function shine(cx,top,bw,a=1){ctx.save();ctx.globalAlpha=.7*a;ell(cx-bw*.25,top+40,bw*.18,18,'#fff',null,0,-.4);ell(cx-bw*.02,top+26,14,9,'#fff',null);ctx.restore()}
function clippers(){rrect(-20,-70,40,90,12,'#adb5bd',OUT,6);rrect(-24,-84,48,20,4,'#dee2e6',OUT,5);for(let i=0;i<5;i++)line([-18+i*9,-84,-18+i*9,-94],OUT,4);rrect(-8,-40,16,24,4,'#fa5252',null)}
function handMirror(){line([0,0,0,60],OUT,12);line([0,0,0,60],'#c08457',6);ell(0,-50,48,58,'#fcc419',OUT,7);ell(0,-50,36,46,'#d0ebff',OUT,4);ctx.save();ctx.globalAlpha=.6;line([-14,-70,8,-86],'#fff',6);ctx.restore()}
function shop(t,sunOn){ctx.fillStyle='#fff4e6';ctx.fillRect(-500,-500,W+1000,FLOOR+500);ctx.fillStyle='#ffe8cc';for(let x=-500;x<W+500;x+=120)ctx.fillRect(x,-500,60,FLOOR+500);
 ctx.fillStyle='#ced4da';ctx.fillRect(-500,FLOOR,W+1000,800);ctx.fillStyle='#212529';for(let x=-500;x<W+500;x+=140)for(let y=FLOOR;y<FLOOR+800;y+=140)if(((x+500)/140+(y-FLOOR)/140)%2==0)ctx.fillRect(x,y,140,140);
 // barber pole
 rrect(70,640,80,360,30,'#fff');ctx.save();ctx.beginPath();ctx.roundRect(70,640,80,360,30);ctx.clip();for(let i=-4;i<12;i++){ctx.save();ctx.translate(110,640+((i*60+t*80)%720));ctx.rotate(-.5);ctx.fillStyle=i%2?'#fa5252':'#4dabf7';ctx.fillRect(-80,-14,160,28);ctx.restore()}ctx.restore();ctx.beginPath();ctx.roundRect(70,640,80,360,30);path(null,OUT,7);
 rrect(60,610,100,40,12,'#adb5bd');rrect(60,990,100,40,12,'#adb5bd');
 // window with sun
 rrect(700,520,320,300,14,'#a5d8ff',OUT,10);ell(930,600,46,46,'#ffe066','#fab005',6);line([860,520,860,820],OUT,8);line([700,670,1020,670],OUT,8);
 // chair base
 rrect(FX-30,FY+10,60,FLOOR-FY-30,8,'#868e96');ell(FX,FLOOR-10,110,22,'#495057');rrect(FX-150,FY-20,300,60,24,'#c92a2a')}
function scene(t){
 const cam={x:key(t,[[0,560],[6.0,560],[6.3,520,'out'],[8.0,520],[8.3,620],[16.6,620],[17.0,650],[24,650]]),y:key(t,[[0,1100],[1.2,1170,'out'],[6.0,1170],[6.3,1080,'out'],[8.0,1080],[8.3,1170],[24,1170]]),
  z:key(t,[[0,1.8],[1.2,1.6,'out'],[5.4,1.6],[5.6,1.75],[6.0,1.6],[6.3,2.1,'out'],[8.0,2.1],[8.3,1.6,'out'],[14.6,1.6],[15.0,2.0,'out'],[16.6,2.0],[16.9,1.6,'out'],[24,1.6]]),
  shake:(t>5.5&&t<5.8)||(t>12.0&&t<12.3)||(t>17.9&&t<18.1)?16:0};
 withCam(cam,t,()=>{
  const sun=t>16.6&&t<18.0;
  shop(t,sun);
  // ---- Fluff ----
  const F={x:FX,y:FY,mouth:'smile',eyes:'squint',look:[0,0],armL:-80,armR:-80,shadow:0};
  if(t>5.5&&t<6.2){F.eyes='big';F.mouth='o'}
  if(t>=6.2&&t<8.3){F.eyes='normal';F.mouth='flat';F.look=[1,-.2];if(t>6.9){F.eyes='big';F.mouth='wide';F.brow='up'}}
  if(t>=8.3&&t<10.4){F.eyes='normal';F.mouth='frown';F.brow='angry';F.look=[0,-1];if(t>9.6){F.brow='sad';F.look=[1,0]}}
  if(t>=10.4&&t<12.4){F.eyes='squint';F.mouth='wide';F.brow='sad';F.rot=Math.sin(t*40)*3}
  if(t>=12.4&&t<14.6){F.eyes='normal';F.mouth='frown';F.brow='sad';F.look=[0,-1];F.sy=1+Math.sin(t*30)*.01}
  if(t>=14.6&&t<16.6){F.look=[1,-.2];F.eyes='normal';F.mouth='flat';if(t>15.5){F.eyes='squint';F.mouth='grin';F.brow='up';F.rot=-5}}
  if(t>=16.6&&t<19.2){F.eyes='squint';F.mouth='grin';F.look=[0,-1];F.brow='up'}
  if(t>=19.2){F.eyes='squint';F.mouth='laugh';F.look=[1,0];F.rot=Math.sin(t*22)*4;if(t>20.4&&t<21.2){F.mouth='grin';F.rot=0}}
  const hasMirror=(t>=6.2&&t<8.3)||(t>=14.6&&t<16.6);
  if(hasMirror){F.armR=30;F.reachR=-10;F.holdR=()=>{ctx.save();ctx.rotate(-.3);handMirror();ctx.restore()}}
  if(t>=20.2&&t<21.2){aim(FLUFF,F,1,BX0-60,headTop(BARB,{y:FLOOR})-10);F.holdR=()=>clippers()}
  // ---- Barber ----
  const B={x:key(t,[[0,1250],[1.2,BX0,'out'],[17.3,BX0],[17.9,BX0+120,'out'],[19.0,BX0+120],[19.6,BX0,'out']]),y:FLOOR,mouth:'smile',eyes:'normal',look:[-1,0],armL:-70,armR:-60};
  if(t<1.2){B.walk=t*1.6;B.lift=Math.abs(Math.sin(t*PI*1.6))*10}
  const fTop=headTop(FLUFF,F);
  let clip=null; // [x,y] clipper position (on Fluff's head)
  if(t>=1.6&&t<4.2){B.mouth='whistle';clip=[FX+60+Math.sin(t*5)*60,fTop-130+Math.sin(t*7)*15]}
  if(t>=4.2&&t<5.5){const ph=t<4.9?prog(t,4.3,4.8):prog(t,4.9,5.4);B.eyes='squint';B.mouth='o';B.brow='up';B.rot=ph*10;B.look=[-.5,-1];clip=[FX+70,fTop-120]}
  if(t>=5.5&&t<6.2){B.rot=key(t,[[5.5,-14],[5.8,0]]);B.eyes='squint';B.mouth='wide';clip=[FX+key(t,[[5.5,90],[5.75,0,'out']]),fTop-key(t,[[5.5,170],[5.75,-20,'out']])]}
  if(t>=6.2&&t<8.3){B.eyes='big';B.mouth='flat';B.brow='sad';B.look=[1,-1];if(t>7.5){B.mouth='whistle';B.look=[1,-1];B.eyes='normal'}clip=[FX+120,fTop+10]}
  if(t>=8.3&&t<10.4){B.eyes='normal';B.mouth='grin';B.brow='up';B.look=[-1,0];clip=null;if(t>8.9&&t<9.6){B.armL=key(t,[[8.9,10],[9.6,30]])}
   if(t>9.6){B.mouth='frown';B.brow='sad'}}
  if(t>=10.4&&t<12.4){B.eyes='squint';B.mouth='grin';B.brow='angry';clip=[FX+Math.sin(t*35)*120,fTop-80+Math.cos(t*29)*60]}
  if(t>=12.4&&t<14.6){B.mouth='smile';B.eyes='squint';clip=null;if(t>12.8){aim(BARB,B,-1,FX+Math.sin(t*12)*60,fTop+10);B.holdL=()=>{rrect(-40,-20,80,40,10,'#fff',OUT,5)}}}
  if(t>=14.6&&t<16.6){B.mouth=t>15.5?'grin':'flat';B.eyes=t>15.5?'squint':'normal';B.brow=t>15.5?'up':'sad';B.look=[-1,0];if(t>15.6)B.sy=1+Math.sin(t*14)*.03}
  if(t>=16.6&&t<19.2){B.eyes=t>16.9?'x':'normal';B.mouth=t>16.9?'wide':'smile';B.look=[-1,-.2];B.armR=80;B.reachR=-30;B.armL=60;
   if(t>17.3&&t<17.9){B.rot=key(t,[[17.3,0],[17.9,-12]])}if(t>=17.9){B.rot=-12;B.eyes='spiral'}
   if(t>18.1){B.armR=150;B.reachR=0;B.holdR=()=>{ctx.save();ctx.rotate(PI*.9);clippers();ctx.restore()}}}
  if(t>=19.2){B.rot=0;B.eyes='big';B.mouth='o';B.look=[0,-1];B.brow='up';if(t>19.6){B.eyes='normal';B.mouth='frown';B.brow='sad';B.look=[-1,0]}if(t>21.3){B.mouth='grin';B.eyes='squint';B.brow='up'}}
  if(clip){aim(BARB,B,-1,clip[0]+10,clip[1]+40);B.holdL=()=>{ctx.save();ctx.rotate(-.6);clippers();ctx.restore()}}
  // hair state for Fluff
  const stripeP=prog(t,5.5,5.75),allP=prog(t,10.5,12.1);
  const combed=t>9.0&&t<10.4;
  const fGone=(dx,dy,k)=>(Math.abs(dx)<62&&stripeP>0)||(k<allP)||(combed&&k>.85);
  drawChar(BARB,B,t);
  // barber hair
  const bTop=headTop(BARB,B),bOff=0;
  const bStripe=prog(t,18.2,18.8),bAll=prog(t,20.4,21.0);
  ctx.save();ctx.translate(B.x,B.y);ctx.rotate((B.rot||0)*PI/180);ctx.translate(-B.x,-B.y);
  hair(B.x,bTop+10,POMP,'#5c3d2e',(dx,dy,k)=>(Math.abs(dx-20)<42&&bStripe>0)||k<bAll);
  if(bAll>.95)shine(B.x,bTop,BARB.w,1);ctx.restore();
  drawChar(FLUFF,F,t);
  hair(FX,fTop+10+(combed?6:0),combed?AFRO.map(([a,b,r,k])=>[a*(a>0?.7:1.15)-20,b,r,k]):AFRO,'#8b5a2b',fGone);
  if(allP>.98)shine(FX,fTop,FLUFF.w,t>13.3?1:.4);
  // cape over Fluff
  ctx.beginPath();ctx.moveTo(FX-60,fTop+200);ctx.lineTo(FX+60,fTop+200);ctx.lineTo(FX+170,FY+10);ctx.lineTo(FX-170,FY+10);ctx.closePath();path('#e7f5ff');ctx.save();ctx.clip();for(let i=-4;i<6;i++)line([FX+i*50,fTop+160,FX+i*70,FY+20],'#a5d8ff',10);ctx.restore();ctx.beginPath();ctx.moveTo(FX-60,fTop+200);ctx.lineTo(FX+60,fTop+200);ctx.lineTo(FX+170,FY+10);ctx.lineTo(FX-170,FY+10);ctx.closePath();path(null,OUT,7);
  // flying hair bits
  const bits=(t0,t1,n,cx,cy)=>{if(t<t0||t>t1)return;for(let i=0;i<n;i++){const k=(t-t0)/(t1-t0),a=rnd(i+5)*2*PI,v=200+rnd(i+9)*400;ell(cx+Math.cos(a)*v*k,cy+Math.sin(a)*v*k*.6+k*k*500,14+rnd(i)*10,14+rnd(i)*10,'#8b5a2b',OUT,4)}};
  bits(5.55,6.6,14,FX,fTop-80);bits(10.5,12.6,30,FX,fTop-60);bits(18.2,19.2,10,B.x,bTop-40);bits(20.4,21.4,16,B.x,bTop-40);
  if(t>12.1&&t<12.5){ctx.save();ctx.globalAlpha=1-prog(t,12.1,12.5);for(let i=0;i<8;i++)ell(FX+Math.cos(i)*180,fTop-60+Math.sin(i*1.7)*90,90,70,'#ced4da',null);ctx.restore()}
  // pile of hair on floor
  const pile=Math.max(prog(t,5.6,6.6)*.4,prog(t,10.6,12.6))*130;if(pile>2){for(let i=0;i<6;i++)ell(FX-160+i*60,FLOOR+10,pile*.4,pile*.25,'#8b5a2b',OUT,5)}
  // sun beam + reflection
  if(sun){ctx.save();ctx.globalAlpha=.45;ctx.fillStyle='#fff3bf';ctx.beginPath();ctx.moveTo(900,600);ctx.lineTo(960,600);ctx.lineTo(FX+40,fTop+20);ctx.lineTo(FX,fTop+20);ctx.fill();ctx.globalAlpha=.85;
   const ex=B.x-20,ey=B.y-BARB.legLen-BARB.h*.62;ctx.beginPath();ctx.moveTo(FX+20,fTop+10);ctx.lineTo(ex,ey-26);ctx.lineTo(ex,ey+26);ctx.closePath();ctx.fill();ctx.restore();sparkle(FX,fTop+20,1.3,t);if(t>16.9)burst(ex,ey,.35,'#fff','#ffe066')}
  // effects
  if(t>4.3&&t<5.4)sweat(B.x-60,headTop(BARB,B)+40,.8);
  if(t>5.5&&t<5.9){burst(B.x-60,headTop(BARB,B)+150,.5,'#fff','#d0ebff')}
  if(t>6.9&&t<7.6)mark(FX,fTop-120,1,'!');
  if(t>7.0&&t<8.3)sweat(B.x+80,headTop(BARB,B)+60,1);
  if(t>8.3&&t<9.0)bulb(B.x,headTop(BARB,B)-130,1,t);
  if(t>13.3&&t<14.6)for(let i=0;i<3;i++)sparkle(FX-90+i*90,fTop-20-Math.sin(t*5+i)*30,.6,t+i);
  if(t>14.8&&t<15.5)mark(FX-40,fTop-110,.8,'?');
  if(t>15.6&&t<16.6)heart(FX+80,fTop-60-(t-15.6)*90,.8);
  if(t>17.9&&t<19.2)dizzy(B.x,headTop(BARB,B)-30,t,70);
  if(t>21.3&&t<23){sparkle(FX,fTop+10,1,t);sparkle(B.x,bTop+20,1,t+1)}
 });
 vignette(.22);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>22.8)iris(prog(t,22.8,23.6),540,1000);
}
