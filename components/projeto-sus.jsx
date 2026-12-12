function ProjetoSUSApp(){
  React.useLayoutEffect(()=>{window.scrollTo(0,0);},[]);
  return <>
    <a href="#main" className="sr-only">Pular para o conteúdo</a>
    <Header active="Projetos" onCta={()=>goTo('contato')}/>
    <main id="main" className="wrap cs-page">
      <nav className="cs-crumbs" aria-label="Navegação">
        <a href="index.html#projetos" className="cs-back"><span aria-hidden="true">←</span> Voltar para projetos</a>
        <span className="cs-crumb-sep" aria-hidden="true">/</span><span aria-current="page">SUS Digital</span>
      </nav>
      <CaseSUSBody onContact={()=>goTo('contato')}/>
    </main>
    <Footer/>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<ProjetoSUSApp/>);
