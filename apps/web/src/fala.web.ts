export type EventosFala={fim:()=>void;falha:()=>void};
let atual=0;
export const suportaFala=()=>typeof window!=='undefined'&&!!window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==='function';
export function iniciarFala(texto:string,eventos:EventosFala){
  if(!suportaFala())throw new Error('Voz indisponível.');
  const id=++atual,sintese=window.speechSynthesis;
  sintese.cancel();
  const fala=new SpeechSynthesisUtterance(texto);
  fala.lang='pt-BR';fala.rate=1;
  const vozes=sintese.getVoices().filter(v=>v.lang.toLowerCase().startsWith('pt'));
  const voz=vozes.find(v=>v.localService&&v.lang.toLowerCase()==='pt-br')??vozes.find(v=>v.lang.toLowerCase()==='pt-br')??vozes[0];
  if(voz)fala.voice=voz;
  fala.onend=()=>{if(id===atual)eventos.fim();};
  fala.onerror=()=>{if(id===atual)eventos.falha();};
  sintese.speak(fala);
  return ()=>{if(id===atual){atual++;sintese.cancel();}};
}
