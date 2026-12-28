// Data from the two OpenBW-Go reconstructions and the single-order timing sweeps.
// Position samples give frame, x, y and (for the northern route) energy and order.
// Each trial gives frame, prior energy, first energy spend (zero when absent) and kills.
(() => {
const body=document.querySelector('article.essay-body');
if(!body)return;
const [paths,seen,T,Z]=[{"cargo":[[8928,3448,3944],[8952,3450,3927],[8976,3453,3870],[9000,3458,3776],[9024,3463,3670],[9048,3469,3564],[9072,3474,3457],[9096,3478,3351],[9120,3481,3246],[9144,3482,3170],[9168,3483,3131],[9192,3483,3127],[9216,3483,3127],[9240,3483,3127],[9264,3483,3127],[9288,3483,3127],[9312,3483,3127],[9336,3483,3127],[9360,3483,3127],[9384,3483,3127],[9408,3483,3127],[9432,3483,3127],[9456,3485,3127],[9480,3481,3158],[9504,3458,3179],[9528,3423,3158],[9552,3470,3133],[9576,3555,3095],[9600,3689,3035],[9624,3832,2968],[9648,3965,2905],[9672,4010,2822],[9696,4017,2674],[9720,4021,2514],[9744,4025,2355],[9768,4025,2196],[9792,4025,2037],[9816,4025,1877],[9840,4025,1718],[9864,4025,1559],[9888,4028,1399],[9912,4032,1239],[9936,4032,1077],[9960,4033,915],[9984,4033,753],[10008,4036,591],[10032,4043,430],[10056,4051,267],[10080,4063,117],[10104,4071,39],[10128,4065,41],[10152,4050,79],[10176,4030,192],[10200,4002,348],[10224,3975,505],[10248,3947,661],[10272,3920,818],[10296,3892,975],[10320,3866,1132],[10344,3843,1289],[10368,3819,1447],[10392,3795,1604],[10416,3772,1762],[10440,3748,1919],[10464,3724,2076],[10488,3700,2234],[10512,3677,2391],[10536,3653,2549],[10560,3629,2706],[10584,3606,2863],[10608,3582,3021],[10632,3563,3167],[10656,3558,3236],[10680,3563,3238],[10704,3568,3241],[10728,3573,3244],[10752,3578,3246],[10776,3578,3247],[10800,3578,3247],[10824,3578,3247],[10848,3578,3247],[10872,3580,3247],[10896,3580,3247],[10920,3580,3247],[10944,3580,3247],[10968,3580,3247],[10992,3580,3247],[11016,3580,3247],[11040,3580,3247],[11064,3580,3247],[11088,3580,3247],[11112,3580,3247],[11136,3580,3247],[11160,3580,3247],[11184,3580,3247],[11208,3580,3247],[11232,3580,3247],[11256,3580,3247],[11280,3580,3247],[11304,3580,3247],[11328,3580,3247],[11352,3580,3247],[11376,3580,3247],[11400,3580,3247],[11424,3580,3247],[11448,3580,3247],[11472,3580,3247],[11496,3580,3247],[11520,3580,3247],[11544,3580,3247],[11568,3580,3247],[11592,3580,3247],[11616,3580,3247],[11640,3580,3247],[11664,3580,3247],[11688,3580,3247],[11712,3580,3247],[11736,3580,3247],[11760,3580,3247],[11784,3580,3247],[11808,3580,3247],[11832,3580,3247],[11856,3580,3247],[11880,3575,3244],[11904,3528,3213],[11928,3520,3207],[11952,3491,3194],[11976,3393,3151],[12000,3249,3086],[12024,3106,3016],[12048,2975,2954],[12072,2916,2924],[12096,2918,2918],[12120,2918,2917],[12144,2919,2913]],"scout":[[28680,401,436,50,"AttackMove"],[28704,526,423,50,"AttackMove"],[28728,684,408,50,"AttackMove"],[28752,843,392,50,"AttackMove"],[28776,1002,377,50,"AttackMove"],[28800,1160,361,50,"AttackMove"],[28824,1319,343,50,"AttackMove"],[28848,1476,324,50,"AttackMove"],[28872,1634,304,50,"AttackMove"],[28896,1793,281,50,"AttackMove"],[28920,1924,265,50,"AttackMove"],[28944,1984,256,50,"AttackMove"],[28968,1984,256,50,"PickupIdle"],[28992,1984,256,50,"PickupIdle"],[29016,1984,256,50,"PickupIdle"],[29040,1984,256,50,"PickupIdle"],[29064,1984,256,50,"PickupIdle"],[29088,1984,256,50,"PickupIdle"],[29112,1984,256,50,"PickupIdle"],[29136,1984,256,50,"PickupIdle"],[29160,1984,256,50,"PickupIdle"],[29184,1984,256,50,"PickupIdle"],[29208,1984,256,50,"PickupIdle"],[29232,1984,256,50,"PickupIdle"],[29256,1984,256,50,"PickupIdle"],[29280,1984,256,50,"PickupIdle"],[29304,1984,256,50,"PickupIdle"],[29328,1984,256,50,"PickupIdle"],[29352,1984,256,50,"PickupIdle"],[29376,1984,256,50,"PickupIdle"],[29400,1984,256,50,"PickupIdle"],[29424,1984,256,50,"PickupIdle"],[29448,1984,256,50,"PickupIdle"],[29472,1984,256,50,"PickupIdle"],[29496,1984,256,50,"PickupIdle"]],"templar":[[28680,464,647,108,"AttackMove"],[28704,517,699,109,"AttackMove"],[28728,591,704,109,"AttackMove"],[28752,668,704,110,"AttackMove"],[28776,737,726,111,"AttackMove"],[28800,792,781,112,"AttackMove"],[28824,846,824,112,"AttackMove"],[28848,907,818,113,"AttackMove"],[28872,963,875,114,"AttackMove"],[28896,1018,930,115,"AttackMove"],[28920,1072,984,115,"AttackMove"],[28944,1116,1042,116,"AttackMove"],[28968,1158,1096,117,"AttackMove"],[28992,1202,1159,118,"AttackMove"],[29016,1256,1213,118,"AttackMove"],[29040,1318,1250,119,"AttackMove"],[29064,1384,1277,120,"AttackMove"],[29088,1446,1314,121,"AttackMove"],[29112,1523,1314,121,"AttackMove"],[29136,1601,1314,122,"AttackMove"],[29160,1612,1314,123,"AttackMove"],[29184,1627,1311,124,"AttackMove"],[29208,1689,1290,124,"AttackMove"],[29232,1766,1290,125,"AttackMove"],[29256,1843,1290,126,"AttackMove"],[29280,1921,1290,127,"AttackMove"],[29304,1932,1226,127,"AttackMove"],[29328,1932,1146,128,"AttackMove"],[29352,1932,1066,129,"AttackMove"],[29376,1932,986,130,"AttackMove"],[29400,1932,908,130,"AttackMove"],[29424,1932,830,131,"AttackMove"],[29448,1932,750,132,"AttackMove"],[29472,1932,672,133,"AttackMove"],[29496,1932,594,133,"AttackMove"]]},{"28680":0,"28704":0,"28728":0,"28752":0,"28776":0,"28800":0,"28824":0,"28848":0,"28872":8,"28896":32,"28920":33,"28944":34,"28968":32,"28992":30,"29016":29,"29040":34,"29064":34,"29088":32,"29112":34,"29136":34,"29160":33,"29184":28,"29208":30,"29232":33,"29256":33,"29280":33,"29304":33,"29328":33,"29352":32,"29376":27,"29400":29,"29424":30,"29448":32,"29472":32,"29496":31,"29520":32,"29544":14,"29568":6,"29592":6},[[12072,74,0,0],[12073,74,12083,6],[12074,75,12084,7],[12075,75,12085,7],[12076,75,12078,6],[12077,75,12079,6],[12078,75,12080,6],[12079,75,12081,6],[12080,75,12082,6],[12081,75,12083,6],[12082,75,12084,7],[12083,75,12085,7],[12084,75,12086,7],[12085,75,12087,6],[12086,75,12088,7],[12087,75,12089,7],[12088,75,12090,7],[12089,75,12091,6],[12090,75,12092,6],[12091,75,12093,6],[12092,75,12094,6],[12093,75,12095,6],[12094,75,12096,6],[12095,75,12097,6],[12096,75,12098,6],[12097,75,12099,7],[12098,75,12100,7],[12099,75,12101,7],[12100,75,12102,7]],[[29502,133,0,0],[29503,134,0,0],[29504,134,0,0],[29505,134,0,0],[29506,134,0,0],[29507,134,0,0],[29508,134,0,0],[29509,134,0,0],[29510,134,0,0],[29511,59,29511,24],[29512,59,29511,24],[29513,59,29511,24],[29514,59,29511,24],[29515,59,29511,24],[29516,59,29511,24],[29517,59,29511,24],[29518,59,29511,24],[29519,59,29511,24],[29520,59,29511,24],[29521,59,29511,23],[29522,59,29511,23],[29523,59,29511,23],[29524,59,29511,23],[29525,59,29511,23],[29526,59,29511,23],[29527,59,29511,23],[29528,59,29511,23],[29529,59,29511,23],[29530,59,29511,23],[29531,59,29511,23],[29532,59,29511,23],[29533,59,29511,23],[29534,59,29511,23],[29535,60,29511,23],[29536,60,29511,23],[29537,60,29511,23],[29538,60,29511,23]]];
function insert(anchor,html) {
 const target=anchor==='#walk-anchor'
   ? Array.from(body.querySelectorAll('p')).find(p=>p.textContent.includes('20:27') && p.textContent.includes('20:38'))
   : body.querySelector(anchor);
 if(!target) return;
 if(anchor==='#cite-2-1') target.closest('p').insertAdjacentHTML('afterend',html);
 else if(anchor==='#walk-anchor') target.insertAdjacentHTML('afterend',html);
 else target.insertAdjacentHTML('beforebegin',html);
}
function coords(list,fx,fy){return list.map(p=>fx(p[1]).toFixed(2)+','+fy(p[2]).toFixed(2)).join(' ')}
const tx=x=>320+(x-2800)*.079,ty=y=>y*.079+9;
function line(p,cls,xf=tx,yf=ty){return '<polyline class="'+cls+'" points="'+coords(p,xf,yf)+'" />'}
function guide(x,y,a,b,color='ink'){return '<path d="M'+x+' '+y+' L'+a+' '+b+'" class="guide '+color+'" />'}
const cart=paths.cargo;
insert('#cite-2-1',`
<figure class="shuttle-figure" id="flight">
<figcaption><b>Terran</b> The return flight</figcaption>
<svg viewBox="0 0 465 341" role="img" aria-label="Traced route in the eastern strip of the map. The Shuttle flew north, returned south and went west into the defense.">
<defs><pattern id="lines" width="40.45" height="40.45" patternUnits="userSpaceOnUse" x="422.38" y="9"><path d="M0 40.45V0 H40.45" stroke="var(--line)" fill="none"/></pattern></defs>
<rect x="306" y="9" width="116.38" height="323.6" fill="url(#lines)" stroke="var(--frame)"/>
${line(cart.filter(t=>t[0]<=10128),'route')}${line(cart.filter(t=>t[0]>=10128&&t[0]<=11904),'route b')}${line(cart.filter(t=>t[0]>=11904),'route c')}
${guide(241,28,415,13)}${guide(225,242,326,242)}${guide(264,266,377,266)}
<g font-size="13"><text x="7" y="25" class="tag">7:04 · NORTHERN RAID</text><text x="7" y="47">Storm over the SCVs</text><text x="7" y="68">The Shuttle turns for home</text>
<text x="7" y="144" class="tag">8:02 · THE PUSH</text><text x="7" y="166">30 of 32 fighters in my half</text><text x="7" y="187">62 Probes against 19 SCVs</text>
<text x="7" y="243" class="tag">8:20 · SECOND LOAD</text><text x="7" y="267">69 energy aboard the Shuttle</text><text x="7" y="289">74 on the ground</text><text x="7" y="311">75 at my order</text></g>
<path d="M415 99l4 -7 4 7" stroke="var(--sea)" stroke-width="2" fill="none"/><path d="M388 160l4 6 5 -6" stroke="var(--red)" stroke-width="2" fill="none"/>
<circle cx="420" cy="13" r="4" fill="var(--sea)"/><circle cx="381" cy="266" r="4" fill="var(--red)"/><circle cx="335" cy="240" r="4" fill="var(--gold)"/></svg>
<div class="caption">Eastern edge of the map, north up. <span class="teal">Outbound</span> · <span class="rust">return</span> · <span class="gold">defense</span>. Positions sampled every 24 frames.</div></figure>`);
const zx=x=>23+x*.179,zy=y=>13+y*.179;
const gs=paths.scout.filter(p=>p[0]<=29496),gt=paths.templar.filter(p=>p[0]>=28680&&p[0]<=29496)
insert('#walk-anchor',`
<figure class="shuttle-figure" id="walk">
<figcaption><b>Zerg</b> One destination, two routes</figcaption>
<svg viewBox="0 0 465 292" role="img" aria-label="Northern sector. The air route is nearly straight. The High Templar walks in a wide arc to the south.">
<defs><pattern id="zgrid" width="45.824" height="45.824" x="23" y="13" patternUnits="userSpaceOnUse"><path d="M0 45.824V0 H45.824" stroke="var(--line)" fill="none"/></pattern></defs>
<rect x="23" y="13" width="420" height="267" fill="url(#zgrid)" stroke="var(--frame)"/>
${line(gs,'route',zx,zy)}${line(gt,'route b',zx,zy)}
<circle cx="${zx(2031)}" cy="${zy(252)}" r="28.64" fill="#b8843420" stroke="var(--gold)" stroke-dasharray="2 4"/>
<text x="231" y="34" class="tag">SHUTTLE</text><text x="44" y="201" class="tag red">HIGH TEMPLAR</text>
<path d="M${zx(2031)-4} ${zy(252)}h8 m-4 -4v8" stroke="var(--gold)" stroke-width="2"/>
<circle id="plane" r="6" fill="var(--sea)" stroke="var(--paper)" stroke-width="2"/>
<circle id="walker" r="6" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/></svg>
<div class="caption">Northern sector, north up. Move the slider to follow both units. The circle marks the five-tile neighborhood used to count visible workers. The cross is the eventual spell target.</div>
<label for="step"><b id="posTime"></b><span id="seen"></span></label>
<input type="range" id="step" min="0" max="${gt.length-1}" value="9">
<div class="btns"><button type="button" data-pos="0">Departure</button><button type="button" data-pos="9">32 Drones in view</button><button type="button" data-pos="12">Shuttle waits</button><button type="button" data-pos="${gt.length-1}">Before Storm</button></div>
<div class="readout" id="posText" aria-live="polite" aria-atomic="true"></div></figure>`)
insert('#who-gets-left-alone',`
<figure class="shuttle-figure" id="test"><figcaption><b>Replay experiment</b> Move one order</figcaption>
<div class="btns"><button type="button" data-game="1">Zerg · redirect</button><button type="button" data-game="0">Terran · cast</button></div>
<div id="trialDesc" class="caption"></div>
<div id="bars" aria-hidden="true"></div>
<label for="trial"><b id="frame"></b><span id="offset"></span></label>
<input id="trial" type="range" min="0" max="36" value="9">
<div class="btns"><button type="button" data-trial="-1">Earlier frame</button><button type="button" data-trial="1">Later frame</button><button type="button" data-trial="0">As played</button></div>
<div class="readout" id="out" aria-live="polite" aria-atomic="true"></div>
<div class="caption">Bar height gives kills credited to that Templar. A short tick marks zero. Each trial keeps subsequent orders fixed. These are simulations.</div></figure>`)
insert('#when-the-mail-comes-in-bursts',`
<figure class="shuttle-figure" id="rate"><figcaption><b>Twelve desks</b> How much work gets through?</figcaption>
<svg viewBox="0 0 460 160" role="img" aria-label="Twelve workers with two minutes of uninterrupted work. The maximum is four results per minute at four required orders.">
<path d="M20 142H440 M20 80H440 M20 18H440" stroke="var(--frame)"/><path d="M20 142L160 18L440 142" class="route"/>
<g font-size="11"><text x="2" y="146">0</text><text x="2" y="84">2</text><text x="2" y="22">4</text><text x="190" y="24" class="tag">RESULTS PER MINUTE</text></g>
<path id="vertical" stroke="var(--red)" stroke-dasharray="3 2"/><circle id="point" r="5" fill="var(--red)"/></svg>
<label for="amount"><b id="orders"></b><span id="results"></span></label>
<input id="amount" type="range" min="0" max="12" value="8">
<div id="rateText" class="readout" aria-live="polite" aria-atomic="true"></div>
<div class="caption">Each assignment needs two further uninterrupted minutes. Fractions are sustained averages.</div></figure>`)
function ui(gs,gt,seen,T,Z) {
 const el=id=>document.getElementById(id),txt=(id,s)=>el(id).textContent=s,attr=(id,a,v)=>el(id).setAttribute(a,v);
 const tm=f=>{let t=Math.round(f*.042);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
 const mark=(id,p)=>{attr(id,'cx',23+p[1]*.179);attr(id,'cy',13+p[2]*.179)};
 const nums=n=>n.toLocaleString('en-US')
 function place(){
  let i=+el('step').value,a=gs[i],b=gt[i],count=seen[b[0]];
  mark('plane',a);mark('walker',b)
  const visible=count+(count===1?' visible Drone':' visible Drones')+' within five tiles';
  const order=name=>name==='PickupIdle'?'waiting for pickup orders (PickupIdle)':name==='AttackMove'?'attack move (AttackMove)':name;
  el('step').setAttribute('aria-valuetext',tm(a[0])+', '+visible);
  txt('posTime',tm(a[0])+' · '+nums(a[0]))
  txt('seen',visible)
  txt('posText','Shuttle · '+order(a[4])+'   /   Templar · '+order(b[4])+'   /   '+b[3]+' energy')
 }
 el('step').setAttribute('aria-label','Position along the northern advance');
 el('trial').setAttribute('aria-label','Timing of the selected order');
 el('amount').setAttribute('aria-label','New assignments required each minute');
 el('step').oninput=place;document.querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{el('step').value=b.dataset.pos;place()});place()
 let game=1;const slider=el('trial');
 function draw(){
  let i=+slider.value,arr=game?Z:T,row=arr[i],n=row[0],asPlayed=n===(game?29538:12095),delta=n-(game?29501:12095)
  slider.setAttribute('aria-valuetext','Frame '+nums(n)+', '+row[3]+' kills');
  txt('frame','Frame '+nums(n))
  txt('offset',game?'+'+delta+' from cast order':(delta>0?'+':'')+delta+' from actual cast')
  txt('out',(asPlayed?'As played. ':'Simulation. ')+'Order accepted. '+row[1]+' energy before the order. '+(row[2]?'Energy spent at '+nums(row[2])+'. ':'No energy spent. ')+row[3]+(game?' Drone kills.':' kills.'))
  el('bars').innerHTML=arr.map((a,j)=>'<span class="'+(i===j?'sel':a[3]?'live':'zero')+'" style="height:'+Math.max(3,100*a[3]/(game?24:7))+'%"></span>').join('')
 }
 function change(g){
  game=g;slider.max=g?36:28;slider.value=g?9:1
  txt('trialDesc',g?'Keep the original Shuttle order. Shift the Templar’s first move after Storm. In the game I moved him 37 frames after the spell order.':'Shift the defensive Storm itself. The original order came at frame 12,095.')
  document.querySelectorAll('[data-game]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.game)===game))
  draw()
 }
 slider.oninput=draw;document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>change(+b.dataset.game));
 document.querySelectorAll('[data-trial]').forEach(b=>b.onclick=()=>{let d=+b.dataset.trial;slider.value=d?+slider.value+d:game?36:23;draw()});change(1);
 function rate(){
  let k=+el('amount').value,r=Math.min(k,(12-k)/2),x=20+35*k,y=142-31*r
  attr('vertical','d','M'+x+' 142V'+y);attr('point','cx',x);attr('point','cy',y)
  el('amount').setAttribute('aria-valuetext',k+' starts, '+r+' results per minute');
  txt('orders',k+(k===1?' required start':' required starts'))
  txt('results',r+(r===1?' result / min':' results / min'))
  txt('rateText',k===4?'Four start and eight keep working. Both bounds are tight.':k<4?'Starts are scarce. '+(12-k)+' workers can be left alone each minute.':'Only '+(12-k)+' workers can be left alone each minute. Each result costs two of those minutes.')
 }
 el('amount').oninput=rate;rate()
}
ui(gs,gt,seen,T,Z);
})();
