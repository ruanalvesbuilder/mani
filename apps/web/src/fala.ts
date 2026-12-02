import * as Speech from 'expo-speech';

export type EventosFala={fim:()=>void;falha:()=>void};
let atual=0;
export const suportaFala=()=>true;
export function iniciarFala(texto:string,eventos:EventosFala){
  const id=++atual;
  void Speech.stop().then(()=>{
    if(id!==atual)return;
    if(texto.length>Speech.maxSpeechInputLength)throw new Error('Ficha excede limite de voz do aparelho.');
    Speech.speak(texto,{language:'pt-BR',rate:1,onDone:()=>{if(id===atual)eventos.fim();},onStopped:()=>{if(id===atual)eventos.fim();},onError:()=>{if(id===atual)eventos.falha();}});
  }).catch(()=>{if(id===atual)eventos.falha();});
  return ()=>{if(id===atual){atual++;void Speech.stop().catch(()=>{});}};
}
