// ตัวโหลดโมเดลที่ปั้นใน Blender: พิกัดย่อเป็น int16, เงา AO เก็บเป็นสีจุดยอด
window.MDL=(()=>{const C={};let T;return{use(t){T=t},ok:n=>!!window['MODEL_'+n],
 // คลายไฟล์ทุกโมเดลก่อนสร้างฉาก (แยกแกน + เดลตา + deflate)
 async load(){for(const k in window)if(k.startsWith('MODEL_')){const D=window[k];if(D.z&&!D.u){const s=atob(D.z),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);D.z='1';D.u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}}},
 geo(n){if(C[n])return C[n];const D=window['MODEL_'+n],u=D.u,o={mats:D.mats,parts:{}};let p=0;
  const S=(k,f)=>{let v=0;for(let i=0;i<k;i++){v=(v+(u[p+i]|u[p+k+i]<<8))<<16>>16;f(i,v)}p+=2*k},B=(k,f)=>{let v=0;for(let i=0;i<k;i++){v=v+u[p+i]&255;f(i,v)}p+=k};
  for(const k in D.parts){const q=D.parts[k];o.parts[k]=q.g.map(([m,nv,ni])=>{const g=new T.BufferGeometry(),ps=new Float32Array(nv*3),ns=new Int8Array(nv*3),cl=new Uint8Array(nv*3),ix=nv>65535?new Uint32Array(ni):new Uint16Array(ni);
   for(let j=0;j<3;j++)S(nv,(i,v)=>ps[i*3+j]=v/32767*q.s);for(let j=0;j<3;j++)B(nv,(i,v)=>ns[i*3+j]=v);B(nv,(i,v)=>cl[i*3]=cl[i*3+1]=cl[i*3+2]=v);
   let h=0;for(let i=0;i<ni;i++){const c=u[p+i]|u[p+ni+i]<<8;ix[i]=h-c;if(!c)h++}p+=2*ni;
   g.setAttribute('position',new T.BufferAttribute(ps,3));g.setAttribute('normal',new T.BufferAttribute(ns,3,true));g.setAttribute('color',new T.BufferAttribute(cl,3,true));g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();return[m,g]})}
  D.u=null;return C[n]=o},
 // สร้างชิ้นส่วนใส่กลุ่ม p; M = ตารางวัสดุ {ชื่อ: Material}
 part(n,k,p,M){const o=new T.Group();for(const[m,g]of this.geo(n).parts[k]){const e=new T.Mesh(g,M[m]);e.castShadow=e.receiveShadow=true;o.add(e)}p.add(o);return o},
 // วางชิ้นส่วนที่ตำแหน่ง x,y,z โดยใช้วัสดุชุดเดียวกันทั้งไฟล์
 put(n,k,p,x=0,y=0,z=0,over){const o=this.part(n,k,p,over||(this._m[n]||(this._m[n]=this.mats(n))));o.position.set(x,y,z);return o},_m:{},
 tint(n,c){const k=n+JSON.stringify(c);if(this._m[k])return this._m[k];const b=this._m[n]||(this._m[n]=this.mats(n)),o={...b};for(const i in c){o[i]=b[i].clone();o[i].color.setHex(c[i])}return this._m[k]=o},
 mats(n,over={}){const D=this.geo(n).mats,o={};for(const k in D){const d=D[k];o[k]=over[k]||new T.MeshStandardMaterial({color:d.c,metalness:d.m,roughness:d.r,vertexColors:true,...(d.a<1?{transparent:true,opacity:d.a,depthWrite:false}:{}),...(d.e?{emissive:d.c,emissiveIntensity:d.e}:{})})}return o}}})();
// คนทั้งตัวแบบยืนนิ่งหรือนั่ง และแขนที่ตามจุดจับ
Object.assign(MDL,(()=>{const G=(T,x,y,z,p)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};return{
 person(T,p,o={}){const M=o.M||this.mats('man',o.over),r=G(T,o.x||0,o.y||0,o.z||0,p),P=(k,q)=>this.part('man',k==='spec'?k:k+'L',q,M);r.scale.setScalar(o.s||.88);const b=G(T,0,8.3,0,r),h=G(T,0,6.65,0,b);P('body',b);if(o.vest)P('vest',b);P('head',h);P('hat',h);P('spec',h);
  for(const q of[-1,1]){const l=G(T,q*.58,8.3,0,r),k=G(T,0,-3.8,0,l);l.scale.x=q;P('thigh',l);P('shin',k);if(o.sit){l.rotation.x=-1.5;k.rotation.x=1.02;l.position.set(q*.75,8.45,.2)}
   if(!o.noarm){const a=G(T,q*1.62,4.75,0,b),e=G(T,0,-2.5,0,a);a.rotation.z=q*.1;a.scale.x=q;e.rotation.x=-.2;P('uarm',a);P('farm',e);P('glove',e)}}
  return{root:r,head:h,body:b,M}},
 // ลูกค้าชุดลำลอง: k = 'm' ชาย, 'f' หญิง, 'g' สูงวัย; c = สี {shirt,pant,hair,skin}
 civil(T,p,k,c={},x=0,z=0,s=.86){const M=this.mats('man'),r=G(T,x,0,z,p),P=(n,q)=>this.part('man',n,q,M);for(const n in c)M[n].color.setHex(c[n]);if(c.shirt)M.shirt2.color.copy(M.shirt.color).multiplyScalar(.75);r.scale.setScalar(s);const b=G(T,0,8.3,0,r),h=G(T,0,6.65,0,b);P(k==='f'?'bodyF':'bodyC',b);P({m:'head',f:'headF',g:'headG'}[k],h);
  for(const q of[-1,1]){const l=G(T,q*.58,8.3,0,r),n=G(T,0,-3.8,0,l);l.scale.x=q;P('thighc',l);P('shinc',n);const a=G(T,q*(k==='f'?1.46:1.62),4.75,0,b),e=G(T,0,-2.5,0,a);a.rotation.z=q*.1;a.scale.x=q;e.rotation.x=-.25;P('slv',a);P('farmb',e);P('hand',e)}return r},
 arm(T,p,q,M,s=.88){const g=()=>{const o=new T.Group();p.add(o);return o},u=g(),f=g(),h=g();this.part('man','uarm',u,M);this.part('man','farm',f,M);this.part('man','glove',h,M);const d=new T.Vector3(),n=new T.Vector3(0,-1,0);
  return(S,E,H)=>{d.subVectors(E,S);let L=d.length();u.position.copy(S);u.quaternion.setFromUnitVectors(n,d.normalize());u.scale.set(q*s,Math.max(s*.8,L/2.5),s);d.subVectors(H,E);L=d.length();f.position.copy(E);f.quaternion.setFromUnitVectors(n,d.normalize());f.scale.set(q*s,Math.max(s*.7,L/2.25),s);h.quaternion.copy(f.quaternion);h.scale.set(q*s,s,s);h.position.copy(H).addScaledVector(d,-2.25*s)}}}})());
