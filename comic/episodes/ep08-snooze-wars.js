// Episode 8: "Snooze Wars" — rivalry with an alarm clock that will not give up. It brings friends. Revenge is served with a pot and a spoon.
const DUR=24.0, THUMB_T=11.6;
const CUES=[[0.3,'snore'],[1.3,'snore'],[2.0,'ring'],[2.6,'alert'],[3.2,'whoosh'],[3.5,'bonk'],[4.0,'snore'],[5.0,'ring'],[5.6,'whoosh'],[5.9,'thud'],[6.4,'snore'],
 [7.2,'ring'],[7.8,'alert'],[8.3,'whoosh'],[8.9,'crash'],[9.4,'snore'],[10.4,'tiptoe'],[11.0,'ring'],[11.3,'ring'],[11.6,'ring'],[12.2,'ring'],[13.0,'pop'],[13.6,'question'],
 [14.4,'snore'],[15.0,'snore'],[16.0,'whoosh'],[16.6,'whoosh'],[17.2,'whoosh'],[18.0,'ding'],[18.6,'magic'],[19.6,'tiptoe'],[20.6,'clang'],[20.8,'alert'],[21.2,'clang'],[21.6,'laugh']];
const MUSIC={bpm:96,duck:[[0,10.2,.35],[10.4,13.4,.2],[14.2,16,.3]]};
const SLEEPY={body:'#ffd8a8',w:270,h:210,legLen:40,armLen:90,hat:'beanie',hatColor:'#5f3dc4',cheeks:true,shoe:'#fff'};
const BED_Y=1320;
function skyCol(t){// night -> fast day cycle -> night -> morning
 const k=t<16?0:t<18.4?(t-16)/2.4:1;const ph=k*2*PI;const day=t<16?0:t<18.4?Math.max(0,Math.sin(ph/2*1)):1;
 return day;}
function bedroom(t){const day=skyCol(t);const wall=day>0.5?'#ffe8cc':'#364fc7';const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
 const w=mix([54,79,199],[255,232,204],day);ctx.fillStyle=`rgb(${w})`;ctx.fillRect(-500,-500,W+1000,BED_Y+500);
 // window with sky
 const s=mix([16,24,64],[116,192,252],day);rrect(620,300,340,380,20,`rgb(${s})`);ctx.save();ctx.beginPath();ctx.roundRect(620,300,340,380,20);ctx.clip();
 if(t>16&&t<18.4){const a=(t-16)/2.4*PI;ell(790-Math.cos(a)*200,680-Math.sin(a)*330,46,46,'#ffd43b',null)}else if(t>=18.4)ell(880,380,46,46,'#ffd43b',null);else{ell(880,380,40,40,'#fff9db',null);ell(866,370,40,40,`rgb(${s})`,null)}
 ctx.restore();rrect(620,300,340,380,20,null);line([790,300,790,680]);line([620,490,960,490]);
 // door at right edge
 rrect(980,640,200,720,10,'#a9744f');ell(1010,1000,12,12,'#ffd43b',OUT,4);
 ctx.fillStyle=`rgb(${mix([60,40,90],[201,160,120],day)})`;ctx.fillRect(-500,BED_Y,W+1000,900);
 // nightstand
 rrect(90,1180,220,300,10,'#c08552');rrect(110,1260,180,60,8,'#a0693c');ell(200,1290,10,10,'#ffd43b',OUT,4)}
function bed(){rrect(340,1060,90,420,20,'#845ef7');rrect(360,1240,600,120,20,'#fff');rrect(360,1360,600,120,10,'#845ef7');}
function blanket(){ctx.beginPath();ctx.moveTo(380,1230);ctx.quadraticCurveTo(620,1180,950,1220);ctx.lineTo(950,1380);ctx.lineTo(380,1380);ctx.closePath();path('#74c0fc');
 ctx.save();ctx.clip();for(let i=0;i<8;i++)ell(420+i*80,1300,24,24,'rgba(255,255,255,.5)',null);ctx.restore()}
function clockChar(x,y,s,t,ring,mood){ctx.save();const sh=ring?Math.sin(t*70)*.12:0;ctx.translate(x,y-(ring?Math.abs(Math.sin(t*30))*12:0));ctx.rotate(sh);ctx.scale(s,s);
 line([-40,40,-55,70],OUT,10);line([40,40,55,70],OUT,10);
 ell(-48,-70,28,24,'#ffd43b',OUT,6);ell(48,-70,28,24,'#ffd43b',OUT,6);if(ring){line([0,-90,0,-70],OUT,6);ell(-48+Math.sin(t*80)*8,-60,6,6,OUT,null)}
 ell(0,0,80,80,'#ff6b6b',OUT,8);ell(0,0,62,62,'#fff',OUT,5);
 if(mood==='sleep'){line([-30,-8,-12,-8],OUT,5);line([12,-8,30,-8],OUT,5);ell(0,26,8,10,'#5a1022',OUT,3)}
 else if(mood==='shock'){ell(-20,-10,12,14,'#fff',OUT,4);ell(20,-10,12,14,'#fff',OUT,4);ell(-20,-10,5,5,OUT,null);ell(20,-10,5,5,OUT,null);ell(0,28,10,12,'#5a1022',OUT,4)}
 else{ell(-20,-10,9,11,OUT,null);ell(20,-10,9,11,OUT,null);line([-34,-28,-10,-22],OUT,5);line([10,-22,34,-28],OUT,5);ctx.beginPath();ctx.arc(0,24,ring?18:14,.1*PI,.9*PI);path(ring?'#5a1022':null,OUT,5)}
 ctx.restore()}
