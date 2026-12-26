// มินิเกมของแต่ละสถานีในตึกช่าง
// แต่ละสถานี: build() สร้างโมเดล, init() เริ่มเกม, tick(dt,h) ตรรกะ, draw(dt) ขยับโมเดล, guide()/hud() ข้อความ
// h(code) = จำนวนวินาทีที่กดปุ่มค้าง (0 = ไม่ได้กด)  หน่วยภาพ 1 = 100 มม. ชิ้นงานขยาย 3 เท่า (U)
// ค่าตัดเฉือนทั้งหมดเป็นค่าประมาณเพื่อการฝึกลำดับงาน
window.makeStations=(K)=>{
const {toast,done}=K,U=.03,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const jog=(h,p,m,rate,tap)=>{const f=c=>h(c)>.22?rate:0;return f(p)-f(m)};
const btn=(k,l,c='')=>`<button data-k="${k}" class="${c}">${l}</button>`,cmd=(c,l,k='')=>`<button data-c="${c}" class="${k}">${l}</button>`;
const sel=(id,l,o,v)=>`<label class="f">${l}<select data-s="${id}">${o.map(x=>`<option value="${x[0]}"${x[0]==v?' selected':''}>${x[1]}</option>`).join('')}</select></label>`;
const G=(l,v,a,b)=>({l,v,a,b});

// ==================== 1. เลื่อยสายพาน ====================
const saw={id:'saw',n:'เลื่อยสายพาน',fl:1,x:48,z:0,sx:1.5,sz:5.6,sign:'ตัดเหล็กให้ได้ความยาว',box:[-8.4,-4,5.4,3],h:10,
 cam:{t:[1.2,7.7,0],a:.5,e:.42,r:9.5},
 build(g,B){const{box,cyl,grp,m,tex,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('saw',g);this.jaw=M('sawjaw',g,-1.5,6.95,1.6);
  this.bar=cyl(.75,8,m.steel,-4,7,0,'x',g);this.pc=cyl(.75,1,m.steel,.5,7,0,'x',g);
  const rl=tex(700,70,c=>{c.fillStyle='#ffc917';c.fillRect(0,0,700,70);c.fillStyle=c.strokeStyle='#14191d';c.font='600 26px sans-serif';c.lineWidth=2;for(let i=0;i<=120;i+=2){c.beginPath();c.moveTo(i*5.6+10,0);c.lineTo(i*5.6+10,i%10?14:28);c.stroke();if(i%20===0&&i)c.fillText(i,i*5.6-8,56)}});
  const r=add(new T.PlaneGeometry(700/5.6*U,.42),new T.MeshStandardMaterial({map:rl,roughness:.5}),350/5.6*U-10/5.6*U,6.22,1.35,g);r.rotation.x=-1.1;
  this.stop=M('sawstop',g,2,6.9,0);
  const a=this.arm=grp(0,7,-3.6,g);M('sawarm',a);this.bl=grp(0,0,3.65,a);M('sawblade',this.bl,0,0,-3.65);
  this.cool=cyl(.06,1.2,B.mat(0x7fd4f2,.1,.2),.1,7.9,-.5,'y',g)},
 init(){Object.assign(this,{L:rnd(30,50),T:pick([62,75,88]),cl:false,on:false,cw:false,pr:0,ld:0,y:1,d:0,over:0,ok:0,tt:0,pen:[],end:0})},
 panel(){return btn('KeyA','◀ ดันเหล็กเข้า','')+btn('KeyD','เลื่อนเหล็กออก ▶')+cmd('clamp','ขันปากกา')+cmd('cool','เปิดน้ำหล่อเย็น')+cmd('run','เดินใบเลื่อย','go')+btn('KeyS','▼ กดใบเลื่อยลง (S)','pri')},
 busy(){return this.on},
 cmd(c){if(this.end)return;if(c==='clamp'){if(this.on)return toast('หยุดใบเลื่อยก่อน');this.cl=!this.cl}if(c==='cool')this.cw=!this.cw;if(c==='run')this.on=!this.on},
 press(k){if(k==='KeyA'||k==='KeyD')this.shift(k==='KeyA'?-.1:.1)},
 shift(v){if(this.cl){if(Math.abs(v)>=.1)toast('คลายปากกาก่อนเลื่อนเหล็ก');return}if(this.d>0)return;this.L=clamp(this.L+v,20,115)},
 tick(dt,h){if(this.end){this.end+=dt;if(this.end>1.6)this.fin();return}
  const v=jog(h,'KeyD','KeyA',14);if(v&&!this.cl)this.shift(v*dt);
  const s=h('KeyS')>0;this.pr=clamp(this.pr+(s?55:-90)*dt,0,110);
  if(this.y>0){this.y=clamp(this.y-(s?.7:0)*dt,0,1);this.ld=0;return}
  if(!s&&this.pr<=0){this.ld=0;return}
  if(!this.on){if(s){toast('เดินใบเลื่อยก่อนกดลงบนเหล็ก',1);this.y=.2;this.pr=0}return}
  if(!this.cl){this.pen.push(['เลื่อยโดยไม่ขันปากกา',25]);toast('ชิ้นงานสะบัด! ต้องขันปากกาก่อนเลื่อย',1);this.on=false;this.y=1;this.pr=0;return}
  const ch=2*Math.sqrt(Math.max(.02,this.d*(1-this.d)));this.ld=this.pr*(.62+.45*ch);this.tt+=dt;if(this.ld>35&&this.ld<75)this.ok+=dt;
  this.over=this.ld>95?this.over+dt:0;if(this.over>.45){this.pen.push(['ฟันเลื่อยหัก กดแรงเกินไป',20]);toast('ฟันเลื่อยหัก! ผ่อนแรงกด',1);this.over=0;this.pr=0;this.y=.5}
  this.d+=this.ld/100*dt*.16;if(this.d>=1){this.d=1;this.end=.01;this.on=false}
  if(Math.random()<dt*40)K.spark(this.g,[.05,7-.7+(1-this.d)*1.4,rnd(-.4,.6)],0xd8dde2,1,1)},
 fin(){const l=this.L-1.6,e=Math.abs(l-this.T),r=this.ok/Math.max(.1,this.tt),a=Math.round(clamp(50-Math.max(0,e-.3)*20,0,50)),b=Math.round(r*35),c=this.cw?15:0;
  done(a+b+c-this.pen.reduce((s,p)=>s+p[1],0),[[`ความยาวที่ได้ ${l.toFixed(1)} มม. (ต้องการ ${this.T})`,a+'/50'],['แรงกดอยู่ในช่วงเขียว',b+'/35'],['ใช้น้ำหล่อเย็น',c+'/15'],...this.pen.map(p=>[p[0],'-'+p[1]])],'ความยาวชิ้นงาน = ระยะที่ตั้ง − คลองเลื่อย ถ้าลืมเผื่อ ชิ้นงานจะสั้นเสมอ')},
 guide(){const t=[`ตั้งระยะเหล็กเพื่อให้ได้งานยาว ${this.T} มม.`,`ใบเลื่อยกินเนื้อ (คลองเลื่อย) 1.6 มม. ต้องบวกเผื่อเอง ใช้ A/D แตะทีละ 0.1 แล้วขันปากกา`];
  if(this.d>=1)return['เหล็กขาดแล้ว','',1];if(!this.cl)return[...t,.1];if(!this.on)return['เปิดน้ำหล่อเย็น แล้วเดินใบเลื่อย','น้ำช่วยระบายความร้อนและยืดอายุฟันเลื่อย',.3];
  return['กด S ค้างเพื่อเลื่อย','คุมแรงกดให้อยู่ในช่วงเขียว กดนานเกินไปฟันหัก ใกล้ขาดให้ผ่อนมือ',.4+this.d*.6]},
 hud(){return[['ระยะตั้ง (มม.)',this.L.toFixed(1)],G('แรงที่ฟันเลื่อย',this.ld,35,75),['ตัดแล้ว',Math.round(this.d*100)+'%']]},
 snd(){return[this.on?500:0,this.on?250+this.ld*14:0]},
 draw(){const L=this.L*U,y=this.y>0?.78+this.y*1.5:.78-this.d*1.56;this.arm.rotation.x=-Math.asin(clamp((y+.0)/3.6,-.3,.8))*1;this.bar.position.x=-4;this.pc.scale.x=L;const f=this.end?Math.min(1.1,this.end*this.end*3):0;this.pc.position.set(L/2+(this.end?.12:0),7-f*.2,0);this.pc.rotation.z=-f*.12;this.stop.position.x=L+.07;this.jaw.position.z=this.cl?1.02:1.6;this.cool.visible=this.cw&&this.on;if(this.on)this.bl.position.z=3.65+Math.sin(performance.now()/20)*.03}};

// ==================== 3. เครื่องเจาะ ====================
const drill={id:'drill',n:'เครื่องเจาะ',fl:1,x:90,z:0,sx:1.2,sz:5.4,sign:'เจาะรูให้ตรงรอยตอก',box:[-2.6,-3.4,2.6,2.6],h:18.5,
 cam:{t:[0,10,.1],a:.25,e:.72,r:6},
 build(g,B){const{box,cyl,grp,m,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('drill',g);
  const q=this.q=grp(0,0,0,g);M('drillq',q);const b=this.bit=grp(0,9.8,0,q);M('drillbit',b);const w=this.w=grp(1.5,14.8,0,g);M('drillw',w);
  const v=this.v=grp(0,8.5,0,g);M('dvise',v);this.pl=box(2.8,.6,1.9,B.mat(0x9fb0bc,.55,.42),0,.95,0,v,.02);
  this.H=[[-28,14],[2,-14],[28,8]].map(p=>{const h=grp(p[0]*U,1.256,p[1]*U,v);const c=B.mat(0xffffff,0,.6);box(.5,.006,.018,c,0,0,0,h,.001);box(.018,.006,.5,c,0,0,0,h,.001);return{p,h}});
  this.holes=[0,1,2].map(()=>{const c=add(new T.CylinderGeometry(.152,.152,.012,28),m.black,0,0,0,v);const r=add(new T.TorusGeometry(.16,.012,6,28),m.steel,0,0,0,c);r.rotation.x=Math.PI/2;return c});
  this.dot=add(new T.RingGeometry(.03,.055,20),new T.MeshBasicMaterial({color:0xff2020}),0,9.765,0,g);this.dot.rotation.x=-Math.PI/2;this.dot.castShadow=false},
 init(){Object.assign(this,{px:rnd(-10,10),pz:rnd(20,26),on:false,rpm:400,dia:8,q0:0,dep:0,chip:0,ld:0,cut:[],pen:[],end:0,bad:false,cur:null,lock:false})},
 panel(){return sel('dia','ดอกสว่าน',[[8,'Ø8'],[10,'Ø10'],[12,'Ø12']],8)+sel('rpm','รอบ',[[400,'400 rpm'],[800,'800 rpm'],[1600,'1600 rpm'],[3000,'3000 rpm']],400)+cmd('run','เดิน / หยุดเครื่อง','go')+btn('KeyA','◀')+btn('KeyW','▲')+btn('KeyS','▼')+btn('KeyD','▶')+btn('Space','กดเจาะ (Space)','pri')},
 busy(){return this.on},
 cmd(c,v){if(c==='run')this.on=!this.on;else if(this.on){toast('หยุดเครื่องก่อนเปลี่ยน',1);return false}else this[c]=+v},
 press(k){const d={KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[k];if(d)this.mv(d[0]*.25,d[1]*.25)},
 mv(x,z){if(this.q0>9)return;this.px=clamp(this.px+x,-45,45);this.pz=clamp(this.pz+z,-32,32)},
 tick(dt,h){if(this.end){this.end+=dt;if(this.end>1.2)this.fin();return}
  this.mv(jog(h,'KeyD','KeyA',15)*dt,jog(h,'KeyS','KeyW',15)*dt);
  if(!h('Space'))this.lock=false;const s=h('Space')>0&&!this.lock,top=10; // q0: 0..10 ในอากาศ, 10..32 ในเนื้องาน (หนา 20)
  if(s){if(this.q0<top+this.dep-.01)this.q0=Math.min(top+this.dep,this.q0+45*dt);
   else if(!this.on){toast('เดินเครื่องก่อนกดเจาะ',1);this.q0=5}
   else{if(!this.cur)this.cur={x:-this.px,z:-this.pz};const w=(this.rpm===800?1:this.rpm===400?1.15:1.5)*(this.dia===10?1:1.05);if(this.rpm>800||this.dia!==10)this.bad=true;
    this.ld=(24+this.chip*5)*w;this.dep+=5*dt;this.chip+=5*dt;this.q0=top+this.dep;K.spark(this.g,[0,9.85,0],0xc9d2d9,Math.random()<.5?1:0,.8);
    if(this.ld>100){this.pen.push(['ดอกสว่านหัก เศษอัดแน่น',15]);toast('ดอกสว่านหัก! ยกดอกคายเศษให้บ่อยขึ้น',1);this.chip=0;this.q0=0;this.ld=0}
    if(this.dep>=22){this.cut.push({...this.cur,d:this.dia});this.cur=null;this.dep=0;this.chip=0;this.lock=true;toast(`รูที่ ${this.cut.length} ทะลุแล้ว`);if(this.cut.length===3)this.end=.01}}}
  else{this.q0=Math.max(0,this.q0-60*dt);this.ld=Math.max(0,this.ld-200*dt);if(this.q0<=top)this.chip=0}
  if(this.dep>0&&this.q0<=9&&this.cur){const o=Math.hypot(this.cur.x+this.px,this.cur.z+this.pz);if(o>.3){this.px=-this.cur.x;this.pz=-this.cur.z}}},
 fin(){let t=0;const R=this.H.map((h,i)=>{const e=Math.min(...this.cut.map(c=>Math.hypot(c.x-h.p[0],c.z-h.p[1]))),p=Math.round(clamp(25-Math.max(0,e-.6)*8,0,25));t+=p;return[`รู ${i+1} เยื้องจากรอยตอก ${e.toFixed(1)} มม.`,p+'/25']}),d=this.cut.every(c=>c.d===10)?15:0,r=this.bad?0:10;
  done(t+d+r-this.pen.reduce((s,p)=>s+p[1],0),[...R,['ใช้ดอก Ø10 ตามแบบ',d+'/15'],['รอบเหมาะกับดอก',r+'/10'],...this.pen.map(p=>[p[0],'-'+p[1]])],'ดอกไฮสปีด Ø10 เจาะเหล็กใช้ Vc ราว 25 ม./นาที จึงได้ประมาณ 800 รอบ/นาที')},
 guide(){if(!this.on)return['เลือกดอก Ø10 และตั้งรอบ แล้วเดินเครื่อง','เหล็กกับดอกไฮสปีดใช้ Vc ≈ 25: n = 1000 × 25 ÷ (π × 10)',.05];return[`เจาะรูที่ ${Math.min(3,this.cut.length+1)} จาก 3`,'เลื่อนงานด้วย W A S D ให้จุดแดงตรงกากบาท กด Space ค้างเพื่อเจาะ ปล่อยเพื่อยกดอกคายเศษก่อนโหลดแดง',(this.cut.length+this.dep/22)/3]},
 hud(){return[G('โหลดดอกสว่าน',this.ld,0,75),['ความลึก (มม.)',Math.min(20,this.dep).toFixed(1)+' / 20'],['รูที่เสร็จ',this.cut.length+' / 3']]},
 snd(){return[this.on?this.rpm:0,this.ld*22]},
 draw(dt){const y=-(this.q0-10)*U;this.q.position.y=y+.0-.04;this.w.rotation.x=this.q0*.06;if(this.on)this.bit.rotation.y-=dt*Math.min(30,this.rpm/25);const s=this.dia/10;this.bit.scale.set(s,1,s);this.v.position.set(this.px*U,8.5,this.pz*U);this.dot.visible=this.q0<9;
  this.holes.forEach((c,i)=>{const k=this.cut[i]||(i===this.cut.length&&this.dep>0?this.cur:null);c.visible=!!k;if(k)c.position.set(k.x*U,1.252,k.z*U)})}};

// ==================== 4. เครื่องกัด ====================
const PW=80,PH=50,PATH=[[20,18,60,18],[40,18,40,36]];
const pd=(x,y)=>Math.min(...PATH.map(p=>Math.hypot(x-clamp(x,Math.min(p[0],p[2]),Math.max(p[0],p[2])),y-clamp(y,Math.min(p[1],p[3]),Math.max(p[1],p[3])))));
const mill={id:'mill',n:'เครื่องกัด',fl:1,x:132,z:0,sx:2,sz:6,sign:'กัดร่องตัว T ตามแบบ',box:[-5.4,-5,5.4,2.8],h:17,
 cam:{t:[0,10.1,.1],a:.18,e:.85,r:5.6},
 build(g,B){const{box,cyl,grp,m,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('mill',g);
  const q=this.q=grp(0,0,0,g);M('millq',q);const c=this.c=grp(0,10.15,0,q);M('endmill',c);
  const t=this.t=grp(0,0,0,g);M('milltable',t);
  box(PW*U,1,PH*U,B.mat(0xaab6bf,.6,.4),0,9.32,0,t,.005);
  const geo=this.geo=new T.PlaneGeometry(PW*U,PH*U,PW,PH);geo.rotateX(-Math.PI/2);geo.setAttribute('color',new T.BufferAttribute(new Float32Array((PW+1)*(PH+1)*3),3));add(geo,new T.MeshStandardMaterial({vertexColors:true,metalness:.55,roughness:.38,side:T.DoubleSide}),0,9.98,0,t);
  const sk=B.mat(0xaab6bf,.6,.4);for(const[w,d,x,z]of[[PW*U,.02,0,PH*U/2],[PW*U,.02,0,-PH*U/2],[.02,PH*U,PW*U/2,0],[.02,PH*U,-PW*U/2,0]])box(w,.18,d,sk,x,9.89,z,t,.001);this.init()},
 init(){Object.assign(this,{X:5,Y:5,on:false,dn:0,want:0,v:0,ld:0,pen:[],end:0,H:new Uint8Array((PW+1)*(PH+1)),cov:0,ov:0,over:0,dirty:true});this.tot=0;for(let y=0;y<=PH;y++)for(let x=0;x<=PW;x++)if(pd(x,y)<=4.6)this.tot++},
 panel(){return cmd('run','เดิน / หยุดเครื่อง','go')+btn('Space','กดมีดลง / ยกมีด (Space)','pri')+btn('KeyA','◀')+btn('KeyW','▲')+btn('KeyS','▼')+btn('KeyD','▶')+cmd('send','ส่งตรวจ')},
 busy(){return this.on},
 cmd(c){if(this.end)return;if(c==='run'){this.on=!this.on;if(!this.on)this.want=0}if(c==='send'){if(this.on)return toast('หยุดเครื่องก่อนส่งตรวจ');if(this.cov<.2)return toast('ยังกัดร่องไม่ถึงไหนเลย');this.fin()}},
 press(k){if(k==='Space'){this.want=this.want?0:1;return}const d={KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[k];if(d)this.mv(d[0]*.5,d[1]*.5)},
 mv(x,y){this.X=clamp(this.X+x,-8,PW+8);this.Y=clamp(this.Y+y,-8,PH+8);if(this.dn>.5)this.eat()},
 eat(){let n=0;for(let y=Math.max(0,Math.ceil(this.Y-5));y<=Math.min(PH,this.Y+5);y++)for(let x=Math.max(0,Math.ceil(this.X-5));x<=Math.min(PW,this.X+5);x++){const i=y*(PW+1)+x;if(!this.H[i]&&Math.hypot(x-this.X,y-this.Y)<=5){if(!this.on){this.brk('กดมีดลงงานทั้งที่เครื่องไม่หมุน');return 0}this.H[i]=1;n++;const d=pd(x,y);if(d<=4.6)this.cov+=1/this.tot;else if(d>6)this.ov++;this.dirty=true}}this.eaten=(this.eaten||0)+n;return n},
 brk(t){this.pen.push([t,15]);toast('มีดกัดหัก! '+t,1);this.want=0;this.dn=0;this.v=0;this.over=0},
 tick(dt,h){this.eaten=0;const dx=jog(h,'KeyD','KeyA',1),dy=jog(h,'KeyS','KeyW',1),m=dx||dy;const fast=h('ShiftLeft')||h('ShiftRight');this.v=m?Math.min(fast?26:11,this.v+(fast?60:14)*dt):0;
  const o=this.dn;this.dn=clamp(this.dn+(this.want?1:-1)*dt*2.5,0,1);if(this.dn>.5&&o<=.5)this.eat();
  if(m){const st=Math.max(1,Math.ceil(this.v*dt/.4));for(let i=0;i<st;i++)this.mv(dx*this.v*dt/st,dy*this.v*dt/st)}
  const tl=this.eaten?this.v*7.5+12:0;this.ld+=(tl-this.ld)*Math.min(1,dt*6);this.over=this.ld>100?this.over+dt:0;if(this.over>.2)this.brk('ป้อนเร็วเกินไป');
  if(this.eaten)K.spark(this.g,[0,10,0],0xe4eaee,1,1.1)},
 fin(){const a=Math.round(clamp((this.cov-.5)/.47,0,1)*65),b=Math.round(clamp(25-this.ov*.25,0,25)),c=10-Math.min(10,this.pen.length*10);done(a+b+c-this.pen.reduce((s,p)=>s+p[1],0),[[`กัดร่องได้ ${Math.round(Math.min(1,this.cov)*100)}% ของแบบ`,a+'/65'],[`เนื้อที่กัดเกินแบบ ${this.ov} ตร.มม.`,b+'/25'],['ใช้มีดถูกวิธี',c+'/10'],...this.pen.map(p=>[p[0],'-'+p[1]])],'ช่างกัดอ่านตำแหน่งจากพิกัด X/Y แทนการเล็งด้วยตา จึงได้ร่องตรงแบบ')},
 guide(){if(!this.on)return this.cov>.9?['หยุดเครื่องแล้ว กดส่งตรวจได้เลย','',1]:['เดินเครื่อง แล้วเลื่อนมีดไปที่ X20 Y18','ยกมีดไว้ก่อนระหว่างเลื่อนตำแหน่ง',.05];if(this.cov<.6)return['กด Space ให้มีดลง แล้วกัดจาก X20 ไป X60 ที่ Y18','ร่องสีเหลืองคือแบบ มีด Ø10 กว้างเท่าร่องพอดี แตะปุ่มเบา ๆ ขยับทีละ 0.5 มม. อย่ากด Shift ขณะกัด',.1+this.cov*.8];if(this.cov<.95)return['กัดขาตัว T จาก X40 Y18 ลงไปถึง Y36','',.1+this.cov*.85];return['ยกมีด หยุดเครื่อง แล้วกดส่งตรวจ','',.97]},
 hud(){return[['X (มม.)',this.X.toFixed(1)],['Y (มม.)',this.Y.toFixed(1)],['มีด',this.dn>.5?'ลงงาน':'ยกอยู่'],G('โหลดมีด',this.ld,0,95),['ตามแบบ',Math.round(Math.min(1,this.cov)*100)+'%']]},
 snd(){return[this.on?1400:0,this.ld*28]},
 draw(dt){this.t.position.set(-(this.X-PW/2)*U,0,-(this.Y-PH/2)*U);this.q.position.y=.3-this.dn*.62;if(this.on)this.c.rotation.y-=dt*26;
  if(this.dirty){this.dirty=false;const p=this.geo.attributes.position,c=this.geo.attributes.color;for(let i=0;i<p.count;i++){const x=i%(PW+1),y=i/(PW+1)|0,k=this.H[i],d=pd(x,y);p.setY(i,k?-.15:0);const C=k?[.86,.9,.93]:d<=5?[.95,.6,.03]:[.36,.43,.48];c.setXYZ(i,...C)}p.needsUpdate=c.needsUpdate=true;this.geo.computeVertexNormals()}}};

// ==================== 5. ต๊าปเกลียวมือ ====================
const tap={id:'tap',n:'โต๊ะต๊าปเกลียว',fl:2,x:422,z:0,sx:0,sz:5.6,sign:'ต๊าปเกลียว M10 × 1.5',box:[-5.4,-2.6,5.4,2.6],h:8,
 cam:{t:[0,10.2,0],a:.45,e:.45,r:7},
 build(g,B){const{box,cyl,grp,m}=B,w=B.mat(0xb98a58,0,.6);const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('tapbench',g);this.pl=box(2,.7,.66,B.mat(0x9fb0bc,.55,.4),0,9.55,0,g,.02);
  const t=this.t=grp(0,9.9,0,g);M('tapw',t);
  const o=this.o=grp(3.2,7.95,.8,g);M('oilcan',o)},
 init(){Object.assign(this,{hole:0,a:0,mx:0,chip:0,oil:0,used:0,tq:0,red:0,pen:[],end:0,back:0,tilt:0})},
 panel(){return sel('hole','รูเจาะนำ',[[0,'เลือก…'],[8,'Ø8.0'],[8.5,'Ø8.5'],[9,'Ø9.0'],[10,'Ø10.0']],0)+btn('KeyO','หยอดน้ำมัน (O)')+btn('KeyA','↺ หมุนกลับ (A)')+btn('KeyD','↻ หมุนเข้า (D)','pri')},
 cmd(c,v){if(this.mx>.2){toast('ต๊าปไปแล้ว เปลี่ยนรูไม่ได้');return false}this.hole=+v},
 press(k){if(k==='KeyO'){this.oil=1;this.used++}if(k==='KeyD'&&!this.hole)toast('เลือกขนาดรูเจาะนำก่อน')},
 tick(dt,h){if(this.end){this.end+=dt;if(this.end>1)this.fin();return}this.oil=Math.max(0,this.oil-dt*.045);
  if(h('KeyD')&&this.hole){const n=this.a+dt*.75;if(n>this.mx){const k=this.hole===8?1.7:this.hole===8.5?1:.5;this.chip+=(n-this.mx);this.mx=n;const t=(24+this.chip*42+(1-this.oil)*22)*k;this.tq+=(t-this.tq)*Math.min(1,dt*8)}else this.tq+=(12-this.tq)*Math.min(1,dt*8);this.a=n;this.back=0;
   if(this.tq>80)this.red+=dt;if(this.tq>100){this.pen.push(['ดอกต๊าปหัก',25]);toast('ดอกต๊าปหักคารู! หมุนกลับหักเศษให้บ่อยขึ้น',1);this.chip=0;this.tq=0;this.a=Math.max(0,this.a-1)}
   if(this.mx>=8)this.end=.01}
  else if(h('KeyA')){const d=dt*.9;if(this.a>0){this.a=Math.max(0,this.a-d);this.back+=d;if(this.back>.35)this.chip=Math.max(0,this.chip-dt*5)}this.tq+=(18-this.tq)*Math.min(1,dt*8)}
  else this.tq+=(0-this.tq)*Math.min(1,dt*6)},
 fin(){const a=this.hole===8.5?40:this.hole===8?15:0,b=this.used?15:0,c=Math.round(clamp(45-this.red*12,0,45));done(a+b+c-this.pen.reduce((s,p)=>s+p[1],0),[['รูเจาะนำ (ที่ถูกคือ Ø8.5)',a+'/40'],['หล่อลื่นด้วยน้ำมัน',b+'/15'],['คุมแรงบิด',c+'/45'],...this.pen.map(p=>[p[0],'-'+p[1]])],'รูเจาะนำ ≈ ขนาดเกลียว − ระยะพิตช์ เช่น M10 × 1.5 → 10 − 1.5 = 8.5 มม.')},
 guide(){if(!this.hole)return['เลือกขนาดรูเจาะนำสำหรับ M10 × 1.5','ขนาดรู = ขนาดเกลียว − ระยะพิตช์',0];return['หมุนเข้า 1 รอบ แล้วหมุนกลับครึ่งรอบ','กด D หมุนเข้า เมื่อแรงบิดใกล้แดงให้กด A หมุนกลับเพื่อหักเศษ และหยอดน้ำมันเป็นระยะ',this.mx/8]},
 hud(){return[G('แรงบิด',this.tq,0,80),G('น้ำมัน',this.oil*100,30,100),['เกลียวที่ได้',Math.min(8,this.mx).toFixed(1)+' / 8 รอบ']]},
 snd(){return[0,this.tq>20?this.tq*7:0]},
 draw(){this.t.rotation.y=-this.a*Math.PI*2;this.t.position.y=10.25-this.a*.075}};

// ==================== 6. เครื่องเจียระไน ====================
const grind={id:'grind',n:'เครื่องเจียระไน',fl:2,x:464,z:0,sx:1.6,sz:5.4,sign:'ลับมีดกลึง มุมหลบ 8°',box:[-3.4,-2,3.4,2.2],h:13,
 cam:{t:[1.6,10,.9],a:-.75,e:.35,r:6.2},
 build(g,B){const{box,cyl,grp,m,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('grinder',g);
  this.wh=[-1.7,1.7].map(x=>{const w=grp(x,10,0,g);M('gwheel',w);return w});
  this.rest=grp(1.7,0,0,g);M('grest',this.rest);
  const t=this.tl=grp(1.7,9.98,1.2,g);this.tip=box(.32,.26,.5,new T.MeshStandardMaterial({color:0xc4ccd2,metalness:.9,roughness:.25}),0,.13,.25,t,.02);box(.32,.26,2.4,m.black,0,.13,1.7,t,.03);
  },
 init(){Object.assign(this,{gap:9,on:false,ang:2,gx:0,gz:0,heat:0,bins:[0,0,0,0,0],err:0,et:0,burn:0,dip:0,pen:[],end:0,dr:0,dt2:0})},
 panel(){return cmd('run','เดิน / หยุดเครื่อง','go')+btn('KeyA','◀ (A)')+btn('KeyD','▶ (D)')+btn('KeyW','มุม + (W)')+btn('KeyS','มุม − (S)')+btn('KeyE','จุ่มน้ำ (E)')+btn('Space','ดันเข้าหาหิน (Space)','pri')},
 busy(){return this.on&&!this.end},
 cmd(c){if(c==='run'){this.on=!this.on;if(this.on&&this.gap>3)this.pen.push(['ช่องแท่นรองกว้างเกิน 3 มม.',15]),toast('อันตราย! ช่องแท่นรองกว้างเกิน มีดถูกดึงเข้าไปได้ หยุดเครื่องแล้วปรับก่อน',1),this.on=false}},
 press(k){if(!this.on&&(k==='KeyA'||k==='KeyD'))this.gap=clamp(this.gap+(k==='KeyA'?-.2:.2),1,12);if(k==='KeyE'&&this.dip<=0){this.dip=.8;}if(this.on&&(k==='KeyW'||k==='KeyS'))this.ang+=k==='KeyW'?.2:-.2},
 tick(dt,h){if(this.end){this.end+=dt;if(this.end>1)this.fin();return}
  if(!this.on){const v=jog(h,'KeyD','KeyA',5);if(v)this.gap=clamp(this.gap+v*dt,1,12)}else{this.gx=clamp(this.gx+((h('KeyD')?1:0)-(h('KeyA')?1:0))*26*dt,-20,20);this.ang=clamp(this.ang+jog(h,'KeyW','KeyS',4)*dt,-5,20)}
  if(this.dip>0){this.dip-=dt;this.heat=Math.max(0,this.heat-110*dt)}
  const c=h('Space')&&this.on&&this.dip<=0;this.gz=clamp(this.gz+(c?5:-5)*dt,0,1);this.heat=Math.max(0,this.heat-7*dt);
  if(this.gz>=1){this.heat+=27*dt;this.dt2-=dt;if(this.dt2<0){this.dt2=.8;this.dr=rnd(-1.6,1.6)}this.ang+=this.dr*dt;const e=Math.abs(this.ang-8);this.err+=e*dt;this.et+=dt;const b=clamp((this.gx+20)/8|0,0,4);if(e<4)this.bins[b]=Math.min(100,this.bins[b]+62*dt);
   K.spark(this.g,[1.7+this.gx*.01,10.02,1.15],0xffb13a,Math.random()<.8?2:1,3.2,-1);if(this.heat>100){this.burn++;this.heat=55;toast('คมมีดไหม้เป็นสีน้ำเงิน! จุ่มน้ำให้บ่อยขึ้น',1)}
   if(this.bins.every(b=>b>=100)){this.end=.01;this.on=false}}},
 fin(){const e=this.err/Math.max(.1,this.et),a=Math.round(clamp(60-Math.max(0,e-.6)*16,0,60)),b=Math.max(0,40-this.burn*20);done(a+b-this.pen.reduce((s,p)=>s+p[1],0),[[`มุมคลาดเคลื่อนเฉลี่ย ${e.toFixed(1)}°`,a+'/60'],[`คมไม่ไหม้ (ไหม้ ${this.burn} ครั้ง)`,b+'/40'],...this.pen.map(p=>[p[0],'-'+p[1]])],'ส่ายมีดไปมาให้หินสึกเท่ากัน และจุ่มน้ำบ่อย ๆ เมื่อลับมีดไฮสปีด')},
 guide(){if(!this.on)return this.gap>3?['ปรับช่องแท่นรองให้ไม่เกิน 3 มม.','กด A ให้แท่นเข้าใกล้หิน ช่องกว้างทำให้ชิ้นงานถูกดึงเข้าไปได้',.05]:['เดินเครื่อง','ยืนเยื้องด้านข้าง อย่ายืนตรงแนวหินตอนเริ่มหมุน',.1];return['ลับให้ครบทั้ง 5 ช่อง ที่มุม 8°','Space ดันเข้าหาหิน, A/D ส่ายซ้ายขวา, W/S แก้มุม, E จุ่มน้ำก่อนร้อนแดง',.1+this.bins.reduce((a,b)=>a+b,0)/500*.9]},
 hud(){return[['ช่องแท่นรอง (มม.)',this.gap.toFixed(1)],G(`มุม ${this.ang.toFixed(1)}°`,clamp(this.ang*5,0,100),35,45),G('ความร้อน',this.heat,0,75),['ลับแล้ว',this.bins.map(b=>b>=100?'●':b>30?'◐':'○').join('')]]},
 snd(){return[this.on?2200:0,this.gz>=1?900:0]},
 draw(dt){this.wh.forEach(w=>this.on&&(w.rotation.x+=dt*24));this.rest.position.z=1.17+this.gap*U*.8;const d=this.dip>0?Math.sin(clamp(this.dip/.8,0,1)*Math.PI):0;this.tl.position.set(1.7+this.gx*.012+d*1.4,9.98+d*.4,1.55-this.gz*.36+d*.1+Math.max(0,this.gap-3)*.03);this.tl.rotation.x=-this.ang*.03+d*.5;const q=this.heat/100;this.tip.material.emissive.setRGB(q*q*.9,q*q*.18,0)}};

// ==================== 7. เชื่อมไฟฟ้า ====================
const weld={id:'weld',n:'ห้องเชื่อม',fl:2,x:506,z:0,sx:0,sz:5.4,sign:'เชื่อมต่อชน ยาว 120 มม.',box:[-5,-2.6,5,2.4],h:8.5,
 cam:{t:[0,8.6,.1],a:.12,e:.55,r:6.4},
 build(g,B){const{box,cyl,grp,m,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('weld',g);for(const x of[-10.5,10.5])M('curtain',g,x);
  const pm=B.mat(0x7d8a94,.6,.5);box(4.2,.24,1.3,pm,0,7.97,-.67,g,.03);box(4.2,.24,1.3,pm,0,7.97,.67,g,.03);
  this.N=130;this.b=new T.InstancedMesh(new T.SphereGeometry(.13,12,8),new T.MeshStandardMaterial({color:0xffffff,metalness:.6,roughness:.4}),this.N);this.b.frustumCulled=false;g.add(this.b);
  const t=this.tc=grp(0,8.1,0,g);const r=this.rod=grp(0,0,0,t);M('rod',r);r.rotation.set(.35,0,.3);
  this.glow=add(new T.SphereGeometry(.14,16,12),new T.MeshBasicMaterial({color:0xf4fbff,toneMapped:false}),0,0,0,t);this.glow.castShadow=false;this.lt=new T.PointLight(0xbfe0ff,0,14,1.6);this.lt.position.set(0,.5,.2);t.add(this.lt);this.o=new T.Object3D();this.co=new T.Color();this.init()},
 init(){Object.assign(this,{px:0,ah:9,v:0,arc:false,amp:70,S:[],still:0,pen:[],end:0,cx:0,seen:-1})},
 panel(){return sel('amp','กระแส',[[70,'70 A'],[110,'110 A'],[170,'170 A']],70)+btn('Space','จุดอาร์ก (Space)','go')+btn('KeyW','▲ ยก (W)')+btn('KeyS','▼ ลด (S)')+btn('KeyD','เดินแนวเชื่อม ▶ (D)','pri')},
 busy(){return this.arc},
 cmd(c,v){if(this.arc){toast('ดับอาร์กก่อนปรับกระแส',1);return false}this.amp=+v},
 press(k){if(k==='KeyW'||k==='KeyS')this.ah=clamp(this.ah+(k==='KeyW'?.2:-.2),0,14);if(k==='Space'){if(this.arc)this.arc=false;else if(this.ah>5.5)toast('ลวดอยู่สูงเกินไป ลดลงให้เหลือราว 3 มม. แล้วจุดใหม่');else this.arc=true}},
 tick(dt,h){if(this.end){this.end+=dt;if(this.end>1.4)this.fin();return}
  this.ah=clamp(this.ah+jog(h,'KeyW','KeyS',6)*dt,0,14);this.v=clamp(this.v+(h('KeyD')?7:-10)*dt,0,8.5);
  if(!this.arc){if(!this.S.length)this.v=0;else if(this.v)this.v=0;return}
  this.ah+=1.25*dt; // ลวดละลายสั้นลง ช่องอาร์กจึงห่างขึ้นเรื่อย ๆ
  if(this.ah<.5){this.pen.push(['ลวดติดชิ้นงาน',5]);toast('ลวดติด! ยกลวดขึ้นแล้วจุดใหม่',1);this.arc=false;this.ah=6;return}
  if(this.ah>7.5){toast('อาร์กดับ ลวดห่างเกินไป');this.arc=false;return}
  this.px+=this.v*dt;this.still=this.v<1?this.still+dt:0;if(this.still>2.2){this.pen.push(['หยุดนิ่งจนชิ้นงานทะลุ',10]);toast('ร้อนจนทะลุ! ต้องเดินแนวต่อเนื่อง',1);this.still=0}
  while(this.S.length<this.px&&this.S.length<120)this.S.push({v:this.v,h:this.ah,ok:this.v>=2.8&&this.v<=5.8&&this.ah>=1.5&&this.ah<=4.5});
  K.spark(this.g,[(this.px-60)*U,8.15,0],0xffd9a0,Math.random()<.5?1:0,2.2);if(this.px>=120){this.end=.01;this.arc=false}},
 fin(){const p=this.S.filter(s=>s.ok).length/120,a=Math.round(p*80),b=this.amp===110?20:0;done(a+b-this.pen.reduce((s,q)=>s+q[1],0),[[`แนวเชื่อมสม่ำเสมอ ${Math.round(p*100)}%`,a+'/80'],['กระแสเหมาะกับลวด 3.2 มม.',b+'/20'],...this.pen.map(q=>[q[0],'-'+q[1]])],'เดินเร็วไปแนวจะบางและซึมน้อย เดินช้าไปแนวจะพอกและเสี่ยงทะลุ ระยะอาร์กที่ดีใกล้เคียงกับขนาดลวด')},
 guide(){if(!this.S.length&&!this.arc)return this.amp!==110?['ตั้งกระแสให้เหมาะกับลวด 3.2 มม.','ลวด 3.2 มม. ใช้ประมาณ 90–130 A',0]:['ลดลวดให้ห่างราว 3 มม. แล้วกด Space จุดอาร์ก','หน้ากากเชื่อมจะปรับมืดเองเมื่ออาร์กติด',.05];return['เดินแนวเชื่อมให้สม่ำเสมอ','แตะ D เป็นจังหวะคุมความเร็ว และกด S เรื่อย ๆ เพราะลวดสั้นลงตลอด',this.px/120]},
 hud(){return[G(`ระยะอาร์ก ${this.ah.toFixed(1)} มม.`,this.ah*10,15,45),G('ความเร็วเดิน',this.v/8.5*100,33,68),['แนวเชื่อม',Math.min(120,this.px).toFixed(0)+' / 120 มม.']]},
 snd(){return[this.arc?90:0,this.arc?800:0]},
 draw(){const p=(this.px-60)*U;this.tc.position.set(p,8.1+this.ah*.022,0);this.glow.visible=this.arc;this.glow.scale.setScalar(.8+Math.random()*.6);this.lt.intensity=this.arc?40+Math.random()*30:0;K.dark(this.arc);
  if(this.seen!==this.S.length||this.arc||this.end){this.seen=this.S.length;for(let i=0;i<this.N;i++){const s=this.S[i],k=s?clamp(4.3/Math.max(.8,s.v),.55,1.7)*(this.amp===70?.8:1):0;this.o.position.set((i-60)*U,8.09,s&&s.h>4.5?Math.sin(i*3)*.03:0);this.o.scale.set(.6*Math.min(1,k),k*.45,k);this.o.updateMatrix();this.b.setMatrixAt(i,this.o.matrix);const f=clamp(1-(this.S.length-i)/22,0,1)*(this.arc?1:.3);this.co.setRGB(.42+f*2.4,.44+f*.6,.47-f*.2);this.b.setColorAt(i,this.co)}this.b.instanceMatrix.needsUpdate=true;this.b.instanceColor.needsUpdate=true}},
 close(){K.dark(false)}};

// ==================== 8. ห้องวัดละเอียด ====================
const line=(x,y,X,Y,w=1.6)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="#14191d" stroke-width="${w}"/>`,txt=(x,y,s,z=17,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" fill="#14191d" font-weight="600">${s}</text>`;
const vern=(v,show)=>{const P=20,mm=Math.floor(v+1e-6),k=Math.round((v-mm)/.05),s0=mm-3,X=n=>30+(n-s0)*P;let s=`<rect width="640" height="230" fill="#fff"/><rect x="0" y="20" width="640" height="90" fill="#dfe5e9"/>`;
 for(let i=Math.max(0,s0);i<s0+31;i++){s+=line(X(i),110,X(i),i%10?i%5?88:80:70);if(i%10===0)s+=txt(X(i),60,i/10,24)}s+=`<rect x="${X(v)-14}" y="110" width="410" height="84" fill="#c3ccd3"/>`;
 for(let i=0;i<=20;i++){const x=X(v)+i*.95*P;s+=line(x,110,x,i%2?128:138);if(i%2===0)s+=txt(x,158,i/2,17)}if(show){const x=X(v)+k*.95*P;s+=`<path d="M${x} 66V146" stroke="#dc2f2f" stroke-width="3.5"/>`}
 return s+txt(12,44,'ซม.',15,'start')+txt(X(v)+395*.98,184,'1/20 มม.',14,'end')};
const mic=(v)=>{const P=26,E=70+v*P,hf=Math.floor(v/.5+1e-6),t=Math.round((v-hf*.5)*100),Y=115;let s=`<rect width="640" height="230" fill="#fff"/><rect x="40" y="72" width="${E-40}" height="86" fill="#dfe5e9"/>`+line(70,Y,E,Y,2.2);
 for(let i=0;i<=v+1e-6;i++){s+=line(70+i*P,Y,70+i*P,i%5?100:94);if(i%5===0)s+=txt(70+i*P,88,i,17);if(i+.5<=v+1e-6)s+=line(70+(i+.5)*P,Y,70+(i+.5)*P,130)}
 s+=`<path d="M${E} 48L${E+34} 26H620V204H${E+34}L${E} 182Z" fill="#b3bec6" stroke="#14191d" stroke-width="1.6"/>`;for(let d=-6;d<=6;d++){const n=((t+d)%50+50)%50,y=Y-d*10.5;if(y<52||y>178)continue;s+=line(E,y,E+(n%5?20:34),y,n%5?1.3:2);if(n%5===0)s+=txt(E+42,y+6,n,17,'start')}return s};
const meas={id:'meas',n:'ห้องวัดละเอียด',fl:2,x:548,z:0,sx:0,sz:5.4,sign:'อ่านเวอร์เนียร์และไมโครมิเตอร์',box:[-5,-2.6,5,2.4],h:9,noppe:true,
 cam:{t:[0,9.6,.2],a:.3,e:.5,r:11},
 build(g,B){const{box,cyl,m,add,T}=B;MDL.put('m1','measure',g)},
 init(){this.i=0;this.right=0;this.ans=null;this.end=0;this.Q=[0,1,2,3,4,5].map(i=>{const m=i>3,v=m?Math.round(rnd(2,14)*100)/100:Math.round(rnd(4,68)*20)/20,st=m?.01:.05,c=new Set([v]);for(const d of[m?.5:.5,st*pick([-2,-1,1,2]),m?-.5:-1,st*5,1])if(c.size<4&&v+d>0)c.add(Math.round((v+d)*100)/100);return{m,v,c:[...c].sort((a,b)=>a-b)}});this.show()},
 show(){const q=this.Q[this.i],a=this.ans;K.board(`<svg viewBox="0 0 640 ${230}" role="img" aria-label="สเกล${q.m?'ไมโครมิเตอร์':'เวอร์เนียร์คาลิปเปอร์'}">${q.m?mic(q.v):vern(q.v,a!==null)}</svg><p>${a===null?(q.m?'ไมโครมิเตอร์ 0.01 มม.: อ่านปลอกหลัก (ช่องละ 0.5) บวกเลขบนปลอกหมุน':'เวอร์เนียร์ 0.05 มม.: อ่านมิลลิเมตรทางซ้ายของเลข 0 บวกขีดที่ตรงกันพอดี (ตัวเลขบนสเกลหลักเป็นเซนติเมตร)'):(a===q.v?'ถูกต้อง ':'ยังไม่ถูก ')+`ค่าที่อ่านได้คือ ${q.v.toFixed(2)} มม.`}</p><div class="btns">${a===null?q.c.map((c,i)=>`<button data-c="a${i}">${c.toFixed(2)} มม.</button>`).join(''):'<button class="pri" data-c="next">'+(this.i<5?'ข้อต่อไป':'ดูผล')+'</button>'}</div>`)},
 panel(){return'<span class="f">เลือกคำตอบด้วยเมาส์ หรือกดเลข 1–4 แล้วกด Space ไปข้อต่อไป</span>'},
 cmd(c){if(c==='next'&&this.ans!==null){this.ans=null;if(++this.i>5)return this.fin();this.show()}else if(c[0]==='a'&&this.ans===null){const q=this.Q[this.i];this.ans=q.c[+c[1]];if(this.ans===undefined){this.ans=null;return}if(this.ans===q.v)this.right++;this.show()}},
 press(k){const n=/^Digit([1-4])$/.exec(k);if(n)this.cmd('a'+(n[1]-1));if(k==='Space')this.cmd('next')},
 tick(){},draw(){},
 fin(){K.board('');done(Math.round(this.right/6*100),[['อ่านค่าถูก',this.right+' / 6 ข้อ']],'อ่านซ้ำสองครั้งเสมอ และเช็กศูนย์ของเครื่องมือก่อนวัดทุกครั้ง')},
 guide(){return[`ข้อ ${Math.min(6,this.i+1)} จาก 6: อ่านค่าจากสเกล`,'ถูก 4 ข้อขึ้นไปถือว่าผ่าน',Math.min(1,this.i/6)]},
 hud(){return[['ตอบถูก',this.right+' / 6']]},snd(){return[0,0]},close(){K.board('')}};

// ==================== 9. ฝึกใช้ไมโครมิเตอร์ ====================
const V=.1; // ขยาย 10 เท่าจากจริง: 1 มม. = 0.1 หน่วย
const mic9={id:'mic',n:'โต๊ะไมโครมิเตอร์',fl:2,x:590,z:0,sx:0,sz:5.4,sign:'หมุนวัดจริงและหักค่าศูนย์',box:[-5,-2.6,5,2.4],h:9,noppe:true,
 cam:{t:[.7,8.9,.4],a:.12,e:.3,r:7.4},
 build(g,B){const{box,cyl,grp,m,add,T}=B;const M=(k,p,x,y,z)=>MDL.put('m1',k,p,x,y,z);M('micb',g);const y=10;
  const s=this.sp=grp(0,y,0,g);cyl(.16,2.2,m.steel,1.1,0,0,'x',s).name='s';const th=this.th=grp(2.35,0,0,s);M('micth',th);this.rt=M('micrt',th,1.55);
  this.pt=cyl(1,.7,m.gold,0,y,0,'z',g);},
 init(){Object.assign(this,{pos:6,z0:pick([-.03,-.02,.02,.03]),i:0,ck:0,ct:0,sq:false,pen:[],pts:0,R:[],seen:null,out:0});const S=new Set();while(S.size<3)S.add(Math.round(rnd(3,11)*100)/100);this.D=[0,...S];this.bd()},
 bd(){K.board(`<svg viewBox="0 18 640 194" role="img" aria-label="สเกลไมโครมิเตอร์" id="micv"></svg><p>${this.i?`ชิ้นที่ ${this.i}: ขนาดจริง = ค่าที่อ่าน − ค่าศูนย์`:'ปิดปากวัดให้ชนกัน แล้วอ่านค่าศูนย์ (อาจเป็นลบ)'}</p><div class="btns"><input id="mici" type="text" inputmode="text" autocomplete="off" placeholder="เช่น 7.42" aria-label="ค่าที่อ่านได้เป็นมิลลิเมตร"><button class="pri" data-c="ok">ส่งค่า</button></div>`,'side');this.seen=null},
 panel(){return btn('KeyD','หมุนปิด (D)')+btn('KeyA','หมุนเปิด (A)')+btn('Space','หมุนแรตเชต (Space)','pri')},
 press(k){if(k==='KeyA')this.turn(.01);if(k==='KeyD')this.turn(-.01)},
 turn(v){const d=this.D[this.i];const n=this.pos+v;if(v<0&&n<d-.001){this.pos=Math.max(d-.04,n);if(this.pos<d-.012&&!this.sq){this.sq=true;this.ck=0;if(!this.pen.length){this.pen.push(['บีบด้วยปลอกหมุนแรงเกิน',10])}toast('แรงบีบมากไป ค่าจะอ่านได้น้อยกว่าจริง หมุนเปิดแล้วใช้แรตเชต',1)}return}this.pos=Math.min(13.5,n);if(this.pos>d+.02){this.sq=false;this.ck=0}},
 tick(dt,h){const v=jog(h,'KeyA','KeyD',1.6);if(v)this.turn(v*dt);if(h('Space')){const d=this.D[this.i];if(this.pos<d-.005){toast('คลายปลอกหมุนก่อน แล้วค่อยใช้แรตเชต')}else if(this.pos>d){this.pos=Math.max(d,this.pos-.9*dt);this.ck=0}else{this.pos=d;this.ct+=dt;if(this.ct>.28){this.ct=0;this.ck++}}}},
 cmd(c){if(c!=='ok')return;const e=document.getElementById('mici'),v=parseFloat((e.value||'').replace(',','.').replace('−','-'));if(isNaN(v))return toast('พิมพ์ค่าที่อ่านได้ก่อน');if(this.ck<3)return toast('หมุนแรตเชตให้คลิกอย่างน้อย 3 ครั้งก่อนอ่านค่า');e.blur();
  const d=this.D[this.i],t=this.i?d:this.z0,er=Math.abs(v-t),max=this.i?25:15,raw=this.i&&Math.abs(v-(d+this.z0))<.004,p=er<.004?max:raw?10:er<.0149?Math.round(max/2):0;this.pts+=p;
  this.R.push([this.i?`ชิ้นที่ ${this.i}: ตอบ ${v.toFixed(2)} (จริง ${t.toFixed(2)})`:`ค่าศูนย์: ตอบ ${v.toFixed(2)} (จริง ${t.toFixed(2)})`,p+'/'+max]);
  toast(p===max?'ถูกต้อง':raw?`ลืมหักค่าศูนย์ ขนาดจริงคือ ${t.toFixed(2)}`:`ค่าที่ถูกคือ ${t.toFixed(2)}`,p!==max);
  if(++this.i>3){this.i=3;K.board('');done(this.pts+10-this.pen.reduce((s,q)=>s+q[1],0),[...this.R,['ใช้แรตเชตทุกครั้ง',(this.pen.length?0:10)+'/10']],'เช็กค่าศูนย์ก่อนวัดทุกครั้ง: ขนาดจริง = ค่าที่อ่านได้ − ค่าศูนย์');this.pen=[];return}this.pos=Math.max(this.pos,Math.min(13.5,this.D[this.i]+rnd(1,2)));this.ck=0;this.sq=false;this.bd()},
 guide(){return this.i?[`วัดชิ้นงานที่ ${this.i} จาก 3`,`ค่าศูนย์ที่อ่านไว้ให้นำมาหักเสมอ หมุน D ให้ใกล้ แล้วใช้ Space จนคลิก 3 ครั้ง`,this.i/4]:['เช็กค่าศูนย์ก่อนวัด','กด D ปิดปากวัดให้ใกล้ชนกัน แล้วกด Space ค้างจนแรตเชตคลิก 3 ครั้ง อ่านค่าแล้วพิมพ์ส่ง',0]},
 hud(){return[['แรตเชตคลิก',Math.min(3,this.ck)+' / 3'],['ช่องปากวัด',this.pos<=this.D[this.i]+.001?'สัมผัสแล้ว':'ยังไม่สัมผัส']]},
 snd(){return[0,this.ck&&this.ct<.04?5000:0]},
 draw(){const p=Math.round((this.pos+this.z0)*100)/100;if(this.seen!==p){const e=document.getElementById('micv');if(e){e.innerHTML=mic(p);this.seen=p}}const d=this.D[this.i];this.sp.position.x=-1.1+this.pos*V;this.sp.children[0].position.x=1.1;this.th.rotation.x=this.pos*Math.PI*4;this.rt.rotation.x=this.ck;this.pt.visible=d>0;this.pt.scale.set(d*V/2,d*V/2,1);this.pt.position.x=-1.1+d*V/2},
 close(){K.board('')}};

// ==================== 10. ชอปต่อไฟฟ้า ====================
// ปลายสาย: L,N,G = แหล่งจ่าย  si,so = สวิตช์เข้า/ออก  l* = หลอด  o* = เต้ารับ
const TM={L:[-3.3,13.1,'L'],N:[-3.3,10.9,'N'],G:[-3.3,9,'G'],si:[-.55,9.7,'เข้า'],so:[.55,9.7,'ออก'],lL:[-.75,12.75,'L'],lN:[0,12.75,'N'],lG:[.75,12.75,'G'],oL:[2.6,9.7,'L'],oN:[3.3,9.7,'N'],oG:[4,9.7,'G']};
const NEED=[['L','si','น้ำตาล: เบรกเกอร์ (L) → สวิตช์ช่องเข้า'],['so','lL','น้ำตาล: สวิตช์ช่องออก → หลอดไฟ (L)'],['N','lN','ฟ้า: บัสบาร์ N → หลอดไฟ (N)'],['G','lG','เขียวแถบเหลือง: บัสบาร์ G → หลอดไฟ (G)'],['L','oL','น้ำตาล: เบรกเกอร์ (L) → เต้ารับ (L)'],['N','oN','ฟ้า: บัสบาร์ N → เต้ารับ (N)'],['G','oG','เขียวแถบเหลือง: บัสบาร์ G → เต้ารับ (G)']];
const CN={b:'น้ำตาล (L)',n:'ฟ้า (N)',g:'เขียวเหลือง (G)'},CC={b:0x7a4422,n:0x2f8fd8,g:0x3aa648};
const tag=(B,t,w,h,x,y,z,p,bg='#fff',fg='#14191d')=>{const q=B.add(new B.T.PlaneGeometry(w,h),new B.T.MeshStandardMaterial({roughness:.7,map:B.tex(Math.round(w*200),Math.round(h*200),c=>{const W=w*200,H=h*200;c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.textAlign='center';c.font=`700 ${H*.68}px "IBM Plex Sans Thai",sans-serif`;c.fillText(t,W/2,H*.74,W*.94)})}),x,y,z,p);q.castShadow=false;return q};
const PE0=(k,p,x,y,z,o)=>MDL.put('e1',k,p,x,y,z,o),scrw=(g,x,y,z,mt,r=1)=>{const T=THREE,e=new T.Mesh(MDL.geo('e1').parts.screw[0][1],mt);e.position.set(x,y,z);e.scale.setScalar(r);e.castShadow=true;g.add(e);return e};
const wire={id:'wire',n:'ชอปต่อไฟฟ้า',fl:3,x:826,z:0,sx:0,sz:6.4,sign:'ต่อหลอดไฟ สวิตช์ และเต้ารับ',box:[-5.6,-3,5.6,1.8],h:16.5,
 cam:{t:[-1.9,12.7,-1],a:0,e:.05,r:15},
 build(g,B){const{box,cyl,grp,m,add,T}=B;this.B=B;PE0('boardW',g);const z=-1.33,W=m.cream;
  PE0('mcb19',g,-3.3,14.6,z);this.mcb=PE0('mcblv19',g,-3.3,14.6,z+.5);tag(B,'เบรกเกอร์',1.6,.32,-3.3,15.3,z+.37,g);this.pw=box(.3,.16,.1,B.mat(0xff3b30,0,.4),-2.65,14.6,z+.38,g,.02);
  PE0('busN',g,-3.3,11.4,z+.05);tag(B,'บัสบาร์ N',1.4,.34,-3.3,11.42,z+.24,g,'#2f8fd8','#fff');PE0('busG',g,-3.3,9.5,z+.05);tag(B,'บัสบาร์ G',1.4,.34,-3.3,9.52,z+.24,g,'#17964f','#fff');
  PE0('swplate',g,0,10.9,z+.05);this.rk=PE0('rocker',g,0,10.95,z+.3);tag(B,'สวิตช์',.95,.26,0,11.67,z+.2,g);
  PE0('lampbase',g,0,14,z+.02);this.gl=new T.MeshStandardMaterial({color:0x8f8b80,roughness:.15,emissive:0xffc247,emissiveIntensity:0,transparent:true,opacity:.9});MDL.part('e1','bulb',g,{bulbglass:this.gl}).position.set(0,14,z+.7);this.pl=new T.PointLight(0xffd58a,0,14,1.4);this.pl.position.set(0,14,z+2.4);g.add(this.pl);tag(B,'หลอดไฟ',1.1,.34,0,15.1,z+.05,g);
  PE0('outlet',g,3.3,10.9,z+.05);tag(B,'เต้ารับ',1.05,.26,3.3,11.67,z+.2,g);
  this.hits=[];const hit=(k,x,y,r,zz)=>{const h=add(new T.SphereGeometry(r,10,8),new T.MeshBasicMaterial({visible:false}),x,y,zz,g);h.castShadow=false;h.userData.k=k;this.hits.push(h)};
  this.sc={};for(const k in TM){const[x,y,t]=TM[k];PE0('term',g,x,y,z+.1);this.sc[k]=scrw(g,x,y,z+.2,new T.MeshStandardMaterial({color:0xd8dde0,metalness:.9,roughness:.3}));tag(B,t,t.length>1?.62:.34,.32,x,y-.48,z+.02,g);hit(k,x,y,.36,z+.2)}
  hit('mcb',-3.3,14.6,.75,z+.4);hit('sw',0,11,.6,z+.4);this.wg=grp(0,0,0,g);this.Z=z},
 init(){Object.assign(this,{on:true,sw:false,col:'b',W:[],a:null,off:false,tst:false,tested:false,pen:[],lit:false,hum:0});this.re()},
 panel(){return cmd('mcb','สับเบรกเกอร์ (Space)','go')+cmd('test','เช็กไฟด้วยไขควงวัดไฟ (T)')+cmd('b','สายน้ำตาล L (1)')+cmd('n','สายฟ้า N (2)')+cmd('g','สายเขียวเหลือง G (3)')+cmd('undo','ถอดสายล่าสุด (E)')+cmd('sw','กดสวิตช์ (S)')+cmd('send','ส่งตรวจ','pri')},
 press(k){const c={Space:'mcb',KeyT:'test',Digit1:'b',Digit2:'n',Digit3:'g',KeyE:'undo',KeyS:'sw'}[k];if(c)this.cmd(c)},
 net(sw){const p={};for(const k in TM)p[k]=k;const f=k=>p[k]===k?k:f(p[k]);for(const w of this.W)p[f(w.a)]=f(w.b);if(sw)p[f('si')]=f('so');return(a,b)=>f(a)===f(b)},
 short(sw=this.sw){const n=this.net(sw);return n('L','N')||n('L','G')||(n('N','G')?2:0)},
 cmd(c){if(CN[c]){this.col=c;return}
  if(c==='mcb'){if(this.on){this.on=false;this.off=true;this.tst=false}else{this.on=true;const s=this.short();if(s===true)this.trip();else if(s===2)toast('N กับ G ต่อถึงกัน ต้องแยกกันที่จุดใช้งาน',1);this.tst=false}}
  if(c==='test'){if(this.on)toast('ไขควงวัดไฟติดสว่าง: ยังมีไฟ!',1);else{this.tst=this.tested=true;toast('ไขควงวัดไฟไม่ติด: ไม่มีไฟแล้ว ต่อสายได้')}}
  if(c==='sw'){this.sw=!this.sw;if(this.on&&this.short()===true)this.trip()}
  if(c==='undo'){if(this.on)return this.shock();this.W.pop();this.a=null;this.re()}
  if(c==='send')this.send();this.up()},
 trip(){this.on=false;this.pen.push(['ลัดวงจร เบรกเกอร์ทริป',15]);toast('ลัดวงจร! เบรกเกอร์ตัด ตรวจสาย L กับ N/G',1);for(let i=0;i<3;i++)K.spark(this.g,[-3.3,14.2,-.6],0xffd9a0,14,3);this.up()},
 shock(){if(!this.pen.some(p=>p[1]===25))this.pen.push(['จับสายขณะมีไฟ',25]);toast('ไฟดูด! ต้องสับเบรกเกอร์ลงและเช็กไฟก่อนแตะสาย',1);K.spark(this.g,[-2,11,-.6],0xbfe0ff,16,3)},
 pick(k){if(k==='mcb')return this.cmd('mcb');if(k==='sw')return this.cmd('sw');if(this.on)return this.shock();if(!this.tst&&!this.W.length&&!this.wn){this.wn=1;toast('ควรเช็กด้วยไขควงวัดไฟก่อนแตะสาย (T)')}
  if(!this.a){this.a=k;this.up();return}if(this.a===k){this.a=null;this.up();return}const a=this.a;this.a=null;if(this.W.some(w=>(w.a===a&&w.b===k)||(w.a===k&&w.b===a)))return this.up();this.W.push({a,b:k,c:this.col});this.re()},
 re(){const{T,mat}=this.B;for(const o of[...this.wg.children]){o.geometry.dispose();this.wg.remove(o)}this.W.forEach((w,i)=>{const a=TM[w.a],b=TM[w.b],z=this.Z+.28,q=.35+i*.09,dy=Math.max(.5,Math.abs(a[0]-b[0])*.16),P=(x,y,d)=>new T.Vector3(x,y,z+d),c=new T.CatmullRomCurve3([P(a[0],a[1],0),P(a[0],a[1]-.35,q*.7),P((a[0]*2+b[0])/3,Math.min(a[1],b[1])-dy-i*.1,q),P((a[0]+b[0]*2)/3,Math.min(a[1],b[1])-dy-i*.1,q),P(b[0],b[1]-.35,q*.7),P(b[0],b[1],0)]);
   const m=new T.Mesh(new T.TubeGeometry(c,48,.075,10),mat(CC[w.c],0,.45));m.castShadow=true;m.userData.w=i;this.wg.add(m);if(w.c==='g'){const y=new T.Mesh(new T.TubeGeometry(c,48,.079,10),mat(0xffd21f,0,.45));y.geometry.setDrawRange(0,0);const ix=y.geometry.index.array,n=[];for(let s=0;s<48;s++)for(const r of[0,1,5,6])for(let k=0;k<6;k++)n.push(ix[(s*10+r)*6+k]);y.geometry.setIndex(n);y.geometry.setDrawRange(0,Infinity);this.wg.add(y)}});this.up()},
 up(){const n=this.net(this.sw);this.lit=this.on&&n('L','lL')&&n('N','lN')&&this.short()!==true;if(this.gl)this.gl.emissiveIntensity=this.lit?2.6:0,this.gl.color.setHex(this.lit?0xfff4d6:0x8f8b80),this.pl.intensity=this.lit?26:0},
 chk(){const n=this.net(false);return NEED.map(q=>n(q[0],q[1]))},
 ok(){const n=this.net(false);return this.chk().every(Boolean)&&!this.short(true)&&!n('L','lL')},
 send(){if(!this.on)return toast('เปิดเบรกเกอร์ทดสอบก่อนส่งตรวจ');const c=this.chk(),n=this.net(false),k=c.filter(Boolean).length,dir=n('L','lL');let good=0;for(const w of this.W){const t=n(w.a,'N')?'n':n(w.a,'G')?'g':'b';if(t===w.c)good++}
  const A=k*8-(dir?16:0),C=this.W.length?Math.round(good/this.W.length*24):0;done(A+C+(this.off?10:0)+(this.tested?10:0)-this.pen.reduce((s,p)=>s+p[1],0),[[`ต่อจุดถูกต้อง ${k} จาก 7`,k*8+'/56'],...(dir?[['สวิตช์ไม่ได้คุมหลอด (ต่อข้ามสวิตช์)','-16']]:[]),['สีสายถูกตามหน้าที่',C+'/24'],['ปลดเบรกเกอร์ก่อนทำงาน',(this.off?10:0)+'/10'],['เช็กว่าไม่มีไฟจริง',(this.tested?10:0)+'/10'],...this.pen.map(p=>[p[0],'-'+p[1]])],'สวิตช์ต้องตัดสาย L เสมอ ไม่ใช่ N งานไฟฟ้าจริงต้องทำโดยช่างที่มีใบรับรอง')},
 guide(){const c=this.chk(),i=c.indexOf(false),k=c.filter(Boolean).length;if(this.on&&i>=0)return['สับเบรกเกอร์ลงก่อนแตะสาย','คลิกเบรกเกอร์ หรือกด Space',.02];if(!this.tested&&i>=0)return['เช็กให้แน่ใจว่าไม่มีไฟ','กด T ใช้ไขควงวัดไฟแตะจุดต่อก่อนเริ่มงานทุกครั้ง',.06];
  if(i>=0)return[NEED[i][2],'เลือกสีสายด้วยปุ่ม 1 2 3 แล้วลากเมาส์จากหัวสกรูต้นทางไปปลายทาง คลิกที่สายเพื่อถอด',.1+k/7*.75];if(!this.on)return['เปิดเบรกเกอร์เพื่อทดสอบ','ตรวจสายอีกรอบก่อนจ่ายไฟ',.88];if(!this.lit)return['กดสวิตช์ดูว่าหลอดติด','คลิกสวิตช์ หรือกด S',.93];return['หลอดติดแล้ว กดส่งตรวจ','',.98]},
 hud(){return[['เบรกเกอร์',this.on?'เปิด (มีไฟ)':'ปิด'],['สายที่เลือก',CN[this.col]],['กำลังต่อจาก',this.a?({L:'L',N:'N',G:'G'}[this.a]||{s:'สวิตช์ ',l:'หลอด ',o:'เต้ารับ '}[this.a[0]]+TM[this.a][2]):'–'],['ต่อถูก',this.chk().filter(Boolean).length+' / 7']]},
 snd(){return[0,0]},tick(){},
 draw(){this.mcb.position.y=this.on?14.8:14.4;this.pw.material.emissive.setHex(this.on?0xff2010:0);this.rk.rotation.x=this.sw?.16:-.16;for(const k in this.sc)this.sc[k].material.emissive.setHex(this.a===k?0xffb400:0)}};

// ==================== 11. ฝึกวัดไฟ ====================
const DIAL=[['off','OFF'],['acv','V~ 750 (ไฟสลับ)'],['dcv','V⎓ 20 (ไฟตรง)'],['ohm','Ω 2k (ความต้านทาน)'],['con','ต่อเนื่อง (เสียงบี๊บ)']];
const PT={L:[-3.75,9.75,-.86],N:[-2.95,9.75,-.86],E:[-3.35,9.15,-.86],bp:[-1.05,9.16,-.75],bm:[-.5,9.16,-.75],r1:[.55,8.3,-.7],r2:[1.95,8.3,-.7],f1:[2.8,8.35,-.7],f2:[4.1,8.35,-.7]};
const volt={id:'volt',n:'โต๊ะฝึกวัดไฟ',fl:3,x:868,z:0,sx:0,sz:5.6,sign:'ใช้มัลติมิเตอร์ให้ถูกย่าน',box:[-5.4,-2.6,5.4,2.6],h:10.4,
 cam:{t:[-1.6,9.3,.1],a:0,e:.6,r:10},
 build(g,B){const{box,cyl,grp,m,add,T}=B;this.B=B;PE0('voltbench',g);
  PE0('vout',g,-3.35,9.1,-1.2);tag(B,'เต้ารับ 230 V',1.7,.26,-3.35,10.05,-.91,g);tag(B,'L',.24,.28,-4.1,9.75,-.93,g);tag(B,'N',.24,.28,-2.6,9.75,-.93,g);tag(B,'G',.24,.28,-3,9.15,-.93,g);
  PE0('batt',g,-.78,8.42,-.75);tag(B,'9 V',.7,.4,-.78,8.45,-.46,g,'#ffc917');tag(B,'+   −',.8,.26,-.78,8.82,-.46,g);
  PE0('resistor',g,1.25,8.3,-.7);tag(B,'ตัวต้านทาน',1.2,.3,1.25,7.98,-.2,g).rotation.x=-1.1;
  PE0('fuse',g,3.45,8.35,-.7);this.fz=cyl(.02,.8,m.steel,3.45,8.35,-.7,'x',g);tag(B,'ฟิวส์',.7,.3,3.45,7.98,-.2,g).rotation.x=-1.1;
  const t=this.mt=grp(0,8.1,1.35,g);t.rotation.x=.12;PE0('meter',t);this.cv=document.createElement('canvas');this.cv.width=420;this.cv.height=150;this.tx=new T.CanvasTexture(this.cv);this.tx.colorSpace=T.SRGBColorSpace;const d=add(new T.PlaneGeometry(1.7,.61),new T.MeshBasicMaterial({map:this.tx,toneMapped:false}),0,.252,-.75,t);d.rotation.x=-Math.PI/2;d.castShadow=false;
  this.kb=grp(0,.25,.25,t);PE0('meterk',this.kb);['OFF','V~','V⎓','Ω','))'].forEach((s,i)=>{const a=(i-2)*.72,q=tag(B,s,.36,.22,Math.sin(a)*.74,.235,.25-Math.cos(a)*.6,t,'#252c32','#fff');q.rotation.x=-Math.PI/2});
  this.hits=[];this.dm={};for(const k in PT){const p=PT[k];this.dm[k]=add(new T.SphereGeometry(.1,14,10),new T.MeshStandardMaterial({color:0xffc917,roughness:.4}),...p,g);const h=add(new T.SphereGeometry(.3,8,6),new T.MeshBasicMaterial({visible:false}),...p,g);h.castShadow=false;h.userData.k=k;this.hits.push(h)}
  this.pr={r:grp(0,0,0,g),k:grp(0,0,0,g)};for(const c in this.pr)PE0(c==='r'?'probr':'probk',this.pr[c]);this.ld=grp(0,0,0,g)},
 init(){Object.assign(this,{dial:'off',P:{r:null,k:null},c:'r',i:0,tr:0,pts:[],pen:[],vac:rnd(224,234),vb:rnd(8.2,9.4),rs:rnd(.955,1.045),fu:Math.random()<.5,ea:Math.random()<.6,val:'',seen:''});this.wires()},
 panel(){return sel('dial','ปุ่มหมุน (A/D)',DIAL,'off')+cmd('r','โพรบแดง (1)')+cmd('k','โพรบดำ (2)')+cmd('save','บันทึกค่า (Space)','pri')+cmd('good','สรุปว่า: ปกติ')+cmd('bad','สรุปว่า: ชำรุด')},
 Q(){return[{t:'วัดแรงดันระหว่าง L กับ N ของเต้ารับ',p:'ไฟบ้านเป็นไฟสลับ เลือกย่าน V~ ก่อนแตะโพรบทุกครั้ง',d:'acv',a:['L','N']},{t:'วัดแรงดันแบตเตอรี่ 9 V',p:'แบตเตอรี่เป็นไฟตรง โพรบแดงแตะขั้ว + ดำแตะขั้ว −',d:'dcv',a:['bp','bm'],pol:1},{t:'วัดค่าตัวต้านทาน',p:'ใช้ย่าน Ω กับชิ้นส่วนที่ไม่มีไฟเท่านั้น แถบสี น้ำตาล ดำ แดง ทอง = 1 kΩ ±5%',d:'ohm',a:['r1','r2']},{t:'ฟิวส์ดีหรือขาด?',p:'ใช้โหมดต่อเนื่อง ได้ยินเสียงบี๊บแปลว่าต่อถึงกัน แล้วกดสรุป',d:'con',a:['f1','f2'],j:this.fu},{t:'สายดินของเต้ารับใช้ได้ไหม?',p:'วัด V~ ระหว่าง L กับ G ถ้าได้ใกล้ 230 V แปลว่าสายดินต่อถึง แล้วกดสรุป',d:'acv',a:['L','E'],j:this.ea}][this.i]},
 press(k){const n=DIAL.findIndex(d=>d[0]===this.dial);if(k==='KeyA'||k==='KeyD'){this.cmd('dial',DIAL[clamp(n+(k==='KeyD'?1:-1),0,4)][0]);const e=document.querySelector('#f2 [data-s=dial]');if(e)e.value=this.dial}if(k==='Digit1')this.c='r';if(k==='Digit2')this.c='k';if(k==='Space')this.cmd('save')},
 pair(a,b){const{r,k}=this.P;return r===a&&k===b||r===b&&k===a},
 live(){return['L','N','E'].includes(this.P.r)&&['L','N','E'].includes(this.P.k)&&this.P.r!==this.P.k&&(this.P.r==='L'||this.P.k==='L')},
 meas(){const{r,k}=this.P,d=this.dial;if(d==='off')return'';const v=this.live(),bat=this.pair('bp','bm');
  if(v&&(d==='ohm'||d==='con')){this.pen.push(['ใช้ย่าน Ω วัดจุดที่มีไฟ ฟิวส์มิเตอร์ขาด',20]);toast('ฟิวส์ในมิเตอร์ขาด! ห้ามใช้ย่าน Ω หรือต่อเนื่องกับจุดที่มีไฟ',1);K.spark(this.g,[-3.3,9.5,-.7],0xffd9a0,20,3);this.P={r:null,k:null};this.wires();return'FUSE'}
  if(d==='acv')return v?(this.pair('L','E')&&!this.ea?rnd(2,9):this.vac+rnd(-.6,.6)).toFixed(0):'0';if(d==='dcv')return bat?((r==='bp'?1:-1)*this.vb).toFixed(2):'0.00';
  if(d==='ohm')return this.pair('r1','r2')?this.rs.toFixed(3):this.pair('f1','f2')&&this.fu?'0.001':'OL';return this.pair('f1','f2')&&this.fu?'BEEP':this.pair('r1','r2')?'OL':'OL'},
 cmd(c,v){if(c==='dial'){this.dial=v;this.val=this.P.r&&this.P.k?this.meas():v==='off'?'':this.meas();return}if(c==='r'||c==='k'){this.c=c;return}
  const q=this.Q();if(c==='save'&&q.j!==undefined)return toast('ข้อนี้ให้กดสรุปว่าปกติหรือชำรุด');if((c==='good'||c==='bad')&&q.j===undefined)return toast('ข้อนี้ให้กดบันทึกค่า');
  if(!this.pair(...q.a)){this.tr++;return toast('โพรบยังไม่อยู่บนจุดที่โจทย์ให้วัด',1)}if(this.dial!==q.d){this.tr++;return toast('ปุ่มหมุนยังไม่ใช่ย่านที่เหมาะ',1)}
  if(q.pol&&this.P.r!==q.a[0]){this.tr++;return toast('ค่าติดลบเพราะสลับขั้ว สลับโพรบแล้วลองใหม่',1)}let w=false;if(q.j!==undefined&&(c==='good')!==q.j)w=true;const p=w?0:Math.max(5,20-this.tr*5);toast(w?`สรุปผิด ที่จริงคือ${q.j?'ปกติ':'ชำรุด'}`:'ถูกต้อง',w);
  this.pts.push([q.t,p]);this.tr=0;this.i++;this.P={r:null,k:null};this.c='r';this.wires();this.val=this.meas();if(this.i>4){this.i=4;done(this.pts.reduce((s,p)=>s+p[1],0)-this.pen.reduce((s,p)=>s+p[1],0),[...this.pts.map(p=>[p[0],p[1]+'/20']),...this.pen.map(p=>[p[0],'-'+p[1]])],'จำลำดับ: เลือกย่าน → แตะโพรบ → อ่านค่า → ยกโพรบ → หมุนกลับ OFF งานไฟบ้านจริงต้องมีผู้ชำนาญดูแล')}},
 pick(k){if(!PT[k])return;const o=this.c==='r'?'k':'r';if(this.P[o]===k)return toast('จุดนี้มีโพรบอีกเส้นอยู่แล้ว');this.P[this.c]=k;this.c=o;this.wires();this.val=this.meas()},
 wires(){if(!this.ld)return;const{T,m}=this.B;for(const o of[...this.ld.children]){o.geometry.dispose();this.ld.remove(o)}for(const c of['r','k']){const k=this.P[c],g=this.pr[c],s=c==='r'?1:-1;if(k){g.position.set(...PT[k]);g.rotation.set(.75,0,k==='L'||k==='bp'||k==='r1'||k==='f1'?.3:-.3)}else{g.position.set(s*2.2,7.95,1.6);g.rotation.set(1.45,0,s*.25)}g.updateMatrix();const e=new T.Vector3(0,1.6,0).applyMatrix4(g.matrix),a=new T.Vector3(s*.55,8.25,2.4);const u=new T.CatmullRomCurve3([a,new T.Vector3(s*.9,8.2,2.9),new T.Vector3((a.x+e.x)/2+s*.5,8.15,2.4),new T.Vector3(e.x+s*.2,Math.max(8.2,e.y-.3),e.z+.5),e]);this.ld.add(new T.Mesh(new T.TubeGeometry(u,40,.05,8),c==='r'?m.red:m.black))}},
 tick(){},guide(){const q=this.Q();return[`ข้อ ${this.i+1} จาก 5: ${q.t}`,q.p+' คลิกจุดสีเหลืองเพื่อวางโพรบ',this.i/5]},
 hud(){return[['ย่าน',DIAL.find(d=>d[0]===this.dial)[1]],['โพรบที่จะวาง',this.c==='r'?'แดง':'ดำ'],['หน้าจอ',this.val||'–']]},
 snd(){return[this.val==='BEEP'?9000:0,0]},
 draw(){const s=this.dial+this.val+this.i;if(s!==this.seen){this.seen=s;const c=this.cv.getContext('2d');c.fillStyle=this.dial==='off'?'#5d6a61':'#b9cbb0';c.fillRect(0,0,420,150);c.fillStyle='#14191d';c.textAlign='right';c.font='700 100px "IBM Plex Sans Thai",monospace';if(this.val)c.fillText(this.val,340,112,320);c.font='700 38px "IBM Plex Sans Thai",sans-serif';c.fillText({acv:'V~',dcv:'V⎓',ohm:'kΩ',con:')))'}[this.dial]||'',410,60);this.tx.needsUpdate=true}
  this.kb.rotation.y=-(DIAL.findIndex(d=>d[0]===this.dial)-2)*.72;const a=this.Q().a;for(const k in this.dm)this.dm[k].material.emissive.setHex(a.includes(k)?0xa86a00:0)}};

// ==================== ระบบลากสาย ใช้ร่วมกันทุกบอร์ด ====================
const curveOf=(T,a,b,z,i,r=1)=>{const q=(.35+(i%9)*.09)*r,dx=Math.abs(a[0]-b[0]),dy=Math.min(1.7,Math.max(.35,dx*.16+(i%5)*.09)),P=(x,y,d)=>new T.Vector3(x,y,z+d),lo=Math.min(a[1],b[1]);return new T.CatmullRomCurve3([P(a[0],a[1],0),P(a[0],a[1]-.25,q*.7),P((a[0]*2+b[0])/3,(a[1]*2+b[1])/3*.35+lo*.65-dy,q),P((a[0]+b[0]*2)/3,(a[1]+b[1]*2)/3*.35+lo*.65-dy,q),P(b[0],b[1]-.25,q*.7),P(b[0],b[1],0)])};
const clearG=g=>{for(const o of[...g.children]){o.geometry.dispose();g.remove(o)}};
// ให้ความสามารถลากกับสถานี s: tm(k) คืนพิกัดขั้ว, col() สีสายตัวอย่าง
const draggable=(s,tm,col,rad=.075)=>{s.grab=k=>{if(!tm(k))return false;if(s.on){s.shock();return false}return true};
 s.drag=(k,p,over)=>{const T=s.B.T;clearG(s.pv);const m=new T.Mesh(new T.TubeGeometry(curveOf(T,tm(k),over&&tm(over)?tm(over):[p.x,p.y],s.Z+.28,4),28,rad,8),s.B.mat(col(k),0,.45));s.pv.add(m)};
 s.undrag=()=>clearG(s.pv);s.cut=i=>{if(s.on)return s.shock();s.W.splice(i,1);s.a=null;s.re();toast('ถอดสายแล้ว')}};
{const s=wire,b=s.build;s.build=function(g,B){b.call(this,g,B);this.pv=B.grp(0,0,0,g)};draggable(s,k=>TM[k],()=>CC[s.col]);s.link=(a,k)=>{s.a=a;s.pick(k)}}

const bench=o=>{const TMX=o.tm,ND=()=>typeof o.need==='function'?o.need.call(s):o.need;const s={id:o.id,n:o.n,fl:o.fl,x:o.x,z:0,sx:0,sz:6.4,sign:o.sign,box:[-5.4,-3,8,1.8],h:17.4,cam:{t:[1.1,13,-1],a:0,e:.05,r:17},
 build(g,B){const{box,cyl,grp,m,add,T}=B;this.B=B;const z=this.Z=-1.33,_=0;PE0(o.metal?'boardM':'boardP',g);
  this.tag=(t,w,h,x,y,zz,bg,fg)=>tag(B,t,w,h,x,y,zz,g,bg,fg);o.build.call(this,g,B,z);this.hits=[];this.sc={};
  const hit=(k,x,y,r,zz)=>{const h=add(new T.SphereGeometry(r,10,8),new T.MeshBasicMaterial({visible:false}),x,y,zz,g);h.castShadow=false;h.userData.k=k;this.hits.push(h)};
  for(const k in TMX){const[x,y,t]=TMX[k];PE0(o.metal?'termP':'term',g,x,y,z+.1);this.sc[k]=(o.metal?(a,b,mt,x,y,zz)=>cyl(.13,.06,mt,x,y,zz-.01,'z',g):(a,b,mt,x,y,zz)=>scrw(g,x,y,zz,mt,.95))(0,0,new T.MeshStandardMaterial({color:o.metal?0x20262b:0xd8dde0,metalness:o.metal?.2:.9,roughness:.3}),x,y,z+.2,'z',g);tag(B,t||k,Math.max(.36,(t||k).length*.17+.1),.27,x,y+(TMX[k][3]||-.4),z+(o.tz||(y<9.8?.2:.05)),g);hit(k,x,y,.31,z+.2)}
  for(const c of o.clicks||[])hit('#'+c[0],c[1],c[2],c[3],z+.5);this.wg=grp(0,0,0,g);this.pv=grp(0,0,0,g)},
 init(){Object.assign(this,{on:false,off:false,tested:false,W:[],a:null,pen:[],ok1:false,rpm:0,ps:{},tw:0});this.on=!!o.liveStart;o.init.call(this);this.re()},
 panel(){return o.panel()+cmd('undo','ถอดสายล่าสุด (E)')+cmd('send','ส่งตรวจ','pri')},
 net(ex=[]){const p={},f=k=>p[k]===k?k:f(p[k]);for(const k in TMX)p[k]=k;for(const j of[...(o.join||[]),...ex,...this.W.map(w=>[w.a,w.b])])p[f(j[0])]=f(j[1]);return(a,b)=>f(a)===f(b)},
 chk(){const n=this.net();return ND().map(q=>n(q[0],q[1]))},
 colr(a,b){const n=this.net();for(const c of o.cols)if(n(a,c[0])||(b&&n(b,c[0])))return c[1];return o.col0},
 link(a,b){if(this.on)return this.shock();if(a===b||this.net()(a,b)){if(a!==b)toast('สองจุดนี้ต่อถึงกันอยู่แล้ว');return}this.W.push({a,b});this.a=null;this.re();const i=ND().findIndex(q=>(q[0]===a&&q[1]===b)||(q[1]===a&&q[0]===b));if(i>=0)K.spark(this.g,[(TMX[b])[0],TMX[b][1],-1],0x7be3a6,5,1.2)},
 pick(k){if(k[0]==='#'){this.cmd(k.slice(1));return}if(this.on)return this.shock();if(!this.a)this.a=k;else{const a=this.a;this.a=null;if(a!==k)this.link(a,k)}},
 shock(){if(!this.pen.some(p=>p[0]===o.shock[0]))this.pen.push([o.shock[0],o.shock[2]||25]);toast(o.shock[1],1)},
 re(){if(!this.wg)return;const T=this.B.T;clearG(this.wg);this.W.forEach((w,i)=>{const c=this.colr(w.a,w.b),m=new T.Mesh(new T.TubeGeometry(curveOf(T,TMX[w.a],TMX[w.b],this.Z+.28,i),44,o.rad||.07,9),this.B.mat(c,0,.45));m.castShadow=true;m.userData.w=i;this.wg.add(m)})},
 press(k){const c=o.keys[k];if(c)this.cmd(c);else if(k==='KeyE')this.cmd('undo')},
 cmd(c,v){if(c==='undo'){if(this.on)return this.shock();this.W.pop();this.a=null;return this.re()}if(c==='send')return this.send();return o.cmd.call(this,c,v)},
 trip(t,p=15){this.on=false;this.pen.push([t,p]);toast(t+'!',1);K.spark(this.g,[TMX[Object.keys(TMX)[0]][0],15,-.7],0xffd9a0,34,3)},
 send(){if(this.on)return toast(o.stopFirst);const k=this.chk().filter(Boolean).length,A=this.ok1?60:Math.round((o.frac?o.frac.call(this):k/ND().length)*50),E=o.extra.call(this);done(A+(this.ok1?20:0)+E.reduce((s,e)=>s+(e[1]?10:0),0)-this.pen.reduce((s,p)=>s+p[1],0),[[o.frac?`ผ่านภารกิจ ${this.m} จาก 3`:`ต่อวงจร ${k} จาก ${ND().length} จุด`,A+'/60'],[o.goalT,(this.ok1?20:0)+'/20'],...E.map(e=>[e[0],(e[1]?10:0)+'/10']),...this.pen.map(p=>[p[0],'-'+p[1]])],o.tip)},
 guide(){const c=this.chk(),i=c.indexOf(false),k=c.filter(Boolean).length,pre=!this.ok1&&o.pre.call(this,i>=0);if(pre)return[...pre,k/ND().length*.7];if(this.ok1)return[this.on?o.stopFirst:'ทำงานถูกต้อง กดส่งตรวจได้เลย','',.97];if(i>=0)return[ND()[i][2],`ลากเมาส์จาก ${o.nm?.[ND()[i][0]]||TMX[ND()[i][0]][2]||ND()[i][0]} ไป ${o.nm?.[ND()[i][1]]||TMX[ND()[i][1]][2]||ND()[i][1]} ต่อผิดให้คลิกที่สายเพื่อถอด`,k/ND().length*.7];return[...o.run.call(this),.8]},
 hud(){return[...o.hud.call(this),['ต่อถูก',this.chk().filter(Boolean).length+' / '+ND().length]]},
 tick(dt,h){for(const k in this.ps)this.ps[k]=Math.max(0,this.ps[k]-dt);o.tick.call(this,dt,h)},snd(){return o.snd.call(this)},
 draw(dt){const hi=this.a;for(const k in this.sc)this.sc[k].material.emissive.setHex(hi===k?0xffb400:0);const c=!this.on&&!this.ok1?this.chk().indexOf(false):-1;if(c>=0&&!o.pre.call(this,true)){const q=ND()[c],f=.5+.5*Math.sin(performance.now()/220);for(const k of[q[0],q[1]])this.sc[k].material.emissive.setRGB(f*.9,f*.55,0)}o.draw.call(this,dt)}};
 draggable(s,k=>TMX[k],k=>s.colr(k),o.rad||.07);s.o=o;s.X=(...a)=>mot3o.ex(...a);return s};

// ---------- ชิ้นส่วนที่ใช้ซ้ำ ----------
const motor3d=(s,g,B,x,y)=>{const{box,cyl,grp,m,add,T}=B,z=-.55;PE('motor',g,x,y,z);const r=grp(x+1.75,y,z,g);PE('rotor',r);return r};
const mcb3d=(s,g,B,x,y,w,t)=>{const{box,m}=B,z=-1.33;{const k=w<2.2?19:26;PE('mcb'+k,g,x,y,z);s.lv=PE('mcblv'+k,g,x,y,z+.5)}s.lvY=y;s.pw=box(.26,.14,.1,B.mat(0xff3b30,0,.4),x+w*.38,y+.65,z+.38,g,.02);s.tag(t,Math.min(w,1.7),.32,x,y+.72,z+.37)};
const PE=(k,p,x,y,z,o)=>MDL.put('e1',k,p,x,y,z,o),PG=(B,p,x,y,z,k)=>{const g=B.grp(x,y,z,p);PE(k,g);return g};
const lever=s=>{s.lv.position.y=s.lvY+(s.on?.17:-.2);s.pw.material.emissive.setHex(s.on?0xff2010:0)};
const EL={liveStart:true,shock:['จับสายขณะมีไฟ','ไฟดูด! สับเบรกเกอร์ลงและเช็กไฟก่อนแตะสาย'],stopFirst:'สับเบรกเกอร์ลงก่อนส่งตรวจ',
 pre(wiring){if(!wiring)return null;if(this.on)return['สับเบรกเกอร์ลงก่อนแตะสาย','คลิกเบรกเกอร์ หรือกด Space'];if(!this.tested)return['เช็กให้แน่ใจว่าไม่มีไฟ','กด T ใช้เครื่องวัดเช็กทุกเฟสก่อนเริ่มงาน'];return null},
 extra(){return[['ปลดเบรกเกอร์ก่อนทำงาน',this.off],['เช็กว่าไม่มีไฟจริง',this.tested]]}};
const elCmd=(s,c,short)=>{if(c==='mcb'){if(s.on){s.on=false;s.off=true}else{s.on=true;if(short())s.trip('ลัดวงจร เบรกเกอร์ทริป')}return true}if(c==='test'){if(s.on)toast('ยังมีไฟอยู่! สับเบรกเกอร์ลงก่อน',1);else{s.tested=true;toast('ไม่มีไฟทุกเฟส ต่อสายได้')}return true}};

// ==================== 12. มอเตอร์ 1 เฟส ====================
const mot1=bench({id:'mot1',n:'ช็อปมอเตอร์ 1 เฟส',fl:3,x:912,sign:'มอเตอร์คาปาซิเตอร์ 230 V',...EL,
 tm:{L:[-3.3,13.2],N:[-2.5,13.2],G:[-2.9,10.9],s1:[-.35,13.2,'เข้า'],s2:[.35,13.2,'ออก'],C1:[3,13.2],C2:[3.8,13.2],U1:[-.4,9.7],U2:[.3,9.7],Z1:[1,9.7],Z2:[1.7,9.7],PE:[2.4,9.7]},
 need:[['L','s1','ไฟ L เข้าสวิตช์'],['s2','U1','สวิตช์ไปขดรัน U1'],['N','U2','ปลายขดรัน U2 ลง N'],['s2','C1','สวิตช์ไปคาปาซิเตอร์ C1'],['C2','Z1','คาปาซิเตอร์ไปขดสตาร์ต Z1'],['Z2','N','ปลายขดสตาร์ต Z2 ลง N'],['G','PE','สายดินเข้าโครงมอเตอร์']],
 cols:[['G',0x3aa648],['N',0x2f8fd8],['L',0x7a4422]],col0:0x15181b,clicks:[['mcb',-2.9,15,.8],['sw',0,14.9,.8]],
 build(g,B,z){const{box,cyl,m}=B;mcb3d(this,g,B,-2.9,14.9,1.9,'เบรกเกอร์');PE('busG',g,-2.9,11.4,z+.05);this.tag('สายดิน G',1.3,.32,-2.9,11.42,z+.23,'#17964f','#fff');PE('rotsw',g,0,14.9,z+.1);this.kn=PG(B,g,0,14.8,z+.5,'rotknob');this.tag('OFF    ON',1.5,.3,0,15.72,z+.33);
  PE('cap',g,3.4,14.9,z+.6);this.tag('CAP 20 µF',1.05,.32,3.4,15,z+1.17);PE('ts37',g,1,9.75,z);this.rot=motor3d(this,g,B,5.2,9.9)},
 init(){this.sw=false;this.hum=0;this.dir=0;this.run=0},panel:()=>cmd('mcb','เบรกเกอร์ (Space)','go')+cmd('test','เช็กไฟ (T)')+cmd('sw','สวิตช์มอเตอร์ (S)'),keys:{Space:'mcb',KeyT:'test',KeyS:'sw'},
 cmd(c){const sh=()=>{const n=this.net(this.sw?[['s1','s2']]:[]);return n('L','N')||n('L','G')};if(elCmd(this,c,sh))return;if(c==='sw'){this.sw=!this.sw;if(this.on&&sh())this.trip('ลัดวงจร เบรกเกอร์ทริป')}},
 tick(dt){const n=this.net(this.sw?[['s1','s2']]:[]);let d=0,main=0,aux=0;if(this.on){main=n('U1','L')&&n('U2','N')?1:n('U1','N')&&n('U2','L')?-1:0;for(const[c,e]of[['C1','C2'],['C2','C1']])for(const[a,b,v]of[['Z1','Z2',1],['Z2','Z1',-1]]){if(n(c,'L')&&n(e,a)&&n(b,'N'))aux=v;if(n(c,'N')&&n(e,b)&&n(a,'L'))aux=v}d=main*aux}
  this.dir=d;this.rpm+=((d?1450*d:0)-this.rpm)*Math.min(1,dt*(d?1.6:1.1));this.hum=main&&!d?this.hum+dt:0;if(this.hum>.4&&this.hum-dt<=.4)toast('มอเตอร์ครางแต่ไม่หมุน: ขดสตาร์ตยังไม่ได้ต่อผ่านคาปาซิเตอร์',1);if(this.hum>5){this.hum=0;this.trip('มอเตอร์ร้อนจัด โอเวอร์โหลดตัด',5)}
  if(d<0&&this.rpm<-1200&&!this.rv){this.rv=1;toast('หมุนกลับทาง: สลับ Z1 กับ Z2',1)}if(d>=0)this.rv=0;if(d>0&&this.rpm>1300&&n('PE','G')&&!n('L','PE'))this.ok1=true},
 run(){return this.on?['เปิดสวิตช์มอเตอร์','กด S แล้วดูว่าหมุนตามเข็มหรือไม่']:['เปิดเบรกเกอร์เพื่อทดสอบ','ตรวจสายดินอีกครั้งก่อนจ่ายไฟ']},
 hud(){return[['ไฟ',this.on?'มีไฟ':'ปิด'],['ความเร็ว',Math.round(Math.abs(this.rpm))+' rpm'],['ทิศ',Math.abs(this.rpm)<30?(this.hum?'คราง':'หยุด'):this.rpm>0?'ตามเข็ม':'ทวนเข็ม']]},
 snd(){return[Math.abs(this.rpm)*.9+(this.hum?300:0),0]},draw(dt){lever(this);this.kn.rotation.z=this.sw?-.7:.7;this.rot.rotation.x+=this.rpm/1450*dt*13},
 goalT:'มอเตอร์หมุนตามเข็ม มีสายดิน',tip:'คาปาซิเตอร์ทำให้กระแสสองขดต่างเฟส มอเตอร์จึงเริ่มหมุนได้ อยากกลับทางให้สลับปลายขดใดขดหนึ่ง งานจริงต้องคายประจุคาปาซิเตอร์ก่อนจับ'});

// ==================== 13. มอเตอร์ 3 เฟส ====================
const mot3=bench({id:'mot3',n:'ช็อปมอเตอร์ 3 เฟส',fl:3,x:960,sign:'สตาร์ตตรง คอนแทคเตอร์ + โอเวอร์โหลด',...EL,
 tm:{L1:[-4,13.2],L2:[-3.4,13.2],L3:[-2.8,13.2],N:[-2.2,13.2],G:[-3.1,10.9],k1:[-.1,16.3,'1',.38],k3:[.5,16.3,'3',.38],k5:[1.1,16.3,'5',.38],A1:[1.8,16.3,'A1',.38],k13:[2.5,16.3,'13',.38],A2:[1.8,13.72,'A2',.36],k14:[2.5,13.72,'14',.36],T1:[-.1,12],T2:[.5,12],T3:[1.1,12],o95:[1.8,12,'95'],o96:[2.5,12,'96'],p11:[4.5,12.6,'11'],p12:[5.2,12.6,'12'],p23:[6,12.6,'23'],p24:[6.7,12.6,'24'],U:[-.1,9.6],V:[.5,9.6],W:[1.1,9.6],PE:[1.8,9.6]},
 need:[['L1','k1','กำลัง: L1 เข้าคอนแทคเตอร์ 1'],['L2','k3','กำลัง: L2 เข้าคอนแทคเตอร์ 3'],['L3','k5','กำลัง: L3 เข้าคอนแทคเตอร์ 5'],['T1','U','กำลัง: โอเวอร์โหลด T1 ไปมอเตอร์ U'],['T2','V','กำลัง: โอเวอร์โหลด T2 ไปมอเตอร์ V'],['T3','W','กำลัง: โอเวอร์โหลด T3 ไปมอเตอร์ W'],['G','PE','สายดินเข้าโครงมอเตอร์'],['L1','o95','ควบคุม: L1 ผ่านโอเวอร์โหลด 95'],['o96','p11','ควบคุม: 96 ไปปุ่ม STOP (11)'],['p12','p23','ควบคุม: STOP (12) ไปปุ่ม START (23)'],['p24','A1','ควบคุม: START (24) ไปคอยล์ A1'],['A2','N','ควบคุม: คอยล์ A2 ลง N'],['p23','k13','ล็อกตัวเอง: 23 ไปหน้าสัมผัสช่วย 13'],['k14','p24','ล็อกตัวเอง: หน้าสัมผัสช่วย 14 กลับมา 24']],
 cols:[['G',0x3aa648],['N',0x2f8fd8],['L1',0x7a4422],['L2',0x15181b],['L3',0x8d979e],['T1',0x7a4422],['T2',0x15181b],['T3',0x8d979e]],col0:0xd42a2a,clicks:[['mcb',-3.1,14.9,.9],['stop',4.85,14.6,.55],['start',6.35,14.6,.55]],
 build(g,B,z){const{box,cyl,m}=B;mcb3d(this,g,B,-3.1,14.9,2.6,'เบรกเกอร์ 3 เฟส');PE('busG',g,-3.1,11.4,z+.05);this.tag('สายดิน G',1.3,.32,-3.1,11.42,z+.23,'#17964f','#fff');
  PE('contactor',g,1.2,15,z+.3);this.arm=PE('armature',g,.6,15,z+.75);this.tag('คอนแทคเตอร์ K1',1.45,.3,2.13,15.1,z+.72);PE('overload',g,1.2,12.95,z+.25);this.tag('โอเวอร์โหลด',1.35,.3,.6,13,z+.62);
  PE('ctrlbox',g,5.6,14.6,z+.1);this.bs=PE('btnr',g,4.85,14.6,z+.5);this.bg=PE('btng',g,6.35,14.6,z+.5);this.tag('STOP',.8,.3,4.85,15.4,z+.37,'#dc2f2f','#fff');this.tag('START',.9,.3,6.35,15.4,z+.37,'#168a4c','#fff');
  PE('ts29',g,.85,9.65,z);this.rot=motor3d(this,g,B,4.9,9.8)},
 init(){this.k=false;this.dir=0;this.hum=0;this.held=0;this.was=false;this.st=0},panel:()=>cmd('mcb','เบรกเกอร์ (Space)','go')+cmd('test','เช็กไฟ (T)')+btn('KeyD','START (D)')+btn('KeyA','STOP (A)'),keys:{Space:'mcb',KeyT:'test'},
 cmd(c){const ex=(...a)=>this.X(...a),sh=()=>[[0,0],[0,1],[1,0]].some(q=>this.bad(ex(q[0],q[1],0)));if(elCmd(this,c,sh))return;if(c==='start'||c==='stop')this.ps[c]=.35},
 tick(dt,h){const st=h('KeyD')>0||this.ps.start>0,sp=h('KeyA')>0||this.ps.stop>0;this.st=st;this.sp=sp;const P=['L1','L2','L3'];
  if(this.on){let n=this.net(this.X(this.k,st,sp));if(this.bad(this.X(this.k,st,sp)))return this.trip('ลัดวงจร เบรกเกอร์ทริป');const hot=this.F!=='coil'&&P.some(p=>(n('A1',p)&&n('A2','N'))||(n('A2',p)&&n('A1','N')));if(hot!==this.k){this.k=hot;K.spark(this.g,[1,15,-.5],0xfff0c0,3,1)}}else this.k=false;
  let d=0,hum=false;if(this.on&&this.k){const n=this.net(this.X(1,st,sp)),f=t=>P.findIndex((p,i)=>!(this.F==='pole'&&i===1)&&n(t,p)),a=[f('U'),f('V'),f('W')];if(a.every(v=>v>=0)&&new Set(a).size===3)d=(a[1]-a[0]+3)%3===1?1:-1;else if(a.filter(v=>v>=0).length>=2)hum=true}
  this.dir=d;this.rpm+=((d*1450)-this.rpm)*Math.min(1,dt*(d?2.2:1.1));this.hum=hum?this.hum+dt:0;if(!this.flt&&this.hum>.4&&this.hum-dt<=.4)toast('มอเตอร์ครางเพราะไฟมาไม่ครบ 3 เฟส',1);if(this.hum>4){this.hum=0;this.trip('ไฟขาดเฟส โอเวอร์โหลดตัด',5)}
  if(d<0&&!this.rv){this.rv=1;toast('หมุนกลับทาง: สลับสายกำลังคู่ใดคู่หนึ่ง',1)}if(!d)this.rv=0;this.held=d>0&&!st?this.held+dt:0;if(this.held>1&&this.net()('PE','G'))this.was=true;if(this.was&&sp&&!this.k)this.ok1=true;
  if(!this.flt&&this.on&&!st&&!this.k&&this.ls&&!sp&&!this.was)toast('ปล่อยปุ่มแล้วดับ: วงจรล็อกตัวเอง (13–14) ยังไม่ครบ');this.ls=st&&this.k},
 run(){return!this.on?['เปิดเบรกเกอร์เพื่อทดสอบ','ตรวจสายกำลังและสายดินก่อนจ่ายไฟ']:this.was?['กด STOP เพื่อดูว่าหยุดได้จริง','กด A หรือคลิกปุ่มแดง']:['กด START แล้วปล่อย','มอเตอร์ต้องหมุนต่อเองเพราะวงจรล็อก']},
 hud(){return[['ไฟ',this.on?'มีไฟ':'ปิด'],['K1',this.k?'ดูดแล้ว':'ปล่อย'],['มอเตอร์',Math.abs(this.rpm)<30?(this.hum?'คราง':'หยุด'):Math.round(Math.abs(this.rpm))+' rpm '+(this.rpm>0?'ตามเข็ม':'ทวนเข็ม')]]},
 snd(){return[Math.abs(this.rpm)+(this.hum?300:0),0]},draw(dt){lever(this);this.arm.position.z=this.Z+(this.k?.62:.8);this.bs.position.z=this.Z+(this.sp?.38:.5);this.bg.position.z=this.Z+(this.st?.38:.5);this.rot.rotation.x+=this.rpm/1450*dt*13},
 goalT:'สตาร์ต ล็อกตัวเอง และหยุดได้',tip:'ปล่อย START แล้วยังหมุนเพราะหน้าสัมผัสช่วย 13–14 เลี้ยงคอยล์ไว้ อยากกลับทางให้สลับสายกำลังคู่ใดคู่หนึ่ง'});
const mot3o={ex:(k,st,sp)=>[['o95','o96'],...(sp?[]:[['p11','p12']]),...(st?[['p23','p24']]:[]),...(k?[['k1','T1'],['k3','T2'],['k5','T3'],['k13','k14']]:[])]};
mot3.bad=function(ex){const n=this.net(ex),A=['L1','L2','L3','N','G'];return A.some((a,i)=>A.slice(i+1).some(b=>n(a,b)))};

// ==================== 14. นิวเมติก ====================
const gauge3d=(B,g,x,y,z,r,max,unit)=>{const{cyl,grp,box,add,T,m}=B;PE('gauge',g,x,y,z).scale.setScalar(r);const f=add(new T.CircleGeometry(r*.92,40),new T.MeshStandardMaterial({roughness:.5,map:B.tex(256,256,c=>{c.fillStyle='#fff';c.fillRect(0,0,256,256);c.strokeStyle=c.fillStyle='#14191d';c.lineWidth=5;c.textAlign='center';c.font='700 30px sans-serif';for(let i=0;i<=5;i++){const a=(-225+i*54)*Math.PI/180;c.beginPath();c.moveTo(128+Math.cos(a)*112,128+Math.sin(a)*112);c.lineTo(128+Math.cos(a)*92,128+Math.sin(a)*92);c.stroke();c.fillText(Math.round(max/5*i),128+Math.cos(a)*68,138+Math.sin(a)*68)}c.fillText(unit,128,218)})}),x,y,z+.12,g);f.castShadow=false;const n=grp(x,y,z+.15,g);box(.05,r*.75,.03,m.red,0,r*.3,0,n,.01);return v=>{n.rotation.z=(135-Math.min(1.05,v/max)*270)*Math.PI/180}};
const pneu=bench({id:'pneu',n:'ช็อปนิวเมติก',fl:4,x:1226,sign:'กระบอกลม + วาล์ว 5/2',metal:1,rad:.085,
 tm:{S1:[-3.5,13.1,'ลม 1'],S2:[-2.4,13.1,'ลม 2'],p1:[-.5,10,'1'],p2:[.3,10,'2'],v14:[1.2,11.9,'14'],v1:[2.7,10.6,'1'],v4:[2.3,13.2,'4',.38],v2:[3.1,13.2,'2',.38],f1:[.3,13.3,'เข้า'],f2:[.3,15.3,'ออก',.38],cA:[2.2,15.1,'A'],cB:[5,15.1,'B']},join:[['S1','S2']],
 need:[['S1','v1','ลมหลักเข้าวาล์ว 5/2 พอร์ต 1'],['S2','p1','ลมเข้าวาล์วปุ่มกด 3/2 พอร์ต 1'],['p2','v14','สัญญาณจากปุ่มกดไปไพลอต 14'],['v4','f1','พอร์ต 4 ไปวาล์วหรี่'],['f2','cA','วาล์วหรี่ไปท้ายกระบอก A'],['v2','cB','พอร์ต 2 ไปหัวกระบอก B']],
 cols:[['S1',0x2f8fd8],['p2',0xffc917],['v14',0xffc917]],col0:0x1c4fa0,clicks:[['air',-3,15,.8],['pb',-.1,11.5,.5]],shock:['ถอดหรือเสียบสายขณะมีลม','สายลมสะบัด! ปิดวาล์วลมหลักก่อนแตะสาย'],stopFirst:'ปิดลมหลักก่อนส่งตรวจ',
 build(g,B,z){const{box,cyl,grp,m}=B;PE('frl',g,-2.95,13.9,z+.2);this.gg=gauge3d(B,g,-2.95,15.2,z+.4,.7,10,'bar');this.hv=grp(-1.75,13.95,z+.6,g);PE('hvlv',this.hv);this.tag('ชุดปรับลม',1.3,.3,-2.95,13.95,z+.72);
  PE('pb32',g,-.1,10.85,z+.25);this.bt=PE('btng',g,-.1,11.55,z+.35);this.bt.rotation.x=-Math.PI/2;this.tag('ปุ่มกด 3/2',1.2,.28,-.1,10.85,z+.62);PE('v52',g,2.7,11.9,z+.3);this.spl=box(.7,.5,.1,m.green,2.3,11.9,z+.73,g,.02);this.tag('วาล์ว 5/2',1.1,.28,2.95,12.3,z+.73);
  PE('throttle',g,.3,14.3,z+.35);this.tag('หรี่ลม',.8,.28,-.45,14.3,z+.1);
  PE('pcyl',g,3.6,16.1,z+.7);this.rod=grp(0,0,0,g);PE('pcylr',this.rod,3.6,16.1,z+.7)},
 init(){this.p=0;this.set=2.5;this.fv='3';this.pos=0;this.cyc=0;this.full=false;this.lk=0;this.pil=false},keys:{Space:'air'},
 panel:()=>cmd('air','เปิด / ปิดลมหลัก (Space)','go')+btn('KeyW','แรงดัน + (W)')+btn('KeyS','แรงดัน − (S)')+sel('fv','วาล์วหรี่',[['3','เปิดสุด'],['2','หรี่กลาง'],['1','หรี่มาก']],'3')+btn('KeyD','กดปุ่มค้าง (D)','pri'),
 cmd(c,v){if(c==='air'){this.on=!this.on;if(!this.on)this.off=true}if(c==='fv')this.fv=v;if(c==='pb')this.ps.pb=2.2},
 pre(){return null},
 tick(dt,h){const d=(h('KeyW')?1:0)-(h('KeyS')?1:0);if(d)this.set=clamp(this.set+d*2.4*dt,0,10);this.p+=((this.on&&this.F!=='reg'?this.set:0)-this.p)*Math.min(1,dt*6);const b=h('KeyD')>0||this.ps.pb>0;this.pb=b;const n=this.net();this.pil=b&&this.p>2&&n('p1','S1')&&n('p2','v14')&&this.F!=='pb'&&this.F!=='pil';
  if(this.on&&this.set>8&&!this.hi){this.hi=1;this.pen.push(['ตั้งแรงดันเกิน 8 bar',10]);toast('แรงดันสูงเกินที่อุปกรณ์รับได้ ลดเหลือ 5–6 bar',1)}
  const out=this.pil?'v4':'v2',ret=this.pil?'v2':'v4',thr=n('v4','f1')||n('v4','f2'),end=thr?(n('v4','f1')?'f2':'f1'):null,to=(v,c)=>n(v,c)||(v==='v4'&&end&&n(end,c));let mvd=0,leak=false;
  if(this.p>1.5&&n('v1','S1')){if(to(out,'cA')&&to(ret,'cB'))mvd=1;else if(to(out,'cB')&&to(ret,'cA'))mvd=-1;else if(!to(out,'cA')&&!to(out,'cB'))leak=true}
  if(this.F)mvd=['flow','seal'].includes(this.F)||this.F==='reg'?0:mvd;if(this.flt)leak=false;this.lk=leak?this.lk+dt:0;if(leak){K.spark(this.g,[out==='v4'?2.3:3.1,13.2,-1],0xeaf6ff,1,2);if(this.lk>.6&&this.lk-dt<=.6)toast(`ลมรั่วที่พอร์ต ${out[1]} ยังไม่ได้ต่อสาย`)}
  const sp=thr?{3:3.4,2:1.1,1:.45}[this.fv]:3.4,o=this.pos;if(mvd)this.pos=clamp(this.pos+mvd*(mvd>0?sp:Math.max(sp,1.1))*Math.min(1,this.p/5)*dt,0,1);
  if(this.pos>=1&&o<1){if(sp>2){toast('ก้านสูบกระแทกปลายช่วงชัก! หรี่วาล์วให้ช้าลง',1);this.full=false}else this.full=true}if(this.pos<=0&&o>0&&this.full){this.full=false;this.cyc++;toast(`ครบรอบที่ ${Math.min(2,this.cyc)} จาก 2`);if(this.cyc>=2)this.ok1=true}},
 run(){if(this.set<5||this.set>6.2)return['ปรับแรงดันเป็น 5–6 bar','กด W หรือ S ดูเข็มเกจ'];if(this.fv==='3')return['หรี่วาล์วก่อน','เปิดสุดก้านสูบจะกระแทก เลือกหรี่กลาง'];if(!this.on)return['เปิดลมหลัก','กด Space แล้วฟังเสียงรั่ว'];return[`กด D ค้างให้ก้านสูบออกสุด แล้วปล่อย (${this.cyc}/2 รอบ)`,'ปล่อยแล้ววาล์วสปริงดันกลับ ก้านสูบต้องหดเอง']},
 extra(){return[['ปิดลมหลักหลังใช้งาน',this.off],['แรงดันอยู่ในช่วง 5–6 bar',this.set>=5&&this.set<=6.2]]},
 hud(){return[['ลมหลัก',this.on?'เปิด':'ปิด'],['ตั้งแรงดัน',this.set.toFixed(1)+' bar'],['ก้านสูบ',Math.round(this.pos*100)+'%'],['รอบ',Math.min(2,this.cyc)+' / 2']]},
 snd(){return[0,(this.lk?3000:0)+(this.on&&this.pos>0&&this.pos<1?1400:0)]},draw(){this.gg(this.p);this.hv.rotation.z=this.on?0:-1.57;this.bt.position.y=this.pb?11.4:11.55;this.spl.position.x=this.pil?2.05:1.9;this.rod.position.x=this.pos*1.75},
 goalT:'กระบอกทำงานนุ่มนวล 2 รอบ',tip:'ปิดลมและระบายแรงดันก่อนถอดสายทุกครั้ง วาล์วหรี่ช่วยคุมความเร็วให้ก้านสูบไม่กระแทก'});

// ==================== 15. ไฮดรอลิก ====================
const hyd=bench({id:'hyd',n:'ช็อปไฮดรอลิก',fl:4,x:1270,sign:'ยกโหลด 500 กก. ด้วยวาล์ว 4/3',metal:1,rad:.12,
 tm:{P1:[-4,12.4,'P'],P2:[-3.3,12.4,'P'],T1:[-2.6,12.4,'T'],T2:[-1.9,12.4,'T'],Ri:[-.1,13.4,'เข้า'],Ro:[.7,13.4,'ออก'],vP:[2,10.2,'P'],vT:[2.9,10.2,'T'],vA:[2,12.7,'A',.38],vB:[2.9,12.7,'B',.38],cA:[4.6,11.1,'A'],cB:[4.6,14,'B']},join:[['P1','P2'],['T1','T2']],
 need:[['P1','vP','ปั๊ม P เข้าวาล์วทิศทาง P'],['P2','Ri','ปั๊ม P เข้ารีลีฟวาล์ว (วาล์วนิรภัย)'],['Ro','T1','รีลีฟวาล์วระบายกลับถัง T'],['vT','T2','วาล์วทิศทาง T กลับถัง'],['vA','cA','พอร์ต A ไปใต้ลูกสูบ'],['vB','cB','พอร์ต B ไปด้านก้านสูบ']],
 cols:[['P1',0x9c2a22],['T1',0x2f6ea5]],col0:0x1b1f23,clicks:[['pump',-3,15.2,.9]],shock:['แตะสายขณะมีแรงดันน้ำมัน','อันตราย! น้ำมันแรงดันสูงฉีดทะลุผิวหนังได้ ปิดปั๊มก่อน'],stopFirst:'ลดโหลดลงและปิดปั๊มก่อนส่งตรวจ',
 build(g,B,z){const{box,cyl,grp,m,add,T}=B;PE('tank',g,-2.95,13.5,z+.6);this.fan=grp(-4.15,14.85,z+.7,g);PE('hfan',this.fan);this.tag('ถังน้ำมัน + ปั๊ม',1.9,.32,-2.95,13.5,z+1.32);
  PE('relief',g,.3,14.3,z+.3);this.kn=grp(.3,15.05,z+.35,g);PE('reliefk',this.kn);this.tag('รีลีฟวาล์ว',1.2,.3,.3,14.3,z+.73);this.gg=gauge3d(B,g,2.45,15.3,z+.35,.95,200,'bar');
  PE('v43',g,2.45,11.45,z+.3);this.lvr=grp(3.4,11.5,z+.8,g);PE('v43l',this.lvr);this.tag('วาล์ว 4/3',1.2,.3,2.2,11.5,z+.78);
  PE('hcyl',g,5.9,12.3,z+.9);this.rod=grp(0,0,0,g);PE('hrod',this.rod,5.9,12.3,z+.9);const q=tag(B,'500 กก.',1.4,.5,5.9,15.05,z+1.62,this.rod,'#fff')},
 init(){this.p=0;this.set=25;this.pos=0;this.lev=0;this.up=false},keys:{Space:'pump'},
 panel:()=>cmd('pump','เปิด / ปิดปั๊ม (Space)','go')+btn('KeyW','รีลีฟ + (W)')+btn('KeyS','รีลีฟ − (S)')+btn('KeyD','คันโยก: ยก (D)','pri')+btn('KeyA','คันโยก: ลง (A)','pri'),
 cmd(c){if(c==='pump'){if(this.on&&this.pos>.02&&!this.wl){this.wl=1;toast('โหลดยังค้างอยู่ ควรลดลงก่อนปิดปั๊ม')}this.on=!this.on;if(!this.on)this.off=true}},pre(){return null},
 tick(dt,h){const w=(h('KeyW')?1:0)-(h('KeyS')?1:0);if(w)this.set=clamp(this.set+w*32*dt,10,160);this.lev=(h('KeyD')?1:0)-(h('KeyA')?1:0);const n=this.net(),rel=n('Ri','P1')&&n('Ro','T1')||n('Ro','P1')&&n('Ri','T1')&&false;let mv=0,want=0;
  if(this.on){const blk=rel?this.set:260;want=blk;if(this.lev&&n('vP','P1')&&n('vT','T1')){const a=this.lev>0?'vA':'vB',b=this.lev>0?'vB':'vA',dir=n(a,'cA')&&n(b,'cB')?1:n(a,'cB')&&n(b,'cA')?-1:0,need=dir>0?48:14;if(dir&&!(dir>0?this.pos>=1:this.pos<=0)){if(blk>need){mv=dir;want=need}}}}
  this.p+=(want-this.p)*Math.min(1,dt*(want>200?1.1:5));this.pos=clamp(this.pos+mv*.42*dt,0,1);
  if(this.p>190){this.p=0;this.on=false;this.pen.push(['สายแตกเพราะไม่มีรีลีฟวาล์ว',25]);toast('แรงดันพุ่งจนสายแตก! ต้องต่อรีลีฟวาล์วเสมอ',1);K.spark(this.g,[-3.3,12.4,-1],0xc98a1a,60,5)}
  if(this.on&&rel&&this.set>95&&!this.hi){this.hi=1;this.pen.push(['ตั้งรีลีฟสูงเกินไป',10]);toast('ตั้งแรงดันสูงเกินงาน เสี่ยงสายและซีลแตก',1)}if(this.on&&this.lev>0&&!mv&&this.pos<1&&rel&&this.set<=48&&!this.lo){this.lo=1;toast('แรงดันไม่พอยก 500 กก. เพิ่มรีลีฟด้วย W')}if(this.set>48)this.lo=0;
  if(this.pos>=1)this.up=true;if(this.up&&this.pos<=0&&!this.ok1){this.ok1=true;toast('ยกและลดโหลดสำเร็จ')}},
 run(){if(this.set<55||this.set>75)return['ตั้งรีลีฟวาล์วที่ 55–75 bar','โหลดนี้ใช้ราว 48 bar ตั้งเผื่อเล็กน้อยด้วย W และ S'];if(!this.on)return['เปิดปั๊ม','กด Space ดูเกจว่าหยุดที่ค่ารีลีฟ'];return this.up?['กด A ค้างลดโหลดลงจนสุด','คุมให้ลงช้า ๆ ห้ามยืนใต้โหลด']:['กด D ค้างยกโหลดจนสุด','ปล่อยคันโยกแล้วโหลดต้องค้างอยู่ (วาล์วตำแหน่งกลางปิด)']},
 extra(){return[['ลดโหลดและปิดปั๊มหลังใช้งาน',this.off&&this.pos<=.02],['ตั้งรีลีฟ 55–75 bar',this.set>=55&&this.set<=75]]},
 hud(){return[['ปั๊ม',this.on?'ทำงาน':'ปิด'],['ตั้งรีลีฟ',Math.round(this.set)+' bar'],['เกจ',Math.round(this.p)+' bar'],['ยกขึ้น',Math.round(this.pos*100)+'%']]},
 snd(){return[this.on?900+this.p*6:0,0]},draw(dt){this.gg(this.p);this.kn.rotation.y=this.set*.12;this.lvr.rotation.z=-this.lev*.45;this.rod.position.y=this.pos*1.35;if(this.on)this.fan.rotation.x+=dt*14},
 goalT:'ยกและลดโหลด 500 กก.',tip:'รีลีฟวาล์วคือวาล์วนิรภัยของระบบ ห้ามใช้มือคลำหารอยรั่ว ให้ใช้กระดาษแข็งแทน'});

// ==================== กระบอกลมเล็กสำหรับบอร์ดไฟฟ้า ====================
const cyl3d=(g,B,x0,x1,y,stroke,t)=>{const{box,cyl,grp,m}=B,z=-.75,L=x1-x0,c=(x0+x1)/2;const k=L>2.4?'cylA':'cylB';PE(k,g,c,y,z);tag(B,t,1.3,.3,c,y,z+.58,g);const r=grp(0,0,0,g);PE(k+'r',r,c,y,z);return p=>{r.position.x=p*stroke}};
const hose=(g,B,pts)=>{const{T}=B,c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const m=new T.Mesh(new T.TubeGeometry(c,40,.06,8),B.mat(0x2f8fd8,0,.45));m.castShadow=true;g.add(m)};
const lamp3d=(g,B,x,y,r=.16)=>{const q=new B.T.MeshStandardMaterial({color:0x35503f,roughness:.3});B.add(new B.T.SphereGeometry(r,16,12),q,x,y,-1,g);PE('pilot',g,x,y,-1).scale.setScalar(r/.16);return v=>q.emissive.setHex(v?0x18ff70:0)};
const nextM=(s,n,msg)=>{s.m++;s.au=null;s.on=false;s.k=false;if(s.m>=n){s.m=n;s.ok1=true;toast('ผ่านครบทุกภารกิจ กดส่งตรวจได้เลย');return}toast(msg);s.W=[];s.res='';s.reset();s.re()};

// ==================== 16. นิวเมติกไฟฟ้า (รีเลย์) ====================
const EM=[
 {t:'AND: กด S1 และ S2 พร้อมกัน กระบอกจึงออก',f:(a,b)=>a&&b,nd:[['V1','a13','ไฟ +24V เข้าปุ่ม S1 (13)'],['a14','b13','ต่ออนุกรม: S1 (14) ไป S2 (13)'],['b14','y1','S2 (14) ไปโซลินอยด์ Y1'],['y2','Z1','ขา Y1 อีกด้านลง 0V']]},
 {t:'OR: กดปุ่มไหนก็ได้ กระบอกออก',f:(a,b)=>a||b,nd:[['V1','a13','ไฟ +24V เข้าปุ่ม S1 (13)'],['V2','b13','ไฟ +24V เข้าปุ่ม S2 (13)'],['a14','y1','ต่อขนาน: S1 (14) ไป Y1'],['b14','y1','ต่อขนาน: S2 (14) ไป Y1'],['y2','Z1','ขา Y1 อีกด้านลง 0V']]},
 {t:'ล็อกตัวเอง: แตะ S1 ครั้งเดียว ออกสุดแล้วกลับเอง',nd:[['V1','r1','+24V เข้าเซนเซอร์ a1 (หน้าสัมผัสปกติปิด)'],['r2','a13','เซนเซอร์ a1 ไปปุ่ม S1 (13)'],['a14','A1','S1 (14) ไปคอยล์รีเลย์ A1'],['A2','Z1','คอยล์ A2 ลง 0V'],['a13','k13','ล็อกตัวเอง: จุด 13 ของ S1 ไปหน้าสัมผัสรีเลย์ 13'],['k14','A1','ล็อกตัวเอง: รีเลย์ 14 กลับมาคอยล์ A1'],['V2','k23','+24V เข้าหน้าสัมผัสรีเลย์ 23'],['k24','y1','รีเลย์ 24 ไปโซลินอยด์ Y1'],['y2','Z2','ขา Y1 อีกด้านลง 0V']]}];
const epn=bench({id:'epn',n:'นิวเมติกไฟฟ้า',fl:4,x:1314,sign:'รีเลย์ลอจิก AND OR ล็อกตัวเอง',
 tm:{V1:[-4,13.2,'+24'],V2:[-3.3,13.2,'+24'],Z1:[-2.5,13.2,'0V'],Z2:[-1.8,13.2,'0V'],a13:[-.2,13.2,'13'],a14:[.5,13.2,'14'],b13:[1.7,13.2,'13'],b14:[2.4,13.2,'14'],A1:[3.7,13.2],A2:[4.35,13.2],k13:[5,13.2,'13'],k14:[5.65,13.2,'14'],k23:[6.3,13.2,'23'],k24:[6.95,13.2,'24'],y1:[-3.2,9.9,'Y1+'],y2:[-2.4,9.9,'Y1−'],r1:[4.4,9.9,'1'],r2:[5.1,9.9,'2']},
 join:[['V1','V2'],['Z1','Z2']],need(){return EM[Math.min(2,this.m||0)].nd},cols:[['V1',0xd42a2a],['Z1',0x2f6ea5]],col0:0xe0962b,clicks:[['pw',-2.9,14.9,.9],['s1',.15,14.9,.6],['s2',2.05,14.9,.6]],
 shock:['แก้สายขณะจ่ายไฟ','ปิดแหล่งจ่าย 24V ก่อนแก้สาย',10],stopFirst:'ปิดแหล่งจ่ายก่อนส่งตรวจ',
 build(g,B,z){const{box,cyl,m}=B;mcb3d(this,g,B,-2.9,14.9,2.6,'แหล่งจ่าย 24V');this.bt=[.15,2.05].map((x,i)=>{PE('btnbox',g,x,14.9,z+.1);this.tag(i?'ปุ่ม S2':'ปุ่ม S1',.95,.3,x,15.62,z+.37);return PE('btng',g,x,14.75,z+.45)});
  PE('relay',g,5.35,14.9,z+.2);this.arm=PE('relayarm',g,4.15,14.9,z+.55);this.tag('รีเลย์ K1',1.2,.32,5.7,15.2,z+.52);this.kl=lamp3d(g,B,6.9,14.5);
  PE('v52s',g,-2.2,11.2,z+.3);this.tag('วาล์ว 5/2 + โซลินอยด์ Y1',2.05,.27,-2.2,11.2,z+.73);this.yl=lamp3d(g,B,-3.7,11.75);
  this.cy=cyl3d(g,B,1.6,4.6,11.2,1.7,'กระบอก A');hose(g,B,[[-2.6,11.7,-1],[-2.2,12.3,-.6],[.4,12.35,-.6],[1.7,11.75,-.75]]);hose(g,B,[[-1.8,10.7,-1],[-1.2,10,-.6],[2.4,9.9,-.5],[4.4,10.7,-.75]]);
  PE('sensor',g,4.75,10.45,z+.4);this.tag('เซนเซอร์ a1 (NC)',1.4,.27,6,10.45,z+.1);this.sl=lamp3d(g,B,4.75,10.75,.1)},
 init(){this.on=true;this.m=0;this.fail=0;this.res='';this.reset()},keys:{Space:'pw',KeyT:'auto'},panel:()=>cmd('pw','แหล่งจ่าย 24V (Space)','go')+btn('KeyA','กด S1 (A)')+btn('KeyD','กด S2 (D)')+cmd('auto','ทดสอบอัตโนมัติ (T)','go'),
 cmd(c){if(c==='pw'){this.on=!this.on;this.au=null;if(this.on)for(const a of[0,1])for(const b of[0,1])for(const k of[0,1]){const n=this.net(this.ex(a,b,k,0));if(n('V1','Z1'))return this.trip('ลัดวงจร 24V ฟิวส์ขาด',10)}}
  if(c==='s1'||c==='s2')this.ps[c]=.6;if(c==='auto'){if(!this.on)return toast('เปิดแหล่งจ่ายก่อนทดสอบ');if(this.ok1)return;this.au={i:0,t:0,mk:[]};this.res=''}},
 pre(w){return w&&this.on&&!this.au?['ปิดแหล่งจ่ายก่อนต่อสาย','คลิกแหล่งจ่าย 24V หรือกด Space']:null},
 tick(dt,h){let a=h('KeyA')>0||this.ps.s1>0,b=h('KeyD')>0||this.ps.s2>0;const A=this.au,M=EM[Math.min(2,this.m)];
  if(A){A.t+=dt;if(M.f){a=!!(A.i&2);b=!!(A.i&1);if(A.t>1.1){const ok=(this.pos>.9)===!!M.f(a,b);A.mk.push(ok?'✓':'✗');A.t=0;A.i++;this.res=A.mk.join(' ');if(A.i>3){if(A.mk.every(x=>x==='✓'))return nextM(this,3,'ภารกิจผ่าน! ถอดสายให้แล้ว เริ่มวงจรถัดไป');this.fail++;this.au=null;toast('ตารางความจริงยังไม่ตรง ดูช่องที่เป็น ✗',1)}}}
   else{a=A.t<.3;b=false;if(this.pos>=.98)A.up=1;if(A.up&&this.pos<=0&&!this.k){this.res='✓';return nextM(this,3,'')}if(A.t>5){this.fail++;this.au=null;this.res='✗';toast(A.up?'ออกแล้วไม่กลับ: เซนเซอร์ a1 ต้องตัดวงจรล็อก':this.pos>0?'ออกไม่สุด: ตรวจวงจรล็อกตัวเอง 13–14':'กระบอกไม่ขยับ: ตรวจคอยล์และหน้าสัมผัส 23–24',1)}}}
  this.a_=a;this.b_=b;let y=false;if(this.on){let n=this.net(this.ex(a,b,this.k,this.pos>=.98));this.k=n('A1','V1')&&n('A2','Z1')||n('A2','V1')&&n('A1','Z1');n=this.net(this.ex(a,b,this.k,this.pos>=.98));y=n('y1','V1')&&n('y2','Z1')||n('y2','V1')&&n('y1','Z1')}else this.k=false;
  this.y=y;this.pos=clamp(this.pos+(y?1:-1)*dt*1.7,0,1)},
 run(){return this.on?['กด T ทดสอบอัตโนมัติ','หรือกด A และ D ลองเองก่อน']:['เปิดแหล่งจ่าย 24V','กด Space แล้วทดสอบวงจร']},
 extra(){return[['ปิดไฟก่อนแก้สายทุกครั้ง',!this.pen.length],['ผ่านการทดสอบโดยไม่ผิดเลย',!this.fail]]},frac(){return this.m/3},
 hud(){return[['ภารกิจ '+Math.min(3,this.m+1)+' / 3',['AND','OR','ล็อกตัวเอง'][Math.min(2,this.m)]],['S1 S2 K1 Y1',[this.a_,this.b_,this.k,this.y].map(v=>v?1:0).join('  ')],[this.m<2?'ผลที่ 00 01 10 11':'ผลทดสอบ',this.res||'–']]},
 snd(){return[0,this.pos>0&&this.pos<1?1500:0]},draw(){lever(this);this.cy(this.pos);this.kl(this.k);this.yl(this.y);this.sl(this.pos>=.98);this.arm.position.z=this.Z+(this.k?.45:.58);[this.a_,this.b_].forEach((v,i)=>this.bt[i].position.z=this.Z+(v?.35:.47))},
 goalT:'ผ่าน 3 ภารกิจลอจิก',tip:'อนุกรม = AND, ขนาน = OR, หน้าสัมผัสปกติปิด = NOT ส่วนการล็อกตัวเองคือหน่วยความจำของวงจร'});
epn.ex=(a,b,k,s)=>[...(a?[['a13','a14']]:[]),...(b?[['b13','b14']]:[]),...(k?[['k13','k14'],['k23','k24']]:[]),...(s?[]:[['r1','r2']])];
epn.reset=function(){this.k=false;this.pos=0;this.y=false;this.au=null};

// ==================== 17. ลอจิกเกตควบคุมลำดับ ====================
const LM=[
 {t:'A ออกเมื่อกด S1 และไม่ได้กดฉุกเฉิน E',nd:[['iE','n1','E เข้าเกต NOT'],['iS','g1a','S1 เข้าเกต AND'],['n1q','g1b','ออกจาก NOT เข้า AND อีกขา'],['g1q','YA','ออกจาก AND ไปวาล์ว A']]},
 {t:'แตะ S1 ครั้งเดียว A ออกสุดแล้วกลับเอง',nd:[['iS','fS','S1 เข้าขา S (ตั้งค่า) ของ SR ตัวที่ 1'],['a1','fR','เซนเซอร์ a1 เข้าขา R (ล้างค่า)'],['fQ','YA','Q ไปวาล์ว A']]},
 {t:'ลำดับ A+ B+ A− B− จากการแตะ S1 ครั้งเดียว',nd:[['iS','g1a','S1 เข้าเกต AND'],['b0','g1b','b0 (B อยู่ในสุด) เข้า AND เป็นเงื่อนไขเริ่ม'],['g1q','fS','AND ไปขา S ของ SR 1'],['b1','fR','b1 (B ออกสุด) ไปขา R ของ SR 1'],['fQ','YA','Q ของ SR 1 ไปวาล์ว A'],['a1','hS','a1 (A ออกสุด) ไปขา S ของ SR 2'],['a0','hR','a0 (A กลับสุด) ไปขา R ของ SR 2'],['hQ','YB','Q ของ SR 2 ไปวาล์ว B']]}];
const OUTS=['iS','iE','a0','a1','b0','b1','n1q','g1q','o1q','fQ','hQ'],SYM={g1a:'g1b',g1b:'g1a',o1a:'o1b',o1b:'o1a'};
const logic=bench({id:'logic',n:'บอร์ดลอจิกเกต',fl:4,x:1358,sign:'ลำดับ A+ B+ A− B−',metal:1,tz:.21,nm:{n1:'ขาเข้า NOT',n1q:'ขาออก NOT',g1a:'ขา 1 ของ AND',g1b:'ขา 2 ของ AND',g1q:'ขาออก AND',fS:'ขา S ของ SR 1',fR:'ขา R ของ SR 1',fQ:'ขา Q ของ SR 1',hS:'ขา S ของ SR 2',hR:'ขา R ของ SR 2',hQ:'ขา Q ของ SR 2',YA:'วาล์ว A',YB:'วาล์ว B'},rad:.06,
 tm:{iS:[-2.6,15,'S1'],iE:[-2.6,14,'E'],a0:[-2.6,12.9],a1:[-2.6,12],b0:[-2.6,11.1],b1:[-2.6,10.2],n1:[-.7,14.9,'in'],n1q:[.8,14.9,'out'],g1a:[-.7,13.5,'1'],g1b:[-.7,12.7,'2'],g1q:[.8,13.1,'out'],o1a:[-.7,11.3,'1'],o1b:[-.7,10.5,'2'],o1q:[.8,10.9,'out'],fS:[2.4,13.7,'S'],fR:[2.4,12.9,'R'],fQ:[3.9,13.3,'Q'],hS:[2.4,11.3,'S'],hR:[2.4,10.5,'R'],hQ:[3.9,10.9,'Q'],YA:[5.3,13.3,'YA'],YB:[5.3,10.9,'YB']},
 need(){return LM[Math.min(2,this.m||0)].nd},cols:[],col0:0x3a454d,clicks:[['s1',-3.6,15,.45],['e',-3.6,14,.4]],shock:['แก้สายขณะเดินระบบ','หยุดระบบก่อนแก้สาย',10],stopFirst:'หยุดระบบก่อนส่งตรวจ',
 build(g,B,z){const{box,cyl,m}=B;PE('ctrl2',g,-3.2,14.45,z-.02);this.b1_=PE('btng',g,-3.6,15,z+.35);this.b1_.scale.setScalar(.78);this.b2_=PE('btnr',g,-3.6,14,z+.35);this.b2_.scale.setScalar(.86);PE('sens4',g,-3.2,11.45,z-.02);[['A กลับสุด',12.9],['A ออกสุด',12],['B กลับสุด',11.1],['B ออกสุด',10.2]].forEach(([t,y])=>this.tag(t,1.05,.28,-3.65,y,z+.16));
  const G=(t,x,y,w,h,c)=>{box(w,h,.35,B.mat(c,.1,.5),x,y,z+.0,g,.1);this.tag(t,t.length*.2+.2,.36,x,y,z+.2)};G('NOT',.05,14.9,2.1,.85,0xd9534a);G('AND',.05,13.1,2.1,1.65,0x2f6ea5);G('OR',.05,10.9,2.1,1.65,0x2c8a5a);G('SR 1',3.15,13.3,2.1,1.65,0x7a52a8);G('SR 2',3.15,10.9,2.1,1.65,0x7a52a8);
  this.cA=cyl3d(g,B,5.1,7,14.9,1.1,'กระบอก A');this.cB=cyl3d(g,B,5.1,7,9.5,1.1,'กระบอก B');for(const y of[13.3,10.9])PE('v52',g,5.5,y,z+.05).scale.set(.62,.66,.5);this.tag('วาล์ว A',.75,.28,6.75,13.3,z+.05);this.tag('วาล์ว B',.75,.28,6.75,10.9,z+.05);hose(g,B,[[5.9,13.7,-1.1],[5.6,14.1,-.7],[5.3,14.5,-.75]]);hose(g,B,[[5.9,10.5,-1.1],[5.6,10.2,-.7],[5.3,9.9,-.75]])},
 init(){this.on=false;this.m=0;this.fail=0;this.res='';this.E=false;this.reset()},keys:{Space:'pw',KeyT:'auto',KeyD:'e'},panel:()=>cmd('pw','เดิน / หยุดระบบ (Space)','go')+btn('KeyA','กด S1 (A)')+cmd('e','ฉุกเฉิน E (D)')+cmd('auto','ทดสอบอัตโนมัติ (T)','go'),
 cmd(c){if(c==='pw'){this.on=!this.on;this.au=null}if(c==='s1')this.ps.s1=.5;if(c==='e')this.E=!this.E;if(c==='auto'){if(!this.on)return toast('เดินระบบก่อนทดสอบ');if(this.ok1)return;this.reset();this.au={i:0,t:0,mk:[],ev:[]};this.res=''}},
 pre(w){return w&&this.on&&!this.au?['หยุดระบบก่อนต่อสาย','กด Space']:null},
 tick(dt,h){let s=h('KeyA')>0||this.ps.s1>0,e=this.E;const A=this.au,m=Math.min(2,this.m);if(A){A.t+=dt;if(m===0){s=!!(A.i&2);e=!!(A.i&1)}else{s=A.t<.3;e=false}}
  const v=this.v;v.iS=s;v.iE=e;v.a0=this.pa<=.02;v.a1=this.pa>=.98;v.b0=this.pb_<=.02;v.b1=this.pb_>=.98;const I=k=>{const w=this.W.find(w=>w.b===k);return!!(w&&v[w.a])};
  if(this.on)for(let i=0;i<5;i++){v.n1q=!I('n1');v.g1q=I('g1a')&&I('g1b');v.o1q=I('o1a')||I('o1b');v.fQ=I('fR')?false:I('fS')||v.fQ;v.hQ=I('hR')?false:I('hS')||v.hQ}else for(const k of['n1q','g1q','o1q','fQ','hQ'])v[k]=false;
  v.YA=this.on&&I('YA');v.YB=this.on&&I('YB');for(const k of['n1','g1a','g1b','o1a','o1b','fS','fR','hS','hR'])v[k]=this.on&&I(k);const oa=this.pa,ob=this.pb_;this.pa=clamp(oa+(v.YA?1:-1)*dt*1.5,0,1);this.pb_=clamp(ob+(v.YB?1:-1)*dt*1.5,0,1);
  if(!A)return;const ev=(o,n,L)=>{const q=n>=.98&&o<.98?'+':n<=.02&&o>.02?'−':'';if(!q)return;if(A.ev.length&&A.t-A.lt<.25)A.ev[A.ev.length-1]+='พร้อม'+L+q;else A.ev.push(L+q);A.lt=A.t};ev(oa,this.pa,'A');ev(ob,this.pb_,'B');const bad=t=>{this.fail++;this.au=null;toast(t,1)};
  if(m===0){if(A.t>1.2){A.mk.push((this.pa>.9)===(s&&!e)?'✓':'✗');this.res=A.mk.join(' ');A.t=0;if(++A.i>3){if(A.mk.every(x=>x==='✓'))return nextM(this,3,'ภารกิจผ่าน! ต่อไปใช้ SR เป็นหน่วยความจำ');bad('ตารางความจริงยังไม่ตรง ดูช่องที่เป็น ✗')}}}
  else{const want=m===1?'A+ A−':'A+ B+ A− B−';this.res=A.ev.join(' ');if(this.res===want&&!v.YA&&!v.YB)return nextM(this,3,'ภารกิจผ่าน! ต่อไปคุม 2 กระบอกเป็นลำดับ');if(A.t>7||!want.startsWith(this.res))bad(this.res?`ได้ลำดับ ${this.res} แต่ต้องการ ${want}`:'กระบอกไม่ขยับ ตรวจเส้นทางจาก S1 ไปวาล์ว')}},
 run(){return this.on?['กด T ทดสอบอัตโนมัติ','สายสีเขียวคือสัญญาณ 1 สายสีเทาคือ 0']:['เดินระบบ','กด Space แล้วทดสอบลอจิก']},
 extra(){return[['หยุดระบบก่อนแก้สายทุกครั้ง',!this.pen.length],['ผ่านการทดสอบโดยไม่ผิดเลย',!this.fail]]},frac(){return this.m/3},
 hud(){return[['ภารกิจ '+Math.min(3,this.m+1)+' / 3',['AND + NOT','หน่วยความจำ SR','ลำดับ 2 กระบอก'][Math.min(2,this.m)]],['ระบบ',this.on?'เดินอยู่':'หยุด'],['E',this.v.iE?'1':'0'],[this.m?'ลำดับที่ได้':'ผลที่ S1E = 00 01 10 11',this.res||'–']]},
 snd(){return[0,(this.pa>0&&this.pa<1)||(this.pb_>0&&this.pb_<1)?1500:0]},
 draw(){this.cA(this.pa);this.cB(this.pb_);this.b1_.position.z=this.Z+(this.v.iS?.22:.35);this.b2_.position.z=this.Z+(this.v.iE?.22:.35);if(this.on)for(const k in this.sc)this.sc[k].material.emissive.setHex(this.v[k]?0x10d860:0);this.wg.children.forEach(o=>{const w=this.W[o.userData.w];o.material.color.setHex(this.on&&this.v[w.a]?0x18c95f:{f:0x7a52a8,h:0x7a52a8,g:0x2f6ea5,n:0xd9534a,o:0x2c8a5a,a:0xe0962b,b:0xe0962b,i:0x4a565f}[w.a[0]])})},
 goalT:'ผ่าน 3 ภารกิจลอจิก',tip:'SR คือหน่วยความจำ 1 บิต ใช้เซนเซอร์ของขั้นก่อนหน้าเป็นตัวสั่งขั้นถัดไป คือหลักเดียวกับการเขียนโปรแกรม PLC แบบลำดับ'});
logic.reset=function(){this.v=Object.fromEntries(['iS','iE','a0','a1','b0','b1','n1q','g1q','o1q','fQ','hQ'].map(k=>[k,false]));this.pa=0;this.pb_=0;this.au=null};
logic.chk=function(){return LM[Math.min(2,this.m||0)].nd.map(q=>this.W.some(w=>w.a===q[0]&&w.b===q[1])||(SYM[q[1]]&&this.W.some(w=>w.a===q[0]&&w.b===SYM[q[1]])))};
logic.colr=()=>0x4a565f;
logic.link=function(a,b){if(this.on)return this.shock();const oa=OUTS.includes(a),ob=OUTS.includes(b);if(oa===ob)return toast(oa?'ทั้งสองจุดเป็นขาออก ต้องลากจากขาออกไปขาเข้า':'ทั้งสองจุดเป็นขาเข้า ต้องมีขาออกหนึ่งจุด',1);if(ob)[a,b]=[b,a];const i=this.W.findIndex(w=>w.b===b);if(i>=0){this.W.splice(i,1);toast('ขาเข้ารับได้สายเดียว แทนสายเดิมให้แล้ว')}this.W.push({a,b});this.a=null;this.re()};

// ==================== 24–25. ศูนย์ซ่อม: หาจุดเสีย ====================
// ใช้บอร์ดเดิมที่ต่อสายครบแล้ว สุ่มจุดเสีย 3 เคส ให้วัด หาสาเหตุ แล้วเปลี่ยนเฉพาะตัวที่เสีย
const pickN=a=>a[Math.random()*a.length|0];
const repair=(src,o)=>{const s=bench({...src.o,id:o.id,n:o.n,x:o.x,sign:o.sign,need:[],pre:()=>null,liveStart:false,keys:{...src.o.keys,KeyT:undefined}});const R=src.o,NW=R.need.map(q=>[q[0],q[1]]);
 const inA=s.init,T0=R.tick;s.flt=true;s.X=function(...a){const k={ol:'o95',stop:'p11',start:'p23',aux:'k13'}[this.F];return mot3o.ex(...a).filter(p=>p[0]!==k)};if(src.bad)s.bad=src.bad;
 s.net=function(ex=[]){const p={},f=k=>p[k]===k?k:f(p[k]);for(const k in R.tm)p[k]=k;const L=[...(R.join||[]),...ex];this.W.forEach((w,i)=>{if(this.raw||this.F!=='w'+i)L.push([w.a,w.b])});for(const j of L)p[f(j[0])]=f(j[1]);return(a,b)=>f(a)===f(b)};
 const c0=s.colr;s.colr=function(a,b){this.raw=true;const c=c0.call(this,a,b);this.raw=false;return c};s.chk=()=>[];s.cam={t:[.9,13.8,-1],a:0,e:.05,r:18.5};
 s.init=function(){this.r=-1;this.F0=[];this.F=null;this.part=null;this.a=null;this.W=[];inA.call(this);this.W=NW.map(q=>({a:q[0],b:q[1]}));this.re();this.nm=0;this.next()};
 s.next=function(){this.r++;this.m=this.r;if(this.r>=3){this.ok1=true;this.on=false;this.rpm=0;this.pr=null;toast('ซ่อมครบ 3 เคส กดส่งงานได้เลย');return}this.on=false;this.ok1=false;this.pr=null;this.ms=false;o.reset.call(this);const c=o.pick(this.r,this.F0||[]);this.F=c.f;this.F0=[...(this.F0||[]),c.f];this.say=c.t;if(this.r)toast('ซ่อมถูกจุด! เคสต่อไป: '+c.t)};
 s.cut=function(i){if(this.on)return this.shock();this.change('w'+i,5,'สาย')};
 s.change=function(f,p,w){if(this.ok1)return;if(this.F===f)this.F=null;else this.pen.push([`เปลี่ยน${w}ที่ไม่ได้เสีย`,p]);toast('เปลี่ยนแล้ว เดินเครื่องทดสอบว่าหายหรือยัง')};
 s.tick=function(dt,h){for(const k in this.ps)this.ps[k]=Math.max(0,this.ps[k]-dt);if(this.r<3){T0.call(this,dt,h);if(this.ok1){this.ok1=false;this.next()}}};
 const P0=s.press;s.press=function(k){if(k==='KeyE'||k==='KeyT')return;P0.call(this,k)};const C0=s.cmd;s.cmd=function(c,v){if(c==='undo'||c==='test')return;if(c==='part'){this.part=v;return}if(c==='fix'){if(this.on)return this.shock();if(!this.part||this.part==='-')return toast('เลือกอะไหล่ก่อน');return this.change(this.part,10,'อะไหล่')}return C0.call(this,c,v)};
 s.trip=function(t){this.on=false;toast(t,1)};
 s.panel=()=>o.panel()+sel('part','อะไหล่',[['-','เลือก…'],...o.parts],'-')+cmd('fix','เปลี่ยน / รีเซ็ต')+cmd('send','ส่งงาน','pri');
 s.guide=function(){return this.r>=3?[this.on?R.stopFirst:'ซ่อมครบแล้ว กดส่งงาน','',1]:[`เคส ${this.r+1} จาก 3: “${this.say}”`,o.how,this.r/3]};
 s.hud=function(){return[...o.hud.call(this)]};
 s.send=function(){if(this.on)return toast(R.stopFirst);const m=Math.min(3,this.r),a=m*25,b=Math.min(3,this.nm)*5,c=this.pen.length?0:10;done(a+b+c-this.pen.reduce((x,p)=>x+p[1],0),[[`ซ่อมสำเร็จ ${m} จาก 3 เคส`,a+'/75'],['วัดก่อนเปลี่ยนทุกเคส',b+'/15'],['ไม่เปลี่ยนผิดตัวเลย',c+'/10'],...this.pen.map(p=>[p[0],'-'+p[1]])],o.tip)};
 s.mark=function(){if(!this.ms&&this.r<3){this.ms=true;this.nm++}};return s};

const WI=t=>mot3.o.need.findIndex(q=>q[0]+'-'+q[1]===t);
const FC=[['กด START แล้วเงียบ ไม่มีอะไรดูดเลย',()=>[...['L1-o95','o96-p11','p12-p23','p24-A1','A2-N'].map(t=>'w'+WI(t)),'coil','ol','start','stop']],['กด START ติด แต่พอปล่อยปุ่มก็ดับ',()=>['w'+WI('p23-k13'),'w'+WI('k14-p24'),'aux']],['คอนแทคเตอร์ดูด แต่มอเตอร์ครางไม่หมุน',()=>[...['L2-k3','L3-k5','T1-U','T2-V','T3-W'].map(t=>'w'+WI(t)),'pole']],['มอเตอร์หมุนปกติ แต่แตะตัวถังแล้วไฟจี๊ด',()=>['w'+WI('G-PE')]]];
const PHS={L1:[230,0],L2:[-115,-199.2],L3:[-115,199.2],N:[0,0],G:[0,0]};
const fmot=repair(mot3,{id:'fmot',n:'ซ่อมมอเตอร์',x:1008,sign:'หาจุดเสียด้วยมิเตอร์ 3 เคส',
 pick(r){const c=r===0?0:r===1?pickN([1,2]):pickN([0,1,2,3]);return{f:pickN(FC[c][1]()),t:FC[c][0]}},reset(){this.k=false;this.was=false;this.held=0;this.rpm=0;this.hum=0;this.ls=false;this.dir=0},
 parts:[['coil','คอยล์ K1'],['aux','หน้าสัมผัสช่วย 13–14'],['ol','รีเซ็ตโอเวอร์โหลด'],['start','ปุ่ม START'],['stop','ปุ่ม STOP'],['pole','เบรกเกอร์ขั้ว L2'],['motor','มอเตอร์']],
 panel:()=>cmd('mcb','เบรกเกอร์ (Space)','go')+btn('KeyD','START (D)')+btn('KeyA','STOP (A)'),
 how:'ลากสองขั้วเพื่อวัด (มีไฟ = V, ปิดไฟ = Ω) เจอแล้วปิดไฟ คลิกสายที่ขาด หรือเลือกอะไหล่',
 hud(){return[['ไฟ',this.on?'มีไฟ':'ปิด'],['K1',this.k?'ดูดแล้ว':'ปล่อย'],['มอเตอร์',Math.abs(this.rpm)<30?(this.hum?'คราง':'หยุด'):Math.round(Math.abs(this.rpm))+' rpm'],['มิเตอร์'+(this.pr?` ${mot3.o.tm[this.pr[0]][2]||this.pr[0]} – ${mot3.o.tm[this.pr[1]][2]||this.pr[1]}`:''),this.pr?this.read():'ลากเพื่อวัด']]},
 tip:'ไล่จากต้นทางไปปลายทางทีละจุด จุดที่ไฟหายไปคือก่อนถึงจุดเสีย และจุดที่เสียแบบเปิดวงจรจะมีแรงดันตกคร่อมเต็ม'});
fmot.grab=()=>true;fmot.link=function(a,b){this.pr=[a,b];this.mark();this.pvw()};fmot.pick=function(k){if(k[0]==='#')return this.cmd(k.slice(1));if(!this.a)this.a=k;else{const a=this.a;this.a=null;if(a!==k)this.link(a,k)}};
fmot.undrag=function(){this.pvw()};fmot.pvw=function(){clearG(this.pv);if(!this.pr)return;const T=this.B.T,M=mot3.o.tm,a=M[this.pr[0]],b=M[this.pr[1]];this.pr.forEach((k,i)=>{const p=M[k],m=new T.Mesh(new T.ConeGeometry(.14,.9,12),this.B.mat(i?0x15181b:0xe0322b,0,.4));m.rotation.x=-Math.PI/2;m.position.set(p[0],p[1],-.45);this.pv.add(m)});const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(a[0],a[1],0),new T.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2+.4,1),new T.Vector3(b[0],b[1],0)]),24,.045,8),this.B.mat(0xffc917,0,.5));this.pv.add(q)};
fmot.read=function(){const[a,b]=this.pr,st=this.st,sp=this.sp;if(this.on){const n=this.net(this.X(this.k,st,sp)),dir=k=>{for(const p in PHS)if(!(p==='L2'&&this.F==='pole')&&n(k,p))return PHS[p];return null},pot=k=>{let p=dir(k);if(p)return p;if(this.F!=='coil'){if(n(k,'A1'))p=dir('A2');else if(n(k,'A2'))p=dir('A1');if(p)return p}const U=['U','V','W'];if(U.some(u=>n(k,u))){const q=U.map(dir).filter(Boolean);if(q.length)return[q.reduce((s,v)=>s+v[0],0)/q.length,q.reduce((s,v)=>s+v[1],0)/q.length]}return null},x=pot(a),y=pot(b);return x&&y?Math.round(Math.hypot(x[0]-y[0],x[1]-y[1]))+' V':'0 V'}
 const E=[...this.X(false,st,sp).map(p=>[...p,.1])];this.W.forEach((w,i)=>{if(this.F!=='w'+i)E.push([w.a,w.b,.1])});if(this.F!=='coil')E.push(['A1','A2',480]);for(const u of['U','V','W'])E.push([u,'*',3]);const D={[a]:0};for(let i=0;i<40;i++)for(const[p,q,r]of E){if(D[p]+r<(D[q]??1e9))D[q]=D[p]+r;if(D[q]+r<(D[p]??1e9))D[p]=D[q]+r}const r=D[b];return r===undefined?'OL (ขาด)':r<2?r.toFixed(1)+' Ω บี๊บ':Math.round(r)+' Ω'};

const fpneu=repair(pneu,{id:'fpneu',n:'ซ่อมนิวเมติก',x:1402,sign:'หาจุดเสียด้วยเกจวัดลม 3 เคส',
 pick(r,u){const W=['S1-v1','S2-p1','p2-v14','v4-f1','f2-cA','v2-cB'].map(t=>'w'+pneu.o.need.findIndex(q=>q[0]+'-'+q[1]===t)),f=pickN((r===0?W:r===1?['pb','pil','flow','reg']:[...W,'pb','pil','flow','reg','seal']).filter(x=>!u.includes(x)));return{f,t:pickN(['กดปุ่มแล้วกระบอกไม่ออก','เครื่องหนีบชิ้นงานไม่ทำงาน','เมื่อวานยังใช้ได้ วันนี้กระบอกนิ่งสนิท'])}},
 reset(){this.p=0;this.set=5.5;this.fv='2';this.pos=0;this.cyc=0;this.full=false;this.lk=0;this.pil=false},parts:[['pb','วาล์วปุ่มกด 3/2'],['pil','สปูลวาล์ว 5/2'],['flow','วาล์วหรี่'],['seal','ซีลกระบอกลม'],['reg','ชุดปรับลม']],
 panel:()=>cmd('air','เปิด / ปิดลมหลัก (Space)','go')+btn('KeyD','กดปุ่มค้าง (D)'),how:'คลิกพอร์ตเพื่อวัดลม กด D ค้างดูว่าลมหายช่วงไหน เจอแล้วปิดลม คลิกสายที่ตัน หรือเลือกอะไหล่',
 hud(){return[['ลมหลัก',this.on?'เปิด':'ปิด'],['ก้านสูบ',Math.round(this.pos*100)+'%'],['ทดสอบ',Math.min(2,this.cyc)+' / 2 รอบ'],['เกจที่ '+(this.pr?NMP[this.pr]:'–'),this.pr?this.prs(this.pr).toFixed(1)+' bar':'คลิกพอร์ตเพื่อวัด']]},
 tip:'มีลมเข้าแต่ไม่มีลมออก แปลว่าตัวนั้นเสีย มีลมที่ต้นสายแต่ปลายสายไม่มี แปลว่าสายตัน ถ้าลมถึงกระบอกครบแต่ไม่ขยับ ให้สงสัยซีล'});
const NMP={S1:'ลม 1',S2:'ลม 2',p1:'ปุ่มกด 1',p2:'ปุ่มกด 2',v14:'วาล์ว 14',v1:'วาล์ว 1',v4:'วาล์ว 4',v2:'วาล์ว 2',f1:'วาล์วหรี่ เข้า',f2:'วาล์วหรี่ ออก',cA:'กระบอก A',cB:'กระบอก B'};
fpneu.grab=()=>true;fpneu.drag=()=>{};fpneu.link=()=>{};fpneu.pick=function(k){if(k[0]==='#')return this.cmd(k.slice(1));this.pr=k;this.a=k;this.mark()};
fpneu.prs=function(k){const n=this.net(),p=this.p;const v={S1:p,S2:p};v.p1=n('S2','p1')?p:0;v.v1=n('S1','v1')?p:0;v.p2=this.pb&&this.F!=='pb'?v.p1:0;v.v14=n('p2','v14')?v.p2:0;const sh=v.v14>2&&this.F!=='pil';v.v4=sh?v.v1:0;v.v2=sh?0:v.v1;v.f1=n('v4','f1')?v.v4:0;v.f2=this.F==='flow'?0:v.f1;v.cA=n('f2','cA')?v.f2:0;v.cB=n('v2','cB')?v.v2:0;return v[k]||0};

return[saw,drill,mill,tap,grind,weld,meas,mic9,wire,volt,mot1,mot3,pneu,hyd,epn,logic,fmot,fpneu,...(window.makeTools?.(K,{btn,cmd,tag})||[]),...(window.makeLifts?.(K,{btn,cmd})||[]),...(window.makeFork?.(K,{btn,cmd})||[]),...(window.makeCranes?.(K,{btn,cmd})||[]),...(window.makeElec?.(K,{btn,cmd,tag,bench,repair,clearG})||[])]};
