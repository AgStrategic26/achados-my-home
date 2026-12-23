const q=document.getElementById('q'),b=[...document.querySelectorAll('.ch button')],p=[...document.querySelectorAll('.pd')];let c='';
const s=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function f(){const w=s(q.value).split(/\s+/).filter(Boolean);let n=0;p.forEach(e=>{const ok=(!c||e.dataset.c===c)&&w.every(x=>s(e.dataset.n).includes(x));e.hidden=!ok;n+=ok});document.getElementById('vz').hidden=n>0}
q.oninput=f;b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.classList.toggle('on',y===x));c=x.dataset.c;f()});
