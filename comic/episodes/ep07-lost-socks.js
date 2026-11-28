// Episode 7: "Lost Socks" — secret world. Where do lost socks go? Inside the washing machine there's a whole sock village.
const DUR=23.6, THUMB_T=9.2;
const CUES=[[0.2,'question'],[1.4,'question'],[2.2,'creak'],[2.8,'heartbeat'],[3.5,'heartbeat'],[4.2,'whoosh'],[4.4,'slidedown'],[5.2,'thud'],[5.6,'tick'],[6.2,'tick'],
 [7.0,'boing'],[7.6,'ding'],[8.0,'crowd'],[8.1,'clap'],[9.0,'boing'],[9.6,'boing'],[10.2,'boing'],[11.6,'click'],[11.8,'alert'],[12.2,'wobble'],[12.8,'wobble'],
 [13.4,'wobble'],[14.0,'wobble'],[14.6,'wobble'],[15.6,'pop'],[15.8,'slideup'],[16.4,'thud'],[16.7,'magic'],[18.0,'tiptoe'],[19.2,'gulp'],[19.5,'pop'],
 [20.0,'alert'],[20.6,'boing'],[21.0,'door'],[21.4,'laugh']];
const MUSIC={bpm:120,duck:[[2.2,5.4,.2],[11.6,16.4,.35]]};
const MOP={body:'#ffa94d',w:230,h:230,legLen:55,armLen:85,hat:'none',cheeks:true,brows:true,shoe:'#5c3d2e'};
const FLOOR=1500,MX=620,MY=1050; // machine door centre
function laundry(t){ctx.fillStyle='#d0ebff';ctx.fillRect(-500,-500,W+1000,FLOOR+500);ctx.fillStyle='rgba(255,255,255,.5)';for(let x=-500;x<W+500;x+=70)ctx.fillRect(x,-500,34,FLOOR+500);
 rrect(60,300,300,24,8,'#a5d8ff');for(let i=0;i<4;i++){line([110+i*70,324,110+i*70,360],OUT,4);rrect(90+i*70,360,40,60+i%2*20,8,['#ff8787','#ffd43b','#69db7c','#4dabf7'][i])}
 ctx.fillStyle='#868e96';ctx.fillRect(-500,FLOOR,W+1000,800);ctx.fillStyle='#7c858e';for(let x=-500;x<W+500;x+=120)for(let y=FLOOR;y<FLOOR+800;y+=120)if((x/120+y/120)%2==0)ctx.fillRect(x,y,120,120);
 // basket
 ctx.beginPath();ctx.moveTo(120,FLOOR);ctx.lineTo(90,FLOOR-160);ctx.lineTo(330,FLOOR-160);ctx.lineTo(300,FLOOR);ctx.closePath();path('#e9c46a');for(let i=0;i<4;i++)line([110+i*10,FLOOR-120+i*30,310-i*10,FLOOR-120+i*30],'#c9a227',5)}
function machine(t,open,shake){ctx.save();ctx.translate(shake?Math.sin(t*60)*6:0,0);rrect(MX-260,620,520,880,30,'#f8f9fa');rrect(MX-260,620,520,130,30,'#e9ecef');ell(MX+170,685,26,26,'#ced4da');ell(MX+100,685,14,14,'#ff8787');rrect(MX-220,665,160,40,10,'#212529');
 ell(MX,MY,200,200,'#ced4da',OUT,10);ell(MX,MY,160,160,'#1c2a3a',OUT,8);
 // window: socks waving / laughing at the end
 if(t>21.0){for(let i=0;i<3;i++){const sx=MX-70+i*70;ctx.save();ctx.translate(sx,MY+40);ctx.rotate(Math.sin(t*20+i)*.2);sockChar(0,0,.6,['#ff6b6b','#69db7c','#ffd43b'][i],t,'laugh');ctx.restore()}}
 ctx.save();ctx.globalAlpha=.3;ell(MX-60,MY-60,50,30,'#fff',null,0,-.6);ctx.restore();
 if(open>0){ctx.save();ctx.translate(MX-200,MY);ctx.scale(Math.cos(open*PI*.8),1);ell(200,0,200,200,'rgba(200,230,255,.6)',OUT,10);ctx.restore()}
 ctx.restore()}
