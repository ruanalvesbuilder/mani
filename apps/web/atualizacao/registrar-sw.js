/* Checagem explícita por dia enquanto a página está aberta e conectada.
   O navegador também pode verificar workers por iniciativa própria. */
(() => {
  const CHAVE='mani.verificacao-versao',DIA=86400000;
  let registro,ocupado,preparando,ultima=0,nova=false;
  try{const valor=Number(localStorage.getItem(CHAVE));if(Number.isFinite(valor)&&valor>0&&valor<=Date.now())ultima=valor;}catch{}
  const publicar=(estado)=>{
    window.maniVersao={estado,verificadoEm:ultima||null};
    window.dispatchEvent(new CustomEvent('mani:versao',{detail:window.maniVersao}));
  };
  if(!('serviceWorker' in navigator)){publicar('indisponivel');return;}
  let controlado=Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(controlado){nova=true;publicar('nova');}
    controlado=true;
  });
  const aguardar=(worker)=>new Promise((resolve,reject)=>{
    const fim=(erro)=>{clearTimeout(timer);worker.removeEventListener('statechange',mudar);erro?reject(erro):resolve();};
    const mudar=()=>{if(worker.state==='activated')fim();else if(worker.state==='redundant')fim(new Error('Instalação não concluída.'));};
    const timer=setTimeout(()=>fim(new Error('A atualização demorou além do esperado.')),30000);
    worker.addEventListener('statechange',mudar);mudar();
  });
  const verificar=(manual=false)=>{
    if(!registro){if(manual)publicar('indisponivel');return;}
    if(navigator.onLine===false){if(manual)publicar('sem-rede');return;}
    if(ultima>Date.now())ultima=0;
    if(!manual&&(document.visibilityState==='hidden'||Date.now()-ultima<DIA))return;
    if(ocupado)return ocupado;
    publicar('verificando');
    ocupado=(async()=>{
      try{
        const inicial=registro.installing;if(inicial)await aguardar(inicial);
        await registro.update();
        const instalando=registro.installing;if(instalando)await aguardar(instalando);
        ultima=Date.now();try{localStorage.setItem(CHAVE,String(ultima));}catch{}
        publicar(nova?'nova':'atual');
      }catch{publicar(nova?'nova':'falha');}
    })().finally(()=>{ocupado=null;});
    return ocupado;
  };
  const preparar=()=>{
    if(preparando)return preparando;
    preparando=(async()=>{
      try{registro=await navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'});}
      catch{try{registro=await navigator.serviceWorker.getRegistration('/');}catch{}}
      if(!registro){publicar(navigator.onLine===false?'sem-rede':'indisponivel');return;}
      publicar('pronto');await verificar();
    })().finally(()=>{preparando=null;});
    return preparando;
  };
  window.addEventListener('mani:verificar-versao',()=>{
    if(registro)void verificar(true);else void preparar().then(()=>{if(registro)void verificar(true);});
  });
  window.addEventListener('mani:reabrir-versao',()=>{if(nova)location.reload();});
  window.addEventListener('online',()=>{if(registro)void verificar();else void preparar();});
  document.addEventListener('visibilitychange',()=>verificar());
  setInterval(()=>verificar(),15*60*1000);
  void preparar();
})();
