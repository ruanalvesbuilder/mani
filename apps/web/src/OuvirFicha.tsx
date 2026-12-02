import React, { useCallback,useEffect,useRef,useState } from 'react';
import { AppState,View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { iniciarFala,suportaFala } from './fala';
import { useMani } from './context';
import { Botao,Texto,s } from './ui';

export function OuvirFicha({texto}:{texto:string}){
  const {cores}=useMani();
  const [lendo,setLendo]=useState(false),[erro,setErro]=useState(false);
  const parar=useRef<(()=>void)|undefined>(undefined);
  useEffect(()=>{
    const evento=AppState.addEventListener('change',estado=>{if(estado!=='active'){parar.current?.();parar.current=undefined;setLendo(false);}});
    return()=>evento.remove();
  },[]);
  useFocusEffect(useCallback(()=>()=>{parar.current?.();parar.current=undefined;setLendo(false);},[texto]));
  const alternar=()=>{
    if(lendo){parar.current?.();parar.current=undefined;setLendo(false);return;}
    setErro(false);setLendo(true);
    try{parar.current=iniciarFala(texto,{fim:()=>setLendo(false),falha:()=>{setLendo(false);setErro(true);}});}
    catch{setLendo(false);setErro(true);}
  };
  return <View style={s.grupo}>
    <Botao titulo={lendo?'Parar leitura':'Ouvir ficha'} tonal icone={lendo?'stop-circle-outline':'volume-high-outline'} disabled={!suportaFala()} onPress={alternar}/>
    <Texto tipo="small" cor={cores.secundario}>{!suportaFala()?'A voz do sistema não está disponível neste navegador. O texto continua acessível na tela.':'Resumo da ficha com a voz do sistema, só quando você pedir. Pode precisar de internet. Se usar leitor de tela, escolha a forma de escuta que preferir.'}</Texto>
    {erro&&<Texto tipo="small" cor={cores.secundario}>Não conseguimos iniciar ou continuar a voz. Confira volume e vozes do dispositivo; no iPhone, verifique também o modo silencioso. O texto continua na tela.</Texto>}
  </View>;
}
