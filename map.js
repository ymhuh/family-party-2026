/* 유럽 여행 지도. 끌어서 움직이고, 두 손가락(마우스는 휠)이나 +로 확대하면 사진이 나옴. 누르면 여행 순서대로 이동
   장소를 고치려면 PLACES, 여행 순서는 TRIPS. 사진은 도구/사진_준비.py 의 MAP, 땅 모양은 도구/지도_그림.py */
const IC={eiffel:'<path d="M0-17Q-2 2-11 15H-5Q-4 8 0 8Q4 8 5 15H11Q2 2 0-17Z" fill="#c98a4b"/><path d="M-6 4H6M-3.4-4H3.4"/>',castle:'<path d="M-14 14V-3H-6V-8H6V-3H14V14Z" fill="#f3e6cf"/><path d="M-16-3L-10-15-4-3ZM4-3L10-15 16-3Z" fill="#5b7fa6"/><path d="M-3 14V6Q0 2 3 6V14Z" fill="#7a5a3a"/>',
ruin:'<path d="M-14 14V-9L-8-13-5-7 0-11 5-6 10-12 14-8V14Z" fill="#d1755a"/><path d="M-5 14V4Q0-3 5 4V14Z" fill="#fff"/><path d="M-10-3V1M10-3V1"/>',bridge:'<path d="M-16 7V-1L-4-7V-1M4-1V-7L16-1V7" fill="#b9763f"/><path d="M-5 14V-8L0-16 5-8V14Z" fill="#e8d3ad"/><path d="M-16 8H-5M5 8H16M-12 8V14M12 8V14"/>',peak:'<path d="M-17 13L-6-8 0 1 6-13 17 13Z" fill="#7f9fc4"/><path d="M2.4-4.5L6-13 9.8-4.5 6-7Z" fill="#fff"/>',
clock:'<path d="M-9 15V-7L0-17 9-7V15Z" fill="#e7c9a0"/><circle cy="0" r="6" fill="#fff"/><path d="M0-3.5V0L3 1.6"/>',jet:'<path d="M-16 11Q-8 7 0 11T16 11V16H-16Z" fill="#4aa9dc"/><path d="M0 9V-15M0-13Q8-12 9 4M0-13Q-6-12-7 3" fill="none" stroke="#3b8fc4"/>',snow:'<path d="M-17 13L-3-14 4-3 8-8 17 13Z" fill="#6f8fb8"/><path d="M-8.4-3.6L-3-14 1.8-6.4-1-4-4-6Z" fill="#fff"/>',
pisa:'<g transform="rotate(12)"><path d="M-6 14V-10H6V14Z" fill="#fff"/><path d="M-6-4H6M-6 2H6M-6 8H6"/><path d="M-4-10V-15H4V-10Z" fill="#f3e6cf"/></g>',duomo:'<path d="M-13 14V3H13V14Z" fill="#f6ead2"/><path d="M-10 3Q-9-11 0-13Q9-11 10 3Z" fill="#d9603f"/><path d="M0-13V-17M-5 2Q-5-8 0-12Q5-8 5 2"/>',colos:'<path d="M-16 11V-4Q-8-11 4-10L8-6 16-3V11Z" fill="#e6bd84"/><path d="M-10 11V5Q-7.500 1-5 5V11M-2.500 11V5Q0 1 2.500 5V11M5 11V5Q7.500 1 10 5V11M-16 0H15"/>',
vat:'<path d="M-15 14V5H15V14Z" fill="#f6ead2"/><path d="M-8 5Q-8-8 0-10Q8-8 8 5Z" fill="#9fb9c9"/><path d="M0-10V-17M-2.500-14.500H2.500M-9 14V9M-3 14V9M3 14V9M9 14V9"/>',volc:'<path d="M-17 13L-6-4H6L17 13Z" fill="#8a6a55"/><path d="M-6-4L-3 2 0-2 3 3 6-4Z" fill="#e5484d"/><path d="M0-7Q-6-9-3-13Q-1-18 4-15Q10-13 6-9Q4-6 0-7Z" fill="#ccc"/>',lemon:'<ellipse rx="14" ry="10" fill="#ffd42e" transform="rotate(-24)"/><path d="M11-8L15-10M-3-12Q2-18 8-15Q5-9-3-12Z" fill="#4fae5b"/>',
pizza:'<path d="M-14-9Q0-17 14-9L0 16Z" fill="#ffd42e"/><path d="M-14-9Q0-17 14-9L12-5Q0-12-12-5Z" fill="#c98a4b"/><circle cx="-3" cy="-1" r="2.600" fill="#e5484d"/><circle cx="4" cy="1" r="2.600" fill="#e5484d"/>',gond:'<path d="M-17-4Q-13 8 0 8Q13 8 16-9Q9 1 0 1Q-10 1-17-4Z" fill="#33303c"/><path d="M4 1V-14M4-14L10 10" fill="none"/><path d="M-16 13Q-8 10 0 13T16 13" fill="none" stroke="#3b8fc4"/>',note:'<path d="M-5 9V-12L10-15V6"/><ellipse cx="-9" cy="9.500" rx="5" ry="4" fill="#1b1720"/><ellipse cx="6" cy="6.500" rx="5" ry="4" fill="#1b1720"/>',beer:'<path d="M7-5H12Q15-5 15 0T12 6H7" fill="none"/><path d="M-9-8H8V14H-9Z" fill="#ffb92e"/><path d="M-11-7Q-13-13-6-13Q-3-17 2-14Q9-16 10-9Q9-5 5-7Q1-3-2-7Q-6-3-11-7Z" fill="#fff"/>'};
// 이름: [경도, 위도, 보이는 이름, 날짜, 사진 이름들, 그림, 묶음]
const PLACES=(o=>Object.fromEntries(Object.entries(o).map(([k,[lon,lat,n,d,p,ic,g]])=>[k,{k,lon,lat,n,d,ic,g,p:Array.isArray(p)?p:Array.from({length:p},(_,i)=>`m_${k}${i+1}`),y:d.slice(0,4)}])))({
paris:[2.342,48.858,'파리','2006~2007',0,'eiffel'],loire:[1.02,47.39,'루아르 고성','2007. 2. 10~11.',0,'castle'],
eif06:[2.2945,48.8584,'에펠탑','2006. 12. 10.',2,0,'paris'],rodin:[2.3158,48.8553,'로댕 미술관','2006. 12. 13.',3,0,'paris'],arc:[2.295,48.8738,'개선문','2006. 12. 14.',1,0,'paris'],ors06:[2.3266,48.86,'오르세 미술관','2006. 12. 15.',2,0,'paris'],ver06:[2.1204,48.8049,'베르사유 궁전','2006. 12. 17.',3,0,'paris'],
heid:[8.7154,49.4106,'하이델베르크','2006. 12. 28.',3,'ruin'],luz:[8.3075,47.0516,'루체른','2006. 12. 29.',3,'bridge'],inter:[7.87,46.67,'인터라켄 근처','2006. 12. 31.',3,'peak'],bern:[7.4474,46.948,'베른','2006. 12. 31.',3,'clock'],
notre:[2.3499,48.853,'노트르담 성당','2007. 1. 5.',3,0,'paris'],eif07:[2.2945,48.8584,'에펠탑 위','2007. 1. 12.',3,0,'paris'],louvre:[2.336,48.8609,'루브르 박물관','2007. 1. 18.',3,0,'paris'],inval:[2.3126,48.855,'앵발리드','2007. 1. 23.',2,0,'paris'],ors07:[2.3266,48.86,'오르세 미술관','2007. 1. 25.',1,0,'paris'],mont:[2.3431,48.8867,'몽마르트','2007. 1. 28.',['mm_four','mm_silver','mm_lunch'],0,'paris'],montp:[2.321,48.8421,'몽파르나스','2007. 1. 31.',3,0,'paris'],tuil:[2.3275,48.8637,'튈르리 공원','2007. 1. 31.',1,0,'paris'],opera:[2.3316,48.8719,'오페라 극장','2007. 2. 13.',2,0,'paris'],pomp:[2.3522,48.8607,'퐁피두 센터','2007. 2. 22.',2,0,'paris'],
ambo:[.9857,47.4136,'앙부아즈 성','2007. 2. 10.',3,0,'loire'],luce:[.9915,47.41,'다빈치 집','2007. 2. 11.',3,0,'loire'],chen:[1.0703,47.3249,'슈농소 성','2007. 2. 11.',3,0,'loire'],
gen:[6.1432,46.2044,'제네바','2007. 5. 13.',3,'jet'],cham:[6.8694,45.9237,'샤모니','2007. 5. 14.',3,'snow'],pisa:[10.3966,43.723,'피사','2007. 5. 14.',['m_pisa1','eu_push_by','eu_push_ym'],'pisa'],flo:[11.2558,43.7696,'피렌체','2007. 5. 15.',3,'duomo'],
rome:[12.4833,41.9009,'로마','2007. 5. 15~16.',3,'colos'],vat:[12.4534,41.9022,'바티칸','2007. 5. 16.',2,'vat'],pompei:[14.4869,40.7484,'폼페이','2007. 5. 17.',3,'volc'],sor:[14.3757,40.6263,'소렌토 바다','2007. 5. 17.',1,'lemon'],nap:[14.2488,40.836,'나폴리','2007. 5. 17.',3,'pizza'],
ven:[12.3388,45.4337,'베네치아','2007. 5. 18.',3,'gond'],salz:[13.0433,47.8,'잘츠부르크','2007. 5. 19.',3,'note'],mun:[11.5755,48.1374,'뮌헨','2007. 5. 19.',3,'beer'],
ver07:[2.1204,48.8049,'베르사유 궁전','2007. 5. 26.',['m_ver071'],0,'paris'],verb:[2.1175,48.8052,'분수 앞에서','2007. 5. 26.',['m_ver072'],0,'paris'],verc:[2.112,48.807,'숲길에서','2007. 5. 26.',['m_ver073'],0,'paris']});
const TRIPS=[{h:'우리가 다닌 유럽',s:'화면을 누르면 여행 순서대로 가요.\n확대하면 그곳에서 찍은 사진이 나와요.',c:'전체'},
{y:'2006',h:'파리의 겨울',s:'2006년 12월',c:'12월 파리',p:['eif06','rodin','arc','ors06','ver06']},
{y:'2006',h:'독일과 스위스',s:'2006년 12월 28일~31일',c:'12월 스위스',v:'car',from:'paris',p:['heid','luz','inter','bern']},
{y:'2007',h:'파리 구석구석',s:'2007년 1월~2월',c:'1월 파리',p:['notre','eif07','louvre','inval','ors07','mont','montp','tuil','opera','pomp']},
{y:'2007',h:'루아르의 성',s:'2007년 2월 10일~11일',c:'2월 고성',v:'car',from:'paris',p:['ambo','luce','chen']},
{y:'2007',h:'제네바에서 피렌체까지',s:'2007년 5월 13일~15일',c:'5월 피사',v:'bus',from:'paris',p:['gen','cham','pisa','flo']},
{y:'2007',h:'로마에서 나폴리까지',s:'2007년 5월 15일~17일',c:'5월 로마',v:'bus',from:'flo',p:['rome','vat','pompei','sor','nap']},
{y:'2007',h:'베네치아에서 뮌헨까지',s:'2007년 5월 18일~19일, 파리까지는 밤기차',c:'5월 베네치아',v:'bus',from:'nap',p:['ven','salz','mun'],to:'paris'},
{y:'2007',h:'다시 베르사유',s:'2007년 5월 26일',c:'5월 베르사유',p:['ver07','verb','verc']}];
const YC={2006:'#e5484d',2007:'#2b62d9'};
const RIDE={car:'<path d="M-25 5V-3Q-24-7-17-8L-9-16H9L17-8Q25-7 25-1V5Z" fill="#6f7682"/><path d="M-13-8L-7-13H-1V-8ZM2-8V-13H8L13-8Z" fill="#dff1fb"/><circle cx="-14" cy="6" r="5" fill="#33303c"/><circle cx="14" cy="6" r="5" fill="#33303c"/>',bus:'<path d="M-29 5V-15Q-29-19-25-19H24Q29-19 29-14V5Z" fill="#ffd42e"/><path d="M-25-15H-15V-6H-25ZM-12-15H-2V-6H-12ZM1-15H11V-6H1ZM14-15H25V-4H14Z" fill="#dff1fb"/><circle cx="-16" cy="6" r="5" fill="#33303c"/><circle cx="16" cy="6" r="5" fill="#33303c"/>',train:'<path d="M-32 5V-15H14Q30-14 32 0V5Z" fill="#2b62d9"/><path d="M-27-11H-18V-4H-27ZM-14-11H-5V-4H-14ZM-1-11H8V-4H-1ZM13-11Q21-10 24-3H13Z" fill="#ffe98a"/><path d="M-36 11H36" stroke-dasharray="5 4"/>'};
const mx=a=>(a+15)*GEO.R,my=b=>2600-Math.log(Math.tan(Math.PI/4+b*Math.PI/360))*180/Math.PI*GEO.R;
for(const p of Object.values(PLACES)){p.x=mx(p.lon);p.y0=my(p.lat)}
// 여행길: 두 곳을 살짝 휜 선으로 이음
const arc=(a,b,n=36)=>{const dx=b.x-a.x,dy=b.y0-a.y0,cx=(a.x+b.x)/2+dy*.13,cy=(a.y0+b.y0)/2-dx*.13;return Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*a.x+2*u*t*cx+t*t*b.x,u*u*a.y0+2*u*t*cy+t*t*b.y0]})};
for(const t of TRIPS)if(t.from){const s=[t.from,...t.p,...(t.to?[t.to]:[])].map(k=>PLACES[k]);t.legs=s.slice(1).map((b,i)=>arc(s[i],b))}
const pathOf=q=>q.length?'M'+q.map(p=>p[0].toFixed(3)+' '+p[1].toFixed(3)).join('L'):'';
// 확대와 이동을 자연스럽게 잇는 길 (van Wijk)
const flight=(a,b)=>{const[x0,y0,w0]=a,[x1,y1,w1]=b,dx=x1-x0,dy=y1-y0,d2=dx*dx+dy*dy,r=1.25;if(d2<1e-9*w0*w0){const S=Math.log(w1/w0)/r;return{T:Math.abs(S),at:t=>[x0+t*dx,y0+t*dy,w0*Math.exp(r*t*S)]}}
 const d1=Math.sqrt(d2),b0=(w1*w1-w0*w0+r**4*d2)/(2*w0*r*r*d1),b1=(w1*w1-w0*w0-r**4*d2)/(2*w1*r*r*d1),r0=Math.log(Math.sqrt(b0*b0+1)-b0),r1=Math.log(Math.sqrt(b1*b1+1)-b1),S=(r1-r0)/r;return{T:S,at:t=>{if(t>=1)return b;const s=t*S,c=Math.cosh(r0),u=w0/(r*r*d1)*(c*Math.tanh(r*s+r0)-Math.sinh(r0));return[x0+u*dx,y0+u*dy,w0*c/Math.cosh(r*s+r0)]}}};
