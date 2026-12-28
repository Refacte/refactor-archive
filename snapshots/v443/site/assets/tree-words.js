(()=>{
const $=s=>document.querySelector(s);
function decode(w){const v=[1,2,3,4,5];const edges=[];let a=Array.from(w,Number);
  while(a.length){const i=v.findIndex(x=>!a.includes(x));edges.push([v.splice(i,1)[0],a.shift()]);}
  return [...edges,v];}
const catalog=Array.from({length:125},(_,i)=>{let w=(i).toString(5).padStart(3,'0').split('').map(x=>Number(x)+1).join('');return {w,sort:[...w].sort().join(''),edges:decode(w)}});
function has(t,u,v){return t.edges.some(e=>e.includes(u)&&e.includes(v))}
function initLab(){['letters','ends'].forEach((id,k)=>{let el=$('#'+id);[...(k?'12':'123')].forEach((x,i)=>{const s=document.createElement('select');s.setAttribute('aria-label',(k?'Endpoint ':'Letter ')+(i+1));for(let j=1;j<=5;j++)s.add(new Option(j,j));s.value=x;s.onchange=()=>{if(k){let o=el.children[1-i];if(o.value==s.value)o.value=Number(s.value)%5+1}drawLab()};el.append(s)})});drawLab()}
// Merge the selected endpoints into 6, the largest label. Record the split
// choices in neighbor order and use them to fill the reserved slots.
function recodeTree(t,u,v){
 const endpoint=x=>x===u||x===v;
 const edges=t.edges.filter(([a,b])=>!(endpoint(a)&&endpoint(b)));
 const choices=edges.filter(e=>e.some(endpoint))
   .map(e=>[e.find(x=>!endpoint(x)),e.find(endpoint)])
   .sort(([a],[b])=>a-b).map(([,c])=>c);
 let merged=edges.map(e=>e.map(x=>endpoint(x)?6:x));
 let word=[choices.shift()];
 while(merged.length>1){
   const labels=merged.flat();
   const leaf=Math.min(...labels.filter(x=>labels.indexOf(x)===labels.lastIndexOf(x)));
   const edge=merged.find(e=>e.includes(leaf));
   const neighbor=edge.find(x=>x!==leaf);
   word.push(neighbor===6?choices.shift():neighbor);
   merged=merged.filter(e=>e!==edge);
 }
 return word.join('');
}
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
 const other=ts.find(a=>has(a,u,v)&&recodeTree(a,u,v)===word);
 const coding=yes?'Its new word is '+recodeTree(t,u,v)+'.':'Only trees containing the edge receive a new word.';
 const decoding=other?'Read as a new word, '+word+' gives the tree with ordinary word '+other.w+'.':word+' does not begin with an endpoint, so it cannot be a new word here.';
 $('#recode').textContent='Ordinary word '+word+' '+(yes?'includes ':'omits ')+u+'–'+v+'. '+coding+' '+decoding;
 $('#variants').innerHTML='';ts.forEach(a=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',a.w+(has(a,u,v)?', includes edge':', omits edge'));b.textContent=(has(a,u,v)?'● ':'○ ')+a.w;b.setAttribute('aria-pressed',String(word==a.w));b.onclick=()=>{[...a.w].forEach((x,i)=>$('#letters').children[i].value=x);drawLab();$('#variants [aria-pressed="true"]').focus({preventScroll:true})};$('#variants').append(b)})
}

initLab();
document.querySelectorAll('[data-tree-example]').forEach(b=>b.addEventListener('click',()=>{
 [...b.dataset.treeExample].forEach((x,i)=>$('#letters').children[i].value=x);
 [...'12'].forEach((x,i)=>$('#ends').children[i].value=x);
 drawLab();
}));
document.querySelector('.tree-lab').hidden=false;
})();
