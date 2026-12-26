// ระบบหลายภาษา: แปลข้อความบนจอ (DOM) และบนป้าย 3 มิติ (canvas) ตอนแสดงผล โค้ดเกมยังเขียนภาษาไทยเหมือนเดิม
window.I18N=(()=>{
const TH=/[\u0E00-\u0E7F]/,ws=s=>s.replace(/\s+/g,' ').trim(),D=window.LANG,E=new Map(),TP=[],W=new Map(),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const r of D){const k=ws(r[0]);E.set(k,r);if(k.includes('{}')){const lit=k.split('{}');const n=lit.join('').replace(/[^\u0E00-\u0E7F]/g,'').length;if(n)TP.push({r,n,big:[...lit].sort((a,b)=>b.length-a.length)[0].trim(),re:new RegExp('^'+lit.map(esc).join('(.*?)')+'$')})}else{const c=k[0];(W.get(c)||W.set(c,[]).get(c)).push([k,r])}}
TP.sort((a,b)=>b.n-a.n);for(const l of W.values())l.sort((a,b)=>b[0].length-a[0].length);
const S={lang:'th',py:true,gl:false,hit:false},caches=[null,new Map(),new Map(),new Map()];
const join=(L,a)=>{let o='',big=false;for(let p of a){if(!p)continue;if(p===' '&&big){o+=L===2?',':L===3?', ':'. ';big=false;continue}big=p.length>(L===2?7:16);if(/^,/.test(p)){o=o.replace(/[ ,]+$/,'');p=p.replace(/^,[ ,]*/,', ')}if(L!==2&&/:$/.test(o))o+=' ';if(L!==2&&o&&/[\p{L}\p{N})%]$/u.test(o)&&/^[\p{L}\p{N}(]/u.test(p))o+=' ';o+=p}return o};
// t: ตรงตัว → แม่แบบที่มีตัวแปร → แยกเป็นส่วน → ไล่จับคำที่ยาวที่สุด
const tr=(s,L,dp=0)=>{if(!L||!TH.test(s))return s;const C=caches[L],h=C.get(s);if(h!==undefined)return h;const a=/^\s*/.exec(s)[0],z=/\s*$/.exec(s)[0],k=ws(s);let o=null;const e=E.get(k);if(e&&!k.includes('{}'))o=e[L].trim();
 if(o===null&&dp<5)for(const t of TP){if(!k.includes(t.big))continue;const m=t.re.exec(k);if(!m)continue;if(m.slice(1).some(x=>x.length>=k.length))continue;let i=0;o=t.r[L].replace(/\{(\d?)\}/g,(_,d)=>tr(m[d?+d:++i].trim(),L,dp+1));break}
 if(o===null){const P=k.split(/( · |, |  )/);if(P.length>1&&dp<6)o=P.map(x=>tr(x,L,dp+1)).join('')}
 if(o===null){const out=[];let raw='';for(let i=0;i<k.length;){const l=W.get(k[i]);const w=l&&l.find(x=>k.startsWith(x[0],i));if(w&&TH.test(w[0])){out.push(raw,w[1][L].trim());raw='';i+=w[0].length}else raw+=k[i++]}out.push(raw);o=join(L,out)}
 o=o.replace(/ +/g,' ');if(C.size>4000)C.clear();const r=a+o+z;C.set(s,r);return r};
const L=()=>S.lang==='en'?1:S.lang==='zh'?2:0;
// ---------- DOM ----------
const SVG='http://www.w3.org/2000/svg',mk=(c,t)=>{const e=document.createElement('small');e.className=c;e.textContent=t;return e};
const text=n=>{const p=n.parentNode;if(!p||n._o===n.nodeValue||!TH.test(n.nodeValue))return;if(p.closest?.('script,style,[data-notr],.tr'))return;const s=n.nodeValue,l=L();if(!l&&!S.gl)return;const plain=p.namespaceURI===SVG||p.tagName==='OPTION'||p.tagName==='TITLE',hud=p.closest?.('#hud2'),val=hud&&p.tagName==='B',main=tr(s,l),sub=[];
 if(!plain&&!val){if(l===2&&S.py&&/[\u4e00-\u9fff]/.test(main))sub.push(['py',tr(s,3).trim()]);if(S.gl&&(l||main.trim()!==tr(s,1).trim()))sub.push(['gl',(l?s:tr(s,1)).trim()])}
 if(!sub.length){n._s=s;n._o=main;n.nodeValue=main;return}
 const w=document.createElement('span');w.className='tr';w._s=s;w.append(main,...sub.map(q=>mk(...q)));n.replaceWith(w)};
const attr=e=>{const a=e._al??e.getAttribute('aria-label');if(a&&TH.test(a)){e._al=a;e.setAttribute('aria-label',tr(a,L()))}};
const walk=r=>{if(r.nodeType===3)return text(r);if(r.nodeType!==1||r.classList?.contains('tr'))return;const w=document.createTreeWalker(r,4),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(text);if(r.hasAttribute('aria-label'))attr(r);r.querySelectorAll('[aria-label]').forEach(attr)};
const back=()=>{document.querySelectorAll('.tr').forEach(w=>w.replaceWith(document.createTextNode(w._s)));const w=document.createTreeWalker(document.body,4);while(w.nextNode()){const n=w.currentNode;if(n._s!==undefined&&n._o===n.nodeValue){n.nodeValue=n._s}n._o=n._s=undefined}};
const ob=new MutationObserver(m=>{if(!L()&&!S.gl)return;for(const r of m){if(r.type==='characterData')text(r.target);else r.addedNodes.forEach(walk)}});
const obs=()=>ob.observe(document.body,{childList:true,subtree:true,characterData:true});
// ---------- ป้ายที่วาดด้วย canvas ----------
const CP=CanvasRenderingContext2D.prototype,ft=CP.fillText;CP.fillText=function(s,x,y,mw){s=String(s);if(!TH.test(s))return mw===undefined?ft.call(this,s,x,y):ft.call(this,s,x,y,mw);S.hit=true;const l=L();if(!l)return mw===undefined?ft.call(this,s,x,y):ft.call(this,s,x,y,mw);const o=tr(s,l);return ft.call(this,o,x,y,mw??Math.max(this.measureText(s).width*1.15,this.measureText('M').width*2))};
const apply=()=>{ob.disconnect();back();document.documentElement.lang=S.lang==='zh'?'zh-Hans':S.lang;if(L()||S.gl)walk(document.body);obs()};
return{S,tr,L,apply,set(l,p,g){S.lang=l;S.py=p;S.gl=g},TH}})();
