/* How each thing moves when it is pointed at. e: 0 at rest, 1 out. T: now, ms. o.t: when the pointer came.
   H.rx, H.ry, H.rz: turns about an axis, by an angle. H.set(o, {d,R,s}, {part:{R,at,d}}): d moves, R turns, s scales;
   a part turns about `at`, measured from the point the thing was modeled around. At e=0 everything is back exactly where it stood.
   O: the point each thing was modeled around, on the wall (build.py fills it in). The page keeps each part around the middle of its own foot (q.at); c is the way between the two. */
const H={rx:a=>[1,0,0,0,Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a)],ry:a=>[Math.cos(a),0,Math.sin(a),0,1,0,-Math.sin(a),0,Math.cos(a)],rz:a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0,0,0,1],
  mul:(A,B)=>[0,1,2].flatMap(i=>[0,1,2].map(j=>A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j])),app:(A,v)=>[0,1,2].map(i=>A[i*3]*v[0]+A[i*3+1]*v[1]+A[i*3+2]*v[2]),I:[1,0,0,0,1,0,0,0,1],
  ease:x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),
  /* how much larger things come out on a small screen: the page sets it, 1 on a big one. Big things grow less, things in drawers (a 1 after their point in O) not at all */
  zoom:1,
  O:{arkbeasts:[-1684, -108, 1655],barkdog:[-832, -108, 1654],birdbox:[520, -117, 428.8, 1],birdwoman:[2782, -108, 1654],cifra:[-840, -108, 2873],corememory:[1930, -108, 579.2, 1],corleck:[-2312, -112, 740],cubo:[-2068, -108, 741],curta:[-1270, -108, 741],d20:[-560, -108, 1654],drinkbird:[-1325, -108, 1349],foldlamp:[309, -108, 1349],fuddling:[3536, -105, 1824],grillo:[1745, -108, 3432],jackbox:[-1320, -118, 579.2, 1],jawcat:[139, -108, 1654],kaikado:[-1150, -108, 1349],kumanets:[2098, -108, 1654],lucuma:[-319, -112, 1044],marsdial:[705, -108, 1349],nagra:[-42, -108, 741],pigrattle:[742, -108, 1654],puzzlejug:[728, -108, 1044],ransmeier:[-618, -108, 741],sandglass:[-2021, -108, 1655],screwmodel:[1690, -108, 741],strandbeest:[-2800, -104, 740],taketombo:[-100, -117, 579.3, 1],toot:[-905, -105, 741],ultimate:[-700, -104, 579.2, 1],walkman:[3780, -108, 1654],warder:[-300, -108, 1654],wheelhorse:[2121, -108, 741],worshipper:[-3616, -108, 741]},
  set(o,{d=[0,0,0],R=H.I,s=1}={},parts={},put){const O=H.O[o.key];const Z=O?.[3]?1:Math.min(H.zoom,Math.max(1,400/Math.max(o.hi[0]-o.lo[0],o.hi[2]-o.lo[2])));if(Z>1){const e=Math.min(1,Math.max(0,o.e??0)),g=1+(Z-1)*e*e;d=[d[0]*g,d[1]*g-H.ease(2*e)*(Z-1)*((o.hi[1]-o.lo[1])*s/2+110),d[2]*g];s*=g}const one=(q,P)=>{let x=[0,0,0],Q=H.I;if(P){Q=P.R??H.I;const c=P.at??x;x=H.app(Q,c.map(v=>-v)).map((v,a)=>v+c[a]+(P.d?.[a]??0))}const c=O?q.at.map((v,a)=>v-O[a]):[0,0,0],M=H.mul(R,Q),r=H.app(M,c);put(q.items,...H.app(R,x).map((v,a)=>(v+r[a])*s+d[a]-c[a]),M,s)};one(o,parts['']);for(const n in o.parts)one(o.parts[n],parts[n])}}
const MOVES={}
/* two by two they waddle out in a line. The last pig keeps turning round to go home */
MOVES.arkbeasts=(o,e,T,put)=>{
 const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,u=t%4.4,back=H.ease((u-1.3)/.45)*H.ease((3.5-u)/.45),
 to={g1:[-24,52,-58,44],g2:[16,34,30,34],e1:[-18,8,-68,-8],e2:[17,-17,20,-14],p1:[-26,-42,-50,-58],p2:[22,-44,8,-58]},
 step=(k,i)=>{const[x,y,X,Y]=to[k],w=Math.sin(t*7+i*2.1),R=H.mul(H.rz(k=='p2'?-Math.PI*back*c:0),H.mul(H.ry(.09*w*c),H.rx(.1*Math.cos(t*7+i*2.1)*c)));return{R,at:[x,y,0],d:[(X-x+(k=='p2'?-9*back:0))*c,(Y-y)*c,(1+4.5*Math.abs(w))*c]}},P={};
 let i=0;for(const k in to)P[k]=step(k,i++);const{e1,...rest}=P;H.set(o,{d:[0,-150*e,8*c],s:1+.15*c},{'':e1,...rest},put)};MOVES.arkbeasts.live=1
/* the lever under the chest goes up and down and the dog barks: twice, then once more, jumping at each */
MOVES.barkdog=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000%2.6,one=a=>{const u=(t-a)/.42;return u>0&&u<1?Math.sin(Math.PI*u):0},b=c*(one(.3)+one(.78)+one(1.55)),s=1+.35*x,A=[86.76,0,0],Q=H.ry(.17*b),Z=H.rz(.5*c),k=H.app(Q,A.map(v=>-v)).map((v,i)=>v+A[i]),d=H.app(Z,k);
  H.set(o,{d:[d[0]*s-6*x,d[1]*s-95*x-10*b,d[2]*s+5*b],R:H.mul(Z,Q),s},{jaw:{R:H.ry(-.5*b),at:[-76.42, 0, 47.18]},lever:{R:H.ry(-.26*b),at:[-36.22, 0, 23.37]}},put)};MOVES.barkdog.live=1
/* the box climbs onto the drawer's edge and leans over it; the lid flies up, the bird jumps out, sings and flutters, is shut in, and peeks out once more */
MOVES.birdbox=(o,e,T,put)=>{const E=H.ease,x=Math.min(1.02,Math.max(0,e)),c=E((e-.6)/.4),t=Math.max(0,T-o.t)/1000-.4,r=E(t/.9)*c,v=E((r-.35)/.65),q=Math.max(0,t-.95)%7.6,s=1+1.3*r,R=H.rx(.36*v),
 out=E(q/.22)*(1-E((q-4.7)/.2)),peek=E((q-5.5)/.3)*(1-E((q-6.8)/.14)),f=c*c,k=f*(E((q-.08)/.28)*(1-E((q-4.55)/.22))+.62*E((q-5.6)/.3)*(1-E((q-6.6)/.2))),
 sg=f*E((q-.7)/.3)*(1-E((q-4.2)/.3)),z=q-.7,trill=sg*Math.max(0,Math.sin(z*17))*(.55+.45*Math.sin(z*2.6)),chirp=f*Math.max(0,Math.sin((q-6.1)*20))*(q>6.1&&q<6.415?1:0),op=Math.max(trill,chirp),
 yaw=(sg*(.55*Math.sin(z*1.75)+.35)+.3*f*peek*Math.sin((q-5.8)*5)),Y=H.rz(yaw),Z=[0,0,19.8*k],G=p=>H.app(Y,p).map((n,i)=>n+Z[i]-p[i]),on=(Q,p)=>({R:H.mul(Y,Q),at:p,d:G(p)}),
 B=[-9.06, 0.0, 27.06],fl=sg*E(Math.sin(z*2.6)*1.6+.35)*(.55+.5*Math.sin(z*21)),hd=[-5.28,0,25.65],hq=H.mul(H.rz(.35*sg*Math.sin(z*4.3)),H.ry(.3*op));
 const m=H.app(hq,B.map((n,i)=>n-hd[i])).map((n,i)=>n+hd[i]),bk=on(H.mul(hq,H.ry(-.62*op)),B),j=G(m);bk.d=H.app(Y,m).map((n,i)=>n+Z[i]-B[i]);
 H.set(o,{d:[0,-200*x-86*v,142*E(r/.62)],R,s},{lid:{R:H.rx(-f*(1.75*out+.72*peek+.05*out*Math.sin(q*30)*Math.exp(-q*5))),at:[0, 15.4, 33]},bird:on(H.I,[0,0,0]),tail:on(H.ry(.28*sg*Math.sin(z*17)),[6.16, 0.0, 19.49]),head:on(hq,hd),beak:bk,wl:on(H.rx(-1.25*fl),[0.0, -2.99, 25.12]),wr:on(H.rx(1.25*fl),[0.0, 2.99, 25.12])},put)};MOVES.birdbox.live=1
/* she rocks the child: a sway from side to side, and all four clay earrings swing after her; now and then the child is bounced up */
MOVES.birdwoman=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000,w=2*Math.PI*t/1.5,g=c*H.ease(t/.5),a=.075*Math.sin(w)*g,L=.42*Math.sin(w-1.1)*g,F=.3*Math.sin(w*2-.6)*g,b=Math.sin(Math.PI*H.ease((t%3-1.9)/.9))*c,E={};
  for(const [n,at] of Object.entries({"ul": [-20.5, 1, 197.5], "dl": [-19, 1, 184], "ur": [20.5, 1, 197.5], "dr": [19, 1, 184]})){const k=n[0]=='u'?.7:1;E[n]={R:H.mul(H.ry(L*k),H.rx(F*k)),at}}
  H.set(o,{d:[24*x,-110*x,3*x],R:H.mul(H.rz(.35*Math.sin(w/2)*g),H.ry(a)),s:1+.12*x},{...E,kid:{d:[0,-5*b,13*b],R:H.ry(-1.6*a),at:[0,-19,140]}},put)};MOVES.birdwoman.live=1
/* each card falls about the line through the middle, faster as it goes, with a small bounce; its back carries the lower half of the next number.
   Numbers on the side you cannot see wait inside the clock, so their outlines never show through.
   It is a minute to four; then four; then two past, and then time flutters back */
