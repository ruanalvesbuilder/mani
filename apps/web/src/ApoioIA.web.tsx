import React,{useEffect,useState} from 'react';
import {View} from 'react-native';
import {Botao,Texto,s} from './ui';
import {useMani} from './context';
let disponibilidade:Promise<boolean>|undefined;
export function ApoioIA({mensagem,urgente}:{mensagem:string;urgente?:boolean}){
 const {cores}=useMani();const [disponivel,setDisponivel]=useState(false),[ocupado,setOcupado]=useState(false),[texto,setTexto]=useState('');
 useEffect(()=>{if(urgente)return;let ativo=true;disponibilidade??=fetch('/api/mani/status',{cache:'no-store',signal:AbortSignal.timeout(3000)}).then(async r=>r.ok&&(await r.json()).disponivel===true).catch(()=>false);disponibilidade.then(v=>{if(ativo)setDisponivel(v);});return()=>{ativo=false;};},[urgente]);
 if(urgente||!disponivel)return null;
 const explicar=async()=>{setOcupado(true);setTexto('');try{const r=await fetch('/api/mani/conversar',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(50000),body:JSON.stringify({mensagem})});const d=await r.json();setTexto(r.ok&&typeof d.texto==='string'?d.texto:'O guia acima continua valendo. Não consegui complementar com IA agora.');}catch{setTexto('O guia acima continua valendo. Não consegui complementar com IA agora.');}finally{setOcupado(false);}};
 return <View style={s.grupo}><Texto tipo="small" cor={cores.secundario}>IA opcional no servidor: ao pedir uma explicação, somente esta mensagem será enviada. Não envie dados pessoais. O guia e os botões acima continuam sendo a referência.</Texto><Botao titulo={ocupado?'Preparando explicação…':'Explicar com IA'} tonal icone="chatbubble-outline" disabled={ocupado||mensagem.length>600} onPress={explicar}/>{!!texto&&<View accessibilityLiveRegion="polite"><Texto tipo="label">Explicação complementar com IA</Texto><Texto>{texto}</Texto><Texto tipo="small" cor={cores.secundario}>Pode conter erros. Confira as fichas e fontes; não é orientação clínica.</Texto></View>}</View>;
}
