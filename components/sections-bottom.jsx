const {Button:B2,IconButton:IB2,Icon:I2,Badge:Bd2,Tag:T2,Input,Textarea,Select,Dialog}=window.RebecaDesignSystem_a9aad4;

const PROJECTS=[
  {id:'sus',tone:'lav',name:'SUS Digital',files:'25 telas',kind:'App de saúde pública · Global Solution FIAP',url:'sus-digital.sus-digital-app.workers.dev',label:'Protótipo ao vivo',labelTone:'lime',img:'assets/sus/brag.jpg',
   roles:['UX/UI','Design System','Protótipo'],metrics:[['8','funcionalidades'],['2','recursos com IA']],page:'sus-digital.html'},
  {id:'raiz',tone:'lime',name:'Raiz',files:'Loja ao vivo',kind:'E-commerce de cosméticos naturais',url:'raizcosmeticos.com',label:'Live Demo',labelTone:'lavender',
   roles:['UI Design','Front-End'],metrics:[['+27%','conversão no checkout'],['1,4s','LCP no mobile']],
   desc:'Nova vitrine e checkout em uma página para uma marca que vendia quase só pelo Instagram.',
   challenge:'Checkout em 5 etapas e páginas lentas no celular, onde estavam 82% das visitas.',
   did:'Desenhei a identidade da loja, criei a biblioteca de componentes e desenvolvi o front em HTML, CSS e JavaScript com foco em performance.',
   stack:['Figma','HTML5','CSS3','JavaScript','Node.js']},
  {id:'pauta',tone:'cherry',name:'Pauta',files:'62 componentes',kind:'Design system para edtech',url:'pauta.design',label:'Case Study',labelTone:'lime',
   roles:['Design System','Front-End'],metrics:[['62','componentes documentados'],['3x','mais rápido para lançar telas']],
   desc:'Sistema de design compartilhado entre três produtos de uma plataforma de cursos.',
   challenge:'Três times desenhando o mesmo botão de formas diferentes, com retrabalho a cada sprint.',
   did:'Auditei as interfaces, defini tokens, documentei componentes no Figma e publiquei a biblioteca em HTML, CSS e JavaScript com testes de acessibilidade.',
   stack:['Figma','HTML5','CSS3','Bootstrap']},
];

function Folder({p,onOpen}){
  return <article className={"folder f-"+p.tone}>
    <div className="folder-back" aria-hidden="true"><span className="folder-tab">{p.name}</span></div>
    <div className="folder-paper" aria-hidden="true">
      <div className="browser">
        <div className="browser-bar"><i></i><i></i><i></i><span className="url">{p.url}</span></div>
        <div className="shot">{p.img?<img className="shot-img" src={p.img} alt=""/>:<image-slot id={"shot-"+p.id} shape="rect" placeholder={"Preview do projeto "+p.name}></image-slot>}</div>
      </div>
    </div>
    <CursorTag label={p.label} tone={p.labelTone} style={{top:4,right:6}}/>
    <div className="folder-front">
      <div className="ff-top">
        <div><h3 className="h2">{p.name}</h3><p className="ff-kind">{p.kind}</p></div>
        <span className="ff-files">{p.files}</span>
      </div>
      <div className="case-tags">{p.roles.map(r=><Bd2 key={r} tone="white" outlined>{r}</Bd2>)}</div>
      <ul className="ff-metrics">{p.metrics.map(([n,l])=><li key={l}><b>{n}</b><span>{l}</span></li>)}</ul>
      <button className="folder-open" onClick={()=>onOpen(p)}><span>Ver detalhes</span><I2 name="arrow-up-right" size={18}/><span className="sr-only"> do projeto {p.name}</span></button>
    </div>
  </article>;
}

