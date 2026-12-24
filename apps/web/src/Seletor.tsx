import React from 'react';
import {View} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useMani} from './context';
import {Texto} from './ui';
export type OpcaoSeletor={valor:string;nome:string};
export function Seletor({label,valor,opcoes,mudar}:{label:string;valor:string;opcoes:OpcaoSeletor[];mudar:(v:string)=>void;curto?:boolean}){
 const {cores,escalaTexto}=useMani();
 return <View style={{gap:8}}><Texto tipo="label">{label}</Texto><Picker accessibilityLabel={label} selectedValue={valor} onValueChange={v=>mudar(String(v))} style={{color:cores.texto,backgroundColor:cores.superficie,minHeight:56*escalaTexto,fontFamily:'ManiTexto'}}>{opcoes.map(o=><Picker.Item key={o.valor} label={o.nome} value={o.valor}/>)}</Picker></View>;
}
