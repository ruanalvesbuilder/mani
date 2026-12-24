import React, { useState } from 'react';
import { ActivityIndicator, Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMani } from './context';

export type IconeNome = React.ComponentProps<typeof Ionicons>['name'];
export function Icone({ nome, tamanho = 24, cor }: { nome: IconeNome; tamanho?: number; cor?: string }) {
  const { cores } = useMani(); return <Ionicons name={nome} size={tamanho} color={cor ?? cores.primario} accessible={false} />;
}
export function Texto({ children, tipo = 'body', cor }: React.PropsWithChildren<{ tipo?: 'title' | 'heading' | 'body' | 'small' | 'label'; cor?: string }>) {
  const { cores,escalaTexto } = useMani(),{ width }=useWindowDimensions();
  // No celular o título ocupa menos altura, para a ação aparecer sem rolar.
  const medida=tipo==='title'&&width<700?{fontSize:30,lineHeight:36}:s[tipo];
  const nivel = tipo === 'title' ? 1 : tipo === 'heading' ? 2 : undefined;
  return <Text accessibilityRole={nivel ? 'header' : undefined} aria-level={nivel} style={[s[tipo], { fontSize:medida.fontSize*escalaTexto,lineHeight:medida.lineHeight*escalaTexto,fontFamily: ['title', 'heading', 'label'].includes(tipo) ? 'ManiTitulo' : 'ManiTexto', color: cor ?? cores.texto }]}>{children}</Text>;
}
export function Botao({ titulo, onPress, icone, tonal = false, perigo = false, inverso = false, disabled = false, expandido }: { titulo: string; onPress: () => void; icone?: IconeNome; tonal?: boolean; perigo?: boolean; inverso?: boolean; disabled?: boolean; expandido?:boolean }) {
  const { cores } = useMani(); const fundo = inverso ? cores.superficie : perigo ? cores.perigo : tonal ? cores.suave : cores.primario;
  const cor = inverso ? cores.perigo : tonal ? cores.texto : perigo ? cores.superficie : cores.branco;
  return <Pressable accessibilityRole="button" accessibilityLabel={titulo} accessibilityState={{ disabled,expanded:expandido }} aria-expanded={expandido} disabled={disabled} onPress={onPress} style={({ pressed }) => [s.botao, { backgroundColor: fundo, opacity: disabled ? .5 : pressed ? .8 : 1 }]}>
    {icone && <Icone nome={icone} cor={cor} tamanho={20} />}<View style={{flexShrink:1}}><Texto tipo="label" cor={cor}>{titulo}</Texto></View>
  </Pressable>;
}
export function Campo({ valor, mudar, placeholder, label }: { valor: string; mudar: (v: string) => void; placeholder: string; label: string }) {
  const { cores,escalaTexto } = useMani(); return <View style={{ gap: 8 }}><Texto tipo="label">{label}</Texto><View {...(Platform.OS==='web'?{dataSet:{'mani-campo':'busca'}}:{})} style={[s.campo, { borderColor: cores.linha, backgroundColor: cores.superficie }]}><Icone nome="search-outline" tamanho={21} /><TextInput accessibilityLabel={label} placeholder={placeholder} placeholderTextColor={cores.secundario} value={valor} onChangeText={mudar} style={[s.input, { color: cores.texto,fontFamily:'ManiTexto',fontSize:17*escalaTexto,minWidth:0 }]} autoCorrect={false} maxLength={100} /></View></View>;
}
export type Parada={titulo:string;detalhe?:string;icone?:IconeNome;onPress?:()=>void};
/* Elemento-assinatura da Mani: a raiz como caminho. O tronco terracota liga as
   paradas e termina em ponta. Com ação, cada parada é um botão; sem ação, os
   nós viram passos numerados. */