function sockChar(x,y,s,col,t,mood='happy',hop=0){ctx.save();ctx.translate(x,y-hop);ctx.scale(s,s);
 ctx.beginPath();ctx.moveTo(-36,-170);ctx.lineTo(36,-170);ctx.lineTo(36,-40);ctx.quadraticCurveTo(110,-40,110,0);ctx.quadraticCurveTo(110,30,20,30);ctx.lineTo(-10,30);ctx.quadraticCurveTo(-36,30,-36,0);ctx.closePath();path(col);
 ctx.save();ctx.clip();for(let i=0;i<3;i++)ctx.fillStyle='rgba(255,255,255,.5)',ctx.fillRect(-40,-150+i*36,160,14);ctx.restore();rrect(-38,-180,76,24,8,shade(col,-.2));
 const ey=-110;if(mood==='shock'){ell(-14,ey,14,16,'#fff',OUT,4);ell(14,ey,14,16,'#fff',OUT,4);ell(-14,ey,5,5,OUT,null);ell(14,ey,5,5,OUT,null);ell(0,ey+40,10,12,'#5a1022',OUT,4)}
 else{ell(-14,ey,12,14,'#fff',OUT,4);ell(14,ey,12,14,'#fff',OUT,4);ell(-12,ey+2,5,6,OUT,null);ell(16,ey+2,5,6,OUT,null);ctx.beginPath();ctx.arc(0,ey+28,mood==='laugh'?16:12,.1*PI,.9*PI);if(mood==='laugh')path('#5a1022',OUT,4);else path(null,OUT,5)}
 ctx.restore()}
function drumWorld(t){ // inside the machine: a sock village
 const g=ctx.createRadialGradient(540,900,100,540,900,1100);g.addColorStop(0,'#4dabf7');g.addColorStop(1,'#1864ab');ctx.fillStyle=g;ctx.fillRect(-600,-600,W+1200,H+1200);
 ctx.fillStyle='rgba(255,255,255,.12)';for(let r=0;r<20;r++)for(let c=0;c<14;c++){ctx.beginPath();ctx.arc(-300+c*130+(r%2)*65,-300+r*130,18,0,2*PI);ctx.fill()}
 // bubbles
 for(let i=0;i<14;i++){const by=((1900-((t*120+i*150)%2200)));ctx.save();ctx.globalAlpha=.5;ell(rnd(i)*W,by,14+rnd(i+3)*20,14+rnd(i+3)*20,'rgba(255,255,255,.3)','#fff',3);ctx.restore()}
 // sock houses (upside-down cups) + bunting of clothes pegs
 for(let i=0;i<4;i++){const hx=120+i*280;ctx.beginPath();ctx.moveTo(hx-90,1300);ctx.lineTo(hx-70,1080);ctx.lineTo(hx+70,1080);ctx.lineTo(hx+90,1300);ctx.closePath();path(['#ffe066','#ff8787','#b197fc','#63e6be'][i]);rrect(hx-24,1210,48,90,20,'#5c3d2e');ell(hx,1060,40,26,shade(['#ffe066','#ff8787','#b197fc','#63e6be'][i],-.2))}
 ctx.fillStyle='#e7f5ff';ctx.fillRect(-600,1300,W+1200,900);ctx.fillStyle='rgba(165,216,255,.6)';for(let x=-600;x<W+600;x+=100)ctx.fillRect(x,1300,50,900)}