MOVES.cifra=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=(Math.max(0,T-o.t)/1000)%6.6,fall=u=>u<=0?0:u<1?u*u:u<1.35?1-.07*Math.sin((u-1)/.35*Math.PI):1,a=(t0,b)=>Math.PI*x*(fall((t-t0)/.42)-H.ease((t-b)/.3)),at=[0,-31,52],p={},card=(n,q,on=1)=>{const R=H.rx(q),A2=[0,at[1]+40,at[2]],out=[0,-40,0],g=n!='h'&&n!='m0';p[n]={R,at};p[n+'f']=g?{R,at:A2,d:on&&q<Math.PI/2?out:0}:{R,at,d:q<Math.PI/2?0:[0,40,0]};p[n+'b']={R,at:A2,d:q<Math.PI/2?0:out}},A=[.65,1.9,3.1].map((s,i)=>a(s,5.85-i*.2));card('h',a(.65,5.9));
 A.forEach((q,i)=>card('m'+i,q,!i||A[i-1]>.001));H.set(o,{d:[0,-125*e,4*e],s:1+.35*e,R:H.rz(.1*x)},p,put)};MOVES.cifra.live=1
/* the plane climbs out of the drawer and stands up; its rings count 3, 2, 1, GO, and it lifts off a little, comes back and counts again */
MOVES.corememory=(o,e,T,put)=>{const E=H.ease,t=Math.max(0,T-o.t)/1000,c=E((e-.6)/.4)*E((t-.4)/.9),v=E((c-.3)/.7),p=Math.max(0,t-1.4)%9.6,
  on=(a,b)=>E((p-a)/.14)*(1-E((p-b)/.14)),Z=(...L)=>[0,0,5.7*v*Math.max(...L)],
  go=E((p-4.5)/1.9);const up=go*go*(1-E((p-7)/1)),sh=E((p-4.2)/.3)*(1-E((p-6.2)/.5));
 H.set(o,{d:[.8*v*sh*Math.sin(t*41),-200*Math.min(e,1.02)-10*v,(213+75*up)*c],R:H.rx(1.5*v),s:1+.6*v},
  {a:{d:Z(on(.2,8.6))},t:{d:Z(on(.3,2.7),on(4,8.7))},m:{d:Z(on(.4,2.6))},r:{d:Z(on(.5,1.4),on(2.8,8.8))},l:{d:Z(on(1.6,2.6),on(4.1,8.9))},g:{d:Z(on(4.1,8.8))}},put)};MOVES.corememory.live=1
/* three faces: it comes forward and shows the next one, then the next */
MOVES.corleck=(o,e,T,put)=>{const t=Math.max(0,T-o.t)/1000,n=Math.floor(t/2.6),a=(n+H.ease((t-n*2.6)/1.1))*2*Math.PI/3;H.set(o,{d:[0,-90*e,0],R:H.rz(-a*Math.min(1,Math.max(0,e))),s:1+.06*e},{},put)};MOVES.corleck.live=1
/* comes forward on the cabinet, opens on its hinge, puts up its aerial and looks for a station; the two halves keep time */
MOVES.cubo=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,E=H.ease,u=E((x-.3)/.7),h=[0,67.7,0],beat=.035*x*E((t-2)/.8)*Math.sin(t*6.6),a=1.12*u+beat,up=x*E((t-.7)/.9),cz=[5.0,10,36],R=H.rz(a);
 const n=x*E((t-1)/.8)*(.62*Math.sin(t*1.25)+.3*Math.sin(t*2.9)),sw=c=>H.app(R,c.map((v,i)=>v-h[i])).map((v,i)=>v+h[i]-c[i]);
 H.set(o,{d:[62*e,-205*e,0]},{'':{R:H.rz(-a),at:h},r:{R,at:h},needle:{R:H.mul(R,H.rx(n)),at:cz,d:sw(cz)},ant:{R,at:h,d:[0,0,50*up]},ant2:{R,at:h,d:[0,0,100*up]}},put)};MOVES.cubo.live=1
/* sets pi on its eight sliders, turns the crank, lifts the carriage one place over, turns again, and clears itself */
MOVES.curta=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=(Math.max(0,T-o.t)/1000)%8,E=H.ease,p={},back=E((t-6.9)/.8);
 [3,1,4,1,5,9,2,6].forEach((n,i)=>p['s'+i]={d:[0,0,-3.6*n*x*(E((t-.3-i*.09)/.45)-back)]});
 const l=9*x*(E((t-2.75)/.25)-E((t-3.4)/.25)+E((t-5.9)/.25)-E((t-6.6)/.25)),w=-.35*x*(E((t-3)/.4)-E((t-6.15)/.45)),c=-2*Math.PI*x*(E((t-1.35)/1.25)+E((t-3.85)/1.0)+E((t-4.85)/1.0));
 p.car={R:H.rz(w),d:[0,0,l]};p.crank={R:H.rz(c),d:[0,0,l]};H.set(o,{d:[0,-150*e,4*e],s:1+.6*e,R:H.mul(H.rx(.2*x),H.rz(.12*x))},p,put)};MOVES.curta.live=1
/* thrown three times: each roll stays on the shelf and lands flat on another face, with a new letter to the front */
MOVES.d20=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000,s=1+.9*x,Z=15.248,W=[[0.9341724, 0.127322, -0.3333333, 4.1887902], [0.8506508, -0.4911235, -0.1875925, 2.5132741], [0.8506508, -0.4911235, -0.1875925, 5.0265482]],V=[[0.0, -11.534, -15.098], [-9.989, -5.767, 15.098], [9.989, 5.767, -15.098], [-0.0, 11.534, 15.098], [-16.162, -9.331, -3.564], [-0.0, 18.663, -3.564], [0.0, -18.663, 3.564], [16.162, 9.331, 3.564], [-9.989, 5.767, -15.098], [16.162, -9.331, -3.564], [-16.162, 9.331, 3.564], [9.989, -5.767, 15.098]];let R=H.I,h=0;
  W.forEach(([a,b,g,w],i)=>{const u=Math.min(1,Math.max(0,(t-i*2.1)/.95)),y=w*c*(1-(1-u)**2.2),C=Math.cos(y),S=Math.sin(y),K=1-C;h+=26*Math.sin(Math.PI*u)*(1-u*.6)*c;R=H.mul([C+a*a*K,a*b*K-g*S,a*g*K+b*S,a*b*K+g*S,C+b*b*K,b*g*K-a*S,a*g*K-b*S,b*g*K+a*S,C+g*g*K],R)});
  const low=.15-Math.min(...V.map(v=>H.app(R,v)[2])),k=H.app(R,[0,0,-Z]);H.set(o,{d:[k[0]*s,k[1]*s-115*x,(k[2]+low)*s+h],R,s},{},put)};MOVES.d20.live=1
/* it rocks, wider and wider, while the red liquid climbs its neck, level in the bulb however it leans; tips, dips its beak, takes a second sip, and is upright again as the liquid runs down */
MOVES.drinkbird=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),E=H.ease,L=7.6,t=Math.max(0,T-o.t)/1000%L,
 f=E(t/3.9)-E((t-4.9)/.9),dip=E((t-3.75)/.65)-E((t-5.35)/.7),grow=E(t/.5)*(.05+.3*Math.pow(Math.min(1,t/3.7),1.6))*(1-E((t-3.6)/.5)),after=t>5.7?.2*E((t-5.7)/.35)*Math.exp(-(t-5.7)*1.5)*(1-E((t-7)/.6)):0,
 sip=Math.exp(-(((t-4.95)/.13)**2)),a=c*(1.21*dip-.13*sip+grow*Math.sin(t*5.6)-after*Math.sin((t-5.7)*5.6)),R=H.ry(-a),P=[24, 0, 72],B=[24, 0, 24],Z=[24, 0, 21],
 drink=E((t-4.45)/.9),low=(t<2.5?1-E(t/2.5):drink)*c,
 on=(at,k)=>({R:H.mul(R,k),at,d:H.app(R,at.map((v,i)=>v-P[i])).map((v,i)=>v+P[i]-at[i])}),k=1-.3*f*c;
 H.set(o,{d:[0,-105*e,0],s:1+.32*e},{bird:{R,at:P},col:on(Z,[1,0,0,0,1,0,0,0,1+3.05*f*c]),pool:(q=>({...q,R:[k,0,0,0,k,0,0,0,k],d:q.d.map((v,i)=>i==2?v-(1-k)*14.3:v)}))(on(B,H.I)),water:{d:[0,0,0],R:[1,0,0,0,1,0,0,0,1-.13*low],at:[-49, 0, 4.1]}},put)};MOVES.drinkbird.live=1
/* the half lid swings over on its hinge, turns into a pan, and a small flame stands up in it */
MOVES.foldlamp=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,k=x*H.ease((t-.25)/1.1),s=1+.35*x,R=H.rz(-.3*x),d=[-34*x,-115*e,4*x],{fire,core,...P}=o.parts;
H.set({...o,parts:P},{d,R,s},{lid:{R:H.ry(Math.PI*k),at:[7,0,62.5]}},put);
const on=H.ease((t-1.45)/.5)*H.ease((x-.7)/.3),off=1-H.ease(x/.25),z=Math.max(.01,off+(1-off)*on*(1.3+.05*Math.sin(t*4.1)+.03*Math.sin(t*6.7))),m=H.ease((x-.25)/.3),w=.07*Math.sin(t*2.3)*m;
[[fire,[-27,0,14],[41,0,95]],[core,[-27,-3.2,15],[41,-4.2,96.5]]].forEach(([p,c,u])=>{const q=H.app(R,c.map((v,i)=>v+(u[i]-v)*m)),Q=H.mul(R,H.ry(w)),b=H.app(Q,c);put(p.items,...q.map((v,i)=>v*s+d[i]-s*z*b[i]),Q,s*z)})};MOVES.foldlamp.live=1
/* it leans over to show three full cups; one long sip and all three sink together, then it shows its braided handles */
MOVES.fuddling=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,p=t%7.5,sip=H.ease((p-1)/1.8)*(1-H.ease((p-6.4)/.9)),turn=H.ease((p-3.2)/2.6)*Math.PI*2/3,y=H.ease((x-.5)/.5),a=.66*y*(1-.55*H.ease((p-3)/.7)*(1-H.ease((p-6)/.7)));
const R=H.mul(H.rx(a),H.rz(turn*y));H.set(o,{d:[0,-188*e,3*x],R,s:1+.3*y},{wine:{d:[0,0,-25*sip*x]}},put)};MOVES.fuddling.live=1
/* chirps and hops like the cricket it is named for, then springs open, stands up and dials a number */
MOVES.grillo=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=(Math.max(0,T-o.t)/1000)%8.4,E=H.ease,v=x*(E((t-2.1)/.5)-E((t-7.1)/.5)),u=x*(E((t-1.75)/.6)-E((t-7.45)/.7)),f=x*(E((t-2.25)/.5)-E((t-6.95)/.5)),g=k=>k>0&&k<1?Math.sin(k*Math.PI):0,
 ring=x*(g((t-.35)/.5)+g((t-1.05)/.5)),hop=x*(13*g((t-.6)/.2)+20*g((t-1.4)/.36)),tr=Math.sin(t*62)*ring;
 const n=(s,k)=>H.ease((t-s)/(k*.17))-H.ease((t-s-k*.17)/(k*.26)),dial=x*(2.6*n(2.9,3)+1.6*n(4.4,2)+3.4*n(5.4,3.4)),A=H.mul,
 R=A(H.rz(.22*u+.03*tr),A(H.rx(-.24*u),A(H.rz(-Math.PI/2*u),A(H.ry(-1.5*u),H.rx(.025*tr))))),s=1+.25*e;
 H.set(o,{d:[22*e-84*u,(-182-36*v)*e,82*s*u+hop+30*Math.sin(Math.PI*u)],R,s},{flap:{R:H.ry(1.95*f),at:[-81,0,14]},dial:{R:H.rz(dial),at:[-14,0,0]}},put)};MOVES.grillo.live=1
