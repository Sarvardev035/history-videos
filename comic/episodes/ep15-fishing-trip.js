// Episode 15: "Fishing Trip" — backfire. Olli catches a boot, then a tiny fish, then baits a whole sandwich; a giant fish takes it, yanks him into the lake and goes fishing with Olli as the bait.
const DUR=22.0, THUMB_T=12.2;
const CUES=[[0.1,'whoosh'],[0.6,'splash'],[1.4,'whistle'],[2.2,'tick'],[2.6,'tick'],[3.0,'alert'],[3.2,'zip'],[3.7,'boing'],[4.1,'sadtrombone'],[4.4,'whoosh'],[4.8,'splash'],
 [5.3,'whoosh'],[5.6,'splash'],[6.2,'zip'],[6.6,'pop'],[7.0,'laugh'],[7.3,'splash'],[7.9,'ding'],[8.4,'magic'],[8.8,'whoosh'],[9.2,'splash'],[9.8,'gulp'],[10.1,'alert'],[10.3,'strain'],[10.8,'wobble'],
 [11.4,'splash'],[11.5,'drop'],[12.0,'alert'],[12.6,'chomp'],[13.2,'stretch'],[13.5,'whoosh'],[14.3,'splash'],[15.2,'magic'],[16.0,'question'],[16.6,'pop'],[17.0,'whoosh'],[17.8,'splash'],
 [18.6,'pop'],[19.0,'laugh'],[19.3,'spray'],[20.0,'whoosh'],[20.4,'bonk'],[20.7,'laugh']];
const MUSIC={bpm:108,duck:[[9.6,12.4,.35],[13.2,14.6,.4]]};
const OLLI={body:'#1098ad',w:210,h:230,legLen:50,armLen:90,hat:'beanie',hatColor:'#fd7e14',stache:true,stacheColor:'#f1f3f5',cheeks:true,shoe:'#495057'};
const WY=1380,BX=400,BOB=860;
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
function sky(t){const g=ctx.createLinearGradient(0,0,0,WY);g.addColorStop(0,'#74c0fc');g.addColorStop(1,'#fff3bf');ctx.fillStyle=g;ctx.fillRect(-800,-400,W+1600,WY+400);
 ell(880,620,90,90,'#ffe066','#fab005',8);
 ctx.fillStyle='#8ce99a';ctx.beginPath();ctx.moveTo(-800,WY);ctx.quadraticCurveTo(0,1150,500,WY-40);ctx.quadraticCurveTo(900,1180,1900,WY);ctx.closePath();path('#8ce99a',OUT,6);
 for(const[x,y]of[[150,1240],[300,1230],[1000,1250]]){rrect(x-8,y-10,16,40,4,'#8d6e63');ell(x,y-40,40,50,'#2f9e44',OUT,5)}}
function water(t){ctx.save();ctx.globalAlpha=.93;ctx.fillStyle='#339af0';ctx.fillRect(-800,WY,W+1600,1200);ctx.restore();
 ctx.beginPath();for(let x=-800;x<=W+800;x+=20)ctx.lineTo(x,WY+Math.sin(x*.02+t*3)*8);path(null,'#d0ebff',8);
 ctx.save();ctx.globalAlpha=.5;for(let i=0;i<10;i++){const x=(rnd(i)*1600-200+t*30)%1600-200,y=WY+80+rnd(i+2)*400;line([x,y,x+60,y],'#d0ebff',6)}ctx.restore()}
function boat(x,tilt){ctx.save();ctx.translate(x,WY);ctx.rotate(tilt);ctx.beginPath();ctx.moveTo(-200,-70);ctx.lineTo(200,-70);ctx.quadraticCurveTo(180,40,120,50);ctx.lineTo(-130,50);ctx.quadraticCurveTo(-190,40,-200,-70);ctx.closePath();path('#c0763a');
 line([-195,-40,195,-40],'#9c5a2a',6);rrect(-210,-84,420,22,10,'#9c5a2a');ctx.restore()}
