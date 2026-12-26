import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));GAME=os.path.dirname(HERE);sys.path.insert(0,HERE)
from common import *
reset()
for a in[('suit',0x23405e,0,.85),('seam',0x1a3049,0,.9),('skin',0xc98f66,0,.62),('lip',0xb77a5d,0,.6),('hair',0x1d1613,0,.9),('eye',0xf4f2ec,0,.25),('iris',0x2a1a10,0,.2),('boot',0x2a211b,.05,.55),('sole',0x15130f,0,.85),('hat',0xffc917,.05,.38),('strap',0x20262b,0,.8),('glove',0xe2662a,0,.8),('cuff',0x3a4248,0,.85),('belt',0x1c1916,.1,.5),('steel',0xb9c3c9,.85,.3),('refl',0xd5dde0,.35,.35),('vest',0xc6e02a,0,.7),('frame',0x15181b,.1,.4),('lens',0xaee3f5,.2,.05,.45),('badge',0xffffff,0,.5),('red',0xc9252b,0,.5),('nost',0x4a2618,0,.8),('white',0xf0f2f2,0,.6),('shirt',0xb8433a,0,.8),('shirt2',0x9c362f,0,.82),('pant',0x39434b,0,.88),('shoe',0x2b2f33,.05,.6),('soleW',0xe8e6df,0,.7),('btn',0xf0ece2,.1,.4)]:mat(*a)
nz=lambda x,y,z,f=(1,1,1),s=0:noise.noise(Vector((x*f[0]+s,y*f[1],z*f[2])))
gs=lambda v,c,w:math.exp(-((v-c)/w)**2)
P={}
def fold(x,y,z,k=1,s=0):
    a=nz(x+.35*y,y,z,(1.5*k,2.3*k,1.5*k),s);b=nz(x-.5*y,y,z,(3*k,3.6*k,3*k),s+7);return .06*(.5-abs(a)*1.6)+.022*b
ss=lambda t:0 if t<0 else 1 if t>1 else t*t*(3-2*t)
# ---------- ลำตัว (จุดหมุนที่สะโพก) ----------
def fb(x,y,z,a):  # รอยยับผ้า: เอว สีข้าง และเป้า
    return fold(x,y,z,1,3)*(.6+.9*gs(y,1.7,.5)+.7*gs(y,3.6,.7)*abs(math.cos(a)))+.03*gs(y,1.55,.28)*math.sin(a*7+y*3)
BK=[(-.75,.72,.5,.52,0),(-.3,1.06,.74,.82,-.02),(.25,1.14,.8,.9,-.03),(.8,1.08,.77,.83,0),(1.2,1.03,.75,.76,.02),(1.9,1.13,.84,.8,.02),(2.8,1.32,.96,.86,.02),(3.6,1.46,.98,.92,0),(4.2,1.58,.9,.92,-.03),(4.55,1.6,.76,.84,-.05),(4.8,1.42,.64,.74,-.06),(5.02,1.05,.57,.68,-.05),(5.2,.76,.53,.62,-.04),(5.38,.58,.5,.56,-.02),(5.6,.5,.46,.5,.02)]
B=Loft(BK,2.35,fb)
L=[smooth(B.grid(-.75,5.45,52,44,m='suit'),60)]
def collar(m='suit',gap=.16,drop=.34,tip=.34):
    V=[];F=[];n=60;R=8
    for j in range(n+1):
        a=PI/2+gap+(2*PI-2*gap)*j/n;f=min(j,n-j)/n*(2*PI-2*gap);d=drop+tip*math.exp(-(f/.42)**2);c,q=math.cos(a),math.sin(a);g=.1*math.exp(-(f/.3)**2)
        for i in range(R+1):
            if i<=3:t=i/3;r=.50+.015*t;y=5.2+.46*t-.12*max(0,q)
            else:t=(i-3)/(R-3);r=.55+.36*t**.8;y=5.66+.03*math.sin(min(1,t*3)*PI)-d*t**1.15-.12*max(0,q)
            V.append((c*r*1.1+(g*t*(1 if c>0 else -1) if i>3 else 0),y,q*r*(1.0 if q<0 else 1.02)+(.1*t if i>3 and q>0 else 0)-.02))
    for j in range(n):
        for i in range(R):k=j*(R+1)+i;F.append((k,k+1,k+R+2,k+R+1))
    o=mesh('col',V,F,m);shell(o,.035);return smooth(o,60)
L.append(collar())
for q in(-1,1):L.append(smooth(ell((q*1.34,4.5,-.05),(.56,.38,.56),(0,0,q*-.5),'suit',28,16)))
o=B.grid(1.45,4.95,44,4,off=.035,a0=PI/2-.085,a1=PI/2+.085,m='seam');shell(o,.03);L.append(smooth(o))   # สาบซิป
for i in range(5):y=1.8+i*.68;p=B.pt(y,PI/2,.07);L.append(smooth(cyl(.075,.05,p,'z','steel',14,.015)))
def patch(y0,y1,a0,a1,off,m,t=.05):o=B.grid(y0,y1,10,10,off=off,a0=a0,a1=a1,m=m);shell(o,t);mod(o,'BEVEL',width=.018,segments=2,limit_method='ANGLE');return smooth(o,50)
for q in(-1,1):
    c=PI/2-q*.62;L+=[patch(3.15,4.1,c-.27,c+.27,.02,'suit'),patch(3.88,4.18,c-.29,c+.29,.07,'seam',.04)];p=B.pt(3.98,c,.13);L.append(smooth(cyl(.06,.05,p,'z','steel',12,.012)))
