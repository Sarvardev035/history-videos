// Episode 13: "Grow Juice" — backfire. Indy is too impatient for his sprout, pours a whole bottle of glowing grow juice; a giant flower grows, sneezes him away, waters him, and a flower grows on his head.
const DUR=22.0, THUMB_T=9.6;
const CUES=[[0.1,'whoosh'],[0.5,'rain'],[1.6,'tick'],[2.0,'tick'],[2.4,'tick'],[2.8,'tick'],[3.3,'ding'],[3.7,'magic'],[4.6,'ding2'],[4.8,'slideup'],[5.4,'ding'],[6.1,'gulp'],[6.5,'gulp'],[6.9,'gulp'],
 [7.4,'wobble'],[7.9,'slideup'],[8.2,'pow'],[8.6,'whoosh'],[9.2,'magic'],[9.6,'boing'],[10.6,'question'],[11.0,'strain'],[11.7,'pow'],[11.75,'whoosh'],[12.3,'thud'],[12.5,'spray'],
 [13.6,'laugh'],[14.4,'whoosh'],[14.8,'rain'],[15.8,'question'],[16.3,'pop'],[16.6,'slideup'],[17.0,'magic'],[17.6,'alert'],[18.4,'ding'],[19.0,'strain'],[19.4,'pop'],[19.5,'spray'],[20.0,'laugh'],[20.8,'sadtrombone']];
const MUSIC={bpm:112,duck:[[7.2,8.4,.4],[10.8,12.6,.4]]};
const INDY={body:'#4c6ef5',w:200,h:250,legLen:60,armLen:95,hat:'none',brows:true,cheeks:true,shoe:'#5c3d1e'};
const FLOOR=1600,POTX=640,POTY=FLOOR,IX=380;
const PINK='#f783ac',PET2='#ff922b';
function headTop(sp,p){return p.y-(p.lift||0)-(sp.legLen+sp.h)*(p.sy??1)}
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
function strawHat(){ell(0,-6,150,30,'#ffd8a8',OUT,7);ctx.beginPath();ctx.ellipse(0,-20,82,60,0,PI,2*PI);path('#ffd8a8',OUT,7);rrect(-82,-34,164,22,4,'#e03131',OUT,5);for(let i=-3;i<=3;i++)line([i*36,-10,i*36+10,2],'#e8b07a',4)}
function bottle(full){rrect(-30,-60,60,100,16,'rgba(200,255,200,.5)',OUT,6);if(full>0){ctx.save();ctx.beginPath();ctx.roundRect(-30,-60,60,100,16);ctx.clip();ctx.fillStyle='#8ce99a';ctx.fillRect(-30,40-100*full,60,100*full);ctx.restore();ctx.beginPath();ctx.roundRect(-30,-60,60,100,16);path(null,OUT,6)}
 rrect(-14,-86,28,30,6,'#c0eb75',OUT,5);ctx.beginPath();ctx.moveTo(4,-40);ctx.lineTo(-12,-6);ctx.lineTo(2,-6);ctx.lineTo(-6,24);ctx.lineTo(14,-14);ctx.lineTo(0,-14);ctx.closePath();path('#fff',OUT,3)}
