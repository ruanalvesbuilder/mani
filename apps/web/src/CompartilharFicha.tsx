import React, { useState } from 'react';
import { Platform, Share, TextInput, View } from 'react-native';
import { useMani } from './context';
import { LocalRede } from './rede-domain';
import { textoFichaPublica } from './ficha-publica';
import { Botao, Texto, s } from './ui';

export function CompartilharFicha({local,consultadoEm}:{local:LocalRede;consultadoEm:string}) {
  const {avisar,cores}=useMani();
  const [manual,setManual]=useState(false);
  const texto=textoFichaPublica(local,consultadoEm);
  const compartilhar=async()=>{
    try {
      if(Platform.OS!=='web') {
        await Share.share({message:texto});
      } else if(navigator.share) {
        await navigator.share({title:`Mani · ${local.nome}`,text:texto});
      } else if(navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
        avisar('Ficha copiada. Cole na conversa ou no aplicativo que preferir.');
      } else {
        setManual(true);
      }
    } catch(erro) {
      if(erro instanceof Error&&erro.name==='AbortError')return;
      setManual(true);
      avisar('Não foi possível compartilhar automaticamente. Você pode copiar o texto abaixo.');
    }
  };
  return <View style={s.grupo}>
    <Botao titulo="Compartilhar ficha" tonal icone="share-outline" onPress={compartilhar}/>
    <Texto tipo="small" cor={cores.secundario}>Só os dados públicos desta ficha. Escolha o aplicativo no dispositivo; a Mani não envia mensagens automaticamente.</Texto>
    {manual&&<View style={s.grupo}><Texto tipo="label">Selecione e copie a ficha</Texto><TextInput accessibilityLabel="Texto público da ficha para copiar" editable={false} multiline value={texto} style={{color:cores.texto,fontFamily:'ManiTexto',fontSize:16,lineHeight:24,padding:12,borderColor:cores.linha,borderWidth:1,borderRadius:12}}/></View>}
  </View>;
}
