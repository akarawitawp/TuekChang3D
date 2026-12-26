// ป้าย Safety First ทั่วตึก: ใช้ภาพป้ายร่วมกันเพื่อให้เบา
window.makeSigns=({T,sc,tex,add,box,M,m})=>{
const mk=(c,icon,t,s)=>new T.MeshStandardMaterial({roughness:.55,map:tex(900,500,g=>{g.fillStyle='#fff';g.fillRect(0,0,900,500);g.fillStyle=c;g.fillRect(16,16,868,190);g.fillStyle='#fff';g.fillRect(70,88,100,34);g.fillRect(103,55,34,100);g.font='800 112px "IBM Plex Sans Thai",Arial,sans-serif';g.textAlign='left';g.fillText('SAFETY FIRST',205,150,650);g.fillStyle='#14191d';g.textAlign='center';g.font='700 92px "IBM Plex Sans Thai",sans-serif';g.fillText(t,450,325,850);g.font='600 60px "IBM Plex Sans Thai",sans-serif';g.fillText(s,450,430,850);g.strokeStyle=c;g.lineWidth=12;g.strokeRect(6,6,888,488)})});
const GN='#0f8a4a',RD='#c9252b',OR='#d96a00',S={
 all:mk(GN,'','ปลอดภัยไว้ก่อน','หยุด คิด แล้วค่อยลงมือทำ'),ppe:mk(GN,'','สวมหมวกและแว่นทุกครั้ง','ถอดถุงมือก่อนใช้เครื่องหมุน'),run:mk(GN,'','ห้ามวิ่งในพื้นที่ทำงาน','เดินในเส้นเหลืองเท่านั้น'),phone:mk(OR,'','ห้ามใช้โทรศัพท์','ขณะเดินและใช้เครื่องจักร'),
 lift:mk(OR,'','ระวังรถโฟล์คลิฟท์','หยุดมองซ้ายขวาก่อนข้าม'),high:mk(OR,'','งานบนที่สูง','คล้องสายนิรภัยทุกครั้ง'),crane:mk(RD,'','ระวังของตกจากที่สูง','ห้ามยืนใต้แนวยกเด็ดขาด'),elec:mk(RD,'','อันตราย ไฟฟ้าแรงดันสูง','ตัดไฟและเช็กไฟก่อนแตะ'),air:mk(OR,'','ระวังแรงดันลมและน้ำมัน','ระบายแรงดันก่อนถอดสาย'),tidy:mk(GN,'','เก็บเครื่องมือเข้าที่','ใช้เสร็จ เช็ด แล้วแขวนคืน'),hot:mk(RD,'','ระวังสะเก็ดไฟ','ห้ามวางของไวไฟใกล้จุดเชื่อม')};
const put=(k,x,y,z,ry=0,w=9)=>{const h=w*5/9,o=new T.Mesh(new T.PlaneGeometry(w,h),S[k]);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;sc.add(o);const b=new T.Mesh(new T.BoxGeometry(w+.3,h+.3,.12),m.dark);b.position.set(x-Math.sin(ry)*.08,y,z-Math.cos(ry)*.08);b.rotation.y=ry;sc.add(b)};
for(const x of[-10,32,58,90]){put('lift',x,3.4,47.7,Math.PI,5);put('lift',x,3.4,48.3,0,5)}for(const x of[-2,82]){const o=new T.Mesh(new T.PlaneGeometry(11,6.1),S[x<0?'lift':'all']);o.position.set(x,24,148.9);o.rotation.y=Math.PI;sc.add(o)}
for(const x of[113,135]){put('high',x,3.4,47.7,Math.PI,5);put('high',x,3.4,48.3,0,5)}for(const x of[172,258]){const o=new T.Mesh(new T.PlaneGeometry(13,7.2),S.high);o.position.set(x,30,148.9);o.rotation.y=Math.PI;sc.add(o)}
for(let x=2436;x<2872;x+=68){put('crane',x,3.4,23.3,0,5)}
const W=-8.62,L=Math.PI/2;
// ผนังหลัง ระหว่างสถานี
[['ppe',28],['phone',69],['run',111]].forEach(([k,x])=>put(k,x,23.6,W));
[['all',443],['hot',485],['ppe',527],['tidy',569]].forEach(([k,x])=>put(k,x,23.6,W));
[['elec',847],['all',890],['elec',936],['phone',984]].forEach(([k,x])=>put(k,x,23.6,W));
[['air',1248],['all',1292],['air',1336],['ppe',1380]].forEach(([k,x])=>put(k,x,23.6,W));
[['tidy',1643.5],['all',1675],['ppe',1705],['tidy',1735],['all',1765]].forEach(([k,x])=>put(k,x,23.6,W,0,8));
[['tidy',2043],['hot',2085],['all',2127],['elec',2170],['ppe',2214],['tidy',2258]].forEach(([k,x])=>put(k,x,23.6,W));
// ผนังซ้าย ระหว่างประตูกับลิฟต์ และเหนือตู้อุปกรณ์
for(const x of[-23.7,400.3,800.3,1200.3,1600.3,2000.3])put('all',x,27,24,L,11);put('ppe',-23.7,18.4,3,L,8);for(const x of[400.3,800.3,1200.3,1600.3,2000.3])put('run',x,12,16,L,10);
// หน้าตึก สองข้างประตู
for(const q of[-1,1]){for(const e of[-2.7,2.7])box(.3,8.4,.3,m.dark,-400+q*11.6+e,4.2,4.2);put(q<0?'all':'ppe',-400+q*11.6,6.4,4.5,0,6)}
// ป้ายตั้งพื้นตามทางเดิน
const stand=(k,x,z)=>{put(k,x,4.1,z,0,5.4);MDL.put('s1','stand',sc,x,0,z)};
stand('run',28,27.5);stand('phone',103,27.5);stand('lift',153,27.5);stand('run',465,27.5);stand('hot',500,27.5);stand('elec',890,27.5);stand('elec',936,27.5);stand('air',1248,27.5);stand('air',1300,27.5);stand('tidy',1675,27.5);stand('tidy',1735,27.5);stand('hot',2085,27.5);stand('elec',2214,27.5);
return{walls:[28,103,153,465,500,890,936,1248,1300,1675,1735,2085,2214].map(x=>[x-2.7,26.4,x+2.7,28,6.6]),rail:(x,z)=>put(['all','run','ppe'][Math.abs(Math.round(x))%3],x,3,z,0,3.6)}};
