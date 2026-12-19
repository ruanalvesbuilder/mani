import React, { useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootParams } from './navigation-types';
import { useMani } from './context';
import { Botao, Icone, Linha, Pagina, Texto, s } from './ui';
import { Mascote } from './Mascote';
import { AcaoGuia, responderGuia, RespostaGuia } from './guia-domain';
import contatos from '../../../data/contatos.json';
import campanhas from '../../../data/campanhas.json';
import {CalendarioVacinal} from './ProgramasSaude';
import { dataBrasileira, telefoneUri } from './domain';
import { ACOLHIMENTO_MANI } from './voz';
import { relevo, usePressao } from './efeitos';
import { useConversa } from './ConversaContext';
import { ApoioIA } from './ApoioIA';

function SugestaoMani({titulo,icone,onPress}:{titulo:string;icone:React.ComponentProps<typeof Icone>['nome'];onPress:()=>void}){
 const {cores,escuro}=useMani(),toque=usePressao();
 return <Animated.View style={[{flexGrow:1,flexBasis:145},toque.estilo]}><Pressable accessibilityRole="button" accessibilityLabel={titulo} onPress={onPress} onPressIn={toque.pressionar} onPressOut={toque.soltar} style={({pressed})=>[{flex:1,padding:16,borderRadius:16,minHeight:108,gap:10,backgroundColor:pressed?cores.suave:cores.superficie},relevo(escuro)]}><Icone nome={icone} tamanho={25}/><Texto tipo="label">{titulo}</Texto></Pressable></Animated.View>;
}

