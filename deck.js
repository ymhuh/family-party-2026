// 넘기기, 쪽 번호와 목록, 사진 배치, 소리
const $=(s,e=document)=>e.querySelector(s),deck=$('#deck'),bar=$('#bar i');
let at=0,step=0,toon=null,busy=0,steps=1;
/* 소리: 말풍선 톡, 내비 삑, 사진 찰칵 */
let ac=null,mute=false;const wake=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}bgm.poke()};
function sound(k){if(!ac||mute||ac.state!='running')return;const t=ac.currentTime,n=(f,a,d,v,ty='sine',f2=f)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+a);o.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(0,t+a);g.gain.linearRampToValueAtTime(v,t+a+.008);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(g);g.connect(ac.destination);o.start(t+a);o.stop(t+a+d+.02)};
 if(k=='pop')n(420,0,.12,.16,'sine',760);if(k=='big'){n(300,0,.2,.2,'triangle',900);n(620,.08,.2,.14,'sine',1100)}if(k=='nav'){n(880,0,.12,.12);n(1175,.13,.2,.12)}
 if(k=='snap'){const b=ac.createBuffer(1,4400,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<4400;i++)d[i]=(Math.random()*2-1)*(1-i/4400)**3;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.35;s.connect(g);g.connect(ac.destination);s.start()}
 if(k=='ding')[523,659,784,1047].forEach((f,i)=>n(f,i*.08,.5,.12))}
/* 만화 배경음악: b/첫장면이름.mp3 (브금/작곡.py 로 만듦). 그림 시간을 음악에 맞춤. 소리가 막혀 있으면 그림만 나오고, 누르는 순간 이어서 나옴 */
const bg=new Audio;bg.preload='auto';let bgOn=0,bgFade=0,bgSeek=0;const bgSrc=k=>`b/${k}.mp3?v=1`,bgWarm=new Map;
const bgm={load(k){if(!bgWarm.has(k)){const a=new Audio;a.preload='auto';a.src=bgSrc(k);bgWarm.set(k,a)}},
 run(k,t){clearInterval(bgFade);bgOn=1;if(bg.dataset.k!=k){bg.dataset.k=k;bg.src=bgSrc(k)}bg.volume=1;bg.muted=mute;if(Math.abs(bg.currentTime-t)>.05)bg.currentTime=t;bg.play()?.catch(()=>{})},
 halt(){bgOn=0;clearInterval(bgFade);if(bg.paused)return;let v=1;bgFade=setInterval(()=>{v-=.2;if(v<=0){clearInterval(bgFade);bg.pause()}else bg.volume=v},40)},
 poke(){if(bgOn&&bg.paused&&!bg.ended&&toon?.playing){bg.currentTime=toon.t;bg.play()?.catch(()=>{})}},
 clock(t,d){if(!bgOn||bg.paused||bg.seeking||bg.readyState<3)return d;const e=bg.currentTime-t-d;if(e>.4)return d+e;if(e<-.4){const n=performance.now();if(n-bgSeek>2000){bgSeek=n;bg.currentTime=t+d}return d}return d+clamp(e*.12,-d*.6,d)}};