function can(){rrect(-50,-40,100,80,16,'#74c0fc',OUT,7);line([50,-10,110,-60],OUT,16);line([50,-10,110,-60],'#74c0fc',8);ell(112,-62,16,10,'#74c0fc',OUT,5,-.6);ctx.beginPath();ctx.arc(-50,0,30,PI*.5,PI*1.5);path(null,OUT,8)}
function drops(x,y,t,n=6){for(let i=0;i<n;i++){const k=(t*3+i/n)%1;ell(x+(rnd(i)-.5)*60+k*20,y+k*220,6,12,'#4dabf7',null)}}
function pot(){ctx.beginPath();ctx.moveTo(POTX-110,POTY-170);ctx.lineTo(POTX+110,POTY-170);ctx.lineTo(POTX+80,POTY);ctx.lineTo(POTX-80,POTY);ctx.closePath();path('#e8590c');rrect(POTX-125,POTY-190,250,44,10,'#d9480f');ell(POTX,POTY-190,108,14,'#5c3d1e',null)}
function flowerHead(x,y,s,t,o){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s,s);
 for(let i=0;i<12;i++){const a=i*PI/6+Math.sin(t*2)*.05;ell(Math.cos(a)*170,Math.sin(a)*170,95,50,i%2?PINK:PET2,OUT,7,a)}
 ell(0,0,140,140,'#ffd43b',OUT,8);ctx.save();ctx.globalAlpha=.25;for(let i=0;i<20;i++)ell((rnd(i)-.5)*200,(rnd(i+4)-.5)*200,8,8,'#e67700',null);ctx.restore();
 const e=o.eyes||'normal';for(const sd of[-1,1]){if(e==='closed'||e==='laugh'){ctx.beginPath();ctx.arc(sd*48,-24,22,PI*1.1,PI*1.9);path(null,OUT,8)}else if(e==='squint'){line([sd*28,-24,sd*68,-24],OUT,9)}else{ell(sd*48,-24,26,32,'#fff',OUT,6);ell(sd*48+(o.lx||0)*10,-20+(o.ly||0)*10,12,14,OUT,null)}}
 const m=o.mouth||'smile';if(m==='smile'){ctx.beginPath();ctx.arc(0,26,40,PI*.15,PI*.85);path(null,OUT,8)}else if(m==='o'){ell(0,46,22,28,'#5a1022',OUT,6)}else if(m==='laugh'){const op=.6+.4*Math.abs(Math.sin(t*22));ell(0,44,50,30*op,'#5a1022',OUT,7)}else if(m==='ah'){ell(0,50,34,44,'#5a1022',OUT,7)}
 ell(-90,30,22,12,'rgba(255,80,120,.4)',null);ell(90,30,22,12,'rgba(255,80,120,.4)',null);
 ctx.restore()}
function garden(t){const g=ctx.createLinearGradient(0,-1400,0,FLOOR);g.addColorStop(0,'#4dabf7');g.addColorStop(1,'#d0ebff');ctx.fillStyle=g;ctx.fillRect(-1600,-1600,W+3200,FLOOR+1600);
 for(const[cx,cy,s]of[[150,-300,1],[900,200,.8],[200,700,.7],[880,-900,1.1]]){ctx.save();ctx.globalAlpha=.9;ell(cx,cy,110*s,50*s,'#fff',null);ell(cx+60*s,cy-30*s,70*s,50*s,'#fff',null);ell(cx-60*s,cy-20*s,60*s,40*s,'#fff',null);ctx.restore()}
 ell(-200,-1100,90,90,'#ffe066','#fab005',8);
 // fence
 for(let x=-1000;x<W+1000;x+=90){ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.lineTo(x,1250);ctx.lineTo(x+35,1210);ctx.lineTo(x+70,1250);ctx.lineTo(x+70,FLOOR);ctx.closePath();path('#fff4e6',OUT,5)}
 rrect(-1000,1320,W+2000,24,4,'#ffe8cc',OUT,5);
 ctx.fillStyle='#69db7c';ctx.fillRect(-1600,FLOOR,W+3200,1400);ctx.fillStyle='#51cf66';for(let x=-1600;x<W+1600;x+=50){ctx.beginPath();ctx.moveTo(x,FLOOR+2);ctx.lineTo(x+12,FLOOR-24);ctx.lineTo(x+24,FLOOR+2);ctx.fill()}
 line([-1600,FLOOR,W+1600,FLOOR],OUT,6)}
