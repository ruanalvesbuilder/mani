import React, { useState } from 'react';
import { Platform, Share, TextInput, View } from 'react-native';
import { useMani } from './context';
import { LocalRede } from './rede-domain';
import { textoFichaPublica,textoPreparoRetirada } from './ficha-publica';
import { Medicamento } from './domain';
import { Botao, Texto, s } from './ui';

export function CompartilharFicha({local,consultadoEm,medicamento}:{local:LocalRede;consultadoEm:string;medicamento?:Medicamento}) {
  const {avisar,cores,escalaTexto}=useMani();
  const [manual,setManual]=useState('');
  const compartilhar=async(preparo=false)=>{
    const texto=preparo&&medicamento?textoPreparoRetirada(local,medicamento,consultadoEm):textoFichaPublica(local,consultadoEm);
    setManual('');
    try {
      if(Platform.OS!=='web') {
        await Share.share({message:texto});
      } else if(navigator.share) {
        await navigator.share({title:`Mani · ${local.nome}`,text:texto});
      } else if(navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
        avisar('Ficha copiada. Cole na conversa ou no aplicativo que preferir.');
      } else {
        setManual(texto);
      }
    } catch(erro) {
      if(erro instanceof Error&&erro.name==='AbortError')return;
      setManual(texto);
      avisar('Não foi possível compartilhar automaticamente. Você pode copiar o texto abaixo.');
    }
  };
  return <View style={s.grupo}>
    <Botao titulo="Compartilhar ficha" tonal icone="share-outline" onPress={()=>compartilhar()}/>
    {medicamento&&<Botao titulo="Compartilhar preparo da retirada" tonal icone="list-outline" onPress={()=>compartilhar(true)}/>}
    <Texto tipo="small" cor={cores.secundario}>{medicamento?'Compartilhar ficha inclui só a farmácia. Compartilhar preparo acrescenta o item e seus documentos. ':''}Escolha o aplicativo no dispositivo; a Mani não envia mensagens automaticamente.</Texto>
    {!!manual&&<View style={s.grupo}><Texto tipo="label">Selecione e copie a ficha</Texto><TextInput accessibilityLabel="Texto público da ficha para copiar" editable={false} multiline value={manual} style={{color:cores.texto,fontFamily:'ManiTexto',fontSize:16*escalaTexto,lineHeight:24*escalaTexto,padding:12,borderColor:cores.linha,borderWidth:1,borderRadius:12}}/></View>}
  </View>;
}