function Projects({onSchedule}){
  const [open,setOpen]=React.useState(null);
  const openProject=p=>p.page?(window.location.href=p.page):setOpen(p);
  return <section id="projetos" className="dark section" aria-labelledby="proj-title">
    <div className="layout-grid dark-grid" aria-hidden="true"><div className="wrap">{Array.from({length:12}).map((_,i)=><i key={i}></i>)}</div></div>
    <div className="wrap" style={{position:'relative'}}>
      <div className="proj-head" data-reveal="">
        <Spark size={34} color="var(--lavender)" spin/>
        <h2 id="proj-title" className="h1">Projetos que unem estética e resultado</h2>
        <span className="hl">Pesquisa, interface e código no mesmo lugar</span>
      </div>
      <div className="folders" data-scale-group="">
        {PROJECTS.map(p=><Folder key={p.id} p={p} onOpen={openProject}/>)}
      </div>
      <div className="mid-cta" data-reveal="">
        <h3 className="h2">Curtiu algum desses projetos? Quero saber o que achou.</h3>
        <B2 variant="primary" size="lg" onDark onClick={onSchedule} iconLeft={<I2 name="message-circle" size={18}/>}>Quer falar mais comigo?</B2>
      </div>
    </div>
    <Dialog open={!!open} onClose={()=>setOpen(null)} title={open?`${open.name}: ${open.kind}`:''} width={600}
      footer={<><B2 variant="outline" onClick={()=>setOpen(null)}>Fechar</B2><B2 variant="primary" onClick={()=>{setOpen(null);onSchedule();}}>Quero saber mais</B2></>}>
      {open&&<div className="pd">
        <div className="pd-row"><h4>Desafio</h4><p>{open.challenge}</p></div>
        <div className="pd-row"><h4>O que eu fiz</h4><p>{open.did}</p></div>
        <div className="pd-row"><h4>Resultado</h4><ul className="pd-metrics">{open.metrics.map(([n,l])=><li key={l}><b>{n}</b> {l}</li>)}</ul></div>
        <div className="case-tags">{open.stack.map(s=><T2 key={s} tone="lavender">{s}</T2>)}</div>
      </div>}
    </Dialog>
  </section>;
}

function CodeCard(){
  const K=({c})=><span style={{color:'var(--lavender)'}}>{c}</span>;
  const S=({c})=><span style={{color:'var(--lime)'}}>"{c}"</span>;
  return <figure className="code" aria-label="Cartão de código sobre a Rebeca">
    <div className="code-bar"><span className="code-file"><I2 name="file-code-2" size={14}/>sobre-mim.ts</span><span className="code-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
<pre><code><span className="cm">// quem está do outro lado da tela</span>{"\n"}<K c="const"/> rebeca = {"{"}{"\n"}  papel: [<S c="UX Designer"/>, <S c="Front-End Dev"/>],{"\n"}  ferramentas: [<S c="Figma"/>, <S c="IA"/>, <S c="JavaScript"/>, <S c="IntelliJ"/>],{"\n"}  obsessão: <S c="detalhes que ninguém vê"/>,{"\n"}  movidaA: <S c="curiosidade"/>,{"\n"}  procurando: <S c="times que levam UX a sério"/>,{"\n"}  disponível: <span style={{color:'var(--cherry)'}}>true</span>,{"\n"}{"}"};</code></pre>
  </figure>;
}

function Process(){
  const steps=[
    ['01','Descoberta','Entrevistas, análise de dados e benchmark para entender o problema e quem convive com ele.','search'],
    ['02','Prototipagem','Fluxos, wireframes e protótipos navegáveis testados com usuários antes de qualquer linha de código.','pen-tool'],
    ['03','Código & Motion','Componentes em HTML, CSS e JavaScript com tokens do design system, acessibilidade e microinterações que explicam a interface.','code-xml'],
    ['04','Entrega & Escala','Documentação organizada, código versionado no Git e projetos publicados para qualquer pessoa acessar e testar.','rocket'],
  ];
  return <section id="processo" className="wrap section" aria-labelledby="proc-title">
    <div className="svc-head" style={{marginBottom:0}}>
      <div data-reveal=""><h2 id="proc-title" className="h1">Como eu trabalho</h2></div>
      <p className="lead" data-reveal="">Quatro etapas que guiam meus projetos, do primeiro rabisco ao que vai ao ar.</p>
    </div>
    <ol className="steps" data-stagger="">
      {steps.map(([n,t,d,ic])=><li key={n} className="step tactile">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}><span className="num">{n}</span><I2 name={ic} size={22}/></div>
        <h3 className="h3">{t}</h3><p className="muted">{d}</p>
      </li>)}
    </ol>
  </section>;
}

