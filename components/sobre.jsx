const {Button:SB,Icon:SI,Badge:SBd,Tag:ST}=window.RebecaDesignSystem_a9aad4;

const SKILLS=[['UX Design','lavender',-3],['UI Design','lime',2],['Research','white',-1],['Design Thinking','obsidian',3],['Protótipos','white',-2],['Figma','lavender',1],['Design System','lime',-2],['Branding','white',2],['Sites','lavender',-1],['HTML','lime',3],['CSS','white',-3],['Git e GitHub','lavender',2],['Versionamento de código','lime',-1],['IA no fluxo de trabalho','obsidian',1]];
const JOBS=[
  ['set 2026 – presente','Estagiária de Suporte ao Cliente FBO','Embraer',true,'plane','Atuo no FBO, na prestação de serviços de solo e atendimento de luxo para a aviação executiva. No dia a dia, equilibro rotinas administrativas com a experiência de cada cliente que passa por ali.'],
  ['fev 2026 – set 2026','Especialista em Customer Experience','Pulse Client Experts · Santander Consórcios',false,'headset','Fui especialista técnica em consórcio, analisando e resolvendo as demandas mais complexas dos clientes. Meu trabalho ajudava a manter a gestão dos grupos de consórcio Santander organizada e eficiente.'],
  ['2025 – presente','AI Trainer','DataAnnotation · Freelancer',true,'bot','Avalio e treino modelos de IA conversacional. Converso com chatbots em português e inglês, testo suas capacidades, encontro limitações e avalio a qualidade de cada resposta.'],
  ['2024 – 2026','Assistente de Marketing Digital','Damasco Imóveis',false,'megaphone','Gerenciei o portfólio de imóveis em uma plataforma de CRM imobiliário e criei materiais visuais para a marca. Também era responsável por fotografar e filmar os imóveis e editar os vídeos que iam para as redes.'],
  ['2023 – 2025','Social Media & Designer','Freelancer',false,'pen-tool','Desenvolvi estratégia de conteúdo e identidade visual para marcas de saúde, educação e moda, do planejamento ao post publicado.'],
];
const LANGS=[['Português','Fluente',100,'var(--cherry)'],['Inglês','Avançado',80,'var(--lavender)'],['Italiano','Iniciante',25,'var(--lime)']];
const CERTS=[
  ['Análise de Sistemas e Prototipação Web','FIAP','2025','64C07933','https://www.fiap.com.br/consultadocumento'],
  ['Qualificação Profissional em Desenvolvimento e Design Web 2.0','FIAP','2025','C854CA34','https://www.fiap.com.br/consultadocumento'],
  ['UX Strategy','Alura','2026',null,'https://cursos.alura.com.br/certificate/43bbe23c-dc13-4ea8-a38a-d2f4a01a6472?lang'],
  ['Gestão Ágil','Alura','2026',null,'https://cursos.alura.com.br/certificate/b15d427b-59b1-4779-b039-63ba2416fbfd'],
  ['Git e GitHub','Alura','2026',null,'https://cursos.alura.com.br/certificate/3f43e4cb-da63-401b-9ec3-3857d45fb299?lang'],
  ['CRM e Funil de Marketing','Alura','2026',null,'https://cursos.alura.com.br/certificate/82a4379d-5d4f-4e71-801e-d3f4c52117d7?lang'],
];
function CredCode({code}){
  const [tip,setTip]=React.useState(null);
  return <>
    <button type="button" className="cred-btn" aria-label={'Copiar credencial '+code}
      onMouseMove={e=>setTip({x:e.clientX,y:e.clientY})} onMouseLeave={()=>setTip(null)}
      onClick={e=>{e.stopPropagation();window.copyCredential(e,code);setTip(null);}}><code>{code}</code><SI name="copy" size={13}/></button>
    {tip&&ReactDOM.createPortal(<span className="cursor-tip" style={{left:tip.x+14,top:tip.y+18}} aria-hidden="true">Copiar credencial</span>,document.body)}
  </>;
}
function Cert({n,org,year,code,url}){
  return <div className="cert tactile cert-link">
    <div className="cert-top"><span className={"cert-ico "+(org==='FIAP'?'i-fiap':'i-alura')}><SI name="award" size={18}/></span><span className="cert-org">{org}</span></div>
    <div><b>{n}</b><span>{year}</span>{code&&<span className="cred">Credencial <CredCode code={code}/></span>}</div>
    <a className="cert-cta" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Exibir credencial: ${n}`}>Exibir credencial<SI name="arrow-up-right" size={14}/></a>
  </div>;
}

const TOOLS=[
  ['Design','c-lav','palette',['Figma','Research','Wireframes','Protótipos','Fluxos e jornadas','Design System','Branding','Handoff']],
  ['Código','c-lime','code-xml',['HTML5','CSS3','JavaScript','Bootstrap','Responsividade','Arquitetura de sistemas']],
  ['Fluxo de trabalho','c-white','git-branch',['Git','GitHub','VS Code','IntelliJ','DBeaver','Postman','Docker','Claude','Gemini']],
  ['Também estudo','c-cherry','book-open',['Banco de dados','SQL','Oracle Database','Java','Spring','Python','Node.js']],
];
const HOBBIES=[
  ['feather','Escrita e poesia','Escrevo desde sempre. Poesia é onde coloco o que não cabe em tela nenhuma.','c-lav',-2],
  ['plane','Viajar','Conhecer lugares novos e recarregar muda o jeito que eu olho para tudo.','c-lime',1.5],
  ['languages','Culturas e idiomas','Amo aprender como outras pessoas vivem, falam e se comunicam. O mundo é vasto!','c-white',-1],
  ['lightbulb','Aprender coisas novas','Curso novo, ferramenta nova, assunto novo. Aprender é enriquecedor!','c-cherry',2],
  ['palette','Explorar designs','Salvo referências o tempo todo e sou viciada em testar novos estilos.','c-white',-1.5],
  ['cake-slice','Receitas','Longe da tela, você me encontra testando uma receita de bolo ou inventando qualquer coisa nova.','c-lime',1],
];

function AboutHero(){
  return <section id="sobre" className="wrap ab-hero" aria-labelledby="ab-title">
    <div className="ab-photo" data-reveal="">
      <div className="frame"><image-slot id="sobre-portrait" shape="rect" placeholder="Sua foto (4:5)"></image-slot></div>
      <CursorTag label="Rebeca" tone="cherry" style={{right:-12,bottom:48}}/>
      <Spark size={40} icon="sparkle" color="var(--cherry)" style={{position:'absolute',top:-18,left:-14}} spin/>
    </div>
    <div className="ab-copy">
      <div data-reveal=""><SBd tone="lavender" outlined>Sobre mim</SBd></div>
      <h1 id="ab-title" data-reveal="">Oi, eu sou a <span className="marker">Rebeca.</span></h1>
      <p className="intro" data-reveal="">Designer e desenvolvedora front-end, apaixonada por tecnologia e design. Acredito que os dois se completam e transformam vidas.</p>
      <p className="body" data-reveal="">Sou formada em Análise e Desenvolvimento de Sistemas na FIAP e curso Banco de Dados na PUC Minas. Minha trajetória com tecnologia começou em 2025, mas o design já fazia parte da minha rotina desde 2023, criando visuais para redes sociais e marcas como freelancer.</p>
      <p className="body" data-reveal="">De lá pra cá, desenvolvi projetos acadêmicos, voluntários e profissionais, sempre com o mesmo foco: entender quem vai usar e entregar algo criativo, bonito e que funcione de verdade. Amo poder contribuir para inovações que alcançam as pessoas.</p>
      <div data-reveal="" style={{display:'flex',flexWrap:'wrap',gap:12}}><SB variant="primary" size="lg" onClick={window.downloadCV} iconLeft={<SI name="download" size={18}/>}>Baixar meu currículo</SB></div>
      <ul className="ab-cloud" aria-label="Habilidades" data-stagger="">
        {SKILLS.map(([s,t,r])=><li key={s} style={{transform:`rotate(${r}deg)`}}><ST tone={t}>{s}</ST></li>)}
      </ul>
    </div>
  </section>;
}
function AboutStats(){
  return <section className="wrap section" style={{paddingBottom:0}} aria-label="Em números">
    <div className="block ab-band">
      <Waves color="var(--lime-deep)" opacity={.5}/>
      <ul className="metrics ab-metrics" data-stagger="">
        <li className="metric"><b>3+</b><span>anos criando com design</span></li>
        <li className="metric"><b>2</b><span>graduações em tecnologia</span></li>
        <li className="metric"><b>6</b><span>cursos e certificados</span></li>
      </ul>
    </div>
  </section>;
}
function Timeline(){
  const dots=['var(--lavender)','var(--lime)','var(--white)','var(--lavender)','var(--cherry)'];
  return <section id="trajetoria" className="wrap section" aria-labelledby="tl-title">
    <div className="sec-head" data-reveal="">
      <SBd tone="lime" outlined>Trajetória</SBd>
      <h2 id="tl-title" className="h1">Por onde eu já passei</h2>
      <p className="lead">Do design para redes sociais ao atendimento e à tecnologia. Cada experiência me ensinou a olhar para as pessoas antes da tela.</p>
    </div>
    <ol className="tl">
      <span className="tl-progress" aria-hidden="true"></span>
      {JOBS.map(([d,r,c,now,ic,desc],i)=><li key={r} className={i===0?'tl-featured':undefined}>
        <span className="dot" style={{background:dots[i]}} aria-hidden="true"><SI name={ic} size={20} color={i===JOBS.length-1?'var(--cream)':'var(--obsidian)'}/></span>
        <div className="tl-card" data-reveal="">
          <div className="tl-meta"><SBd tone="white" outlined>{d}</SBd>{now&&<SBd tone="lime" outlined>Atual</SBd>}</div>
          <h3 className="h3">{r}</h3>
          <span className="tl-co">{c}</span>
          <p className="tl-desc">{desc}</p>
        </div>
      </li>)}
    </ol>
  </section>;
}
function Education(){
  return <section id="formacao" className="wrap section" style={{paddingTop:0}} aria-labelledby="edu-title">
    <div className="sec-head" data-reveal="">
      <SBd tone="lavender" outlined>Formação</SBd>
      <h2 id="edu-title" className="h1">Faculdades e cursos</h2>
    </div>
    <div className="edu" data-stagger="">
      <article className="edu-card c-lav"><span className="ico"><SI name="code-xml" size={22}/></span><div className="txt"><SBd tone="white" outlined>2025 – 2027</SBd><h3 className="h3">Análise e Desenvolvimento de Sistemas</h3><span>FIAP</span></div></article>
      <article className="edu-card c-lime"><span className="ico"><SI name="database" size={22}/></span><div className="txt"><SBd tone="white" outlined>Em andamento</SBd><h3 className="h3">Banco de Dados</h3><span>PUC Minas</span></div></article>
    </div>
    <h3 className="sub-h" data-reveal="">Cursos e certificados</h3>
    <ul className="certs" data-stagger="">
      {CERTS.map(([n,org,year,code,url])=><li key={n}><Cert n={n} org={org} year={year} code={code} url={url}/></li>)}
    </ul>
  </section>;
}
function Tools(){
  return <section className="wrap section" style={{paddingTop:0}} aria-labelledby="tools-title">
    <div className="sec-head" data-reveal="">
      <SBd tone="lime" outlined>Ferramentas</SBd>
      <h2 id="tools-title" className="h1">Com o que eu trabalho</h2>
    </div>
    <div className="tools" data-stagger="">
      {TOOLS.map(([t,c,ic,list])=><article key={t} className={"tool-card "+c} style={c==='c-white'?{background:'var(--white)',border:'var(--border-ink)'}:null}>
        <div className="hd"><i><SI name={ic} size={20}/></i><h3 className="h3">{t}</h3></div>
        <ul>{list.map(n=><li key={n}><ST tone={c==='c-cherry'||c==='c-white'?'lime':'white'}>{n}</ST></li>)}</ul>
      </article>)}
    </div>
  </section>;
}
function Languages(){
  const ref=React.useRef(null);
  React.useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){el.classList.add('in');io.disconnect();}}),{threshold:.4});io.observe(el);return()=>io.disconnect();},[]);
  return <section className="wrap section" style={{paddingTop:0}} aria-labelledby="lang-title">
    <div className="sec-head" data-reveal="">
      <SBd tone="lime" outlined>Idiomas</SBd>
      <h2 id="lang-title" className="h1">Em quais línguas eu converso</h2>
    </div>
    <ul className="langs" ref={ref}>
      {LANGS.map(([l,lv,p,col])=><li key={l} className="lang">
        <div className="lang-top"><h3 className="h3">{l}</h3><SBd tone="white" outlined>{lv}</SBd></div>
        <div className="lang-track" role="progressbar" aria-label={l+': '+lv} aria-valuenow={p} aria-valuemin="0" aria-valuemax="100"><span className="lang-fill" style={{'--p':p+'%',background:col}}></span></div>
      </li>)}
    </ul>
  </section>;
}
function Hobbies(){
  return <section className="wrap section" style={{paddingTop:0}} aria-labelledby="hob-title">
    <div className="sec-head" data-reveal="">
      <SBd tone="lavender" outlined>Fora das telas</SBd>
      <h2 id="hob-title" className="h1">Um pouco além do Figma</h2>
    </div>
    <ul className="hob" data-stagger="">
      {HOBBIES.map(([ic,t,d,c,r])=><li key={t} className={"hob-card "+c} style={{transform:`rotate(${r}deg)`}}>
        <span className="ico"><SI name={ic} size={22}/></span>
        <h3 className="h3">{t}</h3><p>{d}</p>
      </li>)}
    </ul>
  </section>;
}
function AboutCTA(){
  return <section className="wrap" aria-labelledby="abcta-title">
    <div className="block ab-cta" data-reveal="">
      <h2 id="abcta-title" className="h1">Quer ver o que eu já construí?</h2>
      <div className="btns">
        <SB variant="secondary" onClick={()=>goTo('projetos')}>Ver projetos</SB>
        <SB variant="outline" onClick={window.downloadCV} iconLeft={<SI name="download" size={18}/>}>Baixar CV</SB>
        <SB variant="primary" onClick={e=>window.copyEmail(e)}>Copiar meu e-mail</SB>
      </div>
    </div>
  </section>;
}
function SobreApp(){
  React.useLayoutEffect(()=>{
    const gsap=window.gsap;if(!gsap)return;gsap.registerPlugin(window.ScrollTrigger);
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const ease='power3.out';
      gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{opacity:0,y:28,duration:.6,ease,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
      gsap.utils.toArray('[data-stagger]').forEach(g=>gsap.from(g.children,{opacity:0,y:28,duration:.6,ease,stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:g,start:'top 88%',once:true}}));
      const tl=document.querySelector('.tl');
      if(tl){tl.classList.add('tl-anim');
        gsap.fromTo('.tl-progress',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:tl,start:'top 65%',end:'bottom 65%',scrub:.6}});
        tl.querySelectorAll('li').forEach(li=>window.ScrollTrigger.create({trigger:li,start:'top 65%',onEnter:()=>li.classList.add('reached'),onLeaveBack:()=>li.classList.remove('reached')}));}
      gsap.utils.toArray('[data-spin]').forEach(el=>gsap.to(el,{rotation:360,duration:20,ease:'none',repeat:-1}));
    });
    document.fonts&&document.fonts.ready.then(()=>window.ScrollTrigger.refresh());
    return()=>{mm.revert();const t=document.querySelector('.tl');t&&t.classList.remove('tl-anim');};
  },[]);
  return <>
    <a href="#main" className="sr-only">Pular para o conteúdo</a>
    <Header active="Sobre" onCta={()=>goTo('contato')}/>
    <main id="main">
      <AboutHero/><AboutStats/><Timeline/><Education/><Tools/><Languages/><Hobbies/><AboutCTA/>
    </main>
    <Footer/>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<SobreApp/>);
