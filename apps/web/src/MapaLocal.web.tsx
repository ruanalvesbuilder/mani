import React, { useEffect,useState } from 'react';
import { View } from 'react-native';
import { LocalRede, mapaUrl } from './rede-domain';
import { s } from './ui';
import { useMani } from './context';
import { useMapaEstado } from './useMapaEstado';
import { MapaAviso } from './MapaAviso';
export function MapaLocal({ local }: { local: LocalRede }) {
  const [online,setOnline]=useState(()=>navigator.onLine!==false);
  useEffect(()=>{
    const atualizar=()=>setOnline(navigator.onLine!==false);
    window.addEventListener('online',atualizar);window.addEventListener('offline',atualizar);
    return()=>{window.removeEventListener('online',atualizar);window.removeEventListener('offline',atualizar);};
  },[]);
  return <MapaWeb key={`${local.id}:${online}`} local={local} online={online}/>;
}
function MapaWeb({local,online}:{local:LocalRede;online:boolean}){
  const {cores}=useMani();
  const mapa=useMapaEstado(online);
  return <View style={s.grupo}>
    {mapa.estado!=='offline'&&mapa.estado!=='erro'&&<iframe key={mapa.tentativa} title={`Mapa de ${local.nome}`} src={mapaUrl(local)} loading="lazy" onLoad={mapa.carregou} onError={mapa.falhou} referrerPolicy="no-referrer" style={{width:'100%',height:330,border:0,borderRadius:16,background:cores.suave}} allowFullScreen/>}
    <MapaAviso local={local} estado={mapa.estado} repetir={mapa.repetir}/>
  </View>;
}
