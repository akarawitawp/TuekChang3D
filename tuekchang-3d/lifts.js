// งานบนที่สูง (ชั้น 1): รถกระเช้า X-Lift และ Boom lift
// พิกัดในลาน lx,lz เทียบกับกลางลาน, hh = ทิศหัวรถ (0 = +z), หน่วย 1 = 100 มม.
window.makeLifts=(K,{btn,cmd})=>{
const {toast,done}=K,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),PI=Math.PI,G=(l,v,a,b)=>({l,v,a,b}),VN=['บุคคลที่ 1','ด้านนอก'],now=()=>performance.now();
const inB=(b,x,y,z,g=0)=>x>b[0]-g&&x<b[3]+g&&y>b[1]-g&&y<b[4]+g&&z>b[2]-g&&z<b[5]+g;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// ---------- ส่วนที่สองคันใช้ร่วมกัน ----------
const base=o=>Object.assign({fl:1,h:4,vm:0,yard:true,arrows:false,get fov(){return this.vm===0?66:0},
 open(){K.fog?.(95,260);document.body.classList.toggle('lf',this.vm===0);document.body.classList.add('yd')},
 init(){Object.assign(this,{lx:this.S0[0],lz:this.S0[1],hh:this.S0[2],v:0,s:0,spin:0,cd:0,pen:[],horn:false,gate:false,hook:false,moved:false,end:0,oa:0,oe:0,ja:0,js:0,f1:0,f2:0,wk:0,pg:0,va:this.VA,ve:.42,al:0,tg:this.TG.map(()=>false)});this.reset();this.shx=this.x+this.lx;this.shz=this.z+this.lz},
 busy(){return Math.abs(this.v)>.5||this.up()},
 close(){xl.rf.visible=true;K.fog?.(60,170);document.body.classList.remove('lf','yd');K.face=1;this.mn.hide.forEach(q=>q.visible=true);this.init();this.draw(.01)},
 cmd(c){if(c==='send')this.fin();if(c==='view'){this.vm=1-this.vm;this.oa=this.oe=0;this.open();const b=document.querySelector('#f2 [data-c=view]');if(b)b.textContent='มุมมอง: '+VN[this.vm]+' (O)'}},
 press(k){if(k==='KeyT'){this.horn=true;K.beep?.();toast('ปี๊น ปี๊น!')}if(k==='KeyO')this.cmd('view');
  if(k==='KeyG'){if(this.gate&&this.up())return toast('ห้ามเปิดประตูราวขณะอยู่บนที่สูง',1);this.gate=!this.gate;K.click?.();toast(this.gate?'ปิดประตูราวแล้ว':'เปิดประตูราว')}
  if(k==='KeyH'){if(this.hook&&this.up())return toast('ห้ามปลดสายนิรภัยขณะอยู่บนที่สูง',1);this.hook=!this.hook;K.click?.();toast(this.hook?'คล้องสายนิรภัยกับจุดยึดแล้ว':'ปลดสายนิรภัย')}
  if(k==='KeyF'&&this.near()<0)toast('ยังเอื้อมไม่ถึง ดูช่องเป้าหมายแล้วขยับเข้าไปอีก',1)},
 P(q,n){if(!this.pen.some(p=>p[0]===q))this.pen.push([q,n])},
 ready(){if(this.moved)return;this.moved=true;const m=[];if(!this.gate){this.P('ไม่ปิดประตูราวก่อนใช้งาน',10);m.push('ปิดประตูราว (G)')}if(!this.hook){this.P('ไม่คล้องสายนิรภัยก่อนใช้งาน',15);m.push('คล้องสายนิรภัย (H)')}if(!this.horn){this.P('ไม่บีบแตรก่อนเคลื่อนรถ',5);m.push('บีบแตร (T)')}if(m.length)toast('ลืม: '+m.join(', '),1)},
 bump(e){if(this.cd<=0){this.pen.push([e[0],e[1]]);toast(e[0]+' ถอยกลับทางเดิม',1);K.thud?.();this.al=1}this.cd=1.3},
 try(p){const e=this.hit({...this.pose(),...p});if(e){this.bump(e);return false}Object.assign(this,p);return true},
 tick(dt,k){if(this.end){this.end+=dt;if(this.end>1.4)this.fin();return}this.cd-=dt;this.al=Math.max(0,this.al-dt);
  const a=(k('KeyW')?1:0)-(k('KeyS')?1:0),st=(k('KeyD')?1:0)-(k('KeyA')?1:0),mx=this.up()?3.5:13;this.ja=a;this.js=st;if(a)this.ready();
  this.v=a?cl(this.v+a*(a*this.v<0?26:9)*dt,-Math.min(9,mx),mx):this.v*Math.max(0,1-dt*5);if(Math.abs(this.v)<.05&&!a)this.v=0;this.s+=(st*.95-this.s)*Math.min(1,dt*4);
  if(this.v){const hh=this.hh-Math.tan(this.s)*this.v/this.WB*dt;if(this.try({lx:this.lx+Math.sin(hh)*this.v*dt,lz:this.lz+Math.cos(hh)*this.v*dt,hh}))this.spin+=this.v*dt;else this.v=0}
  this.move(dt,k);
  const i=this.near();this.wk=0;if(k('KeyF')&&i>=0&&!this.v){this.ready();this.wk=1;this.wi=i;this.pg+=dt/2.4;if(this.pg>=1){this.pg=0;this.tg[i]=true;K.beep?.();toast(this.TG[i][3]+' เสร็จแล้ว')}}else this.pg=Math.max(0,this.pg-dt*.6);
  if(this.tg.every(Boolean)&&this.parked()&&!this.v)this.end=.01},
 // เป้าหมาย: เอื้อมถึงเมื่ออยู่ในกรอบกระเช้าบวกช่วงแขน และสูงพอดีมือ
 near(){return this.TG.findIndex((t,i)=>!this.tg[i]&&this.can(t))},
 rel(t){const b=this.bk(),dx=t[0]-b.x,dz=t[2]-b.z,s=Math.sin(b.a),c=Math.cos(b.a);return{f:dx*s+dz*c,r:-(dx*c-dz*s),u:t[1]-b.y}},
 can(t){const q=this.rel(t);return Math.abs(q.f)<this.RF&&Math.abs(q.r)<this.RR&&q.u>9&&q.u<20},
 next(){const b=this.bk();let j=-1,d=1e9;this.TG.forEach((t,i)=>{const q=Math.hypot(t[0]-b.x,t[2]-b.z);if(!this.tg[i]&&q<d){d=q;j=i}});return j},
 aim(){const i=this.next();if(i<0){const d=Math.hypot(this.lx-this.S0[0],this.lz-this.S0[1]);return this.parked()?'จอดเรียบร้อย':`กลับช่องจอด อีก ${(d/10).toFixed(1)} ม.`}const q=this.rel(this.TG[i]),m=v=>(Math.abs(v)/10).toFixed(1),A=[];if(Math.abs(q.f)>=this.RF)A.push((q.f>0?'หน้า ':'หลัง ')+m(q.f));if(Math.abs(q.r)>=this.RR)A.push((q.r>0?'ขวา ':'ซ้าย ')+m(q.r));if(q.u>=20)A.push('ขึ้นอีก '+m(q.u-18));if(q.u<=9)A.push('ลงอีก '+m(11-q.u));return A.length?A.join(' · ')+' ม.':'เอื้อมถึง กด F ค้าง'},
 fin(){const n=this.tg.filter(Boolean).length,pk=n===3&&this.parked()?25:0;done(n*25+pk-this.pen.reduce((s,p)=>s+p[1],0),[[`ทำงานบนที่สูงเสร็จ ${n} จาก 3 จุด`,n*25+'/75'],['ลดสุดแล้วจอดในช่อง',pk+'/25'],...this.pen.map(p=>[p[0],'-'+p[1]])],this.TIP)},
 guide(){const n=this.tg.filter(Boolean).length;if(!this.moved&&!(this.gate&&this.hook&&this.horn))return['เตรียมตัวก่อนขึ้นที่สูง',`${this.gate?'✓':'○'} ปิดประตูราว (G)  ${this.hook?'✓':'○'} คล้องสายนิรภัย (H)  ${this.horn?'✓':'○'} บีบแตร (T)`,0];
  if(n===3)return['กลับไปจอด',this.PARK,.9];const i=this.near();if(i>=0)return[this.TG[i][3],`หยุดนิ่งแล้วกด F ค้าง ${Math.round(this.pg*100)}%`,(n+.5)/3.4];return[`${this.TG[this.next()][3]} (${n+1} จาก 3)`,this.HOW,n/3.4]},
 walk(c){this.f.visible=!c||Math.hypot(this.x+this.lx-c.x,this.z+this.lz-c.z)>24;this.obG.forEach(([g,x,z])=>g.visible=!c||Math.hypot(this.x+x-c.x,this.z+z-c.z)>16)},
 // กล้อง มือ จอยสติ๊ก และป้ายเป้าหมาย
 after(dt){const M=this.mn,b=this.bk(),t=now();M.j1.rotation.set(this.ja*.4,0,this.js*.4);M.j2.rotation.set(this.f1*.4,0,this.f2*.4);M.gt.rotation.y=this.gate?0:1.5;M.rope.visible=this.hook;
  const V=()=>new M.T.Vector3();M.am.forEach(a=>{const T=V();if(this.wk){const q=this.TG[this.wi],r=this.rel(q);T.set(-r.r,r.u,r.f-M.z);const S=V().set(a.q*1.5,12.9,0),d=T.sub(S);d.setLength(Math.min(d.length(),4.6));T.copy(S).add(d);T.x+=a.q*.35+Math.sin(t/90+a.q)*.12}else{const j=a.q>0?M.j1:M.j2;T.set(0,1.5,0).applyEuler(j.rotation).add(j.position)}a.p.lerp(T,Math.min(1,dt*9));
   const S=V().set(a.q*1.5,12.9,-.1),E=V().addVectors(S,a.p).multiplyScalar(.5).add(V().set(a.q*.8,-.9,-.3));a.set(S,E,a.p)});
  const key=[Math.round(b.y),this.hook,this.gate,this.al>0,this.scr()].join();if(key!==M.k){M.k=key;const c=M.cv.getContext('2d'),F=(s,w=700)=>c.font=`${w} ${s}px "IBM Plex Sans Thai",sans-serif`;c.fillStyle=this.al>0?'#6b1212':'#0d1a14';c.fillRect(0,0,360,240);c.textAlign='center';c.fillStyle='#7dffb0';F(80);c.fillText((b.y/10).toFixed(1)+' ม.',180,84);F(34,600);c.fillText(this.scr(),180,136);[['ประตู',this.gate],['สาย',this.hook]].forEach(([n,o],i)=>{c.fillStyle=o?'#1c9a55':'#c9252b';c.fillRect(20+i*166,160,154,62);c.fillStyle='#fff';F(36);c.fillText(n+(o?' ✓':' ✗'),97+i*166,204)});M.tx.needsUpdate=true}
  const me=K.isCur(this),nx=this.next();this.tm.forEach((q,i)=>{const d=this.tg[i];q.m.emissiveIntensity=d?2.2:.05+(me&&i===nx?.5+.5*Math.sin(t/200):0);q.m.emissive.setHex(d?0xfff0b0:0xff5a00);q.r.visible=me&&!d;q.a.visible=me&&i===nx;q.a.position.y=q.y+5+Math.sin(t/260)*.5});
  this.shx=this.x+this.lx;this.shz=this.z+this.lz;this.bc.emissiveIntensity=Math.sin(t/130)>0?2.4:.2;
  if(me){xl.rf.visible=this.vm===0;const[da,de]=K.look();M.hide.forEach(q=>q.visible=this.vm!==0);
   const mc=K.mouse?.();if(this.vm===0&&mc){const q=Math.min(1,dt*7);this.oa+=(-mc[0]*1.7-this.oa)*q;this.oe+=((mc[1]<0?mc[1]*1.3:mc[1]*.9)-this.oe)*q}else if(this.vm===0){this.oa=cl(this.oa+da,-3,3);this.oe=cl(this.oe+de,-1.55,1.1);if(Math.abs(this.v)>1.5){this.oa*=1-Math.min(1,dt*1.5);this.oe*=1-Math.min(1,dt*1.5)}}if(this.vm===0){const a=b.a+PI+this.oa,e=.3+this.oe,E=[this.x+b.x+Math.sin(b.a)*(M.z-.5),b.y+15.1,this.z+b.z+Math.cos(b.a)*(M.z-.5)];K.cam([E[0]-Math.sin(a)*Math.cos(e)*3,E[1]-Math.sin(e)*3,E[2]-Math.cos(a)*Math.cos(e)*3],a,e,3,1)}
   else{this.va+=da;this.ve=cl(this.ve+de,.03,1.4);K.cam([this.x+(this.lx+b.x)/2,Math.max(9,b.y*.55+8),this.z+(this.lz+b.z)/2],this.va,this.ve,Math.min(this.VR,Math.cos(this.va)<-.05?(this.z+(this.lz+b.z)/2+6)/(-Math.cos(this.va)*Math.cos(this.ve)):999))}}},
 snd(){return[200+Math.abs(this.v)*60+(this.f1||this.f2?260:0),0]}},o);
