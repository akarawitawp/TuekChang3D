import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));GAME=os.path.dirname(HERE);sys.path.insert(0,HERE)
from lib import *
from squash import squash
S=smooth
SETM=[('blue',0x2b6496,.15,.4),('dark',0x2a3138,.3,.5),('steel',0xc4ccd2,.95,.28),('grey',0x8b969e,.8,.4),('black',0x1d2226,.15,.5),('cream',0xdfe3e2,.05,.5),('red',0xd42a2a,.1,.4),('green',0x17964f,.1,.4),('yel',0xffc917,.1,.45),('gold',0xe2b33a,.85,.3),('wood',0xb98a58,0,.6),('wood2',0x8f6438,0,.65),('rubber',0x202224,0,.9),('glass',0xbfe6f5,.1,.05,.35),('cast',0x5f6b73,.55,.55),('copper',0xc8753a,.9,.35),('white',0xf4f6f6,0,.5),('orange',0xe87722,.1,.45),('screen',0x0d1a14,.1,.15),('stone',0x8d9490,0,.95),('chrome',0xe4eaee,1,.12)]
def start():
    reset()
    for a in SETM:mat(*a)
Bx=lambda *a,**k:S(box(*a,**k))
Cy=lambda *a,**k:S(cyl(*a,**k))
def two(f):return[f(-1),f(1)]
def hexb(p,r=.16,h=.12,ax='y',m='steel'):return[Cy(r,h,p,ax,m,6,.02),Cy(r*.55,h*1.6,p,ax,m,12,.01)]
def screws(P,r=.09,ax='z',m='steel'):return[Cy(r,.06,p,ax,m,12,.015) for p in P]
def hwheel(r=1,m='chrome',hub='dark',knob='black',spokes=3,name='hw'):
    """มือหมุน หน้าหันไป +Z"""
    L=[S(tube([(math.cos(i/40*2*PI)*r,math.sin(i/40*2*PI)*r,0) for i in range(40)],r*.115,m,12,closed=True)),S(xf(lathe([(0,-r*.16),(r*.24,-r*.14),(r*.28,0),(r*.22,r*.16),(0,r*.18)],m,24),rot=(PI/2,0,0))),Cy(r*.12,r*.42,(0,0,0),'z',hub,14,r*.02)]
    for i in range(spokes):a=PI/2+i*2*PI/spokes;L.append(S(tube([(math.cos(a)*r*.2,math.sin(a)*r*.2,-r*.05),(math.cos(a)*r*.6,math.sin(a)*r*.6,-r*.1),(math.cos(a)*r*.97,math.sin(a)*r*.97,0)],[r*.1,r*.085,r*.075],m,10)))
    L+=[Cy(r*.06,r*.5,(r*.95,0,r*.28),'z',m,10),S(xf(lathe([(0,0),(r*.12,.0),(r*.16,r*.22),(r*.13,r*.5),(r*.07,r*.6),(0,r*.62)],knob,18),(r*.95,0,r*.18),(PI/2,0,0)))]
    return join(L,name)
def lever(p,a,l=.9,m='steel',k='black',r=.07,kr=.15,fw=.1):
    """ก้านโยกยื่นหน้า: ดุมที่ p เอนมุม a ในระนาบ XY"""
    x,y,z=p;q=(x+math.sin(a)*l,y+math.cos(a)*l,z+fw+.12);return[Cy(.3,.24,(x,y,z),'z','dark',24,.04),Cy(.14,.34,(x,y,z+.05),'z','steel',16,.03),S(tube([(x,y,z+fw),(x+math.sin(a)*l*.5,y+math.cos(a)*l*.5,z+fw+.02),q],r,m,10)),S(ell(q,(kr,)*3,m=k,u=18,v=12))]
def bench(w,d,h,top='wood',leg='dark',th=.5,shelf=True):
    """โต๊ะช่างขาเหล็กกล่องพร้อมชั้นล่างและคานเสริม"""
    L=[Bx(w,th,d,(0,h-th/2,0),top,.07,3)]
    for x in(-1,1):
        for z in(-1,1):L+=[Bx(.42,h-th,.42,(x*(w/2-.55),(h-th)/2,z*(d/2-.45)),leg,.05),Cy(.32,.18,(x*(w/2-.55),.09,z*(d/2-.45)),'y','rubber',16,.03)]
        L+=[Bx(.24,.5,d-1,(x*(w/2-.55),h-th-.35,0),leg,.04),Bx(.24,.3,d-1,(x*(w/2-.55),1.7,0),leg,.04)]
    for z in(-1,1):L.append(Bx(w-1.2,.55,.2,(0,h-th-.35,z*(d/2-.45)),leg,.04))
    if shelf:L.append(Bx(w-1.2,.16,d-1,(0,1.95,0),'grey',.04))
    return L