// 음악 파일을 못 읽으면 잠시 뒤 다시 불러와서 이어 틂 (한 만화에 세 번까지)
let bgTry=0,bgKey='';bg.onerror=()=>{const k=bg.dataset.k;if(!k)return;if(k!=bgKey){bgKey=k;bgTry=0}if(bgTry++<3)setTimeout(()=>{if(bg.dataset.k!=k||!bg.error)return;bg.src=bgSrc(k)+'&r='+bgTry;if(bgOn&&toon){bg.currentTime=toon.t;bg.play()?.catch(()=>{})}},400*bgTry);else delete bg.dataset.k};
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const img=k=>{const i=new Image;i.src=`p/${k}.jpg`;i.alt='';i.decoding='async';return i};
const HK=k=>head(k),face=(k,cls='')=>{const h=HEADS[HK(k)],e=E('span','face '+cls);e.style.aspectRatio=`${h.w}/${h.h}`;for(const s of['','_o']){const i=new Image;i.src=`h/${HK(k)}${s}.webp`;i.alt='';if(s)i.className='o';e.append(i)}return e};
/* 사진을 화면에 가장 크게: 줄 나누는 방법을 모두 따져 봄 */
function fit(W,H,ar,gap,cap){let best=null;const n=ar.length;for(let m=0;m<1<<(n-1);m++){const rows=[[0]];for(let i=1;i<n;i++)m>>(i-1)&1?rows.push([i]):rows.at(-1).push(i);
  const inv=rows.map(r=>r.reduce((a,i)=>a+ar[i],0)),av=rows.map((r,i)=>(W-gap*(r.length-1))/inv[i]),tot=av.reduce((a,b)=>a+b,0),room=H-gap*(rows.length-1)-cap*rows.length;let hs=av;if(tot>room){const c=Math.min(...av,room/rows.length);hs=rows.map(()=>c);const s=[...av].sort((a,b)=>a-b);let left=room,cnt=rows.length;hs=av.slice();for(const v of s){if(v<=left/cnt){left-=v;cnt--}else break}const lim=left/Math.max(1,cnt);hs=av.map(v=>Math.min(v,lim))}
  const area=rows.reduce((a,r,i)=>a+hs[i]**2*inv[i],0),small=Math.min(...hs.map((h,i)=>Math.min(...rows[i].map(j=>h*Math.sqrt(ar[j])))));const sc=area*Math.min(1,small/Math.min(W,H)/.62);if(!best||sc>best.sc)best={sc,rows,hs}
  // 같은 묶음을 세로줄로 세운 모양 (큰 사진 하나 + 쌓은 두 장)
  if(n>2&&W>H){const q=rows.map(r=>r.reduce((a,i)=>a+1/ar[i],0)),v=rows.map((r,i)=>(H-gap*(r.length-1)-cap*r.length)/q[i]),tw=v.reduce((a,b)=>a+b,0),k=Math.min(1,(W-gap*(rows.length-1))/tw),ws=v.map(x=>x*k),A=rows.reduce((a,r,i)=>a+ws[i]**2*q[i],0),sm=Math.min(...rows.flatMap((r,i)=>r.map(j=>ws[i]/Math.sqrt(ar[j])))),s2=A*Math.min(1,sm/Math.min(W,H)/.62);if(s2>best.sc)best={sc:s2,cols:rows,ws}}}return best}
function lay(box,items){const W=box.clientWidth,H=box.clientHeight,gap=Math.max(12,Math.min(W,H)*.03),cap=items.some(i=>i.c)?Math.max(30,innerHeight*.055):0,pad=Math.max(5,Math.min(W,H)*.011);if(W<50||H<50)return;const b=fit(W-pad*2,H-pad*2,items.map(i=>i.ar),gap+pad*2,cap+pad*2);
 if(b.cols){let x=(W-b.ws.reduce((a,w)=>a+w+pad*2,0)-gap*(b.cols.length-1))/2;b.cols.forEach((c,ci)=>{const w=b.ws[ci],h=c.reduce((a,i)=>a+w/items[i].ar+cap+pad*2,0)+gap*(c.length-1);let y=(H-h)/2;for(const i of c){const q=items[i];Object.assign(q.e.style,{left:x+'px',top:y+'px',width:w+pad*2+'px'});Object.assign(q.i.style,{height:w/q.ar+pad*2+'px',borderWidth:pad+'px'});y+=w/q.ar+cap+pad*2+gap}x+=w+pad*2+gap});return}
 let y=(H-b.hs.reduce((a,h)=>a+h+cap+pad*2,0)-gap*(b.rows.length-1))/2;b.rows.forEach((r,ri)=>{const h=b.hs[ri],w=r.reduce((a,i)=>a+items[i].ar*h+pad*2,0)+gap*(r.length-1);let x=(W-w)/2;for(const i of r){const q=items[i],pw=q.ar*h+pad*2;Object.assign(q.e.style,{left:x+'px',top:y+'px',width:pw+'px'});Object.assign(q.i.style,{height:h+pad*2+'px',borderWidth:pad+'px'});x+=pw+gap}y+=h+cap+pad*2+gap})}
