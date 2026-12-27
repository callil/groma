/* The room view: realistic pictures of the shelves in a grid, lit by the same hour as the drawing.
   A picture made at four times of day fades between them; one made once is only tinted by the hour.
   ITEMS is written by build/room.py: f file, w and h size, t 1 when there are four times */
{
const ITEMS=/*ITEMS*/[{"f":"24-library","w":1400,"h":1120,"name":"Library","line":"Two-way shelves, floor to ceiling.","t":1},{"f":"unit-doors","w":1400,"h":933,"name":"Cabinet, two doors","line":"Draft."},{"f":"27-kitchen","w":1400,"h":1120,"name":"Kitchen","line":"Wine, glass and pot shelves. Glass shelf is a draft.","t":1},{"f":"close-rail-slide","w":1400,"h":933,"name":"Drawer slide","line":"Stainless steel."},{"f":"close-door-hinge","w":1120,"h":1400,"name":"Hinge","line":"Draft."},{"f":"unit-drawer3","w":1400,"h":933,"name":"Drawer unit","line":"Three drawers."},{"f":"25-darkwall","w":1400,"h":1120,"name":"Dark wall","line":"Two-way and display shelves.","t":1},{"f":"unit-crate","w":1400,"h":933,"name":"Crate arms","line":"A crate on slides."},{"f":"08-studio","w":1400,"h":1119,"name":"Workshop","line":"Shelves and a level rail with hooks.","t":1},{"f":"unit-slide","w":1400,"h":933,"name":"Cabinet, sliding","line":"Draft."},{"f":"close-door-gap","w":1120,"h":1400,"name":"Two doors, open","line":"Draft."},{"f":"close-rail-crate","w":1400,"h":933,"name":"Crate arms","line":"The slide, pulled out."},{"f":"unit-drop","w":1400,"h":933,"name":"Cabinet, drop front","line":"Draft."},{"f":"26-concrete","w":1400,"h":1120,"name":"Concrete wall","line":"Four bays.","t":1},{"f":"unit-flap","w":1400,"h":933,"name":"Cabinet, lift-up","line":"Draft."},{"f":"close-door-bearing","w":1120,"h":1400,"name":"Ball bearing and shoulder screw","line":"Draft."},{"f":"02-room-window","w":1400,"h":1120,"name":"Two bays","line":"Two-way shelves.","t":1},{"f":"unit-tip","w":1400,"h":933,"name":"Cabinet, tip-out bins","line":"Draft."},{"f":"close-door-bin","w":1120,"h":1400,"name":"Bin arm","line":"Draft."},{"f":"unit-drawer1","w":1400,"h":933,"name":"Drawer unit","line":"One drawer."}]/*END*/
const TIMES=[[8,'0800'],[13,'1300'],[18.5,'1830'],[22.5,'2230']],GAP=10
window.Room=function(el,{onpick=()=>{},onhover=()=>{},onreach=()=>{}}={}){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,make=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;p?.append(e);return e}
  el.classList.add('room');el.hidden=true
  const scroll=make('div','room-scroll',el),grid=make('div','room-grid',scroll),big=make('div','room-big',el);big.hidden=true;big.tabIndex=-1
  let now=12,on=false,sel=-1,front=null,pics=new Set,ticket=0
  /* one picture: its times stacked, or one image under a tint. near: it is close enough to be worth loading */
  function picture(i,host,near){const it=ITEMS[i],box=make('div','room-pic',host),L=(it.t?TIMES.map(t=>'-'+t[1]):['']).map(s=>{const m=new Image;m.alt='';m.decoding='async';m.draggable=false;m.onload=()=>{m.ok=true;p.paint()};box.append(m);return{m,src:`room/${it.f}${s}.jpg`}}),tint=it.t?null:make('i','',box)
    const get=q=>{if(!q.m.src)q.m.src=q.src;return q.m.ok}
    const p={i,box,near,paint(){if(!p.near)return;if(tint){get(L[0]);L[0].m.style.opacity=L[0].m.ok?1:0;tint.style.background='rgb('+Kit.tone(now).slice(0,3).map(v=>Math.round(255*Math.min(1,.4+.6*v*1.02)))+')';tint.hidden=!L[0].m.ok;return}
        let a=3;for(let k=0;k<4;k++)if(now>=TIMES[k][0])a=k;const b=(a+1)%4,from=TIMES[a][0],long=(TIMES[b][0]-from+24)%24;let x=((now-from+24)%24)/long;x=x*x*(3-2*x)
        const A=get(L[a]),B=x>.001&&get(L[b]);if(!A&&!B)return;L.forEach((q,k)=>{const base=A?k==a:k==b,top=A&&B&&k==b;q.m.style.opacity=base?1:top?x:0;q.m.style.zIndex=top?2:base?1:0})},end(){pics.delete(p);box.remove()}}
    pics.add(p);p.paint();return p}
  const tiles=ITEMS.map((it,i)=>{const b=make('button','room-tile',grid);b.type='button';b.setAttribute('aria-label',it.name+'. '+it.line);const t={b,p:picture(i,b,false)};b.onclick=()=>{pick(i);onpick(i)};b.onpointerenter=e=>e.pointerType=='mouse'&&onhover(i);b.onfocus=()=>b.matches(':focus-visible')&&onhover(i);return t})
  const eye=new IntersectionObserver(E=>{for(const e of E){const t=tiles.find(t=>t.b==e.target);if(t.p.near!=e.isIntersecting){t.p.near=e.isIntersecting;t.p.paint()}}},{root:scroll,rootMargin:'300px'});tiles.forEach(t=>eye.observe(t.b))
  function lay(){const W=scroll.clientWidth;if(!W)return;const n=W<700?2:W<1000?3:4,w=(W-GAP*(n-1))/n,y=Array(n).fill(0)
    tiles.forEach((t,i)=>{const c=y.indexOf(Math.min(...y)),h=w*ITEMS[i].h/ITEMS[i].w;Object.assign(t.b.style,{left:c*(w+GAP)+'px',top:y[c]+'px',width:w+'px',height:h+'px'});t.o=y[c]+c*60;y[c]+=h+GAP});grid.style.height=Math.max(...y)-GAP+'px';if(front)Object.assign(front.box.style,rect(front.i).css)}
  const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms))
  function show(up,fast){const s=[...tiles].sort((a,b)=>(a.o-b.o)*(up?1:-1)),step=calm?0:fast?14:55;s.forEach((t,k)=>{t.b.style.transitionDuration=calm?'0s':fast?'.28s':'';t.b.style.transitionDelay=k*step+'ms';t.b.classList.toggle('up',up)});return(calm?0:s.length*step+(fast?280:700))}
  /* the large view: as big as fits, grown from its tile */
  function rect(i){const W=el.clientWidth,H=el.clientHeight,k=Math.min(W/ITEMS[i].w,H/ITEMS[i].h),w=ITEMS[i].w*k,h=ITEMS[i].h*k,x=(W-w)/2,y=(H-h)/2;return{x,y,w,css:{left:x+'px',top:y+'px',width:w+'px',height:h+'px'}}}
  function fromTile(i){const a=tiles[i].b.getBoundingClientRect(),b=el.getBoundingClientRect(),r=rect(i);return`translate(${a.left-b.left-r.x}px,${a.top-b.top-r.y}px) scale(${a.width/r.w})`}
  const run=(e,k,ms)=>calm?Promise.resolve():e.animate(k,{duration:ms,easing:'cubic-bezier(.3,.75,.15,1)',fill:'backwards'}).finished.catch(()=>{})
  async function pick(i){if(i==sel||i>=ITEMS.length||(!on&&i>=0))return;const was=sel,old=front,my=++ticket;sel=i
    if(i<0){if(!old)return;front=null;const t=tiles[was].b;reach(was,true);show(true,true);t.style.transitionDelay=t.style.transitionDuration='0s';t.style.visibility='hidden';await(calm?0:old.box.animate([{transform:'none'},{transform:fromTile(was)}],{duration:480,easing:'cubic-bezier(.3,.75,.15,1)',fill:'forwards'}).finished.catch(()=>{}));old.end();t.style.visibility='';if(my==ticket){big.hidden=true;if(big.dataset.key)t.focus({preventScroll:true})}return}
    big.hidden=false;big.dataset.key=document.activeElement?.matches?.(':focus-visible')?1:'';const p=front=picture(i,big,true);Object.assign(p.box.style,rect(i).css)
    if(was<0){reach(i,true);const from=fromTile(i);show(false,true);tiles[i].b.style.visibility='hidden';big.focus({preventScroll:true});await run(p.box,[{transform:from},{transform:'none'}],620);tiles[i].b.style.visibility=''}
    else{const r=i==(was+1)%ITEMS.length,line=s=>s?'inset(0 0 0 100%)':'inset(0 100% 0 0)';old.box.style.clipPath=line(!r);run(old.box,[{clipPath:'inset(0)'},{clipPath:line(!r)}],380).then(()=>old.end());await run(p.box,[{clipPath:line(r)},{clipPath:'inset(0)'}],480)}
    big.setAttribute('role','img');big.setAttribute('aria-label',ITEMS[i].name+'. '+ITEMS[i].line)
    for(const d of[1,-1]){const n=tiles[(i+d+ITEMS.length)%ITEMS.length].p;if(!n.near){n.near=true;n.paint();n.near=false}}}
  function reach(i,now_){const b=tiles[i].b,y=b.offsetTop+b.offsetHeight/2-scroll.clientHeight/2,t=b.offsetTop-scroll.scrollTop;if(now_&&t>=0&&t+b.offsetHeight<=scroll.clientHeight)return;onreach(y)}
  const step=d=>{const i=(sel+d+ITEMS.length)%ITEMS.length;pick(i);onpick(i)},shut=()=>{pick(-1);onpick(-1)}
  let down=null;big.onpointerdown=e=>{down=[e.clientX,e.clientY];try{big.setPointerCapture(e.pointerId)}catch{}};big.onpointercancel=()=>down=null
  big.onpointerup=e=>{if(!down||sel<0)return;const x=e.clientX-down[0],y=e.clientY-down[1];down=null;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y))step(x<0?1:-1);else if(Math.hypot(x,y)<8)shut()}
  addEventListener('keydown',e=>{if(!on||sel<0||e.target.closest?.('input,select,textarea'))return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){step(d);e.preventDefault()}else if(e.key=='Escape'){shut();e.preventDefault()}})
  new ResizeObserver(lay).observe(el)
  let turn=0
  /* the page does the scrolling: tall is how high the grid is at a width, roll puts it in place */
  const tall=W=>{const n=W<700?2:W<1000?3:4,w=(W-GAP*(n-1))/n,y=Array(n).fill(0);for(const t of ITEMS){const c=y.indexOf(Math.min(...y));y[c]+=w*t.h/t.w+GAP}return Math.max(...y)-GAP}
  return{tall,roll(y){scroll.scrollTop=y},n:ITEMS.length,items:ITEMS.map(({name,line})=>({name,line})),at:()=>sel,pick,hour(h){now=((h%24)+24)%24;for(const p of pics)p.paint()},focus(i){if(tiles[i]&&sel<0)reach(i)},
    async open(want){if(want==on)return;on=want;const my=++turn;if(want){el.hidden=false;lay();void grid.offsetHeight;for(const p of pics)p.paint();show(true)}
      else{if(front){const f=front;front=null;sel=-1;ticket++;f.box.style.clipPath='inset(0 0 100% 0)';await run(f.box,[{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],300);f.end();big.hidden=true}await wait(show(false,true));if(my==turn){el.hidden=true}}}}}
}
