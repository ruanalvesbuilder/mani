import React from 'react';
import { View } from 'react-native';
import { PacoteRede,redeMetadata } from './rede-domain';
import { Texto,s } from './ui';

export function OfflineUF({uf}:{uf:string;dados?:PacoteRede;recarregar:()=>void}){
  const controle=redeMetadata.estados[uf as keyof typeof redeMetadata.estados];
  if(!controle)return null;
  return <View style={s.grupo}><Texto tipo="heading">Pacote deste aplicativo</Texto><Texto tipo="small">{uf} · {(controle.bytes/1024/1024).toLocaleString('pt-BR',{maximumFractionDigits:2})} MB · versão {controle.sha256.slice(0,12)}. Incluído na versão instalada; mapas precisam de internet. Gestão separada de downloads nativos ainda não está disponível.</Texto></View>;
}