const vid=k=>{const v=E('video');Object.assign(v,{src:`p/${k}.mp4`,playsInline:true,loop:true,preload:'auto'});v.setAttribute('playsinline','');const go=()=>v.play();v.muted=mute;setTimeout(()=>{if(v.paused&&v.isConnected&&!v.touched){v.muted=true;go()?.catch(()=>{})}},900);go()?.catch(()=>{});return v};
/* 동영상 재생 바: 멈춤/재생, 끌어서 이동, 시간, 소리. 바를 누를 때는 슬라이드가 넘어가지 않음 */
const mmss=t=>Math.floor((t||0)/60)+':'+String(Math.floor((t||0)%60)).padStart(2,'0');
const vbar=(v,snd)=>{const b=E('div','vb'),p=E('button','vp'),t=E('div','vt'),f=E('i'),m=E('span','vm'),q=E('button','vq');t.append(f);b.append(p,t,m);if(snd)b.append(q);let drag=0;
 const ui=()=>{const d=v.duration||0;p.textContent=v.paused?'▶\uFE0E':'❚❚';p.setAttribute('aria-label',v.paused?'재생':'멈춤');q.textContent=v.muted?'소리 켜기':'소리 끄기';f.style.width=(d?v.currentTime/d*100:0)+'%';m.textContent=mmss(v.currentTime)+' / '+mmss(d)};
 const seek=e=>{const r=t.getBoundingClientRect();if(v.duration){v.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*v.duration;ui()}};
 for(const k of['touchstart','touchend','click'])b.addEventListener(k,e=>e.stopPropagation(),{passive:true});
 const press=(el,fn)=>el.addEventListener('pointerup',e=>{v.touched=1;fn();ui()});
 press(p,()=>v.paused?v.play()?.catch(()=>{}):v.pause());press(q,()=>{v.muted=!v.muted});
 t.addEventListener('pointerdown',e=>{drag=1;t.setPointerCapture(e.pointerId);seek(e)});t.addEventListener('pointermove',e=>drag&&seek(e));for(const k of['pointerup','pointercancel'])t.addEventListener(k,()=>drag=0);
 for(const k of['play','pause','timeupdate','loadedmetadata','volumechange'])v.addEventListener(k,ui);ui();return b};