c=PI/2-.62;p=B.pt(3.62,c,.13);L+=[box(.5,.34,.05,(p[0],p[1],p[2]),'badge',.02,rot=(0,.42,0)),box(.5,.09,.052,(p[0]+.005,p[1]+.13,p[2]+.012),'red',.01,rot=(0,.42,0))]
for i in range(2):p=B.pt(4.3,PI/2+.52+i*.13,.05);L.append(smooth(cap((p[0],p[1]-.45,p[2]),(p[0],p[1]+.05,p[2]),.035,m=['red','steel'][i],seg=10)))
for y in(2.35,):o=B.grid(y,y+.3,3,56,off=.025,m='refl',caps=(0,0));shell(o,.02);L.append(smooth(o))
o=B.grid(1.02,1.36,5,56,off=.05,m='belt',caps=(0,0));shell(o,.07);L.append(smooth(o))
p=B.pt(1.19,PI/2,.12);L+=[smooth(box(.52,.42,.08,p,'steel',.03)),smooth(box(.32,.22,.1,(p[0],p[1],p[2]+.01),'belt',.02))]
for a in(.25,1.05,2.1,2.9,3.9,5.5):p=B.pt(1.2,a,.09);o=box(.12,.5,.06,p,'seam',.02,rot=(0,PI/2-a,0));L.append(smooth(o))
q=B.pt(.75,.05,.2);L+=[smooth(box(.34,.85,.75,(q[0],q[1],q[2]),'belt',.09,3)),smooth(box(.38,.34,.79,(q[0]+.01,q[1]+.3,q[2]),'boot',.07,3)),smooth(cap((q[0],q[1]+.3,q[2]+.2),(q[0]+.02,q[1]+.95,q[2]+.22),.07,m='red',seg=12)),smooth(cap((q[0],q[1]+.3,q[2]-.12),(q[0],q[1]+.8,q[2]-.14),.055,m='steel',seg=12))]
P['body']=join(L,'body')
# เสื้อสะท้อนแสง (คนขับรถและพนักงานในลาน)
o=B.grid(.5,5.02,34,52,off=.15,m='vest',caps=(0,0));shell(o,.06)
for q in(-1,1):cut(o,xf(cyl(1,1.6,(0,0,0),'x',seg=40),(q*1.95,4.62,0),s=(1,1.12,.86)))
cut(o,cyl(.78,2,(0,5.2,-.05),seg=40));cut(o,mesh('v',[(x,y,z) for z in(.2,2.2) for x,y in((0,2.9),(.8,5.3),(-.8,5.3))],[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(2,5,3,0)]));V=[smooth(o,45)]
o=B.grid(.52,3.0,24,2,off=.225,a0=PI/2-.03,a1=PI/2+.03,m='seam');shell(o,.02);V.append(smooth(o))
for y in(1.5,2.65):o=B.grid(y,y+.32,3,52,off=.22,m='refl',caps=(0,0));shell(o,.02);V.append(smooth(o))
for q in(-1,1):
    for s in(1,-1):c=s*PI/2-q*s*.72;o=B.grid(2.97,4.55,10,3,off=.225,a0=c-.1,a1=c+.1,m='refl');shell(o,.02);V.append(smooth(o))
