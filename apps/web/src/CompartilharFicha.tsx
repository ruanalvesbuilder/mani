import React, { useState } from 'react';
import { Platform, Share, TextInput, View } from 'react-native';
import { useMani } from './context';
import { LocalRede } from './rede-domain';
import { textoFichaPublica,textoPreparoRetirada,textoFichaMedicamento,textoFichaSoro } from './ficha-publica';
import { Medicamento,Unidade } from './domain';
import { Botao, Texto, s } from './ui';

export function CompartilharFicha({local,consultadoEm,medicamento}:{local:LocalRede;consultadoEm:string;medicamento?:Medicamento}) {
  const acoes:Acao[]=[{rotulo:'Compartilhar ficha',texto:textoFichaPublica(local,consultadoEm),icone:'share-outline'}];
  if(medicamento)acoes.push({rotulo:'Compartilhar preparo da retirada',texto:textoPreparoRetirada(local,medicamento,consultadoEm),icone:'list-outline'});
  return <CompartilharConteudo key={`${local.id}:${medicamento?.id??''}`} titulo={local.nome} acoes={acoes} aviso={medicamento?'Compartilhar ficha inclui só a farmácia. Compartilhar preparo acrescenta o item e seus documentos. ':''}/>;
}

export function CompartilharMedicamento({item}:{item:Medicamento}){
  return <CompartilharConteudo key={item.id} titulo={item.apresentacao} acoes={[{rotulo:'Compartilhar ficha do item',texto:textoFichaMedicamento(item)}]} aviso="O texto inclui o item consultado e os documentos; compartilhe apenas se desejar. Não inclui farmácia escolhida ou marcações do checklist. "/>;
}

export function CompartilharSoro({item}:{item:Unidade}){
  return <CompartilharConteudo key={item.id} titulo={item.nome} acoes={[{rotulo:'Compartilhar referência de soro',texto:textoFichaSoro(item)}]} aviso="Compartilha endereço, contato, fonte e data da referência. Não envia pedido de socorro nem confirma disponibilidade de soro. "/>;
}

type Acao={rotulo:string;texto:string;icone?:React.ComponentProps<typeof Botao>['icone']};
function CompartilharConteudo({titulo,acoes,aviso}:{titulo:string;acoes:Acao[];aviso:string}){
  const {avisar,cores,escalaTexto}=useMani();
  const [manual,setManual]=useState('');
  const compartilhar=async(texto:string)=>{
    setManual('');
    try {
      if(Platform.OS!=='web') {
        await Share.share({message:texto});
      } else if(navigator.share) {
        await navigator.share({title:`Mani · ${titulo}`,text:texto});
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
    {acoes.map(acao=><Botao key={acao.rotulo} titulo={acao.rotulo} tonal icone={acao.icone??'share-outline'} onPress={()=>compartilhar(acao.texto)}/>)}
    <Texto tipo="small" cor={cores.secundario}>{aviso}Escolha o aplicativo no dispositivo; a Mani não envia mensagens automaticamente.</Texto>
    {!!manual&&<View style={s.grupo}><Texto tipo="label">Selecione e copie a ficha</Texto><TextInput accessibilityLabel="Texto público da ficha para copiar" editable={false} multiline value={manual} style={{color:cores.texto,fontFamily:'ManiTexto',fontSize:16*escalaTexto,lineHeight:24*escalaTexto,padding:12,borderColor:cores.linha,borderWidth:1,borderRadius:12}}/></View>}
  </View>;
}