/* the box comes up and stands still, something knocks inside, then the lid bursts: she shoots up, sways on her spring and settles. Then, slowly, only her head turns */
MOVES.jackbox=(o,e,T,put)=>{const E=H.ease,x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,c=E((x-.8)/.18)*E((t-.35)/.5),g=E((c-.35)/.65),k=E((t-.95)/.08)*E((1.5-t)/.08)*Math.abs(Math.sin((t-.95)*17)),q=Math.max(0,t-1.55),
  up=q>0?1-Math.exp(-3.4*q)*Math.cos(13*q):0,u=g*Math.min(1.4,up),L=E((c-.05)/.4)*(q>0?1.8*(1-Math.exp(-7*q)*Math.cos(16*q)):0)+.07*k*c,
  w=g*(Math.exp(-.75*q)*Math.sin(5.6*q)*E(q/.3)*24+2.2*Math.sin(1.7*q)*E(q/3)),z=100*u,b=w*.021,F=H.mul(H.ry(b),H.rx(-.09*Math.sin(4.3*q)*Math.exp(-.8*q)*g)),f=[0,0,5],
  r=q%7,n=g*E((q-2.6)/.6)*(.62*(E((r-2.8)/1.3)-E((r-4.6)/.16))-.5*(E((r-5.4)/.9)-E((r-6.7)/.2))),
  on=(p,Q)=>{const v=H.app(F,p.map((a,i)=>a-f[i]));return{R:H.mul(F,Q),at:p,d:[v[0]+f[0]-p[0]+w,v[1]+f[1]-p[1],v[2]+f[2]-p[2]+z]}},
  a=g*Math.min(1.25,up)*(1.75+.3*Math.exp(-.7*q)*Math.sin(9*q)),P={lid:{R:H.rx(-L),at:[0,38,80.2]},fig:on(f,H.I),head:on([0,0,40],H.mul(H.rz(n),H.ry(.25*n))),al:on([-13,0,32],H.ry(a)),ar:on([13,0,32],H.ry(-a*.86))};
 for(let i=0;i<6;i++){const h=(i+.5)/6,z0=4.4+1.9*i,s=Math.asin(Math.min(.9,z/6/30.4));P['c'+i]={R:H.ry((i%2?-1:1)*s+b*h*h),at:[0,0,z0],d:[w*h*h,0,(z+5)*h*Math.min(1,z/20)+(4.4-z0)*Math.min(1,z/20)]}}
 H.set(o,{d:[0,-200*Math.min(e,1.02)-28*c,(113+3*k)*c],s:1+.55*c},P,put)};MOVES.jackbox.live=1
/* it turns to look at you, yawns very slowly, then snaps shut, twice for good measure */
MOVES.jawcat=(o,e,T,put)=>{
 const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000%4.2,y=t<.4?0:t<1.9?H.ease((t-.4)/1.4):t<2.05?1-H.ease((t-1.9)/.15):t<2.5?0:t<2.95?.55*Math.sin((t-2.5)/.45*Math.PI):0;
H.set(o,{d:[4*c,-185*e,(8+5*y)*c],R:H.mul(H.rz(-.55*H.ease((c-.35)/.6)),H.ry(-.1*y*c)),s:1+.4*c},{jaw:{R:H.ry(.62*y*c),at:[39,0,35]},cord:{d:[-1.5*y*c,0,-4.2*y*c]}},put)};MOVES.jawcat.live=1
/* the lid lifts quickly and sinks back slowly, on the air inside */
MOVES.kaikado=(o,e,T,put)=>{const t=Math.max(0,T-o.t)/1000%6.5,up=t<.5?H.ease(t/.5):t<.9?1:Math.max(0,1-(t-.9)/4.2);H.set(o,{d:[0,-55*e,0]},{lid:{d:[0,0,62*up*Math.min(1,Math.max(0,e))]}},put)};MOVES.kaikado.live=1
/* hung on an arm through its ring: it swings, and each swing pours a few drops */
MOVES.kumanets=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,g=t*1.75,sw=Math.sin(g),a=-x*H.ease((x-.45)/.5)*(.3+.42*sw)*H.ease(t/.6),R=H.ry(a),c=[0,0,139],d=H.app(R,c.map(v=>-v)).map((v,i)=>v+c[i]+[0,-125*e,4*x][i]),{w0,w1,w2,...P}=o.parts;
H.set({...o,parts:P},{d,R,s:1},{},put);
const C=[[-58,0,120],[-58,0,140],[-50,0,170]],on=H.ease((x-.7)/.3),off=1-H.ease(x/.25),m=H.ease((x-.25)/.3),A=-.72,tip=[-94,0,248],h=H.app(H.ry(A),tip.map((v,i)=>v-c[i])).map((v,i)=>v+c[i]+[0,-125*e,4*x][i]);
[w0,w1,w2].forEach((w,i)=>{const p=((g-Math.PI*.42-i*.42)/(2*Math.PI)%1+1)%1,u=p/.36,live=t>.7&&u<1?H.ease(u/.12)*H.ease((1-u)/.2):0,z=Math.max(.01,off+(1-off)*on*live),q=[h[0]-14*u,h[1],h[2]-4-150*Math.min(1,u)**2],r=H.app(R,C[i]).map((v,n)=>v+d[n]);put(w.items,...q.map((v,n)=>r[n]+(v-r[n])*m-z*C[i][n]),H.I,z)})};MOVES.kumanets.live=1
/* it rocks: the water runs from one fruit to the other, the air goes out through the bird, and the bird sings */
MOVES.lucuma=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,g=t*2.1,f=.7330,Z=H.rz(f*x*.8),a=.34*x*H.ease((x-.4)/.5)*Math.sin(g)*H.ease(t/.5),c=Math.cos(f),n=Math.sin(f),A=H.mul(H.rz(-f),H.mul(H.ry(a),H.rz(f))),R=H.mul(Z,A),s=1+.2*x,lift=60*Math.sin(Math.abs(a)),d=[0,-120*e,lift*s+3*x],{n0,n1,...P}=o.parts;
H.set({...o,parts:P},{d,R,s},{},put);
const off=1-H.ease(x/.25),m=H.ease((x-.25)/.3),on=H.ease((x-.7)/.3),B=H.app(R,[62*c,-62*n,138]).map((v,i)=>v*s+d[i]);
[[n0,-46],[n1,38]].forEach(([p,X],i)=>{const C=[X*c,-X*n,26],w=(((g-.5)/(2*Math.PI)-i*.36)%1+1)%1,u=w/.62,l=t>.35&&u<1?H.ease(u/.15)*H.ease((1-u)/.3):0,z=Math.max(.01,off+(1-off)*on*l*1.15),y=Math.min(1,u),q=[B[0]+4+(i?30:8)*y,B[1]-8,B[2]+4+(i?24:50)*y],r=H.app(R,C).map((v,k)=>v*s+d[k]),Q=H.mul(H.rz(f*m),H.ry(.22*Math.sin(t*3+i)*m)),b=H.app(Q,C);put(p.items,...q.map((v,k)=>r[k]+(v-r[k])*m-z*b[k]),Q,z)})};MOVES.lucuma.live=1
/* it tips up to be read, and a day on Mars goes by: the shadow comes up long in the west, shortens to noon, stretches away east and thins out at dusk */
MOVES.marsdial=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),E=H.ease,L=6.2,t=Math.max(0,T-o.t)/1000,u=Math.max(0,t-.5)%L/L,g=c*E(t/.5),
 day=Math.min(1,u/.88),ang=Math.PI*(1.06-1.12*day),w=E(u/.08)*(1-E((u-.8)/.1)),len=.62+.5*Math.pow(Math.abs(2*day-1),1.7),
 A=1.08210,b=A+(ang-A)*g,wd=1+(Math.max(.012,w)-1)*g,ln=1+(len-1)*g,m=H.mul(H.rz(b),H.mul([ln,0,0,0,wd,0,0,0,1],H.rz(-A)));
 H.set(o,{d:[0,-125*x,50*(1+.5*x)*Math.sin(.98*c)],R:H.rx(.98*c),s:1+.5*x},{shadow:{R:m,at:[0,0,9.02]}},put)};MOVES.marsdial.live=1
/* the reels run; then it remembers the Moon and loses its weight */
MOVES.nagra=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,g=x*H.ease((t-1.6)/2.2);
 const q=x*t*1.5;H.set(o,{d:[6*g*Math.sin(t*.5),-196*e,g*(30+16*Math.sin(t*.9))],s:1+.35*e,R:H.mul(H.rz(.16*g*Math.sin(t*.62)),H.mul(H.rx(-.16*g*Math.sin(t*.8)),H.ry(.2*g*Math.sin(t*.55))))},{l:{R:H.ry(q),at:[-38.4,0,65]},r:{R:H.ry(q*1.2),at:[38.4,0,65]}},put)};MOVES.nagra.live=1
