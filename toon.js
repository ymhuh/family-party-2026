// 만화 엔진: 몸은 코드로 그리고 얼굴은 h/*.webp. 모든 장면은 시간 t만 넣으면 그려짐
const INK='#1b1720',SKIN='#ffd800',HEADH=215;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=v=>v*v*(3-2*v),mix=(a,b,k)=>a+(b-a)*k,win=(t,a,b,f=.2)=>Math.min(seg(t,a,a+f),1-seg(t,b-f,b)),pop=v=>v<=0?0:1+2.7*(v-1)**3+1.7*(v-1)**2,N=v=>(+v).toFixed(1);
const st=(w=6)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const box=(x,y,w,h,f,r=0,s=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s?st(s):''}/>`;
const wide=(y,h,f)=>`<rect x="-3000" y="${y}" width="7600" height="${h}" fill="${f}"/>`;
const label=(x,y,s,t,f=INK,a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="${f}">${t}</text>`;
// 지어낸 인물(사장님, 판매원)은 얼굴도 코드로 그림. o=1이면 입 벌림
const eyes=(y,ex=0)=>[120,224].map(x=>`<circle cx="${x}" cy="${y}" r="48" fill="#fff" ${st(7)}/><circle cx="${x+ex}" cy="${y+4}" r="13" fill="${INK}"/>`).join('');
const ears=`<path d="M52 236Q4 220 8 280Q14 336 58 322ZM292 236Q340 220 336 280Q330 336 286 322Z" fill="${SKIN}" ${st(7)}/><path d="M26 268q16-14 18 14M318 268q-16-14-18 14" fill="none" ${st(5)}/>`;
const nose=`<path d="M168 262Q136 312 172 326Q204 332 206 302" fill="${SKIN}" ${st(7)}/>`;
const maw=(y,o)=>o?`<path d="M112 ${y}Q172 ${y+22} 236 ${y}Q232 ${y+58} 172 ${y+60}Q116 ${y+58} 112 ${y}Z" fill="${INK}" ${st(6)}/><path d="M122 ${y+5}Q172 ${y+24} 226 ${y+5}L222 ${y+20}Q172 ${y+36} 126 ${y+20}Z" fill="#fff"/><ellipse cx="172" cy="${y+48}" rx="28" ry="10" fill="#ff8f8a"/>`:`<path d="M116 ${y+8}Q172 ${y+34} 232 ${y+4}" fill="none" ${st(7)}/>`;
HEADS.boss={w:344,h:460,chin:454,cx:172,eyes:[[120,236],[224,236]],er:48,svg:o=>`${ears}<path d="M44 236Q30 60 172 52Q314 60 300 236L312 350Q300 452 172 454Q44 452 32 350Z" fill="${SKIN}" ${st(8)}/><path d="M42 250Q22 220 30 170Q44 128 66 126Q56 180 62 236ZM302 250Q322 220 314 170Q300 128 278 126Q288 180 282 236Z" fill="#9aa0aa" ${st(7)}/><path d="M120 66Q150 16 214 44M140 60Q180 26 226 62" fill="none" ${st(7)}/><path d="M76 176L152 190M268 176L192 190" fill="none" stroke="#6b7079" stroke-width="20" stroke-linecap="round"/>${eyes(236)}${nose}<path d="M172 338Q112 322 94 366Q134 376 172 358Q210 376 250 366Q232 322 172 338Z" fill="#9aa0aa" ${st(6)}/>${maw(372,o)}`};
HEADS.sales={w:344,h:460,chin:454,cx:172,eyes:[[120,240],[224,240]],er:48,svg:o=>`${ears}<path d="M54 236L58 120H286L290 236L282 370Q240 452 172 454Q104 452 62 370Z" fill="${SKIN}" ${st(8)}/><path d="M50 240Q30 90 96 50Q190-6 286 50Q330 110 294 240L280 160Q250 112 180 122Q110 110 66 160Z" fill="#5a3521" ${st(8)}/><path d="M92 92Q170 40 262 82M96 118Q176 72 268 116" fill="none" stroke="#8b5a3c" stroke-width="7" stroke-linecap="round"/><path d="M84 178Q118 158 150 174M260 178Q226 158 194 174" fill="none" stroke="#5a3521" stroke-width="13" stroke-linecap="round"/>${eyes(240)}${nose}<path d="M168 348Q136 356 106 338M178 348Q210 356 240 338" fill="none" stroke="#5a3521" stroke-width="9" stroke-linecap="round"/>${maw(366,o)}`};
const head=k=>HEADS[k]?k:({dad:'dad96',mom:'mom96',by:'mom96',by06:'mom96',ym06:'ym',aunt:'mom96',by01:'by06',by03:'by06',by15:'by',ym01:'ym06',ym04:'ym06',ym18:'ym',mom01:'mom96',dad01:'dad96'})[k];

/* ---------- 사람 ---------- */
const DECO={
 tee:()=>`<path d="M-20-206q20 20 40 0" fill="${SKIN}" ${st(5)}/>`,
 x:()=>`<path d="M-20-206q20 20 40 0" fill="${SKIN}" ${st(5)}/><path d="M-16-168l32 42M16-168l-32 42" stroke="#fff" stroke-width="13"/>`,
 shirt:()=>`<path d="M-22-207L0-176 22-207" fill="#fff" ${st(5)}/><path d="M0-176V-96" ${st(4)}/><circle cx="9" cy="-150" r="3.5" fill="${INK}"/><circle cx="9" cy="-122" r="3.5" fill="${INK}"/>`,
 suit:()=>`<path d="M-24-208L0-140 24-208" fill="#fff" ${st(5)}/><path d="M-8-188H8L12-150 0-136-12-150Z" fill="#e5484d" ${st(4)}/><path d="M-24-208L-34-168 0-136 34-168 24-208M0-136V-94" fill="none" ${st(4)}/>`,
 knit:()=>`<path d="M-42-150l12-13 12 13 12-13 12 13 12-13 12 13 12-13" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`,
 stripe:()=>`<path d="M-42-170H42M-44-146H44M-45-122H45" stroke="#fff" stroke-width="9"/>`,
 dress:c=>`<path d="M-44-112H44L68-44Q0-28-68-44Z" fill="${c.top}" ${st()}/><path d="M-20-206q20 20 40 0" fill="${SKIN}" ${st(5)}/>${[-28,4,32,-8].map((x,i)=>`<circle cx="${x}" cy="${-165+i*31}" r="6" fill="#fff"/>`).join('')}`,
 bib:()=>`<path d="M-30-204Q0-176 30-204L34-172Q0-128-34-172Z" fill="#fff" ${st(5)}/><circle cx="0" cy="-166" r="8" fill="#ff8fa8"/>`,
 tank:()=>`<path d="M-24-208Q0-168 24-208" fill="${SKIN}" ${st(5)}/><circle cx="-12" cy="-134" r="13" fill="#fff" ${st(4)}/><circle cx="14" cy="-126" r="10" fill="#fff" ${st(4)}/>`,
 parka:()=>`<path d="M-52-200Q-30-226 0-204Q30-226 52-200Q34-170 0-184Q-34-170-52-200Z" fill="#b89a78" ${st(5)}/><path d="M0-184V-90M-34-128h18M16-128h18" ${st(4)}/>`,
 apron:()=>`<path d="M-28-186H28V-150H40L46-60Q0-46-46-60L-40-150H-28Z" fill="#fff" ${st(5)}/><path d="M-18-112H18V-86H-18Z" fill="#ffb3c0" ${st(4)}/>`};
const limb=(n,col,w)=>`<path class="${n}" fill="none" stroke="${INK}" stroke-width="${w+11}" stroke-linecap="round" stroke-linejoin="round"/><path class="${n}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function person(c){
 const k=head(c.head),h=HEADS[k],hs=HEADH/h.h*(c.hs||1),e=document.createElementNS('http://www.w3.org/2000/svg','g'),lids=h.eyes.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${h.er}" fill="${c.skin||SKIN}" stroke="${INK}" stroke-width="6"/><path d="M${x-h.er*.8} ${y+6}q${h.er*.8} ${h.er*.5} ${h.er*1.6} 0" fill="none" ${st(8)}/>`).join('');
 const shoe=`<path d="M-17 4v-12q3-15 17-14q20 1 27 26z" fill="${c.shoe||'#fff'}" ${st(5)}/>`,spoon=`<g class="sp" display="none"><path d="M0 0L${-34} ${46}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0L${-34} ${46}" stroke="#d9dde3" stroke-width="6" stroke-linecap="round"/><ellipse cx="-39" cy="54" rx="13" ry="17" fill="#d9dde3" ${st(4)}/><circle class="bite" cx="-39" cy="50" r="12" fill="#e2572b" ${st(4)}/></g>`;
 const sitting=c.baby?[-1,1].map(d=>`<path d="M${d*22} -104Q${d*44} -112 ${d*66} -96" fill="none" stroke="${INK}" stroke-width="41" stroke-linecap="round"/><path d="M${d*22} -104Q${d*44} -112 ${d*66} -96" fill="none" stroke="${c.leg}" stroke-width="30" stroke-linecap="round"/><ellipse cx="${d*76}" cy="-100" rx="17" ry="22" fill="${c.shoe}" ${st(5)}/>`).join(''):'';
 e.innerHTML=`<g ${c.noleg||c.baby?'display="none"':''}>${limb('lL',c.leg,24)}${limb('lR',c.leg,24)}<g class="fL">${shoe}</g><g class="fR">${shoe}</g></g><g class="up">${limb('aL',c.sleeve||c.top,20)}<path d="M-38-206Q0-216 38-206L48-94Q0-82-48-94Z" fill="${c.top}" ${st()}/>${(DECO[c.kind]||DECO.tee)(c)}${sitting}<g class="hd"><g transform="scale(${hs}) translate(${-h.cx} ${-h.chin+20})">${h.svg?`<g class="m0">${h.svg(0)}</g><g class="m1">${h.svg(1)}</g>`:`<image class="m0" href="h/${k}.webp" width="${h.w}" height="${h.h}"/><image class="m1" href="h/${k}_o.webp" width="${h.w}" height="${h.h}"/>`}<g class="lid">${lids}</g><g class="puff"><circle cx="${h.cx-82}" cy="${h.chin-95}" r="38" fill="${SKIN}" ${st(7)}/><circle cx="${h.cx+82}" cy="${h.chin-95}" r="38" fill="${SKIN}" ${st(7)}/></g></g><g transform="translate(0 ${N(-(h.chin-34)*hs)})"><g class="knot" display="none"><path d="M-12 0Q-20-34-62-52Q-34-60-26-50Q-34-84-20-98Q-8-78-2-62Q6-92 28-100Q26-74 18-52Q44-66 64-50Q24-36 12 0Z" fill="#26232c" ${st(5)}/><rect x="-19" y="-14" width="38" height="17" rx="8" fill="#e4e8f0" ${st(4)}/><circle cx="-8" cy="-6" r="3" fill="#ff7eb0"/><circle cx="8" cy="-6" r="3" fill="#ff7eb0"/></g></g></g>${limb('aR',c.sleeve||c.top,20)}<g class="hL">${spoon}<circle r="15" fill="${c.skin||SKIN}" ${st(5)}/></g><g class="hR">${spoon}<circle r="15" fill="${c.skin||SKIN}" ${st(5)}/></g></g>`;
 const q=s=>e.querySelector(s),qa=s=>e.querySelectorAll(s),el={up:q('.up'),hd:q('.hd'),m0:q('.m0'),m1:q('.m1'),lid:q('.lid'),puff:q('.puff'),tk:q('.knot'),fL:q('.fL'),fR:q('.fR'),hL:q('.hL'),hR:q('.hR'),lL:qa('.lL'),lR:qa('.lR'),aL:qa('.aL'),aR:qa('.aR'),spL:q('.hL .sp'),spR:q('.hR .sp'),btL:q('.hL .bite'),btR:q('.hR .bite')};
 const show=(x,v)=>v?x.removeAttribute('display'):x.setAttribute('display','none');
 return{c,g:e,top:(HEADH*(c.hs||1)*Math.min(1,(h.chin+6)/h.h)+195-(c.baby?78:0)),set(p){
  show(e,!p.hide);if(p.hide)return;
  e.setAttribute('transform',`translate(${N(p.x)} ${N(p.y)}) scale(${(p.s*p.flip*(2-p.sq)).toFixed(3)} ${(p.s*p.sq).toFixed(3)}) rotate(${N(p.lean)})`);
  const up=c.baby?78:p.sit*40;el.up.setAttribute('transform',`translate(0 ${N(up)})`);
  for(const[n,f,d,ph]of[['lL','fL',-1,0],['lR','fR',1,Math.PI]]){const w=p.walk,sw=Math.sin(p.ph+ph),hx=d*20,hy=-98+up,fx=d*(22+p.sit*12)+sw*40*w+(p.legs||0)*d*26,fy=-14-Math.max(0,Math.cos(p.ph+ph))*24*w-(p.legs||0)*20,cx=(hx+fx)/2+d*(6+p.sit*26),cy=(hy+fy)/2-p.sit*18;el[n].forEach(x=>x.setAttribute('d',`M${N(hx)} ${N(hy)}Q${N(cx)} ${N(cy)} ${N(fx)} ${N(fy)}`));el[f].setAttribute('transform',`translate(${N(fx)} ${N(fy+10)}) scale(${w>.2?1:d} 1)`)}
  for(const[n,hn,d,a,tg]of[['aL','hL',-1,p.aL,p.hL],['aR','hR',1,p.aR,p.hR]]){const sx=d*36,sy=-188,r=a*Math.PI/180,L=98+54*clamp((Math.abs(a)-85)/45),hx=tg?tg[0]:sx+d*Math.sin(r)*L,hy=tg?tg[1]-up:sy+Math.cos(r)*L,b=tg?26:18,mx=(sx+hx)/2+d*b*Math.abs(Math.cos(r)),my=(sy+hy)/2+b*.6;el[n].forEach(x=>x.setAttribute('d',`M${sx} ${sy}Q${N(mx)} ${N(my)} ${N(hx)} ${N(hy)}`));el[hn].setAttribute('transform',`translate(${N(hx)} ${N(hy)}) rotate(${N(tg&&tg[2]||0)})`)}
  show(el.spL,p.spL);show(el.spR,p.spR);show(el.btL,p.spL>1);show(el.btR,p.spR>1);
  el.hd.setAttribute('transform',`translate(0 ${N(-200+p.hy)}) rotate(${N(p.rot)})`);const o=p.m>.32;show(el.m0,!o);show(el.m1,o);show(el.lid,p.lid);show(el.puff,p.puff);show(el.tk,p.tk>0);if(p.tk>0)el.tk.setAttribute('transform',`scale(${N(p.tk*10)/10})`)}}}

