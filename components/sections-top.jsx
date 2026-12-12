const {Button,IconButton,Icon,Badge,Tag,NavBar}=window.RebecaDesignSystem_a9aad4;
const NAV=[["Início","inicio"],["Sobre","sobre"],["Especialidades","especialidades"],["Projetos","projetos"],["Processo","processo"],["FAQ","faq"]];
function goTo(id){
  const el=document.getElementById(id);
  if(!el){window.location.href=id==='sobre'?'sobre.html':'index.html'+(id==='inicio'?'':'#'+id);return;}
  window.dispatchEvent(new CustomEvent('navgo',{detail:id}));
  const smooth=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const y=id==='inicio'?0:el.getBoundingClientRect().top+window.scrollY-88;
  window.scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'});
}
const Spark=({size=28,color='var(--obsidian)',icon='sparkle',spin,style})=>
  <span className="deco" aria-hidden="true" data-spin={spin?'':undefined} style={{color,...style}}><Icon name={icon} size={size} fill="currentColor" strokeWidth={1.5}/></span>;
const CursorTag=({label,tone='lime',style})=>
  <div className="float cursor-tag" style={style} aria-hidden="true">
    <Icon name="mouse-pointer-2" size={22} fill="var(--obsidian)" color="var(--obsidian)"/>
    <span className={"lbl t-"+tone}>{label}</span>
  </div>;
const Waves=({color,opacity=.55})=>
  <svg className="waves" data-parallax="" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-50 250 C 50 40, 150 40, 230 200 S 400 380, 480 180 S 640 0, 720 200 S 880 380, 960 170 S 1130 20, 1260 230" fill="none" stroke={color} strokeWidth="46" strokeLinecap="round" opacity={opacity}/>
  </svg>;
const Wordmark=({onClick,pill})=><a href="#inicio" className={"wordmark"+(pill?" wordmark-pill":"")} aria-label="Rebeca, voltar ao início" onClick={e=>{e.preventDefault();onClick?onClick():goTo('inicio');}}><Monogram height={pill?30:34} decorative/></a>;

function Header({active,onCta}){
  const [open,setOpen]=React.useState(false);
  const firstLink=React.useRef(null);
  React.useEffect(()=>{
    document.body.style.overflow=open?'hidden':'';
    if(!open)return;
    firstLink.current&&firstLink.current.focus();
    const k=e=>e.key==='Escape'&&setOpen(false);
    window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k);
  },[open]);
  const nav=(id)=>{setOpen(false);setTimeout(()=>goTo(id),20);};
  const [hide,setHide]=React.useState(false);
  React.useEffect(()=>{let last=window.scrollY,raf;
    const on=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=null;const y=window.scrollY,d=y-last;
      if(y<80)setHide(false);else if(d>8)setHide(true);else if(d<-8)setHide(false);
      if(Math.abs(d)>8||y<80)last=y;});};
    window.addEventListener('scroll',on,{passive:true});return()=>window.removeEventListener('scroll',on);},[]);
  const cta=<Button variant="primary" onClick={onCta}>Vamos bater um papo?</Button>;
  return <header className={"site-header"+(hide&&!open?" is-hidden":"")}>
    <div className="wrap">
      <div className="nav-desktop">
        <NavBar logo={<Wordmark pill/>} links={NAV.map(n=>n[0])} active={active} onNavigate={l=>goTo(NAV.find(n=>n[0]===l)[1])} cta={cta}/>
      </div>
      <div className="nav-mobile">
        <div className="nav-mobile-bar">
          <Wordmark/>
          <IconButton icon={<Icon name="menu" size={20}/>} label="Abrir menu" variant="secondary" shadow={false} onClick={()=>setOpen(true)}/>
        </div>
      </div>
    </div>
    {open&&<div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="nav-mobile-bar"><Wordmark onClick={()=>nav('inicio')}/><IconButton icon={<Icon name="x" size={20}/>} label="Fechar menu" variant="secondary" shadow={false} onClick={()=>setOpen(false)}/></div>
      <nav aria-label="Principal">
        {NAV.map(([l,id],i)=><a key={id} ref={i===0?firstLink:null} href={"#"+id} aria-current={active===l?'true':undefined} onClick={e=>{e.preventDefault();nav(id);}}>{l}</a>)}
      </nav>
      <Button variant="primary" size="lg" fullWidth onClick={()=>{setOpen(false);onCta();}}>Vamos bater um papo?</Button>
    </div>}
  </header>;
}

