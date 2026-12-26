// ลานเครน (ชั้น 1): เฮียบ เครนบูม เครนเหนือหัว สไปเดอร์ จิบ และแกนทรี
// พิกัดในลาน x,z เทียบกลางลาน หน่วย 1 = 100 มม. โหลดแกว่งแบบลูกตุ้มจริง น้ำหนักเป็นตันแบบย่อเพื่อการฝึก
window.makeCranes=(K,{btn,cmd})=>{
const {toast,done}=K,PI=Math.PI,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hyp=Math.hypot,now=()=>performance.now(),G=(l,v,a,b)=>({l,v,a,b});
const VN=['บุคคลที่ 1','ด้านนอก','มองจากตะขอ'],SL=4,GR=98,ZC=-18;
const ov=(b,x,z,w,d,g=0)=>x+w/2>b[0]+g&&x-w/2<b[3]-g&&z+d/2>b[2]+g&&z-d/2<b[5]-g;
const N={slew:['หมุนซ้าย','หมุนขวา'],luff:['ยกบูม','ลดบูม'],ext:['ยืดบูม','หดบูม'],r:['ลดตะขอ','ยกตะขอ'],x:['ขวา','ซ้าย'],z:['ถอยเข้าหา','เดินหน้า'],rad:['ออกปลายแขน','เข้าหาเสา']};
const KL={KeyW:'W',KeyS:'S',KeyA:'A',KeyD:'D',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',KeyE:'E'};
// AX: ชื่อแกน → [ปุ่ม +, ปุ่ม −, ความเร็วสูงสุด, อัตราเร่ง, ต่ำสุด, สูงสุด]
const mk=o=>{const s=Object.assign({fl:7,cr:true,arrows:true,z:ZC,sx:0,sz:46,h:5,vm:0,HW:34,mode:'crane',
 init(){this.q={...this.Q0};this.v={};for(const k in this.AX)this.v[k]=0;const t=this.tip(this.q);Object.assign(this,{hx:t.x,hz:t.z,sx1:0,sz1:0,vx:0,vz:0,tvx:0,tvz:0,att:-1,on:false,hold:0,lk:false,pen:[],cd:0,ck:{},moved:false,end:0,sway:0,va:this.VA??.25,ve:.42,oa:0,oe:0,al:0,over:0,lt:null,an:0,ld:this.LD.map(l=>({...l,y:l.y||0,ok:false,sc:0}))});this.start?.()},
 open(){K.fog?.(130,330);document.body.classList.toggle('lf',this.vm===0);document.body.classList.add('yd')},close(){K.fog?.(60,170);document.body.classList.remove('lf','yd');K.face=1;this.init();this.draw(.01)},
 busy(){return this.att>=0&&!this.on},
 P(n,p){if(!this.pen.some(q=>q[0]===n))this.pen.push([n,p])},
 bump(n,p){if(this.cd<=0){this.pen.push([n,p]);toast(n,1);K.thud?.();this.al=1}this.cd=1.4},
 ready(){if(this.moved)return;this.moved=true;const m=[];for(const c of this.CK)if(!this.ck[c[0]]){this.P('ไม่ได้'+c[1],c[2]);m.push(`${c[1]} (${c[0].slice(3)})`)}if(m.length)toast('ลืม: '+m.join(', '),1)},
 cmd(c){if(c==='send')return this.fin();if(c==='view'){this.vm=(this.vm+1)%3;this.oa=this.oe=0;this.open();const b=document.querySelector('#f2 [data-c=view]');if(b)b.textContent='มุมมอง: '+VN[this.vm]+' (O)'}},
 press(k){if(k==='KeyO')return this.cmd('view');const c=this.CK.find(c=>c[0]===k);if(c){if(c[3]&&this.legs)return this.legs();if(this.ck[k]&&k!=='KeyT')return toast(c[1]+'แล้ว');this.ck[k]=true;if(k==='KeyT')K.beep?.();else K.click?.();toast(k==='KeyT'?'ส่งสัญญาณเสียงแล้ว':c[1]+'เรียบร้อย')}
  if(k==='KeyF'&&this.mode==='crane'&&this.att<0&&this.can()<0)toast('ตะขอยังไม่อยู่เหนือหูยก ดูช่องเป้าหมายแล้วขยับเข้าไป',1);if(k==='KeyF'&&this.att>=0&&!this.on)toast('ห้ามปลดตะขอขณะโหลดลอยอยู่',1)},
 // ---------- ฟิสิกส์ ----------
 obs(){return this.OB},hy(){return this.tip(this.q).y-this.q.r},rad(q=this.q){const t=this.tip(q);return hyp(t.x-this.BX,t.z-this.BZ)},
 util(q=this.q,m){m=m??(this.att>=0?this.ld[this.att].m:0);return this.MOM?m*this.rad(q)/this.MOM:m/this.CAP},
 supp(l,x,z,y,i){let h=0;for(const b of this.obs())if(ov(b,x,z,l.w,l.d,.15)&&b[4]<=y+1.2)h=Math.max(h,b[4]);this.ld.forEach((k,j)=>{if(j!==i&&hyp(0,0)===0&&ov([k.x-k.w/2,0,k.z-k.d/2,k.x+k.w/2,0,k.z+k.d/2],x,z,l.w,l.d,.15)&&k.y+k.h<=y+1.2)h=Math.max(h,k.y+k.h)});return h},
 coll(l,x,z,y,i){if(Math.abs(x)+l.w/2>this.HW-.5||z-l.d/2<-40.5||z+l.d/2>39.5)return'โหลดชนผนังหรือรั้ว';for(const b of this.obs())if(ov(b,x,z,l.w,l.d,.1)&&b[4]>y+1.2&&b[1]<y+l.h)return'โหลด'+b[6];for(let j=0;j<this.ld.length;j++){const k=this.ld[j];if(j!==i&&ov([k.x-k.w/2,0,k.z-k.d/2,k.x+k.w/2,0,k.z+k.d/2],x,z,l.w,l.d,.1)&&k.y+k.h>y+1.2&&k.y<y+l.h)return'โหลดชนของอีกชิ้น'}return''},
 boom(q){return''},
 can(){const y=this.hy();let b=-1,d=2.6;this.ld.forEach((l,i)=>{if(l.ok)return;const e=hyp(l.x-this.hx,l.z-this.hz),u=y-l.y-l.h;if(e<d&&u>.3&&u<6.2){d=e;b=i}});return b},
 tick(dt,k){if(this.end){this.end+=dt;if(this.end>1.3)this.fin();return}this.cd-=dt;this.al=Math.max(0,this.al-dt);if(this.pre?.(dt,k))return;
  const T0=this.tip(this.q),L=this.att>=0?this.ld[this.att]:null;let act=0;
  for(const a in this.AX){const[p,n,vm,ac,lo,hi]=this.AX[a],c=(k(p)?1:0)-(k(n)?1:0);act|=c;const f=a==='r'&&L&&!this.on?.75:1;let w=this.v[a];const g=c*vm*f;w+=cl(g-w,-ac*(c?1:1.5)*dt,ac*(c?1:1.5)*dt);if(c)this.ready();if(!w){this.v[a]=0;continue}
   const nq={...this.q,[a]:cl(this.q[a]+w*dt,lo,hi)};if(nq[a]===this.q[a]){this.v[a]=0;const id=a+(w>0);if(c&&this.lmt!==id){this.lmt=id;const n=N[a][w>0?0:1];toast(a==='r'?(w<0?'ตะขอขึ้นสุดแล้ว':'สลิงสุดแล้ว'):n+'สุดแล้ว');K.click?.()}continue}if(c&&this.lmt?.startsWith(a))this.lmt=null;
   if(a!=='r'){const e=this.boom(nq);if(e&&!this.boom(this.q)){this.bump(e,10);this.v[a]=0;continue}const t=this.tip(nq);if(L&&this.on){const o=hyp(t.x-L.x,t.z-L.z);if(o>3.2&&o>hyp(T0.x-L.x,T0.z-L.z)){this.bump('ลากโหลดเฉียงบนพื้น ต้องยกให้ลอยก่อน',5);this.v[a]=0;continue}}
    if(L&&!this.on&&this.util(nq)>1&&this.util(nq)>this.util()){if(this.over<=0)toast('ตัวตัดโหลดทำงาน: รัศมีไกลเกินพิกัด หดบูมหรือยกบูมให้ชันขึ้น',1);this.over=1.5;this.v[a]=0;continue}}
   else{const y=this.tip(this.q).y-nq.r;if(w>0){if(L){const top=L.y+L.h;if(this.on&&y<top+1){this.v[a]=0;continue}}else{let fl=.8;for(const b of this.obs())if(ov(b,this.hx,this.hz,1,1)&&b[4]<=y+2)fl=Math.max(fl,b[4]+.8);this.ld.forEach(l=>{if(ov([l.x-l.w/2,0,l.z-l.d/2,l.x+l.w/2,0,l.z+l.d/2],this.hx,this.hz,.5,.5))fl=Math.max(fl,l.y+l.h+.6)});if(y<fl){this.v[a]=0;continue}}}
    else if(L&&this.on&&y>=L.y+L.h+SL){if(this.util()>1){if(this.over<=0)toast(`หนักเกินพิกัดที่รัศมีนี้ (${Math.round(this.util()*100)}%) เอาบูมเข้าใกล้ก่อน`,1);this.over=1.5;this.v[a]=0;continue}const o=hyp(T0.x-L.x,T0.z-L.z);if(o>2.4){this.pen.push(['ยกเฉียง สลิงไม่ตั้งฉาก',5]);toast('ยกเฉียง! ตะขอต้องอยู่ตรงกลางโหลดก่อนยก',1)}this.on=false;L.ok=false;this.vx=this.vz=0;this.sx1=L.x-T0.x;this.sz1=L.z-T0.z}}
   this.q=nq;this.v[a]=w}
  this.over-=dt;const T1=this.tip(this.q),tx=(T1.x-T0.x)/dt,tz=(T1.z-T0.z)/dt;let ax=cl((tx-this.tvx)/dt,-45,45),az=cl((tz-this.tvz)/dt,-45,45);this.tvx=tx;this.tvz=tz;const y=T1.y-this.q.r;
  if(L&&this.on){this.hx+=(L.x-this.hx)*Math.min(1,dt*8);this.hz+=(L.z-this.hz)*Math.min(1,dt*8);this.sx1=this.hx-T1.x;this.sz1=this.hz-T1.z;this.vx=this.vz=0}
  else{const l=Math.max(6,this.q.r+(L?SL+L.h/2:0)),w2=GR/l,c=L?.32:.7;this.vx+=(-w2*this.sx1-ax-c*this.vx)*dt;this.vz+=(-w2*this.sz1-az-c*this.vz)*dt;let nx=this.sx1+this.vx*dt,nz=this.sz1+this.vz*dt;const X=T1.x+nx,Z=T1.z+nz;
   if(L){const b=y-SL-L.h,e=this.coll(L,X,Z,b,this.att);if(e){const sp=hyp(X-this.hx,Z-this.hz)/dt;if(sp>1)this.bump(e,10);else if(this.cd<=0){toast(e,1);this.cd=1.4}nx=this.hx-T1.x;nz=this.hz-T1.z;this.vx*=-.25;this.vz*=-.25;for(const a in this.v)if(a!=='r')this.v[a]*=.3}
    this.sx1=nx;this.sz1=nz;this.hx=T1.x+nx;this.hz=T1.z+nz;const su=this.supp(L,this.hx,this.hz,b,this.att);if(b<=su&&(this.v.r>0||b<su-.05)){if(hyp(this.vx,this.vz)>5)this.bump('วางโหลดขณะยังแกว่ง',5);this.on=true;L.x=this.hx;L.z=this.hz;L.y=su;this.v.r=0}else{L.x=this.hx;L.z=this.hz;L.y=Math.max(su,b);
     const m=this.MAN;if(m&&ov([m[0],0,m[1],m[2],0,m[3]],L.x,L.z,L.w,L.d)){this.P('ยกโหลดข้ามหัวคน',15);if(!this.mw){this.mw=true;toast('อันตราย! ห้ามยกโหลดข้ามหัวคน',1);K.beep?.()}}else this.mw=false}
    if(hyp(this.sx1,this.sz1)>7&&!this.sw7){this.sw7=true;this.pen.push(['โหลดแกว่งแรงเกินไป',5]);toast('โหลดแกว่งแรง ปล่อยปุ่มแล้วรอให้นิ่ง',1)}if(hyp(this.sx1,this.sz1)<2)this.sw7=false}
   else{this.sx1=nx;this.sz1=nz;this.hx=X;this.hz=Z}}
  this.sway=hyp(this.sx1,this.sz1);
  if(k('KeyF')&&!this.lk){const i=this.att<0?this.can():-1,rel=this.att>=0&&this.on&&y<L.y+L.h+SL-.15;if(i>=0||rel){this.hold+=dt/.9;if(this.hold>=1){this.hold=0;this.lk=true;if(i>=0){this.ready();this.att=i;this.on=true;K.click?.();toast(`คล้องสลิง${this.ld[i].n}แล้ว ยกขึ้นช้า ๆ (Space)`)}else this.drop()}}else if(this.att>=0&&this.on&&this.cd<=0){this.cd=1.4;toast('หย่อนตะขอลงอีกนิด (E) ให้สลิงหย่อนก่อนปลด')}}else if(!k('KeyF')){this.hold=0;this.lk=false}
  this.post?.(dt,k);if(this.done1&&this.done1()&&!act)this.end=.01},
 tgs(){return this.TG},
 drop(){const l=this.ld[this.att],i=this.att,T=this.tgs();this.att=-1;this.on=false;K.click?.();const f=T.map((t,j)=>({t,j,d:Math.abs(t.y-l.y)<.5?hyp(t.x-l.x,t.z-l.z):99})).filter(o=>!this.ld.some((k,n)=>n!==i&&k.ok&&k.j===o.j)).sort((a,b)=>a.d-b.d)[0];
  if(f&&f.d<3.4){l.ok=true;l.j=f.j;l.sc=f.d<1.2?25:f.d<2.2?21:16;toast(`วางเข้าช่อง${f.d<1.2?'พอดีเป๊ะ':'แล้ว'} (คลาด ${(f.d/10).toFixed(2)} ม.)`)}else{l.ok=false;toast('ยังไม่อยู่ในช่องเหลือง คล้องแล้วขยับใหม่',1)}},
 left(){return this.ld.filter(l=>!l.ok).length},done1(){return!this.left()&&this.att<0&&this.hy()>this.HUP&&this.sway<1.5},
 fin(){const n=this.ld.length,k=n-this.left(),a=this.ld.reduce((s,l)=>s+(l.ok?l.sc:0),0),e=this.done1()?25:0;done(a+e-this.pen.reduce((s,p)=>s+p[1],0),[[`วางโหลดเข้าช่อง ${k} จาก ${n}`,`${a}/${n*25}`],['เก็บตะขอสูงพ้นทาง',e+'/25'],...this.pen.map(p=>[p[0],'-'+p[1]])],this.TIP)},
 // เป้าหมายถัดไปของตะขอ
 goal(){if(this.att<0){const L=this.ld.filter(l=>!l.ok);if(!L.length)return null;const l=L.sort((a,b)=>hyp(a.x-this.hx,a.z-this.hz)-hyp(b.x-this.hx,b.z-this.hz))[0];return{x:l.x,z:l.z,y:l.y+l.h+3,l}}const l=this.ld[this.att],T=this.tgs().filter((t,j)=>!this.ld.some(k=>k.ok&&k.j===j)).sort((a,b)=>hyp(a.x-this.hx,a.z-this.hz)-hyp(b.x-this.hx,b.z-this.hz))[0];return T&&{x:T.x,z:T.z,y:T.y+l.h+SL,t:T}},
 aim(){const g=this.goal();if(!g)return'ครบแล้ว ยกตะขอขึ้นสูง';const m=v=>(Math.abs(v)/10).toFixed(1),A=[],T=this.tip(this.q);if(this.BX!==undefined){const a=Math.atan2(g.x-this.BX,g.z-this.BZ),d=wrap(a-this.q.slew),R=hyp(g.x-this.BX,g.z-this.BZ),r=this.rad();if(Math.abs(d)*R>1.2)A.push(`${d<0?'หมุนขวา':'หมุนซ้าย'} ${Math.round(Math.abs(d)*57.3)||1}°`);if(Math.abs(R-r)>1.2)A.push(`${R>r?'ออกไป':'เข้ามา'} ${m(R-r)} ม.`)}else{if(Math.abs(g.x-T.x)>1.2)A.push(`${g.x>T.x?'ขวา':'ซ้าย'} ${m(g.x-T.x)} ม.`);if(Math.abs(g.z-T.z)>1.2)A.push(`${g.z<T.z?'เดินหน้า':'ถอย'} ${m(g.z-T.z)} ม.`)}
  if(!A.length)A.push(this.sway>1.5?'ตรงแล้ว รอให้หยุดแกว่ง':this.att<0?(this.can()>=0?'กด F ค้างเพื่อคล้อง':`ลดตะขอ ${m(this.hy()-g.y)} ม.`):this.on?'หย่อนสลิงแล้วกด F ค้างเพื่อปลด':`ลดลง ${m(this.hy()-g.y)} ม.`);return A.join(' · ')},
 guide(){const g0=this.gd?.();if(g0)return g0;const n=this.ld.length,k=n-this.left(),miss=this.CK.filter(c=>!this.ck[c[0]]);if(!this.moved&&miss.length)return['เตรียมตัวก่อนยก',this.CK.map(c=>`${this.ck[c[0]]?'✓':'○'} ${c[1]} (${c[0].slice(3)})`).join('  '),0];if(!this.left())return['ยกตะขอขึ้นสูงแล้วหยุดนิ่ง','กด Space ค้าง',.95];if(this.att<0)return[`คล้องโหลดชิ้นที่ ${k+1} จาก ${n}`,'เลื่อนตะขอไปเหนือหูยก ลดลง แล้วกด F ค้าง',k/n*.9];if(this.on)return[this.ld[this.att].y===(this.LD[this.att].y||0)&&!this.ld[this.att].mv?'ยกให้ลอยแล้วรอให้นิ่ง':'ปลดสลิงหรือยกขยับต่อ','Space ยกขึ้น หรือ E หย่อนสลิงแล้ว F ค้างเพื่อปลด',(k+.3)/n*.9];return['นำไปวางในช่องเหลือง',this.HOW,(k+.6)/n*.9]},
 hud(){const h0=this.hd0?.();if(h0)return h0;const L=this.att>=0?this.ld[this.att]:null,u=this.util();return[G(this.MOM?`โหลด ${L?L.m.toFixed(1):0} ตัน ที่รัศมี ${(this.rad()/10).toFixed(1)} ม. (${Math.round(u*100)}%)`:`โหลด ${L?L.m.toFixed(1):0} / ${this.CAP} ตัน`,Math.min(100,u*100),0,90),['แกว่ง',`<span style="color:${this.sway>3?'#ff8c7a':'inherit'}">${(this.sway/10).toFixed(1)} ม.</span>`],[L&&!this.on?'ใต้โหลดสูง':'ตะขอสูง',((L&&!this.on?L.y:this.hy())/10).toFixed(1)+' ม.'],['วางแล้ว',`${this.ld.length-this.left()}/${this.ld.length}`],['เป้าหมาย',this.aim()]]},
 panel(){let h='';for(const a in this.AX){const[p,n]=this.AX[a];h+=a==='r'?btn(n,`▲ ${N.r[1]} (${KL[n]})`,'pri')+btn(p,`▼ ${N.r[0]} (${KL[p]})`,'pri'):btn(p,`${N[a][0]} (${KL[p]})`)+btn(n,`${N[a][1]} (${KL[n]})`)}return h+btn('KeyF','คล้อง / ปลด กดค้าง (F)','pri')+this.CK.map(c=>btn(c[0],`${c[1]} (${c[0].slice(3)})`)).join('')+cmd('view','มุมมอง: '+VN[this.vm]+' (O)','pri')+cmd('send','จบงาน')},
 snd(){let v=0;for(const a in this.v)v+=Math.abs(this.v[a]/this.AX[a][2]);return[v>.05?280+v*160:this.ENG||0,0]},
 // ---------- ภาพ ----------
 build(g,B){this.init();this.B=B;const{T,box,cyl,grp,m,mat,add,tex}=B,ylw=mat(0xffae00,0,.5),W=this.HW;
  this.line=(w,d,x,y,z,c=ylw)=>{const o=add(new T.PlaneGeometry(w,d),c,x,y,z,g);o.rotation.x=-PI/2;o.castShadow=false;return o};
  this.text=(t,w,h,x,y,z,c='#fff',p=g)=>{const o=add(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({transparent:true,roughness:.6,map:tex(Math.round(w*36),Math.round(h*36),k=>{k.fillStyle=c;k.textAlign='center';k.font=`700 ${h*27}px "IBM Plex Sans Thai",sans-serif`;k.fillText(t,w*18,h*26,w*35)})}),x,y,z,p);o.rotation.x=-PI/2;o.castShadow=false;return o};
  // รั้วหน้า เส้นแบ่ง
  for(let x=-W+1;x<=W-1;x+=(2*W-2)/Math.round(W/3)){MDL.put('s1','post',g,x,0,40.5)}for(const y of[2.3,4.4])cyl(.18,2*W-2,m.yel,0,y,40.5,'x',g);this.line(.6,80,-W,.05,0);
  this.slots=this.tgs().map((t,i)=>{const l=this.LD[Math.min(i,this.LD.length-1)],k=grp(t.x,t.y+.07,t.z,g),w=(t.w||l.w)+1.6,d=(t.d||l.d)+1.6;const pl=(a,b,x,z)=>{const o=add(new T.PlaneGeometry(a,b),ylw,x,0,z,k);o.rotation.x=-PI/2;o.castShadow=false};for(const q of[-1,1]){pl(.6,d,q*w/2,0);pl(w+.6,.6,0,q*d/2)}return k});
  if(this.MAN){const[a,b,c,d]=this.MAN,o=add(new T.PlaneGeometry(c-a,d-b),new T.MeshBasicMaterial({color:0xe0322b,transparent:true,opacity:.35,depthWrite:false}),(a+c)/2,.06,(b+d)/2,g);o.rotation.x=-PI/2;o.castShadow=false;this.text('ห้ามยกข้าม',c-a,2.6,(a+c)/2,.09,d-1.8);man(B,g,(a+c)/2,(b+d)/2-.5)}
  this.bd(g,B);
  // โหลด
  this.lm=this.LD.map(l=>{const p=grp(0,0,0,g);LOOK[l.k||'crate'](B,p,l);return p});this.rg=this.LD.map((_,i)=>{const r=add(new T.RingGeometry(1.5,2,36),new T.MeshBasicMaterial({color:0xffc917,side:T.DoubleSide}),0,0,0,g);r.rotation.x=-PI/2;r.castShadow=false;return r});
  // ลวดสลิงและตะขอ
  this.rope=[-.35,.35].map(()=>cyl(.1,1,m.dark,0,0,0,'y',g));const hk=this.hk=grp(0,0,0,g);V1('hook',hk);
  this.sl=[0,1,2,3].map(()=>cyl(.09,1,mat(0xe07b1a,0,.7),0,0,0,'y',g));this.pr=add(new T.RingGeometry(.9,1.2,32),new T.MeshBasicMaterial({color:0xff4030,side:T.DoubleSide}),0,.12,0,g);this.pr.rotation.x=-PI/2;this.pr.castShadow=false;this.pd=cyl(.03,1,new T.MeshBasicMaterial({color:0xff4030,transparent:true,opacity:.5}),0,0,0,'y',g);this.pd.castShadow=false;
  this.ar=add(new T.ConeGeometry(1.1,2.4,4),m.yel,0,0,0,g);this.ar.rotation.x=PI;
  // รีโมตในมือ (มุมมองบุคคลที่ 1)
  const rm=this.rm=grp(0,0,0,g),gv=mat(0xe2662a,0,.85),su=mat(0x23405e,0,.85);V1('remote',rm);this.js=[-1,1].map(q=>{const j=grp(q*1.05,.45,0,rm);V1('rjoy',j);add(new T.SphereGeometry(.42,16,12),gv,q*.18,.8,-.32,j);return j});for(const q of[-1,1]){const a=add(new T.CapsuleGeometry(.42,3.4,6,14),su,q*1.75,-.35,-2.2,rm);a.rotation.set(PI/2-.32,0,-q*.22)}
  this.init()},
 seg(o,a,b){const T=this.B.T,A=new T.Vector3(...a),D=new T.Vector3(...b),d=D.clone().sub(A);o.scale.y=Math.max(.01,d.length());o.position.copy(A).add(D).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())},
 draw(dt){const T=this.tip(this.q),y=T.y-this.q.r,me=K.isCur(this),t=now(),L=this.att>=0?this.ld[this.att]:null;this.rope.forEach((r,i)=>{const e=i?.35:-.35;this.seg(r,[T.x+e,T.y,T.z],[this.hx+e,y+1.6,this.hz])});this.hk.position.set(this.hx,y,this.hz);
  this.ld.forEach((l,i)=>{const o=this.lm[i];o.position.set(l.x,l.y,l.z);const r=this.rg[i];r.visible=me&&this.mode==='crane'&&!l.ok&&this.att<0;r.position.set(l.x,l.y+l.h+.12,l.z)});
  this.sl.forEach((o,i)=>{o.visible=!!L;if(L){const e=[[-1,-1],[1,-1],[1,1],[-1,1]][i];this.seg(o,[this.hx,y-1.3,this.hz],[L.x+e[0]*L.w*.42,L.y+L.h,L.z+e[1]*L.d*.42])}});
  let fl=0;const px=this.hx,pz=this.hz,by=L?L.y:y;for(const b of this.obs())if(ov(b,px,pz,.1,.1)&&b[4]<=by+1)fl=Math.max(fl,b[4]);this.ld.forEach((l,i)=>{if(i!==this.att&&ov([l.x-l.w/2,0,l.z-l.d/2,l.x+l.w/2,0,l.z+l.d/2],px,pz,.1,.1)&&l.y+l.h<=by+1)fl=Math.max(fl,l.y+l.h)});const pv=me&&this.mode==='crane'&&by-fl>.6;this.pr.visible=me&&this.mode==='crane';this.pd.visible=pv;this.pr.position.set(px,fl+.14,pz);if(pv){this.pd.scale.y=by-fl;this.pd.position.set(px,(by+fl)/2,pz)}
  this.tgs().forEach((q,i)=>this.slots[i].position.set(q.x,q.y+.07,q.z));const g=me&&this.mode==='crane'?this.goal():null;this.ar.visible=!!g;if(g)this.ar.position.set(g.x,(g.l?g.l.y+g.l.h:g.t.y)+6+Math.sin(t/260)*.6,g.z);
  this.dw?.(dt);this.shx=this.x+this.hx;this.shz=this.z+this.hz;this.rm.visible=me&&this.vm===0&&!this.cab?.();if(!me)return;const[da,de]=K.look();
  if(this.vm===0){const E=this.eye(),mc=K.mouse?.(),q=Math.min(1,dt*7);let a,e;if(E[3]!==undefined){a=E[3];e=E[4]??.12}else{const ty=(L?L.y+L.h/2:y),dx=E[0]-this.hx,dz=E[2]-this.hz;a=Math.atan2(dx,dz);e=Math.atan2(E[1]-ty*.75-T.y*.12,hyp(dx,dz))}
    if(mc){this.oa+=(-mc[0]*1.1-this.oa)*q;this.oe+=(mc[1]*.8-this.oe)*q}else{this.oa=cl(this.oa+da,-2.6,2.6);this.oe=cl(this.oe+de,-1,1)}
    if(this.la===undefined||Math.abs(wrap(a-this.la))>1.5)this.la=a,this.le=e;this.la+=wrap(a-this.la)*Math.min(1,dt*5);this.le+=(e-this.le)*Math.min(1,dt*5);a=this.la+this.oa;e=cl(this.le+this.oe,-1.4,1.4);const X=this.x+E[0],Y=E[1],Z=this.z+E[2];K.cam([X-Math.sin(a)*Math.cos(e)*3,Y-Math.sin(e)*3,Z-Math.cos(a)*Math.cos(e)*3],a,e,3,1);
    const v=this.v,s=k=>cl((v[k]||0)/((this.AX[k]||[0,0,1])[2]),-1,1),k=Object.keys(this.AX);this.rm.position.set(E[0]-Math.sin(a)*4.6,Y-3.3-Math.sin(e)*1.2,E[2]-Math.cos(a)*4.6);this.rm.rotation.set(-.25,a+PI,0,'YXZ');this.js[1].rotation.set(s(k[1])*.45,0,-s(k[0])*.45);this.js[0].rotation.set(s('r')*.45,0,k.length>3?s(k[2])*.4:0)}
  else if(this.vm===1){this.va+=da;this.ve=cl(this.ve+de,.05,1.4);const c=this.ctr?.()||[this.hx*.5,0,this.hz*.5];K.cam([this.x+c[0],this.OY||18,this.z+c[2]],this.va,this.ve,this.VR||92)}
  else{const d=Math.max(14,Math.min(46,y-fl+16));K.cam([this.x+this.hx,by,this.z+this.hz],0,1.42,d)}}},o);
 return Object.defineProperties(s,{fov:{get(){return this.vm===0?66:0},configurable:true},box:{value:[-s.HW,-40,s.HW,41.5]},cam:{value:{t:[0,18,0],a:.25,e:.42,r:92}}})};
// ---------- หน้าตาโหลด ----------
const V1=(k,p,x,y,z,c)=>MDL.put('v1',k,p,x,y,z,c&&MDL.tint('v1',c));
const LS=(k,p,l,c)=>V1(k,p,0,0,0,c).scale.set(l.w/10,l.h/10,l.d/10);
const LOOK={crate(B,p,l){LS('Lcrate',p,l);eyes(B,p,l)},
 steel(B,p,l){LS('Lsteel',p,l)},
 ac(B,p,l){LS('Lac',p,l);eyes(B,p,l)},
 cont(B,p,l){LS('Lcont',p,l,{contc:l.c||0x2467a8})},
 motor(B,p,l){LS('Lmotor',p,l)},
 glass(B,p,l){LS('Lglass',p,l)}};
const eyes=(B,p,l)=>{for(const x of[-1,1])for(const z of[-1,1]){const t=B.add(new B.T.TorusGeometry(.35,.1,8,18),B.m.steel,x*l.w*.42,l.h+.2,z*l.d*.42,p)}};
const man=(B,p,x,z)=>{const i=Math.abs(x*7+z*3|0),r=MDL.person(B.T,p,{x,z,s:.95,vest:1});r.M.skin.color.setHex([0xc98f66,0xb57b52,0xdaa681][i%3]);r.M.hat.color.setHex([0xffffff,0xffc917,0x2f7fc4,0xe8641b][i%4]);r.root.rotation.y=x%.7;return r.root};
const cones=(s,g,B,L)=>{s.cn=B.grp(0,0,0,g);for(const[x,z]of L){V1('coneT',s.cn,x,0,z)}};
const CKF=[['KeyG','กั้นพื้นที่ใต้แนวยก',10],['KeyH','ตรวจตะขอและสลิง',5],['KeyT','ให้สัญญาณเสียง',5]],CKL=[['KeyG','กางขาค้ำยัน',20,1],['KeyH','ตรวจตะขอและสลิง',5],['KeyT','ให้สัญญาณเสียง',5]];
const solid=(B,g,b,mt,r=.2)=>B.box(b[3]-b[0],b[4]-b[1],b[5]-b[2],mt,(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2,g,r);
const HOWX='W A S D เลื่อน เลี้ยงให้นิ่งแล้วค่อยลด (E) ระวังโหลดแกว่ง',HOWP='A D หมุน, W S ยกหรือลดบูม, ↑ ↓ ยืดหด รอให้นิ่งแล้วค่อยลด (E)';
// ==================== เครนเหนือหัว ====================
const ohc=mk({id:'ohc',n:'เครนเหนือหัว',x:2572,sign:'Overhead crane ข้ามแถวเครื่องจักร',CAP:5,HUP:26,CK:CKF,HOW:HOWX,TIP:'เลื่อนนุ่ม ๆ และหยุดก่อนถึงจุด โหลดจะแกว่งน้อย ห้ามยืนหรือยกข้ามหัวคนไม่ว่าเบาแค่ไหน งานจริงต้องผ่านการอบรมปั้นจั่น',
 AX:{x:['KeyD','KeyA',9,6,-26,26],z:['KeyS','KeyW',11,6,-33,33],r:['KeyE','Space',9,14,8,54]},Q0:{x:0,z:10,r:20},tip:q=>({x:q.x,y:55,z:q.z}),
 LD:[{n:'ลังอะไหล่',x:-20,z:25,w:9,h:8,d:9,m:1.2},{n:'มัดเหล็ก',x:1,z:27,w:13,h:6,d:7,m:2.8,k:'steel'},{n:'มอเตอร์',x:21,z:25,w:9,h:8,d:8,m:2,k:'motor'}],TG:[{x:-20,z:-29,y:0,w:9,d:9},{x:1,z:-29,y:0,w:13,d:9},{x:23,z:-29,y:8,w:13,d:9}],
 OB:[[-12,0,-10,13,17,4,'ชนเครื่องจักร'],[-33,0,-14,-23,24,-2,'ชนตู้คอนโทรล'],[14,0,-37,33,8,-21,'ชนแท่น']],MAN:[19,-12,31,-2],eye(){return[cl(this.hx*.75,-28,28),15.1,cl(this.hz+25,-8,37)]},
 bd(g,B){const{box,cyl,grp,m,mat}=B,y=mat(0xf0b21a,.15,.45),b=mat(0x2b6496,.15,.45),d=mat(0x55616a,.4,.5);for(const x of[-31.5,31.5]){for(const z of[-38,0,38])V1('ohcol',g,x,0,z);V1('ohrail',g,x,0,0)}
  V1('cnc',g,.5,0,-3);V1('cabinet',g,-28,0,-8);V1('podium',g,23.5,0,-29);
  cones(this,g,B,[[-28,14],[-10,14],[10,14],[28,14]]);const br=this.br=grp(0,0,0,g);V1('ohbr',br);const t=this.tr=grp(0,0,0,br);V1('ohtr',t)},
 dw(){this.br.position.z=this.q.z;this.tr.position.x=this.q.x;this.cn.visible=!!this.ck.KeyG},OY:20});
// ==================== แกนทรี ====================
const gan=mk({id:'gan',n:'แกนทรีเครน',HW:40,x:2788,sign:'Gantry crane วางตู้คอนเทนเนอร์',CAP:8,HUP:28,CK:CKF,HOW:HOWX,TIP:'แกนทรีวิ่งทั้งตัวบนราง ก่อนเดินรถต้องดูแนวรางทุกครั้ง และวางตู้ให้มุมตรงก่อนปลดล็อก',
 AX:{x:['KeyD','KeyA',7,5,-21,21],z:['KeyS','KeyW',10,7,-32,32],r:['KeyE','Space',8,12,8,50]},Q0:{x:0,z:8,r:18},tip:q=>({x:q.x,y:52,z:q.z}),
 LD:[{n:'ตู้น้ำเงิน',x:-19,z:28,w:24,h:12,d:11,m:3,k:'cont',c:0x2467a8},{n:'ตู้แดง',x:-19,z:11,w:24,h:12,d:11,m:4,k:'cont',c:0xb5342a},{n:'ตู้เขียว',x:17,z:28,w:24,h:12,d:11,m:5.5,k:'cont',c:0x1f7a4a}],TG:[{x:-20,z:-30,y:12},{x:18,z:-30,y:7},{x:18,z:-4,y:0}],
 OB:[[-32,0,-35.5,-8,12,-24.5,'ชนตู้ชั้นล่าง'],[4,0,-36,32,7,-24,'ชนพื้นหางลาก'],[-33,0,-14,-13,10,-4,'ชนกองท่อ']],MAN:[-8,-12,2,-3],eye(){return[cl(this.hx*.6,-26,26),15.1,38]},
 bd(g,B){const{box,cyl,grp,m,mat}=B,o=mat(0xd96a1a,.15,.45),d=mat(0x55616a,.4,.5),b=mat(0x1b1f22,.2,.7);for(const z of[-38.2,37.6]){V1('gtrail',g,0,0,z)}LOOK.cont(B,grp(-20,0,-30,g),{w:24,h:12,d:11,c:0x7d8a92});MDL.put('s1','trailer',g);for(const x of[8,12.8,26])for(const z of[-34.6,-25.4])V1('wheelM',g,x,2.3,z).scale.setScalar(.885);
  MDL.put('s1','pipes',g);cones(this,g,B,[[-10,20],[2,20],[31,14],[-32,2]]);
  const w=this.gw=grp(0,0,0,g);V1('gantry',w);const t=this.tr=grp(0,0,0,w);V1('gttr',t)},
 dw(){this.gw.position.x=this.q.x;this.tr.position.z=this.q.z;this.cn.visible=!!this.ck.KeyG},OY:20,VR:100});
// ==================== เครนแบบหมุนรอบฐาน ====================
const polar=o=>mk({tip(q){const R=Math.cos(q.luff)*q.ext;return{x:this.BX+Math.sin(q.slew)*R,y:this.PY+Math.sin(q.luff)*q.ext,z:this.BZ+Math.cos(q.slew)*R}},
 boom(q){if(this.CK[0][3]&&!this.ck.KeyG&&!this.nolegs){return''}const c=Math.cos(q.luff),s=Math.sin(q.luff);for(let l=6;l<q.ext;l+=2){const R=c*l,x=this.BX+Math.sin(q.slew)*R,z=this.BZ+Math.cos(q.slew)*R,y=this.PY+s*l;for(const b of this.obs())if(!b[7]&&x>b[0]-.8&&x<b[3]+.8&&y>b[1]-.8&&y<b[4]+.8&&z>b[2]-.8&&z<b[5]+.8)return'บูม'+b[6]}const t=this.tip(q);if(Math.abs(t.x)>this.HW-1||t.z<-39.5||t.z>39)return'ปลายบูมชนผนัง';return''},...o});
const PX=(a,b,c,d)=>({slew:['KeyA','KeyD',.24,.16,-1e3,1e3],luff:['KeyW','KeyS',.13,.12,a,b],ext:['ArrowUp','ArrowDown',10,16,c,d],r:['KeyE','Space',9,14,6,70]});
const legsOf=(s,g,B,L)=>{s.lgs=L.map(([x,z,dx,dz])=>{const p=B.grp(x,0,z,g),q=B.box(Math.abs(dx)+1,1,Math.abs(dz)+1,B.m.yel,0,3.4,0,p,.1),f=B.grp(0,0,0,p);V1('foot',f);return{p,f,x,z,dx,dz}})};
const legsDraw=(s,dt)=>{s.an+=((s.ck.KeyG?1:0)-s.an)*Math.min(1,dt*3);s.lgs.forEach(l=>{l.p.position.set(l.x+l.dx*(s.an-.9),0,l.z+l.dz*(s.an-.9));l.f.position.y=(1-Math.min(1,s.an*1.05))*2.6})};
// เครนบูมล้อยาง
const crn=polar({id:'crn',n:'เครนบูม (รถเครน)',HW:40,x:2500,sign:'Crane boom ยกของขึ้นดาดฟ้า',BX:0,BZ:20,PY:11,MOM:150,HUP:20,CK:CKL,HOW:HOWP,ENG:160,TIP:'ยิ่งยื่นไกลยิ่งยกได้น้อย ดูตารางพิกัดก่อนเสมอ กางขาค้ำยันให้สุดบนพื้นแข็ง และมีผู้ให้สัญญาณคนเดียว',AX:PX(.35,1.38,34,74),Q0:{slew:PI-.6,luff:1.15,ext:42,r:18},
 LD:[{n:'มัดเหล็ก',x:-25,z:2,w:13,h:6,d:7,m:2,k:'steel'},{n:'คอยล์แอร์',x:-25,z:-15,w:9,h:9,d:8,m:1.4,k:'ac'},{n:'ลังอิฐ',x:27,z:4,w:9,h:8,d:9,m:3}],TG:[{x:-6,z:-29,y:26,w:13,d:8},{x:13,z:-29,y:26,w:13,d:8},{x:27,z:-13,y:0,w:13,d:9}],
 OB:[[-15,0,-39,22,26,-19,'ชนตึก'],[-15,26,-20,22,28.6,-19,'ชนขอบดาดฟ้า'],[-15,0,13,17,9,27,'ชนตัวรถเครน',1]],MAN:[-33,-34,-22,-26],
 eye(){const a=this.q.slew,s=Math.sin(a),c=Math.cos(a);return[s*3-c*-4.6,15.6,20+c*3+s*-4.6]},
 bd(g,B){const{box,cyl,grp,m,mat}=B,y=mat(0xf0b21a,.15,.4),d=mat(0x2a3036,.2,.5),wl=mat(0xc9bfae,0,.9);MDL.put('s1','house',g);
  V1('mcar',g);for(const x of[-15,-8,8,20])for(const z of[14.4,25.6])V1('wheelM',g,x,2.6,z);legsOf(this,g,B,[[-12,13,0,-6],[13,13,0,-6],[-12,27,0,6],[13,27,0,6]]);
  const t=this.tt=grp(0,7.8,20,g);V1('mtt',t);this.cbn=grp(0,0,0,t);V1('mcab',this.cbn);
  boomMesh(this,t,B,y,mat(0xe8ebec,.2,.4),3.2,34,.5)},
 dw(dt){legsDraw(this,dt);boomDraw(this);this.cbn.visible=!(K.isCur(this)&&this.vm===0)},OY:26,VR:108,ctr(){return[this.hx*.35,0,0]}});
function boomMesh(s,t,B,c1,c2,w,L0,py){const{cyl,grp,m}=B,b=s.bm=grp(0,s.PY-t.position.y,0,t),C={b1:c1.color.getHex(),b2:c2.color.getHex()},sec=(k,q,p,L,z)=>{const o=V1(k,p,0,0,z,C);o.scale.set(w*q,w*q,L);return o};sec('bs1',1,b,L0*.94,L0*.47);s.b2=grp(0,0,0,b);sec('bs2',.8,s.b2,L0*.9,0);s.b3=grp(0,0,0,b);sec('bs1',.6,s.b3,L0*.9,0);s.hdm=grp(0,0,0,b);V1('bhead',s.hdm).scale.setScalar(w*.8);s.L0=L0;s.ram=cyl(w*.22,1,m.steel,0,0,0,'y',t);s.tw=t}
function boomDraw(s){s.tw.rotation.y=s.q.slew;s.bm.rotation.x=-s.q.luff;const L=s.q.ext,l=s.L0*.45;s.hdm.position.z=L;s.b3.position.z=L-l;s.b2.position.z=Math.max(l,(L-l+s.L0*.47)/2);const y=s.bm.position.y,r=s.L0*.36,B=[0,1,3],E=[0,y+Math.sin(s.q.luff)*r-.6,Math.cos(s.q.luff)*r];s.seg(s.ram,B,E)}
// ==================== สไปเดอร์เครน ====================
const spd=polar({id:'spd',n:'สไปเดอร์เครน',x:2644,sign:'Spider crane ยกกระจกขึ้นชั้นลอย',BX:0,BZ:8,PY:9,MOM:42,HUP:24,CK:CKL,HOW:HOWP,ENG:120,TIP:'สไปเดอร์เครนเล็กพอผ่านประตู แต่ขาทั้งสี่ต้องกางครบและรองแผ่นบนพื้นรับน้ำหนักได้ ก่อนยกทุกครั้ง',AX:PX(.2,1.38,16,48),Q0:{slew:0,luff:1.1,ext:20,r:8},
 LD:[{n:'กระจก 1',x:-24,z:14,w:11,h:10,d:4,m:.7,k:'glass'},{n:'กระจก 2',x:24,z:14,w:11,h:10,d:4,m:.7,k:'glass'},{n:'ลังเครื่องมือ',x:-25,z:0,w:7,h:6,d:7,m:1.2}],TG:[{x:-10,z:-22,y:16,w:11,d:5},{x:10,z:-22,y:16,w:11,d:5},{x:25,z:-4,y:0,w:11,d:7}],
 OB:[[-21,0,-31,21,16,-15,'ชนชั้นลอย'],[-21.5,16,-16.5,-19.5,28,-14.5,'ชนเสา'],[-1,16,-16.5,1,28,-14.5,'ชนเสา'],[19.5,16,-16.5,21.5,28,-14.5,'ชนเสา']],MAN:[-33,-17,-25,-9],eye(){return[-13,15.1,30]},
 bd(g,B){const{box,cyl,grp,m,mat}=B,r=mat(0xc9252b,.15,.4),d=mat(0x2a3036,.2,.5),st=mat(0x55616a,.4,.5);MDL.put('s1','mezz',g);
  V1('spbody',g);
  this.lg2=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>{const p=grp(a*2.4,5,8+b*3.4,g);p.rotation.y=Math.atan2(a,b*.95);const u=grp(0,0,0,p);V1('splegu',u);const k=grp(0,0,8,u);V1('splegk',k);const f=V1('spfoot',k,0,0,7);return{u,k,f}});
  const t=this.tt=grp(0,6.4,8,g);V1('sptt',t);boomMesh(this,t,B,r,mat(0xe8ebec,.2,.4),1.7,16)},
 dw(dt){this.an+=((this.ck.KeyG?1:0)-this.an)*Math.min(1,dt*3);const a=this.an;this.lg2.forEach(l=>{l.u.rotation.x=-1.35+a*1.05;l.k.rotation.x=2.6-a*1.93});boomDraw(this)},OY:18,VR:80});
// ==================== จิบเครน ====================
const jib=mk({id:'jib',n:'จิบเครน',x:2716,sign:'Jib crane ป้อนชิ้นงานเข้าเครื่อง',CAP:1,BX:0,BZ:0,HUP:18,CK:CKF,HOW:'A D หมุนแขน, W S เลื่อนรอกออกหรือเข้า รอให้นิ่งแล้วค่อยลด (E)',TIP:'จิบเครนเหมาะกับงานป้อนเครื่องซ้ำ ๆ หมุนแขนช้า ๆ เพราะปลายแขนวิ่งเร็วกว่าที่เห็น',
 AX:{slew:['KeyA','KeyD',.3,.22,-1e3,1e3],rad:['KeyW','KeyS',8,7,7.5,30],r:['KeyE','Space',7,12,5,34]},Q0:{slew:.6,rad:16,r:14},tip(q){return{x:Math.sin(q.slew)*q.rad,y:37,z:Math.cos(q.slew)*q.rad}},rad(q=this.q){return q.rad},
 LD:[{n:'มอเตอร์',x:-17,z:17,w:7,h:6,d:6,m:.4,k:'motor'},{n:'ลังเฟือง',x:0,z:26,w:6,h:6,d:6,m:.6},{n:'แม่พิมพ์',x:17,z:17,w:7,h:5,d:6,m:.8,k:'steel'}],TG:[{x:-20,z:-14,y:9,w:7,d:7},{x:2,z:-25,y:9,w:7,d:7},{x:23,z:-12,y:6,w:7,d:7}],
 OB:[[-27,0,-20,-13,9,-8,'ชนโต๊ะเครื่อง'],[-5,0,-31,9,9,-19,'ชนโต๊ะงาน'],[16,0,-18,30,6,-6,'ชนรถเข็น'],[-33,0,-3,-23,20,8,'ชนตู้เครื่อง'],[-2,0,-2,2,34,2,'ชนเสาเครน']],MAN:[19,-2,31,6],eye(){return[cl(this.hx*.5+4,-24,24),15.1,37]},
 bd(g,B){const{box,cyl,grp,m,mat}=B,y=mat(0xf0b21a,.15,.45),b=mat(0x2b6496,.15,.45),w=mat(0xb98a58,0,.7);V1('jibcol',g);
  V1('wtable',g,-20,0,-14);V1('wtable',g,2,0,-25);V1('tcart',g,23,0,-12);V1('cabinet',g,-28,0,2.5).scale.set(1,.833,.917);
  cones(this,g,B,[[-10,10],[10,10],[-31,14],[31,12]]);const a=this.arm=grp(0,40,0,g);V1('jibarm',a);this.tr=grp(0,0,0,a);V1('jibtr',this.tr)},
 dw(){this.arm.rotation.y=this.q.slew;this.tr.position.z=this.q.rad;this.cn.visible=!!this.ck.KeyG},OY:14,VR:78});
// ==================== รถเฮียบ ====================
const PK={x:6,z:8,h:PI/2},DV={x:-32,z:27,h:PI/2},ST0={x:-34,z:27,h:PI/2},WB=26;
const hib=polar({id:'hib',n:'รถเฮียบ',x:2467,HW:65,sign:'ขับเข้าจอด ยกของขึ้นรถ แล้วไปส่ง',BX:0,BZ:0,PY:19,MOM:48,HUP:22,CK:[['KeyT','บีบแตร',5]],HOW:HOWP,ENG:200,TIP:'ก่อนออกรถต้องเก็บบูม เก็บขาช้าง และรัดของทุกครั้ง บูมที่ยกค้างไปเกี่ยวสะพานหรือสายไฟคืออุบัติเหตุรถเฮียบที่พบบ่อย',AX:PX(-.1,1.35,15,46),Q0:{slew:-PI/2,luff:.05,ext:15,r:6},
 LD:[{n:'ลังปั๊มน้ำ',x:14,z:-15,w:9,h:8,d:9,m:1},{n:'ลังเหล็ก',x:33,z:-17,w:9,h:8,d:9,m:1.3}],TG:[],OB0:[[-62,0,-38,-30,10,-22,'ชนกองพาเลท'],[52,0,-6,62,18,6,'ชนตู้ไฟ']],MAN:[-14,-34,-2,-24],
 start(){Object.assign(this,{mode:'drive',ph:0,tx:ST0.x,tz:ST0.z,th:ST0.h,tv:0,ts:0,sp:0,strap:false,park:0,leg:false});this.base()},
 base(){const s=Math.sin(this.th),c=Math.cos(this.th);this.BX=this.tx+s*21;this.BZ=this.tz+c*21;const t=this.tip(this.q);this.hx=t.x;this.hz=t.z;this.sx1=this.sz1=this.vx=this.vz=0},
 obs(){const x=this.tx,z=this.tz;return this.mode==='crane'?[...this.OB0,[x-13,0,z-7,x+18.4,12,z+7,'ชนกระบะ',1],[x+24.5,0,z-7,x+39,27,z+7,'ชนหัวรถ']]:this.OB0},
 tgs(){const s=Math.sin(this.th),c=Math.cos(this.th);return[-6.5,5.5].map(b=>({x:this.tx+s*b,z:this.tz+c*b,y:12,w:9,d:9}))},
 hitT(x,z,h){const s=Math.sin(h),c=Math.cos(h);for(let b=-13;b<=39;b+=2.6)for(const a of[-6.8,0,6.8]){const X=x+s*b+c*a,Z=z+c*b-s*a;if(Math.abs(X)>63.5||Z<-39.5||Z>39.5)return'รถชนรั้วหรือผนัง';for(const o of this.OB0)if(X>o[0]&&X<o[3]&&Z>o[2]&&Z<o[5])return'รถ'+o[6];for(const l of this.ld)if(!l.ok&&Math.abs(X-l.x)<l.w/2&&Math.abs(Z-l.z)<l.d/2)return'รถชนลังสินค้า';const m=this.MAN;if(X>m[0]&&X<m[2]&&Z>m[1]&&Z<m[3])return'รถเข้าเขตคนทำงาน'}return''},
 near(p){return{d:hyp(this.tx-p.x,this.tz-p.z),a:Math.abs(wrap(this.th-p.h))}},stow(){return this.att<0&&this.q.ext<16&&this.q.r<9},
 legs(){},press2(k){},
 toggle(){if(this.mode==='drive'){const n=this.near(PK);if(this.ph)return toast('ของอยู่บนรถแล้ว ไปส่งที่ช่องส่งของ');if(this.tv)return toast('หยุดรถก่อน',1);if(n.d>5||n.a>.16)return toast('จอดให้อยู่ในช่องยกของก่อนกางขา',1);this.park=n.d<1.5?15:n.d<3?12:8;this.th=PK.h;this.mode='crane';this.leg=true;Object.assign(this.q,{slew:-PI/2,luff:.95,ext:17,r:8});this.base();toast(`กางขาค้ำยันแล้ว (จอดคลาด ${(n.d/10).toFixed(1)} ม.) ใช้เครนได้`)}
  else{if(this.att>=0)return toast('วางโหลดก่อน',1);if(this.left())return toast('ยังยกของขึ้นรถไม่ครบ');if(!this.stow())return toast('เก็บบูมก่อน: หดบูมสุด (↓) และยกตะขอขึ้นสุด (Space)',1);this.leg=false;this.mode='drive';this.ph=1;this.rel=this.ld.map(l=>[l.x-this.tx,l.z-this.tz]);toast('เก็บขาแล้ว รัดของ (F) แล้วขับไปส่ง')}},
 press(k){if(k==='KeyO')return this.cmd('view');if(k==='KeyT'){this.ck.KeyT=true;K.beep?.();return toast('ปี๊น ปี๊น!')}if(k==='KeyG'){this.toggle();return}if(k==='KeyF'){if(this.mode==='drive'){if(this.ph&&!this.strap){this.strap=true;K.click?.();toast('รัดสินค้าแน่นแล้ว')}return}if(this.att<0&&this.can()<0)toast('ตะขอยังไม่อยู่เหนือหูยก',1);if(this.att>=0&&!this.on)toast('ห้ามปลดตะขอขณะโหลดลอยอยู่',1)}},
 pre(dt,k){if(this.mode==='drive'&&(k('ArrowUp')||k('ArrowDown'))){if(!this.wA){this.wA=true;toast('ใช้บูมได้หลังจอดเข้าช่องและกางขาแล้ว (G)')}}else this.wA=false;this.an+=((this.leg?1:0)-this.an)*Math.min(1,dt*3);if(this.mode!=='drive')return false;const a=(k('KeyW')?1:0)-(k('KeyS')?1:0),st=(k('KeyD')?1:0)-(k('KeyA')?1:0);if(a){this.ready();if(this.ph&&!this.strap)this.P('ออกรถโดยไม่รัดสินค้า',10)}this.tv=a?cl(this.tv+a*(a*this.tv<0?24:9)*dt,-9,14):this.tv*Math.max(0,1-dt*2.6);if(Math.abs(this.tv)<.1&&!a)this.tv=0;this.ts+=(st*.78-this.ts)*Math.min(1,dt*3);
  if(this.tv){const h=this.th-Math.tan(this.ts)*this.tv/WB*dt,x=this.tx+Math.sin(h)*this.tv*dt,z=this.tz+Math.cos(h)*this.tv*dt,e=this.hitT(x,z,h);if(e){this.bump(e,10);this.tv*=-.15}else{const d=h-this.th;this.tx=x;this.tz=z;this.th=h;this.q.slew+=d;this.sp+=this.tv*dt;if(this.ph){const c=Math.cos(d),s=Math.sin(d);this.rel=this.rel.map(([X,Z])=>[X*c+Z*s,-X*s+Z*c]);this.ld.forEach((l,i)=>{l.x=x+this.rel[i][0];l.z=z+this.rel[i][1]})}this.base()}}
  if(this.ph&&!this.tv){const n=this.near(DV);if(n.d<5&&n.a<.2)this.end=.01}return true},
 done1(){return false},
 fin(){const k=2-this.left(),a=this.ld.reduce((s,l)=>s+(l.ok?l.sc:0),0),n=this.near(DV),e=this.ph&&n.d<5&&n.a<.2?35:0;done(a+this.park+e-this.pen.reduce((s,p)=>s+p[1],0),[['จอดเข้าช่องยกของ',this.park+'/15'],[`ยกของขึ้นกระบะ ${k} จาก 2`,a+'/50'],['เก็บบูม เก็บขา และไปส่งถึงที่',e+'/35'],...this.pen.map(p=>[p[0],'-'+p[1]])],this.TIP)},
 gd(){if(this.mode==='drive'){if(!this.ph){const n=this.near(PK);return n.d<5&&n.a<.16&&!this.tv?['จอดได้แล้ว กางขาค้ำยัน','กด G',.2]:['ขับไปจอดในช่องยกของ',this.ck.KeyT?'W S เดินหน้าถอยหลัง, A D เลี้ยว จอดให้ตรงกรอบ':'บีบแตร (T) ก่อนออกรถ W S เดินหน้าถอยหลัง, A D เลี้ยว',.05]}return this.strap?['ถอยไปส่งที่ช่องส่งของ','ถอยรถ (S) กลับช่องเดิมที่เริ่ม',.9]:['รัดสินค้าก่อนออกรถ','กด F',.85]}if(!this.left())return this.stow()?['เก็บบูมเรียบร้อย เก็บขาค้ำยัน','กด G',.82]:['เก็บบูมก่อนออกรถ',`${this.q.ext<16?'✓':'○'} หดบูมสุด (↓)  ${this.q.r<9?'✓':'○'} ยกตะขอขึ้นสุด (Space)`,.75];return null},
 hd0(){if(this.mode!=='drive')return null;const p=this.ph?DV:PK,s=Math.sin(this.th),c=Math.cos(this.th),dx=p.x-this.tx,dz=p.z-this.tz,f=dx*s+dz*c,r=-(dx*c-dz*s);return[['ความเร็ว',Math.abs(this.tv*.36).toFixed(1)+' กม./ชม.'],['พวงมาลัย',`${Math.abs(this.ts)<.05?'ตรง':this.ts>0?'ขวา':'ซ้าย'} ${Math.round(Math.abs(this.ts)*57)}°`],['ช่องจอด',`${Math.abs(f)<1.5&&Math.abs(r)<1.5?'ตรงช่อง':(f>0?'หน้า ':'หลัง ')+(Math.abs(f)/10).toFixed(1)+' · '+(r>0?'ขวา ':'ซ้าย ')+(Math.abs(r)/10).toFixed(1)+' ม.'} · เอียง ${Math.round(this.near(p).a*57.3)}°`]]},
 panel(){return btn('KeyW','เดินหน้า / ยกบูม (W)')+btn('KeyS','ถอย / ลดบูม (S)')+btn('KeyA','เลี้ยว / หมุนซ้าย (A)')+btn('KeyD','เลี้ยว / หมุนขวา (D)')+btn('ArrowUp','ยืดบูม (↑)')+btn('ArrowDown','หดบูม (↓)')+btn('Space','▲ ยกตะขอ (Space)','pri')+btn('KeyE','▼ ลดตะขอ (E)','pri')+btn('KeyF','คล้อง / ปลด / รัดของ (F)','pri')+btn('KeyG','กาง / เก็บขา (G)','pri')+btn('KeyT','แตร (T)')+cmd('view','มุมมอง: '+VN[this.vm]+' (O)','pri')+cmd('send','จบงาน')},
 busy(){return Math.abs(this.tv)>.5||(this.att>=0&&!this.on)},cab(){return this.mode==='drive'},
 eye(){const s=Math.sin(this.th),c=Math.cos(this.th);if(this.mode==='drive')return[this.tx+s*30-c*3,21.5,this.tz+c*30+s*3,this.th+PI+(this.tv<-.5||(this.ph&&this.tv<=0)?PI:0),this.tv<-.5||this.ph?.34:.16];return[this.tx+4,15.1,this.tz+20]},
 bd(g,B){const{box,cyl,grp,m,mat,add,T}=B,bl=mat(0x1f63a8,.15,.4),d=mat(0x2a3036,.2,.5),y=mat(0xf0642a,.15,.4),gl=new T.MeshStandardMaterial({color:0x7fb4cc,transparent:true,opacity:.4,roughness:.08,metalness:.3}),ty=mat(0x15181b,.1,.8);
  const slot=(p,t)=>{const k=[p.x+13,p.z];this.line(56,.6,k[0],.05,k[1]-8.4);this.line(56,.6,k[0],.05,k[1]+8.4);this.line(.6,17,k[0]-28,.05,k[1]);this.line(.6,17,k[0]+28,.05,k[1]);this.text(t,22,4,k[0],.07,k[1],'#ffae00')};slot(PK,'ช่องยกของ');slot(DV,'ช่องส่งของ');
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)LOOK.crate(B,grp(-56+i*10,j*5,-30,g),{w:9,h:5,d:12});V1('cabinet',g,57,0,6).scale.set(1,.75,1);
  const t=this.tk=grp(0,0,0,g);V1('hbody',t);const sw=this.st=grp(-3,16.6,35.2,t);sw.position.x=-3;sw.rotation.x=.9;this.rim=grp(0,0,0,sw);V1('hsteer',this.rim);const gv=mat(0xe2662a,0,.85);for(const q of[-1,1])add(new T.SphereGeometry(.5,14,10),gv,q*1.8,.4,-.1,this.rim);
  this.wh=[[32,1],[2,0],[-7,0]].flatMap(([z,f])=>[-6,6].map(x=>{const k=grp(x,3,z,t),s=grp(0,0,0,k);V1('wheelT',s);return{k,s,f}}));
  this.lgs=[-1,1].map(q=>{const p=grp(0,0,21,t);V1('hleg',p);const f=grp(q*3.6,0,0,p);V1('foot',f).scale.y=1.35;return{p,f,q}});V1('hbase',t);
  const a=this.tt=grp(0,14,0,g);V1('hcol',a);this.s1=grp(0,0,0,a);V1('bs1',this.s1).scale.set(2,2.1,1);this.s2=grp(0,0,0,a);V1('bs2',this.s2).scale.set(1.5,1.55,1);this.jt=cyl(1.3,2.6,d,0,0,0,'x',a);this.belt=grp(0,0,0,t);for(const b of[-6.5,5.5])for(const e of[-2,2]){box(9.4,.12,.7,mat(0xffc917,0,.7),0,20.1,b+e,this.belt,.02);for(const q of[-1,1])box(.12,8,.7,mat(0xffc917,0,.7),q*4.65,16,b+e,this.belt,.02)}},
 dw(){this.tk.position.set(this.tx,0,this.tz);this.tk.rotation.y=this.th;this.wh.forEach(w=>{w.s.rotation.x=this.sp/3;if(w.f)w.k.rotation.y=-this.ts*.8});this.rim.rotation.z=this.ts*4;this.belt.visible=this.strap;this.lgs.forEach(l=>{l.p.position.x=l.q*this.an*6;l.f.position.y=(1-this.an)*2.8});
  // บูมพับสองท่อน: หาข้อศอกจากปลายบูม
  const q=this.q,R=Math.cos(q.luff)*q.ext,Y=5+Math.sin(q.luff)*q.ext,A=17,D=hyp(R,Y-5)||1,b=Math.max(4,Math.abs(D-A)+3,q.ext*.72),ca=cl((A*A+D*D-b*b)/(2*A*D),-1,1),e=Math.atan2(Y-5,R)+Math.acos(ca),ex=Math.cos(e)*A,ey=5+Math.sin(e)*A;this.tt.position.set(this.BX,14,this.BZ);this.tt.rotation.y=q.slew;const pl=(o,z0,y0,z1,y1)=>{const l=hyp(z1-z0,y1-y0);o.scale.z=l;o.position.set(0,(y0+y1)/2,(z0+z1)/2);o.rotation.x=-Math.atan2(y1-y0,z1-z0)};if(this.mode==='drive'){this.tt.rotation.y=this.th+PI/2;pl(this.s1,-1,5,5,13);pl(this.s2,5,13,-5.5,9);this.jt.position.set(0,13,5)}else{pl(this.s1,0,5,ex,ey);pl(this.s2,ex,ey,R,Y);this.jt.position.set(0,ey,ex)}const dr=this.mode==='drive';this.rope.forEach(o=>o.visible=!dr);this.hk.visible=!dr},
 OY:16,VR:92,ctr(){return[this.tx*.6+8,0,this.tz*.6]}});
const L=[hib,crn,ohc,spd,jib,gan];let X=2402;for(const s of L){s.x=X+s.HW;X+=2*s.HW}window.CRX=[2402,X];
return L};