/* three good shakes, then it holds still and listens: the pebble inside is late and goes on knocking */
MOVES.pigrattle=(o,e,T,put)=>{
 const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000%3.4,w=t<1.15?Math.sin(Math.PI*t/1.15):0,a=w*Math.sin(t/1.15*Math.PI*6),q=t-1.4;let k=0;for(const[p,g]of[[0,1],[.3,.75],[.55,.5],[.74,.3],[.88,.18]]){const v=q-p;if(v>0&&v<.16)k+=g*Math.sin(v/.16*Math.PI)*(p==.3||p==.74?-1:1)}
const l=t>1.3&&t<3.2?H.ease((t-1.3)/.3)*H.ease((3.2-t)/.3):0;
H.set(o,{d:[(22*a+3.2*k)*c,-110*e,(14+12*Math.abs(a)+2*Math.abs(k))*c],R:H.mul(H.rz(c*(-.2+.1*l)),H.ry(c*(.3*a+.09*k-.12*l))),s:1+.45*c},{},put)};MOVES.pigrattle.live=1
/* it tips to pour from its nozzle, and the drink leaves by the pierced neck instead */
MOVES.puzzlejug=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,k=H.ease(t/1.1)*(.93+.07*Math.cos(t*1.5)),a=x*k,R=H.mul(H.ry(.98*a),H.rx(.2*a)),c=[0,0,80],d=H.app(R,c.map(v=>-v)).map((v,i)=>v+c[i]+[2*a,-200*e,34*a][i]),s=1;
const{w0,w1,w2,w3,...P}=o.parts;H.set({...o,parts:P},{d,R,s},{},put);
const hole=[[33,-29,122],[14,-42,136],[38,-18,140],[30,-32,133],[17,-41,121]],C=[[0,0,60],[9,0,60],[-9,0,60],[0,9,60],[0,-9,60]],on=H.ease((e-.7)/.25)*H.ease((t-.75)/.3),off=1-H.ease(e/.25);
[w0,w1,w2,w3].forEach((w,i)=>{const u=(t*1.15+i*.25+(i%2)*.07)%1,h=H.app(R,hole[i]).map((v,n)=>v+d[n]),q=[h[0]+12*u,h[1]-16*u-3,h[2]-150*u*u-2],z=Math.max(.01,off+(1-off)*on*H.ease(u/.12)*H.ease((1-u)/.18)),m=H.ease((e-.25)/.3),r=H.app(R,C[i]).map((v,n)=>v+d[n]);put(w.items,...q.map((v,n)=>r[n]+(v-r[n])*m-z*C[i][n]),H.I,z)})};MOVES.puzzlejug.live=1
/* it pours, then stands up straight and lifts its lid like a hat */
MOVES.ransmeier=(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,p=t%6,k=x*H.ease(p/.9)*(1-H.ease((p-2.7)/.8)),hat=x*H.ease((p-3.6)/.45)*(1-H.ease((p-4.7)/.55)),R=H.ry(-.72*k),c=[0,0,75],d=H.app(R,c.map(v=>-v)).map((v,i)=>v+c[i]+[26*k,-125*e,30*k][i]),{w0,w1,w2,w3,w4,...P}=o.parts;
H.set({...o,parts:P},{d,R,s:1},{lid:{at:[30,0,136],R:H.ry(.42*hat),d:[6*hat,0,38*hat]}},put);
const C=[[-20,0,40],[-5,0,40],[10,0,40],[25,0,40],[2,12,60]],off=1-H.ease(x/.25),m=H.ease((x-.25)/.3),on=H.ease((x-.7)/.3)*H.ease((k-.8)/.18),h=H.app(R,[-128,0,130]).map((v,i)=>v+d[i]);
[w0,w1,w2,w3,w4].forEach((w,i)=>{const u=(t*1.9+i*.2)%1,z=Math.max(.01,off+(1-off)*on*H.ease(u/.12)*H.ease((1-u)/.16)),q=[h[0]-14*u,h[1],h[2]-3-75*u-45*u*u],r=H.app(R,C[i]).map((v,n)=>v+d[n]);put(w.items,...q.map((v,n)=>r[n]+(v-r[n])*m-z*C[i][n]),H.I,z)})};MOVES.ransmeier.live=1
/* It turns over and the sand runs through, then it turns back: half an hour in four seconds. One heap shrinks toward the neck, the other
   grows from the floor, and their volumes always add up to one. The second heap and the falling thread hide inside the first at rest. */
MOVES.sandglass=(o,e,T,put_)=>{/* the page turns each part about the middle of its own foot, not about the point it was modeled around: this puts that right */
 const A=[-2021, -108, 1655],put=(L,x,y,z,R=H.I,s=1)=>{for(const q of L){const g=[q.x-A[0],q.y-A[1],(q.i?q.i.z0:q.z0)-A[2]],h=H.app(R,g);put_([q],x+h[0]*s-g[0],y+h[1]*s-g[1],z+h[2]*s-g[2],R,s)}};
 const c=Math.min(1,Math.max(0,e)),L=6.4,t=Math.max(0,T-o.t)/1000,n=Math.floor(t/L),u=t-n*L,odd=n%2,f=H.ease((u-.4)/1.1),r=Math.min(1,Math.max(0,(u-1.6)/4.4)),
 th=Math.PI*(odd?1-f:f)*c,ga=odd?r:1-r,a=1-(1-ga)*c,b=(1-ga)*c,C=[0,0,80],end=[0,0,13.4],mix=(p,q,k)=>p.map((v,i)=>v+(q[i]-v)*k),S=(R,k)=>R.map(v=>v*k),q3=v=>Math.cbrt(Math.max(1e-6,v)),
 fl=odd?f:1-f,G=H.ry(Math.PI),far=b>.0004;
 const run=r>0&&r<1&&c>.05,flip=odd?!(r>0):r>0;
 const D=[0,-170*e,14*c+16*Math.sin(Math.PI*f)*c],s=1+.12*c,W=H.ry(th),one=(q,R,at,to)=>{const x=H.app(R,at.map(v=>-v)).map((v,i)=>v+to[i]-C[i]),y=H.app(W,x).map((v,i)=>v+C[i]);put(q.items,...y.map((v,i)=>v*s+D[i]),H.mul(W,R),s)};
 one(o,H.I,C,C);
 const pa=mix(C,end,fl);one(o.parts.a,S(H.I,a>.99999?1:q3(a)),pa,pa);
 const pb=mix(C,end,1-fl);far?one(o.parts.b,S(G,q3(b)),pb,H.app(G,pb.map((v,i)=>v-C[i])).map((v,i)=>v+C[i])):one(o.parts.b,H.I,C,C);
 const w=run?c:1;flip&&far?one(o.parts.st,S(G,w),C,C):one(o.parts.st,H.I,C,C)};MOVES.sandglass.live=1
/* it lies back to the slope such a pump works at (there is a shelf just above its head, so the foot stays down), and the crank goes round: the thread climbs and climbs and never arrives */
MOVES.screwmodel=(o,e,T,put)=>{
 const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,g=t<.6?t*t/1.2:t-.3;const q=.9*H.ease((c-.3)/(1-.3));H.set(o,{d:[-40*Math.sin(q),-240*e,43.5*Math.sin(q)+.6*c],R:H.ry(q)},{screw:{R:H.rz(((g*2.6+Math.PI)%(2*Math.PI)-Math.PI)*c),at:[0,-1,0]}},put)};MOVES.screwmodel.live=1
/* Theo Jansen's linkage, solved from his eleven lengths: turn the crank and every joint follows; the body goes just as far as the foot on the ground pushes it, so no foot slips. It goes for a walk over the keyboard */
MOVES.strandbeest=(()=>{const S=0.8,t0=0.9,Z0=74.6285,m=15,ci=(A,r,B,q,s)=>{const x=B[0]-A[0],y=B[1]-A[1],D=Math.hypot(x,y),u=(r*r-q*q+D*D)/2/D,w=s*Math.sqrt(r*r-u*u);return[A[0]+(u*x-w*y)/D,A[1]+(u*y+w*x)/D]},
 leg=(h,s)=>{const P=[s*m*Math.cos(h),m*Math.sin(h)],B=[-38,-7.8],T=ci(P,50,B,41.5,-1),W=ci(B,40.1,T,55.8,1),C=ci(P,61.9,B,39.3,1),K=ci(W,39.4,C,36.7,-1),F=ci(K,65.7,C,49,-1),q={P,B,T,W,C,K,F};for(const n in q)q[n]=[s*q[n][0]*S,q[n][1]*S];return q},
 four=h=>[0,1].flatMap(p=>[1,-1].map(s=>leg(h+p*Math.PI,s))),low=L=>L.reduce((i,q,n)=>q.F[1]<L[i].F[1]?n:i,0),N=360,X=[0];
 for(let n=0;n<N;n++){const A=four(t0+n*2*Math.PI/N),B=four(t0+(n+1)*2*Math.PI/N),i=low(A);X.push(X[n]-(B[i].F[0]-A[i].F[0]))}
 const go=f=>{const n=Math.floor(f),r=(f-n)*N,i=Math.min(N-1,Math.floor(r));return n*X[N]+X[i]+(X[i+1]-X[i])*(r-i)},rest=four(t0),z0=rest[low(rest)].F[1],ang=(A,B)=>Math.atan2(B[1]-A[1],B[0]-A[0]),
 link=(a,b,A,B)=>({R:H.ry(ang(a,b)-ang(A,B)),at:[a[0],0,a[1]+Z0],d:[A[0]-a[0],0,A[1]-a[1]]});
 return(o,e,T,put)=>{const x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,f=x*.85*Math.asin(.97*Math.sin(t*.72))/Math.asin(.97),h=t0+f*2*Math.PI,L=four(h),p={};
  ['l0','r0','l1','r1'].forEach((n,i)=>{const a=rest[i],b=L[i];p['u'+n]=link(a.B,a.T,b.B,b.T);p['g'+n]=link(a.K,a.C,b.K,b.C);p['f'+n]=link(a.W,a.K,b.W,b.K);p['c'+n]=link(a.B,a.C,b.B,b.C);p['j'+n]=link(a.P,a.T,b.P,b.T);p['k'+n]=link(a.P,a.C,b.P,b.C)});
  p.crank={R:H.ry(t0-h),at:[0,0,Z0]};p.fan={R:H.ry(-(h-t0)*1.6),at:[0,0,Z0+52]};
  H.set(o,{d:[go(f)-40*e,-206*e,z0-L[low(L)].F[1]+24*x+26*Math.sin(Math.PI*x)]},p,put)}})();MOVES.strandbeest.live=1
