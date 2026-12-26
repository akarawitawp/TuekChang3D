import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));GAME=os.path.dirname(HERE);sys.path.insert(0,HERE)
from lib import *
reset()
for a in[('paint',0xf08a12,.12,.32),('dark',0x2a3035,.3,.5),('black',0x262b30,.1,.6),('steel',0x9aa4ab,.75,.35),('chrome',0xdfe5e8,.95,.12),('rubber',0x202224,0,.92),('rim',0xe9ecea,.1,.4),('seat',0x23272b,0,.85),('pipe',0xf08a12,0,.7),('mast',0x3a4248,.6,.42),('chain',0x6b6458,.8,.45),('fork',0x6d767c,.8,.38),('glass',0xbfd3dc,.3,.05,.35),('lampW',0xfff3cf,0,.3,1,.6),('lampR',0xc9252b,0,.3,1,.35),('lampA',0xff9a1f,0,.3,1,.35),('yellow',0xffc917,.05,.5),('white',0xf2f4f4,0,.5),('red',0xc9252b,.05,.45)]:mat(*a)
P={};S=smooth
Bx=lambda *a,**k:S(box(*a,**k))
def two(f):return[f(-1),f(1)]
# ==================== ตัวถัง ====================
L=[]
# โครงและฝาครอบแบตเตอรี่: รีดจากหน้าตัดข้างแล้วเจาะซุ้มล้อ
o=ext([(1.3,1.5),(1.5,2.2),(1.5,4.7),(.9,5.2),(-3.5,5.2),(-3.9,5.6),(-4.2,7.0),(-4.6,7.35),(-9.9,7.75),(-10.6,7.75),(-10.6,1.5)],9.4,'paint',.22,4)
cut(o,cyl(2.95,30,(0,2.3,0),'x',seg=56));o2=xf(cyl(2.95,7.4,(0,2.3,0),'x','black',seg=48),(0,0,0));L+=[S(o,30),S(o2)]
L.append(Bx(8.4,1.4,9,(0,2.0,-5.5),'black',.15))
for q in(-1,1):   # แนวฝาเปิด บานพับ มือจับ สติกเกอร์
    L+=[Bx(.06,.08,5.9,(q*4.72,5.35,-7.3),'black',.02),Bx(.06,2.1,.08,(q*4.72,6.4,-6.0),'black',.02)]
    L.append(S(tube(rnd([(q*4.72,6.75,-8.3),(q*4.98,6.75,-8.3),(q*4.98,6.75,-9.4),(q*4.72,6.75,-9.4)],.15),.07,'black',10)))
    for z in(-5.1,-9.9):L.append(S(cyl(.12,.12,(q*4.74,4.7,z),'x','steel',6,.02)))
    L.append(Bx(.05,.5,6.2,(q*4.72,3.6,-6.6),'black',.02));t=text('TC 30',1.15,(q*4.74,4.55,-7.6),(0,q*PI/2,0),'black');L.append(t);t=text('3000 kg',.42,(q*4.77,3.6,-6.6),(0,q*PI/2,0),'yellow');L.append(t)
    # บันไดขึ้นรถ
    L+=[Bx(.5,.22,2.2,(q*4.75,3.0,-2.4),'dark',.06),Bx(1.0,.14,2.0,(q*4.35,5.27,-2.0),'black',.03)]
    for i in range(6):L.append(Bx(.9,.06,.09,(q*4.35,5.36,-2.8+i*.32),'steel',.015))
