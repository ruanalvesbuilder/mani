import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { LocalRede, mapaUrl } from './rede-domain';
import { s } from './ui';
import { useMapaEstado } from './useMapaEstado';
import { MapaAviso } from './MapaAviso';
export function MapaLocal({local}:{local:LocalRede}) {
  return <MapaNativo key={local.id} local={local}/>;
}
function MapaNativo({local}:{local:LocalRede}){
  const mapa=useMapaEstado();
  return <View style={s.grupo}>{mapa.estado!=='erro'&&<View style={{height:330,borderRadius:16,overflow:'hidden'}}><WebView key={mapa.tentativa} source={{uri:mapaUrl(local)}} originWhitelist={['https://*']} onLoad={mapa.carregou} onError={mapa.falhou} onHttpError={mapa.falhou}/></View>}<MapaAviso local={local} estado={mapa.estado} repetir={mapa.repetir}/></View>;
}