export function GuiaMani({compacto=false}:{compacto?:boolean}) {
  const {cores,escuro,abrir,escalaTexto}=useMani(),nav=useNavigation<NativeStackNavigationProp<RootParams>>(),{width}=useWindowDimensions(),enviarToque=usePressao();
  const {texto,setTexto,mensagens,enviar,limpar}=useConversa();
  const scroll=useRef<React.ComponentRef<typeof ScrollView>>(null);
  const agir=(a:AcaoGuia)=>{
    if(a.destino==='ligar')void abrir(telefoneUri(a.valor??'192'));
    else if(a.destino==='rede')nav.navigate('Rede',{tipo:a.valor,uf:a.uf,municipio:a.municipio});
    else if(a.destino==='farmacias')nav.navigate('Farmacias',{uf:a.uf,municipio:a.municipio});
    else if(a.destino==='buscar')nav.navigate('Principal',{screen:'Buscar',params:{consulta:a.valor}});
    else if(a.destino==='campanhas')nav.navigate('Campanhas');
    else nav.navigate(a.destino==='soro'?'Soro':a.destino==='vacinas'?'Vacinas':a.destino==='dose_certa'?'DoseCerta':'Contatos');
  };
  return <KeyboardAvoidingView style={{flex:1,backgroundColor:cores.fundo}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <View style={{backgroundColor:cores.superficie,paddingHorizontal:compacto?12:20,paddingVertical:compacto?8:12}}><View style={{width:'100%',maxWidth:880,alignSelf:'center',flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12}}><View style={{gap:2,flex:1,minWidth:0}}><Texto tipo="label">Fale com a Mani</Texto>{!compacto&&<Texto tipo="small" cor={cores.secundario}>Um caminho até o cuidado.</Texto>}</View><Botao titulo="192" tonal icone="call-outline" onPress={()=>abrir('tel:192')}/></View></View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:compacto?12:width>=1000?32:20,gap:28,flexGrow:1}}>
      <View style={{width:'100%',maxWidth:880,alignSelf:'center',gap:28,flex:1}}>
        {!mensagens.length&&<>
          <View style={{alignItems:'center',gap:8,paddingTop:width>=1000?18:0,paddingBottom:8}}><Mascote tamanho={width>=1000?128:72}/><Texto tipo="title">Oi, eu sou a Mani.</Texto><View style={{maxWidth:490}}><Texto>{ACOLHIMENTO_MANI}</Texto></View></View>
          <View style={{flexDirection:'row',flexWrap:'wrap',gap:12}}>{[
            {titulo:'Preciso de um remédio',icone:'medical-outline'},
            {titulo:'Quero me vacinar',icone:'medkit-outline'},
            {titulo:'Fui picado por escorpião',icone:'shield-checkmark-outline'},
            {titulo:'Contatos rápidos',icone:'call-outline'},
          ].map(a=><SugestaoMani key={a.titulo} titulo={a.titulo} icone={a.icone as 'medical-outline'} onPress={()=>enviar(a.titulo)}/>)}</View>
          <Texto tipo="small" cor={cores.secundario}>Guia automático de serviços · conversa somente nesta sessão. Não é orientação médica.</Texto>
        </>}
        {mensagens.map((m,i)=><View key={i} style={s.grupo} onLayout={e=>{if(i===mensagens.length-1)scroll.current?.scrollTo({y:Math.max(0,e.nativeEvent.layout.y),animated:false});}}>
          <View style={{backgroundColor:cores.primario,padding:18,borderRadius:16,borderBottomRightRadius:5,alignSelf:'flex-end',maxWidth:'88%'}}><Texto cor={cores.branco}>{m.usuario}</Texto></View>
          <View accessibilityLiveRegion="polite" style={[{backgroundColor:m.resposta.urgente?cores.perigoFundo:cores.superficie,padding:22,borderRadius:16,borderTopLeftRadius:5,gap:18},relevo(escuro)]}><View style={s.row}><Icone nome={m.resposta.urgente?'call-outline':'chatbubble-ellipses-outline'} tamanho={20} cor={m.resposta.urgente?cores.perigo:cores.primario}/><Texto tipo="label" cor={m.resposta.urgente?cores.perigo:cores.primario}>Mani</Texto></View><Texto>{m.resposta.texto}</Texto>{m.resposta.fonte&&<Botao titulo="Fonte oficial desta orientação" tonal icone="document-text-outline" onPress={()=>abrir(m.resposta.fonte!)}/>}<View style={s.row}>{m.resposta.acoes.map(a=><Botao key={a.titulo} titulo={a.titulo} perigo={a.destino==='ligar'&&a.valor==='192'} tonal={a.destino!=='ligar'} onPress={()=>agir(a)}/>)}</View><ApoioIA mensagem={m.usuario} urgente={m.resposta.urgente}/></View>
        </View>)}
        {!!mensagens.length&&<Texto tipo="small" cor={cores.secundario}>Não é orientação médica. Em uma emergência, ligue 192.</Texto>}
        {!!mensagens.length&&<Botao titulo="Limpar conversa" tonal onPress={limpar}/>}
      </View>
    </ScrollView>
    <View style={{paddingHorizontal:20,paddingTop:12,paddingBottom:14,backgroundColor:cores.fundo,gap:9}}><View style={[{flexDirection:'row',gap:10,width:'100%',maxWidth:880,alignSelf:'center',alignItems:'flex-end',backgroundColor:cores.superficie,borderRadius:24,padding:8},relevo(escuro,true)]}><TextInput value={texto} onChangeText={setTexto} accessibilityLabel="Mensagem para a Mani" placeholder="Conte com a Mani…" placeholderTextColor={cores.secundario} maxLength={600} multiline style={{flex:1,minHeight:48*escalaTexto,maxHeight:120*escalaTexto,padding:12,color:cores.texto,fontSize:17*escalaTexto,lineHeight:26*escalaTexto,fontFamily:'ManiTexto'}}/><Animated.View style={enviarToque.estilo}><Pressable accessibilityRole="button" accessibilityLabel="Enviar mensagem" onPress={()=>enviar()} onPressIn={enviarToque.pressionar} onPressOut={enviarToque.soltar} disabled={!texto.trim()} style={[{width:48,height:48,borderRadius:24,backgroundColor:cores.primario,alignItems:'center',justifyContent:'center',opacity:texto.trim()?1:.4},texto.trim()?relevo(escuro):{}]}><Icone nome="arrow-up" cor={cores.branco}/></Pressable></Animated.View></View><View style={{width:'100%',maxWidth:880,alignSelf:'center'}}><Texto tipo="small" cor={cores.secundario}>Não envie CPF, receitas ou dados pessoais.</Texto></View></View>
  </KeyboardAvoidingView>;
}