L.append(Bx(6.4,.12,4.2,(0,5.27,-1.6),'black',.04))
for i in range(9):L.append(Bx(5.8,.05,.1,(0,5.35,-3.2+i*.4),'dark',.015))
# ตุ้มน้ำหนักท้าย: โค้งมน เจาะช่องระบายและซุ้มล้อหลัง
o=ext([(-10.2,1.5),(-10.2,8.0),(-10.7,8.35),(-13.2,8.2),(-14.4,7.5),(-15.1,6.2),(-15.35,4.4),(-15.1,2.5),(-14.5,1.5)],9.7,'dark',0)
b=o.modifiers.new('b','BEVEL');b.width=.9;b.segments=6;b.limit_method='ANGLE';b.angle_limit=1.2;act(o);bpy.ops.object.modifier_apply(modifier='b')
cut(o,cyl(2.5,30,(0,1.8,-12),'x',seg=48))
for i in range(5):cut(o,box(4.6,.22,3,(0,5.2+i*.42,-15.6),bev=0))
cut(o,box(2.2,.9,1.6,(0,3.1,-15.4),bev=.1));L.append(S(o,32));L.append(S(cyl(2.5,6.2,(0,1.8,-12),'x','black',40)))
L+=[S(cyl(.16,1.4,(0,3.1,-15.0),'y','steel',14)),Bx(9.0,.5,.12,(0,2.2,-14.95),'yellow',.02)]
for i in range(9):   # แถบเตือนเหลืองดำท้ายรถ
    o=mesh('hz',[(-4.3+i,1.98,-15.06),(-3.85+i,1.98,-15.06),(-3.45+i,2.42,-15.06),(-3.9+i,2.42,-15.06)],[(0,1,2,3)],'black');shell(o,.03);L.append(o)
for q in(-1,1):L+=[Bx(1.3,.62,.2,(q*3.3,7.15,-14.75),'black',.08,rot=(.55,0,0)),Bx(.5,.42,.2,(q*3.62,7.17,-14.82),'lampR',.07,rot=(.55,0,0)),Bx(.5,.42,.2,(q*3.0,7.17,-14.82),'lampA',.07,rot=(.55,0,0))]
# ฝาหน้าและแดชบอร์ด
o=ext([(1.45,4.7),(1.3,8.6),(.9,9.6),(.1,10.1),(-.55,9.7),(-.35,9.0),(.35,8.3),(.45,5.2)],7.8,'black',.16,3);L.append(S(o))
L+=[Bx(6.9,3.2,.12,(0,6.9,1.42),'paint',.12,3),S(xf(text('SAFETY FIRST',.55,(0,0,0),(0,0,0),'white'),(0,7.2,1.5))),Bx(1.3,1.6,1.2,(0,9.2,.1),'dark',.2)]
for x in(-1.0,-.25,.75):L.append(Bx(.55,.8,.12,(x,5.75,-.05),'steel',.04,rot=(-.6,0,0)))
o=S(cyl(.34,3.6,(0,0,0),'y','black',18));L.append(xf(o,(0,10.35,-.85),(-.57,0,0)))
L+=[Bx(1.05,.55,1.35,(1.05,10.85,-1.5),'black',.14),Bx(.5,.35,2.4,(1.05,10.5,-.6),'black',.1),Bx(1.4,.6,1.5,(-2.9,8.6,-1.2),'black',.14),Bx(.9,3.2,.9,(-2.9,6.9,-1.0),'black',.15)]
# เบาะ: ปั้นจากก้อนมนแล้ว remesh
i0=len(L);L+=[Bx(4.6,.9,4.2,(0,7.9,-7.2),'black',.2,3)]
c=[box(4.4,.8,4.2,(0,8.75,-7.0),bev=.35,seg=4),xf(box(4.2,4.4,.85,bev=.38,seg=4),(0,11.0,-9.35),(.1,0,0)),xf(box(2.6,1.3,.7,bev=.3,seg=4),(0,13.7,-9.75),(.1,0,0))]
for q in(-1,1):c+=[cap((q*1.95,9.05,-8.7),(q*1.95,9.05,-5.4),.42),cap((q*1.85,9.6,-8.95),(q*1.75,12.4,-9.2),.42)]
o=clay(c,.11,6,'seat','seat',.35);L.append(S(o,80))
for y in(9.9,10.8,11.7):L.append(S(cap((-1.35,y,-8.72-.1*(y-10)*.9),(1.35,y,-8.72-.1*(y-10)*.9),.045,m='pipe',seg=8)))
for q in(-1,1):L.append(S(tube(rnd([(q*2.4,9.0,-8.9),(q*2.55,10.4,-8.7),(q*2.55,10.5,-6.2)],.4),.26,'black',14)))
L+=[Bx(.5,.7,.35,(2.35,8.75,-7.7),'red',.08),S(tube(rnd([(2.2,13.0,-9.2),(1.0,11.2,-8.7),(-1.9,9.1,-8.0)],.5),.09,'black',8))]
for o in L[i0:]:xf(o,(0,-.7,0))
# โครงหลังคากันของตก: ท่อโค้งชิ้นเดียว
for q in(-1,1):
    L.append(S(tube(rnd([(q*4.25,4.9,1.0),(q*4.2,12,.35),(q*4.1,20.5,-1.0),(q*4.1,20.9,-10.6),(q*4.2,8.0,-11.6)],1.3,8),.3,'black',16)))
    L+=[Bx(1.0,.5,1.0,(q*4.25,5.1,1.0),'dark',.08),Bx(1.0,.4,1.1,(q*4.2,8.2,-11.6),'dark',.08)]
    L+=[S(xf(lathe([(0,-.35),(.45,-.32),(.62,-.05),(.66,.3),(.6,.34)],'black',26),(q*3.1,19.3,-.2),(PI/2,0,0))),S(xf(lathe([(0,.38),(.35,.36),(.58,.28),(.58,.2)],'lampW',24),(q*3.1,19.3,-.2),(PI/2,0,0))),Bx(1.2,.12,.12,(q*3.6,19.3,-.55),'black',.03)]
    L+=[S(tube(rnd([(q*4.3,15.6,-.3),(q*5.3,16.0,0),(q*5.3,16.6,0)],.25),.07,'black',8)),Bx(1.0,1.5,.16,(q*5.3,17.1,.0),'black',.1,rot=(0,q*.25,0)),Bx(.84,1.32,.05,(q*5.29,17.1,-.09),'chrome',.02,rot=(0,q*.25,0))]
    L.append(S(tube(rnd([(q*3.95,8.6,-.2),(q*3.5,9.4,-.9),(q*3.6,12.4,-1.3),(q*4.05,13.0,-.1)],.4),.13,'yellow',10)))