function bootP(){ctx.beginPath();ctx.moveTo(-30,-70);ctx.lineTo(20,-70);ctx.lineTo(20,0);ctx.lineTo(60,10);ctx.quadraticCurveTo(70,40,40,40);ctx.lineTo(-30,40);ctx.closePath();path('#6f4e37',OUT,6);line([-30,30,62,30],OUT,5)}
function sandwich(){ctx.save();ctx.scale(1.2,1.2);ctx.beginPath();ctx.moveTo(-40,10);ctx.lineTo(40,10);ctx.lineTo(0,-40);ctx.closePath();path('#ffd8a8',OUT,5);line([-34,4,34,4],'#51cf66',8);line([-30,-2,30,-2],'#ff6b6b',6);ctx.restore()}
function fishS(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s*(o.flip?-1:1),s);const c=o.col||'#ff922b';
 ctx.beginPath();ctx.moveTo(-150,0);ctx.lineTo(-250,-90+Math.sin(t*10)*10);ctx.lineTo(-250,90+Math.sin(t*10)*10);ctx.closePath();path(c);
 ctx.beginPath();ctx.moveTo(-60,-110);ctx.quadraticCurveTo(0,-200,60,-110);path(shade(c,-.15));
 ell(0,0,170,115,c);ctx.save();ctx.globalAlpha=.3;for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-60+i*30,0,40,-.8,.8);path(null,'#fff',5)}ctx.restore();
 ell(80,-35,30,34,'#fff',OUT,6);ell(88+(o.lx||0)*8,-30,13,16,OUT,null);
 if(o.angry)line([50,-80,110,-62],OUT,8);
 const m=o.mouth||'flat';if(m==='open'){ell(150,30,40,46,'#5a1022',OUT,6)}else if(m==='grin'){ctx.beginPath();ctx.moveTo(110,20);ctx.quadraticCurveTo(150,70,170,10);path('#5a1022',OUT,6)}else if(m==='laugh'){ell(150,30,30,30*(.5+.5*Math.abs(Math.sin(t*20))),'#5a1022',OUT,6)}else{line([120,30,168,22],OUT,7)}
 if(o.fin){ctx.save();ctx.translate(20,40);ctx.rotate(o.fin);ell(40,0,50,22,shade(c,-.15),OUT,6);ctx.restore()}
 if(o.beanie){ctx.save();ctx.translate(30,-112);ctx.rotate(.15);ctx.beginPath();ctx.arc(0,0,72,PI,2*PI);ctx.closePath();path('#fd7e14');rrect(-78,-14,156,30,12,'#ffa94d');ell(0,-80,20,20,'#ffc078');ctx.restore()}
 ctx.restore()}
