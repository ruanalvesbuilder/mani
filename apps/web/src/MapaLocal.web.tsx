import React from 'react';
import { View } from 'react-native';
import { LocalRede, mapaUrl } from './rede-domain';
import { Texto, s } from './ui';
import { useMani } from './context';
export function MapaLocal({ local }: { local: LocalRede }) {
  const {cores}=useMani();
  return <View style={s.grupo}><iframe title={`Mapa de ${local.nome}`} src={mapaUrl(local)} loading="lazy" referrerPolicy="no-referrer" style={{width:'100%',height:330,border:0,borderRadius:16,background:cores.suave}} allowFullScreen /><Texto tipo="small" cor={cores.secundario}>{local.latitude===null?'Mapa por busca do endereço: confirme o ponto exibido. Não há coordenada cadastral cruzada para esta farmácia.':'Ponto cadastral CNES · mapa OpenStreetMap. Confirme o destino antes de seguir.'} O mapa precisa de internet e usa um provedor externo.</Texto></View>;
}
