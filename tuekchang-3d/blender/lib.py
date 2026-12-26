import bpy,bmesh,math,json,base64,struct
from mathutils import Vector,Matrix,noise
from mathutils.bvhtree import BVHTree
PI=math.pi
def g2b(p):return Vector((p[0],-p[2],p[1]))      # เกม (Y ขึ้น, หน้า +Z) → Blender (Z ขึ้น, หน้า −Y)
def b2g(p):return (p[0],p[2],-p[1])
MATS={}
def mat(n,hexc,metal=0,rough=.6,alpha=1,emit=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF')
    c=[((hexc>>s)&255)/255 for s in(16,8,0)];lin=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]
    b.inputs['Base Color'].default_value=(*lin,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough;b.inputs['Alpha'].default_value=alpha
    if emit:b.inputs['Emission Color'].default_value=(*lin,1);b.inputs['Emission Strength'].default_value=emit
    m.diffuse_color=(*lin,alpha);MATS[n]=dict(c=hexc,m=metal,r=rough,a=alpha,e=emit);return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);MATS.clear()
def link(me,name,m=None):
    o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o)
    if m:me.materials.append(bpy.data.materials[m])
    return o
def mesh(name,V,F,m=None):
    me=bpy.data.meshes.new(name);me.from_pydata([g2b(v) for v in V],[],F);me.update();o=link(me,name,m)
    b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free();return o
def act(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
def mod(o,t,**k):
    a=o.modifiers.new(t,t)
    for q,v in k.items():setattr(a,q,v)
    act(o);bpy.ops.object.modifier_apply(modifier=a.name);return o
def smooth(o,ang=35):
    me=o.data
    for p in me.polygons:p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(ang));return o
def join(L,name):
    L=[o for o in L if o];act(L[0])
    for o in L:o.select_set(True)
    if len(L)>1:bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active;o.name=name;o.data.name=name;return o
def xf(o,loc=(0,0,0),rot=(0,0,0),s=(1,1,1)):
    """ย้าย/หมุน/ขยาย ในพิกัดเกม แล้วฝังลงเมช"""
    from mathutils import Euler
    C=Matrix(((1,0,0),(0,0,-1),(0,1,0))) # เกม→blender
    R=Euler(rot,'XYZ').to_matrix();S=Matrix.Diagonal(Vector(s));M=(C@R@S@C.transposed()).to_4x4();M.translation=g2b(loc);o.data.transform(M)
    if M.determinant()<0:o.data.flip_normals()
    o.data.update();return o
