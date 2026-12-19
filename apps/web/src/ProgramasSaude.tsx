import React, {useState} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootParams} from './navigation-types';
import {useMani} from './context';
import {Botao,Texto,Pagina,s} from './ui';
import {dataBrasileira} from './domain';
import calendario from '../../../data/vacinacao.json';
import dose from '../../../data/dose-certa.json';

export function CalendarioVacinal(){
 const {cores,abrir}=useMani();
 const [grupo,setGrupo]=useState(calendario.grupos[0].id);
 const atual=calendario.grupos.find(g=>g.id===grupo)!;
 const referenciaAnterior=new Date().getFullYear()>calendario.ano_referencia;
 return <View style={s.grupo}>
  <Texto tipo="heading">Calendário por fase da vida</Texto>
  <Texto cor={cores.secundario}>Escolha uma fase para consultar os principais marcos. Você não precisa informar idade, nome ou histórico.</Texto>
  <Texto tipo="small" cor={cores.secundario}>Referência {calendario.ano_referencia} · versão {calendario.versao} · revisão em {dataBrasileira(calendario.revisado_em)}</Texto>
  {referenciaAnterior&&<Texto>Esta referência é de um ano anterior. Confirme a versão vigente com a unidade ou no calendário oficial.</Texto>}
  <View style={[s.row,{flexWrap:'wrap'}]}>{calendario.grupos.map(g=><Botao key={g.id} titulo={g.titulo} tonal={g.id!==grupo} expandido={g.id===grupo} onPress={()=>setGrupo(g.id)}/>)}</View>
  <View style={{padding:22,borderRadius:20,backgroundColor:cores.superficie,borderWidth:1,borderColor:cores.linha,gap:16}}>
   <Texto tipo="heading">{atual.titulo} · {atual.faixa}</Texto>
   {atual.marcos.map(m=><View key={m.quando} style={{borderLeftWidth:3,borderColor:cores.primario,paddingLeft:16,gap:6}}><Texto tipo="label">{m.quando}</Texto><Texto>{m.orientacao}</Texto></View>)}
   <Texto tipo="small" cor={cores.secundario}>{calendario.observacao}</Texto>
   <Botao titulo="Calendário completo deste grupo (oficial)" tonal icone="document-text-outline" onPress={()=>abrir(atual.fonte)}/>
  </View>
 </View>;
}

export function DoseCerta(){
 const {cores,abrir}=useMani(),nav=useNavigation<NativeStackNavigationProp<RootParams>>();
 return <Pagina><Texto tipo="title">{dose.titulo}</Texto><Texto cor={cores.secundario}>{dose.resumo}</Texto>
  <View style={{padding:22,borderRadius:20,backgroundColor:cores.suave,gap:12}}><Texto tipo="heading">Implantação anunciada</Texto><Texto>{dose.situacao}</Texto><Texto tipo="small" cor={cores.secundario}>Anúncio de {dataBrasileira(dose.publicado_em)} · revisado em {dataBrasileira(dose.revisado_em)}. A situação pode mudar após esta revisão.</Texto></View>
  <Texto tipo="heading">Para quem foi anunciado</Texto><Texto>{dose.publico}</Texto>
  <Texto tipo="heading">O que a notícia informa sobre a receita</Texto><Texto>{dose.receita}</Texto>
  <Texto tipo="heading">Antes de procurar uma farmácia</Texto><Texto>{dose.limite}</Texto>
  <Botao titulo="Consultar uma UBS na região" icone="location-outline" onPress={()=>nav.navigate('Rede',{tipo:'ubs'})}/>
  <Botao titulo="Conferir anúncio oficial do Dose Certa" tonal icone="document-text-outline" onPress={()=>abrir(dose.fonte)}/>
 </Pagina>;
}
