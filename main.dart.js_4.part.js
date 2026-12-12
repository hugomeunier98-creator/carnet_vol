((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,E,F,A={ane:function ane(d,e){this.a=d
this.b=e},
b8d(d,e){return new A.C1(d,null,e.i("C1<0>"))},
b8e(d,e,f,g,h,i){return new A.wd(g,h,f,e,d,i.i("wd<0>"))},
C1:function C1(d,e,f){this.c=d
this.a=e
this.$ti=f},
wd:function wd(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.$ti=i},
C2:function C2(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=null
_.FR$=h
_.aFc$=i
_.a=j
_.$ti=k},
aa2:function aa2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aa3:function aa3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aa4:function aa4(d,e,f){this.a=d
this.b=e
this.c=f},
J7:function J7(){},
J8:function J8(){},
J9:function J9(){},
Rh:function Rh(){},
ael:function ael(d,e){this.a=d
this.b=e},
v_:function v_(d,e){this.a=d
this.b=e},
RO:function RO(){},
RP:function RP(){}},C
J=c[1]
B=c[0]
D=c[2]
E=c[3]
F=c[6]
A=a.updateHolder(c[7],A)
C=c[8]
A.ane.prototype={
J(){return"PointMode."+this.b}}
A.C1.prototype={
E(d){var x=null,w=E.pu(d,F.ei),v=w==null?x:w.a
if(v==null)v=B.W(B.av("`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"))
w=this.$ti
return new E.xr(B.hL(x,x,!0,x,new A.C2(this.c,v,x,!1,x,B.b([],w.i("C<1>")),x,w.i("C2<1>")),v.gu(),!1),x)}}
A.wd.prototype={}
A.C2.prototype={
aEF(d,e,f){var x=this,w=x.XF(d),v=x.c
return x.a9s(new A.aa2(x,v.vO(d.b).S(0,v.gAf()),w+d.e/2,f))},
aD(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.acf(d,a0)
x=e.FR$
if(x==null)x=D.T
w=d.a
w.clipRect(B.cY(x),$.kX()[1],!0)
x=y.n
v=y.h
u=B.o(x,v)
t=B.o(x,v)
s=B.o(x,y.u)
e.f=null
for(x=e.b,v=x.length,r=e.c,q=r.a,p=0;p<x.length;x.length===v||(0,B.y)(x),++p){o=x[p]
n=e.XF(o)
m=q.pJ(o.b,r.e)
l=r.gAf()
e.a9s(new A.aa3(e,new B.f(m.a-l.a,m.b-l.b),n,o,u,n+o.e/2,t,s))}$.a3()
k=B.aO()
k.b=D.aZ
for(x=new B.dh(s,s.r,s.e);x.q();){v=x.d
k.r=v.gp()
for(r=s.h(0,v),r=new B.dh(r,r.r,r.e);r.q();){q=r.d
m=s.h(0,v).h(0,q)
m.toString
k.c=q
for(q=m.gci(),q=q.ga9(q);q.q();){l=q.gK()
j=m.h(0,l)
j.toString
for(j=J.aC(j);j.q();){i=j.gK()
h=k.dB()
w.drawCircle(i.a,i.b,l,h)
h.delete()}}}}$.a3()
g=B.aO()
g.f=!1
g.d=D.hV
for(x=new B.dh(t,t.r,t.e);x.q();){w=x.d
g.r=w.gp()
f=t.h(0,w)
for(w=new B.dh(f,f.r,f.e);w.q();){v=w.d
r=f.h(0,v)
r.toString
g.c=v*2
d.a4Z(C.Co,r,g)}}for(x=new B.dh(u,u.r,u.e);x.q();){w=x.d
g.r=w.gp()
f=u.h(0,w)
for(w=new B.dh(f,f.r,f.e);w.q();){v=w.d
r=f.h(0,v)
r.toString
g.c=v*2
d.a4Z(C.Co,r,g)}}},
eH(d){return this.b!==d.b||!this.c.j(0,d.c)},
XF(d){return d.c}}
A.J7.prototype={}
A.J8.prototype={}
A.J9.prototype={}
A.Rh.prototype={
aD(d,e){this.FR$=new B.B(0,0,0+e.a,0+e.b)},
a9s(d){var x,w,v,u={}
u.a=0
x=this.c.T0()
w=new A.ael(u,x)
w.$0()
if(d.$1(0)===C.kA)return!0
if(x===0)return!1
A:for(v=-x;;v-=x){w.$0()
switch(d.$1(v)){case C.kA:return!0
case C.kC:break A
case C.kB:break}}for(v=x;;v+=x){w.$0()
switch(d.$1(v)){case C.kA:return!0
case C.kC:return!1
case C.kB:break}}}}
A.v_.prototype={
J(){return"WorldWorkControl."+this.b}}
A.RO.prototype={}
A.RP.prototype={
vn(d){var x,w,v,u,t,s=this
D.b.a4(s.aFc$)
x=s.c
w=x.AH(x.gAf().O(0,d))
for(x=s.b,v=x.length-1,u=!1;v>=0;--v){t=x[v]
if(u)continue
u=s.aEF(t,w,d)}if(!u)return!1
return!0}}
var z=a.updateTypes(["v_(K)"])
A.aa2.prototype={
$1(d){var x=this,w=x.b.O(0,new B.f(d,0)),v=x.c,u=x.a.FR$
if(u==null)u=D.T
if(!u.fs(B.jx(w,v)))return C.kC
u=x.d
return Math.pow(u.a-w.a,2)+Math.pow(u.b-w.b,2)<=v*v?C.kA:C.kB},
$S:z+0}
A.aa3.prototype={
$1(d){var x,w,v,u,t,s,r=this,q={}
q.a=C.kC
x=r.b.O(0,new B.f(d,0))
w=new A.aa4(q,r.a,x)
v=r.c
if(w.$1(v)){u=r.d.d
t=r.e
if(t.h(0,u)==null)t.n(0,u,B.o(y.b,y.F))
s=t.h(0,u)
if(s.h(0,v)==null)s.n(0,v,B.b([],y.o))
u=t.h(0,u).h(0,v)
u.toString
J.d4(u,x)}u=r.d
t=u.e
if(t>0&&w.$1(r.f)){w=u.f
if(u.d.gng()===1){v=r.r
if(v.h(0,w)==null)v.n(0,w,B.o(y.b,y.F))
u=v.h(0,w)
t=r.f
if(u.h(0,t)==null)u.n(0,t,B.b([],y.o))
w=v.h(0,w).h(0,t)
w.toString
J.d4(w,x)}else{u=r.w
if(u.h(0,w)==null)u.n(0,w,B.o(y.b,y.h))
s=u.h(0,w)
if(s.h(0,t)==null)s.n(0,t,B.o(y.b,y.F))
s=u.h(0,w).h(0,t)
if(s.h(0,v)==null)s.n(0,v,B.b([],y.o))
w=u.h(0,w).h(0,t).h(0,v)
w.toString
J.d4(w,x)}}return q.a},
$S:z+0}
A.aa4.prototype={
$1(d){var x=this.b.FR$
if(x==null)x=D.T
if(x.fs(B.jx(this.c,d))){this.a.a=C.kB
return!0}return!1},
$S:245}
A.ael.prototype={
$0(){if(++this.a.a>30)throw B.h(B.j6("Infinite loop going beyond 30 for world width "+B.n(this.b)))},
$S:0};(function aliases(){var x=A.Rh.prototype
x.acf=x.aD})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.JR,[A.ane,A.v_])
v(A.C1,B.a6)
w(B.N,[A.J7,A.Rh,A.RO,A.RP])
v(A.wd,A.J7)
v(A.J8,B.CF)
v(A.J9,A.J8)
v(A.C2,A.J9)
w(B.j9,[A.aa2,A.aa3,A.aa4])
v(A.ael,B.rr)
x(A.J7,A.RO)
x(A.J8,A.RP)
x(A.J9,A.Rh)})()
B.aUR(b.typeUniverse,JSON.parse('{"C1":{"a6":[],"e":[]},"C2":{"RP":["1","wd<1>"],"ab":[]}}'))
B.aUQ(b.typeUniverse,JSON.parse('{"J7":1,"J8":1,"J9":1,"RO":1}'))
var y={n:B.aj("J"),o:B.aj("C<f>"),F:B.aj("P<f>"),h:B.aj("aJ<K,P<f>>"),u:B.aj("aJ<K,aJ<K,P<f>>>"),b:B.aj("K")};(function constants(){C.akF=new B.J(1,0,1,0,D.h)
C.Co=new A.ane(0,"points")
C.kA=new A.v_(0,"hit")
C.kB=new A.v_(1,"visible")
C.kC=new A.v_(2,"invisible")})()};
(a=>{a["y/b+TYuGWtRvTW1J1L4sW7KCt3g="]=a.current})($__dart_deferred_initializers__);