function zz(x,y,t,c='#fff'){for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;ctx.save();ctx.globalAlpha=1-ph;ctx.font=`900 ${40+ph*30}px Arial Black, Impact, sans-serif`;ctx.lineWidth=6;ctx.strokeStyle=OUT;ctx.fillStyle=c;ctx.strokeText('Z',x+ph*80,y-ph*160);ctx.fillText('Z',x+ph*80,y-ph*160);ctx.restore()}}
function scene(t){
 const cam={x:key(t,[[0,560],[23,560]]),y:key(t,[[0,1150],[1.2,1100,'out'],[24,1100]]),z:key(t,[[0,1.6],[1.2,1.15,'out'],[2.0,1.15],[2.4,1.35],[3.6,1.15],[10.2,1.15],[11,1.05],[14,1.05],[16,1.05],[16.2,1.0],[18.4,1.05],[20.4,1.15],[21.0,1.35],[23,1.35]]),
  shake:t>3.5&&t<3.7?12:t>5.9&&t<6.1?10:t>20.6&&t<20.9||t>21.2&&t<21.5?14:t>2&&t<2.8||t>5&&t<5.5||t>7.2&&t<7.8||t>11&&t<13?4:0};
 withCam(cam,t,()=>{
  bedroom(t);bed();
  const sp={x:580,y:BED_Y,mouth:'o',eyes:'normal',blink:1,look:[0,0],armL:-60,armR:-60,brow:'none'};
  // clock #1 position
  let c1=[200,1110,false,'smile'];
  if(t<2.0){sp.rot=Math.sin(t*1.5)*3}
  else if(t<3.2){c1[2]=true;sp.blink=0;sp.eyes='big';sp.mouth='o';sp.brow='angry';sp.look=[-1,0];sp.sy=key(t,[[2.0,1],[2.15,1.15,'out'],[2.4,1]])}
  else if(t<4.2){sp.blink=0;sp.eyes='squint';sp.brow='angry';sp.mouth='frown';sp.armL=key(t,[[3.2,-60],[3.5,10,'in'],[3.9,-60]]);sp.reachL=key(t,[[3.2,0],[3.5,165,'in'],[3.9,0]]);c1[3]='shock';c1[1]=t>3.5?1135:1110}
  else if(t<5.0){c1=[200,1135,false,'shock'];}
  else if(t<6.4){c1=[key(t,[[5,200],[5.4,330]]),key(t,[[5,1135],[5.2,1180],[5.4,BED_Y+90,'in']]),true,'smile'];sp.blink=0;sp.eyes='squint';sp.brow='angry';sp.mouth='frown';sp.look=[-1,1];
   if(t>5.5){sp.armR=key(t,[[5.5,40],[5.7,-20]]);}if(t>5.9)c1[3]='shock',c1[2]=false}
  else if(t<7.2){c1=[330,BED_Y+90,false,'shock']}
  else if(t<9.4){c1=[key(t,[[7.2,330],[7.5,580]]),key(t,[[7.2,BED_Y+90],[7.35,950,'out'],[7.5,1000,'in']]),true,'smile'];sp.blink=0;sp.eyes='big';sp.mouth='wide';sp.brow='angry';sp.look=[0,-1];
   if(t>7.9){sp.armL=sp.armR=70;sp.eyes='squint';sp.mouth='grin';c1=[key(t,[[7.9,580],[8.3,580],[8.8,880,'in']]),key(t,[[7.9,960],[8.3,940],[8.8,400,'in']]),false,'shock']}
   if(t>8.9)c1=null}
  else c1=null;
  if(t>=9.4&&t<10.8){sp.mouth='smile';sp.blink=1}
  // three clocks march in
  const marching=t>=10.2;
  let gang=[];
  if(marching){for(let i=0;i<3;i++){const ar=key(t,[[10.2,1200+i*140],[11.0+i*.15,[260,700,900][i],'out']]);const ring=t>11+i*.3&&t<13.0;let mood=t<13?'smile':t<14.2?'shock':'sleep';if(t>20.6)mood='shock';
    const y=t>13.4&&t<20.6?BED_Y+80:BED_Y+90;gang.push([ar,y-Math.abs(Math.sin(t*10+i))*(t<11.2?20:0)-(t>20.6?key(t,[[20.6,0],[20.8,120,'out'],[21.2,0,'bounce']]):0),ring,mood])}}
  if(t>=10.8&&t<13.0){sp.blink=0;sp.eyes='squint';sp.mouth='frown';sp.brow='sad';sp.look=[Math.sin(t*5),0];sp.sy=1;sp.rot=Math.sin(t*40)*2}
  // earmuffs at 13.0
  const muffs=t>=13.0&&t<19.4;
  if(t>=13.0&&t<16){sp.blink=t<13.6?0:1;sp.eyes='squint';sp.mouth=t<13.6?'grin':'smile';sp.brow='none'}
  if(t>=16&&t<18.4){sp.blink=1;sp.mouth='o';sp.rot=Math.sin(t*1.5)*3}
  if(t>=18.4&&t<19.4){sp.blink=0;sp.eyes='squint';sp.mouth='grin';sp.armL=sp.armR=key(t,[[18.4,-60],[18.8,80]]);sp.sy=key(t,[[18.4,1],[18.8,1.12],[19.2,1]])}
  if(t>=19.4){sp.blink=0;sp.eyes='squint';sp.mouth='grin';sp.brow='angry';sp.x=key(t,[[19.4,580],[20.4,560]]);sp.armL=40;sp.armR=60;sp.reachL=10;sp.reachR=10;sp.look=[-1,1];
   if(t>20.6){sp.mouth='laugh';sp.rot=Math.sin(t*25)*4;sp.armR=key(t,[[20.6,60],[20.7,20],[21.0,60],[21.2,20],[21.4,60]])}}
  const pot=()=>{ell(0,0,70,24,'#868e96',OUT,6);rrect(-70,0,140,60,10,'#adb5bd');line([70,20,130,10],OUT,10)};
  const spoon=()=>{ctx.save();ctx.rotate(-.8);rrect(-6,-100,12,100,5,'#ced4da',OUT,4);ell(0,-110,18,26,'#ced4da',OUT,4);ctx.restore()};
  drawChar(SLEEPY,{...sp,holdL:t>=19.4?pot:null,holdR:t>=19.4?spoon:null},t);
  blanket();
  if(muffs){const fy=BED_Y-40-210*.62;ell(580-140,fy,46,54,'#ff8787',OUT,7);ell(580+140,fy,46,54,'#ff8787',OUT,7);ctx.beginPath();ctx.arc(580,fy-20,150,PI*1.08,PI*1.92);path(null,OUT,14)}
  if(c1)clockChar(c1[0],c1[1],.9,t,c1[2],c1[3]);
  for(const g of gang)clockChar(g[0],g[1],.9,t,g[2],g[3]);
  // effects
  if((t<2.0)||(t>4.0&&t<5.0)||(t>6.4&&t<7.2)||(t>9.4&&t<10.8)||(t>14.4&&t<18.4))zz(680,1000,t);
  if(t>14.4&&t<20.6)for(let i=0;i<3;i++)zz([260,700,900][i]+40,BED_Y-60,t+i*.3,'#ffd43b');
  if(t>2.6&&t<3.2)mark(580,880,key(t,[[2.6,0],[2.75,1.1,'back']]),'!');
  if(t>3.5&&t<3.8)burst(200,1110,.4,'#fff','#ffd23f');
  if(t>5.5&&t<5.9){ctx.save();ctx.translate(key(t,[[5.5,640],[5.9,330]]),key(t,[[5.5,1100],[5.7,1050],[5.9,BED_Y+60]]));rrect(-60,-30,120,60,24,'#fff');ctx.restore()}
  if(t>=5.9&&t<7.2){rrect(270,BED_Y+30,120,60,24,'#fff')}
  if(t>7.8&&t<8.3)mark(580,860,key(t,[[7.8,0],[7.95,1.1,'back']]),'!');
  if(t>13.6&&t<14.2)for(let i=0;i<3;i++)mark([260,700,900][i],BED_Y-150,.5,'?','#ffd23f');
  if(t>20.6&&t<21.0)burst(500,1060,.4,'#fff','#ffd23f');
  if(t>20.8&&t<21.6)for(let i=0;i<3;i++)mark([260,700,900][i],BED_Y-220,.6,'!');
 });
 // night tint
 const day=skyCol(t);if(day<1){ctx.save();ctx.fillStyle=`rgba(10,15,60,${.35*(1-day)})`;ctx.fillRect(0,0,W,H);ctx.restore()}
 vignette(.3);
 if(t<0.25){ctx.fillStyle=`rgba(0,0,0,${1-t/0.25})`;ctx.fillRect(0,0,W,H)}
 if(t>22.6)iris(prog(t,22.6,23.6),560,1000);
}