def vise(p,s=1,m='blue',ry=0,open_=.34):
    """ปากกาจับงานตั้งโต๊ะ ปากจับตามแกน X"""
    L=[S(cyl(1.05*1,.35,(0,.18,0),'y',m,32,.06)),S(xf(lathe([(0,0),(.85,0),(.72,.3),(.62,.55),(0,.55)],m,28),(0,.3,0)))]
    b=clay([box(2.2,.9,1.2,(0,1.05,-.75),bev=.12),box(1.3,.7,1.6,(0,.85,-.2),bev=.12),cyl(.5,.7,(0,1.0,-1.35),'z',seg=20,bev=.1),box(1.4,.35,1.0,(0,1.55,-1.0),bev=.06)],.07,3,'vb',m,.35);L.append(S(b,50))
    f=clay([box(2.2,.9,.55,(0,1.05,open_+.6),bev=.12),box(1.2,.75,1.0,(0,.85,open_+1.0),bev=.14)],.07,3,'vf',m,.35);L.append(S(f,50))
    L+=[Bx(.9,.5,2.6,(0,.75,.2),'steel',.04),Bx(2.3,.42,.12,(0,1.45,-.1),'grey',.02),Bx(2.3,.42,.12,(0,1.45,open_+.28),'grey',.02),Cy(.3,.35,(0,.9,open_+1.65),'z','steel',18,.05),Cy(.08,1.9,(0,.9,open_+1.72),'x','chrome',12),S(ell((-.95,.9,open_+1.72),(.13,)*3,m='chrome')),S(ell((.95,.9,open_+1.72),(.13,)*3,m='chrome'))]
    for x in(-.7,.7):L+=hexb((x,.38,.5),.12,.1)
    return[xf(o,p,(0,ry,0),(s,s,s)) for o in L]
BLEND=dict(m1='machines',t5='hand-tools',e1='electrical-pneumatic',e6='electronics',v1='lifts-cranes',s1='building-fire-safety')
P={};GRP={};FLOOR={}
def reg(name,L,g=None):P[name]=join(L,name) if isinstance(L,list) else L;P[name].name=name;GRP[name]=g;return P[name]
def dense(o,L):
    """ซอยขอบยาวเพื่อให้เงา AO ไล่ได้ละเอียด"""
    b=bmesh.new();b.from_mesh(o.data)
    for r in range(3):
        E=[e for e in b.edges if e.calc_length()>L*1.5 and all(len(f.verts)==4 for f in e.link_faces)]
        if not E:break
        bmesh.ops.subdivide_edges(b,edges=E,cuts=1,use_grid_fill=True)
    b.to_mesh(o.data);b.free()
def finish(fn,js,dist=2.2,layout={}):
    """AO แยกชิ้น (รวมเงาจากชิ้นที่อยู่กลุ่มเดียวกัน) แล้วส่งออก"""
    for o in P.values():dense(o,dist)
    A={}
    for n,o in P.items():A.update(ao([o],[o]+[P[k] for k in (GRP[n] or []) if k in P],dist if max(o.dimensions)>1.5 else max(.25,max(o.dimensions)*.6),32))
    for n,m in FLOOR.items():
        if n in P:A[P[n].name]=[max(m,a) for a in A[P[n].name]]
    D,t=pack({n:(o,A[o.name]) for n,o in P.items()});D=squash(D);open(js,'w').write('window.MODEL_%s=%s;'%(fn,json.dumps(D,separators=(',',':'))));print(fn,'tris',t,'KB',len(D['z'])//1024,'parts',len(P))
    x=0
    for n,o in P.items():
        o['part']=n
        if n in layout:o.location=g2b(layout[n])
        elif layout!={}:pass
        else:w=max(o.dimensions.x,1);o.location.x=x+w/2-(min(v[0] for v in o.bound_box)+max(v[0] for v in o.bound_box))/2;x+=w+1.5
    bpy.ops.wm.save_as_mainfile(filepath=f'{HERE}/{BLEND.get(fn,fn)}.blend',compress=True)

def pl(P,d,m,z=0,bev=.03,seg=2,holes=()):
    """แผ่นรีดตามแกน Z จากเส้นรอบ (x,y)"""
    a=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))
    if a<0:P=P[::-1]
    n=len(P);V=[(x,y,z-d/2) for x,y in P]+[(x,y,z+d/2) for x,y in P];F=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    o=mesh('pl',V,F,m)
    for c in holes:cut(o,c)
    if bev:mod(o,'BEVEL',width=bev,segments=seg,limit_method='ANGLE',angle_limit=.6)
    return S(o,40)
