const {Button:CB,Icon:CI,Badge:CBd,Tag:CT}=window.RebecaDesignSystem_a9aad4;
const SUS_URL='https://sus-digital.sus-digital-app.workers.dev';
const SUS_PITCH='https://youtu.be/2wYQfCkivYM';

const SUS_PROBLEMS=[
  ['footprints','Filas e deslocamentos','Ir até o posto só para agendar exames, retirar laudos impressos ou checar o tempo de espera.'],
  ['file-text','Documentos em papel','Cartão SUS, receitas e resultados de exames em papel, que se perdem.'],
  ['users','Primeiro atendimento sobrecarregado','A triagem presencial consome o tempo das equipes com coleta básica de histórico e sintomas.'],
  ['pill','Automedicação','Muita gente toma remédio por conta própria, sem saber a finalidade, as interações ou as contraindicações.'],
  ['accessibility','Barreiras de acessibilidade','Idosos, pessoas com baixa alfabetização ou deficiência visual dependem de outras pessoas para relatar queixas básicas.'],
  ['map-pin-off','Pouca informação sobre as unidades','Não saber qual unidade está aberta, perto e com menos movimento.'],
];
const SUS_FEATURES=[
  ['Fila ao vivo','Acompanhe sua senha e saiba quando é a sua vez.'],
  ['Cartão SUS em QR Code','Mostre na recepção de qualquer unidade do SUS.'],
  ['Agenda','Consultas e exames, com preparo e remarcação.'],
  ['Minha saúde','Receitas digitais, atestados, resultados e ficha de emergência.'],
  ['Remédios','Doses do dia e pedidos na Farmácia da UBS e na Farmácia Popular.'],
  ['Prevenção','Rotinas, orientações e cartilhas do Ministério da Saúde.'],
  ['Vacinas','Carteira de vacinação e agendamento em um toque.'],
  ['Mapa e Tira-dúvidas','Unidades perto de você e um assistente de IA em linguagem simples.'],
];
const SUS_AI=[
  ['mic','Triagem por voz','Pré-consulta inteligente','O paciente conta o que sente por áudio ou texto. A IA extrai sintomas, duração e intensidade e devolve uma ficha clínica organizada, que entra na fila da UBS para a equipe revisar antes da consulta.','Não dá diagnóstico: o profissional valida a ficha, e sintomas graves geram alerta de urgência.'],
  ['scan-line','Identificador de medicamentos','Foto da embalagem, cartela ou bula','A IA reconhece o remédio pela foto, confere na base oficial da Anvisa e explica nome, dosagem e uso em linguagem simples, com alerta contra a automedicação.','Com baixa confiança, pede uma nova foto e sempre recomenda validar com um profissional.'],
];
const SUS_SCREENS=[['m-inicio','Início com fila ao vivo'],['m-cartao','Cartão SUS em QR Code'],['m-remedios','Remédios do dia'],['m-vacinas','Vacinas'],['m-mapa','Mapa de unidades'],['m-tira-duvidas','Tira-dúvidas com IA']];
const SUS_ARCH=[
  ['Hospedagem','Containers serverless isolam o processamento de IA e só cobram pelo uso, sem gasto com a ociosidade das UBS.'],
  ['Banco de dados','PostgreSQL para dados clínicos e agendamentos, com Redis em memória cuidando das filas em tempo real.'],
  ['Arquivos','Object Storage para laudos e fotos, com links temporários e exclusão automática depois do processamento.'],
  ['Disponibilidade','Multi-AZ com failover automático: se um datacenter cai, o atendimento continua.'],
  ['Escalabilidade','Auto Scaling para os picos, como a abertura das agendas às 7h ou surtos epidemiológicos.'],
];
const SUS_METHOD=[
  ['Descoberta','Análise do problema com dados públicos e documentos do Ministério da Saúde.'],
  ['Back-end','Estudo da arquitetura em nuvem, API, integrações com gov.br, RNDS e IA.'],
  ['Design system','Cores, tipografia e componentes próprios do SUS Digital.'],
  ['Protótipo','Protótipo navegável de alta fidelidade, refinado em várias iterações.'],
  ['Validação','Protótipo publicado na web, pronto para testes de usabilidade.'],
];
const SUS_IMPACT=[
  ['Menos gargalos nas UBS','Menos filas físicas que existem só para laudos e agendamentos.'],
  ['Mais tempo com o paciente','Com a ficha pronta no prontuário, o profissional foca no diagnóstico e no acolhimento.'],
  ['Letramento em saúde','Informação segura sobre os remédios de casa no lugar do consumo aleatório.'],
  ['Desenho universal','Uma interface que serve de quem tem domínio digital a quem depende só de áudio.'],
];
const SUS_TEAM=[['Elise Oliveira','https://www.linkedin.com/in/euelise/'],['Rebeca Ayres','https://www.linkedin.com/in/rebeca-ayres/'],['Lais Sallas','https://www.linkedin.com/in/lais-sallas-leal-dos-santos/'],['Gabrielli Martineli','https://www.linkedin.com/in/gabriellimartinelli/']];

