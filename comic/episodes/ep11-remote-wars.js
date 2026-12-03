// Episode 11: "Remote Wars" — rivalry. Gus and Rin fight over the TV remote; tricks escalate; the cat sits on it and they all watch the fish channel.
const DUR=22.0, THUMB_T=10.6;
const CUES=[[0.15,'whoosh'],[0.8,'alert'],[1.5,'whoosh'],[1.8,'pow'],[2.2,'strain'],[3.2,'stretch'],[4.0,'question'],[4.5,'whoosh'],[4.9,'click'],[5.1,'ding2'],
 [6.2,'creep'],[6.8,'stretch'],[7.3,'zip'],[7.8,'click'],[8.0,'question'],[8.5,'click'],[8.7,'laugh'],[9.4,'grunt'],[9.6,'boing'],[10.0,'pow'],[10.4,'bonk'],[10.8,'pow'],[11.2,'bonk'],[11.6,'pow'],
 [12.0,'whoosh'],[12.9,'tiptoe'],[13.6,'thud'],[13.8,'click'],[14.0,'magic'],[14.8,'question'],[15.6,'stretch'],[16.0,'alert'],[16.1,'scratch'],[16.4,'slidedown'],[17.4,'tiptoe'],[18.4,'wobble'],[19.4,'click'],[19.6,'splash'],[20.2,'laugh'],[21.0,'ding']];
const MUSIC={bpm:124,duck:[[6.1,7.0,.4],[12.6,14.0,.4]]};
const GUS={body:'#e599f7',w:240,h:230,legLen:55,armLen:90,hat:'none',stache:true,stacheColor:'#5f3dc4',cheeks:true,shoe:'#5f3dc4'};
const RIN={body:'#74c0fc',w:170,h:300,legLen:60,armLen:100,hat:'bow',hatColor:'#ffd43b',brows:true,shoe:'#1864ab'};
const FLOOR=1560,SEAT=1340,GX=610,RX=880,RMX=748;
function aim(sp,p,side,hx,hy){const s0x=p.x+side*sp.w*.42*(p.sx??1),s0y=p.y-(p.lift||0)-(sp.legLen+sp.h/2-sp.h*.08)*(p.sy??1);
 const dx=(hx-s0x)*side,dy=-(hy-s0y);const d=Math.hypot(dx,dy);const deg=Math.atan2(dy,dx)*180/PI;
 if(side<0){p.armL=deg;p.reachL=d-sp.armLen}else{p.armR=deg;p.reachR=d-sp.armLen}}
function remote(){rrect(-22,-60,44,120,14,'#343a40',OUT,6);ell(0,-36,10,10,'#fa5252',null);for(let i=0;i<3;i++)for(let j=0;j<2;j++)ell(-9+j*18,-8+i*18,6,6,'#adb5bd',null)}
function banana(){ctx.beginPath();ctx.moveTo(-10,-60);ctx.quadraticCurveTo(75,0,-10,60);ctx.quadraticCurveTo(15,0,-10,-60);path('#ffe066',OUT,6);line([-10,-60,-16,-72],'#5c3d1e',8)}
function cat(x,y,s,o){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip?-1:1),s);
 // tail
 ctx.beginPath();ctx.moveTo(70,-30);ctx.quadraticCurveTo(150,-40+Math.sin(o.t*4)*20,130,-130+Math.sin(o.t*3)*20);path(null,OUT,26);ctx.beginPath();ctx.moveTo(70,-30);ctx.quadraticCurveTo(150,-40+Math.sin(o.t*4)*20,130,-130+Math.sin(o.t*3)*20);path(null,'#ff922b',14);
 const sit=o.sit;ell(0,-60,95,sit?75:55,'#ff922b',OUT,7);ell(0,-40,55,35,'#ffc078',null);
 if(!sit){const w=o.walk||0;for(const[i,dx]of[[0,-60],[1,-20],[2,25],[3,60]]){const k=Math.sin(w*2*PI+i*PI)*12;line([dx,-20,dx+k,8],OUT,22);line([dx,-20,dx+k,8],'#ff922b',12)}}
 else{ell(-45,4,30,14,'#ff922b',OUT,6);ell(45,4,30,14,'#ff922b',OUT,6)}
 // head
 ctx.save();ctx.translate(-40,sit?-150:-110);
 for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(sd*30,-50);ctx.lineTo(sd*62,-100);ctx.lineTo(sd*70,-35);ctx.closePath();path('#ff922b',OUT,7)}
 ell(0,-20,75,62,'#ff922b',OUT,7);for(const sd of[-1,1])line([sd*20,-75,sd*30,-58],'#e8590c',7);
 const ey=o.eyes||'normal';for(const sd of[-1,1]){if(ey==='happy'){ctx.beginPath();ctx.arc(sd*28,-26,14,PI*1.1,PI*1.9);path(null,OUT,7)}else if(ey==='angry'){ell(sd*28,-26,16,12,'#ffe066',OUT,5);ell(sd*28,-26,4,10,OUT,null);line([sd*10,-48,sd*44,-40],OUT,7)}else{ell(sd*28,-26,18,20,'#ffe066',OUT,5);ell(sd*28+(o.lx||0)*6,-26,7,14,OUT,null)}}
 ell(0,-4,9,6,'#ff6f8a',OUT,4);
 if(o.hiss){ell(0,18,20,18,'#5a1022',OUT,5);line([-8,6,-6,14],'#fff',4);line([8,6,6,14],'#fff',4)}else{ctx.beginPath();ctx.arc(-9,4,9,0,PI);path(null,OUT,4);ctx.beginPath();ctx.arc(9,4,9,0,PI);path(null,OUT,4)}
 for(const sd of[-1,1])for(let k=0;k<2;k++)line([sd*40,0+k*12,sd*95,-6+k*20],OUT,3);
 ctx.restore();ctx.restore()}