L+=[Bx(8.4,.42,.6,(0,20.55,-.95),'black',.1),Bx(8.4,.42,.6,(0,20.85,-10.4),'black',.1)]
for i in range(9):L.append(Bx(.2,.42,9.2,(-3.5+i*.875,20.75,-5.7),'black',.05,rot=(.032,0,0)))
L+=[S(cyl(.7,.35,(2.8,21.2,-10),'y','black',22,.05)),Bx(1.8,.3,.3,(-2.4,20.2,-10.9),'white',.08)]
# กระบอกเอียงเสา
for q in(-1,1):L+=[S(cap((q*1.6,3.9,-.6),(q*1.6,4.6,1.4),.34,m='dark',seg=16)),S(cap((q*1.6,4.6,1.4),(q*1.7,5.0,2.5),.17,m='chrome',seg=12))]
P['body']=join(L,'body')
# ==================== ล้อ ====================
def wheel(r,w,name,bolts):
    W=w/2;o=lathe([(r*.56,-W*.9),(r*.7,-W),(r*.9,-W*.98),(r*.965,-W*.8),(r*.965,W*.8),(r*.9,W*.98),(r*.7,W),(r*.56,W*.9)],'rubber',44);L=[S(o,40)]
    n=22
    for i in range(n):
        for q in(-1,1):
            a=(i+(.5 if q>0 else 0))/n*2*PI;k=box(r*.11,W*.9,r*.13,(0,0,0),'rubber',.02,1);xf(k,(r*.955,q*W*.45,0),(q*.45,0,0));L.append(xf(k,(0,0,0),(0,a,0)))
    for q in(-1,1):
        L.append(S(lathe([(0,q*W*.42),(r*.2,q*W*.42),(r*.24,q*W*.36),(r*.42,q*W*.3),(r*.5,q*W*.75),(r*.57,q*W*.93),(r*.6,q*W*.9)],'rim',40),30));L.append(S(lathe([(0,q*W*.75),(r*.13,q*W*.72),(r*.17,q*W*.4)],'dark',20),40))
        for i in range(bolts):a=i/bolts*2*PI;L.append(S(cyl(r*.05,.16,(math.cos(a)*r*.32,q*W*.4,math.sin(a)*r*.32),'y','steel',6,.015)))
    return xf(join(L,name),(0,0,0),(0,0,-PI/2))
