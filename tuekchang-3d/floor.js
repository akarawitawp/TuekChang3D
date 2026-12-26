// พื้นอีพอกซี่ ทางเดินเส้นเหลือง และการกั้นเขตสถานี ทุกชั้น
window.makeFloor=({SG,T,sc,tex,add,box,cyl,M,m,WALL,STN,ORDER,ST})=>{
const GREEN='#14593a',LANE=0x1d7048,YEL=0xffae00,HALF=2.8; // HALF = ครึ่งความกว้างทางแยก
// ---------- พื้นอีพอกซี่: เรียบ เงา มีเกล็ดสีจาง ๆ ----------
const epoxy=tex(1024,1024,g=>{g.fillStyle=GREEN;g.fillRect(0,0,1024,1024);for(let i=0;i<5200;i++){g.fillStyle=['rgba(255,255,255,.10)','rgba(12,60,34,.16)','rgba(190,235,205,.13)'][i%3];const s=1+Math.random()*2.6;g.fillRect(Math.random()*1024,Math.random()*1024,s,s)}});
epoxy.wrapS=epoxy.wrapT=T.RepeatWrapping;
const slab=(x0,x1,z0=-25,z1=55)=>{const t=epoxy.clone();t.needsUpdate=true;const w=x1-x0;const D=z1-z0;t.repeat.set(w/26,D/26);const o=new T.Mesh(new T.PlaneGeometry(w,D),new T.MeshStandardMaterial({map:t,roughness:.2,metalness:.05,envMapIntensity:.6}));o.rotation.x=-Math.PI/2;o.position.set((x0+x1)/2,0,(z0+z1)/2);o.receiveShadow=true;sc.add(o)};
const flat=(w,d,x,z,y,mt)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),mt);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;sc.add(o);return o};
const pt=(c,r=.45,o=-1)=>new T.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:o,polygonOffsetUnits:o*4}),yel=pt(YEL,.5,-3),lane=pt(LANE,.24);
// แถบเหลืองดำรอบเครื่อง
const hz=tex(128,128,g=>{g.fillStyle='#ffc917';g.fillRect(0,0,128,128);g.fillStyle='#15181b';for(let i=-1;i<3;i++){g.beginPath();g.moveTo(i*64,128);g.lineTo(i*64+32,128);g.lineTo(i*64+160,0);g.lineTo(i*64+128,0);g.fill()}});hz.wrapS=hz.wrapT=T.RepeatWrapping;
const stripe=(w,d,x,z)=>{const t=hz.clone();t.needsUpdate=true;t.repeat.set(w/1.1,d/1.1);flat(w,d,x,z,.03,new T.MeshStandardMaterial({map:t,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}))};
const danger=(x0,z0,x1,z1)=>{const w=.6;stripe(x1-x0,w,(x0+x1)/2,z1);stripe(w,z1-z0,x0,(z0+z1)/2);stripe(w,z1-z0,x1,(z0+z1)/2)};
// ---------- ทางเดิน: รวมสี่เหลี่ยมแล้วตีเส้นเฉพาะขอบนอก ----------
const lanes=R=>{const W=.55,hole=(a,b,cuts)=>{let s=[[a,b]];for(const[c,d]of cuts)s=s.flatMap(([p,q])=>d<=p||c>=q?[[p,q]]:[[p,c],[d,q]].filter(k=>k[1]-k[0]>.02));return s};
 R.forEach(([x0,z0,x1,z1],i)=>{flat(x1-x0,z1-z0,(x0+x1)/2,(z0+z1)/2,.012+i%3*.002,lane);const O=R.filter((_,j)=>j!==i);
  for(const[z,s]of[[z0,1],[z1,-1]])for(const[a,b]of hole(x0,x1,O.filter(r=>r[1]<z-s*.01&&r[3]>z-s*.01||r[1]<=z&&r[3]>=z&&r[1]<z&&r[3]>z).map(r=>[r[0],r[2]])))flat(b-a+W,W,(a+b)/2,z,.034,yel);
  for(const[x,s]of[[x0,1],[x1,-1]])for(const[a,b]of hole(z0,z1,O.filter(r=>r[0]<x-s*.01&&r[2]>x-s*.01).map(r=>[r[1],r[3]])))flat(W,b-a+W,x,(a+b)/2,.034,yel)})};
