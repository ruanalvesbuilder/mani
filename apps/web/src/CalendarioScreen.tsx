import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import calendario from '../../../data/calendario.json';
import { RootParams } from './navigation-types';
import { useMani } from './context';
import { Botao, Icone, Pagina, Texto, s } from './ui';
import { dataBrasileira } from './domain';

const meses=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
export function CalendarioSaude(){
 const {cores,abrir}=useMani(),nav=useNavigation<NativeStackNavigationProp<RootParams>>();
 const [mes,setMes]=useState(new Date().getMonth()+1),[manual,setManual]=useState(false);
 useEffect(()=>{if(manual)return;const timer=setInterval(()=>setMes(new Date().getMonth()+1),60000);return()=>clearInterval(timer);},[manual]);
 const temas=calendario.campanhas.filter(c=>c.mes===mes);
 return <Pagina atualizar><Texto tipo="title">{'Cada mês,\num cuidado.'}</Texto><Texto cor={cores.secundario}>Campanhas de conscientização para descobrir, entender e compartilhar cuidado. O mês atual é selecionado automaticamente.</Texto>
 <View style={{gap:8}}><Texto tipo="label">Mês das campanhas</Texto><Picker accessibilityLabel="Mês das campanhas" selectedValue={mes} onValueChange={v=>{setManual(true);setMes(Number(v));}} style={{color:cores.texto,backgroundColor:cores.superficie,minHeight:52,fontFamily:'ManiTexto'}}>{meses.map((nome,i)=><Picker.Item key={nome} label={nome} value={i+1}/>)}</Picker></View>
 {manual&&<Botao titulo="Voltar ao mês atual" tonal onPress={()=>{setManual(false);setMes(new Date().getMonth()+1);}}/>}
 <Texto tipo="heading">{meses[mes-1]} na Mani</Texto>
 {temas.map((c,i)=><View key={`${c.titulo}-${i}`} style={{paddingVertical:22,borderBottomWidth:1,borderColor:cores.linha,gap:12}}><View style={s.row}><View style={{width:48,height:48,borderRadius:24,backgroundColor:cores.suave,alignItems:'center',justifyContent:'center'}}><Icone nome="calendar-outline"/></View><Texto tipo="heading">{c.titulo}</Texto></View><Texto>{c.tema}</Texto><Texto tipo="small" cor={cores.secundario}>Conscientização · não confirma campanha ativa ou atendimento no município.</Texto></View>)}
 <Botao titulo="Encontrar uma UBS" icone="location-outline" onPress={()=>nav.navigate('Rede',{tipo:'ubs'})}/><Botao titulo="Vacinação e atualizações oficiais" tonal onPress={()=>nav.navigate('Vacinas')}/><Botao titulo="Emergência e contatos" tonal onPress={()=>nav.navigate('Contatos')}/>
 <Texto tipo="small" cor={cores.secundario}>Seleção importada da publicação PortosRio. As cores podem representar mais de um tema. Fonte consultada em {dataBrasileira(calendario.consultado_em)}. Não é uma lista de todas as campanhas brasileiras.</Texto><Botao titulo="Conferir publicação de origem" tonal onPress={()=>abrir(calendario.fonte)}/><Botao titulo="Calendário oficial da Saúde" tonal onPress={()=>abrir(calendario.calendario_oficial)}/>
 </Pagina>;
}
