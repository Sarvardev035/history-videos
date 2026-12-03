// Episode 12: "Piggy Bank Disco" — secret world. Toki drops a coin in his piggy bank, peeks inside and finds a coin disco. He shakes it to get money; the one coin that falls out jumps right back in.
const DUR=22.0, THUMB_T=8.2;
const CUES=[[0.1,'whoosh'],[0.7,'ding'],[1.6,'clack'],[1.8,'slidedown'],[2.6,'tiptoe'],[3.0,'heartbeat'],[3.6,'heartbeat'],[3.9,'question'],[4.5,'creep'],[5.0,'whoosh'],[5.4,'drop'],
 [6.2,'slidedown'],[6.6,'boing'],[7.0,'scratch'],[9.0,'crowd'],[10.6,'scratch'],[11.0,'alert'],[11.6,'magic'],[12.0,'clang'],[12.3,'clang'],[12.6,'clang'],[13.0,'wobble'],[13.4,'clang'],[13.8,'clang'],
 [14.6,'whoosh'],[15.0,'clang'],[15.3,'clang'],[15.6,'ding2'],[16.2,'pop'],[16.8,'question'],[17.2,'boing'],[17.6,'clack'],[18.0,'sadtrombone'],[19.0,'wobble'],[19.4,'pop'],[19.8,'boing'],[20.2,'boing'],[20.6,'laugh'],[21.2,'ding']];
const MUSIC={bpm:126,duck:[[2.4,5.3,.25],[11.0,12.0,.4],[15.5,19.0,.35]]};
const TOKI={body:'#a9744f',w:200,h:230,legLen:55,armLen:90,hat:'crown',cheeks:true,brows:true,shoe:'#5c3d1e'};
const FLOOR=1640,PX=720,TX=380,PS=.6,SY=FLOOR-205;
function coin(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s,s);
 if(o.limbs){const d=Math.sin(t*o.sp+(o.ph||0));line([-30,40,-40-d*10,90],OUT,9);line([30,40,40+d*10,90],OUT,9);line([-55,0,-95,-40+d*30],OUT,9);line([55,0,95,-40-d*30],OUT,9)}
 ell(0,0,62,62,'#fcc419',OUT,7);ell(0,0,46,46,'#ffe066','#f59f00',4);
 if(o.shades){rrect(-40,-26,34,22,6,OUT,null);rrect(6,-26,34,22,6,OUT,null);line([-6,-18,6,-18],OUT,5)}
 else if(o.angry){for(const sd of[-1,1]){ell(sd*18,-12,9,9,'#fff',OUT,4);ell(sd*18,-10,4,4,OUT,null);line([sd*8,-28,sd*30,-20],OUT,5)}}
 else{for(const sd of[-1,1]){ell(sd*18,-14,8,11,'#fff',OUT,4);ell(sd*18,-12,4,5,OUT,null)}}
 if(o.angry){ctx.beginPath();ctx.arc(0,26,14,PI*1.15,PI*1.85);path(null,OUT,5)}else{ctx.beginPath();ctx.arc(0,6,18,PI*.15,PI*.85);path(null,OUT,5)}
 ctx.restore()}
function pig(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s*(o.flip?-1:1),s*(o.sy||1));
 const P='#faa2c1',D='#f06595';
 for(const lx of[-150,-70,80,160]){const k=o.hop?Math.sin(t*20+lx)*10:0;rrect(lx-26,-70+k,52,72,14,D)}
 // tail
 ctx.beginPath();ctx.moveTo(-250,-170);ctx.bezierCurveTo(-310,-200,-300,-120,-270,-140);ctx.bezierCurveTo(-250,-160,-290,-190,-310,-160);path(null,OUT,8);
 ell(0,-170,260,165,P);ctx.save();ctx.globalAlpha=.35;ell(-110,-240,60,30,'#fff',null,0,-.3);ctx.restore();
 // ears
 for(const ex of[60,150]){ctx.beginPath();ctx.moveTo(ex-40,-300);ctx.lineTo(ex,-380);ctx.lineTo(ex+40,-300);ctx.closePath();path(D)}
 // snout
 ell(250,-170,52,62,D);ell(238,-188,10,14,OUT,null);ell(262,-152,10,14,OUT,null);
 // eye
 if(o.wink){ctx.beginPath();ctx.arc(160,-215,22,PI*1.1,PI*1.9);path(null,OUT,8)}else{ell(160,-220,22,26,'#fff',OUT,6);ell(166,-216,10,12,OUT,null)}
 if(o.smile){ctx.beginPath();ctx.arc(180,-110,40,PI*.1,PI*.6);path(null,OUT,7)}
 ell(120,-120,30,18,'rgba(255,80,120,.35)',null);
 // coin slot
 rrect(-70,-340,140,22,10,'#5a1022',OUT,6);
 if(o.glow){ctx.save();ctx.globalAlpha=.5+.4*Math.sin(t*16);ctx.fillStyle=['#f783ac','#74c0fc','#ffe066','#69db7c'][Math.floor(t*4)%4];ctx.fillRect(-64,-336,128,14);ctx.restore()}
 ctx.restore()}