export function ContatosRapidos() {
  const {cores,abrir}=useMani();
  return <Pagina><Texto tipo="title">{'Emergência\ne contatos.'}</Texto><Texto cor={cores.secundario}>Números públicos para atendimento, segurança, orientação e informação.</Texto><Texto>Em urgência médica, ligue 192. Risco à segurança: 190. O botão abre a ligação no seu aparelho; a Mani não envia pedidos nem confirma atendimento. Não há envio de SMS integrado.</Texto>
    {contatos.map(c=><View key={c.id} style={{padding:22,borderRadius:16,backgroundColor:c.emergencia?cores.perigoFundo:cores.superficie,gap:12}}><View style={s.row}><Icone nome="call-outline" cor={c.emergencia?cores.perigo:cores.primario}/><Texto tipo="heading">{c.nome} · {c.numero}</Texto></View><Texto>{c.descricao}</Texto><Botao titulo={`Ligar ${c.numero}`} perigo={c.id==='samu'} tonal={c.id!=='samu'} onPress={()=>abrir(telefoneUri(c.numero))}/><Texto tipo="small" cor={cores.secundario}>Fonte oficial consultada em {dataBrasileira(c.consultado_em)}</Texto></View>)}
  </Pagina>;
}

export function Vacinacao() {
  const {cores,abrir}=useMani(),nav=useNavigation<NativeStackNavigationProp<RootParams>>();
  const [aberto,setAberto]=useState<string>();
  return <Pagina atualizar><Texto tipo="title">{'Vacinação,\ncom informação.'}</Texto><Texto cor={cores.secundario}>Calendário por fase da vida e atualizações do Ministério da Saúde, para consultar aqui na Mani.</Texto>
    <CalendarioVacinal/>
    <Botao titulo="Ver campanhas do mês" tonal icone="calendar-outline" onPress={()=>nav.navigate('Campanhas')}/>
    <Botao titulo="Encontrar unidades de imunização" icone="location-outline" onPress={()=>nav.navigate('Rede',{tipo:'imunizacao'})}/><Botao titulo="Buscar uma UBS na região" tonal icone="business-outline" onPress={()=>nav.navigate('Rede',{tipo:'ubs'})}/>
    <View style={{padding:20,borderRadius:16,backgroundColor:cores.suave,gap:8}}><Texto tipo="heading">Antes de ir</Texto><Texto>Leve a caderneta de vacinação e os documentos que você tiver. A equipe da unidade orienta o calendário e a indicação para cada pessoa.</Texto><Texto tipo="small" cor={cores.secundario}>Notícias não confirmam a disponibilidade de doses ou uma campanha ativa no seu município. Consulte a unidade.</Texto></View>
    <Texto tipo="heading">Notícias de vacinação</Texto>
    <Texto tipo="small" cor={cores.secundario}>Fonte consultada em {dataBrasileira(campanhas.consultado_em)} · publicações oficiais selecionadas</Texto>
    {campanhas.noticias.map(n=><View key={n.id} style={{borderBottomWidth:1,borderColor:cores.linha,paddingBottom:20,gap:12}}><Linha titulo={n.titulo} detalhe={n.publicado_em?`Publicado em ${dataBrasileira(n.publicado_em.slice(0,10))} · toque para ler`:'Toque para ler'} icone="medkit-outline" onPress={()=>setAberto(aberto===n.id?undefined:n.id)}/>{aberto===n.id&&<View style={s.grupo}><Texto>{n.texto}</Texto><Texto tipo="small" cor={cores.secundario}>Trecho da publicação oficial. A data e o contexto da notícia não são uma orientação individual.</Texto><Botao titulo="Documento original (opcional)" tonal icone="document-text-outline" onPress={()=>abrir(n.fonte)}/></View>}</View>)}
  </Pagina>;
}