function AboutHome(){
  const socials=[['linkedin','LinkedIn','https://www.linkedin.com/in/rebeca-ayres/'],['github','GitHub','https://github.com/beccaaydev'],['mail','E-mail','mailto:rvitayres@gmail.com']];
  return <section id="sobre-mim" className="wrap section" aria-label="Sobre mim" style={{paddingTop:0}}>
    <div className="about" style={{marginTop:0}}>
      <div className="about-photo" data-reveal="">
        <div className="frame"><image-slot id="about-photo" shape="rect" placeholder="Foto sua trabalhando (4:5)"></image-slot></div>
        <CursorTag label="Rebeca" tone="cherry" style={{right:-12,bottom:40}}/>
        <Spark size={40} icon="asterisk" color="var(--obsidian)" style={{position:'absolute',top:-18,left:-14}} spin/>
      </div>
      <div className="about-copy" data-reveal="">
        <Bd2 tone="lavender" outlined>Sobre mim</Bd2>
        <h2 className="h1">Oi, sou a Rebeca.</h2>
        <p className="lead">Comecei no design, me apaixonei por pesquisa e fui parar no código porque queria ver minhas telas funcionando do jeito que desenhei. Hoje, é nesse meio do caminho entre o Figma e o código que eu mais gosto de estar.</p>
        <CodeCard/>
        <div className="about-actions">
          <B2 variant="primary" size="lg" onClick={()=>{window.location.href='sobre.html';}} iconRight={<I2 name="arrow-right" size={18}/>}>Conhecer minha trajetória</B2>
          <B2 variant="lime" size="lg" onClick={window.downloadCV} iconLeft={<I2 name="download" size={18}/>}>Baixar CV</B2>
        </div>
        <div className="socials">{socials.map(([ic,l,u],i)=><IB2 key={l} variant={['secondary','lime','secondary'][i%3]} icon={<I2 name={ic} size={20}/>} label={l} onClick={e=>u.startsWith('mailto:')?window.copyEmail(e):window.open(u,'_blank','noopener')}/>)}</div>
      </div>
    </div>
  </section>;
}

function FAQ({onContact}){
  const qs=[
    ['Qual é o seu foco hoje?','UX e front-end. Gosto de pesquisar, desenhar e ver a interface funcionando de verdade. É no encontro entre design e código que eu mais me divirto.'],
    ['Você é designer ou desenvolvedora?','Os dois. Comecei pelo design e fui para o código porque queria ver minhas telas funcionando do jeito que desenhei. Saber desenhar me faz codar com mais cuidado, e saber codar me faz desenhar pensando no que é possível construir.'],
    ['Quais ferramentas e tecnologias você usa?','Figma para desenhar, HTML, CSS, JavaScript e Bootstrap para construir, Git e GitHub para versionar. Também estudo banco de dados, Java e Python.'],
    ['De onde vêm os projetos do portfólio?','A maioria nasceu na faculdade e em cursos, e alguns em trabalhos voluntários e profissionais. Em cada um, conto o desafio, o que eu fiz e o que aprendi no caminho.'],
    ['Você está aberta a oportunidades?','Sim! Gosto de conversar sobre vagas em UX, UI e front-end e sobre projetos que me façam aprender algo novo. Se tiver algo em mente, é só me chamar.'],
  ];
  const [open,setOpen]=React.useState(0);
  return <section id="faq" className="wrap section" aria-labelledby="faq-title" style={{paddingTop:'112px'}}>
    <div className="faq">
      <div className="faq-side" data-reveal="">
        <h2 id="faq-title" className="h1">Perguntas frequentes</h2>
        <p className="lead">Ficou alguma dúvida? Pode perguntar, eu adoro uma boa conversa.</p>
        <B2 variant="primary" onClick={onContact} iconRight={<I2 name="arrow-right" size={16}/>}>Me mande uma pergunta</B2>
      </div>
      <ul className="faq-list" data-stagger="">
        {qs.map(([q,a],i)=>{const on=open===i;return <li key={q} className={"qa"+(on?' open':'')}>
          <h3 style={{margin:0}}><button className="q" aria-expanded={on} aria-controls={"faq-a"+i} id={"faq-q"+i} onClick={()=>setOpen(on?-1:i)}>{q}<span className="pm" aria-hidden="true"><I2 name="plus" size={18}/></span></button></h3>
          <div className="a" id={"faq-a"+i} role="region" aria-labelledby={"faq-q"+i}><div><p>{a}</p></div></div>
        </li>;})}
      </ul>
    </div>
  </section>;
}