const photo=(k,c,n)=>{const e=E('figure','ph'),i=k.startsWith('v_')?vid(k):img(k);e.append(i);if(i.play)e.append(vbar(i,k!='v_4cut'));if(c)e.append(E('figcaption','',c));e.style.setProperty('--d',n*.16+'s');e.style.setProperty('--r',[-1.1,.8,-.6,1.2][n%4]+'deg');return{e,i,c,ar:SIZE[k][0]/SIZE[k][1]}};
const ros=new Set,watch=(box,f)=>{const r=new ResizeObserver(f);r.observe(box);ros.add(r)};
const photos=(box,list)=>{const it=list.map(([k,c],n)=>photo(k,c,n));it.forEach(q=>box.append(q.e));watch(box,()=>lay(box,it))};
const top_=(o)=>{const h=E('header'),t=E('h2','',o.h);if(o.th){const m=E('i','mark');m.innerHTML=TH[o.th].mark;t.prepend(m)}h.append(t);if(o.s)h.append(E('p','',o.s));return h};
const talk=(f,s=1.6)=>{f.classList.add('talk');setTimeout(()=>f.classList.remove('talk'),s*1000)};
/* 여행지 배경. 제주도: 한라산, 바다, 돌하르방, 감귤나무 */
const orange=(x,y,r=24)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff9a2e" ${st(5)}/><path d="M${x} ${y-r}q${r*.3}-${r*.9} ${r*1.1}-${r*.7}q-${r*.2} ${r*.8}-${r*1.1} ${r*.7}" fill="#4fae5b" ${st(4)}/>`;
const TH={jeju:{back:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><circle cx="1400" cy="150" r="80" fill="#ffd42e"/>${cloud(1215,110,.8)}<path d="M-400 640Q300 560 560 380Q640 318 700 338Q760 356 830 336Q900 318 970 372Q1240 560 2000 640Z" fill="#6cb56a" ${st(8)}/><path d="M604 352Q660 318 700 338Q760 356 830 336Q890 320 932 346L900 386 850 368 800 404 740 376 690 402 650 374Z" fill="#fff"/><path d="M-400 636H2000V1300H-400Z" fill="#2e9fd0"/><path d="M-400 636H2000" ${st(8)}/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*230-60} ${700+i%3*62}q28-20 56 0t56 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`).join('')}</svg>`,
 left:`<svg viewBox="-110 -430 220 440"><path d="M-84 0V-190Q-88-240-50-250H50Q88-240 84-190V0Z" fill="#7d8088" ${st(8)}/><path d="M-66-232Q-78-340-52-362H52Q78-340 66-232Q0-206-66-232Z" fill="#8f929a" ${st(8)}/><path d="M-78-352Q-60-424 0-424Q60-424 78-352Q0-336-78-352Z" fill="#6b6e76" ${st(8)}/><circle cx="-28" cy="-312" r="17" fill="#b4b7be" ${st(6)}/><circle cx="28" cy="-312" r="17" fill="#b4b7be" ${st(6)}/><path d="M-13-306Q-22-268 0-266Q22-268 13-306Z" fill="#a3a6ae" ${st(6)}/><path d="M-22-246H22" ${st(7)}/><path d="M-82-168Q-30-190 34-160Q40-136 20-136Q-30-150-82-124M82-100Q30-122-34-92Q-40-68-20-68Q30-82 82-56" fill="#8f929a" ${st(7)}/></svg>`,
 right:`<svg viewBox="-150 -400 300 410"><path d="M-22 0L-14-160H14L22 0Z" fill="#8a5a3b" ${st(7)}/><path d="M-40-120Q-150-116-130-214Q-150-306-60-316Q-20-396 56-346Q142-340 126-244Q154-140 50-124Q0-100-40-120Z" fill="#4fae5b" ${st(8)}/>${orange(-72,-190)}${orange(4,-160)}${orange(74,-206)}${orange(-34,-274)}${orange(48,-292)}</svg>`,
 mark:`<svg viewBox="-32 -50 70 80">${orange(0,0,26)}</svg>`}};
