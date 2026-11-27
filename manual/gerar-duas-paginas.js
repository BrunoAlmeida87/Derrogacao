const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
async function render(css,head,out,shot,hide){
  const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:shot?2:1});
  await p.goto('file:///home/user/Derrogacao/manual/kanban-j10.html');
  await p.addStyleTag({content:css+`.pgtag{position:absolute;top:44px;right:48px;background:#4B0082;color:#fff;font-weight:700;border-radius:8px;padding:4px 12px;font-size:16px}.w{position:relative}`});
  await p.evaluate(([h,hide])=>{const s=document.querySelectorAll('.sec');hide.forEach(i=>s[i].style.display='none');const w=document.querySelector('.w');w.insertAdjacentHTML('afterbegin',h)},[head,hide]);
  await p.waitForTimeout(200);
  const h=await p.evaluate(()=>document.body.scrollHeight);
  if(shot) await p.screenshot({path:out,fullPage:true});
  await p.close();return h;}
const p1css=`.tres,.foot{display:none!important}`;
const p2css=`h1:not(.p2),.lead:not(.p2){display:none!important}
.p .dois[style*="1.25fr"]{grid-template-columns:1.7fr 1fr!important}
.p div[style*="grid-template-columns:1000px"]{grid-template-columns:780px 1fr!important}`;
const shot=process.argv[2]==='1';
const h1=await render(p1css,'<div class="pgtag">1 de 2</div>','/home/user/Derrogacao/manual/kanban-j10-1.png',shot,[2]);
const h2=await render(p2css,'<div class="pgtag">2 de 2</div><h1 class="p2" style="font-size:30px">Como resolver: copiar para o J6A e excluir do J10</h1><p class="lead p2" style="margin-bottom:20px">Continuação da página 1: aqui está o passo a passo para o caso mais comum (fonte A) e os outros casos.</p>','/home/user/Derrogacao/manual/kanban-j10-2.png',shot,[0,1]);
console.log(h1,h2);await b.close();})();
