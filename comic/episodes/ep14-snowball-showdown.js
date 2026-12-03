// Episode 14: "Snowball Showdown" — rivalry. Puff and Long throw snowballs, Puff rolls a giant one, Long jumps over it, it comes back and rolls them both into a snowman; a bird adds the carrot nose.
const DUR=22.0, THUMB_T=14.9;
const CUES=[[0.05,'whoosh'],[0.35,'splat'],[1.1,'clack'],[1.5,'clack'],[1.9,'whoosh'],[2.2,'slidedown'],[2.6,'laugh'],[3.0,'slideup'],[3.2,'whoosh'],[3.45,'splat'],[3.7,'whoosh'],[3.95,'splat'],[4.2,'whoosh'],[4.45,'splat'],[4.7,'sadtrombone'],
 [5.2,'strain'],[6.2,'strain'],[7.2,'strain'],[8.1,'alert'],[8.5,'gulp'],[9.0,'whoosh'],[9.05,'boing'],[9.35,'crash'],[9.9,'thud'],[10.3,'laugh'],[11.3,'thud'],[11.9,'wobble'],[12.4,'alert'],[12.9,'whoosh'],[13.3,'tiptoe'],[14.2,'crash'],[14.6,'thud'],
 [15.2,'pop'],[15.5,'pop'],[15.9,'question'],[16.8,'laugh'],[18.4,'flap'],[18.8,'tweet'],[19.5,'pop'],[19.9,'tweet'],[20.3,'ding'],[20.8,'laugh']];
const MUSIC={bpm:120,duck:[[8.0,8.9,.4],[11.8,12.8,.35]]};
const PUFF={body:'#ff6b6b',w:220,h:210,legLen:50,armLen:85,hat:'beanie',hatColor:'#2b8a3e',cheeks:true,shoe:'#364fc7'};
const LONG={body:'#9775fa',w:170,h:300,legLen:70,armLen:105,hat:'cap',hatColor:'#fcc419',brows:true,shoe:'#212529'};
const FLOOR=1600,PXX=300,LXX=870;
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
function snowball(x,y,r,rot=0){ell(x,y,r,r,'#f8f9fa',OUT,Math.min(9,3+r/12));ctx.save();ctx.beginPath();ctx.arc(x,y,r-2,0,2*PI);ctx.clip();ell(x+r*.3,y+r*.35,r*.8,r*.6,'#dbe4ff',null);
 for(let i=0;i<5;i++){const a=rot+i*1.3;ell(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.09,r*.06,'#bac8ff',null)}ctx.restore()}
function arc3(t,t0,t1,x0,y0,x1,y1,h){const p=prog(t,t0,t1);return[x0+(x1-x0)*p,y0+(y1-y0)*p-Math.sin(p*PI)*h]}
function winter(t){const g=ctx.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,'#a5d8ff');g.addColorStop(1,'#e7f5ff');ctx.fillStyle=g;ctx.fillRect(-800,-400,W+1600,FLOOR+400);
 ctx.fillStyle='#f1f3f5';ctx.beginPath();ctx.moveTo(-800,1300);ctx.quadraticCurveTo(100,1050,500,1250);ctx.quadraticCurveTo(900,1000,1900,1280);ctx.lineTo(1900,FLOOR);ctx.lineTo(-800,FLOOR);ctx.closePath();path('#f1f3f5',OUT,5);
 for(const[x,s]of[[60,1],[1000,1.2],[640,.7]]){ctx.save();ctx.translate(x,1260);ctx.scale(s,s);rrect(-12,-20,24,50,4,'#8d6e63');for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-70+i*12,-10-i*60);ctx.lineTo(0,-110-i*60);ctx.lineTo(70-i*12,-10-i*60);ctx.closePath();path('#2f9e44',OUT,5);ctx.beginPath();ctx.moveTo(-50+i*12,-40-i*60);ctx.lineTo(0,-110-i*60);ctx.lineTo(50-i*12,-40-i*60);ctx.closePath();path('#fff',null)}ctx.restore()}
 ctx.fillStyle='#fff';ctx.fillRect(-800,FLOOR,W+1600,800);line([-800,FLOOR,W+800,FLOOR],'#bac8ff',6);
 ctx.save();ctx.globalAlpha=.9;for(let i=0;i<60;i++){const x=(rnd(i)*1600-260+Math.sin(t+i)*30),y=((rnd(i+7)*2200+t*120*(.5+rnd(i+3)))%2200)-200;ell(x,y,4+rnd(i+1)*5,4+rnd(i+1)*5,'#fff',null)}ctx.restore()}
