import json,base64,zlib,sys,numpy as np
def squash(D):
    b=base64.b64decode(D['b']);H=[];O=[]
    d=lambda a:np.diff(np.concatenate([[0],a]))
    parts={}
    for k,p in D['parts'].items():
        G=[]
        for m,nv,a,n,ni,c,big in p['g']:
            P=np.frombuffer(b,'<i2',nv*4,a).reshape(-1,4)[:,:3].astype(np.int64);N=np.frombuffer(b,'i1',nv*4,n).reshape(-1,4).astype(np.int64);I=np.frombuffer(b,'<u4' if big else '<u2',ni,c).astype(np.int64)
            use=np.full(nv,-1);o=[]   # เรียงจุดตามลำดับที่ใช้ ทำให้เดลตาเล็ก
            for i in I:
                if use[i]<0:use[i]=len(o);o.append(i)
            I=use[I];P=P[o];N=N[o];nv=len(o);hi=np.maximum.accumulate(np.concatenate([[-1],I]))[:-1]+1;J=hi-I # high-water-mark
            for j in range(3):O.append(('s',d(P[:,j])))
            for j in range(4):O.append(('b',d(N[:,j])))
            O.append(('s',J));assert nv<65536 or J.max()<65536
            G.append([m,nv,ni])
        parts[k]=dict(s=round(p['s'],5),g=G)
    A=b''.join((lambda v:(v&255).astype('u1').tobytes()+((v>>8)&255).astype('u1').tobytes())(v) if t=='s' else (v&255).astype('u1').tobytes() for t,v in O)
    return dict(mats=D['mats'],parts=parts,z=base64.b64encode(zlib.compress(A,9)).decode())