// Object.assign อ่านค่า getter ทิ้ง จึงต้องผูก fov กลับเป็น getter
const mk=o=>Object.defineProperty(base(o),'fov',{get(){return this.vm===0?66:0},configurable:true,enumerable:true});
const V1=(k,p,x,y,z,c)=>MDL.put('v1',k,p,x,y,z,c&&MDL.tint('v1',c));
// คนขับ แผงควบคุม ประตูราว: p = กลุ่มที่ y=0 คือพื้นกระเช้า, z0 = จุดยืน, W,D = ครึ่งกว้าง/ครึ่งยาวของกระเช้า
const rig=(B,p,z0,W,D,org)=>{const{T,box,cyl,grp,m,mat,add}=B,blk=mat(0x1b1f22,.2,.6),su=mat(0x23405e,0,.85),sk=mat(0xc98f66,0,.7),gv=mat(0xe2662a,0,.85),g=grp(0,0,z0,p);
 {const o=MDL.part('v1',D>5?'cageX':'cageB',p,{...MDL.tint('v1',{}),cage:org})}
 const gt=grp(-1.9,0,-D,p);V1('gate',gt);
 // กล่องควบคุม
 const bx=grp(0,9.6,3.1,g);bx.rotation.x=-.0;V1('console',bx);const cv=document.createElement('canvas');cv.width=360;cv.height=240;const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;{const d=grp(0,1.5,.8,bx);d.rotation.set(0,PI,0);const e=grp(0,0,0,d);e.rotation.x=-.5;box(2.7,1.9,.25,blk,0,0,-.15,e,.08);add(new T.PlaneGeometry(2.4,1.6),new T.MeshBasicMaterial({map:tx,toneMapped:false}),0,0,.01,e).castShadow=false}
 const joy=x=>{const j=grp(x,10.1,2.6,g);V1('joy',j);V1('joyk',j,0,0,0,x>0?null:{b1:0xd42a2a});return j},j1=joy(1.75),j2=joy(-1.75);{const e=cyl(.36,.35,m.red,0,.7,-.55,'y',bx);e.castShadow=false}
 // ตัวคน (technician.blend)
 const dr=MDL.person(T,g,{s:.99,vest:1,noarm:1}),hide=[dr.root];
 const A=new T.Vector3(.2,11,-1.2),C=new T.Vector3(W-.3,7.6,-1.6),d=C.clone().sub(A),rope=cyl(.09,d.length(),m.yel,0,0,0,'y',g);rope.position.copy(A).add(C).multiplyScalar(.5);const up=new T.Vector3(0,1,0);rope.quaternion.setFromUnitVectors(up,d.normalize());
 const am=[1,-1].map(q=>({q,set:MDL.arm(T,g,q,dr.M,.95),p:new T.Vector3(q*1.75,11.5,2.6)}));
 return{T,g,z:z0,gt,j1,j2,cv,tx,hide,rope,am,up}};