P['vest']=join(V,'vest')
# ---------- หัว: ตาข่ายสมมาตร โปรไฟล์หน้า/ข้าง/หลัง + นูนเว้าของหน้า ----------
def interp(T,t):return cr(T,t)[0]
def make_head(fem=False,hair='short',name='head',brow=1):
    j=.9 if fem else 1
    FZ=[(-1.02,.42),(-.95,.60),(-.86,.70),(-.75,.74),(-.62,.72),(-.48,.77),(-.3,.78),(-.1,.775),(.08,.765),(.25,.80 if fem else .825),(.45,.815),(.65,.73),(.85,.555),(.97,.35),(1.04,.17),(1.07,.0)]
    WX=[(-1.02,.2*j),(-.95,.33*j),(-.85,.44*j),(-.7,.54*j),(-.5,.615*j**.6),(-.3,.665),(-.05,.715),(.2,.745),(.45,.745),(.65,.675),(.85,.515),(.97,.33),(1.04,.17),(1.07,.0)]
    BZ=[(-1.02,.05),(-.95,-.02),(-.85,-.1),(-.7,-.2),(-.5,-.4),(-.3,-.62),(-.05,-.84),(.2,-.95),(.45,-.95),(.65,-.84),(.85,-.67),(.97,-.47),(1.04,-.28),(1.07,-.08)]
    Y=[-1.02+i*.05 for i in range(8)]+[-.63+i*.0148 for i in range(20)]+[-.33+i*.0155 for i in range(22)]+[.012+i*.024 for i in range(10)]+[.26+i*.026 for i in range(18)]+[.74,.8,.86,.91,.95,.985,1.015,1.04,1.058]
    N=104;V=[];F=[];G=lambda x,y,cx,cy,wx,wy:math.exp(-((x-cx)/wx)**2-((y-cy)/wy)**2);nb=.78 if fem else 1
    def feat(x,y):
        ax=abs(x);d=0
        nr=interp([(-.40,0),(-.285,.0),(-.245,.14),(-.2,.235),(-.15,.25),(-.06,.18),(.05,.105),(.15,.055),(.26,.02),(.35,0),(.4,0)],y) if -.39<y<.39 else 0
        nw=.062+.034*ss((.15-y)/.35);d+=nr*nb*math.exp(-(ax/nw)**2)
        d+=.07*nb*G(x,y,0,-.17,.1,.07)+.105*nb*G(ax,y,.105,-.205,.05,.052)
        d-=.115*G(ax,y,.3,.075,.165,.105)-.028*brow*G(ax,y,.3,.245,.21,.05)+.02*G(x,y,0,.24,.07,.07)
        d+=.045*G(ax,y,.44,-.1,.2,.14)-.02*G(ax,y,.42,-.42,.16,.14)
        d+=.030*math.exp(-(ax/.17)**4-((y+.355)/.09)**2)-.014*G(x,y,0,-.35,.026,.055)
        up=math.exp(-(ax/.185)**4);lo=math.exp(-(ax/.15)**4)
        d+=(.05+.012*fem)*up*math.exp(-((y+.436)/.034)**2)+(.062+.012*fem)*lo*math.exp(-((y+.532)/.042)**2)
        d-=.05*math.exp(-(ax/.205)**6)*math.exp(-((y+.482+.012*(ax/.2)**2-.006*math.exp(-(ax/.05)**2))/.0135)**2)
        d-=.022*G(ax,y,.235,-.485,.045,.05)+.03*G(x,y,0,-.635,.16,.035)-.05*G(x,y,0,-.79,.17,.1)
        lx=.15+.13*(-.2-y)/.35;d-=(.018 if not fem else .008)*math.exp(-((ax-lx)/.03)**2)*ss((-.2-y)/.08)*ss((y+.6)/.12)
        return d
    for y in Y:
        f,w,b=interp(FZ,y),interp(WX,y),interp(BZ,y);c0=b+(f-b)*.42
        for k in range(N):
            t=-PI+2*PI*k/N;a=t-.63*math.sin(t);sx,cz=math.sin(a),math.cos(a) # a=0 คือกลางหน้า
            e=2/2.35 if cz>0 else 1;x=math.copysign(abs(sx)**e,sx)*w;z=c0+math.copysign(abs(cz)**e,cz)*((f-c0) if cz>0 else (c0-b))
            if cz>.15:z+=feat(x,y)*ss((cz-.15)/.25)
            V.append((x,y,z))
    R=len(Y)
    for r in range(R-1):
        for k in range(N):F.append((r*N+k,r*N+(k+1)%N,(r+1)*N+(k+1)%N,(r+1)*N+k))
    V+=[(0,1.068,-.05),(0,-1.03,.22)];F+=[((R-1)*N+k,(R-1)*N+(k+1)%N,R*N) for k in range(N)]+[(k,(k+1)%N,R*N+1) for k in range(N)]
    h=mesh('h',V,F,'skin');me=h.data;me.materials.append(bpy.data.materials['lip']);me.materials.append(bpy.data.materials['nost'])
    for fc in me.polygons:
        x,y,z=b2g(fc.center);ax=abs(x)
        if z>.6:
            m=-.482-.012*(ax/.2)**2
            if ax<.215 and m-.088*(1-(ax/.215)**2)<y<m+.068*(1-(ax/.215)**2)**.8*(1-.22*math.exp(-(ax/.03)**2)):fc.material_index=1
    mod(h,'SMOOTH',factor=.35,iterations=1);smooth(h,180);H=[smooth(ell((q*.06*(.85 if fem else 1),-.243,.905-.04*fem),(.026,.02,.045),(.5,q*.25,0),'nost',14,10),180) for q in(-1,1)]
    # ผม: ผิวหัวชั้นนอกเหนือไรผม
    def hl(x,z,y):   # ค่าบวก = มีผม
        ang=math.atan2(abs(x),z);front=.66-.1*(abs(x)/.5)**2+.03*x+.02*nz(x,0,0,(9,1,1),5)
        if hair=='long':front=.56-.05*x+.0*z
        side=.12 if ang<1.75 else .12-(ang-1.75)*.75;lim=front+(side-front)*ss((ang-.72)/.42)
        if hair=='long':lim=front+(-1.02-front)*ss((ang-.95)/.5)
        if 1.2<ang<1.62 and hair!='long':lim=min(lim,-.08)
        return y-lim
    hm=bpy.data.meshes.new_from_object(h);o=link(hm,'hair');vn=[v.normal.copy() for v in hm.vertices];kp={}
    TH={'short':.085,'gray':.06,'long':.13}[hair]
    for v in hm.vertices:
        x,y,z=b2g(v.co);m=hl(x,z,y);kp[v.index]=m;st=.016*math.sin(math.atan2(x,z+.1)*(58 if hair!='long' else 44)+3*nz(x,y,z,(3,3,3)))+.02*nz(x,y,z,(6,2.5,6),2);v.co+=vn[v.index]*((TH+st+.05*ss((y-.5)/.5))*ss((m+.01)/.13)-.012)
    b=bmesh.new();b.from_mesh(hm);b.verts.ensure_lookup_table();bmesh.ops.delete(b,geom=[f for f in b.faces if max(kp[v.index] for v in f.verts)<0],context='FACES');b.to_mesh(hm);b.free();hm.materials.clear();hm.materials.append(bpy.data.materials['hair'])
    for f in hm.polygons:f.material_index=0
    H.append(smooth(o,180))
    if hair=='long':   # ผมยาวประบ่า ด้านหลังและข้าง
        V=[];F=[];n=44;r=22
        for i in range(r+1):
            t=i/r;y=.75-2.25*t
            for k in range(n+1):
                a=-2.05+4.1*k/n;w=.84+.06*math.sin(t*PI)+.05*t;d=.95+.02*math.sin(t*4)-.18*t;x=math.sin(a)*w*(1-.42*ss((.25-t)/.25)*0);z=-.1-math.cos(a)*d*(1 if abs(a)<PI/2 else .55);g=.022*math.sin(a*26+3*nz(a,t,0,(2,3,1)))+.03*nz(a*2,y,0,(1.5,1.2,1),4);q=1+g;e=1-.25*ss((t-.75)/.25)*1;e*=.84+.16*ss(t/.22);V.append((x*q*e,y+.05*math.sin(a*9)*t,-.1+(z+.1)*q*e))
        for i in range(r):
            for k in range(n):q=i*(n+1)+k;F.append((q,q+1,q+n+2,q+n+1))
        o=mesh('lh',V,F,'hair');shell(o,.09,-1);H.append(smooth(o,180))
    # ตา: ลูกตา + เปลือกตาทรงอัลมอนด์
    for q in(-1,1):
        cx,cy,cz=q*.3,.068,.575;R_=.148;o=ell((cx,cy,cz),(R_,)*3,m='eye',u=26,v=18);H.append(smooth(o,80))
        for rr,m,dz in((.066,"iris",.007),(.031,"frame",.0125)):
            V=[(cx+q*.003,cy,cz+R_+dz)];n=22;V+=[(cx+q*.003+rr*math.cos(i/n*2*PI),cy+rr*math.sin(i/n*2*PI),cz+math.sqrt(R_*R_-rr*rr)+dz+.001) for i in range(n)];H.append(smooth(mesh('ir',V,[(0,1+i,1+(i+1)%n) for i in range(n)],m),180))
        H.append(smooth(ell((cx+q*.003+.022,cy+.026,cz+R_+.014),(.011,.011,.006),m='white',u=10,v=6),180))
        for up in(1,-1):
            V=[];F=[];n=20;r=9;RL=R_+.014
            for i in range(r+1):
                for k in range(n+1):
                    u=-1+2*k/n;ux=u*.158;tilt=.016*u*q;e0=(.062 if fem else .052)*(1-abs(u)**2.3)+.004 if up>0 else -(.042*(1-abs(u)**2.6)+.002);e1=up*.125;y=(e0+(e1-e0)*(i/r))+tilt;z2=RL*RL-ux*ux-y*y;z=math.sqrt(max(.0009,z2))-.055*max(0,(abs(u)-.72)/.28)**2-.03*max(0,(i/r-.6)/.4)**2;V.append((cx+ux,cy+y,cz+z+(.006 if i==0 else 0)))
            for i in range(r):
                for k in range(n):p=i*(n+1)+k;F.append((p,p+1,p+n+2,p+n+1))
            o=mesh('lid',V,F,'skin');shell(o,.012);H.append(smooth(o,60))
            E_=[(cx+(-1+2*k/n)*.158,V[k][1],V[k][2]+.006) for k in range(n+1)]
            H.append(smooth(tube(E_,(.0105 if up>0 else .004)*(1.4 if fem and up>0 else 1),'hair' if up>0 else 'lip',6),180))
        # คิ้วเป็นแผ่นบางเรียว
        pts=[(.13,.235),(.2,.262),(.3,.285),(.4,.278),(.47,.245),(.52,.21)];wd=[.018,.031,.031,.025,.015,.005] if not fem else [.012,.019,.02,.016,.01,.004]
        tr=BVHTree.FromObject(h,bpy.context.evaluated_depsgraph_get());V=[];F=[]
        for (x,y),w in zip(pts,wd):
            for d in(-1,0,1):
                p=g2b((q*x,y+d*w,2));hit=tr.ray_cast(p,g2b((0,0,-1)))[0];zz=b2g(hit)[2] if hit else .8;V.append((q*x,y+d*w,zz+(.017 if d==0 else .003)))
        for i in range(len(pts)-1):
            for d in(0,1):k=i*3+d;F.append((k,k+1,k+4,k+3))
        o=mesh('brow',V,F,'hair');mod(o,'SUBSURF',levels=2,render_levels=2);H.append(smooth(o,180))
        # หู: จานเว้ามีขอบใบหู
        V=[];F=[];n=30;r=12
        for i in range(r+1):
            t=i/r;dep=interp([(0,-.075),(.25,-.06),(.45,.0),(.58,.025),(.72,-.005),(.86,.03),(.95,.03),(1,.0),(1.01,0)],t)
            for k in range(n):
                a=k/n*2*PI;lob=1-.25*max(0,-math.sin(a))**2;ey=math.sin(a)*(.255 if math.sin(a)>0 else .25);ex=math.cos(a)*.155*lob;f=1-.6*max(0,-math.sin(a)-.55);V.append((dep*f,ey*t,ex*t))
        for i in range(r):
            for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
        o=mesh('ear',V,F,'skin');b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=.0005);b.to_mesh(o.data);b.free();shell(o,.05,-1)
        xf(o,(0,0,0),(0,0,0),(q,1,1));xf(o,(q*.765,.0,-.13),(-.12,q*-.42,q*-.1));H.append(smooth(o,80))
    NK=Loft([(-1.95,.56,.5,.52,-.14),(-1.6,.46,.42,.46,-.12),(-1.2,.42,.4,.44,-.1),(-.85,.43,.36,.46,-.06),(-.55,.45,.3,.44,-.05)],2.1);H.append(smooth(NK.grid(-1.95,-.55,14,30,m='skin'),180))
    if not fem:H.append(smooth(ell((0,-1.3,.27),(.07,.09,.07),m='skin',u=14,v=10),180))
    return join([h]+H,name)
