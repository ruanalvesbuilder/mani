import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Image, Platform, Text, View } from 'react-native';
import { useMani } from './context';

export function Marca({ escuro,escala=1 }: { escuro: boolean;escala?:number }) {
  return <Image accessibilityLabel="Mani" source={escuro ? require('../assets/brand/marca/fundo-escuro/mani.png') : require('../assets/brand/marca/fundo-claro/mani.png')} style={{ width: 184*escala, height: 66*escala }} resizeMode="contain" />;
}
export function AssinaturaMarca({escuro}:{escuro:boolean}) {
  const {escalaTexto,cores}=useMani();
  return <View style={{alignItems:'flex-start',gap:4}}><Marca escuro={escuro} escala={escalaTexto}/><Text style={{fontFamily:'ManiTexto',fontSize:14*escalaTexto,lineHeight:20*escalaTexto,color:cores.secundario}}>Cuidado que cria raízes.</Text></View>;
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