/* ---------- 배경 부품 ---------- */
const eiffel=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9-520H9L18-330 34-220 62-110 104 0H56Q0-92-56 0H-104L-62-110-34-220-18-330Z" fill="#a9744f" ${st(6)}/><path d="M-22-330H22M-38-220H38M-66-110H66M-16-330L30-226M16-330L-30-226M-32-220L56-116M32-220L-56-116" fill="none" ${st(4)}/><path d="M0-520V-570" ${st(6)}/></g>`;
const haus=(x,c,n=0)=>`<g transform="translate(${x} 600)">${box(-150,-330,300,330,c,4)}<path d="M-162-330L-130-410H130L162-330Z" fill="#5d6f92" ${st()}/>${[-95,0,95].map(q=>[-285,-180].map(w=>`<rect x="${q-26}" y="${w}" width="52" height="74" rx="4" fill="#bfe6ff" ${st(5)}/><path d="M${q-34} ${w+80}h68" ${st(6)}/>`).join('')+`<rect x="${q-16}" y="-385" width="32" height="40" rx="14" fill="#fff3b0" ${st(4)}/>`).join('')}<path d="M-150-66H150L164-34H-164Z" fill="${n%2?'#e5484d':'#2f8f83'}" ${st()}/>${box(-28,-34,56,34,'#4b3a35',0,5)}</g>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${box(-15,-120,30,124,'#8a5a3b',4)}<path d="M-20-110Q-120-110-104-200Q-128-290-34-300Q0-360 50-300Q132-290 104-200Q124-108 20-110Z" fill="#58b368" ${st()}/><path d="M-50-230q22 18 44 0M14-190q22 18 44 0" fill="none" stroke="#3e8f4d" stroke-width="7" stroke-linecap="round"/></g>`;
const pisa=(x,y)=>`<g transform="translate(${x} ${y}) rotate(9)">${[0,1,2,3,4].map(i=>`${box(-66,-92-i*82,132,82,'#fff6e2',3)}${[-42,-14,14,42].map(q=>`<path d="M${q-9} ${-14-i*82}v-40q9-16 18 0v40z" fill="#c9b89a" ${st(3.5)}/>`).join('')}`).join('')}${box(-48,-462,96,52,'#fff6e2',3)}<path d="M-74 0H74" ${st(10)}/></g>`;
const cloud=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-90 0q-44-4-34-40q8-30 44-24q10-44 58-38q36 4 42 36q50-10 58 26q4 36-34 40z" fill="#fff"/>`;
const room=(tint,cal)=>`${wide(-2000,2640,tint)}${wide(640,3000,'#b9774a')}${wide(628,14,INK)}`;
// 우리 집 거실: 진짜 집 사진(2026-12-28)대로. 줄무늬 벽지, 회색 가죽 소파, 인터폰, 블라인드, 리클라이너
const LEA='#b1ae9f',LEB='#a3a091',LED='#87847a',LEC='#d3ccbe';
const seam=(d,w=4,c=LED)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const range=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const sofa=`<rect x="196" y="770" width="1190" height="44" rx="20" fill="${INK}" opacity=".22"/>${[300,634,968].map(x=>`${box(x,470,334,250,LEA,26,7)}${seam(`M${x+167} 512V690M${x+24} 604Q${x+90} 616 ${x+167} 604T${x+310} 604M${x+167} 604l-20-15M${x+167} 604l20-15`)}${box(x-2,424,338,82,LEB,34,7)}${seam(`M${x+36} 446Q${x+167} 436 ${x+298} 446`,5,'#c9c6b8')}`).join('')}${box(262,752,1078,44,LEB,10,7)}${box(286,690,614,78,LEA,24,7)}${box(900,690,418,78,LEA,24,7)}${seam('M350 728Q450 742 593 728T836 728M593 704V752M960 728Q1040 742 1109 728T1258 728M1109 704V752')}`;
// 소파 팔걸이는 앉은 사람 앞에
const seat=`<path d="M206 796V640Q206 560 268 556Q336 556 340 640V796Z" fill="${LEA}" ${st(7)}/><path d="M232 640Q238 588 270 586" fill="none" stroke="#c9c6b8" stroke-width="6" stroke-linecap="round"/><path d="M1262 796V640Q1266 560 1330 556Q1396 560 1396 640V796Z" fill="${LEA}" ${st(7)}/><path d="M1290 640Q1294 588 1328 586" fill="none" stroke="#c9c6b8" stroke-width="6" stroke-linecap="round"/>`;
// 발받침과 1인용 리클라이너
const stool=`<g transform="translate(36 162) scale(.8)">${box(-34,738,214,74,LEB,14,7)}${box(-46,676,82,78,LEC,18,7)}${box(36,676,156,78,LEC,18,7)}${seam('M58 714Q88 724 114 714T170 714M114 690V740',4,'#a59e90')}</g>`;
const recl=`<g transform="translate(272 162) scale(.8)"><path d="M1470 700L1492 500Q1500 446 1552 446H1640Q1692 446 1694 500V720Z" fill="${LEC}" ${st(7)}/>${seam('M1520 520Q1590 536 1664 520M1514 610Q1590 626 1670 610',4,'#a59e90')}${box(1462,730,226,82,LEC,18,7)}${box(1456,686,238,60,'#ddd7ca',20,7)}<path d="M1418 812V676Q1420 622 1452 622Q1486 624 1486 676V812ZM1672 812V676Q1674 622 1708 622Q1742 624 1742 676V812Z" fill="${LEC}" ${st(7)}/></g>`;
const inter=`${box(1322,250,132,96,'#fdfcf8',8,6)}${box(1342,268,82,56,'#fff',5,4)}${box(1354,280,54,32,'#26232c',2,3)}<path d="M1436 276v2M1436 290v2M1436 304v2" stroke="#e08a5a" stroke-width="6" stroke-linecap="round"/>${box(1326,374,30,44,'#fff',4,4)}${box(1331,379,20,14,'#3b3844',1,0)}<circle cx="1341" cy="405" r="6" fill="#d9d4c8" ${st(3)}/>${box(1404,374,42,42,'#f1e6bd',4,4)}<path d="M1425 376V414M1406 395H1444" ${st(3)}/>`;
const plate=x=>`${box(x,112,28,46,'#efe3bd',4,4)}<path d="M${x+9} 126h1M${x+19} 126h1M${x+9} 144h1M${x+19} 144h1" ${st(5)}/>`;
const lampW=`<path d="M1398 104H1458V166Q1428 178 1398 166Z" fill="#fffaf0" ${st(5)}/><path d="M1426 128l5 14" stroke="#6f8a6c" stroke-width="6" stroke-linecap="round"/>`;
const stripes=(a,n,d=75)=>`<path d="${range(n,i=>`M${a+i*d} 60V640`)}" stroke="#d3bbad" stroke-width="17"/><path d="${range(n,i=>`M${a+i*d-15} 60V640M${a+i*d+15} 60V640`)}" stroke="#bfc3c0" stroke-width="4"/>`;
const blinds=`<rect x="-900" y="66" width="1002" height="614" fill="#b08c6c"/><path d="${range(28,i=>`M${-880+i*36} 66V680`)}" stroke="#94714f" stroke-width="7"/><path d="${range(28,i=>`M${-868+i*36} 66V680`)}" stroke="#c7a585" stroke-width="6"/><path d="M102 66V680" ${st(6)}/>`;
const hall=`${box(1496,96,98,552,'#c79a68',0,6)}${box(1512,112,66,536,'#a87a4c',0,4)}<path d="M1562 112H1578V648H1562Z" fill="#33304a"/><path d="M1534 402h20" ${st(8)}/><path d="M1840 60V648" ${st(5)}/><rect x="1842" y="84" width="2800" height="564" fill="#eceae6"/><path d="M1842 84H4600M1960 84V648M2200 84V648M2440 84V648" fill="none" ${st(5)}/><circle cx="1960" cy="392" r="30" fill="#b9bcc0" ${st(5)}/><path d="M1960 362V422" ${st(4)}/>`;
const ceil=`${wide(-3000,3064,'#efe6db')}<path d="M-3000-2000H4600V-190H-3000Z" fill="#e2d8cc"/><path d="M-160-190L60-70H1540L1760-190Z" fill="#f8f2e9" ${st(5)}/><path d="M-3000-190H-160M1760-190H4600" ${st(5)}/><path d="M-160-190H1760V-1500H-160Z" fill="#d9d3d0"/><path d="M-160-190V-1500M1760-190V-1500M-160-190H1760" fill="none" ${st(5)}/><rect x="560" y="-420" width="480" height="120" rx="18" fill="#fffdf4" ${st(6)}/>${wide(20,44,'#fbf6ee')}${wide(17,5,INK)}${wide(62,5,INK)}`;
const floor=`${wide(640,3000,'#dfa862')}<path d="${range(9,i=>`M-3000 ${700+i*52+i*i*7}H4600`)}" stroke="#c98f4b" stroke-width="4"/><path d="${range(9,i=>range(17,j=>`M${-900+j*230+(i%2)*115+(i%3)*30} ${i?700+(i-1)*52+(i-1)**2*7:652}V${700+i*52+i*i*7}`))}" stroke="#c98f4b" stroke-width="4"/>${wide(626,20,'#e9d3b4')}${wide(623,5,INK)}${wide(645,4,INK)}`;
const homeRoom=(bl=1)=>`${wide(-2000,2700,'#efdfd3')}${stripes(-1000+45,34)}${hall}${ceil}${floor}${bl?blinds:''}${plate(196)}${plate(1330)}${lampW}${inter}`;
// 서 있는 장면은 소파를 뒤로 물림. dx 만큼 오른쪽으로 옮길 수 있음
const homeBack=(dx=0)=>`<g transform="translate(${96+dx} 40) scale(.88)">${dx?'':stool}${recl}${sofa}${seat}</g>`;
const living=homeRoom()+homeBack();

/* ---------- 배우 ---------- */
const CAST={
 dad96:{head:'dad96',top:'#26232c',leg:'#5b86c9',shoe:'#fff',kind:'x'},mom96:{head:'mom96',top:'#d8343f',leg:SKIN,shoe:'#26232c',kind:'dress',s:.95},
 dadS:{head:'dad96',top:'#9fb9d6',leg:'#4b4a57',shoe:'#4b3a35',kind:'shirt'},momS:{head:'mom96',top:'#ef6f8f',leg:SKIN,shoe:'#fff',kind:'dress',s:.95},
 dadT:{head:'dad96',top:'#3f7fd6',leg:'#c9b083',shoe:'#fff',kind:'shirt'},momT:{head:'mom96',top:'#f28b50',leg:'#4b5a86',shoe:'#fff',kind:'knit',s:.95},
 dad:{head:'dad',top:'#7fb2e5',leg:'#4b4a57',shoe:'#4b3a35',kind:'shirt'},mom:{head:'mom',top:'#6d8b4e',leg:'#2f2c3a',shoe:'#fff',kind:'knit',s:.95},
 ym:{head:'ym',top:'#26232c',leg:'#8b93a6',shoe:'#fff',kind:'tee',s:1.04},by:{head:'by',top:'#fff',sleeve:'#fff',leg:'#4b5a86',shoe:'#e5484d',kind:'tee',s:.95,hs:1.16},
 ym06:{head:'ym06',top:'#5fa8a0',leg:'#4b5a86',shoe:'#fff',kind:'stripe',s:.76,hs:1.14},by06:{head:'by06',top:'#e85a9b',leg:'#fff',shoe:'#e5484d',kind:'dress',s:.62,hs:1.28},
 // 나이대별: 아기(앉음) → 꼬마 → 초등(ym06, by06) → 중고등 → 지금
 by01:{head:'by01',top:'#2fa39b',leg:SKIN,shoe:SKIN,sleeve:SKIN,kind:'bib',s:.42,hs:1.95,baby:1},by03:{head:'by03',top:'#f6a5c0',leg:'#8c7bd1',shoe:'#fff',kind:'stripe',s:.52,hs:1.5},by15:{head:'by15',top:'#2f4a86',leg:'#26232c',shoe:'#fff',kind:'parka',s:.9,hs:1.04},
 ym01:{head:'ym01',top:'#3f6fc4',leg:SKIN,shoe:SKIN,sleeve:'#f7b8cf',kind:'bib',s:.44,hs:1.75,baby:1},ym04:{head:'ym04',top:'#8fd0ee',sleeve:SKIN,leg:'#e5484d',shoe:'#fff',kind:'tank',s:.6,hs:1.36},ym18:{head:'ym18',top:'#34313d',leg:'#6b7280',shoe:'#fff',kind:'parka',s:1},
 mom01:{head:'mom01',top:'#fff4f6',leg:'#fff4f6',shoe:'#ffb3c0',kind:'bib',s:.42,hs:1.75,baby:1},dad01:{head:'dad01',top:'#ffe9c2',leg:'#ffe9c2',shoe:'#8a5a3b',kind:'bib',s:.44,hs:1.75,baby:1},
 aunt:{head:'aunt',top:'#a06cc4',leg:'#4b4a57',shoe:'#e5484d',kind:'apron',s:.96},
 dadO:{head:'dad96',top:'#3a4663',leg:'#3a4663',shoe:'#26232c',kind:'suit'},boss:{head:'boss',top:'#6b4a3a',leg:'#4b3a35',shoe:'#26232c',kind:'suit',hs:1.06},sales:{head:'sales',top:'#2f8f83',leg:'#26232c',shoe:'#26232c',kind:'suit'}};
const A=(id,x,y,o={})=>({id,...CAST[id],x,y,...o});

/* ---------- 장면 ---------- */
const SC={};
// 오프닝: 거실 소파
const couch=(lines,extra)=>({bg:homeRoom()+stool+recl+sofa,seat,who:[A('ym',455,806,{sit:1}),A('dad',690,806,{sit:1}),A('mom',925,806,{sit:1}),A('by',1150,806,{sit:1})],lines,...extra});
SC.open=couch([
 {w:'ym',s:['자, 시작합니다!'],g:3.6,cam:[640,520,1150],cap:'2026년 12월 31일, 우리 집 거실'},
 {w:'dad',s:['오늘 무슨 날이야?'],g:.25,cam:[700,520,1150]},
 {w:'ym',s:['결혼 30주년 겸 환갑 겸','송년회 겸 가족 행사요!'],g:.25,cam:[640,520,1150],m:'hero'},
 {w:'mom',s:['그걸 한 번에??'],g:.25,cam:[840,520,1100],r:['dad']},
 {w:'by',s:['왜 나만','놔두고 가~~!!'],g:.7,d:2,big:1,m:'why',at:[1330,330]},
 {w:'mom',s:['보영아, 뛰지 마!'],g:1.1,m:'end'},
 {w:'by',s:['이제 틀어요!'],g:.3,m:'go'}],{tail:1.2,
 at(t,P,T){const run=(p,from,a,b)=>{const k=seg(t,a,b);p.x=mix(from,p.x,k);if(k<1){p.walk=1;p.ph=t*16;p.sit=0;p.aL=40*Math.sin(p.ph);p.aR=-p.aL;p.y-=Math.abs(Math.sin(p.ph))*10}else{const j=seg(t,b,b+.35);p.sit=ease(j);p.sq*=1-Math.sin(j*Math.PI)*.12}};
  run(P.dad,-250,.5,1.5);run(P.mom,1850,.9,1.9);run(P.ym,-250,1.5,2.5);
  const b=P.by,a=T.why.a,j=T.why.b+.1;b.hide=t<a-.1;const k=seg(t,a,T.why.b);b.x=mix(1900,1420,ease(k));b.sit=0;if(k<1){b.walk=1;b.ph=t*18;b.aL=b.aR=130+Math.sin(t*20)*25}
  if(k>=1){const f=seg(t,j,j+.6);b.x=mix(1420,1150,f);b.y=806-Math.sin(f*Math.PI)*330;b.aL=b.aR=150*(1-f)+12;b.sit=f;b.legs=Math.sin(f*Math.PI)}
  const q=t-j-.6;if(q>0&&q<.9)for(const[i,n]of['ym','dad','mom','by'].entries())P[n].y-=Math.abs(Math.sin(q*7))*(20+i*18)*(1-q/.9)}});
