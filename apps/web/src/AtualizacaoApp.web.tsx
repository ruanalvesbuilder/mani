import React,{useEffect,useState} from 'react';
import {Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import {useMani} from './context';
import {Botao,Icone,Texto,s} from './ui';
type Estado='pronto'|'verificando'|'atual'|'nova'|'falha'|'sem-rede'|'indisponivel';
type Situacao={estado:Estado;verificadoEm:number|null};
declare global{interface Window{maniVersao?:Situacao}}
function useVersao(){
 const [versao,setVersao]=useState<Situacao>(()=>window.maniVersao??{estado:'pronto',verificadoEm:null});
 useEffect(()=>{
   const atualizar=()=>{if(window.maniVersao)setVersao({...window.maniVersao});};
   window.addEventListener('mani:versao',atualizar);atualizar();
   return()=>window.removeEventListener('mani:versao',atualizar);
 },[]);
 return versao;
}
export function AvisoNovaVersao(){
 const versao=useVersao(),{cores}=useMani(),{height}=useWindowDimensions();
 const [adiado,setAdiado]=useState(false);
 useEffect(()=>{if(versao.estado!=='nova')setAdiado(false);},[versao.estado]);
 if(versao.estado!=='nova'||adiado)return null;
 return <View accessibilityLiveRegion="polite" style={{margin:8,padding:12,maxHeight:Math.max(80,Math.min(200,height*.35)),borderRadius:14,borderWidth:1,borderColor:cores.linha,backgroundColor:cores.superficie,gap:8}}>
   <View style={{flexDirection:'row',alignItems:'center',gap:8}}><View style={{flex:1}}><Texto tipo="label">Nova versão disponível neste navegador.</Texto></View><Pressable accessibilityRole="button" accessibilityLabel="Adiar atualização" onPress={()=>setAdiado(true)} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}><Icone nome="close-outline"/></Pressable></View>
   <ScrollView style={{flexShrink:1}} contentContainerStyle={{gap:8}}>
   <Texto tipo="small">Reabrir apaga a conversa e as marcações temporárias. Seus salvos e preferências ficam.</Texto>
   <Botao titulo="Reabrir e atualizar" icone="refresh-outline" onPress={()=>window.dispatchEvent(new Event('mani:reabrir-versao'))}/>
   </ScrollView>
 </View>;
}
export function ControleVersao(){
 const versao=useVersao(),{cores}=useMani();
 const mensagens:Record<Estado,string>={
   pronto:'A verificação procura uma versão publicada quando este navegador está aberto e conectado.',
   verificando:'Verificando a versão publicada…',
   atual:'Nenhuma nova versão encontrada nesta verificação.',
   nova:'Há uma nova versão disponível. Você escolhe quando reabrir.',
   falha:'Não foi possível concluir a verificação ou instalação. Continue usando a cópia disponível e tente novamente com conexão.',
   'sem-rede':'O navegador informa falta de conexão. A cópia já salva continua disponível.',
   indisponivel:'A verificação de versões não está disponível neste navegador. A consulta online pode continuar; o funcionamento offline depende do suporte do dispositivo.',
 };
 return <View style={s.grupo}><Texto tipo="heading">Versão do aplicativo</Texto><View accessibilityLiveRegion="polite"><Texto>{mensagens[versao.estado]}</Texto></View>
   {!!versao.verificadoEm&&<Texto tipo="small" cor={cores.secundario}>Verificação de versão: {new Date(versao.verificadoEm).toLocaleString('pt-BR')}. Não é a data de atualização das fontes.</Texto>}
   <Botao titulo="Procurar nova versão do aplicativo" tonal disabled={versao.estado==='verificando'} icone="refresh-outline" onPress={()=>window.dispatchEvent(new Event('mani:verificar-versao'))}/>
   {versao.estado==='nova'&&<><Texto tipo="small">Reabrir apaga a conversa e as marcações temporárias. Seus salvos e preferências ficam.</Texto><Botao titulo="Reabrir e atualizar" onPress={()=>window.dispatchEvent(new Event('mani:reabrir-versao'))}/></>}
   <Texto tipo="small" cor={cores.secundario}>A checagem explícita é diária com a página aberta e conectada. O navegador pode verificar por conta própria. Não há garantia com o app fechado ou offline; dados novos precisam ser publicados antes.</Texto>
 </View>;
}
