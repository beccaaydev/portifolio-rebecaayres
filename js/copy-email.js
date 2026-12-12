window.CV_URL='assets/cv/Rebeca-Ayres-CV.pdf?v=2';
window.IS_TOUCH=matchMedia('(hover:none) and (pointer:coarse)').matches;
window.downloadCV=function(){if(window.IS_TOUCH){location.href=window.CV_URL;return;}const a=document.createElement('a');a.href=window.CV_URL;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();};
if(window.IS_TOUCH){
  const _open=window.open.bind(window);
  window.open=function(u,t,f){if(u&&(t==='_blank'||!t)){location.href=u;return null;}return _open(u,t,f);};
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[target="_blank"]');if(a)a.removeAttribute('target');},true);
}
(function(){
const EMAIL='rvitayres@gmail.com';
const msgs=['E-mail copiado! Agora é só colar','Copiado! Tô esperando sua mensagem','Prontinho, tá na sua área de transferência','Copiado! Pode mandar um oi'];
let i=0,el,t;
const css=document.createElement('style');
css.textContent=`.mail-toast{position:fixed;z-index:9999;left:0;top:0;display:flex;align-items:center;gap:10px;padding:10px 16px 10px 10px;background:var(--cream,#FFF6EE);color:var(--obsidian,#262628);border:2px solid var(--obsidian,#262628);border-radius:999px;box-shadow:4px 4px 0 var(--obsidian,#262628);font:500 14px/1.2 'DM Sans',sans-serif;white-space:nowrap;pointer-events:none;transform-origin:50% 100%}
.mail-toast b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--lime,#D6DC82);border:2px solid var(--obsidian,#262628);flex:none}
.mail-toast small{display:block;font-size:12px;color:#57575C;letter-spacing:.02em}
.mail-spark{position:fixed;z-index:9998;width:12px;height:12px;pointer-events:none;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}`;
document.head.appendChild(css);
async function copy(TXT){
  try{await navigator.clipboard.writeText(TXT);return true}catch(e){
    const ta=document.createElement('textarea');ta.value=TXT;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();return ok;
  }
}
window.copyText=async function(ev,text,list,label){
  if(ev&&ev.preventDefault)ev.preventDefault();
  const ok=await copy(text);
  const r=ev&&ev.currentTarget?ev.currentTarget.getBoundingClientRect():{left:innerWidth/2,top:innerHeight-80,width:0,height:0};
  const cx=r.left+r.width/2,cy=r.top;
  if(el)el.remove();clearTimeout(t);
  el=document.createElement('div');el.className='mail-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  el.innerHTML=ok?`<b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></b><span>${list[i++%list.length]}<small>${label||text}</small></span>`:`<b>!</b><span>Não consegui copiar<small>${text}</small></span>`;
  document.body.appendChild(el);
  const w=el.offsetWidth,h=el.offsetHeight;
  const x=Math.max(12,Math.min(innerWidth-w-12,cx-w/2)),y=cy-h-14<12?r.top+r.height+14:cy-h-14;
  el.style.left=x+'px';el.style.top=y+'px';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.gsap&&!reduce){
    gsap.fromTo(el,{scale:.6,y:10,rotate:-6,opacity:0},{scale:1,y:0,rotate:0,opacity:1,duration:.45,ease:'back.out(2.2)'});
    const cols=['#D86072','#C6C2F2','#D6DC82','#262628'];
    for(let k=0;k<10;k++){
      const s=document.createElement('i');s.className='mail-spark';s.style.background=cols[k%4];s.style.left=(cx-6)+'px';s.style.top=(r.top+r.height/2-6)+'px';document.body.appendChild(s);
      const a=Math.PI*2*k/10+Math.random()*.4,d=40+Math.random()*30;
      gsap.fromTo(s,{scale:.4,rotate:0},{x:Math.cos(a)*d,y:Math.sin(a)*d,scale:1.2,rotate:180,opacity:0,duration:.7,ease:'power2.out',onComplete:()=>s.remove()});
    }
  }
  const cur=el;
  t=setTimeout(()=>{if(window.gsap&&!reduce)gsap.to(cur,{scale:.8,opacity:0,y:6,duration:.25,ease:'power2.in',onComplete:()=>cur.remove()});else cur.remove();},2400);
};
window.copyEmail=ev=>window.copyText(ev,EMAIL,msgs);
const cmsgs=['Credencial copiada!','Copiada! Pode conferir','Credencial na área de transferência'];
window.copyCredential=(ev,code)=>window.copyText(ev,code,cmsgs,'Código '+code);
})();