P['head']=make_head()
P['headF']=make_head(True,'long','headF',.4);P['headG']=make_head(False,'gray','headG',1.3)
# ---------- หมวกนิรภัย ----------
V=[];F=[];n=56;R=[]
def hatp(t,a):
    c,s=math.cos(a),math.sin(a);fr=max(0,s)
    if t<=1:
        r=math.sin(t*PI/2);y=math.cos(t*PI/2);x,z=c*r*.97,s*r*1.08;Y=.2+y*1.0
        ridge=(.055*gs(x,0,.1)+.035*(gs(x,.3,.07)+gs(x,-.3,.07)))*ss((y-.25)/.3)*ss((1.02-abs(z))/.3);return(x,Y+ridge,z-.03)
    u=t-1;r=1+u*(.13+.3*fr**1.5);return(c*r*.97,.2-u*(.045+.1*fr),s*r*1.08-.03)
T=[i/20 for i in range(21)]+[1.12,1.3,1.6,1.9,2]
for i,t in enumerate(T):
    if i==0:V.append(hatp(0,0));continue
    V+=[hatp(t,j/n*2*PI) for j in range(n)]
for j in range(n):F.append((0,1+j,1+(j+1)%n))
for i in range(1,len(T)-1):
    for j in range(n):a=1+(i-1)*n;F.append((a+j,a+n+j,a+n+(j+1)%n,a+(j+1)%n))