/* sits up in its drawer and leans on the front; the cord is pulled, the propeller flies off, wanders in front of the shelves and drops back into its handle */
MOVES.taketombo=(o,e,T,put)=>{const E=H.ease,x=Math.min(1.02,Math.max(0,e)),c=E((e-.6)/.4),t=Math.max(0,T-o.t)/1000-.4,u=E(t/.9)*c,v=E((u-.36)/.42),q=Math.max(0,t-1)%8.6,s=1+.35*E((u-.5)/.5),B=H.ry(Math.PI/2),b=H.ry(-Math.PI/2),O=[-133.5,0,43.2],
 up=p=>({R:H.mul(H.mul(B,p.R??H.I),b),at:H.app(B,p.at??[0,0,0]).map((a,i)=>a+O[i]),d:H.app(B,p.d??[0,0,0])}),
 a=Math.PI/2*u,R=H.mul(H.rx(.19*v),H.ry(-a)),k=H.app(R,O),P=[O[0]*(1-u),-200*x-40*v,s*O[2]*Math.cos(a)+(9*v+4)*Math.sin(a)];
 /* turning: 26 whole turns of a third twice over, from still to still, never more than 15 degrees in a frame */
 const W=15.23,ph=(q<.35?0:q<.75?W*(q-.35)**2/.8:q<7.2?W*(q-.55):q<8.2?W*(7.15-(8.2-q)**2/2):W*7.15),third=2*Math.PI/3,spin=((ph+third/2)%third-third/2)*c,
 L=E((q-.55)/1.3)*(1-E((q-5.8)/1.5))*E((c-.35)/.65),K=E((L-.55)/.45),w=q-1.2,dx=95*Math.sin(w*1.5)*K,tl=.2*Math.cos(w*1.5)*K,hub=[0,0,241],
 pl=E((q-.3)/.28)*(1-E((q-1.6)/2.2))*c,D=[92*pl*Math.sin(1.72*pl),0,-92*pl*Math.cos(1.72*pl)],pr=H.ry(-1.72*pl),A=[0,-17.4,104],cord=f=>up({R:pr,at:A,d:D.map(n=>n*f)});
 H.set(o,{d:P.map((n,i)=>n-s*k[i]),R,s},{fly:up({R:H.mul(H.mul(H.ry(tl),H.rx(.1*Math.sin(w*2.1)*K)),H.rz(spin)),at:hub,d:[dx,-26*K,145*L+15*Math.sin(w*3)*K]}),pull:cord(1),c1:cord(.67),c2:cord(.34),c3:cord(0)},put)};MOVES.taketombo.live=1
/* comes off the shelf, then twists open at its swivel into an S */
MOVES.toot=(o,e,T,put)=>{const x=Math.max(0,e);H.set(o,{d:[60*x,-175*x,34*x],R:H.rz(-.35*x)},{top:{R:H.rz(-Math.PI*.94*H.ease((x-.35)/.65)),at:[-49,0,76]}},put)};MOVES.toot.live=1
/* the box comes up out of the drawer; its switch goes on, the lid lifts, a hand reaches over, puts it off and goes home. Every second time it is quicker, and wags a finger first */
MOVES.ultimate=(o,e,T,put)=>{const E=H.ease,x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,c=E((x-.87)/.11)*E((t-.35)/.6),m=E((c-.8)/.2),g=E((c-.35)/.65),L=E((c-.1)/.5),p=Math.max(0,t-1.1)%8.6,
  K=(...k)=>{let i=0;while(i<k.length-2&&p>=k[i+2])i+=2;return i+2<k.length?k[i+1]+(k[i+3]-k[i+1])*E((p-k[i])/(k[i+2]-k[i])):k[i+1]},
  on=K(.2,0,.3,1,2.55,1,2.7,0,4.8,0,4.9,1,5.8,1,5.92,0),lid=K(.7,0,1.5,1,3.45,1,3.65,0,5,0,5.25,1,7.95,1,8.1,0),
  h=K(1.15,0,1.75,1,1.95,1,2.4,2,2.7,3,2.85,3,3.05,2,3.25,1,3.55,0,5.1,0,5.4,1,5.7,2,5.92,3,6,3,6.35,1,7.55,1,7.95,0)*g,
  wag=K(6.3,0,6.4,1,7.4,1,7.55,0)*Math.sin((p-6.35)*11)*.42*g,P=[[56,32,0,0],[12,22,-1.42,-1.6],[-20,42,-.96,.62],[-22,34,-.96,1.12]],i=Math.min(2,Math.floor(h)),q=P[i].map((v,k)=>v+(P[i+1][k]-v)*(h-i)),
  A=H.rx(q[2]),B=H.mul(H.ry(wag),H.rx(q[3])),l=H.app(A,[0,-64,0]);
 H.set(o,{d:[.5*on*c*Math.sin(t*50),-200*Math.min(e,1.02)-20*m,117*c],s:1+.2*m},{lid:{R:H.rx(-1.42*lid*L-.02*on*L*(1-lid)*(1+Math.sin(t*50))),at:[0,70,62.3]},lever:{R:H.rx(-1.15*on*c),at:[0, -73.0, 43]},arm:{R:A,at:[0,56,32],d:[0,q[0]-56,q[1]-32]},hand:{R:B,at:[0,-8,32],d:[0,q[0]+l[1]+8,q[1]+l[2]-32]}},put)};MOVES.ultimate.live=1
/* it puts its headphones on, opens, shows the tape and shuts; the reels turn and it bobs to its own beat. Now and then the orange button goes down: the tape runs on but the music ducks, the headphones come up, it listens, and off it goes again */
MOVES.walkman=(o,e,T,put)=>{const E=H.ease,x=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,u=E((x-.2)/.8),
  p=t<3.4?0:(t-3.4)%8.4,ask=E((p-5.2)/.3)*(1-E((p-7.7)/.4)),first=E((t-.6)/.18)*(1-E((t-1)/.25)),press=Math.max(first,E((p-5)/.16)*(1-E((p-7.6)/.2))),
  op=E((t-1)/.5)*(1-E((t-2.7)/.35)),mu=x*E((t-3.3)/.5)*(1-ask),w=t*5.6,b=Math.abs(Math.sin(w)),sw=Math.sin(w),lag=Math.abs(Math.sin(w-.55)),
  on=u*E(t/.6),c=[0,-17*u*op,0],g=x*(Math.max(0,t-3.2)*2.4%(Math.PI/3)),hp=40*on+46*u*ask+4*mu*(lag-.3)+10*u*op;
 H.set(o,{d:[0,-165*e,7*mu*b],s:1+.35*u,R:H.mul(H.rz(.2*u*op),H.mul(H.ry(.055*mu*sw),H.rx(.07*mu*(b-.4)-.1*u*ask)))},
  {door:{R:H.rz(-1.5*u*op),at:[-43.5,-15,0]},btn:{d:[0,0,-3.4*u*press]},cass:{d:c},r1:{R:H.ry(g),at:[-14.5,0,34],d:c},r2:{R:H.ry(g),at:[-14.5,0,76],d:c},
   hp:{R:H.ry(-.03*mu*Math.sin(w-.7)+.1*u*ask),at:[0,0,60],d:[0,0,hp]}},put)};MOVES.walkman.live=1
/* he gnaws: the head goes back, the teeth come down on the edge of the shield, three times; then he worries it like a dog, eyes rolling */
MOVES.warder=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000%4,w=t<1.95?Math.sin(Math.PI*((t%.65)/.65))**2:0,v=t>2.1&&t<3.5?Math.sin((t-2.1)/1.4*Math.PI)*Math.sin((t-2.1)*13):0,Q=H.mul(H.rz(.3*v*c),H.rx(-.3*w*c)),S=H.mul(H.rz(.16*v*c),H.ry(.1*v*c)),a=t*4.2,
  D=[1.1*Math.sin(a)*c,0,.9*Math.cos(a)*c];
  H.set(o,{d:[0,-105*x,0],R:H.rz(.12*v*c),s:1+.75*x},{head:{R:Q,at:[0, 2, 57]},eyes:{R:Q,at:[0, 2, 57],d:H.app(Q,D)},shield:{R:S,at:[0, -14, 30],d:[0,-1.2*w*c,.9*w*c]}},put)};MOVES.warder.live=1
/* rolls out turning toward you, back and forth on its wheels as if on a string, then rears up with the front wheels spinning */
MOVES.wheelhorse=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000,f=t%4.4,r=f<2.6?24*c*Math.sin(f/2.6*2*Math.PI):0,h=Math.min(1,Math.max(0,(f-2.6)/1.6)),q=.42*c*H.ease(Math.min(1,h*2.6))*(1-H.ease((h-.62)/.38)),B=[-49.479,0,24.4],s=1+.06*c,
  Q=H.ry(-q),k=H.app(Q,B.map(v=>-v)).map((v,i)=>v+B[i]),Z=H.rz(-.45*c),d=H.app(Z,[k[0]*s+r,k[1]*s,k[2]*s]),spin=4*Math.PI*H.ease(h)*c;H.set(o,{d:[d[0]-4*c,d[1]-135*x,d[2]],R:H.mul(Z,Q),s},{rear:{R:H.ry(r/24.4/s+q),at:B},fore:{R:H.ry(r/24.4/s+spin),at:[41.272,0,24.4]}},put)};MOVES.wheelhorse.live=1
