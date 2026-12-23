// versão para o GitHub: guarda no próprio aparelho e baixa pelo navegador
(()=>{
const LINK='https://claude.ai/artifact/31Ffp2DxBb3GR3XnVUpLnC',K='radar-achados:';
const mem={};const ler=c=>{try{return JSON.parse(localStorage.getItem(K+c))||mem[c]||null}catch{return mem[c]||null}},gravar=(c,v)=>{mem[c]=v;try{localStorage.setItem(K+c,JSON.stringify(v))}catch{}};
if(!ler('produtos'))gravar('produtos',window.__MINERADOS||{});
const ouv={};const avisa=c=>(ouv[c]||[]).forEach(f=>f({docs:Object.values(ler(c)||{}).map(d=>({data:()=>d}))}));
const doc=(c,i)=>({get:async()=>{const d=(ler(c)||{})[i];return{exists:!!d,data:()=>d}},set:async v=>{const o=ler(c)||{};o[i]=v;gravar(c,o);avisa(c)},delete:async()=>{const o=ler(c)||{};delete o[i];gravar(c,o);avisa(c)}});
const db={doc:p=>doc(...p.split('/')),collection:c=>({doc:i=>doc(c,i),onSnapshot:f=>{(ouv[c]||=[]).push(f);setTimeout(()=>avisa(c))}})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}};
window.claude={use:async n=>n==='db'?db:n==='downloads'?downloads:null};
const ia=e=>{e.preventDefault();e.stopImmediatePropagation();const v=document.getElementById('aviso');v.hidden=false;v.innerHTML='Essa parte usa a IA do Claude e só funciona na versão de lá. <a style="color:#fff;font-weight:700" target="_blank" rel="noopener" href="'+LINK+'">Abrir no Claude</a>';scrollTo({top:0,behavior:'smooth'})};
document.addEventListener('click',e=>{if(e.target.closest?.('#minerar,#sug,[data-perg]'))ia(e)},true);
document.addEventListener('submit',e=>{if(e.target.id==='fchat')ia(e)},true);
})();
