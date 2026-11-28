// Episode 6: "Trick Candles" — backfire/escalation. Birthday candles that keep relighting: blow, bigger blow, fan, water, extinguisher... a party horn wins, then it relights on his hat.
const DUR=23.4, THUMB_T=9.0;
const CUES=[[0.2,'ding'],[0.4,'crowd'],[2.0,'inflate'],[2.6,'wind'],[3.0,'poof'],[3.3,'clap'],[4.0,'pop'],[4.3,'pop'],[4.6,'pop'],[4.9,'question'],
 [5.4,'inflate'],[6.0,'wind'],[6.3,'splat'],[6.9,'pop'],[7.1,'pop'],[7.3,'pop'],[7.9,'click'],[8.1,'wind'],[9.4,'whoosh'],[10.4,'whoosh'],[10.8,'splash'],
 [11.6,'laugh'],[12.6,'sadtrombone'],[13.4,'click'],[13.6,'spray'],[16.2,'pop'],[16.8,'ding2'],[18.4,'horn'],[18.6,'poof'],[19.2,'crowd'],[19.3,'clap'],
 [20.8,'pop'],[21.2,'sting']];
const MUSIC={bpm:128,duck:[[2.4,3.1,.4],[13.4,17,.15],[20.8,23.4,.2]]};
const BOBO={body:'#74c0fc',w:260,h:250,legLen:55,armLen:90,hat:'party',hatColor:'#f783ac',cheeks:true,shoe:'#1c3d5a'};
const FRI={body:'#b2f2bb',w:190,h:370,legLen:70,armLen:100,hat:'party',hatColor:'#ffd43b',brows:true,shoe:'#2b8a3e'};
const TT=1250,CY=1380; // table top, characters' feet (behind the table)
function room(t){ctx.fillStyle='#fff3bf';ctx.fillRect(-500,-500,W+1000,TT+500);ctx.fillStyle='rgba(255,169,77,.25)';for(let y=-400;y<TT;y+=90)for(let x=-500;x<W+500;x+=90)ctx.beginPath(),ctx.arc(x+(y/90%2)*45,y,10,0,2*PI),ctx.fill();
 // bunting
 ctx.beginPath();ctx.moveTo(-50,300);ctx.quadraticCurveTo(540,420,1130,300);path(null,OUT,5);const cols=['#ff6b6b','#ffd43b','#69db7c','#4dabf7','#da77f2'];
 for(let i=0;i<11;i++){const x=20+i*100,y=300+Math.sin(i/10*PI)*95;ctx.beginPath();ctx.moveTo(x-34,y);ctx.lineTo(x+34,y);ctx.lineTo(x,y+70);ctx.closePath();path(cols[i%5],OUT,5)}
 balloon(120,620,140,1000,'#ff6b6b',t,1);balloon(200,560,150,1000,'#4dabf7',t,2);balloon(940,600,930,1000,'#ffd43b',t,3);balloon(860,640,920,1000,'#da77f2',t,4);
 ctx.fillStyle='#e8590c';ctx.fillRect(-500,TT,W+1000,900)}
function flame(x,y,s,t,smug){ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+Math.sin(t*20+x)*.08));ctx.beginPath();ctx.moveTo(0,-46);ctx.quadraticCurveTo(26,-10,18,8);ctx.quadraticCurveTo(0,22,-18,8);ctx.quadraticCurveTo(-26,-10,0,-46);path('#ffa94d','#e8590c',4);
 ell(0,2,9,13,'#fff3bf',null);if(smug){ell(-6,-6,3,4,OUT,null);ell(6,-6,3,4,OUT,null);ctx.beginPath();ctx.arc(0,0,6,.15*PI,.85*PI);path(null,OUT,3)}ctx.restore()}