def cv(P,k=5):
    """เส้นรอบโค้งผ่านจุด (Catmull-Rom ปิด)"""
    n=len(P);O=[]
    for i in range(n):
        a,b,c,d=P[i-1],P[i],P[(i+1)%n],P[(i+2)%n]
        for j in range(k):t=j/k;O.append(tuple(.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3) for q in(0,1)))
    return O
def cv3(P,k=5):
    P=[tuple(p)+(0,)*(3-len(p)) for p in P];Q=[P[0]]+P+[P[-1]];O=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for j in range(k):t=j/k;O.append(tuple(.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3) for q in range(3)))
    return O+[P[-1]]
def at(L,x=0,y=0,z=0,rz=0,s=1):return[xf(o,(x,y,z),(0,0,rz),(s,s,s)) for o in L]
def ngon(n,r,x=0,y=0,a=0):return[(x+math.cos(a+i/n*2*PI)*r,y+math.sin(a+i/n*2*PI)*r) for i in range(n)]
def cone(r0,r1,l,p,m,seg=20,rot=(0,0,0),bev=0):return S(cyl(r0,l,p,'y',m,seg,bev,r2=r1,rot=rot))
def sph(r,p,m,u=18,v=12):return S(ell(p,(r,r,r) if not isinstance(r,tuple) else r,m=m,u=u,v=v))
def jawP(a):
    R=a*1.12;w=a/2;f=math.asin(w/R);P=[(R*math.cos(f+(2*PI-2*f)*i/26),R*math.sin(f+(2*PI-2*f)*i/26)) for i in range(27)];P[0]=(a*1.18,w);P[-1]=(a*1.18,-w)
    P[1]=(a*1.2,w+a*.2);P[-2]=(a*1.2,-w-a*.2);return P+[(-a*.32,-w),(-a*.5,-w*.55),(-a*.5,w*.55),(-a*.32,w)]
def jaw(a,x,y,rot,d,m='chrome',b=None):return at([pl(jawP(a),d,m,bev=b or min(.025,a*.07))],x,y,0,rot)
def ringw(a,x,y,d,m='chrome',seg=32,ri=.56,ro=.86,b=None):
    """แหวน 12 เหลี่ยม"""
    b=b or min(.025,a*.06);V=[];F=[];n=seg-seg%24 or 24;n=48 if a>.25 else 24
    def ro_(i):return a*ro
    def ri_(i):t=(i/n*24)%2;return a*ri*(1.0 if abs(t-1)>.5 else .92) if n>=48 else a*ri*(1 if i%2 else .93)
    for r_,z in((ro_,-d/2+b),(lambda i:a*ro-b,-d/2),(lambda i:ri_(i)+b,-d/2),(ri_,-d/2+b),(ri_,d/2-b),(lambda i:ri_(i)+b,d/2),(lambda i:a*ro-b,d/2),(ro_,d/2-b)):V+=[(x+math.cos(i/n*2*PI)*r_(i),y+math.sin(i/n*2*PI)*r_(i),z) for i in range(n)]
    for k in range(8):
        for i in range(n):F.append((k*n+i,((k+1)%8)*n+i,((k+1)%8)*n+(i+1)%n,k*n+(i+1)%n))
    return[S(mesh('ring',V,F,m),35)]
def shank(w0,w1,y0,y1,d,m='chrome',groove=True):
    n=12;P=[]
    for i in range(n+1):t=i/n;w=w0+(w1-w0)*t;P.append((w/2,y0+(y1-y0)*t))
    o=pl(P+[(-x,y) for x,y in P[::-1]],d,m,bev=min(.03,d*.22))
    L=[o]
    if groove:L.append(pl(ngon(4,1),.01,'grey')) if 0 else None
    return[k for k in L if k]