const theme=(e,k)=>{e.classList.add('th-'+k);for(const n of['back','left','right']){const d=E('div','tb '+n);d.innerHTML=TH[k][n];e.append(d)}};
const K={
 cover(e,o){const d=E('div','ct');d.append(E('h1','',o.h),E('p','',o.s),E('b','go','눌러서 시작'));const f=E('div','heart');f.append(img(o.p));e.append(d,f)},
 part(e,o){const d=E('div','pt');if(o.n)d.append(E('p','no',o.n));d.append(E('h1','',o.h));if(o.s)d.append(E('p','',o.s));const h=E('div','heads');o.heads.forEach(k=>h.append(face(k)));e.append(d,h);[...h.children].forEach((f,i)=>setTimeout(()=>talk(f,1.2),700+i*500))},
 photos(e,o){const b=E('div','box');if(o.th)theme(e,o.th);e.append(top_(o),b);photos(b,o.p)},
 ask(e,o){const b=E('div','box'),r=E('div','qa'),q=E('div','bubble',o.q.replace(/([?.]) /g,'$1\n')),f=face(o.w);r.append(q,f);e.append(b,r);photos(b,o.p.map(k=>[k]));setTimeout(()=>{talk(f,1.6);sound('pop')},650)},
 quiz(e,o){const b=E('div','box'),r=E('div','qz');r.append(E('h2','',o.q));const ol=E('div','opts');o.o.forEach((x,i)=>ol.append(E('span',i==o.a?'yes':'no',x)));const a=E('div','ans');a.append(face('ym'),E('p','',o.s));r.append(ol,a);e.append(b,r);photos(b,[[o.p]]);return 2},
 proof(e,o){const b=E('div','box');e.append(top_(o),b);const it=photo(o.p,'',0);b.append(it.e);const w=E('div','marks');o.marks.forEach(([x,y,r,t],i)=>{const m=E('span','mk');m.append(E('b','',t));m.style.cssText=`left:${x-r}%;top:${y-r*1.35}%;width:${2*r}%;height:${2.7*r}%;--d:${.9+i*.9}s`;w.append(m)});it.e.append(w);watch(b,()=>lay(b,[it]))},
 count(e,o){const d=E('div','cn'),n=E('strong','','0일');d.append(n,E('h2','',o.h),E('p','',o.s));const h=E('div','heads');['mom96','dad96','mom','dad'].forEach(k=>h.append(face(k)));e.append(d,h);const t0=performance.now(),f=t=>{if(!n.isConnected)return;const k=Math.min(1,(t-t0-400)/2600),v=k<0?0:1-(1-k)**4;n.textContent=Math.round(o.n*v).toLocaleString('ko-KR')+'일';k<1?requestAnimationFrame(f):sound('ding')};requestAnimationFrame(f)},
 letter(e,o){const d=E('div','lt');o.l.forEach((x,i)=>{const p=E('p','',x);p.style.setProperty('--d',.4+i*1.1+'s');d.append(p)});if(o.sign){const p=E('p','sign',o.sign);p.style.setProperty('--d',.6+o.l.length*1.1+'s');d.append(p)}const b=E('div','box');e.append(b,d);photos(b,[[o.p]])},
 ticket(e,o){e.append(top_(o));const w=E('div','tks');[['우리 넷','가족 여행권','2027년에 같이 가요',['mom','dad','by','ym']],['엄마 아빠 둘이서','둘만의 여행권','가고 싶으실 때, 어디든 보내드릴게요',['mom','dad']]].forEach(([a,b,c,h],i)=>{const t=E('div','tk');t.style.setProperty('--d',.3+i*.9+'s');const l=E('div','l');l.append(E('p','',a),E('h3','',b),E('p','',c));const r=E('div','r');h.forEach(k=>r.append(face(k)));t.append(l,r);w.append(t)});e.append(w)},
 end(e,o){const f=E('div','frame');o.heads.forEach(k=>f.append(face(k)));e.append(top_(o),f);[...f.children].forEach((x,i)=>setTimeout(()=>talk(x,1.8),600+i*180))},
 mv(e,o){const v=E('video');Object.assign(v,{src:o.v+'?v=3',poster:'mv.jpg?v=2',playsInline:true,preload:'auto',muted:mute});v.setAttribute('playsinline','');const b=vbar(v,1);let h;
  e.poke=()=>{e.classList.add('ctl');clearTimeout(h);h=setTimeout(()=>e.classList.remove('ctl'),2600)};e.toggle=()=>{v.paused?v.play()?.catch(()=>{}):v.pause();e.poke()};
  v.onplay=()=>e.classList.remove('stop','done');v.onpause=()=>e.classList.add('stop');v.onended=()=>e.classList.add('done');e.addEventListener('pointermove',m=>{if(m.pointerType=='mouse')e.poke()});b.addEventListener('pointerdown',e.poke);
  e.append(v,E('b','play','▶\uFE0E'),b,E('b','next','다음 ▶'));e.classList.add('stop');e.poke();v.play()?.catch(()=>{})},
 map(e,o){mapView(e,o)},
 toon(e,o){const k=o.ids[0];toon=new Toon(e,o.ids,{sound,run:t=>bgm.run(k,t),halt:bgm.halt,clock:bgm.clock,end:()=>{bgOn=0;e.classList.add('done')}});e.append(E('b','next','다음 ▶'))}};