function tvScreen(x,y,w,h,ch,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 if(ch==='off'){ctx.fillStyle='#212529';ctx.fillRect(x,y,w,h)}
 else if(ch==='ball'){ctx.fillStyle='#69db7c';ctx.fillRect(x,y,w,h);ctx.fillStyle='#51cf66';for(let i=0;i<6;i++)ctx.fillRect(x+i*w/6,y,w/12,h);const bx=x+w/2+Math.sin(t*3)*w*.3,by=y+h*.7-Math.abs(Math.sin(t*6))*h*.4;ell(bx,by,22,22,'#fff',OUT,5);ell(bx,by,8,8,OUT,null)}
 else if(ch==='love'){ctx.fillStyle='#ffdeeb';ctx.fillRect(x,y,w,h);heart(x+w/2,y+h/2+Math.sin(t*5)*8,1.3+Math.sin(t*8)*.15)}
 else if(ch==='static'){for(let i=0;i<120;i++){ctx.fillStyle=rnd(i+Math.floor(t*30)*7)>.5?'#dee2e6':'#495057';ctx.fillRect(x+rnd(i*3+Math.floor(t*30))*w,y+rnd(i*5+Math.floor(t*30))*h,24,10)}}
 else if(ch==='fish'){ctx.fillStyle='#4dabf7';ctx.fillRect(x,y,w,h);for(let i=0;i<3;i++){const fx=x+((t*80+i*120)%(w+120))-60,fy=y+40+i*60;ctx.save();ctx.translate(fx,fy);ell(0,0,30,18,['#ffa94d','#ffe066','#f783ac'][i],OUT,4);ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(-48,-16);ctx.lineTo(-48,16);ctx.closePath();path(['#ffa94d','#ffe066','#f783ac'][i],OUT,4);ell(14,-4,5,5,OUT,null);ctx.restore()}
  for(let i=0;i<5;i++)ell(x+30+i*60,y+h-((t*60+i*40)%h),6,6,'rgba(255,255,255,.7)',null)}
 ctx.restore()}
function room(t,ch){ctx.fillStyle='#fff3bf';ctx.fillRect(-600,-600,W+1200,FLOOR+600);ctx.fillStyle='#ffec99';for(let x=-600;x<W+600;x+=90)ctx.fillRect(x,-600,8,FLOOR+600);
 ctx.fillStyle='#b08968';ctx.fillRect(-600,FLOOR,W+1200,900);ctx.fillStyle='#9c6644';for(let x=-600;x<W+600;x+=160)ctx.fillRect(x,FLOOR,6,900);
 // window
 rrect(800,560,180,220,12,'#a5d8ff',OUT,9);line([890,560,890,780],OUT,7);ell(940,610,24,24,'#fff',null);
 // wall-mounted TV + plant
 rrect(390,1000,40,60,6,'#495057');rrect(240,760,340,250,18,'#343a40',OUT,9);tvScreen(260,780,300,210,ch,t);
 rrect(300,1420,90,140,14,'#e8590c');for(let i=0;i<5;i++)ell(345+(i-2)*30,1400-Math.abs(i-2)*-10-40,26,50,'#40c057',OUT,5,(i-2)*.4);
 // couch back
 rrect(510,1080,520,300,60,'#e8590c');rrect(480,1180,80,260,36,'#d9480f');rrect(980,1180,80,260,36,'#d9480f')}