P['wheelF']=wheel(2.3,1.9,'wheelF',8);P['wheelR']=wheel(1.8,1.6,'wheelR',6)
# ==================== เสา ====================
def chan(x,q,y0,y1,z,w,d,t,m):  # เหล็กรางตัว C
    pr=[(0,-d/2),(w,-d/2),(w,-d/2+t),(t,-d/2+t),(t,d/2-t),(w,d/2-t),(w,d/2),(0,d/2)];n=len(pr);V=[(x-q*a,y0,z+b) for a,b in pr]+[(x-q*a,y1,z+b) for a,b in pr];F=[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)];o=mesh('ch',V,F,m);mod(o,'BEVEL',width=.03,segments=2,limit_method='ANGLE');return S(o)
L=[]
for q in(-1,1):
    L.append(chan(q*3.05,q,.9,19.9,3.0,.75,1.15,.2,'mast'));L.append(S(cyl(.36,15.5,(q*2.0,8.9,2.35),'y','mast',18,.05)));L.append(S(cyl(.46,.5,(q*2.0,16.7,2.35),'y','dark',18,.06)));L.append(Bx(.9,1.3,.9,(q*2.7,2.6,2.2),'mast',.1))
    L.append(S(tube(rnd([(q*2.0,1.6,2.0),(q*1.2,1.4,1.9),(q*1.0,6,2.1),(q*.9,18.9,2.3)],.4),.09,'black',8)))
for y,h in((1.3,.8),(10.8,.7),(19.5,.8)):L.append(Bx(6.0,h,.4,(0,y,2.35),'mast',.08))
L.append(Bx(2.2,.7,.08,(0,19.5,2.6),'yellow',.03));P['mastO']=join(L,'mastO')
L=[]
for q in(-1,1):
    L.append(chan(q*2.3,q,1.2,19.2,3.25,.6,.95,.17,'steel'));L.append(S(cyl(.2,11,(q*2.0,13.8,2.35),'y','chrome',16)));L.append(S(xf(lathe([(0,-.17),(.55,-.17),(.62,-.1),(.5,0),(.62,.1),(.55,.17),(0,.17)],'dark',26),(q*1.0,18.4,2.95),(0,0,PI/2))))
    for i in range(34):L.append(Bx(.26 if i%2 else .16,.5,.12,(q*1.0,2.4+i*.47,3.5),'chain',.03,1))
L+=[Bx(5.0,.8,.45,(0,18.8,2.95),'steel',.08),Bx(4.6,.6,.4,(0,1.7,3.0),'steel',.08),Bx(4.6,.5,.35,(0,10,2.95),'steel',.08)];P['mastI']=join(L,'mastI')
# ==================== แคร่และงา ====================
L=[]
for y in(1.2,4.2):o=ext([(3.95,y-.42),(4.55,y-.42),(4.55,y+.2),(4.75,y+.42),(3.95,y+.42)] if y>2 else [(3.95,y-.42),(4.75,y-.42),(4.55,y-.2),(4.55,y+.42),(3.95,y+.42)],7.6,'black',.04,2);L.append(S(o))
for q in(-1,1):L+=[Bx(.5,3.6,.5,(q*1.5,2.7,4.0),'black',.06),S(cyl(.3,.5,(q*2.05,1.5,3.5),'x','steel',16)),S(cyl(.3,.5,(q*2.05,4.0,3.5),'x','steel',16))]
L.append(S(tube(rnd([(-3.6,4.4,4.25),(-3.6,9.3,4.25),(3.6,9.3,4.25),(3.6,4.4,4.25)],.35),.17,'black',12)))
for i in range(7):L.append(Bx(.2,4.9,.24,(-2.7+i*.9,6.8,4.25),'black',.04))
for y in(6.0,7.7):L.append(Bx(7.0,.18,.18,(0,y,4.2),'black',.04))
for q in(-1,1):   # งาตัว L โคนโค้ง ปลายเรียว
    pr=[(4.62,5.0),(5.02,5.0),(5.06,1.35),(5.16,1.05),(5.45,.96),(13.6,.92),(15.0,.82),(15.35,.72),(15.0,.62),(5.6,.54),(5.0,.6),(4.7,.85),(4.62,1.3)]
    o=ext(pr,1.15,'fork',0);
    for v in o.data.vertices:
        x,y,z=b2g(v.co)
        if z>14.9:v.co.x*=.62 if z<15.2 else .3
    o.data.update();mod(o,'BEVEL',width=.05,segments=2,limit_method='ANGLE',angle_limit=.4);xf(o,(q*2.5,0,0));L.append(S(o,40));L.append(Bx(.7,.35,.5,(q*2.5,4.85,4.75),'steel',.08));L.append(Bx(.8,.03,2.2,(q*2.5,.95,8.5),'yellow',.01))