const TYPES=['Oportunidade de trabalho','Projeto ou parceria','Trocar ideias sobre design e tecnologia','Outro assunto'];
function Contact({type,setType,onSchedule}){
  const [f,setF]=React.useState({name:'',email:'',msg:''});
  const [err,setErr]=React.useState({});
  const [sent,setSent]=React.useState(false);
  const [sending,setSending]=React.useState(false);
  const [fail,setFail]=React.useState(false);
  const submit=async e=>{e.preventDefault();if(sending)return;const x={};
    if(!f.name.trim())x.name='Informe seu nome';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))x.email='Use um e-mail válido, como nome@empresa.com';
    if(f.msg.trim().length<10)x.msg='Conte um pouco mais, pelo menos uma frase';
    setErr(x);if(Object.keys(x).length)return;
    if(e.target.elements._honey&&e.target.elements._honey.value)return;
    setSending(true);setFail(false);
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),25000);
    const fast=setTimeout(()=>{setSent(true);setSending(false);},1500);
    try{
      const r=await fetch('https://formsubmit.co/ajax/rvitayres@gmail.com',{method:'POST',keepalive:true,signal:ctl.signal,headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({name:f.name,email:f.email,assunto:type,mensagem:f.msg,_subject:'Portfólio: '+type+' · '+f.name,_replyto:f.email,_template:'table',_captcha:'false'})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'erro');
      clearTimeout(fast);setSent(true);
    }catch(_){clearTimeout(fast);setSent(false);setFail(true);}
    finally{clearTimeout(to);setSending(false);}
  };
  const up=k=>e=>setF({...f,[k]:e.target.value});
  return <section id="contato" className="wrap" aria-labelledby="contact-title">
    <div className="block contact" data-reveal="">
      <Waves color="var(--lavender-deep)" opacity={.45}/>
      <div className="contact-copy">
        <h2 id="contact-title" className="h1">Vamos bater um papo?</h2>
        <p className="lead" style={{color:'var(--obsidian)'}}>Seja sobre uma vaga, um projeto ou só para trocar ideias sobre design e tecnologia, vou adorar conversar. Respondo em até 2 dias úteis.</p>
        <div className="alt">
          <span style={{font:'var(--text-ui-label)'}}>Prefere mandar um e-mail?</span>
          <B2 variant="outline" size="lg" onClick={e=>window.copyEmail(e)} iconLeft={<I2 name="mail" size={18}/>}>Copiar meu e-mail</B2>
        </div>
        <CursorTag label="Você está aqui" tone="cherry" style={{position:'relative',marginTop:8}}/>
      </div>
      <form onSubmit={submit} noValidate aria-busy={sending}>
        <input type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{position:'absolute',left:'-9999px',width:1,height:1,opacity:0}}/>
        <div className="form-row">
          <Input label="Nome" placeholder="Como posso te chamar?" value={f.name} onChange={up('name')} error={err.name}/>
          <Input label="E-mail" type="email" placeholder="nome@empresa.com" value={f.email} onChange={up('email')} error={err.email}/>
        </div>
        <Select label="Assunto" options={TYPES} value={type} onChange={e=>setType(e.target.value)}/>
        <Textarea label="Mensagem" rows={5} placeholder="Sobre o que você quer conversar?" value={f.msg} onChange={up('msg')} error={err.msg}/>
        <div style={{display:'flex',flexDirection:'column',alignItems:'flex-start',gap:12}}>
          <B2 type="submit" variant="primary" size="lg" disabled={sending} iconRight={<I2 name={sending?'loader':'send'} size={18}/>}>{sending?'Enviando…':'Vamos bater um papo!'}</B2>
          {fail&&<p role="alert" style={{margin:0,font:'var(--text-ui-label)',color:'var(--obsidian)'}}>Ops, a mensagem não foi enviada. Tente de novo ou me escreva direto em rvitayres@gmail.com.</p>}
        </div>
      </form>
    </div>
    <Dialog open={sent} onClose={()=>{setSent(false);setF({name:'',email:'',msg:''});}} title="Mensagem enviada"
      footer={<B2 variant="primary" onClick={()=>{setSent(false);setF({name:'',email:'',msg:''});}}>Fechar</B2>}>
      Obrigada, {f.name.split(' ')[0]}! Recebi sua mensagem sobre <b style={{color:'var(--obsidian)'}}>{type.toLowerCase()}</b> e respondo em {f.email} em até 2 dias úteis.
    </Dialog>
  </section>;
}

