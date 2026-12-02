import React from 'react';
import { Platform,Switch,View } from 'react-native';
import { useMani } from './context';
import { Texto,s } from './ui';

export function AjustesLeitura(){
  const {cores,leitura,leituraPronta,alterarLeitura}=useMani();
  return <View style={s.grupo}><Texto tipo="heading">Para ler melhor</Texto>
    {[
      {chave:'letraGrande' as const,titulo:'Letra grande',detalhe:'Textos e campos 25% maiores.'},
      {chave:'altoContraste' as const,titulo:'Mais contraste',detalhe:'Textos e contornos mais marcados.'},
    ].map(p=><View key={p.chave} style={{flexDirection:'row',alignItems:'center',gap:16,minHeight:64,paddingVertical:8}}>
      <View style={{flex:1,gap:4}}><Texto tipo="label">{p.titulo}</Texto><Texto tipo="small" cor={cores.secundario}>{p.detalhe}</Texto></View>
      <Switch nativeID={`preferencia-${p.chave}`} accessibilityLabel={p.titulo} value={leitura[p.chave]} aria-checked={leitura[p.chave]} disabled={!leituraPronta} onValueChange={valor=>alterarLeitura(p.chave,valor)} trackColor={{false:cores.secundario,true:cores.primario}} thumbColor={cores.superficie} {...(Platform.OS==='web'?{activeThumbColor:cores.superficie}:{})} ios_backgroundColor={cores.secundario} hitSlop={8} style={{width:64,height:32}}/>
    </View>)}
    <Texto tipo="small" cor={cores.secundario}>Preferências só neste dispositivo. O tamanho de texto do sistema continua valendo.</Texto>
  </View>;
}