function scene(t){
 const big=t>=7.9;
 const stemTop=!big?0:key(t,[[7.9,POTY-200],[8.5,250,'back']]);
 const cam={x:key(t,[[0,560],[1.0,540,'out'],[7.4,540],[8.4,560],[10.4,560],[10.6,560],[16.0,560],[16.5,340,'out'],[22,340]]),
  y:key(t,[[0,1350],[1.0,1360,'out'],[3.4,1360],[3.7,1320,'out'],[7.4,1320],[8.0,1000,'out'],[8.6,300,'out'],[9.8,300],[10.6,900,'io'],[13.2,900],[13.6,1100],[16.0,1100],[16.5,1300,'out'],[22,1300]]),
  z:key(t,[[0,2.2],[1.0,1.45,'out'],[3.4,1.45],[3.7,1.7,'out'],[4.4,1.7],[4.7,1.45],[7.4,1.45],[8.0,1.0],[8.6,1.0],[9.8,1.0],[10.6,.78,'io'],[13.2,.78],[13.6,1.0],[16.0,1.0],[16.5,1.5,'out'],[22,1.5]]),
  shake:(t>7.2&&t<8.4)||(t>11.7&&t<12.1)||(t>12.3&&t<12.5)?16:0};
 withCam(cam,t,()=>{
  garden(t);
  // ---- plant ----
  const sway=Math.sin(t*1.6)*30;
  const fl={eyes:'normal',mouth:'smile',rot:0,lx:0,ly:0};
  let leafCan=false;
  if(!big){// tiny sprout
   const h=t<4.6?40:key(t,[[4.6,40],[5.0,90,'back']]);line([POTX,POTY-190,POTX,POTY-190-h],'#2f9e44',10);
   ell(POTX-22,POTY-190-h,24,12,'#51cf66',OUT,5,-.4);ell(POTX+22,POTY-190-h,24,12,'#51cf66',OUT,5,.4);
   if(t>4.8){ell(POTX,POTY-210-h,16,16,PINK,OUT,5)}}
  pot();
  if(big){ctx.beginPath();ctx.moveTo(POTX,POTY-190);ctx.bezierCurveTo(POTX+120,POTY-700,POTX-120+sway,stemTop+500,POTX+sway,stemTop);path(null,OUT,48);
   ctx.beginPath();ctx.moveTo(POTX,POTY-190);ctx.bezierCurveTo(POTX+120,POTY-700,POTX-120+sway,stemTop+500,POTX+sway,stemTop);path(null,'#40c057',32);
   // leaves
   const lY=POTY-650;ctx.save();ctx.translate(POTX+60,lY);ctx.rotate(.5+Math.sin(t*2)*.1);ell(120,0,130,50,'#51cf66',OUT,7);line([0,0,230,0],'#2f9e44',5);ctx.restore();
   // left leaf = arm (holds the can later)
   leafCan=t>=14.2&&t<16.4;
   const ang=leafCan?key(t,[[14.2,3.68],[14.6,2.85,'out']]):3.68+Math.sin(t*2)*.1;
   ctx.save();ctx.translate(POTX-40,POTY-700);ctx.rotate(ang);ell(140,0,150,55,'#51cf66',OUT,7);line([0,0,260,0],'#2f9e44',5);
   if(leafCan){ctx.translate(290,0);ctx.rotate(-ang+key(t,[[14.6,0],[14.8,.7]]));can()}ctx.restore();}
  // ---- Indy ----
  const I={x:IX,y:FLOOR,look:[1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70};
  let hatRot=0,pollen=0,sprout=0;
  if(t<1.4){I.armR=20;I.reachR=10;I.holdR=()=>{ctx.rotate(.5);can()};I.mouth='whistle';I.eyes='squint'}
  if(t>=1.4&&t<3.3){I.look=[1,.6];I.mouth='flat';I.brow='angry';I.lift=Math.abs(Math.sin(t*PI*2.5))*8;I.armL=-30;I.armR=-80;if(t>2.6){I.mouth='frown';I.sy=1+Math.sin(t*20)*.02}}
  if(t>=3.3&&t<4.4){I.eyes='squint';I.mouth='grin';I.brow='up';I.look=[0,-1];I.armR=key(t,[[3.3,-60],[3.6,70,'back']]);I.holdR=()=>bottle(1)}
  if(t>=4.4&&t<6.0){I.look=[1,.6];I.eyes='normal';I.mouth='smile';aim(INDY,I,1,POTX-40,POTY-330);I.holdR=()=>{ctx.rotate(2.0);bottle(.92)};if(t>4.9){I.mouth='grin';I.eyes='squint'}}
  if(t>=6.0&&t<7.4){I.eyes='squint';I.mouth='laugh';I.brow='angry';aim(INDY,I,1,POTX-30,POTY-360);const f=1-prog(t,6.0,7.2);I.holdR=()=>{ctx.rotate(2.6);bottle(f)}}
  if(t>=7.4&&t<10.6){I.eyes='big';I.mouth='wide';I.brow='up';I.look=[1,-1];I.armL=I.armR=70;I.lift=t<8.6?key(t,[[7.4,0],[7.6,40,'out'],[7.9,0,'bounce']]):0;if(t>9.6){I.mouth='o';I.look=[1,-1]}}
  if(t>=10.6&&t<11.7){I.eyes='normal';I.mouth='smile';I.look=[1,-1];I.armR=30;I.brow='none';if(t>11.0){I.eyes='big';I.mouth='o'}}
  if(t>=11.7){const blow=key(t,[[11.7,0],[12.3,1,'out']]);I.x=IX-blow*150;I.rot=key(t,[[11.7,0],[12.0,-40],[12.3,0,'bounce']]);hatRot=key(t,[[11.7,0],[12.2,-1.2]]);pollen=prog(t,11.75,12.2);I.eyes='x';I.mouth='wide';I.armL=I.armR=80;I.lift=key(t,[[11.7,0],[12.0,120,'out'],[12.3,0,'in']])}
  if(t>=12.6){I.eyes='squint';I.mouth='frown';I.brow='sad';I.armL=I.armR=-80;I.rot=0}
  if(t>=14.4&&t<16.2){I.eyes='squint';I.mouth='frown';I.sy=key(t,[[14.4,1],[14.8,.92]]);I.look=[0,-1]}
  if(t>=16.2){sprout=key(t,[[16.3,0],[16.9,1,'back']]);I.sy=1;I.eyes=t<17.4?'normal':'big';I.look=[0,-1];I.mouth=t<17.4?'flat':'o';I.brow=t<17.4?'none':'up'}
  if(t>=18.0&&t<19.4){I.eyes='squint';I.mouth='grin';I.brow='up';I.look=[0,-1]}
  if(t>=19.4){I.eyes='x';I.mouth='wide';I.rot=Math.sin(t*20)*4;pollen=1;if(t>20.6){I.eyes='squint';I.mouth='frown';I.brow='sad';I.rot=0}}
  drawChar(INDY,I,t);
  // straw hat (in char frame); flies off on the sneeze
  {ctx.save();ctx.translate(I.x,I.y-(I.lift||0));ctx.rotate((I.rot||0)*PI/180);const hy=-(INDY.legLen+INDY.h)*(I.sy??1)+14;
   if(t<11.7||sprout===0&&t<11.75){ctx.translate(0,hy);strawHat()}ctx.restore();
   if(t>=11.75){const p=prog(t,11.75,13.2);ctx.save();ctx.translate(IX-200-p*700,headTop(INDY,{y:FLOOR})-200-Math.sin(p*PI)*500+p*200);ctx.rotate(-p*8);strawHat();ctx.restore()}}
  if(pollen>0){ctx.save();ctx.globalAlpha=.85;for(let i=0;i<26;i++){if(rnd(i+50)>pollen)continue;ell(I.x+(rnd(i)-.5)*INDY.w*.9,I.y-INDY.legLen-rnd(i+9)*INDY.h,9,9,'#ffd43b',null)}ctx.restore()}
  if(sprout>0){const top=headTop(INDY,I);const h=110*sprout;line([I.x,top+6,I.x+Math.sin(t*3)*8,top-h],'#2f9e44',8);ell(I.x-20,top-h*.5,20,10,'#51cf66',OUT,4,-.4);
   const fx=I.x+Math.sin(t*3)*8,fy=top-h;ctx.save();ctx.translate(fx,fy);ctx.scale(.3*sprout,.3*sprout);ctx.translate(-fx,-fy);
   const sn=t>=19.0&&t<19.4,sn2=t>=19.4&&t<20.0;flowerHead(fx,fy,1,t,{eyes:sn?'squint':t>20?'laugh':'normal',mouth:sn?'ah':t>20?'laugh':'smile',ly:1,rot:sn?-.4:sn2?.4:0});ctx.restore();
   if(sn2){ctx.save();ctx.globalAlpha=.9;for(let i=0;i<14;i++)ell(fx+(rnd(i)-.5)*120,fy+40+prog(t,19.4,19.8)*120*rnd(i+3),8,8,'#ffd43b',null);ctx.restore()}}
  // ---- big flower head ----
  if(big){const s=key(t,[[7.9,.2],[8.6,1,'back']]);
   if(t<9.2){fl.eyes='closed';fl.mouth='smile'}
   if(t>=9.2&&t<10.6){fl.eyes='normal';fl.lx=Math.sin(t*3);fl.ly=0}
   if(t>=10.6&&t<11.7){fl.ly=1;fl.lx=-.6;fl.eyes=t>11.0?'squint':'normal';fl.mouth=t>11.0?'ah':'o';fl.rot=key(t,[[11.0,0],[11.6,-.35]])}
   if(t>=11.7&&t<12.4){fl.eyes='closed';fl.mouth='ah';fl.rot=key(t,[[11.7,-.35],[11.85,.4,'out'],[12.4,0]])}
   if(t>=12.4&&t<14.2){fl.eyes='laugh';fl.mouth='laugh';fl.rot=Math.sin(t*16)*.06}
   if(t>=14.2&&t<16.4){fl.eyes='normal';fl.mouth='smile';fl.ly=1;fl.lx=-.7}
   if(t>=16.4){fl.ly=1;fl.lx=-.7;fl.eyes=t>17.4?'normal':'closed';fl.mouth='smile';if(t>=19.6){fl.eyes='laugh';fl.mouth='laugh';fl.rot=Math.sin(t*16)*.06}}
   flowerHead(POTX+sway,stemTop,s,t,fl)}
  // FX
  if(t<1.4)drops(POTX-80,POTY-330,t,6);
  if(t>=1.4&&t<3.3&&Math.floor(t*2.5)%2)mark(IX+10,1180,.35,'?','#ffd43b');
  if(t>3.5&&t<4.3){sparkle(IX+150,1160,.9,t);bulb(IX,1120,.6,t)}
  if(t>=4.4&&t<4.7)ell(POTX-10,POTY-260-prog(t,4.4,4.7)*0,10,14,'#8ce99a',OUT,3);
  if(t>=6.0&&t<7.2)for(let i=0;i<5;i++)ell(POTX-10+Math.sin(i)*10,POTY-300+((t*4+i/5)%1)*100,10,14,'#8ce99a',OUT,3);
  if(t>7.2&&t<7.9){for(let i=0;i<6;i++)ell(POTX+(rnd(i)-.5)*240,POTY-200-((t*3+rnd(i+2))%1)*60,10,10,'#8ce99a',null);mark(IX,1080,.6,'!')}
  if(t>7.9&&t<8.6)speedLines(POTX,stemTop+200,-1,300,6,t);
  if(t>9.6&&t<10.4){heart(POTX-260,stemTop-160,.8);heart(POTX+260,stemTop-180,.7)}
  if(t>=11.7&&t<12.6){const p=prog(t,11.7,12.4);ctx.save();ctx.globalAlpha=1-p*.5;for(let i=0;i<40;i++){const k=rnd(i);ell(POTX-80+(IX-120-POTX)*p*(.6+k*.6)+(rnd(i+1)-.5)*200*p,stemTop+180+(FLOOR-300-stemTop)*p*(.6+rnd(i+2)*.6),20+k*30,20+k*30,i%3?'#ffe066':'#ffd43b',null)}ctx.restore()}
  if(t>=12.3&&t<12.6)burst(230,FLOOR-160,.5,'#fff','#ffd43b');
  if(leafCan&&t>14.8)drops(250,FLOOR-560,t,8);
  if(t>15.8&&t<16.3)mark(230,FLOOR-440,.5,'?','#ffd43b');
  if(t>17.4&&t<18.0)mark(330,FLOOR-480,.6,'!');
  if(t>18.0&&t<18.8)sparkle(330,FLOOR-500,.6,t);
 });
 vignette(.2);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>21.0)iris(prog(t,21.0,22.0),540,1000);
}