function mapView(e,o){
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,v=E('div','mv_'),ov=E('div','mo'),hd=E('div','mh'),yr=E('b'),ht=E('div'),h2=E('h2'),hs=E('p'),zb=E('div','mz'),tl=E('nav','mt'),ride=E('div','ride');
 v.innerHTML=`<svg class="mw" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="land" d="${GEO.land}"/>${Object.entries(GEO.co).map(([k,d],i)=>`<path class="co k${i}" d="${d}"/>`).join('')}<path class="ln" d="${GEO.line}"/>
 <g class="far">${GEO.mt.map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%3?.72:.95})" d="M-11 7L-3-9 1-3 4-7 11 7Z" fill="#a9b6a0" stroke="#7c8b78" stroke-width="1.300"/><path transform="translate(${x} ${y}) scale(${i%3?.72:.95})" d="M-6-3L-3-9 0-4.500-2.500-3.500Z" fill="#fff"/>`).join('')}</g>
 <path class="lk" d="${GEO.lake}"/><path class="rv" d="${GEO.riv}"/><g class="lo"><path class="park" d="${GEO.wood}"/><path class="rv" d="${GEO.loire}"/></g><g class="pa"><path class="city" d="${GEO.city}"/><path class="park" d="${GEO.park}"/><path class="road" d="${GEO.road}"/><path class="se ma" d="${GEO.marne}"/></g><path class="se" d="${GEO.seine}"/><g class="pa"><path class="isle" d="${GEO.isle}"/><path class="cn_" d="${GEO.canal}"/></g>
 <g class="cname">${[['프랑스',2.1,46.4],['독일',10.1,50.9],['스위스',8.9,46.75],['오스트리아',14.6,47.45],['이탈리아',12.6,43.05]].map(([t,a,b])=>`<text x="${mx(a)}" y="${my(b)}" font-size="${t=='스위스'?13:21}">${t}</text>`).join('')}</g>${TRIPS.map((t,i)=>t.legs?`<path class="rt" data-i="${i}" stroke="${YC[t.y]}" d="${pathOf(t.legs.flat())}"/>`:'').join('')}</svg><svg class="mlines" aria-hidden="true"></svg>`;
 const sv=v.querySelector('.mw'),ls=v.querySelector('.mlines'),rts=[...v.querySelectorAll('.rt')],se=[...v.querySelectorAll('.se')],pa=[...v.querySelectorAll('.pa,.lo')],far=v.querySelector('.far'),cname=v.querySelector('.cname');
 hd.append(yr,ht);ht.append(h2,hs);
 const M=Object.values(PLACES).map(p=>{const m=E('div','mp'),dot=E('i','dot'),lb=E('span','lb'),cd=E('span','cd'),ln=document.createElementNS('http://www.w3.org/2000/svg','line');m.style.setProperty('--c',p.k=='paris'?'#7a3fc0':YC[p.y]);
  if(p.ic){dot.classList.add('ic');dot.innerHTML=`<svg viewBox="-20 -20 40 40">${IC[p.ic]}</svg>`}lb.append(E('b','',p.n),E('em','',p.k=='paris'?p.d:p.y));if(p.p.length)cd.append(E('b','',p.n),E('em','',p.d));
  m.append(dot,lb,cd);m.dataset.k=p.k;ov.append(m);ln.setAttribute('stroke',YC[p.y]||'#000');ls.append(ln);return{p,m,dot,lb,cd,ln,ar:p.p.length?SIZE[p.p[0]][0]/SIZE[p.p[0]][1]:1,mode:'',o:null}}),MK=Object.fromEntries(M.map(q=>[q.p.k,q]));
 for(const[t,a,n]of[['+','크게',()=>zoomBy(2)],['−','작게',()=>zoomBy(.5)],['전체','지도 전체 보기',()=>to(0)]]){const b=E('button','',t);b.type='button';b.setAttribute('aria-label',a);b.onclick=()=>{wake();n()};zb.append(b)}
 let ly='';TRIPS.forEach((t,i)=>{if(t.y&&t.y!=ly){const y=E('span','',ly=t.y);y.style.setProperty('--c',YC[t.y]);tl.append(y)}const b=E('button','',t.c);b.type='button';b.style.setProperty('--c',t.y?YC[t.y]:'#1b1720');b.onclick=()=>{wake();to(i)};t.b=b;tl.append(b)});
 ride.hidden=true;ov.append(ride);v.append(ov);e.append(v,hd,zb,tl);
 for(const w of[zb,tl,v])for(const k of['touchstart','touchend','click'])w.addEventListener(k,x=>x.stopPropagation(),{passive:true});
 let W=1,H=1,U=8,V=null,cur=0,free=0,raf=0,seq=0,gal=null,lastLay=0,seen=null;
 const k=()=>W/V[2],sx=p=>(p.x-V[0])*k()+W/2,sy=p=>(p.y0-V[1])*k()+H/2,deg=()=>Math.min(W,H)/k()/GEO.R;
 const lim=()=>{const X0=mx(-13),X1=mx(27.5),Y0=my(59),Y1=my(34.6),mw=Math.min(X1-X0,(Y1-Y0)*W/H);V[2]=clamp(V[2],.35*Math.max(1,W/H),mw);const h=V[2]*H/W;V[0]=clamp(V[0],X0+V[2]/2,X1-V[2]/2);V[1]=clamp(V[1],Y0+h/2,Y1-h/2)};
 function draw(){const K=k(),h=V[2]*H/W;sv.setAttribute('viewBox',`${V[0]-V[2]/2} ${V[1]-h/2} ${V[2]} ${h}`);const g=deg();se.forEach(p=>p.setAttribute('stroke-width',Math.max(.052,2.6/K)));pa.forEach(p=>p.style.display=g<2.5?'':'none');far.style.opacity=cname.style.opacity=clamp((g-2.5)/3,0,1);rts.forEach(r=>r.style.opacity=g<.6&&+r.dataset.i!=cur?0:'');
  for(const q of M){const x=sx(q.p),y=sy(q.p);q.m.style.transform=`translate(${x}px,${y}px)`;if(q.o){for(const[a,n]of[['x1',x],['y1',y],['x2',x+q.o.x+q.o.w/2],['y2',y+q.o.y+q.o.h/2]])q.ln.setAttribute(a,n.toFixed(1))}}
  if(seen)seat()}
 let rideAt=null;const seat=()=>{if(!rideAt)return;ride.style.transform=`translate(${(rideAt[0]-V[0])*k()+W/2}px,${(rideAt[1]-V[1])*k()+H/2}px) scaleX(${rideAt[2]})`};
 const hit=(a,b,g=0)=>a.x<b.x+b.w+g&&a.x+a.w+g>b.x&&a.y<b.y+b.h+g&&a.y+a.h+g>b.y;
 // 사진과 점을 잇는 선이 다른 사진 뒤로 지나가는지
 const cut=(p,c,r)=>{const x=c.x+c.w/2,y=c.y+c.h/2;for(let i=0;i<=24;i++){const X=p.x+(x-p.x)*i/24,Y=p.y+(y-p.y)*i/24;if(X>r.x&&X<r.x+r.w&&Y>r.y&&Y<r.y+r.h)return true}return false};
 const walls=()=>{const r0=e.getBoundingClientRect();return[hd,zb,tl,$('#ctl')].map(x=>{const r=x.getBoundingClientRect();return{x:r.left-r0.left,y:r.top-r0.top,w:r.width,h:r.height}})};
 // 어떤 곳을 사진으로, 이름으로, 점으로 보여 줄지 정하고 서로 겹치지 않게 놓음
 function layout(){lastLay=performance.now();const g=deg(),tour=cur&&!free,open={paris:g<.9,loire:g<1.6},wl=walls(),pad=U*.8;
  const on=M.filter(q=>tour?TRIPS[cur].p.includes(q.p.k):q.p.g?open[q.p.g]:!(q.p.k in open)||!open[q.p.k]).filter(q=>{const x=sx(q.p),y=sy(q.p);return tour||x>-5&&y>-5&&x<W+5&&y<H+5});
  const set=new Map,card=tour||free&&g<6.6||g<4,P=on.map(q=>({q,x:sx(q.p),y:sy(q.p)})),D=P.map(a=>({x:a.x-U*.8,y:a.y-U*.8,w:U*1.6,h:U*1.6,a}));
  const cap=Math.max(33,U*4.6),box=(q,s)=>{const w=Math.max(s*Math.sqrt(q.ar/1.333),Math.min(s,Math.max(76,U*9)));return{w:w+U*.7,h:w/q.ar+cap+U*.35,iw:w}};
  const put=(L,s)=>{let best=null;for(const ord of[L,[...L].reverse(),[...L].sort((a,b)=>a.y-b.y),[...L].sort((a,b)=>a.x-b.x),[...L].sort((a,b)=>b.y-a.y)]){const got=new Map;let cost=0;for(const a of ord){const b=box(a.q,s);let bc=1e9,bo=null;const c=[];
      if(a.q.o&&free)c.push([a.q.o.x+a.q.o.w/2,a.q.o.y+a.q.o.h/2,-1]);
      for(let r=0;r<19;r++)for(let t=0;t<20;t++){const f=(t/20)*2*Math.PI-Math.PI/2,R=1+r*.16;c.push([Math.cos(f)*(b.w/2+U*2)*R*1.05,Math.sin(f)*(b.h/2+U*2)*R*1.05,0])}
      for(const[ox,oy,z]of c){const q={x:a.x+ox-b.w/2,y:a.y+oy-b.h/2,w:b.w,h:b.h};if(q.x<pad||q.y<pad||q.x+q.w>W-pad||q.y+q.h>H-pad)continue;let d=Math.hypot(ox,oy)+(z?-1e4:0);if(d>=bc)continue;if(wl.some(w=>hit(q,w,U*.6))||D.some(w=>hit(q,w))||[...got.values()].some(w=>hit(q,w,U*.7)))continue;for(const[f,w]of got)if(cut(a,q,w)||cut(f,w,q))d+=U*40;if(d<bc){bc=d;bo=q}}
      if(bo){got.set(a,Object.assign(bo,{iw:b.iw,ox:bo.x-a.x,oy:bo.y-a.y}));cost+=Math.max(0,bc)}}
     const sc=got.size*1e6-cost;if(!best||sc>best.sc)best={got,sc}}return best.got};
  if(card){let got;for(const s of[30,26,23,20,17.5,15.5,13.5,12,10.5,9.3])if((got=put(P.filter(a=>a.q.p.p.length),Math.min(s*U,W*.42))).size==P.length)break;for(const[a,b]of got)set.set(a.q,{mode:'pic',b})}
  // 사진이 못 들어간 곳은 이름, 이름도 안 되면 점
  const used=[...set.values()].map(s=>({x:s.b.x,y:s.b.y,w:s.b.w,h:s.b.h})),pri=['paris','rome','ven','mun','loire','heid','pisa','luz','gen','salz','flo','pompei','bern','cham','inter','nap','vat','sor'];P.sort((a,b)=>(pri.indexOf(a.q.p.k)+99)%99-(pri.indexOf(b.q.p.k)+99)%99);
  const bs=Math.max(17,U*2.3),tags=[];for(const a of P){if(set.has(a.q))continue;const big=a.q.p.ic&&!card,r=big?bs:U*.8,me={x:a.x-r,y:a.y-r,w:2*r,h:2*r};if(big&&used.some(w=>hit(me,w,-4))){set.set(a.q,{mode:'tiny'});continue}used.push(me);tags.push({a,r,big})}
  for(const{a,r,big}of tags){const w=a.q.lb.offsetWidth,h=a.q.lb.offsetHeight,c=[[-w/2,r+2],[-w/2,-r-h-2],[r+3,-h/2],[-r-w-3,-h/2],[-r,-r-h-2],[-r,r+2],[r-w,-r-h-2],[r-w,r+2],[r*.7,-r-h*.7],[-r*.7-w,-r-h*.7]].map(([x,y])=>({x:a.x+x,y:a.y+y,w,h})).find(q=>q.x>4&&q.x+w<W-4&&!wl.some(z=>hit(q,z))&&!used.some(z=>z!==a.me&&hit(q,z,1)));if(c)used.push(c);set.set(a.q,{mode:(big?'pin':'spot')+(c?' name':''),l:c&&[c.x-a.x,c.y-a.y]})}
  for(const q of M){const s=set.get(q),was=q.mode;let md=s?s.mode:'off';if(tour&&seen&&!seen.has(q.p.k))md='off';if(s?.b){const b=s.b;q.o={x:b.ox,y:b.oy,w:b.w,h:b.h};Object.assign(q.cd.style,{transform:`translate(${b.ox}px,${b.oy}px)`,width:b.w+'px',height:b.h+'px'});if(!q.im){q.im=new Image;q.im.alt='';q.im.draggable=false;q.im.src=`m/${q.p.p[0]}.jpg`;q.cd.prepend(q.im);if(q.p.p.length>1)q.cd.append(E('u','',q.p.p.length+'장'))}q.im.style.height=b.iw/q.ar+'px'}else if(md!='off')q.o=null;
   if(s?.l)q.lb.style.transform=`translate(${s.l[0]}px,${s.l[1]}px)`;if(md!=was){q.mode=md;q.m.className='mp '+md;q.ln.style.opacity=md=='pic'?1:0}}draw()}
 const soon=()=>{if(performance.now()-lastLay>140)layout();else{clearTimeout(soon.t);soon.t=setTimeout(()=>e.isConnected&&layout(),150)}};
 const fitTo=i=>{const t=TRIPS[i],q=i?t.p.map(k=>PLACES[k]):null,tall=H>W,a=q?q.map(p=>p.x):[mx(-.4),mx(15.6)],b=q?q.map(p=>p.y0):[my(49.9),my(40.3)];let x0=Math.min(...a),x1=Math.max(...a),y0=Math.min(...b),y1=Math.max(...b);const wl=walls(),L=i?(tall?W*.2:W*.17):W*.05,T=i?wl[0].y+wl[0].h+(tall?H*.13:H*.07):tall?wl[0].y+wl[0].h:H*.07,R=W-(i?(tall?W*.2:W*.17):tall?W*.2:W*.06),B=wl[2].y-(i?H*.13:H*.02),m=i==8?.012*GEO.R:0;x0-=m;x1+=m;y0-=m;y1+=m;const K=Math.min((R-L)/Math.max(1e-6,x1-x0),(B-T)/Math.max(1e-6,y1-y0));const gx=!i&&!tall?Math.min(0,(PLACES.paris.x-(x0+x1)/2)*K+(L+R)/2-(wl[0].x+wl[0].w+U*4)):0;return[(x0+x1)/2+(W/2-(L+R)/2+gx)/K,(y0+y1)/2+(H/2-(T+B)/2)/K,W/K]};
 const live=n=>n==seq&&e.isConnected&&!e.classList.contains('out');
 const tween=(ms,f,n)=>new Promise(r=>{const t0=performance.now(),s=()=>{if(!live(n))return r(0);const t=ms?Math.min(1,(performance.now()-t0)/ms):1;f(t);t<1?raf=requestAnimationFrame(s):r(1)};s()});
 const ease=t=>t<.5?4*t**3:1-(2-2*t)**3/2;
 async function to(i,first){const n=++seq,t=TRIPS[i];closeGal();cur=i;free=0;seen=new Set;rideAt=null;ride.hidden=true;clearTimeout(soon.t);
  yr.textContent=t.y||'';yr.style.display=t.y?'':'none';hd.style.setProperty('--c',YC[t.y]||'#1b1720');h2.textContent=t.h;hs.textContent=t.s;TRIPS.forEach((x,j)=>x.b.setAttribute('aria-pressed',i==j));const b=t.b;tl.scrollTo({left:b.offsetLeft-tl.clientWidth/2+b.offsetWidth/2,behavior:calm||first?'auto':'smooth'});
  M.forEach(q=>{q.mode='off';q.m.className='mp off';q.ln.style.opacity=0});rts.forEach(r=>{const j=+r.dataset.i;r.classList.toggle('dimr',!!i&&j!=i);r.setAttribute('d',i&&j==i&&t.legs?'':pathOf(TRIPS[j].legs.flat()))});
  const g=fitTo(i);if(first||calm){V=g;lim();draw()}else{const f=flight(V,g);if(!await tween(clamp(f.T*620,500,2300),q=>{V=f.at(ease(q));draw()},n))return;V=g;lim();draw()}
  layout();if(!i){seen=null;layout();return}
  const rt=rts.find(r=>+r.dataset.i==i),done=[];
  if(t.v)ride.hidden=false;
  const legs=t.legs||t.p.map(()=>null);
  for(let j=0;j<legs.length;j++){const l=legs[j],to_=t.p[j];if(l){const kind=to_?t.v:'train';ride.innerHTML=`<svg viewBox="-38 -22 76 36">${RIDE[kind]}</svg>`;if(!await tween(calm?0:to_?950:1700,q=>{const z=ease(q)*(l.length-1),a=Math.min(l.length-2,Math.floor(z)),u=z-a,p=[l[a][0]+(l[a+1][0]-l[a][0])*u,l[a][1]+(l[a+1][1]-l[a][1])*u];rideAt=[...p,l.at(-1)[0]<l[0][0]?-1:1];seat();rt.setAttribute('d',pathOf([...done,...l.slice(0,a+1),p]))},n))return;done.push(...l)}
   if(to_){seen.add(to_);sound('snap');layout();if(!await tween(calm?0:l?450:520,()=>{},n))return}}
  if(t.to||H>W)ride.hidden=true;seen=null;layout()}
 const user=()=>{seq++;if(seen){seen=null;const t=TRIPS[cur];if(t.legs)rts.find(r=>+r.dataset.i==cur).setAttribute('d',pathOf(t.legs.flat()))}ride.hidden=true;rideAt=null;free=1};
 const zoomAt=(f,x,y)=>{const K0=k(),wx=V[0]+(x-W/2)/K0,wy=V[1]+(y-H/2)/K0;V[2]/=f;lim();const K=k();V[0]=wx-(x-W/2)/K;V[1]=wy-(y-H/2)/K;lim()};
 async function fly(g){user();const n=seq,f=flight(V,g);if(await tween(calm?0:clamp(f.T*620,250,2000),q=>{V=f.at(ease(q));lim();draw();soon()},n))layout()}
 function zoomBy(f){const s=[...V];zoomAt(f,W/2,H/2);const g=[...V];V=s;fly(g)}
 // 여러 장 보기
 function openGal(p){closeGal();user();gal=E('div','mg');const h=E('header');h.append(E('h2','',p.n),E('p','',p.d));const b=E('div','box');gal.append(h,b,E('i','mx','✕'));e.append(gal);photos(b,p.p.map(q=>[q]));requestAnimationFrame(()=>gal?.classList.add('in'))}
 function closeGal(){gal?.remove();gal=null}
 const pt=new Map;let mv=0,z0=null;const mid_=()=>{const[a,b]=[...pt.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,d:0}},xy=q=>{const r=v.getBoundingClientRect();return{x:q.clientX-r.left,y:q.clientY-r.top}};
 v.addEventListener('pointerdown',q=>{if(q.button)return;if(!pt.size)mv=0;else mv=1;pt.set(q.pointerId,xy(q));try{v.setPointerCapture(q.pointerId)}catch{}z0={...mid_(),sx:q.clientX,sy:q.clientY,el:q.target,t:Date.now()}});
 v.addEventListener('pointermove',q=>{if(!pt.has(q.pointerId))return;if(!mv&&Math.hypot(q.clientX-z0.sx,q.clientY-z0.sy)<9)return;if(!mv||!free)user();mv=1;pt.set(q.pointerId,xy(q));const m=mid_(),K=k();V[0]-=(m.x-z0.x)/K;V[1]-=(m.y-z0.y)/K;lim();if(m.d&&z0.d)zoomAt(m.d/z0.d,m.x,m.y);draw();soon();Object.assign(z0,m)});
 for(const n of['pointerup','pointercancel'])v.addEventListener(n,q=>{if(!pt.delete(q.pointerId))return;if(pt.size)return Object.assign(z0,mid_());if(mv||n!='pointerup'){soon();return}if(Date.now()-z0.t>900)return;wake();const m=z0.el.closest?.('.mp');
   if(!m)return tap(q.clientX,q.clientY,null);const p=PLACES[m.dataset.k];if(z0.el.closest('.cd'))return openGal(p);
   if(p.k=='paris')return to(1);if(p.k=='loire')return to(4);if(!cur&&!free)return to(TRIPS.findIndex(t=>t.p?.includes(p.k)));p.p.length&&(deg()<4?openGal(p):fly([p.x,p.y0,Math.max(2.6*GEO.R,2.6*GEO.R*W/H)]))});
 v.addEventListener('wheel',q=>{q.preventDefault();user();const p=xy(q);zoomAt(Math.exp(-clamp(q.deltaY,-120,120)*(q.ctrlKey?.012:.0028)),p.x,p.y);draw();soon()},{passive:false});
 e.nav=d=>{if(gal){closeGal();return true}const i=cur+d;if(i<0||i>=TRIPS.length)return false;to(i);return true};e.zoomBy=zoomBy;e.esc=()=>gal?(closeGal(),true):false;
 watch(v,()=>{const w=v.clientWidth,h=v.clientHeight;if(w<50||h<50||w==W&&h==H)return;W=w;H=h;U=innerWidth>innerHeight?Math.min(innerWidth/100,innerHeight/56.2):Math.min(innerWidth*.0175,innerHeight/100);ls.setAttribute('viewBox',`0 0 ${W} ${H}`);to(cur,1)});
}