function couchFront(){rrect(520,SEAT,500,110,30,'#fd7e14');line([770,SEAT+10,770,SEAT+100],OUT,6);rrect(540,SEAT+100,30,FLOOR-SEAT-100,6,'#5c3d1e');rrect(970,SEAT+100,30,FLOOR-SEAT-100,6,'#5c3d1e')}
function chAt(t){if(t<5.0)return'off';if(t<7.8)return'ball';if(t<8.5)return'static';if(t<13.8)return'love';return'fish'}
function scene(t){
 const cam={x:key(t,[[0,700],[1.0,640,'out'],[13.2,640],[13.6,680,'out'],[19.2,680],[19.6,620,'out'],[22,620]]),y:key(t,[[0,1240],[1.0,1150,'out'],[22,1150]]),
  z:key(t,[[0,2.4],[1.0,1.45,'out'],[3.8,1.45],[4.1,1.7,'out'],[5.6,1.7],[5.9,1.45,'out'],[9.4,1.45],[9.6,1.65],[12,1.65],[12.4,1.45,'out'],[15.6,1.45],[16.0,1.8,'out'],[16.6,1.8],[17.0,1.45,'out'],[22,1.45]]),
  shake:(t>1.8&&t<2.0)||(t>9.9&&t<11.8)||(t>16.0&&t<16.3)?14:0};
 withCam(cam,t,()=>{
  const ch=chAt(t);room(t,ch);
  const G={x:GX,y:SEAT+70,look:[1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70,shadow:0};
  const R={x:RX,y:SEAT+70,look:[-1,0],mouth:'smile',eyes:'normal',armL:-70,armR:-70,shadow:0};
  let rem=[RMX,SEAT-20,0],remHold=null,banOn=null; // remote position
  const fight=t>=9.6&&t<12.0;
  if(t<1.5){G.look=[1,.6];R.look=[-1,.6];if(t>0.8){G.eyes='big';R.eyes='big';G.brow=R.brow='up'}}
  if(t>=1.5&&t<4.0){G.eyes=R.eyes='squint';G.mouth=R.mouth='grin';G.brow=R.brow='angry';const tug=Math.sin(t*14)*14;rem=[RMX+tug,SEAT-120,0];
   aim(GUS,G,1,rem[0]-8,rem[1]);aim(RIN,R,-1,rem[0]+8,rem[1]);G.rot=-4+tug*.2;R.rot=4+tug*.2;if(t>3.2){G.sx=1.06;R.sx=1.06}}
  if(t>=4.0&&t<6.2){// Gus points to window, Rin looks, Gus grabs
   if(t<4.5){G.armL=60;G.look=[0,-1];G.mouth='o';G.eyes='big';R.look=[-1,-1];R.mouth='o';rem=[RMX,SEAT-20,0]}
   else{G.mouth='grin';G.eyes='squint';G.brow='up';R.look=[-.6,-1];R.mouth='flat';rem=null;G.armR=key(t,[[4.5,-20],[4.8,20]]);G.reachR=-20;G.holdR=()=>{ctx.rotate(.6);remote()};}
   if(t>5.4){R.look=[-1,0];R.brow='angry';R.mouth='frown'}}
  if(t>=6.2&&t<9.4){rem=null;G.mouth='smile';G.eyes='squint';G.look=[-1,-.3];G.armR=55;G.reachR=-25;
   const swapped=t>7.3;G.holdR=()=>{ctx.rotate(.3);swapped?(ctx.scale(1.3,1.3),banana()):remote()};
   // Rin rubber arm sneaks behind couch
   if(t<7.6){const p=prog(t,6.3,7.2);R.eyes='squint';R.mouth='grin';R.look=[-1,0];aim(RIN,R,-1,key(t,[[6.3,RX-110],[7.2,GX+120]]),key(t,[[6.3,SEAT-60],[6.8,SEAT-180],[7.2,SEAT-150]]));R.bendL=-60*p;
    if(t>7.3)R.holdL=()=>{ctx.rotate(-.4);remote()}}
   else{R.armL=-60;R.armR=95;R.reachR=-30;R.holdR=()=>{ctx.rotate(-.2);remote()};R.mouth='grin';R.eyes='squint';R.look=[-1,-.3]}
   if(t>7.8&&t<8.4){G.look=[0,-1];G.eyes='big';G.mouth='o'}
   if(t>=8.4){G.look=[1,0];G.eyes='normal';G.brow='angry';G.mouth='frown';R.mouth='laugh';R.rot=Math.sin(t*20)*3;R.look=[1,0]}}
  const cX=key(t,[[12.6,1250],[13.5,RMX,'out']]);let catO=null;
  if(t>=12.6){catO={x:cX,y:SEAT-10,s:.75,t,walk:t*2,sit:t>=13.5,eyes:t>=13.9&&t<15.8?'happy':'normal',flip:true}}
  if(t>=12.0){// after fight: both dishevelled, back in seats
   G.mouth='frown';R.mouth='frown';G.look=[1,1];R.look=[-1,1];G.rot=-6;R.rot=6;
   if(t<12.9){rem=[key(t,[[12.0,RMX],[12.9,RMX]]),key(t,[[12.0,700],[12.5,600,'out'],[12.9,SEAT-20,'in']]),t*14]}
   else rem=t<13.6?[RMX,SEAT-20,0]:null;
   if(t>=12.6&&t<13.6){G.look=[1,.5];R.look=[-1,.5];G.eyes=R.eyes='big'}
   if(t>=13.9&&t<15.6){G.look=[-1,-.3];R.look=[-1,-.3];G.mouth=R.mouth='o';G.brow=R.brow='sad'}
   if(t>=14.8&&t<15.6){G.look=[1,.5];R.look=[-1,.5];G.mouth=R.mouth='flat'}
   if(t>=15.6&&t<16.4){G.eyes=R.eyes='squint';G.mouth=R.mouth='grin';aim(GUS,G,1,RMX-40,SEAT-100);aim(RIN,R,-1,RMX+40,SEAT-100);catO.eyes='normal'}
   if(t>=16.0&&t<17.4){catO.eyes='angry';catO.hiss=true}
   if(t>=16.0&&t<17.4){G.eyes=R.eyes='big';G.mouth=R.mouth='wide';G.brow=R.brow='up';G.x=GX-key(t,[[16.0,0],[16.3,40,'out']]);R.x=RX+key(t,[[16.0,0],[16.3,40,'out']]);G.armL=G.armR=R.armL=R.armR=70;G.reachL=G.reachR=R.reachL=R.reachR=0;G.lift=R.lift=key(t,[[16.0,0],[16.2,60,'out'],[16.5,0,'bounce']])}
   if(t>=17.4){G.rot=R.rot=0;G.eyes=R.eyes='normal';G.mouth=R.mouth='flat';G.look=[-1,-.3];R.look=[-1,-.3];G.brow=R.brow='sad';if(t>18.4){G.mouth=R.mouth='smile';G.brow=R.brow='none';G.eyes=R.eyes='squint';G.sy=R.sy=1+Math.sin(t*6)*.02}catO.eyes='happy'}
   if(t>=19.4){catO.eyes='normal';catO.lx=-1;G.eyes=R.eyes='big';G.mouth=R.mouth='o';G.look=R.look=[-1,0]}
   if(t>=20.0){G.mouth=R.mouth='laugh';G.eyes=R.eyes='squint';G.rot=Math.sin(t*20)*3;R.rot=-Math.sin(t*20)*3}}
  if(!fight){drawChar(GUS,G,t);drawChar(RIN,R,t)}
  else{// cartoon dust-cloud fight
   const cx=745,cy=SEAT-60;for(let i=0;i<14;i++){const a=i/14*2*PI+t*3;ell(cx+Math.cos(a)*(150+rnd(i)*40)+Math.sin(t*30+i)*10,cy+Math.sin(a)*110,90,80,'#f1f3f5',OUT,6)}
   ell(cx,cy,180,130,'#f1f3f5',null);
   const ph=Math.floor(t*6)%4;ctx.save();ctx.translate(cx+[-80,60,-40,90][ph],cy+[-60,-20,40,-80][ph]);ctx.scale(.5,.5);drawChar(ph%2?GUS:RIN,{x:0,y:200,eyes:'x',mouth:'wide',rot:t*400%360,armL:80,armR:80,shadow:0},t);ctx.restore();
   for(let i=0;i<4;i++){const k=Math.floor(t*8)+i;ctx.save();ctx.translate(cx+(rnd(k)-.5)*360,cy+(rnd(k+5)-.5)*240);ctx.rotate(rnd(k+9)*6);line([-50,0,50,0],OUT,14);line([-50,0,50,0],[GUS.body,RIN.body][i%2],8);ell(50,0,18,18,'#fff',OUT,5);ctx.restore()}
   if(Math.floor(t*5)%2)burst(cx+120*Math.sin(t*9),cy-140,.35);
   rem=[cx+key(t,[[9.6,0],[12,60]]),key(t,[[9.6,cy-120],[11.0,cy-560,'out'],[12,700]]),t*14]}
  couchFront();
  if(catO)cat(catO.x,catO.y,catO.s,catO);
  if(rem&&!remHold){ctx.save();ctx.translate(rem[0],rem[1]);ctx.rotate(rem[2]);remote();ctx.restore()}
  // FX
  if(t>0.8&&t<1.5){mark(GX,980,key(t,[[0.8,0],[0.95,.8,'back']]),'!');mark(RX,920,key(t,[[0.8,0],[0.95,.8,'back']]),'!')}
  if(t>1.8&&t<2.1)burst(RMX,SEAT-120,.35);
  if(t>2.2&&t<4.0){sweat(GX-70,1040,.9+Math.sin(t*10)*.1);sweat(RX+60,960,.9)}
  if(t>4.0&&t<4.5)mark(GX-40,980,.6,'!','#ffd43b');
  if(t>5.1&&t<6.0)sparkle(GX+130,1080,.8,t);
  if(t>8.0&&t<8.6)mark(GX,980,.7,'?','#ffd43b');
  if(t>9.4&&t<9.7)speedLines(745,1240,1,200,6,t);
  if(t>14.0&&t<15.0){heart(cX-60,SEAT-280-prog(t,14,15)*80,.7);}
  if(t>14.8&&t<15.6){mark(GX,980,.6,'?','#ffd43b');mark(RX,920,.6,'?','#ffd43b')}
  if(t>16.0&&t<16.4)burst(RMX-40,SEAT-160,.4,'#fff','#ff6b6b');
  if(t>16.0&&t<17.0){for(let i=0;i<3;i++)line([RMX-160+i*20,SEAT-260+i*30,RMX-90+i*20,SEAT-190+i*30],'#e03131',6)}
  if(t>18.4&&t<19.4)for(let i=0;i<3;i++)heart(RMX-40+Math.sin(t*3+i)*80,SEAT-300-((t*80+i*60)%160),.4);
  // button: a fish jumps out of the TV with a splash
  if(t>=19.5){const p=prog(t,19.5,20.6);const fx=410+p*300,fy=880-Math.sin(p*PI)*260;ctx.save();ctx.translate(fx,fy);ctx.rotate(-.6+p*1.2);ell(0,0,45,26,'#ffa94d',OUT,5);ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-70,-22);ctx.lineTo(-70,22);ctx.closePath();path('#ffa94d',OUT,5);ell(20,-6,7,7,OUT,null);ctx.restore();
   if(t<20.0)for(let i=0;i<6;i++)ell(410+i*30-80,920-prog(t,19.5,20)*100*rnd(i),12,12,'#74c0fc',OUT,3)}
  if(t>=20.6){// cat now holds the fish proudly
   ctx.save();ctx.translate(RMX-80,SEAT-150);ctx.rotate(.2);ell(0,0,45,26,'#ffa94d',OUT,5);ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-70,-22);ctx.lineTo(-70,22);ctx.closePath();path('#ffa94d',OUT,5);ell(20,-6,7,7,OUT,null);ctx.restore();sparkle(RMX-160,SEAT-260,.7,t)}
 });
 vignette(.25);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>21.0)iris(prog(t,21.0,22.0),540,960);
}