o=mesh('dome',V,F,'hat');shell(o,.045,-1);mod(o,'BEVEL',width=.012,segments=2,limit_method='ANGLE');Q=[smooth(o,50)]
for q in(-1,1):
    for i in range(3):Q.append(smooth(box(.03,.05,.16,(q*(.84-.05*i*0),.62,-.28+i*.22),'strap',.012,rot=(0,0,q*-.5))))
    Q.append(smooth(tube(rnd([(q*.86,.2,-.05),(q*.8,-.35,.12),(q*.42,-.88,.3),(0,-.98,.36)],.4),.026,'strap',8)))
    Q.append(smooth(box(.1,.2,.26,(q*1.0,.24,-.02),'strap',.03)))
Q.append(smooth(box(.5,.24,.05,(0,.62,1.0),'badge',.03,rot=(-.42,0,0))));Q+=[smooth(box(.42,.05,.052,(0,.62+d,1.004-d*.42),'suit',.01,rot=(-.42,0,0))) for d in(-.05,.05)]
P['hat']=xf(join(Q,'hat'),(0,.2,-.02),(-.05,0,0),(1.05,1.0,1.05))
# ---------- แว่นนิรภัย ----------
A=[(i/20-.5)*2*1.02 for i in range(21)];rl=lambda a,y,r=0:(math.sin(a)*(.72+r),y,.22+math.cos(a)*(.80+r));V=[];F=[]
for a in A:
    k=1-.35*(abs(a)/1.02)**3;br=.085*gs(a,0,.13);V+=[rl(a,.07-.17*k+br),rl(a,.075),rl(a,.07+.185*k)]
for i in range(20):
    for j in range(2):F.append((i*3+j,i*3+3+j,i*3+4+j,i*3+1+j))