const line=(B,g,w,d,x,z,c)=>{const o=B.add(new B.T.PlaneGeometry(w,d),c,x,.05,z,g);o.rotation.x=-PI/2;o.castShadow=false;return o};
const slot=(B,g,x,z,w,d,ry,c)=>{const k=B.grp(x,0,z,g);k.rotation.y=ry;for(const q of[-1,1]){line(B,k,.5,d,q*w/2,0,c);line(B,k,w+.5,.5,0,q*d/2,c)}const o=line(B,k,7,7,0,0,new B.T.MeshStandardMaterial({transparent:true,roughness:.6,map:B.tex(256,256,k=>{k.fillStyle='#ffae00';k.textAlign='center';k.font='800 220px "IBM Plex Sans Thai",sans-serif';k.fillText('P',128,206)})}));o.rotation.z=PI;return k};
// หลอดหรืออุปกรณ์เป้าหมาย + วงกลมบนพื้นใต้จุดงาน
const targets=(B,g,TG,body)=>TG.map((t,i)=>{const{T,add,m}=B,mt=new T.MeshStandardMaterial({color:0xf3efe2,emissive:0xff5a00,emissiveIntensity:0,roughness:.4});body(t,i,mt);const r=add(new T.RingGeometry(3.2,3.9,40),new T.MeshBasicMaterial({color:0xffc917,side:T.DoubleSide}),t[0],.09,t[2],g);r.rotation.x=-PI/2;r.castShadow=false;const a=add(new T.ConeGeometry(1,2.2,4),m.yel,t[0],t[1]+5,t[2],g);a.rotation.x=PI;return{m:mt,r,a,y:t[1]}});
const wheels=(B,f,L,r)=>L.map(([x,z,fr])=>{const{grp,cyl,box,m,mat}=B,k=grp(x,r,z,f),s=grp(0,0,0,k),b=mat(0x1b1f22,.2,.7);V1(r<2?'wheelX':'wheelB',s);return{k,s,r,fr}});
const beacon=(B,p,x,y,z)=>{const c=new B.T.MeshStandardMaterial({color:0xff8a00,emissive:0xff7a00,emissiveIntensity:.2,roughness:.3});B.add(new B.T.CylinderGeometry(.5,.6,1,18),c,x,y,z,p);return c};
const drv=btn('KeyW','▲ เดินหน้า (W)')+btn('KeyS','▼ ถอย (S)')+btn('KeyA','◀ เลี้ยว (A)')+btn('KeyD','เลี้ยว ▶ (D)');
const tail=t=>btn('KeyF','ทำงาน กดค้าง (F)','pri')+btn('KeyG','ประตูราว (G)')+btn('KeyH','สายนิรภัย (H)')+btn('KeyT','แตร (T)')+cmd('view','มุมมอง: '+VN[t.vm]+' (O)','pri')+cmd('send','จบงาน');