// 쌀집
SC.shop={bg:`${wide(-2000,2700,'#8ed1f2')}${cloud(260,150)}${cloud(1380,210,1.2)}${wide(690,2600,'#d8c3a0')}${wide(684,8,INK)}${box(420,210,860,480,'#f3e3c3',4,8)}<path d="M380 330H1320L1360 410H340Z" fill="#e5484d" ${st(8)}/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${452+i*128} 330h64l8 80h-76z" fill="#fff"/>`).join('')}<path d="M380 330H1320L1360 410H340Z" fill="none" ${st(8)}/>${box(610,222,480,96,'#ffe27a',10,7)}${label(850,295,72,'쌀 집')}${box(500,440,300,250,'#7b4f34',0,7)}${box(880,450,330,170,'#bfe6ff',4,7)}`,
 front:`${[[1230,790,1],[1370,800,1.1],[1300,700,.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0Q-78-90-50-132Q0-112 50-132Q78-90 62 0Z" fill="#fffaf0" ${st(7)}/><path d="M-30-136Q0-162 30-136" fill="none" ${st(7)}/>${label(0,-38,52,'쌀','#e5484d')}</g>`).join('')}`,
 who:[A('aunt',930,800),A('momS',600,800)],lines:[
 {w:'aunt',s:['괜찮은 총각이','하나 있는데~'],g:1.3,cam:[820,450,1500],cap:'199X년 어느 날, 쌀집'},
 {w:'momS',s:['밥은 잘 먹어요?'],g:.3,cam:[720,520,1040]},
 {w:'aunt',s:['그럼~','아주 잘~ 먹지!'],g:.3,cam:[830,520,1040],m:'wink'}],tail:.7,
 at(t,P,T){P.aunt.aR=T.wink.a<t?120+Math.sin(t*12)*16:P.aunt.aR}};
// 비빔밥
const bowl=(id,x)=>`<g id="${id}" transform="translate(${x} 650) scale(.82)"><ellipse cx="0" cy="58" rx="112" ry="20" fill="${INK}" opacity=".25"/><path d="M-138-24Q-128 66-60 66H60Q128 66 138-24Z" fill="#4a4652" ${st(8)}/><ellipse cy="-24" rx="138" ry="40" fill="#6b6675" ${st(8)}/><clipPath id="${id}c"><ellipse cy="-24" rx="124" ry="31"/></clipPath><g clip-path="url(#${id}c)"><ellipse cy="-24" rx="124" ry="31" fill="#2f2c36"/><g class="fill"><ellipse rx="124" ry="31" fill="#fff8e6" class="rice"/><g class="raw">${[['#58b368',-78,-6],['#f2933c',-30,-19],['#8a5a3b',34,-19],['#eef0d8',80,-6],['#a7d25c',44,14],['#c96f3b',-44,14]].map(([c,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="36" ry="13" fill="${c}" ${st(4)}/>`).join('')}<circle cy="-1" r="24" fill="#fff" ${st(4)}/><circle cy="-2" r="12" fill="#ffb300"/></g><g class="mixd"><ellipse rx="124" ry="31" fill="#e2572b"/>${[...Array(22)].map((_,i)=>`<ellipse cx="${Math.cos(i*2.4)*(20+i*4.4)}" cy="${Math.sin(i*2.4)*(6+i)}" rx="9" ry="4" fill="${['#58b368','#ffd97a','#fff3dc','#8a5a3b'][i%4]}"/>`).join('')}</g></g></g><g class="shine" fill="#fff" ${st(4)}><path d="M60-86l9 24 24 9-24 9-9 24-9-24-24-9 24-9z"/><path d="M-84-66l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/></g></g>`;
const dine=(year,lines,who,extra)=>({bg:`${wide(-2000,2600,year==1996?'#ffe08a':'#ffd0b8')}${[...Array(40)].map((_,i)=>`<rect x="${-1500+i*120}" y="-2000" width="46" height="2500" fill="#fff" opacity=".28"/>`).join('')}${wide(500,1000,'#a8633c')}${wide(494,8,INK)}<g transform="translate(262 370)">${box(-110,-120,220,250,'#fff',8,7)}${box(-110,-120,220,64,'#e5484d',8,7)}${label(0,-72,48,year==1996?'199X':year,'#fff')}${year==1996?label(0,30,54,'소개팅')+label(0,92,54,'날','#e5484d'):label(0,84,110,'31')}</g><g transform="translate(1340 350)">${box(-140,-110,280,220,'#7b4f34',10,8)}${label(0,-46,46,'차 림 표','#ffe27a')}${label(0,22,42,'비빔밥','#fff')}${label(0,78,42,year==1996?'3,500원':'비빔밥 하나 더','#fff')}</g>`,
 mid:'',front:`<path d="M250 690H1350L1430 1500H170Z" fill="#c98a52" ${st(8)}/><path d="M236 672H1364V716H236Z" fill="#dfa266" ${st(8)}/>${bowl('bm',610)}${bowl('bd',990)}<g transform="translate(400 660)">${box(-26,-66,52,70,'#d9eefc',8,5)}</g><g transform="translate(1200 660)">${box(-26,-66,52,70,'#d9eefc',8,5)}</g>`,who,lines,...extra});
const bowlFx=(svg,id,raw,lev,spin)=>{const q=s=>svg.querySelector(`#${id} `+s);q('.raw').setAttribute('opacity',raw);q('.mixd').setAttribute('opacity',1-raw);q('.mixd').setAttribute('transform',`rotate(${N(Math.sin(spin)*5)}) translate(${N(Math.sin(spin)*9)} ${N(Math.cos(spin)*3)})`);q('.raw').setAttribute('transform',`translate(${N(Math.sin(spin)*(1-raw)*30)} 0)`);q('.fill').setAttribute('transform',`translate(0 ${N(-24+(1-lev)*74)})`);q('.shine').setAttribute('display',lev<=0?'inline':'none');q('.shine').setAttribute('transform',`scale(${N(1+Math.sin(spin*1.4)*.15)})`)};
// 각자 자기 그릇: 엄마 그릇 bm(610), 아빠 그릇 bd(990)
const stir=(p,x,b,t,v=11)=>{const a=t*v;p.hR=[(b+22+Math.cos(a)*34-x)/p.s,(604+Math.sin(a)*9-p.y)/p.s,-18];p.spR=1;p.rot=3+Math.sin(a)*3};
const eat=(p,x,b,t,sp=1)=>{const c=(t*sp)%1,k=c<.45?ease(c/.45):c<.6?1:1-ease((c-.6)/.4);const bx=(b+26-x)/p.s,by=(606-p.y)/p.s;p.hL=[mix(bx,-24,k),mix(by,-268,k)+Math.sin(k*3.14)*-10,mix(18,-62,k)];p.spL=k<.75&&c<.5?2:1;p.m=k>.8?1:0;p.puff=!(k>.8);p.rot=-3+Math.sin(t*20)*2;p.lid=c>.6};
SC.bibim=dine(1996,[
 {w:'dadS',s:['아, 안녕하세요…'],g:1.1,cam:[800,500,1240],cap:'소개팅 날, 비빔밥집'},
 {w:'momS',s:['네, 안녕하세요…'],g:.35,cam:[800,500,1240]},
 {w:'momS',s:['비빔밥은','잘 비벼야 맛있죠~'],g:.7,cam:[800,520,1160],m:'mix'},
 {w:'dadS',s:['잘 먹겠습니다!!'],g:.9,d:1.1,cam:[900,540,1000],big:1,m:'eat'},
 {w:'dadS',s:['냠냠냠냠냠'],g:.15,d:3,cam:[840,530,1100],m:'eat2'},
 {w:'momS',s:['쓱쓱~ 싹싹~'],g:.3,d:2.4,cam:[600,540,760],m:'mix2'},
 {w:'momS',s:['다 비볐다!','이제 먹어볼까…'],g:.3,cam:[620,530,820],m:'done'},
 {w:'momS',s:['…'],g:1.1,d:1.6,cam:[800,520,1160],m:'blank',mute:1},
 {w:'momS',s:['벌써 다 드셨어요?'],g:.2,cam:[780,520,1100],m:'mine'},
 {w:'dadS',s:['네! 맛있네요!'],g:.5,cam:[830,520,1100],m:'wow'},
 {w:'auntP',s:['거봐~','잘 먹는다니까!'],g:.8,d:2.2,m:'aunt'}],
 [A('momS',560,772),A('dadS',1040,772),{...A('aunt',1430,900),id:'auntP'}],{tail:1.3,
 at(t,P,T,svg){const m=P.momS,d=P.dadS,m0=T.mix.a+.2,d1=T.eat.a-.05,e0=T.eat.b,e1=T.mix2.b;
  const mm=t>m0&&t<T.done.a-.1,dm=t>m0&&t<d1;if(mm)stir(m,560,610,t,9);else if(t>m0&&t<T.blank.a)m.spR=1;if(dm)stir(d,1040,990,t,17);
  bowlFx(svg,'bm',1-ease(seg(t,m0+.3,T.done.a-.3)),1,mm?t*9:0);
  let lev=1;if(t>e0)lev=clamp(1-(Math.floor((t-e0)*2.4)+1)*.1);if(t>=e1)lev=0;bowlFx(svg,'bd',1-ease(seg(t,m0,d1)),lev,dm?t*17:t*3*(lev<=0));
  if(t>e0-.3&&t<e1)eat(d,1040,990,Math.max(0,t-e0)+.02,2.4);else if(t>=e1){d.puff=t<T.wow.a-.4;d.spL=1;if(d.puff){d.m=0;d.hy=Math.sin(t*14)*3}}
  if(t>T.blank.a-.9&&t<T.mine.a){m.rot=0;m.hy=0;m.lid=Math.floor((t-T.blank.a)*3)%4==1}
  if(t<T.mix.a-.2){d.rot+=5*Math.sin(t*1.7);m.rot-=4*Math.sin(t*1.3)}
  const u=P.auntP,k=pop(seg(t,T.aunt.a-.4,T.aunt.a));u.hide=t<T.aunt.a-.4;u.y=mix(1400,900,k);u.lean=-7;u.s=1.02}});
// 30년 뒤: 이번에는 아빠가 기다림
SC.bibim30=dine(2026,[
 {w:'dad',s:['다 비볐다!','잘 먹겠습…'],g:1.6,cam:[840,520,1120],cap:'그리고 30년 뒤',m:'try'},
 {w:'mom',s:['…'],g:.35,d:1.6,cam:[720,500,1000],mute:1,m:'stare'},
 {w:'dad',s:['…다 비빌 때까지','기다릴게.'],g:.5,d:2.4,cam:[830,520,1060],m:'give'},
 {w:'mom',s:['그 말 듣는 데','30년 걸렸네!'],g:.6,cam:[780,520,1060],m:'laugh',r:['dad']},
 {w:'mom',s:['자, 나도 다 비볐다!'],g:1.3,cam:[760,520,1060],m:'done'},
 {w:'dad',s:['이제 같이 먹자!'],g:.3,cam:[800,520,1100],m:'eat',r:['mom']},
 {w:'mom',s:['맛있다~'],g:1.6,cam:[800,520,1100],m:'yum'},
 {w:'dad',s:['한 그릇 더!'],g:.5,cam:[830,520,1100],m:'more'},
 {w:'mom',s:['벌써?!'],g:.3,big:1,m:'end'}],[A('mom',560,772),A('dad',1040,772)],{tail:1.6,
 at(t,P,T,svg){const m=P.mom,d=P.dad,s1=T.stare.a-.2,s2=T.laugh.b,d1=T.try.a-.05,mm=t<s1||(t>s2&&t<T.done.a-.1),dm=t<d1;
  if(mm)stir(m,560,610,t,9);else if(t<T.eat.b)m.spR=1;if(dm)stir(d,1040,990,t,14);
  bowlFx(svg,'bm',1-.5*ease(seg(t,.3,s1))-.5*ease(seg(t,s2,T.done.a-.2)),t>T.eat.b?clamp(1-(t-T.eat.b)*.07,.4):1,mm?t*9:0);
  const lev=t>T.eat.b?clamp(1-(t-T.eat.b)/(T.more.a-T.eat.b-.2)):1;bowlFx(svg,'bd',1-ease(seg(t,.2,d1)),lev,dm?t*14:t*3*(lev<=0));
  if(t>T.try.a&&t<T.give.a){d.spL=2;const k=ease(seg(t,T.try.a,T.try.b));d.hL=[mix(-40,-26,k),mix(-190,-262,k),-20];if(t>T.try.b)d.m=.6*(t<T.stare.b-.5)}
  else if(t>=T.give.a&&t<T.eat.b)d.spL=1;
  if(t>T.eat.b&&t<T.more.a-.2)eat(d,1040,990,t-T.eat.b,2.4);
  if(t>T.eat.b&&t<T.yum.a)eat(m,560,610,t-T.eat.b,1.1);
  if(t>=T.more.a-.2)d.aR=140+Math.sin(t*9)*10}});