function scene(t){
 const inside=t>=4.8&&t<15.7;
 if(!inside){
  const cam={x:key(t,[[0,500],[2.2,560],[4.2,600],[4.8,620],[15.7,540],[16.4,540],[18.8,540],[19.2,620],[21.0,620],[21.6,620]]),y:key(t,[[0,1150],[2.2,1100],[4.2,1060],[4.8,1050],[15.7,1150],[19.2,1120],[21.6,1060]]),
   z:key(t,[[0,1.3],[2.2,1.2],[4.2,1.6,'in'],[4.8,3.2,'in'],[15.7,1.5],[16.4,1.15,'out'],[19.0,1.15],[19.4,1.3],[21.0,1.3],[21.6,1.9]]),shake:t>16.4&&t<16.6?14:t>19.2&&t<19.5?10:0};
  withCam(cam,t,()=>{
   laundry(t);
   const open=key(t,[[2.0,0],[2.4,1,'out'],[4.8,1],[15.6,1],[15.7,1],[20.8,1],[21.0,0,'in']]);
   machine(t,open,false);
   const mp={x:key(t,[[0,250],[2.2,330],[3.6,380]]),y:FLOOR,mouth:'flat',eyes:'normal',look:[1,0],armL:-60,armR:40,reachR:0,brow:'sad'};
   if(t<2.2){mp.look=[Math.sin(t*3)>0?1:-1,0];mp.walk=t*1.2}
   if(t>2.2&&t<4.2){mp.look=[1,-.4];mp.eyes='big';mp.mouth='o';mp.rot=key(t,[[2.4,0],[3.6,22]]);mp.brow='up'}
   let sucked=t>4.2&&t<4.8;
   if(sucked){const p=prog(t,4.2,4.8);mp.x=380+(MX-380)*ease.in(p);mp.lift=(MY-FLOOR+120)*-ease.in(p)*-1;mp.sx=mp.sy=1-.85*p;mp.rot=p*400;mp.eyes='big';mp.mouth='wide'}
   if(t>=15.7){const fl=prog(t,15.7,16.4);mp.x=key(t,[[15.7,MX],[16.4,400,'out'],[18,400],[19.0,180,'lin'],[19.6,180],[20.6,450,'out']]);mp.lift=key(t,[[15.7,500],[16.0,640,'out'],[16.4,0,'in']]);mp.rot=t<16.4?-t*600:0;
    mp.sx=mp.sy=t<16.4?.6+.4*fl:key(t,[[16.4,.7],[16.8,1,'elastic']]);mp.eyes=t<17.6?'spiral':'squint';mp.mouth=t<17.6?'o':'grin';mp.brow='none';mp.armL=mp.armR=-60;mp.reachR=0;
    if(t>17.6&&t<19.0){mp.walk=t*1.5;mp.flip=true;mp.look=[1,0]}
    if(t>19.45)mp.noShoeR=true;if(t>19.6){mp.eyes='big';mp.mouth='frown';mp.brow='angry';mp.lift=Math.abs(Math.sin(t*10))*40;mp.flip=false;mp.look=[1,0]}
    if(t>21.0){mp.eyes='squint';mp.mouth='frown'}}
   const sockHold=()=>sockChar(0,30,.45,'#ff6b6b',t,'happy');
   if(t<4.2||t>=15.7)drawChar(MOP,{...mp,holdR:t<4.2?sockHold:null},t);
   if(sucked){ctx.save();ctx.beginPath();ctx.arc(MX,MY,160,0,2*PI);ctx.clip();drawChar(MOP,mp,t);ctx.restore()}
   // socks stuck on Mop after the wash
   if(t>16.4&&t<19.6){ctx.save();ctx.translate(mp.x-120,FLOOR-210);ctx.rotate(-.6);sockChar(0,0,.35,'#69db7c',t);ctx.restore();ctx.save();ctx.translate(mp.x+80,FLOOR-280);ctx.rotate(.5);sockChar(0,0,.35,'#b197fc',t);ctx.restore();
    for(let i=0;i<4;i++)sparkle(mp.x-100+i*70,FLOOR-330+Math.sin(t*6+i)*20,.5,t)}
   // the machine spits out ... his shoe? no: it swallows one shoe
   if(t>19.2&&t<19.6){ctx.save();ctx.translate(key(t,[[19.2,240],[19.5,MX]]),key(t,[[19.2,FLOOR-10],[19.35,FLOOR-300,'out'],[19.5,MY,'in']]));ctx.rotate(t*15);ell(0,0,26,13,'#5c3d2e',OUT,6);ctx.restore()}
   if(t<2.0)mark(260,1100,key(t%1.2,[[0,0],[.15,.9,'back']]),'?','#ffd23f');
   if(t>20.0&&t<20.6)mark(450,1110,key(t,[[20,0],[20.15,1,'back']]),'!');
  });
 }else{
  // ---- inside the drum ----
  const spin=t>12.0?(t-12)*(t-12)*1.4:0;
  const cam={x:540,y:1130,z:key(t,[[4.8,1.9],[5.4,1.3,'out'],[11.6,1.3],[12.0,1.4]]),rot:spin*57.3+(t>11.6&&t<12?Math.sin(t*60)*2:0),shake:t>5.2&&t<5.4?16:t>12?8:0};
  withCam(cam,t,()=>{
   drumWorld(t);
   const cols=['#ff6b6b','#ffd43b','#69db7c','#b197fc','#ff922b','#63e6be','#f783ac'];
   for(let i=0;i<7;i++){const x=120+i*140,y=1320+(i%2)*60;let mood='happy',hop=0;
    if(t<6.6)mood='shock';else if(t<8.0)mood='happy';else{hop=Math.abs(Math.sin(t*8+i))*50;mood='laugh'}
    if(t>11.6)mood='shock';
    if(i===3&&t>6.8&&t<8.6){continue}
    sockChar(x,y,.9,cols[i],t,mood,t<5.4?0:hop)}
   // Mop lands, small, holding the red sock
   const mp={x:540,y:1330,mouth:'o',eyes:'big',look:[0,0],armL:-60,armR:40,reachR:0,sx:.8,sy:.8};
   mp.lift=key(t,[[4.8,1300],[5.2,0,'in']]);mp.rot=t<5.2?t*500:0;
   if(t>5.2){mp.sy=key(t,[[5.2,.55],[5.6,.8,'elastic']]);mp.sx=1.6-mp.sy}
   if(t>6.6){mp.mouth='smile';mp.eyes='normal';mp.look=[-1,0]}
   if(t>8.0&&t<11.6){mp.mouth='grin';mp.eyes='squint';mp.lift=key(t,[[8.6,0],[9.0,220,'out'],[9.4,140],[9.6,260,'out'],[10.0,160],[10.2,280,'out'],[10.8,0,'bounce']]);mp.armL=mp.armR=70;mp.rot=Math.sin(t*6)*10}
   if(t>11.6){mp.mouth='wide';mp.eyes='big';mp.armL=mp.armR=70}
   drawChar({...MOP},{...mp,holdR:t<7.4?()=>sockChar(0,30,.45,'#ff6b6b',t,'happy'):null},t);
   // the matching red sock runs to its partner: they hug
   if(t>6.6&&t<11.6){const hx=key(t,[[6.6,560],[7.4,680,'out']]);sockChar(hx,1330,.9,'#b197fc',t,'happy',0);sockChar(hx+70,1330,.9,'#ff6b6b',t,'happy',0);
    if(t>7.4)heart(hx+60,1100-((t-7.4)*60)%200,.9)}
   if(t>5.6&&t<6.6)for(let i=0;i<3;i++)mark(300+i*240,1080,.5,'?','#ffd23f');
   if(t>8.0&&t<11.0){for(let i=0;i<10;i++){const ph=(t*1.1+i*.1)%1;ctx.fillStyle=cols[i%7];ctx.fillRect(100+i*95+Math.sin(t*4+i)*20,500+ph*800,18,10)}}
   if(t>11.8&&t<12.4)mark(540,1000,key(t,[[11.8,0],[11.95,1.2,'back']]),'!');
  });
  // round porthole frame
  ctx.save();ctx.fillStyle='#1c2a3a';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(W/2,H/2,Math.min(W,H)*.62,0,2*PI,true);ctx.fill();ctx.restore();
  ctx.beginPath();ctx.arc(W/2,H/2,W*.62,0,2*PI);path(null,'#ced4da',26);
 }
 vignette(.25);
 if(t<0.2){ctx.fillStyle=`rgba(255,255,255,${1-t/0.2})`;ctx.fillRect(0,0,W,H)}
 if(t>4.65&&t<4.95){ctx.fillStyle=`rgba(255,255,255,${1-Math.abs(t-4.8)/.15})`;ctx.fillRect(0,0,W,H)}
 if(t>15.55&&t<15.85){ctx.fillStyle=`rgba(255,255,255,${1-Math.abs(t-15.7)/.15})`;ctx.fillRect(0,0,W,H)}
 if(t>22.4)iris(prog(t,22.4,23.3),540,960);
}