function show(i,fromHash){if(Z)closeZoom();i=Math.max(0,Math.min(S.length-1,i));toon?.stop();toon=null;for(const r of ros)r.disconnect();ros.clear();at=i;step=0;const o=S[i],e=E('section',`s ${o.t} c${o.c||0}`);const old=[...deck.children];deck.append(e);steps=K[o.t](e,o)||1;old.forEach(x=>{x.classList.add('out');x.querySelectorAll('video').forEach(v=>v.pause());setTimeout(()=>x.remove(),350)});requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('in')));toon?.play();bar.style.width=(i+1)/S.length*100+'%';pageNo.textContent=`${i+1} / ${S.length}`;pager.setAttribute('aria-label',`목록 보기, 지금 ${i+1}쪽`);pager.parentNode.classList.toggle('dim',o.t=='mv');if(!fromHash)try{history.replaceState(null,'','#'+(i+1))}catch{}
 for(const n of[1,2,3]){const q=S[i+n];if(q?.t=='toon')bgm.load(q.ids[0]);if(q)[].concat(q.p||[]).flat().forEach(k=>{if(SIZE[k]&&!k.startsWith('v_'))img(k)})}}
// 주소 끝의 #35 는 35쪽. 예전 링크 #s34 도 그대로 됨
const fromHash=()=>{const h=location.hash.slice(1),n=h[0]=='s'?+h.slice(1):+h-1;return n>=0&&n<S.length?Math.floor(n):0};
/* 쪽 번호와 목록 */
const pager=$('#pager'),pageNo=$('#pager span'),list=$('#list'),cards=$('#cards'),jumpF=$('#jump');let typed='',typeT=0,held=null,built=0;
const rest=()=>toon?.pause(),resume=()=>{if(toon&&toon.t<toon.end-.02)toon.play()};
const jump=()=>{clearTimeout(typeT);const n=+typed;typed='';if(n>=1&&n<=S.length&&n-1!=at)show(n-1);else pageNo.textContent=`${at+1} / ${S.length}`};
const KIND={toon:'만화',mv:'뮤비',ask:'질문',map:'지도'};
function card(o,i){const b=E('button','card c'+(o.c||0)),t=E('span','th'),k=o.t=='toon'?o.ids[0]:o.t=='mv'||o.t=='map'?o.t:typeof o.p=='string'?o.p:o.p&&[].concat(o.p[0])[0],kind=KIND[o.t]||(String(k).startsWith('v_')?'동영상':'');
 if(k){const m=new Image;m.loading='lazy';m.alt='';m.width=360;m.height=203;m.src=`t/${k}.jpg`;t.append(m)}else(o.heads||(o.t=='ticket'?['mom','dad']:['mom','dad'])).slice(0,2).forEach(h=>t.append(face(h)));
 if(kind)t.append(E('em','',kind));const c=E('span','tt');c.append(E('b','',i+1),E('span','',o.q||(o.t=='count'?`${o.n.toLocaleString('ko-KR')}일 동안 ${o.h}`:o.t=='part'?o.h:o.n||o.h||'편지: '+o.l.join(' '))));b.append(t,c);b.onclick=()=>{list.close();wake();if(i!=at)show(i)};return b}
function build(){built=1;const nav=$('#parts');let g;S.forEach((o,i)=>{if(!i||o.t=='part'&&o.n){const h=E('h3','',i?`${o.n} ${o.h}`:'시작'),q=E('button','',h.textContent);g=E('div','grid');const w=E('section');w.append(h,g);cards.append(w);q.onclick=()=>h.scrollIntoView({block:'start'});nav.append(q)}const c=card(o,i);if(KIND[o.t]=='만화'||o.t=='mv')c.classList.add('film');g.append(c)});
 const f=E('button','','만화와 뮤비만');f.setAttribute('aria-pressed','false');f.onclick=()=>{const on=list.classList.toggle('films');f.setAttribute('aria-pressed',on);cards.scrollTop=0};nav.append(f)}
