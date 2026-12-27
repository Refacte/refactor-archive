(()=>{
const $=s=>document.querySelector(s);
function decode(w){const v=[1,2,3,4,5];const edges=[];let a=Array.from(w,Number);
  while(a.length){const i=v.findIndex(x=>!a.includes(x));edges.push([v.splice(i,1)[0],a.shift()]);}
  return [...edges,v];}
const catalog=Array.from({length:125},(_,i)=>{let w=(i).toString(5).padStart(3,'0').split('').map(x=>Number(x)+1).join('');return {w,sort:[...w].sort().join(''),edges:decode(w)}});
function has(t,u,v){return t.edges.some(e=>e.includes(u)&&e.includes(v))}
function initLab(){['letters','ends'].forEach((id,k)=>{let el=$('#'+id);[...(k?'12':'123')].forEach((x,i)=>{const s=document.createElement('select');s.setAttribute('aria-label',(k?'Endpoint ':'Letter ')+(i+1));for(let j=1;j<=5;j++)s.add(new Option(j,j));s.value=x;s.onchange=()=>{if(k){let o=el.children[1-i];if(o.value==s.value)o.value=Number(s.value)%5+1}drawLab()};el.append(s)})});drawLab()}
function drawLab(){
 let word=[...$('#letters').children].map(s=>s.value).join('');
 let [u,v]=[...$('#ends').children].map(s=>Number(s.value));
 let t=catalog.find(t=>t.w==word),ts=catalog.filter(a=>a.sort==t.sort),n=ts.filter(a=>has(a,u,v)).length,m=Array.from(word,Number).filter(i=>[u,v].includes(i)).length;
 let d=[1,2,3,4,5].map(x=>1+Array.from(word,Number).filter(i=>i==x).length),yes=has(t,u,v);
 const p=[[],[115,24],[204,89],[170,192],[60,192],[26,89]];
 const line=([i,j],w,col,dash='')=>'<line x1="'+p[i][0]+'" y1="'+p[i][1]+'" x2="'+p[j][0]+'" y2="'+p[j][1]+'" stroke="'+col+'" stroke-width="'+w+'" '+dash+'/>';
 $('#diagram').innerHTML=t.edges.map(e=>line(e,2.5,'#32484c')).join('')+line([u,v],yes?5:2,yes?'#087047':'#a85a40',yes?'':'stroke-dasharray="5 4"')+p.slice(1).map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="16" fill="#fffef9" stroke="#213f44" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#123335" font-size="16">'+(i+1)+'</text>').join('');
 $('#diagram').setAttribute('aria-label','Tree '+word+', edges '+t.edges.map(e=>e.join(' to ')).join(', '));
 $('#story').innerHTML='<div class="over">Degrees &nbsp; '+d.join(' · ')+'</div><strong class="big">'+n+' of '+ts.length+'</strong><div>Trees with edge '+u+'–'+v+'. The word has '+m+' endpoint '+(m==1?'letter':'letters')+' in three slots.</div><p><b>'+word+(yes?' includes ':' omits ')+u+'–'+v+'.</b> The '+(yes?'solid green edge is present.':'dashed line shows the missing edge.')+'</p>';
 $('#variants').innerHTML='';ts.forEach(a=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',a.w+(has(a,u,v)?', includes edge':', omits edge'));b.textContent=(has(a,u,v)?'● ':'○ ')+a.w;b.setAttribute('aria-pressed',String(word==a.w));b.onclick=()=>{[...a.w].forEach((x,i)=>$('#letters').children[i].value=x);drawLab();$('#variants [aria-pressed="true"]').focus({preventScroll:true})};$('#variants').append(b)})
}

initLab(); document.querySelector('.tree-lab').hidden=false;
})();
