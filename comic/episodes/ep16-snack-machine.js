// Episode 16: "The Snack Machine" (rivalry + twist). A snack gets stuck. Dex tries everything and the machine's little LED face
// mocks him. A small kid's snack gets stuck too, the kid makes sad eyes, the machine melts and pours out EVERYTHING for the kid.
// Dex tries the same sad eyes... the machine shoots his coin back at his head. The kid shares one tiny candy.
const PRO=true; window.PRO=true;
const DUR=25.6, THUMB_T=17.6;
const CUES=[[0.0,'hum'],[0.3,'creak'],[1.2,'slidedown'],[2.2,'coin'],[2.6,'click'],[2.8,'click'],[3.0,'whir'],[3.6,'thud'],[3.9,'tick'],
 [4.8,'grunt'],[5.0,'wobble'],[5.6,'wobble'],[6.2,'kick'],[6.25,'clang'],[6.5,'alert'],[6.8,'boing'],[7.2,'laugh'],
 [7.9,'stretch'],[8.6,'tick'],[8.9,'strain'],[9.6,'pop'],[9.75,'thud'],[10.0,'laugh'],
 [10.6,'whoosh'],[11.2,'tiptoe'],[11.75,'clang'],[11.8,'boing'],[12.2,'thud'],[12.4,'laugh'],
 [12.9,'tiptoe'],[13.15,'boing'],[13.2,'grunt'],[13.6,'tiptoe'],[14.0,'coin'],[14.3,'click'],[14.5,'whir'],[14.9,'thud'],[15.4,'question'],[15.9,'heartbeat'],
 [16.7,'ding2'],[17.0,'wobble'],[17.3,'crash'],[17.5,'drop'],[17.7,'magic'],[18.0,'crowd'],[18.3,'clap'],
 [19.3,'slideup'],[19.9,'heartbeat'],[20.6,'alert'],[20.9,'coin'],[21.05,'bonk'],[21.3,'thud'],[21.6,'laugh'],
 [22.4,'tiptoe'],[23.0,'pop'],[23.4,'ding'],[23.8,'magic']];
const MUSIC={bpm:108,duck:[[0,1.5,.4],[15.2,16.8,.15],[19.6,21.0,.25]]};
const DEX={body:'#5b8bd1',w:200,h:330,legLen:80,armLen:105,hat:'none',brows:true,cheeks:false,shoe:'#2b2d42'};
const KID={body:'#ffd43b',w:150,h:150,legLen:40,armLen:62,hat:'cap',hatColor:'#e64980',cheeks:true,brows:true,shoe:'#7048e8'};
const FLOOR=1560,MX=560,MT=FLOOR-930;           // machine centre x, machine top y
const GX0=MX-255,GX1=MX+115,GY0=MT+70,GY1=MT+640; // glass window
const PANEL=MX+190,KEY=[PANEL,MT+330],COIN=[PANEL,MT+250],FLAP=[MX-70,MT+720];
const COLS=[MX-190,MX-70,MX+50],ROWS=[MT+150,MT+290,MT+430,MT+570];
const BAGC=['#ff6b6b','#4dabf7','#ffd43b','#69db7c','#da77f2','#ff922b','#38d9a9','#f06595','#748ffc','#ffa94d','#63e6be','#e599f7'];
function headTop(sp,p){return p.y-(p.lift||0)-(sp.legLen+sp.h)*(p.sy??1)}
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
// ---------- props ----------
function bag(col,s=1,crinkle=0){ctx.save();ctx.scale(s,s);
 ctx.beginPath();ctx.moveTo(-40,-52);for(let i=0;i<=8;i++)ctx.lineTo(-40+i*10,-52-(i%2?8:0));ctx.lineTo(42,40);for(let i=8;i>=0;i--)ctx.lineTo(-40+i*10+2*(i/8),52+(i%2?8:0));ctx.closePath();path(col,OUT,6);
 ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(0,0,26,20,-.2,0,2*PI);ctx.fill();ctx.fillStyle=shade(col,-.25);ctx.beginPath();ctx.ellipse(0,0,13,10,-.2,0,2*PI);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-30,-50,10,100);ctx.restore();ctx.restore()}