o=mesh('lens',V,F,'lens');shell(o,.02);S=[smooth(o,50)]
S.append(smooth(tube([rl(a,.07+.19*(1-.35*(abs(a)/1.02)**3),.01) for a in A],.024,'frame',8)))
for q in(-1,1):S.append(smooth(tube(rnd([rl(q*1.0,.15,.01),(q*.84,.17,.35),(q*.89,.13,-.15),(q*.84,-.05,-.36)],.15),.032,'frame',8)));S.append(smooth(ell((q*.075,-.02,.99),(.025,.07,.04),m='frame',u=12,v=8)))
P['spec']=join(S,'spec')
# ---------- ขา ----------
def ft(x,y,z,a):return fold(x,y,z,1.1,9)*(.55+gs(y,-3.6,.6)+.9*gs(y,.0,.6))
TH=Loft([(-4.05,.44,.5,.5,.02),(-3.7,.53,.58,.55,.03),(-3,.56,.62,.6,.02),(-2,.64,.7,.68,0),(-1,.73,.79,.76,0),(-.2,.76,.82,.82,0),(.3,.68,.74,.76,0),(.7,.4,.45,.5,0)],2.15,ft)
L=[smooth(TH.grid(-4.05,.7,34,28,m='suit'),70)]
o=TH.grid(-2.35,-1.35,8,8,off=.03,a0=-.45,a1=.5,m='suit');shell(o,.05);L.append(smooth(o));o=TH.grid(-1.55,-1.28,4,8,off=.08,a0=-.48,a1=.53,m='seam');shell(o,.035);L.append(smooth(o))
P['thigh']=join(L,'thigh')
def fs(x,y,z,a):return fold(x,y,z,1.2,21)*(.5+1.5*gs(y,-3.2,.5)+gs(y,-.1,.5))
SH=Loft([(-3.72,.6,.68,.64,.05),(-3.5,.58,.64,.62,.03),(-2.8,.5,.54,.56,0),(-1.8,.52,.55,.64,-.03),(-1,.53,.57,.64,-.02),(-.2,.52,.6,.55,.03),(.2,.46,.52,.48,.02),(.42,.25,.3,.28,.02)],2.1,fs)
L=[smooth(SH.grid(-3.72,.42,34,28,m='suit',caps=(1,1)),70)]
o=SH.grid(-.75,.2,8,10,off=.03,a0=PI/2-.75,a1=PI/2+.75,m='seam');shell(o,.05);L.append(smooth(o))  # แผ่นเข่า
o=SH.grid(-2.75,-2.45,3,36,off=.025,m='refl',caps=(0,0));shell(o,.02);L.append(smooth(o))
# รองเท้าเซฟตี้: พื้นรองเท้าอยู่ที่ y = −4.5
b=clay([cyl(.47,1.1,(0,-3.75,-.02),seg=28),ell((0,-4.1,.05),(.5,.42,.62)),ell((0,-4.17,.62),(.5,.3,.62)),ell((0,-4.14,1.02),(.48,.31,.42)),ell((0,-4.2,-.38),(.45,.32,.3)),box(.9,.3,1.5,(0,-4.3,.4),bev=.12)],.045,4,'bt','boot',.22);L.append(smooth(b,80))
def outl(s,z0=-.7,z1=1.45,n=40):
    O=[]
    for i in range(n):
        a=i/n*2*PI;z=(z0+z1)/2+math.sin(a)*(z1-z0)/2;t=(z-z0)/(z1-z0);w=.44+.12*gs(t,.72,.22)-.06*gs(t,.38,.15);c=math.cos(a);O.append((math.copysign(abs(c)**.72,c)*w*s,z*1+(s-1)*0))
    return O