// 자동차
const car=`<g id="car"><ellipse cx="800" cy="812" rx="560" ry="26" fill="${INK}" opacity=".25"/></g>`,carBody=`<g id="carb"><path d="M1190 560L1270 440" ${st(12)}/><path d="M1200 560L1272 452 1300 560Z" fill="#bfe6ff" opacity=".7" ${st(6)}/><path d="M300 600Q290 556 340 556H1200Q1370 566 1410 640Q1436 700 1400 752H280Q250 690 300 600Z" fill="#e5484d" ${st(9)}/><path d="M292 652H1412" ${st(5)}/><path d="M560 562V748M880 562V748" ${st(5)}/><path d="M600 610h52M920 610h52" ${st(9)}/><circle cx="1392" cy="640" r="24" fill="#fff3b0" ${st(6)}/><g transform="translate(1168 548)">${box(-8,-62,110,72,'#26232c',10,6)}<path d="M66-14h-20v-26m-14 14l14-14 14 14" fill="none" stroke="#7dff9a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const wheel=(id,x)=>`<g id="${id}" transform="translate(${x} 754)"><circle r="68" fill="#2f2c36" ${st(8)}/><circle r="34" fill="#e8ebef" ${st(6)}/><path d="M-34 0H34M0-34V34" ${st(6)}/></g>`;
SC.left={bg:`${wide(-2000,2620,'#8ed1f2')}${cloud(300,140)}${cloud(1200,90,1.3)}<g id="hs">${[...Array(10)].map((_,i)=>haus(i*400,['#fff1d6','#f7dcc0','#ffe9e2','#f1e6c8'][i%4],i)).join('')}</g><g id="ef">${eiffel(0,612,1.12)}</g>${wide(598,3000,'#cfd3da')}${wide(594,8,INK)}${wide(690,3000,'#7c808c')}${wide(686,8,INK)}<g id="rd">${[...Array(24)].map((_,i)=>`<rect x="${i*220}" y="838" width="120" height="16" rx="8" fill="#fff"/>`).join('')}</g>${car}`,
 front:carBody+wheel('w1',470)+wheel('w2',1210),who:[A('by06',425,684,{s:.74,noleg:1}),A('ym06',650,704,{s:.82,noleg:1}),A('momT',860,728,{noleg:1}),A('dadT',1062,738,{noleg:1})],
 lines:[
 {w:'nav',s:['Turn left.'],at:[1400,440],nav:1,g:1.4,cam:[920,510,1420],cap:'프랑스 가족 여행',m:'n1'},
 {w:'by06',s:['툴래프!'],g:.25,cam:[620,520,960]},
 {w:'dadT',s:['응? 뭐라고?'],g:.3,cam:[900,520,1100]},
 {w:'nav',s:['Turn left.'],at:[1400,440],nav:1,g:.35,cam:[920,510,1420]},
 {w:'by06',s:['툴래프!','툴래프~!!'],g:.2,cam:[600,520,960],m:'t1'},
 {w:'ym06',s:['왼쪽으로 가래요.'],g:.25,cam:[660,520,1000],m:'y'},
 {w:'nav',s:['Turn right.'],at:[1400,440],nav:1,g:2,cam:[920,510,1420]},
 {w:'by06',s:['툴래프!!!'],g:.15,cam:[600,520,900],big:1},
 {w:'momT',s:['보영아,','이번엔 오른쪽이야.'],g:.3,cam:[720,520,1060]},
 {w:'by06',s:['툴~래~프~~!!'],g:.3,d:2,cam:[560,520,820],big:1,m:'t2'},
 {w:'dadT',s:['그래, 가자!','툴래프~!!'],g:.3,cam:[900,520,1100],m:'d'},
 {w:'momT',s:['여보…','에펠탑 또 나왔어.'],g:2.2,d:2.6,cam:[840,470,1500],m:'again',r:['ym06','by06']}],tail:1.4,
 dist(t,T){const b=(a)=>900*ease(seg(t,a,a+1.6));return t*330+b(T.y.b)+b(T.d.b)},
 at(t,P,T,svg){const d=this.dist(t,T),q=s=>svg.querySelector(s),turn=a=>win(t,a,a+1.6,.4),tr=turn(T.y.b)+turn(T.d.b),by=Math.sin(t*15)*4;
  q('#hs').setAttribute('transform',`translate(${N(-((d*.8)%1600)-900)} 0)`);q('#rd').setAttribute('transform',`translate(${N(-((d*2)%220)-1700)} 0)`);
  const e0=this.dist(T.n1.a,T),e2=this.dist(T.again.a+.6,T),per=(e2-e0)/2;q('#ef').setAttribute('transform',`translate(${N(300+800-(((d-e0)%per+per)%per)/per*2600)} 0)`);
  const rot=-5*tr;for(const s of['#carb','#car'])q(s).setAttribute('transform',`translate(0 ${N(by)}) rotate(${N(rot)} 800 760)`);for(const[w,x]of[['#w1',470],['#w2',1210]])q(w).setAttribute('transform',`translate(${x} ${754+(x-800)*Math.tan(rot*Math.PI/180)}) rotate(${N(d*.9)})`);
  for(const n of['by06','ym06','momT','dadT']){const p=P[n];p.y+=by*1.4+(p.x-800)*Math.tan(rot*Math.PI/180);p.lean=rot-tr*7;p.rot-=tr*8;p.hy-=tr*5}
  P.dadT.hR=[95,-178+Math.sin(t*6)*4,0]}};
// 유럽 만화 1: 피사의 사탑 (사진처럼 보영이는 오른쪽에서 왼쪽으로 밀고, 아빠는 왼쪽에서 등으로 받침)
const drop=(x,y,c='#7fd0ff')=>`<path d="M${x} ${y}q-15 24 0 34q15-10 0-34z" fill="${c}" ${st(4)}/>`;
SC.pisa={bg:`${wide(-2000,2700,'#a9dcf5')}${cloud(300,150)}${cloud(1340,120,1.2)}<g transform="translate(150 700)">${box(-170,-200,340,200,'#fff6e2',3)}<path d="M-120-200Q-120-330 0-350Q120-330 120-200Z" fill="#e8895c" ${st()}/><path d="M0-350V-390M-14-376H14" ${st(6)}/>${[-120,-60,0,60,120].map(x=>`<path d="M${x-18} 0v-70q18-30 36 0v70z" fill="#c9b89a" ${st(4)}/>`).join('')}<path d="M-170-120H170" ${st(5)}/></g>${wide(690,2600,'#8fd18a')}${wide(686,7,INK)}<g id="pt"><g transform="scale(1.25)">${pisa(0,0)}</g></g>`,
 front:`<g id="sweat">${drop(-78,-330)}${drop(-98,-280)}${drop(84,-350)}</g><g id="kam">${box(-34,-24,68,46,'#3b3844',9,5)}${box(-14,-34,26,12,'#3b3844',4,5)}<circle r="14" fill="#bfe6ff" ${st(5)}/></g>`,
 flash:'snap',who:[A('dadT',500,816),A('ym06',1070,812),A('by06',948,816),A('momT',1330,816)],lines:[
 {w:'dadT',s:['어? 탑이','기울었네?'],g:1.1,cap:'2007년 5월, 이탈리아 피사'},
 {w:'ym06',s:['우리가 세워줄까?'],g:.3,cam:[960,520,1200]},
 {w:'by06',s:['툴래프~!!'],g:.3,d:1.9,cam:[860,480,1500],big:1,m:'p1'},
 {w:'momT',s:['어머!','똑바로 섰다!'],g:.35,m:'up'},
 {w:'by06',s:['툴~래~프~~!!'],g:.3,d:2,big:1,m:'p2'},
 {w:'dadT',s:['그만! 그만!!'],g:.1,d:1.7,cam:[700,480,1420],big:1,m:'hold'},
 {w:'momT',s:['움직이지 마!','하나, 둘, 셋!'],g:.4,m:'snap'},
 {w:'dadT',s:['찍지 말고','도와줘~!!'],g:.7,d:2,cam:[700,480,1420],m:'help'},
 {w:'by06',s:['한 번 더!!'],g:1.5,d:1.6,cam:[960,500,1200],big:1,m:'again'}],tail:.9,
 at(t,P,T,svg){const D=P.dadT,b=P.by06,y=P.ym06,m=P.momT,k1=ease(seg(t,T.p1.a+.2,T.p1.b)),k2=ease(seg(t,T.p2.a+.2,T.p2.b)),h=T.help.b+.1,k3=seg(t,h,h+.35),q=t-h-.35,held=t>T.p2.a+.9&&t<h;
  let a=9-9*k1-11*k2+20*ease(k3)+(q>0?Math.sin(q*13)*7*Math.exp(-q*2.4):0);const push=win(t,T.p1.a-.3,T.p1.b+.1,.2)+win(t,T.p2.a-.2,h,.2);if(push>.1)a+=Math.sin(t*34)*.45;
  svg.querySelector('#pt').setAttribute('transform',`translate(800 800) rotate(${N((a-9)*10)/10})`);
  for(const[p,d,v]of[[b,0,20],[y,1,17]]){p.lean=-13*push;p.x-=10*push;if(push>.5){p.hL=[-92,-192+Math.sin(t*v)*3,0];p.hR=[-62,-150+Math.sin(t*v+1)*3,0];p.walk=.55;p.ph=t*v+d;p.rot-=5}}
  const g=seg(t,T.p2.a+.5,T.p2.a+1.1);D.x=mix(500,575,g*(1-k3));if(held){D.lean=7+Math.sin(t*30)*.8;D.hR=[74,-236,0];D.aL=70;D.legs=.5;D.sq*=.96;D.rot-=6;D.lid=t<T.hold.a}
  if(q>-.35&&q<.9){D.lean=-10*(1-seg(q,.3,.9));D.aL=D.aR=130;D.hR=null}
  if(q>0&&q<.8)for(const p of[b,y,m])p.y-=Math.abs(Math.sin(q*8))*46*(1-q/.8);if(t>T.again.a){b.aL=b.aR=145+Math.sin(t*18)*18;b.y-=Math.abs(Math.sin(t*9))*28}
  const sw=svg.querySelector('#sweat');sw.setAttribute('display',held?'inline':'none');sw.setAttribute('transform',`translate(${N(D.x+36)} ${N(D.y+20+(t*70)%26)})`);
  const c=svg.querySelector('#kam'),z=t>T.up.b-.2&&t<T.help.a?1:0;m.hL=[-34,mix(-150,-214,z),0];m.hR=[34,mix(-150,-214,z),0];c.setAttribute('transform',`translate(${N(m.x)} ${N(m.y+mix(-150,-214,z)*m.s+m.hy*z)})`)}};
// 유럽 만화 2: 다 잠든 관광버스
const busSeat=x=>`<path d="M${x-128} 900V400Q${x-128} 330 ${x-70} 330H${x+70}Q${x+128} 330 ${x+128} 400V900Z" fill="#27407f" ${st(8)}/>${[...Array(18)].map((_,i)=>`<rect x="${x-104+i%4*58+(i>>2)%2*16}" y="${470+(i>>2)*62}" width="17" height="17" rx="3" fill="#7fb2ff" transform="rotate(${i*37%40} ${x-96+i%4*58} ${478+(i>>2)*62})"/>`).join('')}<path d="M${x-100} 440V396Q${x-100} 350 ${x-60} 350H${x+60}Q${x+100} 350 ${x+100} 396V440Z" fill="#ee7b52" ${st(6)}/>`;
SC.bus={bg:`${wide(-2000,2600,'#9fd8f5')}<g class="hill">${[...Array(12)].map((_,i)=>`<path d="M${i*520} 520L${i*520+180} 190 ${i*520+270} 330 ${i*520+350} 240 ${i*520+520} 520Z" fill="#7d93b8" ${st(6)}/><path d="M${i*520+128} 285L${i*520+180} 190 ${i*520+234} 274 ${i*520+196} 262 ${i*520+168} 290Z" fill="#fff"/><path d="M${i*520} 520q130-90 260-40t260 40z" fill="#77c07a" ${st(6)}/>`).join('')}</g><path fill-rule="evenodd" d="M-3000-3000H4600V3000H-3000Z${[-1000,-460,80,620,1160,1700,2240].map(x=>`M${x} 150H${x+400}V480H${x}Z`).join('')}" fill="#dfe5ec" ${st(8)}/>${[-1000,-460,80,620,1160,1700,2240].map(x=>`<path d="M${x-70} 110H${x+44}Q${x+20} 300 ${x+40} 520H${x-70}Z" fill="#2f6fd0" ${st(6)}/><path d="M${x-40} 116Q${x-52} 300 ${x-40} 516M${x-4} 116Q${x-20} 300 ${x-6} 516" fill="none" ${st(4)}/>`).join('')}${wide(70,40,'#b9c3d0')}${wide(66,6,INK)}${wide(108,6,INK)}${[380,640,910,1180].map(busSeat).join('')}`,
 front:`${[250,510,775,1045,1310].map(x=>`<path d="M${x-124} 1500V850Q${x-124} 790 ${x-66} 790H${x+66}Q${x+124} 790 ${x+124} 850V1500Z" fill="#1f3468" ${st(8)}/><path d="M${x-92} 850Q${x-92} 812 ${x-56} 812H${x+56}Q${x+92} 812 ${x+92} 850V870H${x-92}Z" fill="#ee7b52" ${st(6)}/>`).join('')}<g id="zz">${[0,1,2,3,4,5].map(()=>label(0,0,54,'Z','#fff').replace('<text',`<text stroke="${INK}" stroke-width="9" paint-order="stroke" stroke-linejoin="round"`)).join('')}</g>`,
 flash:'snap',who:[A('ym06',380,806,{noleg:1}),A('momT',640,846,{noleg:1}),A('dadT',910,856,{noleg:1}),A('by06',1180,790,{noleg:1})],lines:[
 {w:'ym06',s:['드르렁~~'],g:1.2,d:1.8,cam:[700,520,1320],mute:1,cap:'며칠 뒤, 관광버스 안'},
 {w:'dadT',s:['쿨… 쿨…'],g:.2,d:1.4,cam:[800,520,1320],mute:1},
 {w:'by06',s:['다 자네…','심심한데…'],g:.4,cam:[1060,540,1000],m:'bored'},
 {w:'by06',s:['아빠 머리나','묶어볼까?'],g:.4,cam:[1040,540,1000],m:'idea'},
 {w:'by06',s:['돌돌돌~ 쏙!'],g:.6,d:2.2,cam:[960,500,1000],m:'tie'},
 {w:'dadT',s:['으응…?','다 왔어?'],g:.8,cam:[900,500,1100],m:'wake'},
 {w:'ym06',s:['아빠! 머리!!'],g:.4,big:1,m:'see'},
 {w:'momT',s:['여보, 그게 뭐야!'],g:.25,m:'mom',r:['ym06','by06']},
 {w:'dadT',s:['왜?','잘생겼지?'],g:.5,cam:[900,500,1000],m:'pose'},
 {w:'by06',s:['찍는다~ 하나, 둘!'],g:.3,m:'snap'}],tail:2,
 at(t,P,T,svg){const D=P.dadT,b=P.by06,y=P.ym06,m=P.momT,bump=Math.sin(t*11)*2.2;svg.querySelector('.hill').setAttribute('transform',`translate(${N(-((t*190)%520)-1500)} 0)`);for(const n in P)P[n].y+=bump;
  const nap=(p,rot,o,end)=>{if(t>end)return 0;p.lid=1;p.rot=rot+Math.sin(t*1.9)*2.5;p.hy=8+Math.sin(t*1.9)*4;p.m=o;p.aL=p.aR=10;return 1};
  nap(y,-15,1,T.see.a-.5);nap(m,10,0,T.mom.a-.4);nap(D,t<T.tie.a?-9:-3,0,T.wake.a);if(t>T.wake.a&&t<T.wake.b)D.lid=Math.floor(t*5)%2;
  const go=ease(seg(t,T.idea.b,T.tie.a+.1)),back=ease(seg(t,T.tie.b+.05,T.tie.b+.6)),w=go*(1-back);b.x=mix(1180,1062,w);b.y-=165*w;b.lean=-9*w;if(w>.6){b.hL=[-112,-226+Math.sin(t*17)*16,0];b.hR=[-84,-262+Math.cos(t*17)*16,0]}
  if(t<T.bored.b&&t>T.bored.a-.5)b.rot+=Math.sin(t*2.4)*12;
  D.tk=t>T.tie.a+.7?pop(seg(t,T.tie.a+.7,T.tie.b-.2))*(1+Math.sin(t*9)*.04):0;if(t>T.tie.a+.3&&t<T.tie.b){D.rot+=Math.sin(t*17)*3;D.hy+=Math.sin(t*17)*3}
  for(const[p,a]of[[y,T.see.a-.5],[m,T.mom.a-.4]])if(t>a&&t<a+.5)p.y-=Math.sin((t-a)*2*Math.PI)*34;
  if(t>T.pose.a){D.hR=[46,-196,0];D.rot=-7+Math.sin(t*3)*3}
  if(t>T.snap.a){b.aL=130;D.lid=0}if(t>T.snap.b+.3){const q=t-T.snap.b-.3;for(const p of[y,m,b,D]){p.m=Math.sin(q*18+p.x)>-.3;p.hy-=Math.abs(Math.sin(q*9+p.x))*12;p.lid=p!=D}}
  const S=[[y,T.see.a-.5],[D,T.wake.a]];svg.querySelectorAll('#zz text').forEach((e,i)=>{const[p,end]=S[i%2],c=((t*.5+i/6)%1);if(t>end){e.setAttribute('display','none');return}e.removeAttribute('display');e.setAttribute('opacity',N(Math.min(1,(1-c)*2.5)*10)/10);e.setAttribute('transform',`translate(${N(p.x+(i%2?-70:-60)-c*70)} ${N(p.y-330*p.s-c*150)}) scale(${(.45+c*.7).toFixed(2)}) rotate(${N(-12+c*20)})`)})}};
// 유럽 만화 3: 몽마르트 언덕의 푸조 (겨울옷과 은색 아저씨는 2007-01-28 사진대로. 차는 2007-05-26 사진의 짙은 회색 푸조 해치백. 대사, 어둠 속 눈, 보영이 내비는 지어냄)
const sacre=(x,y,s=1)=>{const W='#fbf6ec',G='#d9d1c2',dome=(a,b,w,h)=>`${box(a-w*.86,b-h*.42,w*1.72,h*.46,W,3,5)}<path d="M${a-w} ${b-h*.4}Q${a-w*1.02} ${b-h*1.1} ${a} ${b-h*1.4}Q${a+w*1.02} ${b-h*1.1} ${a+w} ${b-h*.4}Z" fill="${W}" ${st(5)}/><path d="M${a-w*.45} ${b-h*.44}Q${a-w*.5} ${b-h} ${a} ${b-h*1.38}Q${a+w*.5} ${b-h} ${a+w*.45} ${b-h*.44}" fill="none" stroke="${G}" stroke-width="5"/>${box(a-w*.17,b-h*1.62,w*.34,h*.26,W,2,4)}<path d="M${a} ${b-h*1.62}v${-h*.16}" ${st(5)}/>`;
 return`<g transform="translate(${x} ${y}) scale(${s})">${dome(-128,-196,34,66)}${dome(128,-196,34,66)}${dome(0,-226,72,132)}${box(-172,-226,344,226,W,3)}<path d="M-92-226L0-282 92-226Z" fill="${W}" ${st(5)}/><path d="M-14-214h28v-24q-14-16-28 0z" fill="#8b8378" ${st(4)}/><path d="M-172-150H172" ${st(5)}/>${[-104,0,104].map(q=>`<path d="M${q-36} 0v-84q36-60 72 0v84z" fill="#6f675e" ${st(5)}/><path d="M${q-14}-166v-22q14-14 28 0v22z" fill="#8b8378" ${st(3.5)}/>`).join('')}${[-160,160].map(q=>`<path d="M${q-24}-226q2-34 20-34l4-22h12l2 22q14 6 12 34z" fill="#6fae9c" ${st(4)}/>`).join('')}</g>`};
const parisB=(x,w,c,win)=>`${box(x,-700,w,1360,c,0,7)}${range(Math.floor(w/150),i=>range(5,j=>`<g transform="translate(${x+75+i*150} ${-330+j*200})">${box(-34,-60,68,116,win,4,5)}<path d="M0-60V56" ${st(4)}/>${box(-58,-60,22,116,'#6f8aa8',2,4)}${box(36,-60,22,116,'#6f8aa8',2,4)}<path d="M-62 62H62M-50 40V62M-25 40V62M0 40V62M25 40V62M50 40V62M-56 38H56" fill="none" ${st(4)}/></g>`))}`;
const lampP=(x,y,s,on)=>`<g transform="translate(${x} ${y}) scale(${s})">${on?'<circle cx="0" cy="-222" r="70" fill="#ffe27a" opacity=".35"/>':''}<path d="M0 0V-190" ${st(11)}/><path d="M-20-190H20L28-240H-28Z" fill="${on?'#ffe27a':'#fff'}" ${st(5)}/><path d="M-34-240H34L0-268Z" fill="#3b3844" ${st(5)}/></g>`;
const alley=n=>`${wide(-2000,2700,n?'#f0a276':'#a9d8f2')}${n?`<circle cx="620" cy="250" r="46" fill="#ffe9a8"/>`:cloud(610,120,.8)+cloud(1010,70,.7)}${sacre(800,350,.86)}<path d="M560 350H1040L1200 680H400Z" fill="${n?'#b98f77':'#d6cfc0'}" ${st(6)}/><path d="${range(11,i=>{const k=(i+1)/12;return`M${560-160*k} ${350+330*k}H${1040+160*k}`})}" ${st(4)}/><path d="M800 350V680" ${st(7)}/>${lampP(700,480,.62,n)}${lampP(910,480,.62,n)}${parisB(-820,1320,n?'#d99b78':'#f3e3c6',n?'#ffe27a':'#bfe6ff')}${parisB(1080,1350,n?'#d08d70':'#f6d9bf',n?'#ffe27a':'#bfe6ff')}<rect x="1108" y="352" width="136" height="310" fill="#17131f" ${st(7)}/><path d="M1096 352H1256L1240 320H1112Z" fill="#6b4a3a" ${st(5)}/><path d="M120 420H470L500 480H90Z" fill="#e5484d" ${st(6)}/>${[150,220,290,360,430].map(x=>`<path d="M${x-6} 420h34l4 60h-42z" fill="#fff"/>`).join('')}<path d="M120 420H470L500 480H90Z" fill="none" ${st(6)}/>${label(296,410,44,'CAFÉ',INK)}<g id="ey" display="none"><circle cx="1158" cy="440" r="19" fill="#fff"/><circle cx="1202" cy="440" r="19" fill="#fff"/><circle cx="1152" cy="443" r="8" fill="${INK}"/><circle cx="1196" cy="443" r="8" fill="${INK}"/></g>${wide(660,3000,n?'#8d7f86':'#b7b2ad')}${wide(656,8,INK)}<path d="${range(34,i=>`M-1600 ${690+i*30}H3200`)}${range(34,i=>range(40,j=>`M${-1600+j*120+(i%2)*60} ${690+i*30}v30`))}" fill="none" stroke="${n?'#7a6c74':'#9d9893'}" stroke-width="4"/>`;
// 푸조 해치백. 오른쪽을 보고 있어서 보이는 쪽이 조수석. br=1이면 조수석 유리가 깨지고 내비가 없음
const peug=br=>`<g id="peu"><ellipse cx="0" cy="8" rx="510" ry="24" fill="${INK}" opacity=".25"/><path d="M-466-218L-398-326Q-374-366-322-366H52Q86-366 110-346L236-218Z" fill="#6b7787" ${st(8)}/><path d="M-392-332L-440-346" ${st(11)}/><path d="M-250-368L-300-412" ${st(6)}/><path d="M-372-230Q-384-248-366-280L-340-320Q-330-334-310-334H-92V-230Z" fill="#d3efff" ${st(6)}/><path d="M-70-230V-334H54Q72-334 84-324L186-230Z" fill="${br?'#241f2e':'#d3efff'}" ${st(6)}/>
${br?'':`<g id="inn">${[['by06',-286,78],['ym06',-166,92],['mom96',14,100]].map(([k,x,h])=>`<image href="h/${k}.webp" x="${x-60}" y="${-230-h}" width="120" height="${h}" preserveAspectRatio="xMidYMax meet"/>`).join('')}</g><path d="M-224-240L-174-328M-40-240L10-328" stroke="#fff" stroke-width="10" opacity=".7"/>`}
${br?`<path d="M-70-230V-334H54Q72-334 84-324L186-230ZM-52-316L-40-268-56-240-24-262 2-240 14-272 44-242 62-276 92-240 104-258 150-240 80-312 44-296 30-322 4-298-14-324Z" fill="#d3efff" fill-rule="evenodd" ${st(4)}/><path d="M118-236q-24 14-8 40t-6 44" fill="none" ${st(7)}/><path d="M118-236q-24 14-8 40t-6 44" fill="none" stroke="#6b7079" stroke-width="4"/>`:`<g transform="translate(112 -252)">${box(-24,-22,46,34,'#26232c',5,4)}${box(-18,-16,34,22,'#7dff9a',3,0)}</g>`}
<path d="M-474-70Q-492-196-462-222H236Q400-212 452-172Q492-140 486-56H-466Z" fill="#6b7787" ${st(8)}/><path d="M-478-128H482" stroke="#414a57" stroke-width="9"/><path d="M-80-222V-60M196-222Q214-120 190-60" fill="none" ${st(5)}/><path d="M-210-186h34M64-186h34" ${st(9)}/><circle cx="-404" cy="-176" r="19" fill="none" ${st(4)}/><path d="M396-184Q452-176 466-140Q420-136 396-184Z" fill="#fff3b0" ${st(5)}/><path d="M-474-200h22v54h-26z" fill="#e5484d" ${st(5)}/>
${[-296,312].map(x=>`<path d="M${x-86}-54Q${x-80}-142 ${x}-142Q${x+80}-142 ${x+86}-54Z" fill="#26232c"/><g class="wh" data-x="${x}" transform="translate(${x} -62)"><circle r="68" fill="#2f2c36" ${st(8)}/><circle r="36" fill="#e8ebef" ${st(6)}/><path d="M-34 0H34M0-34V34" ${st(6)}/></g>`).join('')}</g>`;
const glassy=[[-70,6,16],[-30,22,20],[8,2,24],[44,24,16],[84,8,22],[122,26,15],[150,4,18],[-104,24,13],[24,38,14],[104,42,12]].map(([x,y,r],i)=>`<path class="gl" d="M${x} ${y-r}L${x+r*.9} ${y-r*.1} ${x+r*.3} ${y+r*.6} ${x-r*.8} ${y+r*.3}Z" fill="#d3efff" ${st(4)} transform="rotate(${i*47%90} ${x} ${y})"/>`).join('');
HEADS.silver={...HEADS.boss,svg:o=>HEADS.boss.svg(o).replaceAll(SKIN,'#c6ccd5').replaceAll('#9aa0aa','#aab1bc').replaceAll('#6b7079','#8d95a2')+`<path d="M52 120Q60-34 172-36Q284-34 292 120Z" fill="#aab1bc" ${st(8)}/><path d="M8 128Q172 66 336 128Q340 150 316 148Q172 104 28 148Q4 150 8 128Z" fill="#b9c0ca" ${st(8)}/>`};
Object.assign(CAST,{dadM:{head:'dad96',top:'#d8ccae',leg:'#34313d',shoe:'#4b3a35',kind:'jacket'},momM:{head:'mom96',top:'#7d4c86',leg:'#26232c',shoe:'#4b3a35',kind:'muffler',s:.95},ymM:{...CAST.ym06,top:'#6f8796',leg:'#3b3844',kind:'parka'},byM:{...CAST.by06,top:'#f58ba4',sleeve:'#f58ba4',leg:'#5a5563',shoe:'#fff',kind:'coat'},silver:{head:'silver',skin:'#c6ccd5',top:'#aab1bc',leg:'#9aa2ae',shoe:'#8d95a2',kind:'jacket',hs:1.02}});
Object.assign(DECO,{jacket:c=>`<path d="M-22-207L0-184 22-207" fill="#fff" ${st(5)}/><path d="M0-184V-92M-36-158h24v22h-24zM12-158h24v22h-24z" fill="none" ${st(4)}/>`,muffler:()=>`<path d="M-41-168H41M-43-120H43" stroke="#8fc07a" stroke-width="13"/><path d="M-43-144H43M-45-100H45" stroke="#e3a9c9" stroke-width="9"/><path d="M-32-210Q0-186 32-210L34-184Q0-164-34-184Z" fill="#4f9a5b" ${st(5)}/>`,coat:c=>`<path d="M-45-112H45L64-50Q0-36-64-50Z" fill="${c.top}" ${st()}/><path d="M-30-206Q0-182 30-206L34-186Q0-164-34-186Z" fill="#fff" ${st(5)}/><path d="M0-172V-44" ${st(4)}/>${[-150,-120,-90].map(y=>`<circle cx="13" cy="${y}" r="6" fill="#fff" ${st(3)}/>`).join('')}`});
const hop=(p,t,a,x0,s)=>{const k=seg(t,a,a+.5);if(k<=0){p.hide=1;return}if(k<1){p.x=mix(x0,p.x,k);p.y=mix(640,p.y,k)-Math.sin(k*Math.PI)*120;p.s=s*mix(.45,1,k);p.aL=p.aR=130;p.legs=1}};
SC.mont1={bg:`${alley(0)}<g id="pk">${peug(0)}</g>`,who:[A('ymM',400,846),A('byM',590,852),A('momM',1090,848),A('dadM',1280,852)],lines:[
 {w:'nav',s:['You have arrived.'],at:[930,430],nav:1,g:2.1,cam:[840,470,1440],cap:'프랑스 파리, 몽마르트 언덕',m:'arr'},
 {w:'dadM',s:['여기 골목에 세워두고','구경 가자!'],g:1.5,d:2.3,m:'go'},
 {w:'byM',s:['내비야,','차 잘 지켜~!'],g:.3,d:2.1,cam:[720,560,1060],m:'keep'}],tail:3.9,
 at(t,P,T,svg){const q=s=>svg.querySelector(s),k=1-(1-seg(t,.05,1.8))**3,x=mix(-1500,800,k),out=T.arr.b+.15,b=t<out?Math.sin(t*(k<1?34:12))*(k<1?3:1):Math.sin(t*22)*4*Math.exp(-3*(t-out-.9)**2);
  q('#pk').setAttribute('transform',`translate(${N(x)} ${N(772+b)})`);svg.querySelectorAll('.wh').forEach(e=>e.setAttribute('transform',`translate(${e.dataset.x} -62) rotate(${N(x*.85)})`));q('#inn').setAttribute('display',t<out?'inline':'none');
  hop(P.dadM,t,out,900,1);hop(P.momM,t,out+.2,860,.95);hop(P.ymM,t,out+.4,640,.76);hop(P.byM,t,out+.55,480,.62);
  if(t>T.keep.a&&t<T.keep.b+.2){P.byM.aR=140+Math.sin(t*15)*22;P.byM.rot+=6}
  const g=T.keep.b;for(const[n,a,v]of[['dadM',g-.5,430],['momM',g-.4,430],['ymM',g-.1,560],['byM',g+.25,560]])if(t>a){const p=P[n],w=t-a;p.x+=w*v;p.walk=1;p.ph=t*(n[0]=='b'||n[0]=='y'?17:11)+p.x*.001;p.y-=Math.abs(Math.sin(p.ph))*9;p.aL=26*Math.sin(p.ph);p.aR=n=='byM'?130:-p.aL;if(p.x>2300)p.hide=1}
  const e=t-g-1.9,on=e>0&&!(e>.5&&e<.62)&&!(e>1.0&&e<1.1);q('#ey').setAttribute('display',on?'inline':'none');if(on){const d=e>.65?-9:e>.3?6:0;[...q('#ey').children].slice(2).forEach((c,i)=>c.setAttribute('cx',1158+i*44+d))}}};
SC.mont2={bg:`${wide(-2000,2700,'#a9d8f2')}${cloud(240,130)}${cloud(1450,110,1.1)}${sacre(860,560,1.32)}${wide(556,3000,'#e2dccf')}${wide(552,7,INK)}<path d="${range(6,i=>`M-3000 ${584+i*28}H4600`)}" stroke="#b9b1a2" stroke-width="5"/>${wide(730,3000,'#b7b2ad')}${wide(726,7,INK)}<path d="${range(30,i=>`M-1600 ${762+i*32}H3200`)}${range(30,i=>range(40,j=>`M${-1600+j*120+(i%2)*60} ${762+i*32}v32`))}" fill="none" stroke="#9d9893" stroke-width="4"/>${box(111,776,208,62,'#c6ccd5',5,7)}`,
 flash:'snap',who:[A('silver',215,782),A('ymM',700,836),A('byM',560,842),A('momM',1040,832),A('dadM',1240,836)],lines:[
 {w:'momM',s:['우와~','진짜 멋있다!'],g:.9,d:1.8,cap:'신나게 구경 중'},
 {w:'byM',s:['이거 동상이야?'],g:.3,d:1.8,cam:[480,480,1100],m:'q'},
 {w:'silver',s:['봉주르~!'],g:1,d:1.5,big:1,cam:[480,440,1100],m:'bon'},
 {w:'ymM',s:['살아 있다!!!'],g:.05,d:1.6,big:1,m:'eek',r:['byM']},
 {w:'dadM',s:['자, 여기 보고','하나, 둘, 셋!'],g:.5,d:2,m:'snap'}],tail:1,
 at(t,P,T){const s=P.silver,b=P.byM,y=P.ymM;const live=t>T.bon.a&&t<T.eek.b-.3;if(!live){s.rot=0;s.hy=0;s.sq=1;s.lid=0;s.m=0;s.aL=14;s.aR=40}else{s.aR=140+Math.sin(t*13)*22;s.rot+=5;s.lean=5}
  if(t>T.q.a-.4&&t<T.bon.a){const k=ease(seg(t,T.q.a-.4,T.q.a));b.x-=70*k+90*ease(seg(t,T.q.b,T.q.b+.35));b.rot-=8*k;if(t>T.q.b+.2){b.hL=[-88,-190+Math.sin(t*16)*8,0]}y.x-=50*k;y.rot-=5*k}
  if(t>=T.bon.a+.15&&t<T.snap.a-.2){const u=t-T.bon.a-.15,j=Math.min(1,u/.6);for(const p of[b,y]){p.x+=mix(p==b?-160:-50,60,j);p.y-=Math.abs(Math.sin(u*8))*60*Math.exp(-u*.9);p.aL=p.aR=140+Math.sin(t*22)*14;p.lid=0}}
  if(t>=T.snap.a-.2){const k=ease(seg(t,T.snap.a-.2,T.snap.a+.4));y.x=mix(760,730,k);b.x=mix(620,850,k);P.momM.x=mix(1040,960,k);P.dadM.x=mix(1240,1140,k);if(k<1){b.walk=y.walk=1;b.ph=y.ph=t*18}if(t>T.snap.a+1){b.aR=145;y.aL=145;for(const p of[b,y,P.momM,P.dadM])p.lid=0}}}};
// 찰칵 다음에 진짜 사진: 색이 빠지면서 자막 (영민: "이때는 운명을 알지 못했다")
SC.montP={bg:`<rect x="-3000" y="-3000" width="9000" height="9000" fill="#14111a"/><g id="fr"><rect x="-430" y="-404" width="860" height="808" fill="#fff"/><image href="h/mm_color.jpg" x="-405" y="-380" width="810" height="760"/><image id="gr" href="h/mm_gray.jpg" x="-405" y="-380" width="810" height="760" opacity="0"/></g>`,who:[],cam:[800,450,1600],
 lines:[{w:'nar',nar:1,s:['이때는 운명을','알지 못했다…'],at:[800,912],g:1.7,d:3.3,m:'fate'}],tail:.7,
 at(t,P,T,svg){const q=s=>svg.querySelector(s);q('#gr').setAttribute('opacity',N(seg(t,T.fate.a-.5,T.fate.a+.5)*20)/20);q('#fr').setAttribute('transform',`translate(800 ${N(mix(440,400,seg(t,0,6)))}) rotate(-2) scale(${(1+t*.028).toFixed(4)})`)}};
SC.mont3={bg:`${alley(1)}<g transform="translate(800 772)">${peug(1)}</g><g transform="translate(850 800)">${glassy}</g>`,who:[A('dadM',1290,848),A('momM',1110,846),A('ymM',470,852),A('byM',660,858)],front:`<g id="tear">${drop(0,0)}</g>`,lines:[
 {w:'ymM',s:['아~ 재미있었다!'],g:1.7,d:1.6,cap:'한참 놀다 와서'},
 {w:'momM',s:['어? 바닥에','이게 뭐지?'],g:.3,d:2,cam:[900,600,1000],m:'what'},
 {w:'dadM',s:['조수석 유리가','깨졌잖아!!!'],g:.7,d:2.3,big:1,cam:[960,480,1240],m:'glass'},
 {w:'ymM',s:['내비가 없어!!'],g:.3,d:1.7,big:1,cam:[780,500,1240],m:'navi'},
 {w:'momM',s:['핸드폰도','가져갔어!!'],g:.25,d:2,big:1,m:'ph'},
 {w:'byM',s:['툴래프도…','잡혀갔어?'],g:.8,d:2.6,cam:[700,600,900],m:'sad'}],tail:1.1,
 at(t,P,T,svg){const D=P.dadM,m=P.momM,y=P.ymM,b=P.byM,I=seg(t,0,1.7),e=1-I;for(const[n,o]of[['ymM',1500],['byM',1420],['momM',1100],['dadM',1080]]){const p=P[n];p.x+=o*e;if(I<1){p.walk=1;p.ph=t*(o>1200?17:11)+p.x*.001;p.y-=Math.abs(Math.sin(p.ph))*9;p.aL=26*Math.sin(p.ph);p.aR=-p.aL}}
  svg.querySelectorAll('.gl').forEach((g,i)=>g.setAttribute('fill',Math.sin(t*5+i*1.9)>.55?'#fff':'#a8dcf5'));
  if(t>T.what.a-.2&&t<T.glass.a){m.lean=-9;m.rot=-12;m.hR=null;m.aL=48}
  if(t>T.glass.a&&t<T.navi.a){D.hL=[-56,-326,0];D.hR=[56,-326,0];D.y-=Math.sin(seg(t,T.glass.a,T.glass.a+.4)*Math.PI)*70;D.lid=0}
  if(t>T.navi.a&&t<T.navi.b){y.aR=112;y.y-=Math.abs(Math.sin(t*9))*22;y.lid=0}
  if(t>T.ph.a&&t<T.ph.b){m.aL=m.aR=138+Math.sin(t*20)*8;m.y-=Math.sin(seg(t,T.ph.a,T.ph.a+.4)*Math.PI)*60}
  const s=t>T.sad.a-.4;if(s){for(const p of[D,m,y]){p.rot=p==y?6:-8;p.hy=8;p.aL=p.aR=6}b.rot=9;b.hy=6;b.aL=b.aR=6}
  const w=svg.querySelector('#tear'),c=((t-T.sad.a)/1.3)%1,on=t>T.sad.a+.3;w.setAttribute('display',on?'inline':'none');if(on){w.setAttribute('transform',`translate(${N(b.x+52)} ${N(b.y-196+c*110)}) scale(.8)`);w.setAttribute('opacity',N(Math.min(1,(1-c)*4)*10)/10)}}};
const nightH=(i,x)=>haus(x,['#7d7396','#8b7c93','#6f6c92','#857690'][i%4],i).replaceAll('#bfe6ff',i%3?'#ffe27a':'#4a4f78').replaceAll('#fff3b0','#ffe27a').replaceAll('#5d6f92','#3c4268').replaceAll('#e5484d','#8e3f58').replaceAll('#2f8f83','#2b5f66');
const paperMap=`<g id="map"><path d="M-190-96L-95-116 0-96 95-116 190-96V96L95 76 0 96-95 76-190 96Z" fill="#fff6dc" ${st(7)}/><path d="M-95-116V76M0-96V96M95-116V76" stroke="#cbb98f" stroke-width="5"/><path d="M-176-40Q-90-10-60-60T40-20 110-70 180-30M-170 50Q-110 10-40 50T90 20 176 60M-40-88Q-10 0-60 84M120-90Q90 0 130 80" fill="none" stroke="#e8895c" stroke-width="8" stroke-linecap="round"/><path d="M-182 14Q-60 52 40 10T184 8" fill="none" stroke="#7fc4ee" stroke-width="15" stroke-linecap="round"/><path d="M58-52l26 26M84-52l-26 26" stroke="#e5484d" stroke-width="10" stroke-linecap="round"/></g>`;
SC.mont4={bg:`${wide(-2000,2620,'#27315f')}<circle cx="1480" cy="110" r="52" fill="#ffe9a8"/>${range(26,i=>`<circle cx="${-500+i*107}" cy="${30+(i*71)%210}" r="${3+i%3}" fill="#fff"/>`)}<g id="hs">${range(12,i=>nightH(i,i*400))}</g><g id="sc"><path d="M-420 612Q-200 430 0 430T420 612Z" fill="#4a5a5e" ${st(7)}/>${sacre(0,440,.78)}</g><g id="hm">${haus(0,'#ffe0b0',1).replaceAll('#bfe6ff','#ffe27a')}<path d="M-60 196V150M60 196V150" ${st(8)}/>${box(-104,92,208,72,'#fff',8,7)}${label(0,146,52,'우리 집','#e5484d')}</g>${wide(598,3000,'#6f7390')}${wide(594,8,INK)}${wide(690,3000,'#474a5e')}${wide(686,8,INK)}<g id="rd">${range(24,i=>`<rect x="${i*220}" y="850" width="120" height="16" rx="8" fill="#e8e4d0"/>`)}</g><g id="car"><ellipse cx="800" cy="838" rx="600" ry="26" fill="${INK}" opacity=".35"/><path d="M285 630L386 330Q402 286 446 286H1070Q1100 286 1120 316L1270 630Z" fill="#141a38" opacity=".55"/></g>`,
 front:`<g id="wd" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round">${[0,1,2,3].map(()=>'<path d="M0 0q-60-26-110 0t-100 4"/>').join('')}</g>${paperMap}<g id="carb"><path d="M285 634L386 330Q402 286 446 286H1070Q1100 286 1120 316L1270 634M752 288V634" fill="none" stroke="${INK}" stroke-width="38" stroke-linejoin="round"/><path d="M285 634L386 330Q402 286 446 286H1070Q1100 286 1120 316L1270 634M752 288V634" fill="none" stroke="#6b7787" stroke-width="24" stroke-linejoin="round"/><path d="M522 276L468 214" ${st(7)}/><path d="M380 306L322 292" ${st(13)}/><path d="M400 620L470 330M490 620L560 330" stroke="#fff" stroke-width="16" opacity=".22"/><path d="M786 640V590L812 612 830 560 858 616 890 584 916 618 950 572 976 618 1010 594 1040 620 1072 580 1102 618 1140 596 1180 640ZM780 306H930L906 340 884 312 858 352 832 314 806 336Z" fill="#d3efff" opacity=".85" ${st(5)}/><g transform="translate(1196 610)"><path d="M0 10V-34M-22-34H22" ${st(11)}/><path d="M-20-34q-40 10-24 44t-10 34" fill="none" ${st(7)}/></g><path d="M240 674Q230 630 285 630H1240Q1384 640 1424 700Q1446 752 1408 792H235Q212 730 240 674Z" fill="#6b7787" ${st(9)}/><path d="M228 716H1428" stroke="#414a57" stroke-width="10"/><path d="M530 634V788M752 634V788M1190 634Q1206 720 1184 788" fill="none" ${st(5)}/><path d="M660 672h52M1090 672h52" ${st(9)}/><path d="M1330 668Q1404 680 1424 716Q1360 722 1330 668Z" fill="#fff3b0" ${st(6)}/><path d="M1436 700L1980 640V840L1440 736Z" fill="#fff3b0" opacity=".3"/></g>${wheel('w1',450)}${wheel('w2',1240)}`,
 who:[A('byM',420,752,{s:.72,noleg:1}),A('ymM',618,768,{s:.8,noleg:1}),A('dadM',1100,772,{noleg:1}),A('momM',896,768,{noleg:1})],lines:[
 {w:'momM',s:['지도 보고 가자!'],g:1.1,d:1.7,cap:'내비 없이 집으로'},
 {w:'dadM',s:['왼쪽이야,','오른쪽이야?'],g:.25,d:1.8,cam:[1000,500,1100]},
 {w:'momM',s:['잠깐만,','바람이 너무…!'],g:.25,d:1.9,cam:[940,500,1100],m:'wind'},
 {w:'dadM',s:['앞이 안 보여!!!'],g:.35,d:1.9,big:1,m:'blind'},
 {w:'ymM',s:['어? 여기','아까 거기잖아!'],g:1.5,d:2.1,cap:'30분 뒤',m:'a1'},
 {w:'dadM',s:['이번엔 진짜','맞게 가고 있어!'],g:.3,d:2,cam:[1000,500,1200]},
 {w:'ymM',s:['또 왔다…'],g:1.9,d:1.6,cap:'1시간 뒤',m:'a2'},
 {w:'momM',s:['벌써 세 번째야…'],g:.2,d:1.8,cap:'1시간 뒤',cam:[840,500,1200],m:'three'},
 {w:'byM',s:['툴래프~~!!'],g:.9,d:1.9,cam:[560,500,900],big:1,m:'tl'},
 {w:'dadM',s:['그래! 툴래프다!!'],g:.25,d:2,big:1,m:'turn'},
 {w:'ymM',s:['집이다~!!!'],g:1.7,d:1.7,big:1,cap:'드디어',m:'home'},
 {w:'momM',s:['우리 새 내비,','최고네!'],g:.4,d:2.3,m:'best',r:['ymM','dadM']}],tail:1.9,
 at(t,P,T,svg){const q=s=>svg.querySelector(s),ts=T.home.a-.7,u=.45,d=t<ts?t*330:ts*330+330*u*(1-Math.exp(-(t-ts)/u)),dE=ts*330+330*u,tr=win(t,T.turn.a+.2,T.turn.b,.4),go=t<ts?1:Math.exp(-(t-ts)/u),sw=win(t,T.blind.a-.25,T.blind.b,.25)*Math.sin(t*9);
  q('#hs').setAttribute('transform',`translate(${N(-((d*.9)%1600)-1100)} 0)`);q('#rd').setAttribute('transform',`translate(${N(-((d*2)%220)-1700)} 0)`);
  const mid=(T.a1.b+T.a2.a)/2,k=t<mid?T.a1.a+1:T.a2.a+1.5;q('#sc').setAttribute('transform',`translate(${N(clamp(800-(t-k)*(t<mid?560:480),-1900,3400))} 0)`);
  q('#hm').setAttribute('transform',`translate(${N(clamp(1140+(dE-d)*2.6,0,3600))} 0)`);
  const by=Math.sin(t*15)*4*go,rot=-5*tr+sw*3.2;for(const s of['#carb','#car'])q(s).setAttribute('transform',`translate(0 ${N(by)}) rotate(${N(rot)} 800 790)`);for(const[w,x]of[['#w1',450],['#w2',1240]])q(w).setAttribute('transform',`translate(${x} ${N(790+(x-800)*Math.tan(rot*Math.PI/180))}) rotate(${N(d*.9)})`);
  const slump=t>T.a2.a-.5&&t<T.tl.a?1:0;
  for(const n in P){const p=P[n];p.y+=by*1.4+(p.x-800)*Math.tan(rot*Math.PI/180);p.lean=rot-tr*7;p.rot-=tr*8;if(slump&&n!='byM'){p.hy+=10;p.rot+=n=='dadM'?6:-7}}
  const m=P.momM,D=P.dadM,b=P.byM,f=ease(seg(t,T.wind.b-.15,T.wind.b+.2))*(1-ease(seg(t,T.blind.b-.1,T.blind.b+.35))),fl=t>T.wind.a?1.6:1,open=pop(seg(t,.5,.95)),aw=t>ts?1-ease(seg(t,ts,ts+.4)):1;
  D.hR=[88,-196+Math.sin(t*6)*4,0];const mx=mix(m.x+20,D.x+4,f),my=mix(m.y-132,D.y-300,f)+(1-aw)*260;if(open>0&&aw>.1){m.hL=[-84,-196,0];if(f<.3)m.hR=[104,-196,0]}
  q('#map').setAttribute('display',open>0&&aw>.12?'inline':'none');q('#map').setAttribute('transform',`translate(${N(mx)} ${N(my+Math.sin(t*13)*4*fl)}) rotate(${N(rot+Math.sin(t*17)*2.2*fl+f*9)}) scale(${N(mix(.92,.86,f)*open*100)/100} ${N(mix(.92,1.05,f)*open*(1+Math.sin(t*23)*.05*fl)*100)/100})`);
  if(f>.4){D.hL=[-76,-300+Math.sin(t*22)*22,0];D.hR=[80,-270+Math.sin(t*22+2)*22,0]}
  const wv=q('#wd');wv.setAttribute('opacity',N(.75*go*10)/10);[...wv.children].forEach((e,i)=>{const c=(t*(1.3+i*.12)+i*.27)%1;e.setAttribute('transform',`translate(${N(1230-c*430)} ${N(380+i*56+by)})`);e.setAttribute('opacity',N(Math.sin(c*Math.PI)*10)/10)});
  if(t>T.tl.a&&t<T.turn.b){b.hL=[-92,-214+Math.sin(t*12)*10,0];b.aR=140;b.lid=0}
  if(t>T.best.a){b.aL=b.aR=140+Math.sin(t*16)*18;b.y-=Math.abs(Math.sin(t*8))*20;b.rot+=Math.sin(t*8)*5}
  if(t>T.best.b){const z=t-T.best.b;for(const n in P){const p=P[n];p.m=Math.sin(z*17+p.x)>-.3;p.hy-=Math.abs(Math.sin(z*9+p.x))*10;p.lid=n!='byM'}}}};