function candy(s=1){ctx.save();ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(-38,-14);ctx.lineTo(-38,14);ctx.closePath();path('#ff8787',OUT,4);ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(38,-14);ctx.lineTo(38,14);ctx.closePath();path('#ff8787',OUT,4);ell(0,0,22,18,'#ff6b6b',OUT,5);ctx.save();ctx.globalAlpha=.6;ell(-7,-6,7,4,'#fff',null);ctx.restore();ctx.restore()}
function coin(s=1){ctx.save();ctx.scale(s,s);ell(0,0,16,16,'#fcc419',OUT,5);ell(0,0,9,9,null,'#e67700',3);ctx.restore()}
// LED face: pixel grids, 9x7, '#' = lit
const FACES={
 neutral:['.........','..#...#..','..#...#..','.........','.........','..#####..','.........'],
 smug:   ['.........','.###.###.','.........','.#.#.#.#.','.......#.','..#####..','.........'],
 laugh:  ['.........','.#.#.#.#.','#...#...#','.........','.#######.','..#####..','...###...'],
 heart:  ['.##...##.','#########','#########','.#######.','..#####..','...###...','....#....'],
 angry:  ['#.......#','.##...##.','..#...#..','.........','..#####..','.#.....#.','.........']};
function led(x,y,face,t){rrect(x-62,y-48,124,96,12,'#1b1f24',OUT,6);const col=face==='heart'?'#ff6b8a':face==='angry'?'#ff5a3c':'#69f0ae';
 const g=FACES[face];const sz=12;ctx.save();ctx.shadowColor=col;ctx.shadowBlur=14;ctx.fillStyle=col;
 for(let r=0;r<7;r++)for(let c=0;c<9;c++)if(g[r][c]==='#')ctx.fillRect(x-54+c*sz,y-41+r*sz,sz-2,sz-2);ctx.restore()}
// ---------- scenery (cached layers) ----------
function hallway(){const g=ctx.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,'#3d4a63');g.addColorStop(1,'#56627e');ctx.fillStyle=g;ctx.fillRect(-600,-600,W+1200,FLOOR+600);
 ctx.fillStyle='rgba(255,255,255,.04)';for(let x=-600;x<W+600;x+=160)ctx.fillRect(x,-600,80,FLOOR+600);
 // window with evening light
 rrect(-420,520,360,520,10,'#ffd8a8',OUT,10);line([-240,520,-240,1040],OUT,8);line([-420,780,-60,780],OUT,8);
 ctx.save();ctx.globalAlpha=.18;ctx.fillStyle='#ffe8cc';ctx.beginPath();ctx.moveTo(-60,560);ctx.lineTo(260,FLOOR);ctx.lineTo(-60,FLOOR);ctx.lineTo(-60,1040);ctx.fill();ctx.restore();
 // posters
 rrect(140,560,170,230,8,'#f8f9fa',OUT,6);ell(225,650,46,46,'#ffa94d',null);rrect(170,720,110,14,6,'#adb5bd',null);
 rrect(930,500,190,150,8,'#f8f9fa',OUT,6);line([950,620,1000,570,1040,600,1100,530],'#20c997',8);
 // water cooler
 rrect(990,1120,130,440,14,'#dee2e6',OUT,7);ell(1055,1060,70,80,'#a5d8ff',OUT,7);rrect(1030,1250,50,30,6,'#4dabf7');
 // plant
 rrect(70,1380,140,180,16,'#e8590c',OUT,7);for(let i=0;i<7;i++){ctx.save();ctx.translate(140,1390);ctx.rotate(-1.2+i*.4);ell(0,-110,26,90,'#40c057',OUT,6);ctx.restore()}
 rrect(-600,FLOOR-30,W+1200,30,0,'#2b3245',null)}
function floor(){const g=ctx.createLinearGradient(0,FLOOR,0,FLOOR+700);g.addColorStop(0,'#8d7b68');g.addColorStop(1,'#5c4d3f');ctx.fillStyle=g;ctx.fillRect(-600,FLOOR,W+1200,900);
 ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=4;for(let i=-12;i<=12;i++){ctx.beginPath();ctx.moveTo(540+i*60,FLOOR);ctx.lineTo(540+i*260,FLOOR+900);ctx.stroke()}
 for(let j=1;j<8;j++){const y=FLOOR+j*j*16;ctx.beginPath();ctx.moveTo(-600,y);ctx.lineTo(W+600,y);ctx.stroke()}}