def combi(a,L,m='chrome',num=None):
    w=max(.05,a*.6);d=max(.05,a*.4);R=shank(w,w*.82,-L/2+a*.9,L/2-a*1.1,d*.72,m)+jaw(a,0,L/2-a*.4,PI/2-.26,d,m)+ringw(a,0,-L/2+a*.35,d*1.15,m)
    if L-2.2*a>w*2.2 and w>.055:R.append(pl([(w*.24,-L/2+a*1.7),(w*.2,L/2-a*1.9),(-w*.2,L/2-a*1.9),(-w*.24,-L/2+a*1.7)],.012,'grey',d*.36,bev=0))
    if num and w>.055:s=min(w*.62,.2);R.append(text(str(num),s,(0,L/2-a*1.55,d*.36+.004),(0,0,0),'black',.004))
    return R
def grip(P,r,m,ribs=0):  # ด้ามหุ้มยางโค้ง
    P=cv3(P,5);n=len(P);return S(tube(P,[r*(.72+.28*math.sin(min(1,(i+.5)/n*3.2)*PI/2)) if i<n*.7 else r*(1+.08*math.sin(i/n*9)) for i in range(n)],m,14))
def plier(h,jf,ln=1.75,op=.13,d=.2):
    R=[]
    for s in(-1,1):
        K=[pl(cv([(-.06,-.3),(.2,-.3),(.3,-.05),(.27,.2),(.05,.32),(-.08,.1)]),d,'grey',s*.03)]+jf(s)+[grip([(.13,-.18),(.31,-.5),(.36,-1.0),(.27,-ln+.15),(.24,-ln)],.115,h),sph(.115,(.24,-ln,0),h),Cy(.13,.05,(.19,-.3,0),'z',h,16)]
        R+=[xf(o,(0,.45,s*.02),(0,0,s*op) ,(s,1,1)) for o in K]
    for o in R:
        o.data.update()
    return R+[Cy(.15,.3,(0,.45,0),'z','steel',22,.03),Cy(.07,.33,(0,.45,0),'z','grey',12,.015)]
def flipfix(L):
    for o in L:
        b=bmesh.new();b.from_mesh(o.data);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free()
    return L
def driver(h,tip,L=1.35):
    R=[S(lathe([(0,-1.56),(.12,-1.54),(.21,-1.44),(.235,-1.3),(.215,-1.1),(.235,-.85),(.225,-.68),(.15,-.56),(.17,-.46),(.13,-.4),(0,-.4)],h,24))]
    for i in range(6):a=i/6*2*PI;R.append(S(cap((math.cos(a)*.215,-1.33,math.sin(a)*.215),(math.cos(a)*.205,-.75,math.sin(a)*.205),.05,.045,'black',8)))
    return R+[Cy(.08,.1,(0,-.36,0),'y','grey',16,.02),Cy(.065,L,(0,-.32+L/2,0),'y','chrome',16)]+tip(-.32+L)
def ticks(n,x0,x1,y,z,hs,vert=False,th=.012):
    R=[]
    for i in range(n+1):
        t=x0+(x1-x0)*i/n;h=hs[0] if i%10==0 else hs[1] if i%5==0 else hs[2]
        R.append(box(h,th,.004,(y+h/2,t,z),'black',0,0) if vert else box(th,h,.004,(t,y+h/2,z),'black',0,0))
    return R
def dialg(x,y,r):
    R=[S(xf(lathe([(0,-.13),(r*.95,-.13),(r,-.08),(r,.1),(r*.9,.15),(r*.88,.11),(0,.11)],'chrome',44),(x,y,0),(PI/2,0,0))),Cy(r*.87,.01,(x,y,.115),'z','white',44)]
    for i in range(50):a=i/50*2*PI;l=r*(.17 if i%5==0 else .1);q=r*.84-l/2;R.append(box(l,.02 if i%5==0 else .011,.004,(x+math.cos(a)*q,y+math.sin(a)*q,.123),'black',0,0,rot=(0,0,a)))
    for i in range(0,10,2):a=PI/2-i/10*2*PI;R.append(text(str(i*10),r*.17,(x+math.cos(a)*r*.55,y+math.sin(a)*r*.55,.125),(0,0,0),'black',.002))
    return R+[pl([(-.018,-r*.18),(.018,-r*.18),(.006,r*.72),(-.006,r*.72)],.012,'red',.14,bev=0),Cy(.05,.05,(x,y,.14),'z','black',14,.01)] if (x,y)==(0,0) else R+at([pl([(-.018,-r*.18),(.018,-r*.18),(.006,r*.72),(-.006,r*.72)],.012,'red',.14,bev=0)],x,y,0,-.5)+[Cy(.05,.05,(x,y,.14),'z','black',14,.01)]