function cake(t,frost){const x=540;rrect(x-180,TT-170,360,170,20,'#ffc9de');rrect(x-150,TT-260,300,100,18,'#f8f0fc');
 ctx.beginPath();ctx.moveTo(x-180,TT-160);for(let i=0;i<=8;i++){const xx=x-180+i*45;ctx.quadraticCurveTo(xx+22,TT-120+(i%2)*14,xx+45,TT-160)}path('#fff',OUT,5);
 for(let i=0;i<6;i++)ell(x-130+i*52,TT-215,9,9,['#ff6b6b','#4dabf7','#ffd43b'][i%3],null);
 if(frost<1){ctx.save();ctx.globalAlpha=1;ell(x,TT-262,150,20,'#fff',OUT,5);ctx.restore()}
 for(const cx of[x-60,x,x+60]){rrect(cx-9,TT-340,18,82,6,'#ffffff');for(let k=0;k<3;k++)line([cx-9,TT-330+k*25,cx+9,TT-320+k*25],'#ff6b6b',5)}
 ell(x,TT+6,230,18,'rgba(0,0,0,.15)',null)}
function table(){rrect(130,TT-20,820,40,14,'#fff');rrect(160,TT+20,760,300,10,'#ff8787');ctx.save();ctx.beginPath();ctx.rect(160,TT+20,760,300);ctx.clip();for(let x=160;x<920;x+=70){ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x,TT+20,35,300)}ctx.restore();rrect(160,TT+20,760,300,10,null)}
function bucket(){ctx.beginPath();ctx.moveTo(-50,-70);ctx.lineTo(50,-70);ctx.lineTo(38,10);ctx.lineTo(-38,10);ctx.closePath();path('#adb5bd');ell(0,-70,50,12,'#4dabf7',OUT,5);ctx.beginPath();ctx.arc(0,-70,52,PI,2*PI);path(null,OUT,5)}
function extinguisher(){rrect(-30,-120,60,140,26,'#e03131');rrect(-14,-150,28,34,6,'#343a40');ctx.beginPath();ctx.moveTo(0,-140);ctx.quadraticCurveTo(70,-170,80,-110);path(null,OUT,10);ell(-6,-80,8,30,'rgba(255,255,255,.4)',null)}
function fan(t){line([0,0,0,-80],OUT,12);ell(0,-110,60,60,'rgba(200,230,255,.6)',OUT,6);ctx.save();ctx.translate(0,-110);ctx.rotate(t*40);for(let i=0;i<3;i++){ctx.rotate(2*PI/3);ell(0,-28,14,26,'#74c0fc',OUT,4)}ctx.restore();ell(0,-110,10,10,'#343a40',null)}
function scene(t){
 const cam={x:key(t,[[0,540],[20.6,540],[21.2,320]]),y:key(t,[[0,1100],[1.2,1060,'out'],[20.6,1060],[21.2,1000]]),z:1.2*key(t,[[0,1.7],[1.2,1,'out'],[1.8,1],[2.4,1.25],[3.0,1],[13.4,1],[13.8,1.08],[16,1.08],[16.4,1],[18.0,1],[18.6,1.3,'out'],[20.6,1.15],[21.2,1.45]]),
  shake:t>6.0&&t<6.4?10:t>13.6&&t<15.8?7:t>10.8&&t<11.0?10:0};
 const lit=!((t>3.0&&t<4.0)||(t>6.3&&t<6.9)||t>13.6);
 const smug=t>10.9&&t<13.6;
 withCam(cam,t,()=>{
  room(t);
  // ---- Bobo ----
  const bp={x:270,y:CY-60,mouth:'grin',eyes:'squint',look:[1,.4],armL:-60,armR:-60,brow:'up'};
  let holdR=null;
  if(t<2.0){bp.eyes='big';bp.mouth='smile';bp.look=[1,.6]}
  else if(t<3.3){const inf=key(t,[[2.0,0],[2.5,1,'out'],[2.6,1],[2.9,0,'in']]);bp.sx=1+inf*.3;bp.sy=1+inf*.2;bp.mouth=t<2.6?'flat':'o';bp.eyes='squint';bp.look=[1,.3];bp.brow='none'}
  else if(t<5.3){bp.mouth=t<4.0?'grin':'o';bp.eyes=t<4.0?'squint':'big';bp.look=[1,.5];bp.armL=bp.armR=t<4?60:-60}
  else if(t<7.8){const inf=key(t,[[5.3,0],[5.95,1,'out'],[6.05,1],[6.4,0,'in']]);bp.sx=1+inf*.6;bp.sy=1+inf*.35;bp.mouth=t<6.0?'flat':'o';bp.eyes='squint';bp.brow='angry';if(t>6.9){bp.eyes='big';bp.mouth='frown';bp.sx=bp.sy=1}}
  else if(t<10.2){bp.armR=-10;bp.reachR=60;holdR=null;bp.mouth='grin';bp.eyes='squint';bp.brow='angry';bp.hatTilt=t>8.4&&t<9.4?.5:0;bp.noHat=t>9.4&&t<9.9;if(t>9.4){bp.mouth='frown';bp.eyes='big';bp.brow='none'}}
  else if(t<13.3){bp.look=[1,0];bp.mouth=t<10.8?'o':'frown';bp.eyes=t<10.8?'big':'squint';bp.brow='sad';if(t>10.8){bp.sy=key(t,[[10.8,.85],[11.3,1]]);bp.sx=2-bp.sy}}
  else if(t<16.2){bp.armR=0;bp.reachR=20;holdR=extinguisher;bp.mouth='grin';bp.eyes='squint';bp.brow='angry'}
  else if(t<18.3){bp.mouth='flat';bp.eyes='normal';bp.look=[0,-1];bp.brow='none'}
  else if(t<20.8){bp.mouth=t<19.2?'o':'grin';bp.eyes=t<19.2?'big':'squint';bp.look=[1,0];if(t>19.2){bp.lift=Math.abs(Math.sin(t*10))*30;bp.armL=bp.armR=60}}
  else{bp.mouth='flat';bp.eyes='squint';bp.look=[0,-1];bp.brow='none'}
  // ---- friend ----
  const fp={x:830,y:CY,mouth:'smile',eyes:'normal',look:[-1,.3],armL:-60,armR:-60};
  let holdF=null;
  const horn=()=>{ctx.save();ctx.rotate(.2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-90,-14);ctx.lineTo(-90,14);ctx.closePath();path('#da77f2');ctx.restore()};
  if(t<6.3){if(t>3.0&&t<4.0){fp.armL=fp.armR=key(t,[[3,-60],[3.15,30],[3.3,-10],[3.45,30],[3.6,-10]]);fp.mouth='grin'}holdF=horn}
  else if(t<9.6){fp.mouth='frown';fp.eyes='squint';fp.brow='angry';holdF=horn}
  else if(t<11.0){fp.armL=key(t,[[9.6,-60],[10.2,30],[10.6,60]]);fp.reachL=key(t,[[9.6,0],[10.2,40]]);holdF=null;fp.mouth='grin';fp.eyes='squint'}
  else if(t<13.3){fp.mouth='laugh';fp.eyes='squint';fp.rot=Math.sin(t*25)*5;fp.armL=fp.armR=20}
  else if(t<16.2){fp.mouth='o';fp.eyes='big';fp.armL=fp.armR=70}
  else if(t<18.2){fp.mouth='flat';fp.eyes='squint';fp.look=[-1,-.6];holdF=horn}
  else if(t<20.8){fp.armL=key(t,[[18.2,-60],[18.4,10]]);fp.reachL=0;holdF=horn;fp.mouth=t<19.2?'whistle':'grin';fp.eyes='squint';if(t>19.2){fp.lift=Math.abs(Math.sin(t*10+1))*30;fp.armR=60}}
  else{fp.mouth='flat';fp.eyes='squint';fp.look=[-1,-.6];holdF=horn}
  drawChar(BOBO,{...bp,holdR},t);
  drawChar(FRI,{...fp,holdL:holdF},t);
  table();
  if(t<16.2)cake(t,0);
  if(lit){for(const cx of[480,540,600]){const relit=t>4.0&&t<6.3?prog(t,4.0+(cx-480)/200,4.2+(cx-480)/200):t>6.9&&t<7.8?prog(t,6.9+(cx-480)/300,7.0+(cx-480)/300):1;
   const bend=t>8.1&&t<9.5?Math.sin(t*30)*.5+.6:0;ctx.save();ctx.translate(cx,TT-340);ctx.rotate(bend);flame(0,0,relit,t,smug);ctx.restore()}}
  if(t>3.0&&t<3.6||t>6.3&&t<6.8){for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=.5;const ph=(t*2+i*.3)%1;ell(480+i*60,TT-380-ph*120,14+ph*14,14+ph*14,'#ced4da',null);ctx.restore()}}
  // fan on the table
  if(t>7.8&&t<9.8){ctx.save();ctx.translate(330,TT-20);fan(t);ctx.restore();speedLines(420,TT-130,1,180,8,t,'#74c0fc')}
  if(t>9.4&&t<10.4){ctx.save();ctx.translate(key(t,[[9.4,300],[10.4,1200]]),key(t,[[9.4,960],[10.4,600]]));ctx.rotate(t*10);ctx.beginPath();ctx.moveTo(-50,0);ctx.lineTo(0,-150);ctx.lineTo(50,0);ctx.closePath();path('#f783ac');ctx.restore()}
  // wind from Bobo's mouth
  if(t>2.6&&t<3.0||t>6.0&&t<6.4)speedLines(400,1150,1,t>6?260:160,t>6?12:7,t,'#a5d8ff');
  // frosting splat on the friend
  if(t>6.3&&t<9.0){ell(820,1000,60,40,'#fff',OUT,5);ell(860,1030,26,20,'#ffc9de',OUT,4)}
  // bucket + water
  if(t>10.0&&t<10.8){ctx.save();ctx.translate(key(t,[[10,760],[10.4,700]]),key(t,[[10,1120],[10.4,960]]));ctx.rotate(key(t,[[10.3,0],[10.5,-2]]));bucket();ctx.restore()}
  if(t>10.4&&t<10.9){for(let i=0;i<14;i++){const p=prog(t,10.4,10.85);ell(700-p*(420+i*8),960+Math.sin(p*PI)*-120+i*12+p*140,22,16,'#4dabf7',OUT,4)}}
  if(t>10.8&&t<13.4){for(let i=0;i<6;i++){const ph=(t*1.6+i*.17)%1;ell(200+i*30,1080+ph*200,8,12,'#4dabf7',OUT,3)}}
  // extinguisher foam fills everything
  if(t>13.6&&t<16.6){const f=prog(t,13.6,15.2);const fade=1-prog(t,16.0,16.6);ctx.save();ctx.globalAlpha=fade;for(let i=0;i<70;i++){const r=(60+rnd(i)*120)*Math.min(1,f*2.2-rnd(i+5)*.6);if(r<=0)continue;ell(380+(rnd(i+1)-.3)*900*f,1000+(rnd(i+2)-.5)*1300*f,r,r,'#fff','#dee2e6',4)}ctx.restore()}
  // after the foam: everything white-covered
  if(t>=16.2){ctx.save();ctx.globalAlpha=.9;ell(540,TT-30,240,60,'#fff','#dee2e6',4);ell(270,1100,150,40,'#fff','#dee2e6',4);ell(830,940,110,36,'#fff','#dee2e6',4);ell(840,1150,95,40,'#fff','#dee2e6',4);ctx.restore()}
  // one candle flame survives on Bobo's hat
  const flameOn=(t>16.2&&t<18.6)||t>20.8;
  if(flameOn){const hx=270+18,hy=CY-60-55-250-150-14;flame(hx,hy,t>20.8?prog(t,20.8,21.0):prog(t,16.2,16.4),t,true)}
  if(t>18.4&&t<18.9)speedLines(560,1040,-1,200,7,t,'#da77f2');
  if(t>4.9&&t<5.4)mark(270,860,key(t,[[4.9,0],[5.05,1,'back']]),'?','#ffd23f');
  if(t>7.3&&t<7.9)mark(270,850,key(t,[[7.3,0],[7.45,1.1,'back']]),'!');
  if(t>16.8&&t<18.2)mark(820,700,key(t,[[16.8,0],[16.95,.8,'back']]),'!');
  if(t>19.2&&t<20.6){for(let i=0;i<8;i++){const ph=(t*1.2+i*.13)%1;ctx.fillStyle=['#ff6b6b','#4dabf7','#ffd43b','#69db7c'][i%4];ctx.fillRect(200+i*90+Math.sin(t*5+i)*20,600+ph*700,18,10)}}
 });
 vignette(.25);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>22.2)iris(prog(t,22.2,23.1),560,560);
}