// 아빠의 포커페이스 (사장님 얼굴과 대사는 지어냄)
const city=[...Array(9)].map((_,i)=>`<rect x="${-196+i*46}" y="${-60-(i*37)%90}" width="46" height="240" fill="${['#8fb3d9','#a9c5e4','#7b9fca'][i%3]}" ${st(4)}/>`).join('');
SC.pay={bg:`${wide(-2000,2700,'#e7dcc4')}${wide(560,1000,'#8d6a4c')}${wide(556,8,INK)}<g transform="translate(800 250)"><svg x="-210" y="-130" width="420" height="260" viewBox="-210 -130 420 260"><rect x="-210" y="-130" width="420" height="260" fill="#bfe6ff"/>${city}</svg><path d="M-210-130H210V130H-210ZM0-130V130" fill="none" ${st(12)}/></g><g transform="translate(1250 215)">${box(-150,-62,300,124,'#fff',6,8)}${label(0,-14,32,'사훈')}${label(0,40,46,'아껴 쓰자','#e5484d')}</g><g transform="translate(330 560)">${box(-80,-250,160,250,'#a9744f',6,8)}${[0,1,2].map(i=>box(-64,-236+i*78,128,66,'#c98a52',4,5)+`<path d="M-16 ${-202+i*78}h32" ${st(8)}/>`).join('')}</g>`,
 front:`<path d="M820 706H1440V1500H820Z" fill="#7b4f34" ${st(8)}/>${box(790,676,680,44,'#a8633c',6,8)}<g transform="translate(1330 676)">${box(-86,-52,172,52,'#26232c',6,6)}${label(0,-13,34,'사 장','#ffd42e')}</g><g transform="translate(910 676)">${box(-54,-16,108,14,'#fff',2,4)}${box(-48,-30,108,14,'#fff',2,4)}</g><g id="sw">${drop(0,0)}</g><g id="stare" display="none"><path d="M0 0H190" stroke="#e5484d" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round"/></g>`,
 who:[A('boss',1120,806),A('dadO',560,816)],lines:[
 {w:'dadO',s:['사장님,','드릴 말씀이 있습니다.'],g:1,cap:'아빠 회사, 사장실'},
 {w:'boss',s:['무슨 일인가?'],g:.3,cam:[1000,480,1160]},
 {w:'dadO',s:['다른 회사에서','오라고 합니다.'],g:.4,d:2.2,cam:[700,480,1160],m:'bluff'},
 {w:'dadO',s:['(불러준 데 없음)'],g:.15,d:2,think:1,cam:[600,470,980]},
 {w:'boss',s:['뭐? 어디서?!'],g:.2,cam:[1020,480,1100],big:1,m:'where'},
 {w:'dadO',s:['그건 말씀','못 드립니다.'],g:.3,cam:[660,480,1100]},
 {w:'boss',s:['…'],g:.6,d:2.4,mute:1,cam:[830,480,1240],m:'stare'},
 {w:'dadO',s:['(눈 깜빡이면 진다)'],g:.1,d:2.1,think:1,cam:[640,470,900],m:'hold'},
 {w:'dadO',s:['안 올려주시면','그만두겠습니다.'],g:.4,d:2.4,cam:[660,480,1100],m:'ulti'},
 {w:'dadO',s:['(제발…)'],g:.15,d:1.6,think:1,cam:[560,470,860],m:'pls'},
 {w:'boss',s:['아이고, 알았네!','올려주면 되잖아!!'],g:.7,d:2.6,big:1,m:'give'},
 {w:'dadO',s:['감사합니다.'],g:.5,cam:[660,480,1100],m:'thx'}],tail:.9,
 at(t,P,T,svg){const d=P.dadO,b=P.boss,q=s=>svg.querySelector(s);const poker=t>T.bluff.a&&t<T.give.a;if(poker){d.lid=0;d.rot*=.25;d.hy=0;d.aL=8;d.aR=8;d.sq=1}
  if(t>T.where.a&&t<T.where.b){b.hL=[-70,-120,0];b.hR=[70,-120,0];b.y-=18}
  const st0=t>T.stare.a&&t<T.ulti.a;if(st0){b.lean=-7;b.rot=-4;b.lid=0;d.lean=3}const e=q('#stare');e.setAttribute('display',st0?'inline':'none');if(st0){const y=d.y-292*d.s;e.setAttribute('transform',`translate(${N(d.x+104)} ${N(y)})`);e.firstChild.setAttribute('d',`M0 0H${N(b.x-d.x-218)}`);e.firstChild.setAttribute('stroke-dashoffset',N(-t*40))}
  const w=q('#sw'),c=((t-T.stare.a)/1.5)%1;w.setAttribute('display',t>T.stare.a+.3&&t<T.give.a?'inline':'none');w.setAttribute('transform',`translate(${N(d.x-70)} ${N(d.y-370+c*150)})`);w.setAttribute('opacity',N(Math.min(1,(1-c)*4)*10)/10);
  if(t>T.pls.a&&t<T.pls.b)d.legs=.25+Math.sin(t*34)*.12;
  if(t>T.give.a&&t<T.give.b+.3){b.hL=[-58,-330+Math.sin(t*16)*12,0];b.hR=[58,-330+Math.sin(t*16+1)*12,0];b.rot+=Math.sin(t*14)*5}
  if(t>T.thx.a){const k=win(t,T.thx.a,T.thx.b+.4,.35);d.rot+=16*k;d.lean=9*k;d.aL=d.aR=12;d.lid=k>.5}}};