// ==================== X-Lift ====================
// OB = กล่องสิ่งกีดขวาง [x0,y0,z0,x1,y1,z1,ชื่อ]
const XO=[[-4,0,21,4,13,28,'ชนตู้ปั๊มลม'],[-24,38,2,24,41,5,'ชนท่อลมเหนือหัว']],SLOPE=[5,-5,21,2];
const xl=mk({id:'xlift',n:'รถกระเช้า X-Lift',x:131,z:75,sx:-9,sz:-34,lab:[122,8.6,47.6],sign:'ขึ้นเปลี่ยนโคมไฟ 3 จุด',box:[-24.5,-27.4,24.5,75],cam:{t:[0,14,0],a:.5,e:.42,r:84},S0:[-15,-13,0],WB:14,RF:12.5,RR:8,VA:.5,VR:84,
 TG:[[-14,42,15,'เปลี่ยนโคม A'],[13,50,17,'เปลี่ยนโคม B'],[13,46,-14,'เปลี่ยนโคม C']],PARK:'ลดกระเช้าลงสุด (E) แล้วขับกลับช่อง P ให้หัวรถทิศเดิม',HOW:'ขับไปที่วงเหลืองบนพื้น แล้วยกขึ้น (Space) ระวังท่อลมเหนือหัว',TIP:'X-Lift ขึ้นลงแนวดิ่งเท่านั้น จอดบนพื้นเรียบแข็งก่อนยก และมองเหนือหัวทุกครั้ง ใช้งานจริงต้องผ่านการอบรมก่อน',
 reset(){this.ph=8.5},up(){return this.ph>11},pose(){return{lx:this.lx,lz:this.lz,hh:this.hh,ph:this.ph}},bk(){return{x:this.lx,y:this.ph,z:this.lz,a:this.hh}},
 parked(){return this.ph<9&&Math.hypot(this.lx-this.S0[0],this.lz-this.S0[1])<4&&Math.abs(wrap(this.hh-this.S0[2]))<.35},
 scr(){return this.tilt()?'พื้นเอียง ห้ามยก':this.up()?'วิ่งช้าอัตโนมัติ':'พร้อมใช้งาน'},
 tilt(p=this){const s=Math.sin(p.hh),c=Math.cos(p.hh);return[[-4.5,-8],[4.5,-8],[-4.5,8],[4.5,8]].some(([a,b])=>{const x=p.lx+s*b+c*a,z=p.lz+c*b-s*a;return x>SLOPE[0]&&x<SLOPE[2]&&z>SLOPE[1]&&z<SLOPE[3]})},
 hit(p){const s=Math.sin(p.hh),c=Math.cos(p.hh);for(let a=-5.2;a<=5.21;a+=2.6)for(let b=-10.2;b<=10.21;b+=2.55){const x=p.lx+s*b+c*a,z=p.lz+c*b-s*a;if(Math.abs(x)>23.7||z<-27.2||z>73.5)return['ชนรั้วหรือผนัง',5];const top=Math.abs(a)<2.7&&b>2&&b<8?p.ph+16.5:p.ph+11.2;for(const o of XO)if(x>o[0]&&x<o[3]&&z>o[2]&&z<o[5]&&top>o[1])return[o[6],o[1]?10:5]}
  if(p.ph>11&&this.tilt(p))return['ยกสูงบนพื้นเอียง เสี่ยงพลิกคว่ำ',10];return null},
 move(dt,k){const u=(k('Space')?1:0)-(k('KeyE')?1:0);this.f1=u;if(u){this.ready();const n=cl(this.ph+u*(u>0?4.6:5.6)*dt,8.5,40);if(n!==this.ph)this.try({ph:n})}},
 panel(){return drv+btn('Space','ยกขึ้น (Space)','pri')+btn('KeyE','ลดลง (E)','pri')+tail(this)},
 over(){let q=99;const s=Math.sin(this.hh),c=Math.cos(this.hh);for(let a=-5.2;a<=5.21;a+=2.6)for(let b=-10.2;b<=10.21;b+=2.55){const x=this.lx+s*b+c*a,z=this.lz+c*b-s*a,t=Math.abs(a)<2.7&&b>2&&b<8?this.ph+16.5:this.ph+11.2;const o=XO[1];if(x>o[0]&&x<o[3]&&z>o[2]&&z<o[5])q=Math.min(q,o[1]-t)}return q},
 hud(){const o=this.over();return[['ความเร็ว',Math.abs(this.v*.36).toFixed(1)+' กม./ชม.'],G(`พื้นกระเช้าสูง ${(this.ph/10).toFixed(1)} ม.`,(this.ph-8.5)/31.5*100,0,100),['เหนือหัว',o>50?'โล่ง':`<span style="color:${o<5?'#ff8c7a':'#ffc917'}">ท่อลม อีก ${Math.max(0,o/10).toFixed(1)} ม.</span>`],['งานเสร็จ',this.tg.filter(Boolean).length+'/3'],['เป้าหมาย',this.aim()]]},
 build(g,B){const{T,box,cyl,grp,m,mat,add,tex}=B,ylw=mat(0xffae00,0,.5),org=mat(0xf08a12,.15,.4),blk=mat(0x1b1f22,.2,.6),blu=mat(0x1f63a8,.15,.4);
  // โถงสูงของทั้งสองลาน: ผนังเห็นด้านเดียว กล้องมองเข้าได้จากข้างนอก
  const H=grp(-131,0,-75,g),wl=(w,h,x,y,z,ry,c)=>{const o=add(new T.PlaneGeometry(w,h),mat(c,0,.9),x,y,z,H);o.rotation.y=ry;o.castShadow=false;return o};
  for(const[w,x,z,ry]of[[170,191.5,149.8,PI],[104,106.6,98,PI/2],[104,276.4,98,-PI/2],[120,216.4,46.2,0]]){wl(w,64,x,32,z,ry,0xd3d9da);wl(w,7,x+Math.sin(ry)*.06,3.5,z+Math.cos(ry)*.06,ry,0x2f6ea5)}wl(104,30,106.3,49,98,-PI/2,0xc6cdcf);
  for(const x of[107.4,156,216,275.6])box(1.2,62,1.2,mat(0x55616a,.4,.5),x,31,149,H,.1);const rf=this.rf=grp(0,0,0,H);for(const x of[131,186,246]){box(1.2,2.4,103,mat(0x55616a,.4,.5),x,61,98,rf,.1)}for(const z of[60,90,125])box(170,1.6,1,mat(0x55616a,.4,.5),191.5,59,z,rf,.1);
  // รั้ว
  const rl=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/5.2),ax=x0===x1?'z':'x';for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;MDL.put('s1','post',H,x,0,z)}for(const y of[2.3,4.4])cyl(.18,L,m.yel,(x0+x1)/2,y,(z0+z1)/2,ax,H)};rl(107.4,48,155.4,48);rl(156,48,156,149);
  slot(B,g,this.S0[0],this.S0[1],14,24,0,ylw);
  // พื้นเอียง ท่อลม ตู้ปั๊มลม
  const hz=tex(256,128,k=>{k.fillStyle='#ffc917';k.fillRect(0,0,256,128);k.fillStyle='#15181b';for(let i=-2;i<9;i++){k.beginPath();k.moveTo(i*40,128);k.lineTo(i*40+18,128);k.lineTo(i*40+82,0);k.lineTo(i*40+64,0);k.fill()}});const w=SLOPE[2]-SLOPE[0],d=SLOPE[3]-SLOPE[1],sx=(SLOPE[0]+SLOPE[2])/2,sz=(SLOPE[1]+SLOPE[3])/2;line(B,g,w+1.6,d+1.6,sx,sz,new T.MeshStandardMaterial({map:hz,roughness:.6})).position.y=.045;const rp=box(w,.3,d,mat(0x7f8a90,.3,.7),sx,.1,sz,g,.05);rp.rotation.z=.012;
  const tt=line(B,g,14,3,sx,sz,new T.MeshStandardMaterial({transparent:true,roughness:.6,map:tex(700,150,k=>{k.fillStyle='#fff';k.textAlign='center';k.font='700 96px "IBM Plex Sans Thai",sans-serif';k.fillText('พื้นเอียง ห้ามยก',350,106,680)})}));tt.position.y=.42;tt.rotation.z=PI;
  const pp=grp(0,0,0,g);cyl(1.5,48,mat(0x8fb7d6,.5,.35),0,39.5,3.5,'x',pp);for(const x of[-20,-7,7,20]){cyl(1.7,.7,m.steel,x,39.5,3.5,'x',pp);cyl(.15,19,m.dark,x,50.4,3.5,'y',pp)}for(const x of[-13,13])box(5,.9,.1,ylw,x,37.5,3.5,pp,.02);
  const cp=grp(0,0,0,g);V1('ahu',cp);
  this.obG=[[cp,0,23]];
  // โคมไฮเบย์
  this.tm=targets(B,g,this.TG,(t,i,mt)=>{cyl(.12,60-t[1],m.dark,t[0],(60+t[1])/2+1,t[2],'y',g);add(new T.CylinderGeometry(.8,2.6,2.4,28,1,true),mat(0x9aa4ab,.7,.35),t[0],t[1]+1.4,t[2],g).material.side=T.DoubleSide;add(new T.SphereGeometry(1.25,22,16),mt,t[0],t[1]+.2,t[2],g)});
  // ---------- รถ ----------
  const f=this.f=grp(0,0,0,g);V1('xbase',f);
  this.wh=wheels(B,f,[[-4.4,7.4,1],[4.4,7.4,1],[-4.4,-7.4,0],[4.4,-7.4,0]],1.7);this.bc=beacon(B,f,3.6,5,-9);
  const arm=mat(0x3a4248,.5,.45);this.sc=[];for(let i=0;i<4;i++)for(const q of[-1,1])for(const e of[-1,1]){const o=V1('sarm',f,q*(3.1+(e>0?.35:-.35)),0,0);this.sc.push({o,i,e})}this.pin=[];for(let i=0;i<4;i++)this.pin.push(cyl(.3,7.4,m.steel,0,0,0,'x',f));this.cy=V1('xram',f);
  this.pf=grp(0,0,0,f);V1('xplat',this.pf);this.mn=rig(B,this.pf,5,5,10,org);this.init()},
 draw(dt){const f=this.f;f.position.set(this.lx,0,this.lz);f.rotation.y=this.hh;this.wh.forEach(w=>{w.s.rotation.x=this.spin/w.r;if(w.fr)w.k.rotation.y=-this.s*.8});this.pf.position.y=this.ph;const y0=4.4,hh=(this.ph-1.6-y0)/4,a=Math.asin(cl(hh/17.2,0,1));this.sc.forEach(q=>{q.o.position.y=y0+hh*(q.i+.5);q.o.rotation.x=a*q.e});this.pin.forEach((q,i)=>q.position.y=y0+hh*(i+.5));this.cy.position.set(0,y0+hh*.8,-1);this.cy.rotation.x=-a*.7;this.after(dt)}});