def box(w,h,d,p=(0,0,0),m=None,bev=.05,seg=2,rot=(0,0,0),name='box'):
    x,y,z=w/2,h/2,d/2;o=mesh(name,[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m)
    if bev:mod(o,'BEVEL',width=min(bev,min(w,h,d)*.49),segments=seg,limit_method='NONE')
    return xf(o,p,rot)
def cyl(r,h,p=(0,0,0),ax='y',m=None,seg=24,bev=0,r2=None,rot=(0,0,0),name='cyl'):
    r2=r if r2 is None else r2;V=[];n=seg
    prof=[(0,-h/2),(r,-h/2),(r2,h/2),(0,h/2)] if not bev else [(0,-h/2),(r-bev,-h/2),(r-bev*.3,-h/2+bev*.3),(r,-h/2+bev),(r2,h/2-bev),(r2-bev*.3,h/2-bev*.3),(r2-bev,h/2),(0,h/2)]
    return xf(lathe(prof,m,seg,name),p,{'y':rot,'x':(0,0,-PI/2),'z':(PI/2,0,0)}[ax])
def lathe(prof,m=None,seg=32,name='lathe'):
    """prof: [(รัศมี, สูง)] หมุนรอบแกน Y"""
    V=[];idx=[]
    for r,y in prof:
        if r<1e-6:idx.append([len(V)]);V.append((0,y,0))
        else:idx.append(list(range(len(V),len(V)+seg)));V+=[(math.cos(i/seg*2*PI)*r,y,math.sin(i/seg*2*PI)*r) for i in range(seg)]
    F=[]
    for a,b in zip(idx,idx[1:]):
        for i in range(seg):
            j=(i+1)%seg
            if len(a)==1 and len(b)==1:continue
            if len(a)==1:F.append((a[0],b[i],b[j]))
            elif len(b)==1:F.append((a[i],b[0],a[j]))
            else:F.append((a[i],b[i],b[j],a[j]))
    return mesh(name,V,F,m)
def ell(p,r,rot=(0,0,0),m=None,u=28,v=18):
    n=v;prof=[(math.sin(i/n*PI),-math.cos(i/n*PI)) for i in range(n+1)];prof[0]=(0,-1);prof[-1]=(0,1);return xf(lathe(prof,m,u,'ell'),p,rot,r)
def tube(P,r,m=None,seg=12,name='tube',closed=False,flat=None):
    """ท่อตามเส้น P (พิกัดเกม) ใช้ curve + bevel ของ Blender; r เป็นค่าหรือรายการ"""
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';s=c.splines.new('POLY');s.points.add(len(P)-1)
    for i,p in enumerate(P):s.points[i].co=(*g2b(p),1);s.points[i].radius=(r[i]/r[0] if isinstance(r,(list,tuple)) else 1)
    s.use_cyclic_u=closed;c.bevel_depth=r[0] if isinstance(r,(list,tuple)) else r;c.bevel_resolution=max(1,seg//4-1);c.use_fill_caps=True
    o=bpy.data.objects.new(name,c);bpy.context.scene.collection.objects.link(o);act(o);bpy.ops.object.convert(target='MESH');o=bpy.context.view_layer.objects.active
    if m:o.data.materials.clear();o.data.materials.append(bpy.data.materials[m])
    return o
def rnd(P,rad,n=6):
    """ทำมุมเส้นหักให้โค้ง"""
    P=[Vector(p) for p in P];O=[P[0]]
    for a,b,c in zip(P,P[1:],P[2:]):
        u=(a-b);v=(c-b);d=min(rad,u.length*.49,v.length*.49);s=b+u.normalized()*d;e=b+v.normalized()*d
        for i in range(n+1):t=i/n;O.append(s*(1-t)**2+b*2*t*(1-t)+e*t*t)
    return[tuple(p) for p in O+[P[-1]]]
def cap(a,b,r,r2=None,m=None,seg=16):
    r2=r2 or r;A,B=Vector(a),Vector(b);L=(B-A).length;n=6;prof=[(r*math.sin(i/n*PI/2),-r*math.cos(i/n*PI/2)) for i in range(n+1)]+[(r2*math.cos(i/n*PI/2),L+r2*math.sin(i/n*PI/2)) for i in range(n+1)];prof[0]=(0,-r);prof[-1]=(0,L+r2)
    o=lathe(prof,m,seg,'cap');q=Vector((0,1,0)).rotation_difference((B-A).normalized());C=Matrix(((1,0,0),(0,0,-1),(0,1,0)));M=(C@q.to_matrix()@C.transposed()).to_4x4();M.translation=g2b(A);o.data.transform(M);return o
def clay(L,vox,sm=5,name='clay',m=None,dec=None):
    """รวมก้อนแล้ว voxel remesh + smooth เหมือนปั้นดิน"""
    o=join(L,name);mod(o,'REMESH',mode='VOXEL',voxel_size=vox);mod(o,'SMOOTH',factor=.5,iterations=sm)
    if dec:mod(o,'DECIMATE',ratio=dec)
    o.data.materials.clear()
    if m:o.data.materials.append(bpy.data.materials[m])
    return o
def ext(P,w,m=None,bev=.1,seg=3,x=0,name='ext'):
    """รีดหน้าตัดด้านข้าง P=[(z,y)] กว้าง w ตามแกน X"""
    n=len(P);V=[(x-w/2,y,z) for z,y in P]+[(x+w/2,y,z) for z,y in P];F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    o=mesh(name,V,F,m)
    if bev:mod(o,'BEVEL',width=bev,segments=seg,limit_method='ANGLE',angle_limit=.35)
    return o
def cut(o,c,op='DIFFERENCE'):
    a=o.modifiers.new('b','BOOLEAN');a.operation=op;a.object=c;a.solver='EXACT';act(o);bpy.ops.object.modifier_apply(modifier=a.name);bpy.data.objects.remove(c);return o
def cr(T,t):
    """Catmull-Rom บนรายการคีย์ [(t,a,b,...)]"""
    i=0
    while i<len(T)-2 and t>T[i+1][0]:i+=1
    p1,p2=T[i],T[i+1];p0=T[i-1] if i else p1;p3=T[i+2] if i+2<len(T) else p2;u=(t-p1[0])/(p2[0]-p1[0]);u=min(1,max(0,u));o=[]
    for k in range(1,len(p1)):
        h=p2[0]-p1[0];m1=(p2[k]-p0[k])/((p2[0]-p0[0]) or 1)*h;m2=(p3[k]-p1[k])/((p3[0]-p1[0]) or 1)*h
        o.append((2*u**3-3*u*u+1)*p1[k]+(u**3-2*u*u+u)*m1+(-2*u**3+3*u*u)*p2[k]+(u**3-u*u)*m2)
    return o
class Loft:
    """หน้าตัด superellipse ตามแกน Y: คีย์ (y, กว้าง, ลึกหน้า, ลึกหลัง, เลื่อน z)"""
    def __init__(s,K,n=2.3,fold=None):s.K=K;s.n=n;s.fold=fold
    def pt(s,y,a,off=0):
        w,f,b,cz=cr(s.K,y);c,q=math.cos(a),math.sin(a);e=2/s.n;x=math.copysign(abs(c)**e,c)*(w+off);z=math.copysign(abs(q)**e,q)*((f if q>0 else b)+off)
        if s.fold:
            d=s.fold(x,y,z,a);x+=c*d;z+=q*d
        return(x,y,z+cz)
    def grid(s,y0,y1,rows,seg=36,off=0,a0=0,a1=2*PI,m=None,caps=(1,1),mask=None,name='loft'):
        full=abs(a1-a0-2*PI)<1e-6;c=seg if full else seg+1;V=[s.pt(y0+(y1-y0)*i/rows,a0+(a1-a0)*j/seg,off) for i in range(rows+1) for j in range(c)];F=[]
        for i in range(rows):
            for j in range(seg):
                q=(i*c+j,i*c+(j+1)%c,(i+1)*c+(j+1)%c,(i+1)*c+j)
                if mask and not all(mask(*V[k]) for k in q):continue
                F.append(q)
        if full:
            for e,i in((0,0),(1,rows)):
                if caps[e]:
                    k=len(V);R=V[i*c:(i+1)*c];V.append(tuple(sum(p[t] for p in R)/c for t in range(3)));F+=[(i*c+j,i*c+(j+1)%c,k) for j in range(c)]
        o=mesh(name,V,F,m);b=bmesh.new();b.from_mesh(o.data);bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS');b.to_mesh(o.data);b.free();return o
def shell(o,t,off=1):return mod(o,'SOLIDIFY',thickness=t,offset=off)
def text(s,size,p,rot,m,ex=.02):
    c=bpy.data.curves.new('t','FONT');c.body=s;c.size=size;c.extrude=ex;c.align_x='CENTER';c.align_y='CENTER';o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);act(o);bpy.ops.object.convert(target='MESH');o=bpy.context.view_layer.objects.active
    o.data.transform(Matrix.Rotation(PI/2,4,'X'));o.data.materials.clear();o.data.materials.append(bpy.data.materials[m]);return xf(o,p,rot) # ตัวหนังสือหันไป +Z ของเกม
# ---------- ส่งออก ----------
def ao(objs,occ,dist,rays=40):
    """Ambient occlusion ต่อจุดยอดด้วยการยิงรังสี"""
    V=[];F=[]
    for o in occ:
        n=len(V);M=o.matrix_world;V+=[M@v.co for v in o.data.vertices];F+=[tuple(n+i for i in p.vertices) for p in o.data.polygons]
    T=BVHTree.FromPolygons(V,F);D=[]
    for i in range(rays):
        z=(i+.5)/rays;r=math.sqrt(1-z*z);a=i*2.39996;D.append(Vector((r*math.cos(a),r*math.sin(a),z)))
    R={}
    for o in objs:
        M=o.matrix_world;N3=M.to_3x3();L=[]
        for v in o.data.vertices:
            n=(N3@v.normal).normalized();q=Vector((0,0,1)).rotation_difference(n);p=M@v.co+n*dist*.012;h=0
            for d in D:
                k=T.ray_cast(p,q@d,dist)
                if k[0] is not None:h+=(1-k[3]/dist)*2*d.z
            L.append(max(0,1-h/rays))
        R[o.name]=L
    return R
def pack(parts):
    """parts: {ชื่อ:(วัตถุ, ao)} → base64 ของ pos int16, normal int8, ao uint8, index"""
    P={};blob=bytearray();tris=0
    def put(b):
        while len(blob)%4:blob.append(0)
        o=len(blob);blob.extend(b);return o
    for n,(o,A) in parts.items():
        me=o.data;me.calc_loop_triangles();co=[b2g(v.co) for v in me.vertices];s=max(max(abs(c) for c in p) for p in co) or 1;cn=me.corner_normals;G={}
        for t in me.loop_triangles:
            g=G.setdefault(me.materials[t.material_index].name,([],[],{}))
            for l,v in zip(t.loops,t.vertices):
                nn=b2g(cn[l].vector);key=(v,round(nn[0]*24),round(nn[1]*24),round(nn[2]*24));i=g[2].get(key)
                if i is None:i=g[2][key]=len(g[0]);g[0].append((co[v],nn,A[v]))
                g[1].append(i)
        L=[]
        for mn,(vs,ix,_) in G.items():
            pb=b''.join(struct.pack('<3hh',*[round(c/s*32767) for c in p],0) for p,_,_ in vs);nb=b''.join(struct.pack('<3bB',*[max(-127,min(127,round(c*127))) for c in nn],round(a*255)) for _,nn,a in vs);big=len(vs)>65535
            L.append([mn,len(vs),put(pb),put(nb),len(ix),put(struct.pack(f'<{len(ix)}{"I" if big else "H"}',*ix)),int(big)]);tris+=len(ix)//3
        P[n]=dict(s=s,g=L)
    return dict(mats={k:v for k,v in MATS.items()},parts=P,b=base64.b64encode(bytes(blob)).decode()),tris