function machineBody(){rrect(MX-285,MT,520,930,26,'#d6336c',OUT,9);rrect(MX-285,MT,520,50,26,'#a61e4d',null);
 ctx.save();ctx.globalAlpha=.25;rrect(MX-270,MT+14,20,890,10,'#fff',null);ctx.restore();
 rrect(GX0-10,GY0-10,GX1-GX0+20,GY1-GY0+20,14,'#212529',OUT,7);
 const g=ctx.createLinearGradient(0,GY0,0,GY1);g.addColorStop(0,'#c5f6fa');g.addColorStop(1,'#99e9f2');ctx.fillStyle=g;ctx.fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 for(const y of ROWS){rrect(GX0,y+62,GX1-GX0,10,3,'#868e96',null)}
 // panel
 rrect(PANEL-55,MT+120,110,560,12,'#343a40',OUT,6);
 for(let r=0;r<4;r++)for(let c=0;c<3;c++)rrect(PANEL-42+c*30,KEY[1]-10+r*30-30+60,24,22,5,'#ced4da',OUT,3);
 rrect(PANEL-10,COIN[1]-22,20,44,6,'#111',OUT,4);rrect(PANEL-30,MT+600,60,50,8,'#111',OUT,4);
 // flap
 rrect(GX0+20,MT+690,GX1-GX0-40,120,12,'#111',OUT,7);rrect(GX0+20,MT+690,GX1-GX0-40,40,12,'#2b2b2b',null);
 rrect(MX-285,FLOOR-30,520,30,10,'#a61e4d',OUT,7)}