SC.pay2={bg:living,front:`<g id="env">${box(-72,-46,144,92,'#fff',6,6)}<path d="M-72-46L0 10 72-46" fill="none" ${st(5)}/>${label(0,38,30,'연봉 인상','#e5484d')}</g>`,who:[A('momT',620,812),A('dadO',980,816)],lines:[
 {w:'momT',s:['진짜 올려줬어?'],g:1,cap:'그날 저녁, 우리 집',cam:[800,480,1240]},
 {w:'dadO',s:['응. 그런데 사실은…'],g:.3,cam:[860,480,1140]},
 {w:'dadO',s:['불러준 데','없었어.'],g:.5,d:1.9,cam:[900,480,1000],m:'tell'},
 {w:'momT',s:['뭐어어어??'],g:.7,d:1.7,big:1,cam:[700,480,1140],m:'what'},
 {w:'dadO',s:['포커페이스!'],g:.4,d:2,big:1,cam:[880,480,1100],m:'pose'}],tail:1.8,
 at(t,P,T,svg){const d=P.dadO,m=P.momT;d.x=mix(1360,980,ease(seg(t,0,.8)));if(t<.8){d.walk=1;d.ph=t*14}const up=t>T.pose.a?ease(seg(t,T.pose.a,T.pose.a+.3)):0;d.hL=[mix(-72,-128,up),mix(-128,-226,up),0];if(up){d.hR=[52,-218,0];d.rot=-7;d.lid=0}
  svg.querySelector('#env').setAttribute('transform',`translate(${N(d.x+(d.hL[0]-34)*d.s)} ${N(d.y+(d.hL[1]-34)*d.s)}) rotate(${N(-8+Math.sin(t*3)*3)})`);
  if(t>T.what.a&&t<T.what.b){m.aL=m.aR=138+Math.sin(t*20)*8;m.y-=Math.sin(seg(t,T.what.a,T.what.a+.4)*Math.PI)*60}
  if(t>T.pose.b){const q=t-T.pose.b;for(const p of[m,d]){p.m=Math.sin(q*17+p.x)>-.3;p.hy-=Math.abs(Math.sin(q*9+p.x))*12;p.lid=1}}}};
