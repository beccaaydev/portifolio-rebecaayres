// Figma-style intro: cursors drag the hero pieces in from outside the canvas, then type the copy.
(function(){
function splitChars(root){
  const nodes=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.trim())nodes.push(n);
  const chars=[];const restore=[];
  nodes.forEach(t=>{
    const frag=document.createDocumentFragment();
    t.nodeValue.split(/(\s+)/).forEach(part=>{
      if(!part)return;
      if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
      const word=document.createElement('span');word.className='tw-w';
      [...part].forEach(ch=>{const c=document.createElement('span');c.className='tw-c';c.textContent=ch;word.appendChild(c);chars.push(c);});
      frag.appendChild(word);
    });
    const holder=document.createElement('span');holder.className='tw-holder';holder.appendChild(frag);
    t.parentNode.replaceChild(holder,t);restore.push([holder,t]);
  });
  return {chars,restore:()=>restore.forEach(([h,t])=>h.parentNode&&h.parentNode.replaceChild(t,h))};
}
window.runAssembly=function(gsap,ctx){
  const canvas=document.querySelector('.hero-canvas');if(!canvas)return;
  const builders=[...canvas.querySelectorAll('.builder')];
  const items=[...canvas.querySelectorAll('[data-hero]'),canvas.querySelector('[data-hero-art]')].filter(Boolean);
  const decor=[...canvas.querySelectorAll('.hero-art > .float, .hero-art > .deco')];
  const sizeTag=canvas.querySelector('.frame-size');
  const peers=[...canvas.querySelectorAll('.peer')];
  const header=document.querySelector('.site-header');
  const cta=canvas.querySelector('.ctas button');
  const splits=new Map();
  items.forEach(el=>{const t=el.matches('[data-type]')?el:el.querySelector('[data-type]');if(t){const s=splitChars(t);s.target=t;t.classList.add('typing');splits.set(el,s);}});
  gsap.set([peers,sizeTag],{opacity:0});gsap.set(decor,{opacity:0,scale:.6});gsap.set(header,{opacity:0,y:-16});gsap.set(builders,{opacity:0});
  const vw=document.documentElement.clientWidth;
  const cr0=canvas.getBoundingClientRect();
  items.forEach((el,i)=>{const r=el.getBoundingClientRect();const fromRight=el.matches('[data-hero-art]')||i===2;
    gsap.set(el,{x:fromRight?vw-r.left+60:-(r.right+60),y:(i%2?-1:1)*30,rotation:fromRight?5:-4,transformOrigin:'20% 50%'});});
  let alive=true,tl;
  const finish=()=>{splits.forEach(s=>{s.restore();s.target.classList.remove('typing');});items.forEach(el=>el.classList.remove('is-grabbed'));gsap.set(items,{clearProps:'transform'});gsap.set(builders,{display:'none'});};
  const skip=()=>tl&&tl.progress()<1&&tl.progress(1);
  const evs=['wheel','pointerdown','keydown','touchstart'];
  const unbind=()=>evs.forEach(e=>window.removeEventListener(e,skip));
  const build=()=>{if(!alive)return;ctx.add(()=>{
    const cr=canvas.getBoundingClientRect();
    tl=gsap.timeline({onComplete:()=>{unbind();finish();}});
    tl.to(header,{opacity:1,y:0,duration:.5,ease:'power3.out'},0);
    builders.forEach((b,i)=>gsap.set(b,{x:cr.width*(.35+.15*i),y:cr.height*.45+i*30}));
    tl.to(builders,{opacity:1,duration:.25,stagger:.08},.05);
    let t=.25;const free=builders.map(()=>.25);
    items.forEach((el,i)=>{
      const bi=i%builders.length;const b=builders[bi];
      const start=Math.max(t,free[bi]);
      const x0=gsap.getProperty(el,'x'),y0=gsap.getProperty(el,'y');
      const r=el.getBoundingClientRect();
      const lx=r.left-cr.left-x0,ly=r.top-cr.top-y0;
      const gx=lx+Math.min(r.width*.25,90),gy=ly+Math.min(r.height*.5,26);
      tl.to(b,{x:gx+x0,y:gy+y0,duration:.5,ease:'power2.in'},start)
        .call(()=>el.classList.add('is-grabbed'),null,start+.5)
        .to(b.querySelector('svg'),{scale:.78,duration:.08,yoyo:true,repeat:1,transformOrigin:'0 0'},start+.5)
        .to(el,{x:0,y:0,rotation:0,duration:.8,ease:'power3.out'},start+.58)
        .to(b,{x:gx,y:gy,duration:.8,ease:'power3.out'},start+.58);
      let done=start+1.4;
      const s=splits.get(el);
      if(s){
        const tr=s.target.getBoundingClientRect();
        const dur=Math.min(1.6,Math.max(.7,s.chars.length*.022));
        const p={n:0};let shown=0;
        tl.to(b,{x:tr.left-cr.left+6,y:tr.top-cr.top+10,duration:.25,ease:'power2.out'},done-.05)
          .to(b.querySelector('svg'),{scale:.78,duration:.08,yoyo:true,repeat:1,transformOrigin:'0 0'},done+.2)
          .to(p,{n:s.chars.length,duration:dur,ease:'none',onUpdate:()=>{
            const k=Math.round(p.n);
            if(k>shown){for(let j=shown;j<k;j++)s.chars[j].classList.add('on');}
            else if(k<shown){for(let j=k;j<shown;j++)s.chars[j].classList.remove('on');}
            if(s.chars[shown-1])s.chars[shown-1].classList.remove('caret');
            shown=k;if(s.chars[k-1]&&k<s.chars.length)s.chars[k-1].classList.add('caret');
          }},done+.3)
          .call(()=>s.target.classList.remove('typing'),null,done+.3+dur);
        done+=.3+dur;
      }
      tl.call(()=>el.classList.remove('is-grabbed'),null,done);
      free[bi]=done;t=start+.38;
    });
    const end=Math.max(...free);
    tl.to(decor,{opacity:1,scale:1,duration:.45,ease:'back.out(2)',stagger:.08},end-.3)
      .to(sizeTag,{opacity:1,duration:.2},end-.3);
    peers.forEach((pe,i)=>{const b=builders[i+1];if(!b)return;const pr=pe.getBoundingClientRect();
      tl.to(b,{x:pr.left-cr.left,y:pr.top-cr.top,duration:.7,ease:'power2.inOut'},end).to(b,{opacity:0,duration:.2},end+.7).to(pe,{opacity:1,duration:.2},end+.7);});
    if(cta){const c=cta.getBoundingClientRect();tl.to(builders[0],{x:c.left-cr.left+c.width*.7,y:c.top-cr.top+c.height*.6,duration:.7,ease:'power2.inOut'},end).to(builders[0],{opacity:0,duration:.3},end+1.1);}
    evs.forEach(e=>window.addEventListener(e,skip,{passive:true}));
  });};
  Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1200))]).then(()=>requestAnimationFrame(build));
  return()=>{alive=false;unbind();if(!tl)finish();};
};
})();