function bedroom(){ctx.fillStyle='#d0ebff';ctx.fillRect(-600,-600,W+1200,FLOOR+600);ctx.fillStyle='#a5d8ff';for(let y=-600;y<FLOOR;y+=140)for(let x=-600;x<W+600;x+=140)ell(x+((y/140)%2)*70,y,10,10,'#a5d8ff',null);
 ctx.fillStyle='#e9c46a';ctx.fillRect(-600,FLOOR,W+1200,900);ctx.fillStyle='#d4a373';for(let x=-600;x<W+600;x+=120)ctx.fillRect(x,FLOOR,5,900);
 rrect(80,700,260,300,10,'#fff',OUT,8);ctx.fillStyle='#ffe066';ctx.beginPath();ctx.arc(210,880,50,0,2*PI);ctx.fill();ell(210,880,50,50,null,OUT,6);line([110,960,170,900,230,960,280,920,320,960],OUT,6);
 rrect(760,820,200,40,8,'#8d6e63');for(let i=0;i<4;i++)rrect(780+i*44,740-(i%2)*20,34,80+(i%2)*20,6,['#ff6b6b','#4dabf7','#51cf66','#ffd43b'][i])}
function disco(t,shake){const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1a0533');bg.addColorStop(1,'#4a0e6b');ctx.fillStyle=bg;ctx.fillRect(-400,-400,W+800,H+800);
 // light beams
 const cols=['#ff4fd8','#3bc9db','#ffe066','#69db7c','#ff922b'];ctx.save();ctx.globalAlpha=.22;
 for(let i=0;i<5;i++){const a=t*1.4+i*1.26;ctx.fillStyle=cols[i];ctx.beginPath();ctx.moveTo(540,420);ctx.lineTo(540+Math.cos(a)*1600-120,420+Math.abs(Math.sin(a))*1700+300);ctx.lineTo(540+Math.cos(a)*1600+120,420+Math.abs(Math.sin(a))*1700+300);ctx.closePath();ctx.fill()}ctx.restore();
 // dance floor
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){ctx.fillStyle=cols[(i+j+Math.floor(t*4))%5];ctx.globalAlpha=.55;ctx.fillRect(i*180,1440+j*130,176,126)}ctx.globalAlpha=1;
 // DJ desk
 rrect(330,1060,420,150,18,'#343a40',OUT,8);for(const dx of[420,660]){ell(dx,1070,60,18,'#111',OUT,5);ell(dx,1070,14,6,cols[Math.floor(t*4)%5],null)}
 // speakers
 for(const sx of[60,880]){rrect(sx,1000,140,260,14,'#212529',OUT,8);const pump=1+.08*Math.abs(Math.sin(t*PI*126/60));ell(sx+70,1080,40*pump,40*pump,'#495057',OUT,6);ell(sx+70,1190,30*pump,30*pump,'#495057',OUT,6)}
 // the inside wall (pink belly)
 ctx.save();ctx.globalAlpha=.25;ctx.strokeStyle='#f783ac';ctx.lineWidth=30;ctx.beginPath();ctx.ellipse(540,1100,700,1000,0,0,2*PI);ctx.stroke();ctx.restore();
 // slot above (light comes in)
 rrect(440,170,200,30,12,'#fff8dc',OUT,6);ctx.save();ctx.globalAlpha=.25;ctx.fillStyle='#fff8dc';ctx.beginPath();ctx.moveTo(440,200);ctx.lineTo(640,200);ctx.lineTo(760,700);ctx.lineTo(320,700);ctx.closePath();ctx.fill();ctx.restore();
 // disco ball
 line([540,200,540,340],OUT,6);ctx.save();ctx.translate(540,420);ctx.rotate(shake?Math.sin(t*20)*.4:0);ell(0,0,85,85,'#ced4da',OUT,7);ctx.save();ctx.beginPath();ctx.arc(0,0,85,0,2*PI);ctx.clip();
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){ctx.fillStyle=rnd(i*9+j+Math.floor(t*8))>.6?'#fff':'#adb5bd';ctx.fillRect(i*22-10,j*22-10,19,19)}ctx.restore();ctx.restore()}
function scene(t){
 const inside=(t>=5.4&&t<11.0)||(t>=12.9&&t<14.6);
 if(inside){
  const shake=t>=12.9;
  const cam={x:540,y:960,z:key(t,[[5.4,1.6],[6.0,1.0,'out'],[11,1.0],[12.9,1.15],[14.6,1.15]]),rot:shake?Math.sin(t*14)*10:0,shake:shake?22:(t>5.4&&t<5.7?20:0)};
  withCam(cam,t,()=>{
   disco(t,shake);
   // DJ coin
   coin(540,980+Math.sin(t*16)*6,1.0,t,{shades:true,angry:shake});if(!shake){line([480,1010,450,1060+Math.sin(t*16)*10],OUT,9);line([600,1010,640,1060-Math.sin(t*16)*10],OUT,9)}
   // dancers
   const pos=[[190,1360],[390,1430],[690,1430],[890,1360],[290,1600],[790,1600],[540,1700]];
   pos.forEach(([x,y],i)=>{let dx=x,dy=y-Math.abs(Math.sin(t*8+i))*30,r=Math.sin(t*6+i)*.25;
    if(shake){// clinging and sliding
     dx=x+Math.sin(t*14)*80;dy=y;r=Math.sin(t*14)*.5}
    coin(dx,dy,1.2,t,{limbs:true,sp:12,ph:i,rot:r,shades:i%3==0&&!shake,angry:shake})});
   // the new coin falls in and lands in the middle
   if(t>=6.0&&t<11){const y=key(t,[[6.0,180],[6.6,1250,'in'],[6.8,1180,'out'],[7.0,1250,'bounce']]);coin(540,y,1.2,t,{limbs:t>7.2,sp:12,rot:t<6.6?t*10:0});if(t>7.2&&t<8)sparkle(620,1150,.7,t)}
   if(shake){for(let i=0;i<4;i++)mark(150+i*260,620+Math.sin(t*8+i)*20,.5,'!','#ffd43b')}
  });
  if(!shake){ctx.save();ctx.globalAlpha=.12+.08*Math.sin(t*16);ctx.fillStyle='#ff4fd8';ctx.fillRect(0,0,W,H);ctx.restore()}
  vignette(.45);
  if(t<5.6){ctx.fillStyle=`rgba(0,0,0,${1-(t-5.4)/0.2})`;ctx.fillRect(0,0,W,H)}
  return}
 // ---------- outside ----------
 const peek=t>=4.0&&t<5.4;
 const cam={x:key(t,[[0,600],[1.0,580,'out'],[4.0,580],[5.4,PX,'in'],[11,580],[16,580],[16.4,600],[22,600]]),y:key(t,[[0,1330],[1.0,1400,'out'],[4.0,1400],[5.4,SY,'in'],[11,1400]]),
  z:key(t,[[0,2.4],[1.0,1.65,'out'],[4.0,1.65],[5.4,6,'in'],[11,1.65]]),shake:(t>12&&t<12.9)||(t>14.6&&t<15.6)?18:0};
 withCam(cam,t,()=>{
  bedroom();
  // piggy state
  let pRot=0,pY=FLOOR,pX=PX,flipUp=false;
  if(t>=11.8&&t<12.9||t>=14.6&&t<15.6){pRot=Math.sin(t*30)*.12;pY=FLOOR-Math.abs(Math.sin(t*15))*40}
  if(t>=14.6&&t<16.0){flipUp=true}
  const T={x:TX,y:FLOOR,look:[1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70};
  let coinP=null,coinO={};
  if(t<1.6){T.armR=key(t,[[0,10],[0.5,30]]);coinP=[TX+150,key(t,[[0,1420],[0.4,1250,'out'],[0.7,1420,'in']]),t*12];T.mouth='grin';T.eyes='squint'}
  if(t>=1.0&&t<1.6){T.x=key(t,[[1.0,TX],[1.6,PX-230]]);T.walk=t*2;coinP=[T.x+150,1420,0]}
  if(t>=1.6&&t<2.4){T.x=PX-230;aim(TOKI,T,1,PX,SY-10);coinP=t<1.8?[PX,SY,0]:null;T.mouth='smile';T.look=[1,-1]}
  if(t>=2.4&&t<4.0){T.x=PX-215;T.rot=22;T.look=[1,0];T.eyes='squint';T.mouth='o';T.armR=80;T.armL=-60;if(t>3.9){T.eyes='big';T.mouth='o';T.brow='up'}}
  if(peek){T.x=PX-190;T.lift=key(t,[[4.0,0],[4.4,70]]);T.rot=key(t,[[4.0,10],[4.4,34]]);T.look=[1,-.2];T.eyes='big';T.mouth='o';T.armR=40;T.armL=40}
  if(t>=11.0&&t<11.8){T.x=PX-270;T.rot=0;T.lift=0;T.eyes='big';T.mouth='wide';T.brow='up';T.look=[1,-.4];T.armL=T.armR=80;if(t>11.5){T.eyes='squint';T.mouth='grin';T.brow='angry'}}
  const shakePig=(t>=11.8&&t<12.9)||(t>=14.6&&t<15.6);
  if(shakePig){T.x=PX-240;T.eyes='squint';T.mouth='grin';T.brow='angry';T.lift=Math.abs(Math.sin(t*15))*20;aim(TOKI,T,1,PX-120,flipUp?FLOOR-230:pY-150);aim(TOKI,T,-1,PX-150,flipUp?FLOOR-180:pY-90);T.rot=Math.sin(t*30)*5}
  let dropC=null;
  if(t>=15.6&&t<17.6){T.x=PX-260;T.lift=0;T.rot=0;T.look=[1,.5];T.armR=20;T.reachR=10;
   const cx=PX-60,cy=key(t,[[15.6,FLOOR-160],[16.0,FLOOR-250,'out'],[16.2,FLOOR-260]]);dropC=[key(t,[[15.6,PX],[16.2,T.x+150]]),key(t,[[15.6,FLOOR-110],[15.9,FLOOR-160,'out'],[16.2,1420,'in']])];
   T.eyes=t<16.2?'big':'squint';T.mouth=t<16.2?'o':'grin';if(t>=16.2){aim(TOKI,T,1,T.x+150,1450);dropC=[T.x+150,1420+Math.sin(t*10)*4]}
   if(t>=17.2){const p=prog(t,17.2,17.6);dropC=[T.x+150+(PX-T.x-150)*p,1420-Math.sin(p*PI)*300+(SY-1420)*p];T.eyes='big';T.mouth='wide';T.look=[1,-1]}}
  if(t>=17.6){T.x=PX-260;T.eyes='normal';T.mouth='frown';T.brow='sad';T.look=[1,-.3];T.armR=-60;if(t>19.0){T.eyes='big';T.mouth='o';T.brow='up'}if(t>20.2){T.walk=t*3;T.x=key(t,[[20.2,PX-260],[21.4,PX-20]]);T.mouth='wide'}}
  // draw
  const pigO={rot:pRot,glow:true,wink:t>=18.6&&t<19.4,smile:t>=18.4,hop:t>=19.6};
  if(t>=19.6){pX=key(t,[[19.6,PX],[21.4,PX+300]]);pY=FLOOR-Math.abs(Math.sin(t*10))*60}
  if(flipUp){pigO.rot=PI+Math.sin(t*30)*.12}
  drawChar(TOKI,T,t);
  if(flipUp)pig(pX,FLOOR-324+Math.sin(t*30)*20,PS,t,pigO);else pig(pX,pY,PS,t,pigO);
  if(coinP)coin(coinP[0],coinP[1],.35,t,{rot:coinP[2]});
  if(dropC)coin(dropC[0],dropC[1],.45,t,{shades:true,angry:t>16.6,limbs:t>16.6,sp:10});
  // FX
  if(t>0.6&&t<1.2)sparkle(TX+190,1240,.8,t);
  if(t>3.0&&t<4.0){for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(PX,SY-10,40+i*30+((t*120)%30),PI*1.15,PI*1.85);path(null,'#e64980',6);ctx.restore()}}
  if(t>3.9&&t<4.4)mark(PX-300,FLOOR-420,.6,'?','#ffd43b');
  if(t>11.0&&t<11.5)mark(PX-270,FLOOR-420,.7,'!');
  if(t>11.5&&t<11.9){sparkle(PX-320,FLOOR-500,.8,t);sparkle(PX-120,FLOOR-500,.8,t)}
  if(shakePig)speedLines(PX,pY-120,Math.sin(t*30)>0?1:-1,160,5,t);
  if(t>16.2&&t<16.8)heart(T.x+150,1320,.6);
  if(t>16.8&&t<17.2)mark(T.x+150,1320,.5,'?','#ffd43b');
  if(t>17.9&&t<18.6)sweat(T.x+80,FLOOR-320,.9);
  if(t>18.6&&t<19.4)sparkle(PX+110,FLOOR-170,.7,t);
  if(t>20.0){for(let i=0;i<3;i++)coin(pX-30+i*30,pY-225-Math.abs(Math.sin(t*8+i))*30,.22,t,{shades:true})}
 });
 vignette(.25);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>=11&&t<11.15){ctx.fillStyle=`rgba(0,0,0,${1-(t-11)/0.15})`;ctx.fillRect(0,0,W,H)}
 if(t>21.0)iris(prog(t,21.0,22.0),540,960);
}
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