function openList(){wake();if(list.open)return;if(!built)build();rest();const v=[...deck.lastChild.querySelectorAll('video')].filter(v=>!v.paused);v.forEach(x=>x.pause());held={at,v};cards.querySelector('[aria-current]')?.removeAttribute('aria-current');const c=cards.querySelectorAll('.card')[at];c.setAttribute('aria-current','true');list.classList.toggle('films',list.classList.contains('films')&&c.classList.contains('film'));$('#parts').lastChild.setAttribute('aria-pressed',list.classList.contains('films'));jumpF.elements.n.value='';list.showModal();c.scrollIntoView({block:'center'});c.focus({preventScroll:true})}
list.addEventListener('close',()=>{if(held?.at==at)setTimeout(()=>{if(held.at==at){resume();held.v.forEach(v=>v.isConnected&&v.play()?.catch(()=>{}))}});pager.blur()});
pager.onclick=openList;$('#back').onclick=()=>go(-1);$('#fwd').onclick=()=>go(1);$('#shut').onclick=()=>list.close();jumpF.elements.n.max=S.length;jumpF.onsubmit=e=>{e.preventDefault();const n=Math.round(+jumpF.elements.n.value);if(n>=1&&n<=S.length){list.close();if(n-1!=at)show(n-1)}};
const go=d=>{const n=Date.now();if(n-busy<350)return;busy=n;wake();if(deck.lastChild.nav?.(d))return;if(d>0&&step<steps-1){step++;deck.lastChild.classList.add('step'+step);sound('ding');return}const i=at+d;if(i>=0&&i<S.length)show(i)};
/* 사진 확대: 누르면 그 자리를 크게, 끌어서 움직이고 두 손가락(마우스는 휠)으로 더 크게, 한 번 더 누르면 닫힘 */
const zoom=$('#zoom'),zi=$('#zoom img');let Z=null;const pts=new Map;let moved=0,z0=null;
const put=()=>{const mx=Math.max(0,(Z.w*Z.s-innerWidth)/2),my=Math.max(0,(Z.h*Z.s-innerHeight)/2);Z.x=clamp(Z.x,-mx,mx);Z.y=clamp(Z.y,-my,my);zi.style.transform=`translate(-50%,-50%) translate(${Z.x}px,${Z.y}px) scale(${Z.s})`};
const scaleAt=(s,cx,cy)=>{s=clamp(s,Z.min,Z.max);const k=s/Z.s,ax=cx-innerWidth/2,ay=cy-innerHeight/2;Z.x=ax-(ax-Z.x)*k;Z.y=ay-(ay-Z.y)*k;Z.s=s;put()};
function openZoom(i,cx,cy){const r=i.getBoundingClientRect(),w=i.naturalWidth,h=i.naturalHeight;if(!w)return;const cur=r.width/w,min=Math.min(innerWidth/w,innerHeight/h),s=Math.max(min,cur*1.8);zi.src=i.src;zi.style.width=w+'px';zi.style.height=h+'px';zi.style.transition='none';zi.style.transform=`translate(-50%,-50%) translate(${r.left+r.width/2-innerWidth/2}px,${r.top+r.height/2-innerHeight/2}px) scale(${cur})`;zoom.hidden=false;zi.offsetWidth;zi.style.transition='';
 Z={w,h,s,min,max:Math.max(min*5,s*2.5),x:-((cx-r.left)/r.width-.5)*w*s,y:-((cy-r.top)/r.height-.5)*h*s};put()}