P['fork']=join(L,'fork')
# ==================== พวงมาลัย (หน้าหันมาที่ −Z เหมือนเดิม) ====================
L=[S(tube([(math.cos(i/40*2*PI)*1.55,math.sin(i/40*2*PI)*1.55,0) for i in range(40)],.17,'black',14,closed=True)),S(xf(lathe([(0,-.28),(.38,-.26),(.52,-.05),(.5,.16),(0,.18)],'black',26),(0,0,0),(PI/2,0,0))),S(cyl(.3,.05,(0,0,-.2),'z','paint',22,.015))]
for i in range(3):a=PI/2+i*2.094;L.append(S(tube([(math.cos(a)*.35,math.sin(a)*.35,.02),(math.cos(a)*.95,math.sin(a)*.95,.07),(math.cos(a)*1.5,math.sin(a)*1.5,0)],.12,'dark',10)))
for i in range(5):a=PI/2-.16+i*.08;L.append(S(ell((math.cos(a)*1.55,math.sin(a)*1.55,0),(.2,.2,.2),m='yellow',u=14,v=10)))
a=.35;L.append(S(cyl(.1,.4,(math.cos(a)*1.5,math.sin(a)*1.5,-.3),'z','steel',12)));L.append(S(ell((math.cos(a)*1.5,math.sin(a)*1.5,-.6),(.26,.26,.24),m='black',u=20,v=12)));P['wheelS']=join(L,'wheelS')
# จัดท่าประกอบ แล้วคำนวณ AO จากรถทั้งคัน
P['wheelS'].location=g2b((0,12.1,-2.1));P['wheelS'].rotation_euler.x=1.0
P['wheelF'].location=g2b((4.6,2.3,0));P['wheelR'].location=g2b((3.9,1.8,-12));bpy.context.view_layer.update()
A={}
A.update(ao([P['body']],[P['body'],P['mastO'],P['wheelF'],P['wheelR']],4.5));
for k in('mastO','mastI','fork'):A.update(ao([P[k]],[P['mastO'],P['mastI'],P['fork'],P['body']],2.5))
for k in('wheelF','wheelR','wheelS'):A.update(ao([P[k]],[P[k]],1.4))
D,t=pack({k:(o,A[o.name]) for k,o in P.items()});from squash import squash;open(f'{GAME}/model-fork.js','w').write('window.MODEL_fork='+json.dumps(squash(D),separators=(',',':'))+';');print('tris',t,'KB',len(D['b'])//1024,{k:len(o.data.loop_triangles) for k,o in P.items()})
for k,q in(('wheelF',(-4.6,2.3,0)),('wheelR',(-3.9,1.8,-12))):o=bpy.data.objects.new(k+'_L',P[k].data);bpy.context.scene.collection.objects.link(o);o.location=g2b(q)
bpy.ops.wm.save_as_mainfile(filepath=f'{HERE}/forklift.blend',compress=True)
