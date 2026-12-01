import React from 'react';
import { Image } from 'react-native';

export function Mascote({ tamanho = 140 }: { tamanho?: number }) {
  return <Image source={require('../assets/brand/mascote/mani-colheita.png')} accessibilityLabel="Mani segurando uma folha de mandioca, com um cesto de raízes" style={{ width: tamanho, height: tamanho }} resizeMode="contain" />;
}