function fort(t,broken){if(broken>=1)return;const blocks=[];for(let r=0;r<3;r++)for(let c=0;c<3-(r==2?1:0);c++)blocks.push([760+c*70+(r==2?35:0),FLOOR-60-r*58]);
 blocks.forEach(([x,y],i)=>{let dx=0,dy=0,rot=0;if(broken>0){const a=rnd(i)*PI;dx=Math.cos(a)*broken*500+300*broken;dy=-Math.sin(a)*broken*600+broken*broken*900;rot=broken*6*(rnd(i+3)-.5)}
  ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(rot);rrect(0,0,68,56,12,'#f8f9fa',OUT,6);ctx.restore()})}
function scene(t){
 const cam={x:key(t,[[0,300],[0.8,560,'out'],[22,560]]),y:key(t,[[0,1350],[0.8,1300,'out'],[8.0,1300],[8.3,1250],[9.0,1250],[9.4,1200],[11.6,1300],[14.6,1300],[15.0,1180,'out'],[22,1180]]),
  z:key(t,[[0,2.4],[0.8,1.3,'out'],[8.0,1.3],[8.3,1.5,'out'],[8.9,1.5],[9.2,1.15],[11.6,1.3],[14.6,1.3],[15.0,1.45,'out'],[22,1.45]]),
  shake:(t>0.35&&t<0.6)||(t>9.3&&t<9.6)||(t>11.9&&t<12.4)||(t>14.2&&t<14.6)?18:0};
 withCam(cam,t,()=>{
  winter(t);
  const P={x:PXX,y:FLOOR,look:[1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70};
  const L={x:LXX,y:FLOOR,look:[-1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70};
  let balls=[],hits=0,gR=0,gX=0,fortB=0,swallowed=t>=14.2;
  // Puff
  if(t<1.0){P.eyes='squint';P.mouth='frown';P.rot=key(t,[[0.35,0],[0.45,-10],[0.8,0]])}
  if(t>=1.0&&t<1.9){P.eyes='squint';P.mouth='grin';P.brow='angry';P.armR=key(t,[[1.0,-40],[1.5,-20],[1.85,120]]);P.armL=-40;P.holdR=t<1.85?()=>snowball(0,0,30):null}
  if(t>=1.9&&t<2.8){P.look=[1,-.3];P.brow='angry';P.mouth='flat';balls.push([...arc3(t,1.9,2.6,P.x+120,1250,1100,1100,300),30])}
  if(t>=2.6&&t<2.8){P.mouth='frown'}
  if(t>=2.8&&t<4.8){P.eyes='big';P.mouth='o';P.brow='up';hits=t>4.45?3:t>3.95?2:t>3.45?1:0;if(hits)P.rot=Math.sin(t*30)*3;if(t>4.6){P.eyes='squint';P.mouth='frown';P.brow='sad'}}
  if(t>=4.8)hits=3;
  if(t>=4.8&&t<8.0){gR=key(t,[[4.9,30],[8.0,210,'out']]);P.x=key(t,[[4.8,PXX-60],[8.0,PXX+30]]);P.walk=t*2;P.rot=12;P.eyes='squint';P.mouth='grin';P.brow='angry';gX=P.x+100+gR;aim(PUFF,P,1,gX-gR+10,FLOOR-gR);P.armL=10;P.reachL=0}
  if(t>=8.0&&t<9.0){gR=210;P.x=PXX+30;gX=P.x+100+gR;P.rot=0;P.mouth='laugh';P.eyes='squint';P.brow='angry';aim(PUFF,P,1,gX-gR,FLOOR-gR);if(t>8.85){P.rot=20;P.lift=0}}
  if(t>=9.0&&t<11.9){gR=210;gX=key(t,[[9.0,PXX+340],[10.4,1700,'in']]);P.x=PXX+30;P.rot=0;P.armL=P.armR=60;P.look=[1,0];P.mouth='grin';P.eyes='squint';fortB=prog(t,9.3,10.2);
   if(t>9.9){P.mouth='frown';P.brow='angry';P.eyes='normal'}if(t>11.0&&t<11.6){P.lift=Math.abs(Math.sin(t*12))*30;P.armL=P.armR=-20}}
  if(t>=11.9){fortB=1;gR=key(t,[[11.9,210],[14.2,290]]);gX=key(t,[[11.9,1700],[14.2,560,'in'],[14.6,540,'out']])}
  if(t>=11.9&&t<14.2){P.look=[1,0];P.eyes=t>12.4?'big':'normal';P.mouth=t>12.4?'wide':'flat';P.brow='up';if(t>12.9){P.x=key(t,[[12.9,PXX+30],[14.2,PXX-40]]);P.walk=t*5;P.flip=true;P.armL=P.armR=80;P.look=[-1,0]}}
  // Long
  if(t<1.0){L.mouth='laugh';L.eyes='squint';L.rot=Math.sin(t*20)*3;L.armR=40}
  if(t>=1.0&&t<1.9){L.mouth='laugh';L.eyes='squint';L.armR=-20}
  if(t>=1.9&&t<3.0){L.sy=key(t,[[1.95,1],[2.15,.4,'out'],[2.8,.4],[3.0,1,'out']]);L.eyes='squint';L.mouth='grin'}
  if(t>=2.4&&t<3.0){L.mouth='laugh'}
  if(t>=3.0&&t<4.8){L.eyes='squint';L.mouth='grin';L.brow='angry';const ph=((t-3.0)/0.5)%1;L.armR=-30+ph*170;L.holdR=ph<.4?()=>snowball(0,0,30):null;
   for(let k=0;k<3;k++){const s=3.0+k*.5;if(t>=s+.2&&t<s+.45)balls.push([...arc3(t,s+.2,s+.45,L.x-60,1180,P.x+20,FLOOR-170-k*30,120),30])}
   if(t>4.5){L.mouth='laugh';L.armR=50}}
  if(t>=4.8&&t<8.0){L.mouth='smile';L.eyes='normal';L.look=[-1,0];L.armL=-40;L.armR=key(t,[[4.8,40],[5.2,-70]]);if(t>6.5){L.look=[-1,.3];L.brow='up';L.mouth='flat'}}
  if(t>=8.0&&t<9.0){L.eyes='big';L.mouth='wide';L.brow='up';L.look=[-1,0];L.armL=L.armR=70;L.sx=key(t,[[8.0,1],[8.3,1.1,'out']]);if(t>8.7){L.sy=.85;L.eyes='squint'}}
  if(t>=9.0&&t<9.9){L.lift=key(t,[[9.0,0],[9.45,420,'out'],[9.9,0,'in']]);L.sy=1;L.sx=1;L.rot=0;L.sy=key(t,[[9.0,.8],[9.45,1.1],[9.9,.8]]);L.eyes='big';L.mouth='o';L.armL=L.armR=80}
  if(t>=9.9&&t<11.9){L.rot=0;L.lift=0;L.mouth=t>10.2?'laugh':'grin';L.eyes='squint';L.look=[-1,0];L.armL=key(t,[[10.2,-60],[10.4,10]]);L.reachL=20;if(t>10.2)L.rot=Math.sin(t*20)*4}
  if(t>=11.9&&t<14.2){L.rot=0;L.look=[1,0];L.eyes=t>12.4?'big':'normal';L.mouth=t>12.4?'wide':'flat';L.brow='up';L.armL=L.armR=70;if(t>12.9){L.x=key(t,[[12.9,LXX],[14.2,PXX+200]]);L.walk=t*5;L.flip=true;L.look=[-1,0]}}
  // draw
  if(!swallowed){
   const lBehind=t<9.3;
   if(lBehind)drawChar(LONG,L,t);
   fort(t,fortB);
   if(!lBehind)drawChar(LONG,L,t);
   if(gR>0&&t<11.9){if(t>=4.8&&t<9.0)drawChar(PUFF,P,t),snowball(gX,FLOOR-gR,gR,-(gX)/gR);else{drawChar(PUFF,P,t);snowball(gX,FLOOR-gR,gR,-(gX)/gR)}}
   else drawChar(PUFF,P,t);
   if(hits){const top=FLOOR-PUFF.legLen-PUFF.h;const sp=[[P.x-40,top+60],[P.x+50,top+120],[P.x-10,top+170]];for(let i=0;i<hits;i++){ctx.save();ctx.translate(P.x,P.y-(P.lift||0));ctx.rotate((P.rot||0)*PI/180);ctx.translate(-P.x,-P.y);ell(sp[i][0],sp[i][1],38,30,'#f8f9fa',OUT,5);ctx.restore()}}
   if(t>=11.9)snowball(gX,FLOOR-gR,gR,-(gX)/gR);
   for(const b of balls)snowball(b[0],b[1],b[2],t*5);
  } else {
   // both stuck in the giant snowball
   const bx=gX,R=gR,cy=FLOOR-R;
   const pop=key(t,[[14.6,-60],[15.2,0,'back']]),pop2=key(t,[[14.6,-60],[15.5,0,'back']]);
   const P2={x:bx-90,y:FLOOR-450-10-pop,look:[1,0],eyes:'spiral',mouth:'o',armL:60,armR:-70,shadow:0};
   const L2={x:bx+100,y:FLOOR-420-30-pop2,look:[-1,0],eyes:'spiral',mouth:'o',armL:-70,armR:60,shadow:0};
   if(t>=15.9){P2.eyes=L2.eyes='normal';P2.mouth=L2.mouth='flat';P2.look=[1,0];L2.look=[-1,0]}
   if(t>=16.8&&t<18.4){P2.eyes=L2.eyes='squint';P2.mouth=L2.mouth='laugh';P2.rot=Math.sin(t*20)*4;L2.rot=-Math.sin(t*20)*4}
   if(t>=18.4){P2.rot=L2.rot=0;P2.eyes=L2.eyes='normal';P2.look=[.3,1];L2.look=[-.3,1];P2.mouth=L2.mouth='o';if(t>20.3){P2.mouth=L2.mouth='grin';P2.eyes=L2.eyes='squint'}}
   drawChar(PUFF,P2,t);drawChar(LONG,L2,t);
   snowball(bx,cy,R,-(bx)/R);
   // arms and legs sticking out of the ball
   if(t>=14.6){line([bx-R+10,cy+40,bx-R-60,cy-20+Math.sin(t*8)*10],OUT,22);line([bx-R+10,cy+40,bx-R-60,cy-20+Math.sin(t*8)*10],PUFF.body,12);ell(bx-R-60,cy-20+Math.sin(t*8)*10,18,18,'#fff',OUT,6);
    line([bx+R-10,cy+40,bx+R+60,cy-30+Math.sin(t*8+1)*10],OUT,22);line([bx+R-10,cy+40,bx+R+60,cy-30+Math.sin(t*8+1)*10],LONG.body,12);ell(bx+R+60,cy-30+Math.sin(t*8+1)*10,18,18,'#fff',OUT,6);
    ell(bx-120,FLOOR-14,26,13,PUFF.shoe,OUT,6);ell(bx+140,FLOOR-14,26,13,LONG.shoe,OUT,6)}
   // carrot nose + bird
   const carrot=(x,y,s)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(90,0);ctx.lineTo(0,14);ctx.closePath();path('#ff922b',OUT,6);line([-4,-10,-24,-26],'#2f9e44',6);line([-4,10,-24,22],'#2f9e44',6);ctx.restore()};
   if(t>=18.4){const bxp=key(t,[[18.4,-200],[19.4,bx-70,'out'],[20.0,bx-70],[20.6,bx+100,'out']]),byp=key(t,[[18.4,700],[19.4,cy-20,'out'],[20.0,cy-20],[20.6,FLOOR-870,'out']]);
    const flying=t<19.4||(t>20.0&&t<20.6);bird(bxp,byp,.8,flying?t*20:0,{fly:flying,smug:t>19.6,hold:t<19.5?()=>carrot(0,0,.7):null,lookX:1});
    if(t>=19.5)carrot(bx-30,cy-10,1.1)}
   if(t>14.6&&t<15.9){dizzy(bx-90,FLOOR-760,t,60);dizzy(bx+100,FLOOR-830,t,60)}
   if(t>15.9&&t<16.5){mark(bx-90,FLOOR-820,.5,'?','#ffd43b');mark(bx+100,FLOOR-900,.5,'?','#ffd43b')}
   if(t>19.5&&t<19.9)burst(bx+20,cy-10,.3,'#fff','#ff922b');
   if(t>20.2)for(let i=0;i<2;i++)heart(bx-200+i*400,cy-200-((t*60+i*40)%80),.5);
  }
  // FX
  if(t>0.35&&t<0.6)burst(PXX,1350,.6,'#fff','#d0ebff');
  if(t>2.4&&t<2.8)mark(LXX,1150,.5,'?','#ffd43b');
  for(const s of[3.45,3.95,4.45])if(t>s&&t<s+.2)burst(P.x,FLOOR-170,.35,'#fff','#d0ebff');
  if(t>8.1&&t<8.9)mark(LXX,FLOOR-460,.7,'!');
  if(t>=4.8&&t<9.0)speedLines(P.x-80,FLOOR-140,1,120,4,t,'#bac8ff');
  if(t>9.0&&t<10.4)speedLines(gX-gR,FLOOR-gR,1,300,6,t);
  if(t>9.3&&t<9.7)burst(860,FLOOR-120,.7,'#fff','#d0ebff');
  if(t>12.4&&t<12.9){mark(PXX+30,FLOOR-380,.6,'!');mark(LXX,FLOOR-480,.6,'!')}
  if(t>12.9&&t<14.2)speedLines(gX+gR,FLOOR-gR,-1,300,6,t);
  if(t>14.2&&t<14.6)burst(540,FLOOR-300,.9,'#fff','#d0ebff');
 });
 vignette(.2);
 if(t<0.45){ctx.fillStyle=`rgba(255,255,255,${t<0.35?0:1-(t-0.35)/0.1})`;ctx.fillRect(0,0,W,H)}
 if(t<0.35){const p=t/0.35;snowballScreen(540,960,60+p*900)}
 if(t>21.0)iris(prog(t,21.0,22.0),540,1000);
}
function snowballScreen(x,y,r){snowball(x,y,r,0)}