// ==================== Boom lift ====================
const BO=[[3,0,24,23,18,39,'ชนเตาอบ'],[51,0,-2,59.5,24,18,'ชนชั้นวาง'],[-40,0,61.5,-13,6.5,73.5,'ชนสายพาน']],BUS=[-59,46,17,59,48.4,19],SAFE=8,LMIN=26,LMAX=56,REACH=41;
const bm=mk({id:'boom',n:'รถกระเช้า Boom lift',x:216,z:75,sx:-68,sz:-34,lab:[148,8.6,47.6],arrows:true,sign:'ยื่นข้ามสิ่งกีดขวาง 3 จุด',box:[-59.6,-27.4,60,75],cam:{t:[0,14,0],a:.35,e:.5,r:98},S0:[-40,-12,PI/2],WB:15,RF:9.5,RR:9.5,VA:.35,VR:112,
 TG:[[13,31,32,'ขันวาล์วเหนือเตาอบ'],[57.6,39,8,'เปลี่ยนกล้องวงจรปิด'],[-26,45,72.2,'เปลี่ยนไฟฉุกเฉิน']],PARK:'หดบูมสุด (E) ลดบูมสุด (↓) หมุนกลับหน้ารถ แล้วจอดในช่อง P',HOW:'จอดห่างสิ่งกีดขวาง ใช้ ← → หมุน, ↑ ↓ ยกบูม, Space ยืด ข้ามไปหาจุดงาน',TIP:'Boom lift ต้องคล้องสายนิรภัยกับจุดยึดในกระเช้าเสมอ รักษาระยะจากสายไฟ และหดบูมก่อนลดหรือขับไกล ใช้งานจริงต้องผ่านการอบรมก่อน',
 reset(){this.sw=0;this.th=0;this.L=LMIN;this.lim=0},up(){return this.th>.2||this.L>30},pose(){return{lx:this.lx,lz:this.lz,hh:this.hh,sw:this.sw,th:this.th,L:this.L}},
 geo(p){const a=p.hh+p.sw,s=Math.sin(a),c=Math.cos(a),h=-5+Math.cos(p.th)*p.L,y=11+Math.sin(p.th)*p.L;return{a,s,c,h,y,x:p.lx+s*(h+4.2),z:p.lz+c*(h+4.2),fy:y-8}},
 bk(){const q=this.geo(this);return{x:q.x,y:q.fy,z:q.z,a:q.a}},
 parked(){return this.th<.06&&this.L<LMIN+1.5&&Math.abs(wrap(this.sw))<.14&&Math.hypot(this.lx-this.S0[0],this.lz-this.S0[1])<4.5&&Math.abs(wrap(this.hh-this.S0[2]))<.35},
 scr(){return this.lim>0?'ตัดการทำงาน: ยื่นสุดรัศมี':`รัศมียื่น ${(Math.cos(this.th)*this.L/10).toFixed(1)}/${(REACH/10).toFixed(1)}`},
 hit(p){const s=Math.sin(p.hh),c=Math.cos(p.hh),q=this.geo(p),out=(x,z)=>Math.abs(x)>59.6||z<-27.4||z>74.2,ob=(x,y,z,g)=>{for(const o of BO)if(inB(o,x,y,z,g))return[o[6],5];if(inB(BUS,x,y,z,SAFE))return['เข้าใกล้บัสบาร์มีไฟเกิน 0.8 ม.',15];return null};let e;
  for(let a=-6;a<=6.1;a+=3)for(let b=-11;b<=11.1;b+=2.75){const x=p.lx+s*b+c*a,z=p.lz+c*b-s*a;if(out(x,z))return['ตัวรถชนรั้วหรือผนัง',5];if(e=ob(x,4,z,0))return e}
  for(const[a,b]of[[-4,-11],[0,-12],[4,-11]]){const x=p.lx+q.s*b+q.c*a,z=p.lz+q.c*b-q.s*a;if(out(x,z))return['ท้ายรถชนผนัง',5];if(e=ob(x,9,z,0))return['ท้ายรถ'+e[0],e[1]]}
  const ct=Math.cos(p.th),st=Math.sin(p.th);for(let l=4;l<=p.L;l+=2){const h=-5+ct*l;if(e=ob(p.lx+q.s*h,11+st*l,p.lz+q.c*h,.8))return['บูม'+e[0],e[1]]}
  for(let a=-5;a<=5.1;a+=2.5)for(const b of[-3.5,0,3.5])for(const y of[0,4,8,11.2,...(a===0?[14,16.5]:[])]){const x=q.x+q.s*b+q.c*a,z=q.z+q.c*b-q.s*a;if(out(x,z))return['กระเช้าชนผนัง',5];if(e=ob(x,q.fy+y,z,.2))return['กระเช้า'+e[0],e[1]]}return null},
 move(dt,k){this.lim=Math.max(0,this.lim-dt);const w=(k('ArrowRight')?1:0)-(k('ArrowLeft')?1:0),u=(k('ArrowUp')?1:0)-(k('ArrowDown')?1:0),l=(k('Space')?1:0)-(k('KeyE')?1:0);this.f1=u||l;this.f2=w;if(w||u||l)this.ready();
  if(w)this.try({sw:this.sw-w*.3*dt});const lm=(p)=>{const q={...this.pose(),...p};if(Math.cos(q.th)*q.L>REACH&&Math.cos(q.th)*q.L>Math.cos(this.th)*this.L){if(!this.lim)toast('ระบบตัด: ยื่นเกินรัศมีปลอดภัย ยกบูมให้ชันขึ้นหรือหดบูมก่อน',1);this.lim=1.5;return}this.try(p)};
  if(u){const th=cl(this.th+u*.17*dt,0,1.25);if(th!==this.th)lm({th})}if(l){const L=cl(this.L+l*6*dt,LMIN,LMAX);if(L!==this.L)lm({L})}},
 panel(){return drv+btn('ArrowLeft','⟲ หมุนซ้าย (←)','pri')+btn('ArrowRight','หมุนขวา ⟳ (→)','pri')+btn('ArrowUp','ยกบูม (↑)','pri')+btn('ArrowDown','ลดบูม (↓)','pri')+btn('Space','ยืด (Space)','pri')+btn('KeyE','หด (E)','pri')+tail(this)},
 bus(){const b=this.bk(),dx=Math.max(BUS[0]-b.x,b.x-BUS[3],0),dz=Math.max(BUS[2]-b.z-3.5,b.z-3.5-BUS[5],0),dy=Math.max(BUS[1]-b.y-16.5,b.y-BUS[4],0);return Math.hypot(dx,dy,dz)},
 hud(){const d=this.bus(),r=Math.cos(this.th)*this.L;return[G(`รัศมียื่น ${(r/10).toFixed(1)} ม.`,r/50*100,0,REACH/50*100),['กระเช้าสูง',(this.bk().y/10).toFixed(1)+' ม.'],['ห่างบัสบาร์',`<span style="color:${d<12?'#ff8c7a':'inherit'}">${(d/10).toFixed(1)} ม.</span>`],['งานเสร็จ',this.tg.filter(Boolean).length+'/3'],['เป้าหมาย',this.aim()]]},
 build(g,B){const{T,box,cyl,grp,m,mat,add,tex}=B,ylw=mat(0xffae00,0,.5),org=mat(0x2f7fc4,.15,.4),blk=mat(0x1b1f22,.2,.6),cr=mat(0xe9ecea,.1,.45);
  slot(B,g,this.S0[0],this.S0[1],17,27,PI/2,ylw);
  // เตาอบ ชั้นวาง สายพาน
  const ov=grp(0,0,0,g);V1('oven',ov);
  const rk=grp(0,0,0,g);V1('rack',rk);
  const cv=grp(0,0,0,g);V1('conv',cv);
  ov.position.set(-3,0,19);rk.position.set(20,0,18);cv.position.set(-8,0,46.5);this.obG=[[ov,13,27],[rk,55,8],[cv,-26,66]];
  // บัสบาร์มีไฟและเขตห้ามเข้า
  box(118,1.7,1.5,mat(0xc9252b,.1,.5),0,47.2,18,g,.1);for(let i=0;i<9;i++){cyl(.14,12,m.dark,-56+i*14,54,18,'y',g)}const zn=add(new T.BoxGeometry(118,2.4+SAFE*2,2+SAFE*2),new T.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.09,depthWrite:false}),0,47.2,18,g);zn.castShadow=zn.receiveShadow=false;
  const sg=tex(900,200,k=>{k.fillStyle='#c9252b';k.fillRect(0,0,900,200);k.fillStyle='#fff';k.textAlign='center';k.font='700 100px "IBM Plex Sans Thai",sans-serif';k.fillText('ไฟแรงสูง ห้ามเข้าใกล้',450,132,860)});for(const x of[-36,0,36])for(const q of[0,PI]){const o=add(new T.PlaneGeometry(13,2.9),new T.MeshStandardMaterial({map:sg,roughness:.6}),x,44.6,18+(q?-.8:.8),g);o.rotation.y=q;o.castShadow=false}
  this.tm=targets(B,g,this.TG,(t,i,mt)=>{if(i===0){cyl(.9,3,m.steel,t[0],t[1]-.6,t[2],'y',g);cyl(1.5,.5,m.grey,t[0],t[1]-1.8,t[2],'y',g);const o=add(new T.TorusGeometry(1.7,.3,12,30),mt,t[0],t[1]+1.3,t[2],g);o.rotation.x=PI/2;box(3.2,.3,.3,mt,t[0],t[1]+1.3,t[2],g,.05)}else if(i===1){box(3,.4,.4,m.dark,t[0]+1,t[1]+.6,t[2],g,.05);box(3,1.5,1.5,mt,t[0]-1,t[1],t[2],g,.2);cyl(.55,.5,blk,t[0]-2.6,t[1],t[2],'x',g)}else{box(4.6,2.2,1.2,mt,t[0],t[1],t[2]+.6,g,.2);for(const q of[-1.3,1.3])cyl(.8,.6,mt,t[0]+q,t[1]+1.8,t[2]+.2,'z',g)}});
  // ---------- รถ ----------
  const f=this.f=grp(0,0,0,g);V1('bchas',f,0,0,0,{org:0x2f7fc4});{const o=line(B,f,3,3,0,8.6,m.yel);o.position.y=6.9;o.material=new T.MeshStandardMaterial({transparent:true,map:tex(128,128,k=>{k.fillStyle='#ffc917';k.beginPath();k.moveTo(64,118);k.lineTo(112,40);k.lineTo(16,40);k.fill()})})}
  this.wh=wheels(B,f,[[-5.1,7.5,1],[5.1,7.5,1],[-5.1,-7.5,0],[5.1,-7.5,0]],2.5);
  const t=this.tr=grp(0,6.8,0,f);V1('btur',t,0,0,0,{org:0x2f7fc4});this.bc=beacon(B,t,3,4.6,-8);
  const b=this.bg=grp(0,4.2,-5,t);V1('boom1',b,0,0,0,{org:0x2f7fc4});this.b2=V1('boom2',b);this.b3=V1('boom3',b);
  this.cyl=cyl(.65,8,m.steel,0,0,0,'z',t);
  this.tp=grp(0,0,0,b);V1('bjib',this.tp,0,0,0,{org:0x2f7fc4});this.ba=grp(0,-8,4.2,this.tp);this.mn=rig(B,this.ba,-1.2,5,3.5,mat(0xf0b21a,.15,.4));this.init()},
 draw(dt){const f=this.f;f.position.set(this.lx,0,this.lz);f.rotation.y=this.hh;this.wh.forEach(w=>{w.s.rotation.x=this.spin/w.r;if(w.fr)w.k.rotation.y=-this.s*.6});this.tr.rotation.y=this.sw;this.bg.rotation.x=-this.th;this.tp.rotation.x=this.th;this.tp.position.z=this.L;this.b3.position.z=this.L-11.4;this.b2.position.z=Math.max(12.5,12+(this.L-LMIN)*.52);
  {const y=4.2+Math.sin(this.th)*8-.9,z=-5+Math.cos(this.th)*8,dy=y-1.6,dz=z+1.5,L=Math.hypot(dy,dz);this.cyl.position.set(0,1.6+dy/2,-1.5+dz/2);this.cyl.rotation.x=-Math.atan2(dy,dz);this.cyl.scale.z=L/8}this.after(dt)}});
return[xl,bm]};