/* stone still, only his eyes slide to one side and to the other; then he leans his head back and looks up at you */
MOVES.worshipper=(o,e,T,put)=>{const x=Math.max(0,e),c=Math.min(1,x),t=Math.max(0,T-o.t)/1000%7,E=H.ease,g=(a,b)=>E((t-a)/.22)-E((t-b)/.22),u=c*(E((t-2.6)/1.1)-E((t-6)/.8)),h=c*(E((t-1.5)/.7)-E((t-2.5)/.7)),Q=H.mul(H.rz(-.3*h),H.rx(-.5*u)),
  dx=c*(-2.9*g(.45,1.35)+2.9*g(1.35,2.5)),dz=c*(1.7*g(2.7,6.1));
  H.set(o,{d:[0,-120*x,0],s:1+.06*x},{head:{R:Q,at:[0, 4, 238]},eyes:{R:Q,at:[0, 4, 238],d:H.app(Q,[dx,0,dz])}},put)};MOVES.worshipper.live=1
/* ---- covers, from fill/flat ---- */
/* Covers on the display shelves, made of paper layers. Goes at the end of moves.js: uses its H and MOVES. e, T, o.t as there. */
Object.assign(H.O,{"cover:colorproblems":[-877.0, -122.76, 1862.52],"cover:computerlib":[-241.60000000000002, -123.62, 1862.75],"cover:domebook":[-2294.8, -122.76, 1862.52],"cover:elaenia":[-2003.0, -117.25, 1861.05],"paper:flightplan":[-1905, -398, 740.7],"cover:plantasia":[-1439.8, -117.25, 1861.05],"print:desordres":[1503, -68, 844.8881904510251],"print:underground":[1722, -68, 1351.67055236082],"cover:radicalsoftware":[27.599999999999994, -122.76, 1862.52],"cover:smalltalk":[-1156.6, -122.76, 1862.52],"turntable#147":[1144.2, -162.0, 942.75],"cover:wave":[-594.2, -117.25, 1861.05]})
H.flat=(o,{d=[0,0,0],R=H.I,s=1,up=0},parts,put)=>{const a=.2617994,L=H.rx(-a),B=H.rx(a),P={};for(const n in parts){const p=parts[n];if(p)P[n]={R:p.R?H.mul(L,H.mul(p.R,B)):H.I,at:H.app(L,p.at??[0,0,0]),d:H.app(L,p.d??[0,0,0])}}H.set(o,{d,R:up?H.mul(R,H.rx(a*up)):R,s},P,put)};
/* how a cover comes off its shelf: up over the ledge, forward, nearly upright, and it sways a little so the layers show */
H.off=(e,t,k=1)=>{const c=Math.min(1,Math.max(0,e)),E=H.ease,go=E((c-.12)/.88)+Math.max(0,e-1);return{d:[0,-172*go,27*E(c/.2)],up:.85*go,s:1+.3*E((c-.68)/.32)*Math.max(1,e),R:H.rz(.2*Math.sin(t*.9)*E((c-.8)/.2)*H.ease(t/1.5)*k)}};
H.k=(R,k)=>R.map(v=>v*k)
/* every square has another color on its back; they turn over in waves, from one corner and then from the middle */
MOVES['cover:colorproblems']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={},E=H.ease;for(let n=0;n<48;n++){const i=n%6,j=n/6|0,x=-82.75+i*33.1,z=33.25+j*33.1,a=(i+7-j)*.13,b=Math.hypot(i-2.5,j-3.5)*.3,u=(t-.5)%7.2,v=E((u-a)/.75)+E((u-3.6-b)/.75),k=Math.sin(Math.PI*(v%1));P['q'+n]={R:H.mul(H.rz(Math.PI*v*c*(t>.5?1:0)),H.I),at:[x,-1.05,z],d:[0,-c*(17+9*k*(t>.5?1:0)),0]}}
 H.flat(o,H.off(e,t),P,put)};MOVES['cover:colorproblems'].live=1
/* the eye looks about; then the book goes head over foot, and on its other front cover the eye is shut and dreams */
MOVES['cover:computerlib']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,E=H.ease,q=t%8.4,f=E((q-2.5)/1.25)+E((q-6.7)/1.25),a=Math.PI*f*c,g=E((c-.7)/.3)*E(t/.6),x=11*(E((q-.4)/.2)-2*E((q-1.1)/.2)+E((q-1.9)/.2)),P={iris:{d:[x*2*g,0,-2*Math.abs(x)*.4*g]},back:{d:[0,q>2.4&&q<8.2&&c>.5?1.9:0,0]},stars:{d:[0,(q>2.4&&q<8.2&&c>.5?1.9:0)+9*c*Math.sin(Math.PI*E((q-3.4)/3.6)),0]}},m=H.off(e,t,.8),C=[0,4,155],L=H.app(H.rx(-.2617994),C),r=H.rx(a),k=H.app(H.rx(.2617994*m.up),L),n=H.app(m.R,H.app(r,k)),z=H.app(m.R,k),s=m.s-.24*Math.sin(Math.PI*(f%1))*c;m.s=s;
 H.flat(o,{...m,R:H.mul(m.R,r),d:[m.d[0]+(z[0]-n[0])*s,m.d[1]+(z[1]-n[1])*s-150*Math.sin(Math.PI*(f%1))*c,m.d[2]+(z[2]-n[2])*s]},P,put)};MOVES['cover:computerlib'].live=1
/* the flat drawing swells into a dome; then the panels come away one by one and are built up again from the ground */
MOVES['cover:domebook']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,u=c*H.ease((t-.35)/1.3),q=t<3.4?0:(t-3.4)%8.5,P={};
[["t0",-1.9626,0.2789,-216.1584,-0.83,0.15],["t1",0.1584,0.1282,-99.3571,0.15,0.15],["t2",4.6957,0.782,-492.3746,0.92,0.15],["t3",-0.5095,0.2143,-116.2054,-0.42,0.18],["t4",1.0,0.2701,-146.4273,0.65,0.18],["t5",-5.8635,1.9427,-710.3819,-0.87,0.32],["t6",-0.9489,0.4825,-167.3173,-0.63,0.32],["t7",-0.1854,0.356,-123.4396,-0.13,0.32],["t8",0.543,0.3983,-138.1108,0.4,0.32],["t9",1.8416,0.7335,-254.3469,0.79,0.32],["t10",-3.4849,3.2526,-699.9032,-0.7,0.61],["t11",-1.1085,1.3175,-283.5126,-0.55,0.61],["t12",-0.1061,0.8875,-190.9706,-0.05,0.61],["t13",0.4464,0.9664,-207.9649,0.27,0.61],["t14",2.2403,2.1652,-465.9139,0.67,0.61],["t15",-0.5095,1.4691,-282.2997,-0.26,0.74],["t16",1.0,1.8512,-355.7184,0.4,0.74],["t17",-0.5095,3.1962,-562.5359,-0.13,0.9],["t18",1.0,4.0275,-708.8366,0.2,0.9]].forEach(([n,a,b,k,x,z],i,A)=>{const w=i/A.length,g=u*(H.ease((q-(1-w)*1.5)/.6)-H.ease((q-2.6-w*3)/.7)),v=.42*g,S=Math.sin(i*2.4),W=Math.cos(i*3.1);P[n]={R:H.mul(H.mul(H.rz(1.2*S*g),H.rx(.9*W*g)),[1,0,0,a*u,1,b*u,0,0,1]),at:[x*92,-.8,84+z*92],d:[x*92*v*1.5+14*S*g,(k+a*x*92+b*(84+z*92))*u*(1+v)-24*g,z*92*v*1.6+18*g]}});
H.flat(o,H.off(e,t,1.6),P,put)};MOVES['cover:domebook'].live=1
/* a harmonograph: two pendulums and a point of light. The line goes out, then the light draws it again from its first swing */
MOVES['cover:elaenia']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,q=t<.5?-1:(t-.5)%15,p=q<0?1:Math.min(1,q/12),P={},f=s=>{const d=Math.exp(-s*.0125)*1.02;return[(78*Math.sin(2.003*s+.5)+48*Math.sin(3*s+1.9))*d,157+(82*Math.sin(3.004*s+.2)+42*Math.sin(2*s+1.1))*d]},on=c>.4&&q>=0;
 for(let i=0;i<36;i++)P['s'+i]={d:[0,on&&i/36>p-.004?2.6:-c*i*.35,0]};
 const a=f(0),b=f(66.0*(on?p:0));P.dot={d:[b[0]-a[0],on&&p<1?-c*(4+p*36*.35):2.8*(1-c*0),b[1]-a[1]]};if(!c)P.dot={};
 H.flat(o,H.off(e,t,.8),P,put)};MOVES['cover:elaenia'].live=1
