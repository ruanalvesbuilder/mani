import React from 'react';
import { Pressable,View } from 'react-native';
import { useMani } from './context';
import { Icone,Texto } from './ui';

export function ItemChecklist({texto,marcado,alternar}:{texto:string;marcado:boolean;alternar:()=>void}){
  const {cores}=useMani();
  return <Pressable accessibilityRole="checkbox" accessibilityLabel={texto} accessibilityState={{checked:marcado}} onPress={alternar} style={({pressed})=>({flexDirection:'row',gap:12,alignItems:'flex-start',minHeight:48,paddingVertical:12,paddingHorizontal:12,borderRadius:12,backgroundColor:pressed?cores.suave:'transparent'})}>
    <Icone nome={marcado?'checkbox':'square-outline'} tamanho={24}/><View style={{flex:1}}><Texto>{texto}</Texto></View>
  </Pressable>;
}
