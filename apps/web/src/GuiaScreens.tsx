import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootParams } from './navigation-types';
import { useMani } from './context';
import { Botao, Icone, Linha, Pagina, Texto, s } from './ui';
import { Mascote } from './Mascote';
import { AcaoGuia, responderGuia, RespostaGuia } from './guia-domain';
import contatos from '../../../data/contatos.json';
import campanhas from '../../../data/campanhas.json';
import { dataBrasileira, telefoneUri } from './domain';
import { ACOLHIMENTO_MANI } from './voz';

export function GuiaMani() {
  const {cores,abrir}=useMani(),nav=useNavigation<NativeStackNavigationProp<RootParams>>();
  const [texto,setTexto]=useState(''),[mensagens,setMensagens]=useState<Array<{usuario:string;resposta:RespostaGuia}>>([]);
  const scroll=useRef<React.ComponentRef<typeof ScrollView>>(null);
  const agir=(a:AcaoGuia)=>{
    if(a.destino==='ligar')void abrir(telefoneUri(a.valor??'192'));
    else if(a.destino==='rede')nav.navigate('Rede',{tipo:a.valor,uf:a.uf,municipio:a.municipio});
    else if(a.destino==='farmacias')nav.navigate('Farmacias',{uf:a.uf,municipio:a.municipio});
    else if(a.destino==='buscar')nav.navigate('Principal',{screen:'Buscar',params:{consulta:a.valor}});
    else if(a.destino==='campanhas')nav.navigate('Campanhas');
    else nav.navigate(a.destino==='soro'?'Soro':a.destino==='vacinas'?'Vacinas':'Contatos');
  };
  const enviar=(valor=texto)=>{if(!valor.trim())return;setMensagens(m=>[...m,{usuario:valor.trim(),resposta:responderGuia(valor)}].slice(-20));setTexto('');};
  return <KeyboardAvoidingView style={{flex:1,backgroundColor:cores.fundo}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:24,gap:24}} onContentSizeChange={()=>scroll.current?.scrollToEnd({animated:false})}>
      <View style={{width:'100%',maxWidth:820,alignSelf:'center',gap:24}}>
        <View style={[s.row,{alignItems:'center'}]}><Mascote tamanho={96}/><View style={{flex:1,minWidth:180,gap:8}}><Texto tipo="heading">Oi, eu sou a Mani.</Texto><Texto>{ACOLHIMENTO_MANI}</Texto><Texto tipo="small" cor={cores.secundario}>Guia automático de serviços · conversa somente nesta sessão</Texto></View></View>
        {!mensagens.length&&<View style={s.row}>{['Fui picado por escorpião','Preciso de um remédio','Quero me vacinar','Contatos rápidos'].map(t=><Botao key={t} titulo={t} tonal onPress={()=>enviar(t)}/>)}</View>}
        {mensagens.map((m,i)=><View key={i} style={s.grupo}>
          <View style={{backgroundColor:cores.suave,padding:16,borderRadius:16,alignSelf:'flex-end',maxWidth:'90%'}}><Texto tipo="small" cor={cores.secundario}>Você</Texto><Texto>{m.usuario}</Texto></View>
          <View accessibilityLiveRegion="polite" style={{backgroundColor:m.resposta.urgente?cores.perigoFundo:cores.superficie,padding:20,borderRadius:16,gap:14}}><Texto tipo="label" cor={m.resposta.urgente?cores.perigo:cores.primario}>Mani</Texto><Texto>{m.resposta.texto}</Texto><View style={s.row}>{m.resposta.acoes.map(a=><Botao key={a.titulo} titulo={a.titulo} perigo={a.destino==='ligar'&&a.valor==='192'} tonal={a.destino!=='ligar'} onPress={()=>agir(a)}/>)}</View></View>
        </View>)}
        <Texto tipo="small" cor={cores.secundario}>Não é orientação médica. Em uma emergência, ligue 192. Não envie CPF, foto de receita ou dados pessoais.</Texto>
        {!!mensagens.length&&<Botao titulo="Limpar conversa" tonal onPress={()=>setMensagens([])}/>}
      </View>
    </ScrollView>
    <View style={{paddingHorizontal:20,paddingVertical:14,borderTopWidth:1,borderColor:cores.linha,backgroundColor:cores.superficie}}><View style={{flexDirection:'row',gap:12,width:'100%',maxWidth:820,alignSelf:'center',alignItems:'center'}}><TextInput value={texto} onChangeText={setTexto} accessibilityLabel="Mensagem para a Mani" placeholder="Como posso te ajudar?" placeholderTextColor={cores.secundario} maxLength={600} multiline style={{flex:1,minHeight:52,maxHeight:120,borderWidth:1,borderColor:cores.linha,borderRadius:16,padding:14,color:cores.texto,fontSize:17,fontFamily:'ManiTexto'}}/><Pressable accessibilityRole="button" accessibilityLabel="Enviar mensagem" onPress={()=>enviar()} disabled={!texto.trim()} style={{width:52,height:52,borderRadius:16,backgroundColor:cores.primario,alignItems:'center',justifyContent:'center',opacity:texto.trim()?1:.5}}><Icone nome="arrow-up" cor={cores.branco}/></Pressable></View></View>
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
  return <Pagina atualizar><Texto tipo="title">{'Vacinação,\ncom informação.'}</Texto><Texto cor={cores.secundario}>Atualizações publicadas pelo Ministério da Saúde, para consultar aqui na Mani.</Texto>
    <Botao titulo="Ver campanhas do mês" tonal icone="calendar-outline" onPress={()=>nav.navigate('Campanhas')}/>
    <Botao titulo="Encontrar unidades de imunização" icone="location-outline" onPress={()=>nav.navigate('Rede',{tipo:'imunizacao'})}/><Botao titulo="Buscar uma UBS na região" tonal icone="business-outline" onPress={()=>nav.navigate('Rede',{tipo:'ubs'})}/>
    <View style={{padding:20,borderRadius:16,backgroundColor:cores.suave,gap:8}}><Texto tipo="heading">Antes de ir</Texto><Texto>Leve a caderneta de vacinação e os documentos que você tiver. A equipe da unidade orienta o calendário e a indicação para cada pessoa.</Texto><Texto tipo="small" cor={cores.secundario}>Notícias não confirmam a disponibilidade de doses ou uma campanha ativa no seu município. Consulte a unidade.</Texto></View>
    <Texto tipo="small" cor={cores.secundario}>Fonte consultada em {dataBrasileira(campanhas.consultado_em)} · publicações oficiais selecionadas</Texto>
    {campanhas.noticias.map(n=><View key={n.id} style={{borderBottomWidth:1,borderColor:cores.linha,paddingBottom:20,gap:12}}><Linha titulo={n.titulo} detalhe={n.publicado_em?`Publicado em ${dataBrasileira(n.publicado_em.slice(0,10))} · toque para ler`:'Toque para ler'} icone="medkit-outline" onPress={()=>setAberto(aberto===n.id?undefined:n.id)}/>{aberto===n.id&&<View style={s.grupo}><Texto>{n.texto}</Texto><Texto tipo="small" cor={cores.secundario}>Trecho da publicação oficial. A data e o contexto da notícia não são uma orientação individual.</Texto><Botao titulo="Documento original (opcional)" tonal icone="document-text-outline" onPress={()=>abrir(n.fonte)}/></View>}</View>)}
  </Pagina>;
}