function closeZoom(){Z=null;pts.clear();zoom.hidden=true;sw=Date.now()}
const mid=()=>{const[a,b]=[...pts.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,d:0}};
zoom.addEventListener('pointerdown',e=>{if(!Z)return;if(!pts.size)moved=0;else moved=1;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{zoom.setPointerCapture(e.pointerId)}catch{}z0={...mid(),sx:e.clientX,sy:e.clientY}});
zoom.addEventListener('pointermove',e=>{if(!Z||!pts.has(e.pointerId))return;if(!moved&&Math.hypot(e.clientX-z0.sx,e.clientY-z0.sy)<8)return;moved=1;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const m=mid();zi.style.transition='none';Z.x+=m.x-z0.x;Z.y+=m.y-z0.y;if(m.d&&z0.d)scaleAt(Z.s*m.d/z0.d,m.x,m.y);else put();Object.assign(z0,m)});
for(const k of['pointerup','pointercancel'])zoom.addEventListener(k,e=>{if(!Z||!pts.delete(e.pointerId))return;if(pts.size)Object.assign(z0,mid());else if(!moved&&k=='pointerup')closeZoom()});
zoom.addEventListener('wheel',e=>{e.preventDefault();if(Z){zi.style.transition='none';scaleAt(Z.s*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)}},{passive:false});
zoom.addEventListener('touchend',e=>e.cancelable&&e.preventDefault(),{passive:false});addEventListener('resize',()=>Z&&closeZoom());
// 아이폰 Safari는 click을 보내지 않을 때가 있어서 손가락을 떼는 순간(touchend)에 직접 넘김
let sx=0,sy=0,downAt=0,sw=0,many=0;const tap=(x,y,el)=>{const e=deck.lastChild,ph=el?.closest?.('.ph')?.querySelector('img');if(ph&&e.contains(ph)){wake();return openZoom(ph,x,y)}if(e.toggle&&!e.classList.contains('done')&&x>innerWidth*.25&&x<innerWidth*.75){wake();return e.toggle()}go(at&&x<innerWidth*.25?-1:1)};
deck.addEventListener('touchstart',e=>{if(e.touches.length>1){many=1;return}many=0;sx=e.touches[0].clientX;sy=e.touches[0].clientY;downAt=Date.now()},{passive:true});
deck.addEventListener('touchend',e=>{if(many||e.touches.length)return;const q=e.changedTouches[0],dx=q.clientX-sx,dy=q.clientY-sy;sw=Date.now();if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))go(dx<0?1:-1);else if(Math.hypot(dx,dy)<20&&sw-downAt<900)tap(q.clientX,q.clientY,e.target);if(e.cancelable)e.preventDefault()},{passive:false});
deck.addEventListener('click',e=>{if(Date.now()-sw>700)tap(e.clientX,e.clientY,e.target)});
addEventListener('keydown',e=>{if(list.open||e.metaKey||e.ctrlKey||e.altKey)return;
 if(Z){closeZoom();if(['Escape',' ','Enter'].includes(e.key))return e.preventDefault()}
 if(/^[0-9]$/.test(e.key)){typed=(typed+e.key).slice(-3);pageNo.textContent=typed+'쪽으로';clearTimeout(typeT);typeT=setTimeout(jump,1300);return}
 if(e.key=='Enter'&&typed){e.preventDefault();return jump()}
 if(e.target==pager&&[' ','Enter'].includes(e.key))return;
 if(/^[lㅣ]$/i.test(e.key)){e.preventDefault();return openList()}
 if(e.key==' '&&deck.lastChild.toggle){e.preventDefault();return deck.lastChild.toggle()}
 if(e.key=='Escape'&&deck.lastChild.esc?.())return e.preventDefault();if(deck.lastChild.zoomBy&&/^[-+=_]$/.test(e.key)){e.preventDefault();return deck.lastChild.zoomBy(/[+=]/.test(e.key)?2:.5)}
 if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();go(1)}else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(-1)}else if(/^[fㄹ]$/i.test(e.key))(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>{});else if(/^[mㅡ]$/i.test(e.key)){mute=!mute;bg.muted=mute;document.querySelectorAll('video').forEach(v=>v.muted=mute)}});
addEventListener('hashchange',()=>{const n=fromHash();if(n!=at)show(n,1)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)rest();else if(!list.open)resume()});
const all=JSON.stringify(S)+JSON.stringify(Object.values(SC).map(s=>[s.lines,s.bg,s.front]))+JSON.stringify(PLACES)+JSON.stringify(TRIPS.map(t=>[t.h,t.s,t.c]))+'프랑스독일위오트리아탈전체+−0123456789,다음 ▶눌러서시작';
// 글꼴이 늦으면 기다리지 않고 시작하고, 도착하면 말풍선 폭을 다시 잼
const fl=$('#font'),sheet=new Promise(r=>{if(fl.media=='all')r();else fl.addEventListener('load',()=>setTimeout(r))}),font=sheet.then(()=>document.fonts.load('40px Jua',[...new Set(all)].join(''))).catch(()=>{});
font.then(()=>{if(toon){toon.cur=-1;toon.draw(toon.t)}});
Promise.race([font,new Promise(r=>setTimeout(r,2500))]).then(()=>{show(fromHash(),1);document.body.classList.add('ready')});