export function Raiz({paradas}:{paradas:Parada[]}) {
  const {cores,escalaTexto}=useMani();
  return <View>
    {paradas.map((p,i)=>{
      const conteudo=<>
        <View style={{width:48,alignSelf:'stretch',justifyContent:'center',alignItems:'center'}}>
          <View style={{position:'absolute',width:5,backgroundColor:cores.raiz,top:i===0?'50%':0,bottom:0}}/>
          <View style={{width:44,height:44,borderRadius:22,backgroundColor:cores.raiz,alignItems:'center',justifyContent:'center'}}>{p.icone?<Icone nome={p.icone} cor={cores.branco} tamanho={24}/>:<Text style={{fontFamily:'ManiTitulo',fontSize:20*escalaTexto,lineHeight:26*escalaTexto,color:cores.branco}}>{i+1}</Text>}</View>
        </View>
        <View style={{flex:1,gap:2,paddingVertical:10}}><Texto tipo={p.onPress?'label':'body'}>{p.titulo}</Texto>{!!p.detalhe&&<Texto tipo="small" cor={cores.secundario}>{p.detalhe}</Texto>}</View>
        {p.onPress&&<Icone nome="chevron-forward" tamanho={20} cor={cores.secundario}/>}
      </>;
      const estilo={flexDirection:'row' as const,alignItems:'center' as const,gap:14,minHeight:64,paddingRight:8,borderRadius:12};
      return p.onPress
        ?<Pressable key={p.titulo} accessibilityRole="button" accessibilityLabel={p.titulo} accessibilityHint={p.detalhe} onPress={p.onPress} style={({pressed})=>[estilo,{backgroundColor:pressed?cores.suave:'transparent'}]}>{conteudo}</Pressable>
        :<View key={p.titulo} style={estilo}>{conteudo}</View>;
    })}
    <View style={{marginLeft:21.5,width:0,height:0,borderLeftWidth:2.5,borderRightWidth:2.5,borderTopWidth:18,borderLeftColor:'transparent',borderRightColor:'transparent',borderTopColor:cores.raiz}}/>
  </View>;
}
export function Pagina({ children, atualizar = false }: React.PropsWithChildren<{ atualizar?: boolean }>) {
  const { width } = useWindowDimensions();
  const { cores, atualizar: reler } = useMani(); const [carregando, setCarregando] = useState(false);
  const refresh = async () => { setCarregando(true); await reler(); setCarregando(false); };
  return <ScrollView style={{ flex: 1, backgroundColor: cores.fundo }} keyboardShouldPersistTaps="handled" contentContainerStyle={s.conteudo} refreshControl={atualizar ? <RefreshControl refreshing={carregando} onRefresh={refresh} tintColor={cores.primario} /> : undefined}>
    <View style={[s.miolo,{maxWidth:width>=1000?'100%':920}]}>{children}<View style={[s.aviso, { borderTopColor: cores.linha }]}><Texto tipo="small" cor={cores.secundario}>Não é orientação médica. Em uma emergência, ligue 192. Mani é um projeto independente.</Texto></View></View>
  </ScrollView>;
}
export function Linha({ titulo, detalhe, icone, onPress, selecionada }: { titulo: string; detalhe: string; icone: IconeNome; onPress: () => void; selecionada?:boolean }) {
  const { cores } = useMani(); return <Pressable accessibilityRole="button" accessibilityState={selecionada===undefined?undefined:{selected:selecionada}} aria-pressed={selecionada} onPress={onPress} style={({ pressed }) => [s.linha, { borderBottomColor: cores.linha, backgroundColor: pressed||selecionada ? cores.suave : 'transparent',paddingHorizontal:selecionada===undefined?0:12,borderRadius:selecionada===undefined?0:12 }]}><View style={s.iconeLinha}><Icone nome={icone} tamanho={26} cor={cores.raiz}/></View><View style={{ flex: 1, gap: 4 }}><Texto tipo="label">{titulo}</Texto><Texto tipo="small" cor={cores.secundario}>{detalhe}</Texto></View><Icone nome={selecionada?'checkmark-circle':'chevron-forward'} tamanho={20} /></Pressable>;
}
export function Vazio({ titulo, detalhe }: { titulo: string; detalhe: string }) {
  const { cores } = useMani(); return <View style={[s.vazio, { backgroundColor: cores.superficie }]}><Icone nome="information-circle-outline" tamanho={32} /><Texto tipo="heading">{titulo}</Texto><Texto cor={cores.secundario}>{detalhe}</Texto></View>;
}
export function Carregando() { return <ActivityIndicator accessibilityLabel="Carregando preferências" />; }
export const s = StyleSheet.create({
  conteudo: { paddingHorizontal: 20, paddingVertical: 24, flexGrow: 1 },
  miolo: { width: '100%', maxWidth: 920, alignSelf: 'center', gap: 24 },
  title: { fontFamily: 'ManiTitulo', fontSize: 36, lineHeight: 42, letterSpacing: -.5 },
  heading: { fontFamily: 'ManiTitulo', fontSize: 23, lineHeight: 30 },
  body: { fontSize: 17, lineHeight: 26 }, small: { fontSize: 14, lineHeight: 21 },
  label: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  botao: { minHeight: 54, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },
  campo: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, gap: 10 },
  input: { minHeight: 54, minWidth:0, flex: 1, fontSize: 17, paddingVertical: 12 },
  aviso: { borderTopWidth: 1, paddingTop: 18, marginTop: 12 },
  linha: { minHeight: 76, flexDirection: 'row', gap: 12, alignItems: 'center', borderBottomWidth: 1, paddingVertical: 14 },
  iconeLinha: { width: 32, height: 40, alignItems: 'center', justifyContent: 'center' },
  vazio: { padding: 20, borderRadius: 12, gap: 10 },
  grupo: { gap: 12 }, row: { flexDirection: 'row', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
});
