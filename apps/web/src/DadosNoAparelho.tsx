import React,{useState} from 'react';
import {View} from 'react-native';
import {Botao,Texto,s} from './ui';
import {SeletorUF} from './RedeScreens';
import {OfflineUF} from './OfflineUF';
export function DadosNoAparelho(){
 const [aberto,setAberto]=useState(false),[uf,setUF]=useState('MT');
 return <View style={s.grupo}><Botao titulo="Gerenciar dados neste aparelho" tonal expandido={aberto} icone="settings-outline" onPress={()=>setAberto(v=>!v)}/>{aberto&&<View style={s.grupo}><Texto tipo="small">Escolha o estado para conferir a cópia disponível neste aparelho. Isso não publica uma nova base do governo.</Texto><SeletorUF uf={uf} mudar={setUF}/><OfflineUF key={uf} uf={uf} recarregar={()=>{}}/></View>}</View>;
}