// ลูกศรและเลขสถานีบนพื้น
const mark=(t,x,z,s=3)=>{const o=flat(s,s,x,z,.04,new T.MeshStandardMaterial({transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-20,map:tex(256,256,g=>{g.fillStyle='#fff';g.textAlign='center';g.font='700 190px "IBM Plex Sans Thai",sans-serif';g.fillText(t,128,196,250)})}));return o};
// ---------- รั้วกั้นเตี้ยสีเหลือง ----------
const rail=(x0,x1,z)=>{if(x1-x0<1.5)return;const L=x1-x0,n=Math.max(1,Math.round(L/5.5));for(let i=0;i<=n;i++){const x=x0+L*i/n;MDL.put('s1','post',sc,x,0,z).scale.y=.89}for(const y of[2.1,3.8])cyl(.15,L,m.yel,(x0+x1)/2,y,z,'x');WALL.push([x0-.2,z-.25,x1+.2,z+.25,4.2]);if(L>9)SG?.rail((x0+x1)/2,z+.25)};
// ---------- วางผังแต่ละชั้น ----------
const MZ=[30,36],RZ=12.2; // ทางเดินหลัก และแนวรั้ว
const FL=[{a:-40,b:160,x0:-23.4,x1:154,e:[28,69,111,154]},{a:397,b:615,x0:400.6,x1:610.5,e:[401,443,485,527,569,611]},{a:797,b:1041,x0:800.6,x1:1038.5,e:[801,847,890,936,984,1039]},{a:1197,b:1433,x0:1200.6,x1:1428.5,e:[1201,1248,1292,1336,1380,1429]},{a:1597,b:1801,x0:1600.6,x1:1794.5,e:[1606,1643.5,1675,1705,1735,1765,1795]},{a:1997,b:2309,x0:2000.6,x1:2302.5,e:[2001,2043,2085,2127,2170,2214,2258,2303]},{a:2398,b:2880,x0:2402.6,x1:2871,e:[]}];
FL.forEach((f,k)=>{slab(f.a,f.b);if(k===6)slab(f.a,f.b,-63,-25);const R=[[f.x0,MZ[0],f.x1,MZ[1]]],S=STN.filter(t=>t.fl===k+1);
 S.forEach(t=>{if(t.id==='fork'){slab(-24.2,106.5,55,150);stripe(128,.6,41,47.1);R.push([t.x+t.sx-HALF,35.5,t.x+t.sx+HALF,46.6]);return}if(t.cr){R.push([t.x-HALF,25,t.x+HALF,30.5]);stripe(t.HW*2-2,.6,t.x,23.6);mark(String(ORDER.indexOf(t.id)+1),t.x,27.6,3.4);return}if(t.yard){if(t.id==='xlift'){slab(106.5,276.6,55,150);slab(160,276.6,46,55);stripe(48,.6,131.4,47.1)}R.push([t.x+t.sx-HALF,35.5,t.x+t.sx+HALF,46.6]);return}const c=t.x+t.sx,b=t.box,i=f.e.findIndex((v,j)=>t.x>v&&t.x<f.e[j+1]),L=f.e[i],Q=f.e[i+1];R.push([c-HALF,t.z+t.sz-1.6,c+HALF,MZ[0]+.5]);
  danger(t.x+b[0]-.7,t.z+b[1]-.4,t.x+b[2]+.7,t.z+b[3]+.7);mark(String(ORDER.indexOf(t.id)+1),c,25.6);
  if(i>=0){rail(L+1,c-HALF-1.4,RZ);rail(c+HALF+1.4,Q-1,RZ)}});
 if(k===0){ // เขตเครื่องกลึงมีหลายจุดใช้งาน: เครื่อง ตู้นิรภัย ชั้นวัสดุ รถเข็น โต๊ะตรวจ
  R.push([.8-HALF,4,.8+HALF,30.5],[-23.4,14.2,-1.5,19.8],[-20.2,-1,-14.6,14.7],[15.2,12.4,20.8,30.5],[10.4,3.2,13.3,18.4],[13,14.4,15.6,18.4]);
  danger(-8.2,-2.8,10,4.1);mark('2',.8,25.6);rail(-11.8,-3.6,RZ);rail(5.4,9.2,RZ)}
 lanes(R);for(let x=f.x0+14;x<f.x1-6;x+=28){const o=mark('➜',x,33,3);o.position.y=.041}});
};