// 아빠 경찰 되다 (판매원 얼굴과 대사는 지어냄)
const vac=(id,gold=1)=>`<g id="${id}"><path class="hose" d="M20-70Q70-190 130-150L196-14" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path class="hose" d="M20-70Q70-190 130-150L196-14" fill="none" stroke="#9aa0aa" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>${box(158,-22,96,26,'#26232c',8,6)}<path d="M-104-6Q-110-104-20-108Q74-104 78-6Z" fill="#8e5bd0" ${st(8)}/><path d="M-88-46H64" ${st(5)}/><circle cx="-14" cy="-76" r="14" fill="#ffd42e" ${st(5)}/><circle cx="-72" cy="0" r="24" fill="#26232c" ${st(6)}/><circle cx="48" cy="0" r="24" fill="#26232c" ${st(6)}/>${[[-54,-132],[60,-122]].map(([x,y])=>`<path class="tw" d="M${x} ${y-24}l7 17 17 7-17 7-7 17-7-17-17-7 17-7z" fill="#fff" ${st(4)}/>`).join('')}</g>`;
const caphat=`<g id="cop" display="none"><path d="M-112-14Q-132-92-66-112Q0-138 66-112Q132-92 112-14Q0-46-112-14Z" fill="#2f4a86" ${st(8)}/><path d="M-112-14Q0-52 112-14Q116 10 98 12Q0-22-98 12Q-116 10-112-14Z" fill="#1b2747" ${st(7)}/><path d="M0-108L12-84 38-82 18-64 24-38 0-52-24-38-18-64-38-82-12-84Z" fill="#ffd42e" ${st(5)}/></g>`;
const hat=(svg,p,k)=>{const e=svg.querySelector('#cop');p.hat=k;e.setAttribute('display',k>0?'inline':'none');if(k<=0)return;const r=p.rot*Math.PI/180,L=150*p.s;e.setAttribute('transform',`translate(${N(p.x+Math.sin(r)*L)} ${N(p.y+(p.hy-200)*p.s-Math.cos(r)*L-(1-k)*260)}) rotate(${N(p.rot)}) scale(${p.s})`)};
SC.vac1={bg:`${homeRoom(0)}${homeBack(170)}<g transform="translate(250 640)">${box(-120,-460,240,460,'#8a5a3b',6,9)}${box(-92,-430,184,170,'#a9744f',4,5)}${box(-92,-230,184,190,'#a9744f',4,5)}<circle cx="86" cy="-240" r="13" fill="#ffd42e" ${st(5)}/></g>`,front:`<g id="du">${[...Array(14)].map((_,i)=>`<circle r="${6+i%4*3}" fill="#b9a68a" ${st(3)}/>`).join('')}</g>${vac('v1')}`,who:[A('sales',560,816),A('momT',1180,812)],lines:[
 {w:'door',s:['딩동~'],at:[300,300],nav:1,g:.6,d:1,cap:'어느 날, 우리 집'},
 {w:'sales',s:['사모님! 이 청소기는','보통 청소기가 아닙니다!'],g:.9,d:2.8,m:'in'},
 {w:'momT',s:['어머, 뭐가 다른데요?'],g:.3,cam:[960,480,1160]},
 {w:'sales',s:['먼지가 알아서','빨려 들어갑니다!!'],g:.3,d:2.8,big:1,m:'suck'},
 {w:'momT',s:['어머 어머 어머!'],g:.2,cam:[960,480,1160],m:'wow'},
 {w:'sales',s:['오늘만 이 가격!'],g:.3,cam:[720,480,1160]},
 {w:'momT',s:['살게요!!'],g:.3,d:1.7,big:1,m:'buy'}],tail:.7,
 at(t,P,T,svg){const s=P.sales,m=P.momT,k=ease(seg(t,T.in.a-.8,T.in.a));s.x=mix(260,560,k);s.hide=t<T.in.a-.8;if(k>0&&k<1){s.walk=1;s.ph=t*15}
  svg.querySelector('#v1').setAttribute('display',s.hide?'none':'inline');svg.querySelector('#v1').setAttribute('transform',`translate(${N(s.x+190)} 800) ${t>T.suck.a&&t<T.wow.b?`rotate(${N(Math.sin(t*40)*1.5)})`:''}`);svg.querySelectorAll('.tw').forEach((e,i)=>e.setAttribute('opacity',Math.sin(t*6+i*2)>0?1:0));if(!s.hide&&k>=1)s.hR=[86,-150,0];
  const on=t>T.suck.a&&t<T.wow.b;svg.querySelector('#du').setAttribute('display',on?'inline':'none');if(on)svg.querySelectorAll('#du circle').forEach((e,i)=>{const c=(t*1.1+i/14)%1,e2=c*c;e.setAttribute('transform',`translate(${N(mix(1010+(i*83)%430,980,e2))} ${N(mix(560+(i*61)%230,798,e2)+Math.sin(t*9+i)*8*(1-c))}) scale(${N((1-c*.6)*10)/10})`)});
  if(t>T.wow.a&&t<T.wow.b){m.hL=[-52,-226,0];m.hR=[52,-226,0]}if(t>T.buy.a){m.aL=m.aR=145+Math.sin(t*16)*12;m.y-=Math.abs(Math.sin(t*8))*22;s.hL=[-60,-250,0]}}};
SC.vac2={bg:living,front:`${vac('v2')}<g id="tag"><path d="M0-96V-60" ${st(5)}/>${box(-150,-62,300,104,'#fff',8,7)}${label(0,8,45,'1,500,000원','#e5484d')}</g>`,who:[A('momT',470,812),A('dadT',1120,816)],lines:[
 {w:'momT',s:['여보!','나 청소기 샀어!'],g:.9,cap:'그날 저녁',m:'hi'},
 {w:'dadT',s:['오, 잘했네.','얼마 줬어?'],g:.3,cam:[960,480,1160]},
 {w:'momT',s:['그게… 좀…'],g:.5,cam:[660,480,1100],m:'um'},
 {w:'dadT',s:['0이 몇 개야?!!'],g:1.5,d:2,big:1,m:'zero'},
 {w:'momT',s:['나… 속은 거야?'],g:.4,cam:[640,480,1100],m:'sad'},
 {w:'dadT',s:['전화기 줘 봐.'],g:.5,d:2,cam:[1060,480,1000],m:'phone'}],tail:.7,
 at(t,P,T,svg){const m=P.momT,d=P.dadT;svg.querySelector('#v2').setAttribute('transform','translate(740 800)');svg.querySelectorAll('.tw').forEach((e,i)=>e.setAttribute('opacity',Math.sin(t*6+i*2)>0&&t<T.zero.a?1:0));const k=pop(seg(t,T.um.b,T.um.b+.4));const g=svg.querySelector('#tag');g.setAttribute('display',k>0?'inline':'none');g.setAttribute('transform',`translate(780 ${N(560+Math.sin(t*3)*5)}) scale(${N(k*100)/100})`);
  if(t<T.hi.b){m.hR=[104,-150,0]}if(t>T.um.a&&t<T.um.b){m.hR=[30,-206,0];m.rot=-9}if(t>T.um.b+.4&&t<T.zero.b){d.x-=70*ease(seg(t,T.um.b+.4,T.um.b+.9));d.lean=-6}
  if(t>T.zero.a&&t<T.zero.b){d.hL=[-58,-330,0];d.hR=[58,-330,0];d.y-=Math.sin(seg(t,T.zero.a,T.zero.a+.4)*Math.PI)*70}if(t>=T.zero.b)d.x-=70;if(t>T.sad.a-.2){m.rot=10;m.hy=10;m.aL=m.aR=6}if(t>T.phone.a){d.rot*=.3;d.lid=0;d.hL=[-118,-168,0]}}};
const handy=`<path d="M-15-44H15Q22-44 22-37V37Q22 44 15 44H-15Q-22 44-22 37V-37Q-22-44-15-44Z" fill="#26232c" ${st(5)}/>${box(-14,-34,28,34,'#bfe6ff',3,3)}`;
SC.vac3={bg:`<rect x="-3000" y="-2000" width="3800" height="4600" fill="#33406e"/><rect x="800" y="-2000" width="3800" height="4600" fill="#ffd98a"/><g id="sir" opacity="0"><rect x="-3000" y="-2000" width="3800" height="4600" fill="#e5484d"/></g><rect x="-3000" y="700" width="3800" height="2000" fill="#26305a"/><rect x="800" y="700" width="3800" height="2000" fill="#e0a94f"/>${[960,1130,1300,1470].map((x,i)=>box(x-70,560-i%2*70,140,140+i%2*70,'#d9a066',5,6)+label(x,650-i%2*70,30,'청소기')).join('')}`,
 front:`<path d="M800-2000V2600" ${st(16)}/><g id="ph1">${handy}</g><g id="ph2">${handy}</g><g id="sw2">${drop(0,0)}${drop(150,-16)}${drop(-16,60)}</g>${caphat}`,who:[A('dadT',430,816,{hat:1}),A('sales',1170,816)],lines:[
 {w:'sales',s:['네~ 고객님~'],g:1.1,cam:[1000,480,1240],cap:'아빠의 전화'},
 {w:'dadT',s:['흠, 흠.'],g:.4,cam:[560,480,1060],m:'hm'},
 {w:'dadT',s:['경찰입니다.'],g:.9,d:2,big:1,cam:[560,450,1100],m:'cop'},
 {w:'sales',s:['겨, 경찰이요?!!'],g:.4,d:2,big:1,cam:[1050,470,1100],m:'eek'},
 {w:'dadT',s:['청소기 파셨죠?','환불하셔야겠는데요.'],g:.3,d:2.8,m:'ask'},
 {w:'sales',s:['지금 당장','해드리겠습니다!!'],g:.3,d:2.5,big:1,m:'ok'}],tail:.8,
 at(t,P,T,svg){const d=P.dadT,s=P.sales,q=x=>svg.querySelector(x);d.hR=[92,-262+d.hy,0];s.hL=[-92,-262+s.hy,0];for(const[i,p,h]of[['#ph1',d,d.hR],['#ph2',s,s.hL]])q(i).setAttribute('transform',`translate(${N(p.x+h[0]*p.s)} ${N(p.y+h[1]*p.s)}) rotate(${h[0]>0?-12:12})`);
  if(t>T.hm.a&&t<T.hm.b)d.hL=[-20,-196,0];const k=t>T.hm.b?ease(seg(t,T.hm.b+.1,T.cop.a-.1)):0;if(k>0){d.rot*=.3;d.lid=0}hat(svg,d,k);q('#sir').setAttribute('opacity',t>T.cop.a?N(Math.max(0,Math.sin(t*7))*4)/10:0);
  const sc=t>T.eek.a;q('#sw2').setAttribute('display',sc?'inline':'none');if(sc){q('#sw2').setAttribute('transform',`translate(${N(s.x-74)} ${N(s.y-390+(t*70)%30)})`);s.x+=Math.sin(t*46)*3;s.legs=.25+Math.sin(t*38)*.14;s.lid=0;s.hR=[56,-320+Math.sin(t*20)*8,0]}
  if(t>T.ok.a){const b=Math.abs(Math.sin((t-T.ok.a)*5));s.rot+=16*b;s.lean=-5*b}}};
SC.vac4={bg:living,front:`<g id="cash">${[0,1,2].map(i=>`<g transform="translate(${i*7} ${-i*9}) rotate(${-10+i*9})">${box(-62,-32,124,64,'#8fd18a',4,5)}<circle r="17" fill="#d9f2d3" ${st(4)}/></g>`).join('')}</g>${caphat}`,who:[A('momT',620,812),A('dadT',980,816,{hat:1})],lines:[
 {w:'dadT',s:['환불받았어.'],g:.9,cap:'잠시 뒤',cam:[840,470,1200],m:'got'},
 {w:'momT',s:['당신 언제','경찰 됐어?'],g:.4,d:2.2,cam:[760,480,1140],m:'when'},
 {w:'dadT',s:['방금.'],g:.6,d:1.7,big:1,cam:[920,450,1040],m:'now'}],tail:2,
 at(t,P,T,svg){const d=P.dadT,m=P.momT;d.hL=[-88,-176+Math.sin(t*4)*4,0];svg.querySelector('#cash').setAttribute('transform',`translate(${N(d.x-112)} ${N(d.y-204+Math.sin(t*4)*4)})`);if(t>T.now.a-.35){d.hR=[82,-316,0];d.rot=-4;d.lid=0}
  if(t>T.now.b){const q=t-T.now.b;for(const p of[m,d]){p.m=Math.sin(q*17+p.x)>-.3;p.hy-=Math.abs(Math.sin(q*9+p.x))*12;p.lid=1}m.aL=m.aR=120+Math.sin(q*14)*16}hat(svg,d,1)}};