/* a page on the desk. It lifts to be read, the craft goes round the moon and home, and the pointer keeps the time */
MOVES['paper:flightplan']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,E=H.ease,Q=[[-96.0,76.0],[-95.9,79.3],[-95.5,82.6],[-94.8,85.8],[-93.9,89.1],[-92.7,92.2],[-91.3,95.2],[-89.6,98.1],[-87.6,100.7],[-85.4,103.1],[-83.0,105.2],[-80.4,107.0],[-77.5,108.5],[-74.4,109.6],[-71.1,110.4],[-67.6,110.7],[-63.9,110.7],[-60.0,110.3],[-56.0,109.6],[-51.8,108.5],[-47.5,107.0],[-43.0,105.2],[-38.5,103.1],[-33.8,100.8],[-29.0,98.2],[-24.1,95.4],[-19.2,92.5],[-14.2,89.4],[-9.1,86.3],[-4.1,83.1],[1.0,80.0],[6.1,76.9],[11.1,74.0],[16.2,71.1],[21.2,68.5],[26.1,66.1],[31.0,63.9],[35.8,61.9],[40.5,60.3],[45.0,58.9],[49.5,57.9],[53.8,57.2],[58.0,56.8],[62.0,56.8],[65.9,57.0],[69.6,57.6],[73.1,58.4],[76.4,59.5],[79.5,60.8],[82.4,62.3],[85.0,64.0],[87.4,65.9],[89.6,67.9],[91.6,69.9],[93.3,72.0],[94.7,74.1],[95.9,76.2],[96.8,78.3],[97.5,80.3],[97.9,82.2],[98.0,84.0],[97.9,85.8],[97.5,87.7],[96.8,89.6],[95.9,91.6],[94.7,93.6],[93.3,95.6],[91.6,97.6],[89.6,99.5],[87.4,101.2],[85.0,102.9],[82.4,104.4],[79.5,105.7],[76.4,106.7],[73.1,107.5],[69.6,108.1],[65.9,108.3],[62.0,108.3],[58.0,107.9],[53.8,107.1],[49.5,106.1],[45.0,104.7],[40.5,103.0],[35.8,100.9],[31.0,98.6],[26.1,96.0],[21.2,93.2],[16.2,90.1],[11.1,86.9],[6.1,83.5],[1.0,80.0],[-4.1,76.5],[-9.1,72.9],[-14.2,69.3],[-19.2,65.9],[-24.1,62.5],[-29.0,59.4],[-33.8,56.4],[-38.5,53.6],[-43.0,51.2],[-47.5,49.0],[-51.8,47.2],[-56.0,45.7],[-60.0,44.6],[-63.9,43.9],[-67.6,43.6],[-71.1,43.7],[-74.4,44.2],[-77.5,45.1],[-80.4,46.3],[-83.0,47.9],[-85.4,49.8],[-87.6,52.0],[-89.6,54.5],[-91.3,57.2],[-92.7,60.1],[-93.9,63.1],[-94.8,66.3],[-95.5,69.5],[-95.9,72.7],[-96.0,76.0]],A=Math.PI/2,L=H.rx(-A),B=H.rx(A),n=Q.length-1,f=(t<.6?0:(t-.6)/9%1)*c,g=f*n,i=Math.min(n-1,Math.floor(g)),r=g-i,a=Q[i],b=Q[i+1],x=a[0]+(b[0]-a[0])*r,z=a[1]+(b[1]-a[1])*r,w=Math.atan2(b[1]-a[1],b[0]-a[0]),P={};
const p=(at,d,R)=>({R:R?H.mul(L,H.mul(R,B)):H.I,at:H.app(L,at),d:H.app(L,d)});P.craft=p([Q[0][0],0,Q[0][1]],[x-Q[0][0],-1.5*c,z-Q[0][1]],H.ry(-w*E((c-.2)/.5)));P.mark=p([-108.0,0,16],[216.0*f,-.5*c,0]);
H.set(o,{d:[0,-60*E(c)-60*Math.max(0,e-1),235*E(c)],R:H.mul(H.rz(.05*Math.sin(t*.8)*E((c-.8)/.2)*E(t/1.5)),H.rx(A*.82*E(c))),s:1+.45*E((c-.6)/.4)},P,put)};MOVES['paper:flightplan'].live=1
/* the leaves shrink into the pot, grow back one after another while the knobs turn, and then they dance */
MOVES['cover:plantasia']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={};
 [[-20.7,-74],[20.7,74],[-13.2,-47],[13.2,47],[-6.2,-22],[6.4,23],[0.0,0]].forEach(([x,a],i)=>{const u=t-.75-i*.2,g=1-c*.93*(H.ease(t/.45)-(u>0?1-Math.exp(-3.6*u)*Math.cos(7*u):0)),w=c*H.ease((t-2)/1),b=Math.sin(t*4.2+(i%2)*Math.PI),r=a*Math.PI/180;
  P['l'+i]={R:H.k(H.mul(H.ry(.1*b*w+.05*w*Math.sin(t*2.1+i)),H.mul(H.ry(r),H.mul(H.rx(c*(.24+.07*i%.2+.1*Math.sin(t*4.2+i)*w)),H.ry(-r)))),g),at:[x,-1-i*.8,84],d:[0,-c*(3+i*4),2*w*Math.abs(b)]}});
 [[-28,66],[0,66],[28,66],[-24,43],[4,43]].forEach(([x,z],i)=>P['k'+i]={R:H.ry(c*(1.9*Math.sin(t*(1.1+i*.37)+i*2)-1.9*Math.sin(i*2)*0)*H.ease(t/.8)),at:[x,-8,z],d:[0,-5*c,0]});
 H.flat(o,H.off(e,t,1.3),P,put)};MOVES['cover:plantasia'].live=1
/* a grid of squares in squares. A shiver goes through it, the order comes apart, and it falls back into line */
MOVES['print:desordres']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={},E=H.ease,m=H.off(e,t,.7);const on=MOVES['turntable#147']?.on?.();m.s=1+(on?.18:.8)*E((c-.8)/.2);m.d=[on?0:-56*E((c-.55)/.4),-190*E((c-.5)/.45)-150*Math.max(0,e-1),158*E(c/.55)];m.up=.85*E((c-.5)/.5);[[-54.8,33.2,-0.86,0.33,-0.61,0.85],[-54.8,33.2,-0.03,-0.97,-0.03,0.88],[-54.8,33.2,0.78,0.43,0.04,0.57],[-18.2,33.2,-0.67,0.26,-0.96,-0.77],[-18.2,33.2,0.56,-0.95,0.84,-0.18],[-18.2,33.2,-0.36,-0.78,-0.83,0.43],[18.2,33.2,-0.03,0.57,-0.91,0.24],[18.2,33.2,0.44,0.2,0.1,0.9],[18.2,33.2,0.36,-0.03,-0.15,-0.2],[54.8,33.2,-0.27,-0.86,-0.36,-0.86],[54.8,33.2,0.85,0.36,0.98,-0.06],[54.8,33.2,0.23,-0.28,-0.66,-0.13],[-54.8,69.8,0.33,0.99,-0.36,0.58],[-54.8,69.8,0.4,0.47,0.87,-0.2],[-54.8,69.8,-0.26,-0.68,-0.89,0.3],[-18.2,69.8,0.28,0.91,-0.33,0.48],[-18.2,69.8,-0.45,-0.81,0.95,-0.82],[-18.2,69.8,-0.85,-0.96,0.52,-0.09],[18.2,69.8,-0.14,0.1,-0.21,-0.18],[18.2,69.8,0.59,0.67,0.47,0.75],[18.2,69.8,-0.48,0.03,-0.61,0.03],[54.8,69.8,-0.12,-0.36,0.14,0.32],[54.8,69.8,0.42,-0.49,0.45,0.83],[54.8,69.8,-0.12,-0.82,-0.4,-0.83],[-54.8,106.2,-0.71,-0.85,-0.13,0.05],[-54.8,106.2,0.31,0.25,0.65,0.07],[-54.8,106.2,0.56,-0.08,0.29,0.78],[-18.2,106.2,0.45,-0.01,-0.01,0.3],[-18.2,106.2,0.62,0.48,-0.36,0.82],[-18.2,106.2,-0.75,0.11,-0.27,0.82],[18.2,106.2,-0.5,-0.18,-0.63,0.34],[18.2,106.2,0.19,0.86,0.08,-0.54],[18.2,106.2,-0.4,-1.0,-0.49,-0.45],[54.8,106.2,0.86,0.91,0.93,-0.28],[54.8,106.2,0.45,-0.93,-0.19,-0.46],[54.8,106.2,-0.53,0.41,-0.89,0.69],[-54.8,142.8,-0.37,-0.97,-0.57,0.96],[-54.8,142.8,-0.09,-0.04,0.83,-0.29],[-54.8,142.8,0.59,0.3,-0.02,-0.5],[-18.2,142.8,-0.28,-0.51,-0.89,0.66],[-18.2,142.8,0.43,0.24,-0.52,0.38],[-18.2,142.8,-0.62,-0.65,0.92,-0.42],[18.2,142.8,-0.64,0.21,-0.65,0.84],[18.2,142.8,0.5,0.76,-0.36,-0.4],[18.2,142.8,0.44,0.03,0.27,-0.68],[54.8,142.8,0.14,0.21,0.2,0.81],[54.8,142.8,-0.27,-0.16,0.31,0.63],[54.8,142.8,0.59,-0.54,0.55,0.81]].forEach(([x,z,p,q,r,s],n)=>{const w=(x+z)*.004+.5,u=(t-.6-w)%6.4,k=t<.6+w?0:c*(E(u/1.6)-E((u-4)/.5)),g=k*(1+.35*Math.sin(t*2.3+n)),a=.5*p*g;P['r'+n]={R:[Math.cos(a)*(1+.16*q*g),0,Math.sin(a)+.22*r*g,0,1,0,-Math.sin(a)+.22*s*g,0,Math.cos(a)*(1-.16*q*g)],at:[x,0,z],d:[5*r*g,-c*(1+n%3*2),5*q*g]}});H.flat(o,m,P,put)};MOVES['print:desordres'].live=1
/* five trains leave for the other end of their lines, wait there, and come home */
MOVES['print:underground']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={},E=H.ease,m=H.off(e,t,.7);m.s=1+1.05*E((c-.82)/.18);m.d=[0,-235*E(c/.85)-150*Math.max(0,e-1),4*c];[[[-46.0,24.0],[-46.0,55.0],[-45.6,58.2],[-44.4,61.0],[-42.5,63.5],[-23.5,82.5],[-21.0,84.4],[-18.2,85.6],[-15.0,86.0],[29.0,86.0],[32.2,86.4],[35.0,87.6],[37.5,89.5],[44.5,96.5],[46.4,99.0],[47.6,101.8],[48.0,105.0],[48.0,150.0]],[[-50.0,132.0],[-19.0,132.0],[-15.8,131.6],[-13.0,130.4],[-10.5,128.5],[10.5,107.5],[12.4,105.0],[13.6,102.2],[14.0,99.0],[14.0,53.0],[14.4,49.8],[15.6,47.0],[17.5,44.5],[28.5,33.5],[31.0,31.6],[33.8,30.4],[37.0,30.0],[50.0,30.0]],[[-50.0,104.0],[-9.0,104.0],[-6.2,103.4],[-4.6,101.8],[-4.0,99.0],[-4.0,45.0],[-3.6,41.8],[-2.4,39.0],[-0.5,36.5],[8.5,27.5],[10.4,25.0],[11.6,22.2],[12.0,19.0],[12.0,14.0]],[[-34.0,152.0],[-34.0,77.0],[-33.6,73.8],[-32.4,71.0],[-30.5,68.5],[-17.5,55.5],[-15.0,53.6],[-12.2,52.4],[-9.0,52.0],[29.0,52.0],[32.2,52.4],[35.0,53.6],[37.5,55.5],[50.0,68.0]],[[-20.0,154.0],[-20.0,125.0],[-19.4,122.2],[-17.8,120.6],[-15.0,120.0],[-3.0,120.0],[0.3,120.0],[3.7,120.0],[7.0,120.0],[27.0,120.0],[29.8,119.4],[31.4,117.8],[32.0,115.0],[32.0,75.0],[31.6,71.8],[30.4,69.0],[28.5,66.5],[23.5,61.5],[21.0,59.6],[18.2,58.4],[15.0,58.0],[-46.0,58.0]]].forEach((Q,i)=>{const D=Q.slice(1).map((q,k)=>Math.hypot(q[0]-Q[k][0],q[1]-Q[k][1])),A=D.reduce((a,b)=>a+b),y=A/34,u=(t-.5-i*.25)/(y+.8)%2,go=t<.5+i*.25?0:u<1?E(u*(y+.8)/y):1-E((u-1)*(y+.8)/y);let s=go*A*c,k=0;while(k<D.length-1&&s>D[k])s-=D[k++];const f=Math.min(1,s/D[k]),x=Q[k][0]+(Q[k+1][0]-Q[k][0])*f,z=Q[k][1]+(Q[k+1][1]-Q[k][1])*f;let a=Math.atan2(Q[k+1][1]-Q[k][1],Q[k+1][0]-Q[k][0]);P['t'+i]={R:H.ry(-a*E((c-.1)/.5)),at:[Q[0][0],0,Q[0][1]],d:[x-Q[0][0],-2*c,z-Q[0][1]]}});H.flat(o,m,P,put)};MOVES['print:underground'].live=1
/* a camera pointed at its own screen: the picture falls into itself without end, and twists */
MOVES['cover:radicalsoftware']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={},g=c*H.ease(t/1.2),z=(t*1.5)%4*(c>.02?1:0),tw=g*.2*Math.sin(t*.8);
 for(let i=0;i<15;i++){const n=i-z*g,k=Math.pow(0.78,Math.max(0,n)-i);P['f'+i]={R:H.k(H.ry(tw*Math.max(0,n)),k),at:[0,-.2-i*.45,150],d:[0,-c*Math.max(0,n)*0,0]}}
 H.flat(o,H.off(e,t),P,put)};MOVES['cover:radicalsoftware'].live=1