n=40;V=[];F=[]
for y,s in((-4.5,.96),(-4.44,1.03),(-4.3,1.03),(-4.24,1.0)):V+=[(x,y,z) for x,z in outl(s)]
for i in range(3):F+=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for j in range(n)]
F+=[tuple(range(n)),tuple(range(3*n,4*n))];L.append(smooth(mesh('sole',V,F,'sole'),40))
o=tube([(x,-4.2,z) for x,z in outl(1.0)],.03,'steel',6,closed=True);o.data.materials.clear();o.data.materials.append(bpy.data.materials['suit']);L.append(smooth(o))
for i in range(4):y=-3.62-.13*i;z=.5+.13*i+.02*i*i;L.append(smooth(cap((-.17,y,z-.02),(.17,y-.02,z-.02),.028,m='sole',seg=8)));L+= [smooth(ell((q*.2,y,z-.04),(.035,.035,.03),m='steel',u=10,v=6)) for q in(-1,1)]
P['shin']=join(L,'shin')
# ---------- แขน ----------
def fa(x,y,z,a):return fold(x,y,z,1.5,33)*(.45+1.1*gs(y,-2.3,.5)+.5*gs(y,-.5,.4))
UA=Loft([(-2.75,.33,.37,.36,0),(-2.4,.41,.44,.43,0),(-1.6,.44,.47,.48,0),(-.9,.47,.51,.51,0),(-.5,.46,.5,.5,-.01),(-.25,.4,.45,.45,-.02),(-.08,.28,.33,.33,-.02),(0.0,.1,.14,.14,-.02)],2.05,fa)
L=[smooth(UA.grid(-2.75,0,30,24,m='suit'),70)];o=UA.grid(-1.35,-1.08,3,30,off=.025,m='refl',caps=(0,0));shell(o,.02);L.append(smooth(o));P['uarm']=join(L,'uarm')
def ff(x,y,z,a):return fold(x,y,z,1.7,44)*(.45+gs(y,-1.3,.4)+.7*gs(y,0,.35))
FA=Loft([(-1.72,.33,.36,.35,.03),(-1.5,.34,.37,.36,.02),(-.8,.38,.42,.41,.01),(-.2,.4,.43,.42,0),(.15,.36,.39,.38,0),(.38,.18,.2,.2,0)],2.05,ff)
L=[smooth(FA.grid(-1.72,.38,24,24,m='suit'),70)];o=FA.grid(-1.76,-1.5,3,30,off=.03,m='seam',caps=(0,0));shell(o,.05);L.append(smooth(o));L.append(smooth(ell((.4,-1.62,.02),(.03,.05,.05),m='steel',u=10,v=6)));P['farm']=join(L,'farm')
# ---------- ชุดลำลองของลูกค้า ----------
L=[smooth(B.grid(.5,5.45,46,40,m='shirt'),60)]+[smooth(ell((q*1.36,4.52,-.05),(.56,.38,.56),(0,0,q*-.5),'shirt',24,14)) for q in(-1,1)]+[collar('shirt2',.2,.3,.22)]
o=B.grid(.52,.78,4,48,off=.045,m='belt',caps=(0,0));shell(o,.04);L.append(smooth(o));p=B.pt(.65,PI/2,.1);L.append(smooth(box(.4,.3,.06,p,'steel',.03)));L.append(smooth(B.grid(-.75,.6,12,40,m='pant'),60))
o=B.grid(3.7,4.95,14,4,off=.03,a0=PI/2-.08,a1=PI/2+.08,m='shirt2');shell(o,.025);L.append(smooth(o))
for i in range(3):p=B.pt(3.95+i*.38,PI/2,.06);L.append(smooth(cyl(.05,.04,p,'z','btn',12,.01)))
c=PI/2-.62;L.append(patch(3.3,4.05,c-.24,c+.24,.015,'shirt',.03));P['bodyC']=join(L,'bodyC')
BF=Loft([(-.75,.72,.52,.56,0),(-.3,1.08,.74,.86,-.02),(.25,1.14,.78,.92,-.03),(.8,.98,.7,.78,0),(1.35,.84,.62,.64,.02),(1.9,.88,.68,.66,.02),(2.7,1.04,.86,.72,.03),(3.2,1.12,1.02,.76,.03),(3.6,1.18,.96,.78,.01),(4.15,1.3,.76,.78,-.03),(4.5,1.33,.64,.72,-.05),(4.8,1.12,.54,.64,-.06),(5.02,.82,.49,.58,-.05),(5.2,.62,.46,.52,-.04),(5.45,.5,.44,.48,-.02)],2.25,lambda x,y,z,a:fold(x,y,z,1.1,51)*(.6+.8*gs(y,1.5,.5)))
L=[smooth(BF.grid(.5,5.3,46,40,m='shirt'),60),smooth(BF.grid(-.75,.6,12,40,m='pant'),60)]+[smooth(ell((q*1.2,4.5,-.05),(.44,.33,.5),(0,0,q*-.42),'shirt',24,14)) for q in(-1,1)]
o=BF.grid(.5,.72,3,48,off=.05,m='belt',caps=(0,0));shell(o,.03);L.append(smooth(o));o=BF.grid(5.1,5.42,4,44,off=.03,m='shirt2',caps=(0,0));shell(o,.03);L.append(smooth(o))
o=BF.grid(.8,5.1,30,3,off=.02,a0=PI/2-.05,a1=PI/2+.05,m='shirt2');shell(o,.02);L.append(smooth(o));P['bodyF']=join(L,'bodyF')
L=[smooth(UA.grid(-1.7,0,22,24,off=.05,m='shirt'),70)];o=UA.grid(-1.75,-1.58,2,28,off=.07,m='shirt2',caps=(0,0));shell(o,.03);L.append(smooth(o))
AR=Loft([(-2.75,.27,.29,.29,0),(-2.3,.31,.34,.33,0),(-1.6,.34,.38,.38,0),(-1,.36,.4,.4,0)],2.05);L.append(smooth(AR.grid(-2.75,-1.4,12,22,m='skin'),180));P['slv']=join(L,'slv')
AR=Loft([(-1.85,.2,.24,.22,.02),(-1.5,.22,.26,.25,.02),(-.8,.29,.33,.32,.01),(-.3,.31,.34,.34,0),(.15,.28,.31,.31,0),(.3,.15,.17,.17,0)],2.05);P['farmb']=smooth(AR.grid(-1.85,.3,18,22,m='skin'),180)
P['thighc']=smooth(TH.grid(-4.05,.7,30,28,m='pant'),70);SC=Loft([(-3.85,.5,.56,.54,.05),(-3.5,.47,.52,.5,.03),(-2.8,.46,.49,.5,0),(-1.8,.49,.52,.58,-.03),(-1,.51,.55,.6,-.02),(-.2,.51,.59,.54,.03),(.2,.45,.51,.47,.02),(.42,.25,.3,.28,.02)],2.1,fs)
b=clay([ell((0,-4.1,.0),(.42,.34,.5)),ell((0,-4.17,.55),(.45,.25,.6)),ell((0,-4.16,.98),(.43,.24,.38)),box(.82,.22,1.4,(0,-4.3,.36),bev=.1),cyl(.38,.5,(0,-3.85,-.05),seg=24)],.05,4,'sh','shoe',.25);L=[smooth(SC.grid(-3.85,.42,32,28,m='pant'),70),smooth(b,80)]
V=[];F=[]
for y,k in((-4.5,.95),(-4.46,1.0),(-4.28,.99),(-4.22,.95)):V+=[(x,y,z) for x,z in outl(k)]
for i in range(3):F+=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for j in range(n)]
F+=[tuple(range(n)),tuple(range(3*n,4*n))];L.append(smooth(mesh('sole',V,F,'soleW'),40))
for i in range(4):z=.42+.13*i;y=-3.84-.045*i;L.append(smooth(cap((-.15,y,z),(.15,y,z),.024,m='soleW',seg=8)))
P['shinc']=join(L,'shinc')
# มือ: ฝ่ามือหันเข้าลำตัว (−X) นิ้วโป้งชี้หน้า
def hand(g,m,vox):
    E=[ell((0,-2.12,.02),(.15+g,.34+g*.6,.29+g)),ell((-.03,-2.02,.17),(.14+g,.24,.14+g)),cap((0,-1.55,.02),(0,-1.95,.02),.2+g,.21+g)]
    for i,(z,l) in enumerate(((.23,.92),(.085,1.0),(-.06,.95),(-.195,.78))):
        a=Vector((.02,-2.36,z));b=a+Vector((-.03,-.24*l,0));c=b+Vector((-.13,-.17*l,-.005));d=c+Vector((-.13,-.07*l,-.005));r=.074+g*.75-(.006 if i==3 else 0);E+=[cap(a,b,r*1.06,r),cap(b,c,r,r*.94),cap(c,d,r*.94,r*.84)]
    a=Vector((-.05,-1.98,.24));b=a+Vector((-.07,-.22,.15));c=b+Vector((-.07,-.2,.04));r=.082+g*.75;E+=[cap(a,b,r*1.15,r),cap(b,c,r,r*.85)];return E