function PhoneProto(){
  const [loaded,setLoaded]=React.useState(false);
  return <figure className="phone-wrap" aria-label="Protótipo navegável do SUS Digital">
    <div className="phone">
      <span className="phone-btn b1" aria-hidden="true"></span><span className="phone-btn b2" aria-hidden="true"></span><span className="phone-btn b3" aria-hidden="true"></span>
      <div className="phone-screen">
        {!loaded&&<div className="phone-loading"><img src="assets/sus/logo.png" alt=""/><span>Carregando protótipo…</span></div>}
        <iframe src={SUS_URL} title="Protótipo SUS Digital" loading="lazy" onLoad={()=>setLoaded(true)} allow="geolocation; microphone; camera"></iframe>
      </div>
    </div>
    <figcaption><CI name="mouse-pointer-click" size={16}/>Role e clique: é o protótipo de verdade</figcaption>
  </figure>;
}

function CaseSection({n,title,children,id}){
  return <section className="cs-sec" aria-labelledby={id}>
    <div className="cs-sec-h"><span className="cs-num">{n}</span><h3 id={id} className="h2">{title}</h3></div>
    {children}
  </section>;
}

const SUS_IMGS=[...SUS_SCREENS.map(([f,l])=>({src:`assets/sus/${f}.png`,alt:l})),{src:'assets/sus/arquitetura.png',alt:'Diagrama da arquitetura do SUS Digital',wide:true}];
function Lightbox({idx,setIdx}){
  const open=idx!==null;const img=open?SUS_IMGS[idx]:null;
  const close=()=>setIdx(null);
  const go=d=>setIdx(i=>(i+d+SUS_IMGS.length)%SUS_IMGS.length);
  React.useEffect(()=>{if(!open)return;const prev=document.body.style.overflow;document.body.style.overflow='hidden';
    const k=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);};
    window.addEventListener('keydown',k);return()=>{document.body.style.overflow=prev;window.removeEventListener('keydown',k);};},[open]);
  if(!open)return null;
  return ReactDOM.createPortal(<div className="lb" role="dialog" aria-modal="true" aria-label={img.alt} onMouseDown={e=>{if(e.target===e.currentTarget)close();}}>
    <button className="lb-btn lb-close" onClick={close} aria-label="Fechar"><CI name="x" size={22}/></button>
    <button className="lb-btn lb-prev" onClick={()=>go(-1)} aria-label="Imagem anterior"><CI name="chevron-left" size={24}/></button>
    <figure className={"lb-fig"+(img.wide?' wide':'')} key={img.src}><img src={img.src} alt={img.alt}/><figcaption>{img.alt}<span className="lb-count">{`${idx+1} de ${SUS_IMGS.length}`}</span></figcaption></figure>
    <button className="lb-btn lb-next" onClick={()=>go(1)} aria-label="Próxima imagem"><CI name="chevron-right" size={24}/></button>
  </div>,document.body);
}
function CaseSUSBody({onContact}){
  const [lb,setLb]=React.useState(null);
  return <>
    <Lightbox idx={lb} setIdx={setLb}/>
      <div className="cs-grid">
        <div className="cs-main">
          <header className="cs-hero">
            <div className="cs-logo"><img src="assets/sus/logo.png" alt="SUS Digital"/></div>
            <div className="cs-badges"><CBd tone="lime" outlined>Global Solution · FIAP</CBd><CBd tone="white" outlined>Novembro 2026</CBd><CBd tone="lavender" outlined>ODS 3 · Saúde e bem-estar</CBd></div>
            <h2 id="cs-title" className="cs-title">Sua saúde, na <span className="marker">palma da mão.</span></h2>
            <p className="lead">Um app que reúne o que hoje depende de papel, fila e incerteza no SUS: cartão, consultas, exames, remédios, vacinas e as unidades perto de você, tudo no celular de quem usa o sistema.</p>
            <div className="cs-ctas">
              <CB variant="primary" onClick={()=>window.open(SUS_URL,'_blank','noopener')} iconRight={<CI name="arrow-up-right" size={18}/>}>Abrir protótipo</CB>
              <CB variant="outline" onClick={()=>window.open(SUS_PITCH,'_blank','noopener')} iconLeft={<CI name="play" size={18}/>}>Ver o pitch</CB>
            </div>
            <ul className="cs-facts">
              {[['25','telas'],['8','funcionalidades'],['2','recursos com IA'],['4','pessoas no time']].map(([n,l])=><li key={l}><strong className="cs-fact-n" style={{display:'block',fontFamily:"'Plus Jakarta Sans','Outfit',sans-serif",fontWeight:800,fontSize:44,lineHeight:1,letterSpacing:'-0.04em'}}>{n}</strong><span className="cs-fact-l" style={{display:'block',fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:15,lineHeight:1.3}}>{l}</span></li>)}
            </ul>
          </header>

          <div className="cs-phone-mobile"><PhoneProto/></div>

          <CaseSection n="01" title="O desafio" id="cs-desafio">
            <p>A Global Solution é o projeto anual da FIAP: cada time escolhe um problema real e desenvolve uma solução tecnológica para ele. O desafio deste ano foi criar uma <b>CitizenTech</b>, uma tecnologia centrada no cidadão, simples, segura, inclusiva e acessível, que funcione mesmo longe das condições ideais de infraestrutura e conectividade.</p>
            <blockquote className="cs-quote">“O mais importante não é a complexidade da tecnologia utilizada, mas a profundidade com que você entende o problema.”<cite>Briefing da Global Solution, FIAP</cite></blockquote>
            <p>Escolhemos a saúde pública: o SUS atende milhões de pessoas, mas boa parte do cuidado ainda acontece no balcão.</p>
          </CaseSection>

          <CaseSection n="02" title="O problema" id="cs-problema">
            <p className="cs-sub">Cuidar da saúde no SUS ainda depende de papel, fila e incerteza.</p>
            <ul className="cs-cards">{SUS_PROBLEMS.map(([ic,t,d])=><li key={t}><span className="cs-ico"><CI name={ic} size={20}/></span><b>{t}</b><span>{d}</span></li>)}</ul>
          </CaseSection>

          <CaseSection n="03" title="A solução" id="cs-solucao">
            <p>Uma plataforma móvel para descentralizar e desburocratizar o acesso à saúde primária, ligando pacientes e serviços públicos em um só lugar. Entrada com gov.br, 25 telas e instalável no celular como um app.</p>
            <ol className="cs-feats">{SUS_FEATURES.map(([t,d],i)=><li key={t}><span>{String(i+1).padStart(2,'0')}</span><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
          </CaseSection>

          <CaseSection n="04" title="IA a favor de quem usa" id="cs-ia">
            <div className="cs-ai">{SUS_AI.map(([ic,t,s,d,c],i)=><article key={t} className={i?'c-lime':'c-lav'}>
              <div className="cs-ai-h"><span className="cs-ico"><CI name={ic} size={20}/></span><div><b>{t}</b><small>{s}</small></div></div>
              <p>{d}</p><p className="cs-care"><CI name="shield-check" size={16}/>{c}</p>
            </article>)}</div>
            <p className="cs-note"><CI name="lock" size={16}/>Dados protegidos pela LGPD: consentimento, dados mínimos, criptografia e hospedagem no Brasil. As fotos não ficam armazenadas.</p>
          </CaseSection>

          <CaseSection n="05" title="Algumas telas" id="cs-telas">
            <div className="cs-shots" tabIndex="0" aria-label="Galeria de telas, role para o lado">{SUS_SCREENS.map(([f,l],i)=><figure key={f}><button className="zoomable" onClick={()=>setLb(i)} aria-label={'Ampliar: '+l}><img src={`assets/sus/${f}.png`} alt={l} loading="lazy"/><span className="zoom-ic" aria-hidden="true"><CI name="maximize-2" size={16}/></span></button><figcaption>{l}</figcaption></figure>)}</div>
          </CaseSection>

          <CaseSection n="06" title="Arquitetura e cloud" id="cs-arq">
            <p>Um PWA instalável, uma API central e serviços em nuvem escaláveis, com segurança e privacidade desde o desenho.</p>
            <button className="cs-diagram zoomable" onClick={()=>setLb(SUS_IMGS.length-1)} aria-label="Ampliar diagrama da arquitetura"><img src="assets/sus/arquitetura.png" alt="Diagrama da arquitetura do SUS Digital" loading="lazy"/><span className="zoom-ic" aria-hidden="true"><CI name="maximize-2" size={16}/></span></button>
            <ul className="cs-list">{SUS_ARCH.map(([t,d])=><li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          </CaseSection>

          <CaseSection n="07" title="DevOps e testes" id="cs-devops">
            <div className="cs-pipe">{['Código','Build','Testes','Deploy','Monitoramento'].map((s,i,a)=><React.Fragment key={s}><span>{s}</span>{i<a.length-1&&<CI name="arrow-right" size={16}/>}</React.Fragment>)}</div>
            <p>GitHub com CI/CD: a cada push, o build roda os testes e publica em homologação. A produção só recebe código aprovado na branch principal.</p>
            <div className="case-tags">{['Testes unitários','Testes de integração','Usabilidade com idosos','Acessibilidade (WCAG)','Pull request obrigatório','GitFlow'].map(t=><CT key={t} tone="white">{t}</CT>)}</div>
          </CaseSection>

          <CaseSection n="08" title="Como construímos" id="cs-metodo">
            <ol className="cs-steps">{SUS_METHOD.map(([t,d],i)=><li key={t}><span className="cs-num sm">{i+1}</span><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
            <p className="cs-sub">Sprints semanais, com planejamento, entregas incrementais e revisão ao fim de cada ciclo. Design no Figma e código no GitHub.</p>
          </CaseSection>

          <CaseSection n="09" title="Impactos esperados" id="cs-impacto">
            <ul className="cs-cards two">{SUS_IMPACT.map(([t,d])=><li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          </CaseSection>

          <footer className="cs-foot">
            <div><span className="cs-foot-l">Time</span><ul>{SUS_TEAM.map(([n,u])=><li key={n}><a className="cs-member" href={u} target="_blank" rel="noopener noreferrer" aria-label={n+' no LinkedIn'}><CBd tone={n==='Rebeca Ayres'?'lime':'white'} outlined><CI name="linkedin" size={13}/>{n}</CBd></a></li>)}</ul></div>
            <div className="cs-ctas">
              <CB variant="outline" onClick={()=>window.open(SUS_URL,'_blank','noopener')} iconRight={<CI name="arrow-up-right" size={18}/>}>Abrir protótipo</CB>
              <CB variant="primary" onClick={onContact} iconLeft={<CI name="message-circle" size={18}/>}>Quer falar mais comigo?</CB>
            </div>
          </footer>
        </div>
        <aside className="cs-side"><PhoneProto/></aside>
      </div>
  </>;
}
Object.assign(window,{CaseSUSBody});