function scene(t){
 const cam={x:key(t,[[0,420],[1.0,590,'out'],[10.8,590],[11.6,700],[13.0,700],[14.0,660],[22,660]]),y:key(t,[[0,1250],[1.0,1200,'out'],[10.8,1200],[11.6,1080,'out'],[13.0,1080],[14.0,1200],[22,1200]]),
  z:key(t,[[0,2.4],[1.0,1.6,'out'],[10.8,1.6],[11.6,1.0,'out'],[13.0,1.0],[14.0,1.5],[22,1.5]]),shake:(t>9.8&&t<11.6)||(t>11.4&&t<11.8)||(t>14.3&&t<14.5)?14:0};
 withCam(cam,t,()=>{
  sky(t);
  const O={x:BX-40,y:WY-30,look:[1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70};
  let tilt=0,bob=[BOB,WY],catchF=null,rodBend=0,showRod=true,inBoat=true,giant=null,ollyWater=null,rodOwner='olli';
  // phases
  if(t<1.0){bob=[key(t,[[0,BX+200],[0.6,BOB,'out']]),key(t,[[0,WY-300],[0.3,WY-420,'out'],[0.6,WY,'in']])];O.eyes='squint';O.mouth='grin'}
  if(t>=1.0&&t<3.0){O.mouth='whistle';O.eyes='squint';bob=[BOB,WY+Math.sin(t*4)*6]}
  if(t>=3.0&&t<4.4){O.eyes='big';O.mouth='o';O.brow='up';rodBend=t<3.6?.4:0;const p=prog(t,3.2,3.7);bob=[BOB-p*300,WY-p*250];catchF='boot';if(t>3.9){O.eyes='normal';O.mouth='frown';O.brow='angry'}
   if(t>4.1){const q=prog(t,4.1,4.6);bob=[BOB-300+q*500,WY-250-Math.sin(q*PI)*200+q*250];catchF=t<4.6?'bootfly':null}}
  if(t>=4.4&&t<5.3){bob=[BOB,WY+Math.sin(t*4)*6];O.mouth='frown';O.brow='angry';O.eyes='normal'}
  if(t>=5.3&&t<7.6){bob=[BOB,WY+Math.sin(t*4)*6];O.mouth='flat';if(t>6.2){const p=prog(t,6.2,6.6);bob=[BOB-p*300,WY-p*260];catchF='tiny';O.eyes='big';O.mouth='o'}
   if(t>6.8){O.eyes='normal';O.mouth='frown';O.brow='sad'}if(t>7.2){const q=prog(t,7.2,7.5);catchF='tinyjump';bob=[BOB-300,WY-260]}}
  if(t>=7.6&&t<9.2){O.eyes='squint';O.mouth='grin';O.brow='up';bob=t<8.8?[BX+180,WY-300]:[key(t,[[8.8,BX+180],[9.2,BOB]]),key(t,[[8.8,WY-300],[9.0,WY-420,'out'],[9.2,WY,'in']])];catchF=t<9.2?'sandwich':null;O.look=[1,-.5]}
  if(t>=9.2&&t<9.8){bob=[BOB,WY+Math.sin(t*4)*6];O.eyes='squint';O.mouth='smile';catchF='sandwich'}
  if(t>=9.8&&t<11.4){bob=[BOB+Math.sin(t*20)*20,WY+60];rodBend=1;tilt=.12+Math.sin(t*14)*.05;O.eyes='squint';O.mouth='grin';O.brow='angry';O.rot=-12;O.sy=1+Math.sin(t*30)*.02}
  if(t>=11.4&&t<13.4){tilt=.05;O.rot=0;O.eyes='big';O.mouth='wide';O.brow='up';O.look=[1,-1];rodBend=.6;
   giant={y:key(t,[[11.4,WY+300],[11.8,WY-300,'out']]),mouth:t>12.4&&t<12.8?'open':t>12.8?'grin':'flat',lx:-1};bob=[BOB-60,giant.y+40]}
  if(t>=13.2&&t<14.4){// yanked out of the boat
   inBoat=false;const p=prog(t,13.4,14.3);giant={y:key(t,[[13.2,WY-300],[14.3,WY+300,'in']]),mouth:'grin',lx:-1};O.x=key(t,[[13.2,BX-40],[14.3,BOB]]);O.y=WY-30+key(t,[[13.2,0],[13.8,-300,'out'],[14.3,200,'in']]);O.rot=p*300;O.eyes='x';O.mouth='wide';O.armL=O.armR=80;showRod=t<13.5;bob=[O.x+60,O.y-200]}
  if(t>=14.4){inBoat=false;showRod=true;rodOwner='fish';ollyWater=true}
  // ---- draw ----
  if(giant){fishS(BOB+40,giant.y,1.25,t,{mouth:giant.mouth,lx:giant.lx,col:'#5c7cfa',fin:Math.sin(t*8)*.3})}
  // the fish in the boat
  let fishBoat=null;
  if(rodOwner==='fish'){fishBoat={rot:-1.35,mouth:t>18.8?'laugh':'grin'}}
  const boatX=BX+(t>=13.2&&t<14.4?Math.sin(t*20)*10:0);
  // rod geometry
  let G,T;
  if(rodOwner==='olli'){G=[O.x+130,O.y-170];const ang=-.75+rodBend*.45;T=[G[0]+Math.cos(ang)*300,G[1]+Math.sin(ang)*300]}
  else{G=[BX+80,WY-190];const sw=t>=16.6&&t<17.4?key(t,[[16.6,-1.6],[17.0,-2.4],[17.4,-.7]]):-.75;T=[G[0]+Math.cos(sw)*300,G[1]+Math.sin(sw)*300]}
  // olli in water / dangling
  let OW=null;
  if(ollyWater){let ox=BOB,oy=WY+150+Math.sin(t*5)*10;if(t>=16.6&&t<17.8){const p=prog(t,16.8,17.8);ox=t<16.8?BOB:BOB+(BOB+100-BOB)*p;oy=t<16.8?WY+150:WY+150-Math.sin(p*PI)*520-(1-p)*0}
   OW={x:ox,y:oy,look:[-1,-.4],eyes:'normal',mouth:'frown',brow:'sad',armL:80,armR:80,shadow:0,sy:1};
   if(t<15.2){OW.eyes='spiral';OW.mouth='wide'}if(t>=15.2&&t<16.6){OW.eyes='big';OW.mouth='o';OW.brow='up'}if(t>=16.8&&t<17.8){OW.eyes='x';OW.mouth='wide';OW.rot=(t-16.8)*360}
   if(t>=18.6){OW.look=[1,0];OW.eyes=t>19.3&&t<20?'squint':'normal';OW.mouth='frown'}if(t>=20.4){OW.eyes='squint';OW.mouth='flat';OW.brow='angry';OW.look=[0,-1]}}
  // draw olli (behind the boat front) and boat
  if(inBoat&&rodOwner==='olli')aim(OLLI,O,1,G[0],G[1]);
  if(inBoat)drawChar(OLLI,O,t);
  const flying=!inBoat&&!ollyWater;
  if(fishBoat){ctx.save();fishS(BX+20,WY-170,.6,t,{rot:fishBoat.rot,mouth:fishBoat.mouth,beanie:true,lx:1,fin:-.6,col:'#5c7cfa'});ctx.restore()}
  boat(boatX,tilt);
  // rod + line
  if(showRod){line([G[0],G[1],(G[0]+T[0])/2+rodBend*20,(G[1]+T[1])/2+rodBend*30,T[0],T[1]],'#5c3d1e',9);
   let end=bob;if(OW)end=[OW.x,OW.y-OLLI.legLen-OLLI.h+10];ctx.beginPath();ctx.moveTo(T[0],T[1]);ctx.quadraticCurveTo((T[0]+end[0])/2,Math.max(T[1],end[1])+40-rodBend*60,end[0],end[1]);path(null,'#495057',3);
   if(!OW&&!catchF){ell(bob[0],bob[1]-10,16,16,'#fa5252',OUT,4);ctx.save();ctx.beginPath();ctx.rect(bob[0]-20,bob[1]-10,40,30);ctx.clip();ell(bob[0],bob[1]-10,16,16,'#fff',OUT,4);ctx.restore()}
   if(catchF==='boot'){ctx.save();ctx.translate(bob[0],bob[1]+50);bootP();ctx.restore()}
   if(catchF==='tiny'){fishS(bob[0],bob[1]+30,.18,t,{mouth:'flat',rot:1.4})}
   if(catchF==='sandwich'){ctx.save();ctx.translate(bob[0],bob[1]+30);sandwich();ctx.restore()}}
  if(inBoat&&rodOwner==='olli'){// redraw the hand over the rod
   }
  if(catchF==='bootfly'){ctx.save();ctx.translate(bob[0],bob[1]);ctx.rotate(t*10);bootP();ctx.restore()}
  if(catchF==='tinyjump'){const q=prog(t,7.2,7.5);fishS(BOB-300+q*300,WY-260-Math.sin(q*PI)*150+q*280,.18,t,{mouth:'laugh',rot:q*3})}
  if(OW){drawChar(OLLI,OW,t)}
  if(flying)drawChar(OLLI,O,t);
  water(t);
  if(OW&&OW.y<WY+60){}
  // tiny fish laughs at Olli; the boot lands on his head
  if(t>=18.6){const tx=OW.x+170,ty=WY+key(t,[[18.6,60],[18.9,-20,'back']]);fishS(tx,ty,.22,t,{flip:true,mouth:t>19.0?'laugh':'grin'});
   if(t>19.3&&t<19.9)for(let i=0;i<6;i++)ell(tx-60-prog(t,19.3,19.6)*120*rnd(i),ty-20-rnd(i+3)*60,8,10,'#a5d8ff',OUT,3)}
  if(t>=19.8&&OW){const p=prog(t,19.8,20.4);const top=OW.y-OLLI.legLen-OLLI.h;ctx.save();ctx.translate(OW.x+300-300*p,top-200*Math.sin(p*PI)-10+(1-p)*120);ctx.rotate((1-p)*6);bootP();ctx.restore()}
  // FX
  if(t>0.55&&t<0.9)for(let i=0;i<6;i++)ell(BOB+(rnd(i)-.5)*80,WY-prog(t,.55,.9)*80*rnd(i+1),8,10,'#a5d8ff',OUT,3);
  if(t>3.0&&t<3.5)mark(BX,WY-420,.6,'!');
  if(t>3.7&&t<4.1)mark(BX,WY-420,.5,'?','#ffd43b');
  if(t>7.8&&t<8.6){bulb(BX-40,WY-440,.6,t)}
  if(t>9.8&&t<11.4){sweat(BX+40,WY-330,1);speedLines(BOB,WY,1,100,4,t)}
  if(t>10.1&&t<10.5)mark(BX,WY-420,.6,'!');
  if(t>11.4&&t<12.0)for(let i=0;i<14;i++)ell(BOB+40+(rnd(i)-.5)*500,WY-prog(t,11.4,12)*300*rnd(i+1),16,20,'#a5d8ff',OUT,3);
  if(t>12.0&&t<12.4)mark(BX-40,WY-440,.8,'!');
  if(t>14.3&&t<14.7)for(let i=0;i<12;i++)ell(BOB+(rnd(i)-.5)*300,WY-prog(t,14.3,14.7)*260*rnd(i+1),14,18,'#a5d8ff',OUT,3);
  if(t>15.2&&t<16.0)sparkle(BX+120,WY-420,.7,t);
  if(t>16.0&&t<16.6)mark(BOB,WY-200,.5,'?','#ffd43b');
  if(t>17.7&&t<18.1)for(let i=0;i<10;i++)ell(BOB+(rnd(i)-.5)*260,WY-prog(t,17.7,18.1)*220*rnd(i+1),12,16,'#a5d8ff',OUT,3);
  if(t>20.4&&t<20.7&&OW)burst(OW.x,OW.y-OLLI.legLen-OLLI.h-20,.3);
 });
 vignette(.2);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>21.0)iris(prog(t,21.0,22.0),540,1000);
}