/* the arrow goes from window to window; each one it presses comes to the front of the pile */
MOVES['cover:smalltalk']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,q=(t-.5)/1.35,n=Math.floor(q),u=q-n,C=[[-30, 226], [38, 252], [-20, 121], [66, 185]],O=[0,2,1,3],E=H.ease,P={},w=i=>O[((i%4)+4)%4],a=n<0?[66,96]:n?C[w(n-1)]:[66,96],b=n<0?[66,96]:C[w(n)],g=E(u/.55),go=E((u-.6)/.3),press=Math.sin(Math.PI*Math.min(1,Math.max(0,(u-.5)/.2)));
 const last=(i,m)=>{for(let k=m;k>=0;k--)if(w(k)==i)return k;return i-4},rank=(i,m)=>[0,1,2,3].filter(j=>last(j,m)<last(i,m)).length;
 for(let i=0;i<4;i++){const r=n<0?i:rank(i,n-1)*(1-go)+rank(i,n)*go,up=n>=0&&w(n)==i?Math.sin(Math.PI*go):0;P['w'+i]={d:[0,-c*(3+r*9+up*16-i*2.6)-0,0],R:H.k(H.I,1+.05*up*c),at:[C[i][0],0,C[i][1]-40]}}
 P.cur={d:[c*(a[0]+(b[0]-a[0])*g-66),-c*(46-6*press),c*(a[1]+(b[1]-a[1])*g+18*Math.sin(Math.PI*g)*(n%2?1:-1)-96)]};
 H.flat(o,H.off(e,t),P,put)};MOVES['cover:smalltalk'].live=1
/* the turntable tips toward you, the arm comes over and the record goes round. Pressed, it plays: eight bars made here from plain tones, nobody else's music */
MOVES['turntable#147']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,E=H.ease,x=c*E((t-.5)/1.1),low=c*E((t-1.7)/.5),r=138-Math.min(70,Math.max(0,t-2)*.7),L=192.7,D=233.5,th=q=>Math.acos((L*L+D*D-q*q)/(2*L*D)),w=t*3.4907%(2*Math.PI),a=(w>Math.PI?w-2*Math.PI:w)*c*(t>.2?1:0),A=.5*c,p=[0,-152,-100.5],R=H.rx(A),k=H.app(R,p);
 H.set(o,{d:[p[0]-k[0],p[1]-k[1]-66*e,p[2]-k[2]+7*c],R},{plat:{R:H.rz(-a)},disc:{R:H.rz(-a)},arm:{R:H.rz(-(th(163)-th(r))*x),at:[210,102,40],d:[0,0,7*Math.sin(Math.PI*x)-5.4*low]}},put)};MOVES['turntable#147'].live=1;
MOVES['turntable#147'].tap=async()=>{const S=H.tune??={};if(S.src){const g=S.gain.gain,n=S.ctx.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(0,n,.12);S.src.stop(n+.7);S.src=null;return false}
 const b=60/92,bar=4*b,N=8*bar,sr=32000;if(!S.ctx){S.ctx=new AudioContext;const off=()=>{if(S.src&&(document.hidden||scrollY>innerHeight*1.2))MOVES['turntable#147'].tap()};document.addEventListener('visibilitychange',off);addEventListener('scroll',off,{passive:true})}S.ctx.resume();S.want=1;S.src={stop(){S.want=0}};
 if(!S.buf){const c=new OfflineAudioContext(2,Math.ceil(N*sr),sr),out=c.createGain(),lp=c.createBiquadFilter();out.gain.value=.9;lp.frequency.value=5200;out.connect(lp).connect(c.destination);let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647,f=m=>440*2**((m-69)/12);
  /* everything that rings past the end is played again at the start, so the loop has no seam */
  const tone=(m,at,len,v,type,cut,pan=0,det=0)=>{for(const t of at+len>N?[at,at-N]:[at]){const o=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter(),p=c.createStereoPanner(),z=Math.max(0,t),y=Math.max(0,-t)/len;if(y>=1)continue;o.type=type;o.frequency.value=f(m);o.detune.value=det;q.frequency.value=cut;p.pan.value=pan;const at_=u=>u<.12?u/.12:(1-u)/.88;g.gain.setValueAtTime(v*at_(y)*(len<1?0:1),z);if(len<1){g.gain.linearRampToValueAtTime(v,z+.006);g.gain.exponentialRampToValueAtTime(.0005,t+len)}else{if(y<.12)g.gain.linearRampToValueAtTime(v,t+len*.12);g.gain.linearRampToValueAtTime(0,t+len)}o.connect(q).connect(g).connect(p).connect(out);o.start(z);o.stop(Math.max(z+.01,t+len))}};
  const ch=[[50,57,60,64,65],[55,58,62,65,69],[46,53,57,62,65],[45,52,55,60,64]];
  for(let i=0;i<8;i++){const C=ch[i%4],t=i*bar;C.slice(1).forEach((m,j)=>{tone(m+12,t,bar*1.25,.05,'sawtooth',700+90*i,j%2?.35:-.35,j%2?6:-6);tone(m,t,bar*1.2,.05,'triangle',900)});[0,1.5,2.75].forEach(q=>tone(C[0]-12,t+q*b,.55,.34,'triangle',420));
   for(let q=0;q<8;q++)if(rnd()<.62)tone(C[1+Math.floor(rnd()*4)]+24,t+q*b/2+(q%2?.03:0),.9,.1,'sine',4000,rnd()*1.4-.7);
   for(let q=0;q<4;q++){const o=c.createOscillator(),g=c.createGain(),z=t+q*b;o.frequency.setValueAtTime(110,z);o.frequency.exponentialRampToValueAtTime(42,z+.13);g.gain.setValueAtTime(.42,z);g.gain.exponentialRampToValueAtTime(.001,z+.24);o.connect(g).connect(out);o.start(z);o.stop(z+.25)}}
  const n=c.createBuffer(1,N*sr|0,sr),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(rnd()-.5)*.012;for(let i=0;i<70;i++){const k=rnd()*(d.length-40)|0,v=.1+.25*rnd();for(let j=0;j<18;j++)d[k+j]+=v*(rnd()-.5)*(1-j/18)}for(let q=0;q<8*8;q++)if(q%2){const k=(q*b/2+.03)*sr|0;for(let j=0;j<1500&&k+j<d.length;j++)d[k+j]+=(rnd()-.5)*.16*Math.exp(-j/260)}const h=c.createBufferSource();h.buffer=n;h.connect(out);h.start();S.buf=await c.startRendering()}
 if(!S.want)return false;const g=S.gain=S.ctx.createGain(),q=S.src=S.ctx.createBufferSource();q.buffer=S.buf;q.loop=true;g.gain.value=0;g.gain.setTargetAtTime(.55,S.ctx.currentTime,.4);q.connect(g).connect(S.ctx.destination);q.start();return true};
MOVES['turntable#147'].on=()=>!!H.tune?.src
/* a paper theater: five rows of waves run against each other, and the air conditioner rides them, blowing its breeze */
MOVES['cover:wave']=(o,e,T,put)=>{const c=Math.min(1,Math.max(0,e)),t=Math.max(0,T-o.t)/1000,P={},g=c*H.ease(t/1.2);
 for(let i=0;i<5;i++){const a=t*(1.5+i*.12)+i*1.3;P['w'+i]={d:[g*13*Math.sin(a),-c*(3+i*5),g*6*Math.cos(a)]}}
 P.fr={d:[0,-c*34,0]};const a=t*1.62+1.3,q=t%11;P.ac={R:H.ry(g*.2*Math.cos(a)),at:[-50,-3.6,160],d:[g*(15*Math.sin(a)+8),-c*11,g*(7+8*Math.cos(a-.5))]};
 for(let i=0;i<3;i++){const u=(t*.55+i*.33)%1;P['b'+i]={d:[g*(60*u-14),-c*8,g*5*Math.sin(t*3+i*2)],R:H.k(H.I,1-g*(1-Math.sin(Math.PI*u))*.96),at:[33,-1,181+i*8]}}
 H.flat(o,H.off(e,t,.6),P,put)};MOVES['cover:wave'].live=1
/* ---- end of fill/flat ---- */

/* on a phone things come out larger. Not a thing itself */
const zoomThings=v=>{H.zoom=v}