function Scheduler({open,onClose}){
  const slots=React.useMemo(()=>{const out=[];const d=new Date();let n=0;while(out.length<6){d.setDate(d.getDate()+1);const w=d.getDay();if(w===0||w===6)continue;
    const lbl=d.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}).replace('.','');out.push(`${lbl}, ${n%2?'15h':'10h'}`);n++;}return out;},[]);
  const [pick,setPick]=React.useState(null);const [done,setDone]=React.useState(false);
  const close=()=>{onClose();setTimeout(()=>{setPick(null);setDone(false);},200);};
  return <Dialog open={open} onClose={close} title={done?'Conversa agendada':'Agendar uma conversa'}
    footer={done?<B2 variant="primary" onClick={close}>Fechar</B2>:<><B2 variant="outline" onClick={close}>Cancelar</B2><B2 variant="primary" disabled={!pick} onClick={()=>setDone(true)}>Confirmar horário</B2></>}>
    {done?<p>Combinado: <b style={{color:'var(--obsidian)'}}>{pick}</b>. Você vai receber o convite com o link da chamada por e-mail.</p>
    :<><p>Diagnóstico de 30 minutos por vídeo, sem custo. Escolha um horário:</p>
      <div className="slots" role="group" aria-label="Horários disponíveis">{slots.map(s=><button key={s} className="slot" aria-pressed={pick===s} onClick={()=>setPick(s)}>{s}</button>)}</div></>}
  </Dialog>;
}

function Footer(){
  return <footer className="footer">
    <div className="footer-in">
      <div className="foot-top">
        <div style={{display:'flex',flexDirection:'column',gap:16}}><Wordmark/><p style={{maxWidth:'32ch',color:'var(--cream)'}}>UX design e desenvolvimento front-end para produtos digitais.</p></div>
        <ul className="foot-links">{NAV.map(([l,id])=><li key={id}><a href={"#"+id} onClick={e=>{e.preventDefault();goTo(id);}}>{l}</a></li>)}<li><a href={"#contato"} onClick={e=>{e.preventDefault();goTo('contato');}}>Contato</a></li></ul>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Rebeca Ayres. Todos os direitos reservados.</span>
        <a href="privacidade.html">Política de privacidade</a>
        <div className="foot-social">{[['linkedin','LinkedIn','https://www.linkedin.com/in/rebeca-ayres/'],['github','GitHub','https://github.com/beccaaydev'],['mail','E-mail','mailto:rvitayres@gmail.com']].map(([ic,l,u])=><a key={l} href={u} aria-label={u.startsWith('mailto:')?'Copiar e-mail':l} {...(u.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{onClick:e=>window.copyEmail(e)})}><I2 name={ic} size={18}/></a>)}</div>
      </div>
    </div>
  </footer>;
}
Object.assign(window,{AboutHome,Projects,Process,FAQ,Contact,Scheduler,Footer,TYPES});