function coils(){for(const y of ROWS)for(const x of COLS){ctx.save();ctx.strokeStyle='#adb5bd';ctx.lineWidth=5;ctx.beginPath();for(let a=0;a<6*PI;a+=.3)ctx.lineTo(x-50+a*5.3,y+58-Math.abs(Math.sin(a/2))*16);ctx.stroke();ctx.restore()}}
// ---------- the episode ----------
function scene(t){
 // camera: hook close-up -> wide; pushes on beats; pan for the run-up
 const cam={x:key(t,[[0,600],[1.4,600],[2.0,660,'io'],[10.2,660],[10.7,520,'io'],[11.2,520],[11.8,640,'out'],[12.6,660],[15.3,680],[16.2,700,'io'],[16.9,660,'io'],[19.6,660],[20.4,720,'io'],[21.6,760],[22.6,820,'io'],[24,830]]),
  y:key(t,[[0,1020],[1.4,1040],[2.0,1180,'io'],[15.3,1180],[16.2,1300,'io'],[16.9,1180,'io'],[19.6,1180],[20.4,1170],[21.6,1200],[24,1240]]),
  z:key(t,[[0,2.05],[1.4,1.95],[2.0,1.28,'io'],[3.6,1.28],[4.2,1.5,'io'],[4.6,1.3,'io'],[10.2,1.3],[10.7,1.2],[12.6,1.25],[15.3,1.3],[16.2,1.9,'io'],[16.9,1.3,'io'],[19.6,1.3],[20.4,1.75,'io'],[21.0,1.75],[21.4,1.3,'out'],[22.4,1.4],[24,1.6]]),
  shake:(t>6.2&&t<6.45)?16:(t>11.75&&t<12.0)?20:(t>17.0&&t<17.7)?9:(t>21.05&&t<21.25)?10:0};
 // ----- machine state -----
 const wob=swing(t,4.8,2.2,3.2,1.2)+swing(t,5.4,2.4,3.4,1.2)+swing(t,6.2,1.4,4,3)+swing(t,11.75,4.5,2.6,2.2)+(t>17.0&&t<17.7?Math.sin(t*70)*1.2:0);
 let face='neutral';
 if(t>2.0)face='neutral';if(t>3.7)face='smug';if(t>6.6)face='laugh';if(t>8.0)face='smug';if(t>9.8)face='laugh';if(t>11.2)face='neutral';if(t>12.3)face='laugh';
 if(t>13.4)face='neutral';if(t>15.9)face='neutral';if(t>16.6)face='heart';if(t>20.3)face='angry';if(t>21.5)face='laugh';if(t>23.3)face='heart';
 const fall=t>17.0; // avalanche
 const fallP=i=>clamp((t-17.0-i*.045)/.55,0,1);
 // ----- Dex pose -----
 const D={x:900,y:FLOOR,mouth:'flat',eyes:'normal',look:[-1,0],armL:-70,armR:-70};
 let dexHold=null;let innerArm=null;
 if(t<1.6){D.x=GX1+15;D.sx=1.14;D.sy=.96;D.rot=-4;D.look=[-1,0];D.mouth='frown';D.eyes='normal';D.brow='sad';D.armL=60;D.reachL=-10;}
 if(t>=1.4&&t<2.0){D.x=key(t,[[1.4,GX1+15],[2.0,900,'out']]);D.sx=key(t,[[1.4,1.14],[1.7,.94,'out'],[2.0,1]]);D.sy=key(t,[[1.4,.96],[1.7,1.05,'out'],[2.0,1]]);D.rot=0}
 if(t>=2.0&&t<3.6){D.x=900;D.look=[-1,-.3];D.mouth='flat';D.brow='none';aim(DEX,D,-1,COIN[0]+18,COIN[1]);if(t<2.2)dexHold=()=>coin(.9);
  if(t>2.5)aim(DEX,D,-1,KEY[0]+14,KEY[1]+20+(t>2.6&&t<2.7||t>2.8&&t<2.9?8:0));if(t>3.0){D.armL=-70;D.reachL=0;D.look=[-1,-.6];D.eyes='big';D.mouth='o'}}
 if(t>=3.6&&t<4.4){D.look=[0,0];D.mouth='flat';D.eyes='normal';D.brow='none';D.blink=t>3.85&&t<4.0?1:0} // deadpan to camera
 if(t>=4.4&&t<6.0){D.x=key(t,[[4.4,900],[4.7,MX+250,'out']]);D.look=[-1,0];D.mouth='grin';D.brow='angry';D.eyes='squint';aim(DEX,D,-1,MX+230,MT+430+Math.sin(t*22)*10);D.rot=Math.sin(t*22)*3;
  if(t>5.6){D.rot=key(t,[[5.6,0],[6.1,14,'out']]);D.mouth='flat';D.armL=60;D.reachL=-20}} // wind-up lean back
 if(t>=6.0&&t<7.6){D.x=MX+255;if(t<6.3){D.rot=key(t,[[6.0,14],[6.2,-10,'in']]);D.mouth='grin'}
  else{D.rot=0;D.lift=Math.abs(Math.sin((t-6.3)*PI*3))*40;D.eyes='squint';D.mouth='wide';D.brow='sad';D.armL=-20;D.armR=-20;D.noShoeR=false;D.x=MX+255+Math.sin((t-6.3)*9)*30}}
 if(t>=7.6&&t<10.2){D.x=key(t,[[7.6,MX+255],[7.9,FLAP[0]+40,'out']]);D.look=[-1,1];D.eyes='squint';D.mouth='grin';D.brow='angry';
  if(t>7.9){D.sy=.72;D.sx=1.08;aim(DEX,D,-1,FLAP[0]+10,FLAP[1]+20);const reach=key(t,[[7.9,0],[8.5,1,'out']]);innerArm=reach;
   if(t>8.6){D.mouth='o';D.eyes='normal';D.look=[0,-1];D.brow='up'} if(t>8.9){D.mouth='wide';D.eyes='squint';D.brow='angry';D.rot=key(t,[[8.9,0],[9.5,16,'io']]);D.x+=Math.sin(t*30)*4}
   if(t>9.6){innerArm=null;D.rot=key(t,[[9.6,30],[9.75,75,'out']]);D.x=key(t,[[9.6,FLAP[0]+40],[9.75,FLAP[0]+230,'out']]);D.sy=1;D.sx=1;D.eyes='spiral';D.mouth='o';D.armL=-60;D.reachL=0}}}
 if(t>=10.2&&t<12.6){D.rot=0;D.eyes='squint';D.brow='angry';D.mouth='flat';D.look=[1,0];
  D.x=key(t,[[10.2,FLAP[0]+230],[10.8,1100,'io'],[11.2,1100],[11.75,MX+250,'in']]);if(t<10.8){D.walk=t*3;D.look=[1,0];D.flip=true}
  if(t>=10.8&&t<11.2){D.look=[-1,0];D.sy=.88;D.sx=1.06;D.rot=8;D.mouth='grin'} // anticipation crouch
  if(t>=11.2&&t<11.75){D.walk=t*6;D.rot=-12;D.mouth='wide';D.look=[-1,0]}
  if(t>=11.75){D.x=key(t,[[11.75,MX+250],[12.2,MX+520,'out']]);D.rot=key(t,[[11.75,-10],[12.2,-92,'out']]);D.eyes='x';D.mouth='o';D.armL=-80;D.armR=-80}}
 if(t>=12.6&&t<19.2){D.x=MX+520;D.rot=-92;D.eyes=t<13.2?'spiral':t<17.4?'squint':'normal';D.mouth=t>13.2&&t<17.4?'wide':'o';D.sy=t>13.2&&t<17.4?.92:1;D.look=[0,-1];D.armL=-80;D.armR=-80;D.shadow=1.4;
  if(t>18.2){D.rot=key(t,[[18.2,-92],[18.9,0,'back']]);D.eyes='big';D.mouth='o';D.look=[-1,0]}}
 if(t>=19.2&&t<21.05){D.x=key(t,[[19.2,MX+520],[19.7,MX+330,'out']]);D.rot=0;D.look=[-1,-.3];D.eyes='big';D.mouth='o';D.brow='up';
  if(t>19.8){D.eyes='big';D.mouth='frown';D.brow='sad';D.look=[-1,-.6];D.armL=-20;D.armR=-20;D.reachL=-40;D.reachR=-40;D.sy=.97+Math.sin(t*20)*.01}}
 if(t>=21.05&&t<22.6){D.rot=key(t,[[21.05,0],[21.4,-88,'out']]);D.x=key(t,[[21.05,MX+330],[21.4,MX+520,'out']]);D.eyes='x';D.mouth='o';D.armL=-80;D.armR=-80}
 if(t>=22.6){D.x=MX+520;D.rot=key(t,[[22.6,-88],[23.0,-20,'out']]);D.look=[-1,-.3];D.eyes='normal';D.mouth='o';D.brow='sad';
  if(t>23.2){D.eyes='squint';D.mouth='wide';D.brow='sad';D.armL=40;D.reachL=-30;dexHold=()=>candy(1.05)}}
 if(dexHold)D.holdL=dexHold;
 // ----- Kid pose -----
 let K=null;
 if(t>=12.6){K={x:key(t,[[12.6,1250],[13.8,860,'out']]),y:FLOOR,mouth:'smile',eyes:'normal',look:[-1,0],armL:-70,armR:-70};
  if(t<13.8){K.walk=t*2.2;K.lift=Math.abs(Math.sin(t*PI*2.2))*12+key(t,[[13.0,0],[13.3,105,'out']]);K.holdL=()=>coin(.8)}
  if(t>=13.8&&t<15.0){K.lift=key(t,[[13.8,0],[13.95,26,'out']])+key(t,[[13.0,0],[13.3,105,'out']]);aim(KID,K,-1,COIN[0]+16,COIN[1]);if(t<14.05)K.holdL=()=>coin(.8);if(t>14.2)aim(KID,K,-1,KEY[0]+12,KEY[1]+30);if(t>14.6){K.lift=105+key(t,[[14.6,26],[14.8,0]]);K.armL=-70;K.reachL=0}}
  if(t>=15.0&&t<17.0)K.lift=105;
  if(t>=15.0&&t<16.6){K.look=[-1,-.7];K.eyes='normal';K.mouth='flat';if(t>15.5){K.look=[0,0]}if(t>15.9){K.eyes='big';K.mouth='frown';K.brow='sad';K.look=[-1,-.5];K.sy=1+Math.sin(t*28)*.012}}
  if(t>=16.6&&t<17.0){K.eyes='big';K.mouth='o';K.brow='up';K.look=[-1,-.5]}
  if(t>=17.0&&t<22.2){K.x=key(t,[[17.0,860],[17.6,760,'out']]);K.eyes='squint';K.mouth='laugh';K.brow='up';K.armL=60;K.armR=60;K.lift=t<17.6?key(t,[[17.0,105],[17.3,190,'out'],[17.6,0,'in']]):Math.abs(Math.sin(t*PI*2.4))*30;
   if(t>19.2){K.lift=0;K.armL=-20;K.armR=-20;K.mouth='grin';K.holdL=()=>bag(BAGC[2],.6);K.look=[1,0]}if(t>21.4){K.mouth='o';K.eyes='big';K.look=[1,.2]}}
  if(t>=22.2){K.x=key(t,[[22.2,760],[22.9,MX+290,'out']]);K.walk=t<22.9?t*2.4:null;K.look=[1,.3];K.mouth='smile';K.eyes='normal';K.brow='sad';
   if(t>22.9&&t<23.3){aim(KID,K,1,MX+380,FLOOR-190);K.holdR=()=>candy(1.05)}if(t>23.3){K.mouth='grin';K.eyes='squint';K.armR=50;K.reachR=0}}}
 // ===== draw =====
 withCam(cam,t,()=>{
  layer('wall',5,hallway);layer('floor',0,floor);
  glow(MX-60,FLOOR+40,520,'#66d9e8',.28);
  // machine (wobble around its base)
  const mxw=MX,myw=FLOOR;ctx.save();ctx.translate(mxw,myw);ctx.rotate(wob*PI/180);ctx.translate(-mxw,-myw);
  softShadow(MX-30,FLOOR,330,40,.45);
  layer('machine',0,()=>{machineBody();coils()},MX-320,MT-20,620,980);
  // snacks inside the glass
  ctx.save();ctx.beginPath();ctx.rect(GX0,GY0,GX1-GX0,GY1-GY0);ctx.clip();
  let i=0;for(let r=0;r<4;r++)for(let c=0;c<3;c++){const col=BAGC[(r*3+c)%12];let x=COLS[c],y=ROWS[r],rot=0;
   const isA=(r===0&&c===1),isK=(r===1&&c===0);
   if(isA){rot=key(t,[[0,24],[100,24]])+swing(t,0,5,.6,.4)+swing(t,4.8,9,1.6,1)+swing(t,6.2,7,2,1.2)+swing(t,8.5,16,1.2,.8)+swing(t,11.75,10,1.4,1);x+=22;y+=14;
    ctx.save();ctx.translate(x,y+10);ctx.rotate(rot*PI/180);ctx.translate(0,-10);
    if(t>3.0){const slide=key(t,[[3.0,0],[3.6,1,'out']]);ctx.save();ctx.translate(-8*slide,-6);ctx.rotate(-.18*slide);bag(shade(col,-.1),.95);ctx.restore()}
    ctx.restore()}
   if(isK&&t>14.5){const s=key(t,[[14.5,0],[14.9,1,'out']]);rot=24*s+swing(t,14.9,6,1.4,1.2);x+=22*s;y+=14*s}
   let fy=0;if(fall){const k=fallP(i);fy=k*k*(GY1-y+80);rot+=k*(rnd(i)*80-40)}
   if(!(fall&&fallP(i)>=1)){ctx.save();ctx.translate(x,y+fy);ctx.rotate(rot*PI/180);bag(col,.95);ctx.restore()}i++}
  // Dex's rubber arm inside the machine
  if(innerArm){const tipY=FLAP[1]-30-(FLAP[1]-ROWS[0]-60)*innerArm,tipX=COLS[1]+Math.sin(t*9)*18*innerArm;
   ctx.beginPath();ctx.moveTo(FLAP[0],FLAP[1]+10);ctx.bezierCurveTo(FLAP[0]-60,FLAP[1]-200,tipX+60,tipY+200,tipX,tipY);path(null,OUT,26);
   ctx.beginPath();ctx.moveTo(FLAP[0],FLAP[1]+10);ctx.bezierCurveTo(FLAP[0]-60,FLAP[1]-200,tipX+60,tipY+200,tipX,tipY);path(null,DEX.body,14);ell(tipX,tipY,20,20,'#fff',OUT,7)}
  ctx.restore();
  // glass reflection streaks
  ctx.save();ctx.globalAlpha=.22;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(GX0+40,GY0);ctx.lineTo(GX0+110,GY0);ctx.lineTo(GX0+10,GY1);ctx.lineTo(GX0-60,GY1);ctx.closePath();ctx.save();ctx.beginPath();ctx.rect(GX0,GY0,GX1-GX0,GY1-GY0);ctx.clip();ctx.fill();ctx.restore();ctx.restore();
  // hero's smushed face print on the glass (hook)
  led(PANEL,MT+190-120+50,face,t);
  ctx.restore(); // end wobble
  glow(PANEL,MT+120,140,face==='heart'?'#ff6b8a':face==='angry'?'#ff5a3c':'#69f0ae',.35);
  // avalanche pile on the floor
  if(fall){const n=16;for(let j=0;j<n;j++){const k=clamp((t-17.35-j*.05)/.4,0,1);if(k<=0)continue;const px=MX-230+rnd(j+40)*420,py=FLOOR+10-rnd(j+60)*60-(j>9?50:0);
   const sx=FLAP[0]+(px-FLAP[0])*ease.out(k),sy=FLAP[1]+(py-FLAP[1])*ease.out(k)-Math.sin(k*PI)*160;ctx.save();ctx.translate(sx,sy);ctx.rotate((rnd(j)*2-1)*1.2*k);bag(BAGC[j%12],.75);ctx.restore()}}
  // characters
  softShadow(D.x,FLOOR+4,D.rot&&Math.abs(D.rot)>60?240:120,26,.35);
  drawChar(DEX,D,t);
  if(Math.abs(D.rot||0)<20&&(D.sy??1)>.9){const ty=FLOOR-(D.lift||0)-(DEX.legLen+DEX.h*.62)*(D.sy??1);ctx.save();ctx.translate(D.x,ty);ctx.rotate((D.rot||0)*PI/180);
   ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.lineTo(8,18);ctx.lineTo(-8,18);ctx.closePath();path('#e03131',OUT,5);ctx.beginPath();ctx.moveTo(-8,18);ctx.lineTo(8,18);ctx.lineTo(16,90);ctx.lineTo(0,112);ctx.lineTo(-16,90);ctx.closePath();path('#e03131',OUT,5);ctx.restore()}
  if(K){softShadow(K.x,FLOOR+4,80,18,.35);drawChar(KID,K,t)}
  // flying coin back at Dex
  if(t>20.85&&t<21.1){const k=prog(t,20.85,21.05);ctx.save();ctx.translate(PANEL+(D.x-40-PANEL)*k,MT+625+(headTop(DEX,D)+80-MT-625)*k-Math.sin(k*PI)*120);ctx.rotate(t*30);coin(1.3);ctx.restore();speedLines(PANEL+(D.x-PANEL)*k,MT+600,-1,140,4,t,'#fcc419')}
  // effects
  if(t>3.05&&t<3.6)mark(D.x-20,headTop(DEX,D)-90,.9,'!');
  if(t>6.25&&t<6.6)burst(MX+200,FLOOR-110,.4,'#fff','#ffd23f');
  if(t>6.5&&t<7.4)sweat(D.x-90,headTop(DEX,D)+40,1);
  if(t>9.75&&t<10.4)dizzy(D.x+20,FLOOR-260,t,60);
  if(t>11.75&&t<12.0)burst(MX+230,FLOOR-330,.55,'#fff','#ffd23f');
  if(t>12.2&&t<15.2)dizzy(D.x-170,FLOOR-110,t,70);
  if(t>15.9&&t<16.6){ctx.save();ctx.globalAlpha=.8;sparkle(K.x-30,headTop(KID,K)+42,.35,t);sparkle(K.x+30,headTop(KID,K)+42,.35,t+1);ctx.restore()}
  if(t>16.6&&t<17.4)for(let j=0;j<3;j++)heart(PANEL-40+j*40,MT+60-(t-16.6)*160-j*20,.7);
  if(t>17.6&&t<19.2)for(let j=0;j<3;j++)sparkle(K.x-80+j*80,FLOOR-260-Math.sin(t*5+j)*30,.55,t+j);
  if(t>19.9&&t<20.8){ctx.save();ctx.globalAlpha=.85;sparkle(D.x-40,headTop(DEX,D)+70,.3,t);sparkle(D.x+40,headTop(DEX,D)+70,.3,t+1);ctx.restore()}
  if(t>21.05&&t<21.4)burst(D.x-40,headTop(DEX,{...D,rot:0})+40,.4,'#fff','#ffd23f');
  if(t>21.4&&t<22.6)dizzy(D.x-200,FLOOR-110,t,60);
  if(t>23.3){for(let j=0;j<2;j++)sweat(D.x-70+j*80,FLOOR-330+((t*1.3+j*.5)%1)*60,.7);heart(K.x+20,headTop(KID,K)-40-(t-23.3)*50,.8)}
 });
 grade('rgba(255,180,110,.10)','rgba(30,60,160,.14)');
 vignette(.32);
 if(t<0.25){ctx.fillStyle=`rgba(0,0,0,${1-t/0.25})`;ctx.fillRect(0,0,W,H)}
 if(t>24.7)iris(prog(t,24.7,25.5),640,1100);
}
