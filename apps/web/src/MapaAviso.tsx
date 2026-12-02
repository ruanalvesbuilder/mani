import React from 'react';
import { View } from 'react-native';
import { LocalRede } from './rede-domain';
import { EstadoMapa } from './useMapaEstado';
import { useMani } from './context';
import { Botao,Texto,s } from './ui';

export function MapaAviso({local,estado,repetir}:{local:LocalRede;estado:EstadoMapa;repetir:()=>void}){
  const {cores}=useMani();
  const mensagem=estado==='offline'?'O navegador informa falta de conexão. Use o endereço da ficha; o mapa incorporado precisa de internet.':estado==='erro'?'Não conseguimos abrir o mapa incorporado. O endereço da ficha continua disponível.':estado==='demorado'?'Ainda não recebemos o carregamento do mapa. Você pode continuar pelo endereço da ficha ou tentar novamente.':estado==='carregando'?'Aguardando o conteúdo do mapa externo…':'Se o mapa não aparecer, tente novamente ou continue pelo endereço da ficha.';
  return <View style={s.grupo}><Texto tipo="small" cor={cores.secundario}>{mensagem}</Texto>
    <Botao titulo="Tentar carregar mapa novamente" tonal icone="reload-outline" onPress={repetir}/>
    <Texto tipo="small" cor={cores.secundario}>{local.latitude===null||local.longitude===null?'Busca pelo endereço: confirme o ponto exibido. Não há coordenada cadastral disponível neste registro.':'Ponto cadastral CNES · mapa OpenStreetMap. Confirme o destino antes de seguir.'} Conteúdo externo; o carregamento não confirma atendimento ou estoque.</Texto>
  </View>;
}
