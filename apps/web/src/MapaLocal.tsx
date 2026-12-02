import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { LocalRede, mapaUrl } from './rede-domain';
import { Texto, s } from './ui';
export function MapaLocal({local}:{local:LocalRede}) {
  return <View style={s.grupo}><View style={{height:330,borderRadius:16,overflow:'hidden'}}><WebView source={{uri:mapaUrl(local)}} originWhitelist={['https://*']} /></View><Texto tipo="small">Mapa online com ponto cadastral ou busca por endereço. Confirme o destino; o mapa utiliza um provedor externo.</Texto></View>;
}
