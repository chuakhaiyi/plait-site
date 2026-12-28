/* Copied from the app's ui/shared.js, so the site and the app draw the same icons and cords. Change them there first. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const names=w=>[...new Set(w.segs.map(s=>AI[s.ai]))].join(', '),last=w=>w.segs.at(-1).ai;
const I={sync:'M5 10.500C6 7 9 5 12 5c2.500 0 4.700 1.200 6 3M18.500 4v4.300H14M19 13.500C18 17 15 19 12 19c-2.500 0-4.700-1.200-6-3M5.500 20v-4.300H10',grip:'M9 5v14M15 5v3.500M15 11v8',tune:'M4 8h8.500M17.500 8H20M12.500 8a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0M4 16h2.500M11.500 16H20M6.500 16a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0',
claude:'M4 19C10 19 17 14 17 9A5 5 0 0 0 7 9c0 2.300 1.500 4.600 3.600 6.400M13.800 17.500C15.800 18.500 17.800 19 20 19',
chatgpt:'M13.150 8.390A5.500 5.500 0 1 1 10.610 6.740M10.850 15.610A5.500 5.500 0 1 1 13.390 17.260',
gemini:'M13.500 11.100C18 8.600 16.800 3.500 12 3.500S6 8.800 12 12s4.800 8.500 0 8.500-6-5.100-1.500-7.600',
pen:'M4 20c.4-2.500 1.400-4 3-5.500l9-8.900a2.100 2.100 0 0 1 3 3l-9 9.200C8.600 19.200 7 19.800 4 20zM14 20h6',
find:'M10.500 4a6.500 6.500 0 1 0 4.600 11.100M17 10.500a6.500 6.500 0 0 0-2.200-4.900M15.100 15.100 20 20',
send:'M12 20V5M6 10.500C8.500 9.500 11 7.500 12 5c1 2.500 3.500 4.500 6 5.500',
clip:'M19 11l-7.500 7.500a4.200 4.200 0 0 1-6-6L13 5a2.800 2.800 0 0 1 4 4l-7.300 7.300a1.400 1.400 0 0 1-2-2L14 8',
plus:'M12 5v14M5 12h14',more:'M5.500 12h.01M12 12h.01M18.500 12h.01',
chev:'M6 9.500c2.500 1 5 3 6 5 1-2 3.500-4 6-5',back:'M10 7c-1 2-2.500 3.700-5 5 2.500 1.300 4 3 5 5M5.500 12H19',
side:'M4 14V7c0-1.500 1-2.500 2.500-2.500h11C19 4.500 20 5.500 20 7v10c0 1.500-1 2.500-2.500 2.500h-11C5 19.500 4 18.500 4 17M9.500 8v8',
who:'M4 7h4c5.500 0 5.500 10 11 10h1M4 17h4c1.700 0 2.800-.9 3.800-2.200M14.200 9.700C15.300 8 16.500 7 18.500 7H20',
moon:'M19 14.500A7.500 7.500 0 1 1 9.500 5a6 6 0 0 0 9.500 9.500z',ok:'M5 12.500c2 1 3.500 2.500 4.500 4.500 2-5 5-8.500 9.500-10.500',
file:'M6 14V6c0-1.500 1-2.500 2.500-2.500H14l4 4V18c0 1.500-1 2.500-2.500 2.500h-7C7 20.500 6 19.500 6 18M14 4v4h4',
copy:'M9 8.500h8.500A1.500 1.500 0 0 1 19 10v8.500a1.500 1.500 0 0 1-1.500 1.500H9a1.500 1.500 0 0 1-1.500-1.500V10A1.500 1.500 0 0 1 9 8.500M4.500 15V5.500A1.500 1.500 0 0 1 6 4h9',
tray:'M4 13l2-7.500h12L20 13v5.500H4V13h4.500c.5 2 1.700 3 3.500 3s3-1 3.500-3H20',bin:'M5 7h14M9 7V4.500h6V7M7 10l.6 9.500h8.800L17 10',
clock:'M12 4a8 8 0 1 0 8 8M12 8v4.500l3 2M15.500 4.800c1.700.8 3 2.100 3.700 3.700',tag:'M4 12V5.500C4 4.600 4.600 4 5.500 4H12l8 8-7.500 8L7 14.500M8.500 8.500h.01',
up:'M12 19V5M6 10.500C8.500 9.500 11 7.500 12 5c1 2.500 3.500 4.500 6 5.500',down:'M12 5v14M6 13.500c2.500 1 5 3 6 5.500 1-2.500 3.500-4.500 6-5.500',
leaf:'M5 20C5 10 10 5 19.500 4.500 19.500 14 15 18.500 8.500 17.500M5 20c2-5 5-8 9-10',column:'M5 20h14M6 4.500h12M8 8v9M12 8v9M16 8v9',
code:'M8 7c-1.500 2.500-3 4-5 5 2 1 3.500 2.500 5 5M16 7c1.500 2.500 3 4 5 5-2 1-3.500 2.500-5 5M13.500 5l-3 14',
flask:'M10 4v6l-5 8c-.6 1.200.2 2 1.500 2h11c1.300 0 2.100-.8 1.500-2l-5-8V4M8.500 4h7M8.500 15H13',
book:'M12 7c-2-1.600-4.500-2-8-2v13c3.500 0 6 .4 8 2 2-1.600 4.500-2 8-2V5c-3.500 0-6 .4-8 2M12 11v5',
compass:'M12 4a8 8 0 1 0 8 8M18.900 8A8 8 0 0 0 15.500 4.800M15.200 8.800l-2 4.400-4.400 2 2-4.400z',
chart:'M4 19c5 0 4.500-7 8.500-7S16 5 20 5M12 19h8M4 5v7',music:'M9 17.500A2.500 2.500 0 1 1 6.500 15c1.400 0 2.500 1 2.500 2.500V6l10-2v11.500a2.500 2.500 0 1 1-2.500-2.500',
case:'M10 13H4V9h16v4h-6M4 16v3h16v-3M9 9V5.500h6V9',bulb:'M9 17c0-2.500-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5-3 7.500zM10 20h4',
globe:'M12 4a8 8 0 1 0 8 8M18.900 8A8 8 0 0 0 15.500 4.800M4.500 12H16M12 4c-4 5-4 11 0 16 1.700-2.100 2.700-4.500 3-7',plug:'M9 4v4M15 4v4M6.500 8H17.500v3a5.500 5.500 0 0 1-8.500 4.600M12 16.500V20M6.500 11.500c.1 1 .4 1.900 1 2.600',shut:'M7 7l10 10M17 7l-3.500 3.500M10.500 13.500 7 17',stop:'M8 7h8c.6 0 1 .4 1 1v8c0 .6-.4 1-1 1H8c-.6 0-1-.4-1-1V8.500',slash:'M15.500 4.500l-7 15M4.500 9l-1 3 1 3M19.500 9l1 3-1 3',heart:'M12 20C6.500 16 4 13 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500c0 2-.9 3.900-2.500 5.700'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"${n==='more'?' style="stroke-width:2.8"':''}><path d="${I[n]}"/></svg>`;
const LOGO='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path class="s1" d="M5 3C5 9 19 9 19 15c0 3-2 5-4 6"/><path class="s2" d="M19 3c0 2.500-1.900 4.100-4.300 5.400M9.600 11C7 12.200 5 13.300 5 15c0 3 2 5 4 6"/><path class="s3" d="M12 3v2.300M12 13.300V21"/></svg>';
const AI={claude:'Claude',chatgpt:'ChatGPT',gemini:'Gemini'},BUILT=Object.keys(AI);
const KNOTS=['M4 12c0-5 8-5 8 0s8 5 8 0-8-5-8 0M4 12c0 3.500 3.500 4.600 6 3','M12 4c5 3 5 6 0 8s-5 5 0 8M12 4c-3.200 2-4.300 3.800-3.400 5.400M12 20c3.200-2 4.300-3.800 3.400-5.400','M6 19V9a6 6 0 0 1 12 0c0 4-9 3-9 7a3 3 0 0 0 6 0','M5 7c5 0 9 10 14 10M5 17c2.200 0 4.100-1.900 5.900-4M13.200 10.800C15 8.700 16.800 7 19 7M12 4v2.500M12 17.500V20'];
// Lanes: the AI at work runs in the centre, the others wait at the sides and swap in.
function lanes(segs){const used=[...new Set(segs.map(s=>s.ai))],pos={};pos[segs[0].ai]=0;used.filter(a=>a!==segs[0].ai).forEach((a,i)=>pos[a]=i?1:-1);
 return segs.map((s,i)=>{if(i&&pos[s.ai]!==0){const o=segs[i-1].ai,p=pos[s.ai];pos[s.ai]=0;pos[o]=p}return{...pos}})}
// One unbroken ribbon along points [along, across, width]. Its width changes smoothly, so a thin strand grows into a thick one without a seam.
const ease=t=>t*t*(3-2*t),bend=(a,b,p,q,v,w)=>Array.from({length:13},(_,i)=>{const t=i/12,e=ease(t);return[a+(b-a)*t,p+(q-p)*e,v+(w-v)*e]});
function ribbon(P,o={}){const f=v=>+v.toFixed(2),A=[],B=[],at=(x,y)=>o.down?`${f(y)} ${f(x)}`:`${f(x)} ${f(y)}`,cap=(i,to)=>`A${f(P[i][2]/2)} ${f(P[i][2]/2)} 0 0 ${o.down?0:1} ${to}`;
 P.forEach(([x,y,w],i)=>{const a=P[i-1]||P[i],b=P[i+1]||P[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w/2;A.push(at(x+dy/l*h,y-dx/l*h));B.unshift(at(x-dy/l*h,y+dx/l*h))});
 return`<path class="${o.cls||'a'}" fill="var(--${o.ai})" stroke="var(--${o.ai})" stroke-width="0" d="M${A.join('L')}${o.round?cap(P.length-1,B[0]):'L'+B[0]}${B.length>1?'L'+B.slice(1).join('L'):''}${o.round?cap(0,A[0]):''}Z"/>`}
// Each AI is one strand from end to end. Where two cross, the one taking over passes on top.
function cord(w,live){const segs=w.segs.slice(-5),n=segs.length,L=lanes(segs),W=120,x=n>3?17:22,sw=(W-(n-1)*x)/n,y=v=>13+v*8,wd=v=>v?1.6:4.5,from=i=>i*(sw+x)+2;let all='',top='';
 for(const k of Object.keys(L[0]).sort((a,b)=>(L[n-1][a]===0)-(L[n-1][b]===0))){const P=[[2+wd(L[0][k])/2,y(L[0][k]),wd(L[0][k])]];
  for(let i=0;i<n-1;i++){const p=L[i][k],q=L[i+1][k],b=from(i)+sw;if(p===q)continue;const c=bend(b,b+x,y(p),y(q),wd(p),wd(q));P.push(...c);if(q===0)top+=ribbon(c,{ai:k})}
  const e=L[n-1][k];P.push([W+2-wd(e)/2,y(e),wd(e)]);all+=ribbon(P,{ai:k,round:true})}
 return `<svg class="cord" viewBox="0 0 148 26" role="img" aria-label="${names(w)}">${all}${top}${live?`<path class="flow" d="M${from(n-1)+2} 13H${W}"/>`:''}<svg x="129" y="4" width="18" height="18" viewBox="0 0 24 24" stroke="var(--${last(w)})" stroke-width="2"><path d="${I[last(w)]}"/></svg></svg>`}
