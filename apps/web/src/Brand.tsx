import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Image, Platform, Text, View } from 'react-native';

export function Marca({ escuro }: { escuro: boolean }) {
  return <Image accessibilityLabel="Mani" source={escuro ? require('../assets/brand/marca/fundo-escuro/mani.png') : require('../assets/brand/marca/fundo-claro/mani.png')} style={{ width: 184, height: 66 }} resizeMode="contain" />;
}
export function AssinaturaMarca({escuro}:{escuro:boolean}) {
  return <View style={{width:184,alignItems:'flex-start'}}><Marca escuro={escuro}/><Text style={{marginLeft:65,marginTop:-9,fontFamily:'ManiTexto',fontSize:10,lineHeight:15,color:escuro?'#D6C8DD':'#665970'}}>Cuidado que cria raízes.</Text></View>;
}

export function CarregandoMarca({ escuro = false }: { escuro?: boolean }) {
  const [reduzir, setReduzir] = useState(true);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduzir);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduzir);
    return () => sub.remove();
  }, []);
  const estatico = escuro ? require('../assets/brand/loaders/silhueta/fundo-escuro/mani-estatica.png') : require('../assets/brand/loaders/silhueta/fundo-claro/mani-estatica.png');
  const animado = escuro ? require('../assets/brand/loaders/silhueta/fundo-escuro/mani-animada.png') : require('../assets/brand/loaders/silhueta/fundo-claro/mani-animada.png');
  return <View accessibilityLabel="Carregando a Mani" accessibilityRole="progressbar"><Image accessible={false} source={Platform.OS === 'web' && !reduzir ? animado : estatico} style={{ width: 88, height: 88 }} /></View>;
}
