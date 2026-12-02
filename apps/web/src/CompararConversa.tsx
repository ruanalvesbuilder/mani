import React,{useState} from 'react';
import {View,useWindowDimensions} from 'react-native';
import {useMani} from './context';
import {useConversa} from './ConversaContext';
import {Botao,Texto,s} from './ui';
import {GuiaMani} from './GuiaScreens';
import {Inicio} from './screens';
import {relevo} from './efeitos';

export function CompararConversa(){
 const {cores,escuro}=useMani(),{mensagens}=useConversa(),{width}=useWindowDimensions();
 const [modo,setModo]=useState<'painel'|'caixa'>('painel'),[aberta,setAberta]=useState(true),[altura,setAltura]=useState(500);
 const desktop=width>=1000;
 const caixa=modo==='caixa';
 const escolher=(valor:'painel'|'caixa')=>{setModo(valor);setAberta(true);};
 return <View style={{flex:1,backgroundColor:cores.fundo}}>
   <View style={{padding:desktop?16:8,gap:8}}><Texto tipo={desktop?'heading':'label'}>{desktop?'Compare os dois jeitos de conversar.':'Escolha um formato.'}</Texto><View style={s.row}><Botao titulo="Painel lateral" tonal={modo!=='painel'} onPress={()=>escolher('painel')}/><Botao titulo="Caixa recolhível" tonal={modo!=='caixa'} onPress={()=>escolher('caixa')}/>{!aberta&&<Botao titulo={mensagens.length?'Retomar conversa':'Abrir conversa'} icone="chatbubble-ellipses-outline" onPress={()=>setAberta(true)}/>}</View><Texto tipo="small" cor={cores.secundario}>{desktop?(caixa?'A caixa fica sobre o conteúdo e pode ser recolhida.':'O painel divide espaço com o conteúdo.'):(caixa?'Caixa que abre e recolhe sobre a página.':'Tela dedicada ao abrir no celular.')} A conversa é a mesma nos dois.</Texto></View>
   <View onLayout={e=>setAltura(e.nativeEvent.layout.height)} style={{flex:1,minHeight:0,flexDirection:'row',position:'relative',paddingBottom:caixa&&!aberta?64:0}}>
     {(desktop||caixa||!aberta)&&<View style={{flex:1,minWidth:0}}><Inicio/></View>}
     {aberta&&<View nativeID="mani-conversa-previa" accessibilityLabel={caixa?'Prévia da caixa de conversa':'Prévia do painel de conversa'} style={[{backgroundColor:cores.superficie,borderWidth:1,borderColor:cores.linha,overflow:'hidden',...relevo(escuro,true)},caixa?{position:'absolute',right:12,bottom:12,width:Math.min(width-(desktop?300:24),440),height:Math.max(200,Math.min(altura-24,600)),borderRadius:24}:{width:desktop?440:'100%',maxWidth:'100%',height:'100%',borderTopLeftRadius:20,borderBottomLeftRadius:20}]}>
       <View style={{padding:8}}><Botao titulo="Recolher conversa" tonal icone="chevron-down-outline" onPress={()=>setAberta(false)}/></View><GuiaMani compacto/>
     </View>}
   </View>
 </View>;
}