o=clay(hand(0,None,0),.026,3,'hand','skin',.3);P['hand']=smooth(o,80)
g=clay(hand(.028,None,0),.028,3,'gl','glove',.28);L=[smooth(g,80)]
c=Loft([(-1.98,.27,.3,.3,.02),(-1.8,.43,.46,.46,.02),(-1.25,.52,.55,.55,.02)],2);o=c.grid(-1.98,-1.25,8,28,m='cuff',caps=(0,0));shell(o,.045,-1);L.append(smooth(o,60));o=c.grid(-1.32,-1.25,1,28,off=.015,m='glove',caps=(0,0));shell(o,.03);L.append(smooth(o));P['glove']=join(L,'glove')
# ---------- AO ส่งออก และจัดท่าในไฟล์ .blend ----------
for k in('body','vest','head','hat','thigh','shin','uarm','farm','glove'):   # รุ่นเบาสำหรับคนที่อยู่ไกล
    o=bpy.data.objects.new(k+'L',P[k].data.copy());bpy.context.scene.collection.objects.link(o);mod(o,'DECIMATE',ratio=.24 if k in('head','body','shin') else .4);smooth(o,70);P[k+'L']=o
out={}
for k,o in P.items():out[k]=(o,ao([o],[o],.55 if k in('hand','glove','head','headF','headG','spec','hat') else .9)[o.name])
D,t=pack(out);open(f'{GAME}/model-man.js','w').write('window.MODEL_man='+json.dumps(squash(D),separators=(',',':'))+';');print('tris',t,{k:len(o.data.polygons) for k,o in P.items()})
pose=dict(body=(0,8.3,0),vest=(0,8.3,0),head=(0,14.95,0),hat=(0,14.95,0),spec=(0,14.95,0))
def put(k,p,name=None,mir=False,rz=0):
    o=P[k] if name is None else bpy.data.objects.new(name,P[k].data)
    if name:bpy.context.scene.collection.objects.link(o)
    o.location=g2b(p);o.scale.x=-1 if mir else 1;o.rotation_euler.y=-rz;return o
for k,p in pose.items():put(k,p)
P['vest'].hide_render=True;P['vest'].hide_set(True)
for q,s in((-1,'L'),(1,'R')):
    M=q<0;put('thigh',(q*.58,8.3,0),'thigh_'+s,M);put('shin',(q*.58,4.5,0),'shin_'+s,M);a=.1*q
    sh=Vector((q*1.62,13.05,0));el=sh+Vector((math.sin(a)*2.5,-math.cos(a)*2.5,0))
    for k,p in(('uarm',sh),('farm',el),('hand',el),('glove',el)):
        o=put(k,p,k+'_'+s,M,-a if 0 else a)
        if k=='hand':o.hide_render=True;o.hide_set(True)
for i,(hd,bd) in enumerate((('head','bodyC'),('headF','bodyF'),('headG','bodyC'))):
    X=5+i*4.4
    for k,p in((bd,(X,8.3,0)),(hd,(X,14.95,0))):put(k,p,k+'_c%d'%i)
    for q in(-1,1):
        w=1.46 if i==1 else 1.62;put('thighc',(X+q*.58,8.3,0),'th%d%d'%(i,q),q<0);put('shinc',(X+q*.58,4.5,0),'sh%d%d'%(i,q),q<0);a=.1*q;z=Vector((X+q*w,13.05,0));e=z+Vector((math.sin(a)*2.5,-math.cos(a)*2.5,0))
        for k,p in(('slv',z),('farmb',e),('hand',e)):put(k,p,k+'%d%d'%(i,q),q<0,a)
for k in[q for q in P if q[-1]=='L']+['bodyC','bodyF','slv','farmb','thighc','shinc','headF','headG']:bpy.data.objects.remove(P[k])
for k in('thigh','shin','uarm','farm','hand','glove'):bpy.data.objects.remove(P[k])
bpy.ops.wm.save_as_mainfile(filepath=f'{HERE}/people.blend',compress=True)