// 왜 나만 놔두고 가
const chase=(bg,lines,o={})=>({bg,cam:[740,550,1330],who:[A('by06',330,806),A('ym06',830,806),A('momT',1020,812),A('dadT',1240,816)],lines,tail:.3,walk:1,...o,
 at(t,P,T,svg){const v=o.v||8.5;for(const n of['ym06','momT','dadT','by06']){const p=P[n],f=n=='by06'?1.7:1;p.walk=1;p.ph=t*v*f+p.x;p.y-=Math.abs(Math.sin(p.ph))*9;p.aL=26*Math.sin(p.ph);p.aR=-p.aL}
  const b=P.by06;b.x=mix(120,430,seg(t,0,T.end.b));if(t>T.end.a){b.aL=b.aR=140+Math.sin(t*24)*24}svg.querySelectorAll('.sc').forEach(e=>e.setAttribute('transform',`translate(${N(-((t*300*(e.dataset.v||1))%(+e.dataset.p))-1200)} 0)`))}});
const scroll=(p,n,f,v=1)=>`<g class="sc" data-p="${p}" data-v="${v}">${[...Array(n)].map((_,i)=>f(i*p,i)).join('')}</g>`;
const park=(sky,g)=>`${wide(-2000,2680,sky)}${cloud(400,130)}${cloud(1250,190,.9)}${scroll(420,12,x=>tree(x,690,1.25))}${wide(680,3000,g)}${wide(676,7,INK)}${wide(760,90,'#efd9a7')}${scroll(520,10,x=>`<path d="M${x} 720q8-26 16 0M${x+20} 726q8-26 16 0" fill="none" stroke="#3e8f4d" stroke-width="7" stroke-linecap="round"/>`,1.2)}`;
SC.wait1=chase(park('#8ed1f2','#8fd18a'),[{w:'by06',s:['왜 나만','놔두고 가~!'],g:1.4,d:2,cap:'여행지 1',m:'end'}]);
SC.wait2=chase(`${wide(-2000,2680,'#ffd6a0')}${cloud(300,160)}${scroll(1500,5,x=>pisa(x+300,690),.6)}${wide(680,3000,'#a5d68a')}${wide(676,7,INK)}${wide(760,90,'#f3e6cf')}`,[{w:'by06',s:['왜 나만','놔두고 가~!!'],g:.7,d:1.7,cap:'여행지 2',big:1,m:'end'}],{v:10});
SC.wait3=chase(`${wide(-2000,2680,'#3b4a8c')}<circle cx="1280" cy="150" r="60" fill="#ffe27a"/>${scroll(1700,5,x=>eiffel(x+300,690,1.05),.6)}${wide(680,3000,'#5b6aa8')}${wide(676,7,INK)}${wide(760,90,'#8b98cf')}`,[{w:'by06',s:['왜~~ 나만~~','놔두고 가~~!!!'],g:.5,d:1.8,cap:'여행지 3',big:1,m:'end'}],{v:12});
SC.wait4={cam:[860,500,1420],bg:park('#ffc27a','#7cc27a').replaceAll('class="sc"','class="sc" id="k"'),who:[A('by06',420,806),A('dadT',1000,816),A('momT',1230,812),A('ym06',800,806)],lines:[
 {w:'dadT',s:['그럼 이번엔','보영이가 맨 앞!'],g:1,cam:[800,480,1240],m:'call'},
 {w:'by06',s:['진짜??'],g:.2,cam:[640,480,1100],m:'really'},
 {w:'by06',s:['출발~~!!'],g:1.7,big:1,m:'go'},
 {w:'ym06',s:['왜 나만','놔두고 가~~!!'],g:1.4,d:2.4,big:1,m:'ym'}],tail:1.6,
 at(t,P,T,svg){const b=P.by06,d=P.dadT,m=P.momT,y=P.ym06,r=seg(t,T.really.b,T.really.b+.6),j=seg(t,T.really.b+.6,T.really.b+1.2),go=Math.max(0,t-T.go.a),x=go*105;
  if(r>0&&r<1){b.walk=1;b.ph=t*18}b.x=mix(420,900,r);if(j>0){b.x=mix(900,1000,j)+x;b.y=mix(806,816-275,j)-Math.sin(j*Math.PI)*110;b.aL=b.aR=j<1?150:t>T.go.a?120+Math.sin(t*12)*22:20;b.sit=.6*j}
  d.x+=x;m.x+=x;if(j>=1&&t<T.go.a)d.sq*=.97;if(go>0){for(const p of[d,m]){p.walk=1;p.ph=t*9+p.x*.01;p.y-=Math.abs(Math.sin(p.ph))*9}b.y-=Math.abs(Math.sin(d.ph))*9;d.aL=d.aR=150}
  if(t>T.ym.a-.5){const g=t-T.ym.a+.5;y.walk=1;y.ph=t*17;y.x=800+g*70;y.aL=y.aR=140+Math.sin(t*24)*22;y.y-=Math.abs(Math.sin(y.ph))*9}
  svg.querySelectorAll('.sc').forEach(e=>e.setAttribute('transform','translate(-1300 0)'))}};
// 마지막
SC.close=couch([
 {w:'mom',s:['우리 사진 찍자!'],g:1,cam:[820,520,1150],cap:'2026년의 마지막 날'},
 {w:'ym',s:['하나, 둘…'],g:.4,m:'cnt'},
 {w:'by',s:['셋!!'],g:.2,d:.9,big:1,m:'snap'}],{tail:3.4,flash:'snap',
 at(t,P,T){const w=ease(seg(t,T.cnt.a,T.cnt.b));P.ym.aL=mix(P.ym.aL,140,w);P.by.aR=mix(P.by.aR,140,w);P.dad.aR=mix(P.dad.aR,-30,w);P.mom.aL=mix(P.mom.aL,-30,w);P.dad.rot=6*w;P.mom.rot=-6*w;P.ym.rot=6*w;P.by.rot=-6*w;if(t>T.snap.a)for(const n in P){P[n].m=1;P[n].lid=0}
  if(t>T.snap.b+.6){const q=t-T.snap.b-.6;Object.values(P).forEach((p,i)=>{p.y-=Math.abs(Math.sin(q*5+i*.7))*46;p.aL=p.aR=140})}}});

/* ---------- 재생기 ---------- */
class Toon{
 constructor(el,ids,on={}){this.el=el;this.on=on;this.parts=[];let T0=0;
  for(const id of ids){const s=SC[id],T={};let t=0;s.lines=s.lines.map(l=>{l={...l,a:t+l.g};l.b=l.a+(l.d||clamp(1+l.s.join('').length*.1,1.5,3));t=l.b;if(l.m)T[l.m]=l;return l});const dur=t+(s.tail||.6);this.parts.push({s,T,t0:T0,dur});T0+=dur}
  this.end=T0;this.cur=-1;this.t=0;this.playing=false;
  el.innerHTML='<svg class="stage" preserveAspectRatio="xMidYMid meet" role="img" aria-label="가족 만화"></svg><div class="cap" hidden></div>';this.svg=el.firstChild;this.cap=el.lastChild;this.ro=new ResizeObserver(()=>this.draw(this.t));this.ro.observe(el);this.draw(0)}
 build(i){const{s}=this.parts[i];this.cur=i;this.svg.innerHTML=`${s.bg}<g class="who"></g>${s.seat||''}${s.front||''}<g class="bub"></g><circle class="iris" cx="0" cy="0" fill="none" stroke="${INK}" stroke-width="4000"/><rect class="fl" x="-3000" y="-3000" width="9000" height="9000" fill="#fff" opacity="0"/>`;
  this.P={};const w=this.svg.querySelector('.who');for(const c of s.who){const p=person(c);w.append(p.g);this.P[c.id]=p}
  const bg=this.svg.querySelector('.bub');this.B=s.lines.map(l=>{const fs=l.big?66:52,W=Math.max(110,...l.s.map(x=>measure(x,fs)))+64,H=l.s.length*fs*1.18+38,g=document.createElementNS('http://www.w3.org/2000/svg','g');
   g.innerHTML=(l.think?`<rect x="${-W/2}" y="${-H-30}" width="${W}" height="${H}" rx="${H/2}" fill="#e9ecf4" ${st(6)} stroke-dasharray="2 15"/><circle cx="-6" cy="-14" r="9" fill="#e9ecf4" ${st(5)}/><circle cx="4" cy="6" r="5" fill="#e9ecf4" ${st(4)}/>`:l.nar?`<rect x="${-W/2}" y="${-H-26}" width="${W}" height="${H}" rx="10" fill="#000" opacity=".72"/>`:l.nav?`<rect x="${-W/2}" y="${-H-26}" width="${W}" height="${H}" rx="14" fill="#26232c" ${st(6)}/>`:`<path d="M${-W/2+34} ${-H-26}H${W/2-34}q34 0 34 34V-60q0 34-34 34H18L0 0-18-26H${-W/2+34}q-34 0-34-34V${-H+8}q0-34 34-34Z" fill="#fff" ${st(7)}/>`)+l.s.map((x,i)=>`<text x="0" y="${-H-26+19+fs*.92+i*fs*1.18}" font-size="${fs}" text-anchor="middle" fill="${l.nav?'#7dff9a':l.nar?'#fff':INK}"></text>`).join('');
   g.querySelectorAll('text').forEach((e,i)=>e.textContent=l.s[i]);g.setAttribute('display','none');bg.append(g);return{g,W,H}})}
 camera(t,s,T){const asp=(this.el.clientWidth/this.el.clientHeight)||1.78,full=s.cam||[800,450,1600],K=[[-9,full]];for(const l of s.lines)K.push([l.a-.3,l.cam||full,l]);K.push([s.lines.at(-1).b+.15,full]);
  const fit=([cx,cy,w],l)=>{let vw=w,vh=w*.5625;if(asp<1){vw=Math.min(w,900);const p=l&&this.pose&&this.pose[l.w];cx=clamp(p?p.x:cx,vw/2-60,1660-vw/2);vh=vw/asp;cy=560-vh*.08}else if(asp>16/9)vw=vh*asp;else vh=vw/asp;if(asp>=1&&l&&!l.at){const c=s.who.find(q=>q.id==l.w),b=this.B[s.lines.indexOf(l)];if(c&&b){const bot=cy+vh/2,need=c.y-this.P[c.id].top*(c.s||1)+(c.sit||0)*40*(c.s||1)-(c.hat?92:0)-b.H-46;if(bot-vh>need){vh=bot-need;vw=vh*asp;cy=bot-vh/2}}}cy=asp<1?cy:Math.min(cy,906-vh/2);return[cx-vw/2,cy-vh/2,vw,vh]};
  let i=K.length-1;while(i&&K[i][0]>t)i--;const b=fit(K[i][1],K[i][2]),a=i?fit(K[i-1][1],K[i-1][2]):b,k=ease(seg(t,K[i][0],K[i][0]+.45));return a.map((v,j)=>mix(v,b[j],k))}
 draw(t){this.t=t=clamp(t,0,this.end-.001);let i=this.parts.findIndex(p=>t<p.t0+p.dur);if(i!=this.cur)this.build(i);const{s,T,t0,dur}=this.parts[i],u=t-t0,P={};
  s.who.forEach((c,n)=>{const bl=(u+n*1.31)%3.1>2.98;P[c.id]={x:c.x,y:c.y,s:c.s||1,flip:1,sit:c.sit||0,walk:0,ph:0,aL:12+Math.sin(u*2+n)*2,aR:12+Math.sin(u*2+n)*2,rot:Math.sin(u*1.7+n)*1.6,hy:Math.sin(u*3.4+n)*2,m:0,lid:bl,sq:1+Math.sin(u*3.4+n)*.008,lean:0,puff:0}});
  const cur=s.lines.find(l=>u>=l.a&&u<l.b);
  if(cur){const p=P[cur.w];if(p&&!cur.mute&&!cur.think){const k=win(u,cur.a,cur.b-.2,.1),big=cur.big?1.5:1;p.m=k*(.45+.55*Math.sin((u-cur.a)*19)+.2*Math.sin((u-cur.a)*31));p.rot+=Math.sin(u*7)*3*k*big;p.hy-=Math.abs(Math.sin(u*9))*6*k*big;p.aR+=k*(52+Math.sin(u*7)*16)*big;p.aL+=k*(16+Math.sin(u*6)*10)*big}
   if(p)for(const c of s.who)if(c.id!=cur.w)P[c.id].rot+=clamp((p.x-P[c.id].x)/90,-5,5)*win(u,cur.a,cur.b,.3);
   for(const n of cur.r||[]){const q=P[n],k=win(u,cur.a+.2,cur.b,.15);q.m=Math.max(q.m,k*(Math.sin(u*20)>-.2));q.hy-=Math.abs(Math.sin(u*12))*8*k}}
  this.pose=P;s.at?.(u,P,T,this.svg);for(const id in P)this.P[id].set(P[id]);
  const v=this.camera(u,s,T);this.svg.setAttribute('viewBox',v.map(N).join(' '));
  s.lines.forEach((l,n)=>{const b=this.B[n],on=u>=l.a&&u<l.b+.05;if(!on){b.g.setAttribute('display','none');return}b.g.removeAttribute('display');const p=P[l.w],z=pop(seg(u,l.a,l.a+.22))*Math.min(1,v[2]/b.W*.94);let x=l.at?l.at[0]:p.x,y=l.at?l.at[1]:p.y-this.P[l.w].top*p.s*p.sq+(p.sit*40+p.hy)*p.s-6-((p.tk||0)*82+(p.hat||0)*92)*p.s;x=clamp(x,v[0]+b.W*z/2+12,v[0]+v[2]-b.W*z/2-12);y=Math.max(y,v[1]+(b.H+26)*z+12);b.g.setAttribute('transform',`translate(${N(x)} ${N(y)}) scale(${z.toFixed(3)})`)});
  const c0=s.lines.find(l=>l.cap),c=s.lines.find(l=>l.cap&&u>(l==c0?.25:l.a-.8)&&u<l.b+.2);this.cap.hidden=!c;if(c&&this.cap.textContent!=c.cap)this.cap.textContent=c.cap;
  const last=i==this.parts.length-1,o=Math.min(seg(u,0,.45),last?1:1-seg(u,dur-.35,dur)),R=Math.hypot(v[2],v[3])/2+20,ir=this.svg.querySelector('.iris');ir.setAttribute('cx',N(v[0]+v[2]/2));ir.setAttribute('cy',N(v[1]+v[3]/2));ir.setAttribute('r',N(2000+R*ease(o)));ir.setAttribute('display',o<1?'inline':'none');
  const fl=s.flash&&T[s.flash];this.svg.querySelector('.fl').setAttribute('opacity',fl&&u>fl.b?1-seg(u,fl.b,fl.b+.6):0)}
 cues(a,b){for(const{s,T,t0}of this.parts)for(const l of s.lines){if(!l.nar&&l.a+t0>a&&l.a+t0<=b)this.on.sound?.(l.nav?'nav':l.big?'big':'pop');if(s.flash&&T[s.flash]==l&&l.b+t0>a&&l.b+t0<=b)this.on.sound?.('snap')}}
 play(){if(this.playing)return;this.playing=true;this.on.run?.(this.t);let last=performance.now();const f=n=>{if(!this.playing)return;let d=Math.min(.1,(n-last)/1000);const a=this.t;d=this.on.clock?.(a,d)??d;last=n;this.draw(a+d);this.cues(a,this.t);if(this.t>=this.end-.01){this.playing=false;this.on.end?.();return}this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
 pause(){this.playing=false;cancelAnimationFrame(this.raf);this.on.halt?.()}
 stop(){this.pause();this.ro.disconnect()}}
const mctx=document.createElement('canvas').getContext('2d');function measure(s,fs){mctx.font=`${fs}px Jua,"Apple SD Gothic Neo",sans-serif`;return mctx.measureText(s).width}