function useCanAnimate(){
  const [ok,setOk]=React.useState(false);
  React.useEffect(()=>{const q=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)');const f=()=>setOk(q.matches);f();q.addEventListener('change',f);return()=>q.removeEventListener('change',f);},[]);
  return ok;
}
function LiveCursors({areaRef}){
  const ok=useCanAnimate();
  const you=React.useRef(null);const others=React.useRef([]);
  React.useEffect(()=>{
    const area=areaRef.current;if(!ok||!area)return;
    let tx=0,ty=0,x=0,y=0,raf=0,inside=false,mx=-9999,my=-9999;
    const peers=others.current.filter(Boolean).map(el=>({el,x:0,y:0,tx:0,ty:0}));
    const home=p=>({cx:p.el.offsetLeft+p.el.offsetWidth/2,cy:p.el.offsetTop+p.el.offsetHeight/2});
    const R=160,MAX=40;
    const loop=()=>{
      x+=(tx-x)*.2;y+=(ty-y)*.2;if(you.current)you.current.style.transform=`translate3d(${x}px,${y}px,0)`;
      peers.forEach(p=>{const h=home(p);const dx=h.cx-mx,dy=h.cy-my,d=Math.hypot(dx,dy);
        if(inside&&d<R){const t=1-d/R;const f=t*t*(3-2*t)*MAX;p.tx=dx/(d||1)*f;p.ty=dy/(d||1)*f;}else{p.tx=0;p.ty=0;}
        p.x+=(p.tx-p.x)*.08;p.y+=(p.ty-p.y)*.08;p.el.style.transform=`translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0)`;});
      raf=requestAnimationFrame(loop);};
    const move=e=>{const r=area.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;tx=mx+14;ty=my+14;
      if(!inside){inside=true;x=tx;y=ty;you.current&&(you.current.style.opacity=1);}};
    const leave=()=>{inside=false;you.current&&(you.current.style.opacity=0);};
    area.addEventListener('pointermove',move);area.addEventListener('pointerleave',leave);raf=requestAnimationFrame(loop);
    return()=>{area.removeEventListener('pointermove',move);area.removeEventListener('pointerleave',leave);cancelAnimationFrame(raf);};
  },[ok]);
  return <>
    <div ref={el=>others.current[0]=el} className="float peer" style={{left:'47%',top:'5%'}}><CursorTag label="Product Manager" tone="lavender" style={{position:'static'}}/></div>
    <div ref={el=>others.current[1]=el} className="float peer" style={{left:'38%',bottom:'3%'}}><CursorTag label="Dev Lead" tone="white" style={{position:'static'}}/></div>
    {ok&&<div ref={you} className="you-cursor" aria-hidden="true"><span className="lbl t-cherry">Você</span></div>}
  </>;
}
function Selection({label,children}){
  return <div className="sel"><span className="sel-label" aria-hidden="true">{label}</span>{children}<i className="h tl"></i><i className="h tr"></i><i className="h bl"></i><i className="h br"></i></div>;
}
function Hero({onSchedule}){
  const area=React.useRef(null);
  return <div className="hero-canvas" ref={area}>
  <div className="layout-grid" aria-hidden="true"><div className="wrap">{Array.from({length:12}).map((_,i)=><i key={i}></i>)}</div></div>
  <LiveCursors areaRef={area}/>
  <div className="builders" aria-hidden="true">
    {[['Rebeca','cherry'],['Product Manager','lavender'],['Dev Lead','white']].map(([l,t])=><div key={l} className="builder"><div className="cursor-tag"><Icon name="mouse-pointer-2" size={22} fill="var(--obsidian)" color="var(--obsidian)"/><span className={"lbl t-"+t}>{l}</span></div></div>)}
  </div>
  <section id="inicio" className="wrap hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div data-hero=""><Badge tone="white" floating icon={<span className="pulse-dot" aria-hidden="true"></span>}>Aberta a novas oportunidades</Badge></div>
      <div className="hero-line" data-hero="">
        <Selection label="H1 / Display · Hug"><h1 id="hero-title" data-type="">Design estratégico que ganha vida <span className="marker">em código.</span></h1></Selection>
      </div>
      <svg className="hand-arrow" data-hero="" viewBox="0 0 120 56" aria-hidden="true" fill="none" stroke="var(--obsidian)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 10 C 22 44, 46 50, 58 30 C 66 16, 50 10, 46 24 C 42 40, 72 50, 110 40"/><path d="M98 32 L 111 40 L 100 50"/>
      </svg>
      <p className="lead" data-hero="" data-type="">Sou UX designer e desenvolvedora front-end. Pesquiso, desenho e implemento produtos digitais, do primeiro fluxo ao componente em produção, sem perder nada na passagem do Figma para o código.</p>
      <div className="ctas" data-hero="">
        <Button variant="primary" size="lg" onClick={onSchedule} iconLeft={<Icon name="message-circle" size={18}/>}>Vamos bater um papo?</Button>
        <Button variant="outline" size="lg" onClick={()=>goTo('projetos')}>Ver projetos</Button>
      </div>
    </div>
    <div className="hero-art" data-hero-art="">
      <div className="hero-photo">
        <image-slot id="hero-portrait" shape="rect" placeholder="Seu retrato profissional (4:5)"></image-slot>
      </div>
      <CursorTag label="UX + Front-End" tone="lime" style={{top:14,left:-10}}/>
      <div className="float" style={{right:-14,top:'38%'}} aria-hidden="true"><div className="code-chip"><Icon name="code-xml" size={26}/></div></div>
      <div className="float" style={{left:-18,bottom:-22}} aria-hidden="true">
        <div className="seal" data-spin="">
          <svg className="ring" viewBox="0 0 120 120"><defs><path id="sealPath" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs>
            <text style={{font:'700 11.5px var(--font-body)',letterSpacing:'.14em',fill:'var(--obsidian)'}}><textPath href="#sealPath">PESQUISA • INTERFACE • CÓDIGO • </textPath></text></svg>
          <Monogram height={26} color="var(--obsidian)" decorative/>
        </div>
      </div>
      <Spark size={52} color="var(--cherry)" style={{position:'absolute',top:-24,right:28}} spin/>
      <span className="frame-size" aria-hidden="true">560 × 572</span>
    </div>
  </section>
  </div>;
}

function StackBar(){
  const groups=[
    ['Frontend','lavender',[['HTML5','html5'],['CSS3','css'],['JavaScript','javascript'],['Bootstrap','bootstrap']]],
    ['Linguagens','lime',[['Java','openjdk'],['Spring','spring'],['Python','python'],['Node.js','nodedotjs']]],
    ['Ferramentas','white',[['Figma','figma'],['Git','git'],['GitHub','github'],['Docker','docker'],['Postman','postman'],['VS Code',null],['IntelliJ','intellijidea']]],
  ];
  return <div className="wrap" data-reveal="">
    <div className="stack2">
      <p className="stack2-title"><Icon name="layers" size={18}/>Projetos e tecnologias</p>
      <div className="stack2-grid">
        {groups.map(([g,t,list])=><div key={g} className="stack2-group">
          <span className="frame-name" aria-hidden="true"><Icon name="hash" size={12}/>{g.toLowerCase()}</span>
          <h3 className="stack2-h">{g}</h3>
          <ul>{list.map(([n,slug])=><li key={n}><Tag tone={t}>{slug
            ?<img className="stack-logo" src={`https://cdn.simpleicons.org/${slug}/262628`} alt="" width="18" height="18" loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/>
            :<Icon name="square-code" size={18}/>}{n}</Tag></li>)}</ul>
        </div>)}
      </div>
    </div>
  </div>;
}

function Impact(){
  const m=[
    ["Nada se perde no caminho","O que foi desenhado é o que vai ao ar. Sem telefone sem fio entre quem cria a tela e quem coloca ela no ar.","var(--obsidian)"],
    ["Ideias que cabem no código","Desenho já sabendo o que é possível construir, então o projeto sai do papel mais rápido e com menos retrabalho.","var(--lavender-deep)"],
    ["Uma pessoa, a visão inteira","Da conversa com o usuário ao botão funcionando, você fala com uma pessoa só, que entende o produto de ponta a ponta.","var(--obsidian)"]
  ];
  return <section className="wrap section" aria-labelledby="impact-title">
    <div className="block impact">
      <Waves color="var(--lime-deep)" opacity={.5}/>
      <h2 id="impact-title" className="h1" data-reveal="">Por que unir UX e desenvolvimento?</h2>
      <ul className="metrics" data-stagger="">
        {m.map(([t,d,c])=><li key={t} className="metric reason"><Spark size={30} color={c}/><h3 className="reason-t">{t}</h3><p className="reason-d">{d}</p></li>)}
      </ul>
    </div>
  </section>;
}

function Services({onPick}){
  const pills=[["Design Systems","white",-4],["Prototipagem","lavender",3],["Database","lime",-2],["Acessibilidade","white",5],["Pesquisa com usuários","lime",2],["IA no fluxo de trabalho","lavender",-3]];
  const cards=[
    {c:'c-lav',t:'UX Research & Arquitetura',d:'Pesquisa de mercado (TAM, SAM e SOM), entrevistas, testes de usabilidade e mapas de jornada para decidir o que construir antes de desenhar a primeira tela.',type:'Produto digital do zero',illo:<div className="illo" aria-hidden="true">
      <div className="node" style={{left:0,top:0,width:70,height:36}}></div>
      <svg style={{position:'absolute',left:30,top:34}} width="160" height="50" fill="none" stroke="var(--obsidian)" strokeWidth="2"><path d="M4 0 V20 H140 V40 M72 20 V40 M4 20 V40"/></svg>
      <div className="node" style={{left:10,top:72,width:52,height:40,background:'var(--lime)'}}></div>
      <div className="node" style={{left:78,top:72,width:52,height:40}}></div>
      <div className="node" style={{left:146,top:72,width:52,height:40,background:'var(--cherry)'}}></div>
    </div>},
    {c:'c-lime',t:'UI Design & Design Systems',d:'Wireframes, protótipos interativos e interfaces consistentes. Monto bibliotecas de componentes no Figma com cores, tipografia e espaçamentos padronizados, fáceis de levar para o código.',type:'Design system',illo:<div className="illo" aria-hidden="true">
      <div className="tile" style={{left:0,top:20,width:64,height:64,background:'var(--lavender)',borderRadius:'50%'}}></div>
      <div className="tile" style={{left:76,top:20,width:64,height:64,background:'var(--cream)'}}></div>
      <div className="tile" style={{left:152,top:20,width:96,height:64,background:'var(--obsidian)',borderRadius:999}}></div>
      <Spark size={40} color="var(--cherry)" style={{position:'absolute',left:122,top:-6}}/>
    </div>},
    {c:'c-cherry',t:'Desenvolvimento Front-End',d:'HTML, CSS e JavaScript com acessibilidade e performance, fiel ao protótipo em cada breakpoint. Animações e microinterações que deixam a interface viva.',type:'Desenvolvimento front-end',illo:<div className="illo" aria-hidden="true">
      <div className="tile" style={{left:0,top:8,width:'min(240px,100%)',height:100,background:'var(--obsidian)',borderColor:'var(--obsidian)',padding:'16px 18px',display:'flex',flexDirection:'column',gap:10}}>
        <i style={{display:'block',height:8,width:'70%',background:'var(--lime)',borderRadius:4}}></i>
        <i style={{display:'block',height:8,width:'45%',background:'var(--lavender)',borderRadius:4,marginLeft:18}}></i>
        <i style={{display:'block',height:8,width:'58%',background:'var(--cream)',borderRadius:4,marginLeft:18}}></i>
      </div>
    </div>},
  ];
  return <section id="especialidades" className="wrap section" aria-labelledby="svc-title" style={{paddingTop:0}}>
    <div className="svc-head">
      <div data-reveal="">
        <h2 id="svc-title" className="h1">O que eu faço</h2>
        <p className="lead">Gosto de entender o problema antes de abrir o Figma, desenhar pensando em como vai virar código e codar sem perder o cuidado do design. É assim que cada ideia sai do papel e vira realidade.</p>
      </div>
      <TagPlayground pills={pills}/>
    </div>
    <div className="svc-grid" data-stagger="">
      {cards.map(k=><article key={k.t} className={"svc-card "+k.c}>
        <div className="top">
          <h3 className="h2">{k.t}</h3>
          <IconButton icon={<Icon name="arrow-up-right" size={20}/>} label={"Conhecer minha trajetória em "+k.t} variant="outline" onClick={()=>{window.location.href='sobre.html';}}/>
        </div>
        <p>{k.d}</p>
        {k.illo}
      </article>)}
    </div>
  </section>;
}
function TagPlayground({pills}){
  const box=React.useRef(null);
  const start=[[0,4],[100,10],[6,36],[96,44],[0,70],[100,92]];
  const [pos,setPos]=React.useState(()=>pills.map((_,i)=>({x:start[i][0],y:start[i][1]})));
  const [drag,setDrag]=React.useState(-1);
  const st=React.useRef(null);
  const clamp=(v)=>Math.max(0,Math.min(100,v));
  const down=(i,e)=>{const r=box.current.getBoundingClientRect();const el=e.currentTarget.getBoundingClientRect();e.currentTarget.setPointerCapture(e.pointerId);
    st.current={i,ox:e.clientX-el.left,oy:e.clientY-el.top,r,w:el.width,h:el.height};setDrag(i);};
  const move=e=>{const s=st.current;if(!s)return;const x=(e.clientX-s.ox-s.r.left)/(s.r.width-s.w)*100,y=(e.clientY-s.oy-s.r.top)/(s.r.height-s.h)*100;
    setPos(p=>p.map((q,j)=>j===s.i?{x:clamp(x),y:clamp(y)}:q));};
  const up=()=>{st.current=null;setDrag(-1);};
  const key=(i,e)=>{const d={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(!d)return;e.preventDefault();setPos(p=>p.map((q,j)=>j===i?{x:clamp(q.x+d[0]),y:clamp(q.y+d[1])}:q));};
  return <div className="playground" data-reveal="">
    <span className="pg-hint"><Icon name="hand" size={16}/>Arraste as tags</span>
    <div className="pg-area" ref={box}>
      {pills.map(([p,t,r],i)=><div key={p} role="button" tabIndex={0} aria-label={`${p}. Use as setas para mover`} className={"pg-tag"+(drag===i?' dragging':'')}
        style={{left:`${pos[i].x}%`,top:`${pos[i].y}%`,transform:`translate(-${pos[i].x}%,-${pos[i].y}%) rotate(${drag===i?0:r}deg)`,zIndex:drag===i?5:1}}
        onPointerDown={e=>down(i,e)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={e=>key(i,e)}>
        <Tag tone={t}>{p}</Tag></div>)}
    </div>
  </div>;
}
Object.assign(window,{TagPlayground,Header,Hero,StackBar,Impact,Services,Spark,CursorTag,Waves,Wordmark,goTo,NAV});
