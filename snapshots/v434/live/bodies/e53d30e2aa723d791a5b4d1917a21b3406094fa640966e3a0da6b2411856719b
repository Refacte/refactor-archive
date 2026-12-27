(()=>{
  const input=document.getElementById('filter');
  const tidy=s=>s.normalize('NFD').replace(/\p{Mark}/gu,'').toLowerCase();
  const entries=Array.from(document.querySelectorAll('.proxy-entry'),row=>[row,tidy(row.innerText+' '+row.textContent)]);
  const counts=Array.from(document.querySelectorAll('.proxy-records section h2 small'),el=>[el,el.textContent]);
  function update(){
    const words=tidy(input.value).trim().split(/\s+/);
    let count=0;
    for(const [row,text] of entries){
      row.hidden=!words.every(word=>text.includes(word));
      if(!row.hidden)count++;
    }
    document.getElementById('proxy-count').textContent=count+' of '+entries.length+' entries';
    for(const [el,total] of counts){
      const shown=el.closest('section').querySelectorAll('details:not([hidden])').length;
      el.textContent=shown===Number(total)?total:shown+' of '+total;
    }
  }
  document.getElementById('proxy-search').hidden=false;
  input.addEventListener('input',update);
  window.addEventListener('pageshow',update);
  update();
})();
