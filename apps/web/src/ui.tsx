import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMani } from './context';

export type IconeNome = React.ComponentProps<typeof Ionicons>['name'];
export function Icone({ nome, tamanho = 24, cor }: { nome: IconeNome; tamanho?: number; cor?: string }) {
  const { cores } = useMani(); return <Ionicons name={nome} size={tamanho} color={cor ?? cores.primario} accessible={false} />;
}
export function Texto({ children, tipo = 'body', cor }: React.PropsWithChildren<{ tipo?: 'title' | 'heading' | 'body' | 'small' | 'label'; cor?: string }>) {
  const { cores } = useMani(); return <Text style={[s[tipo], { fontFamily: ['title', 'heading', 'label'].includes(tipo) ? 'ManiTitulo' : 'ManiTexto', color: cor ?? cores.texto }]}>{children}</Text>;
}
export function Botao({ titulo, onPress, icone, tonal = false, perigo = false, disabled = false }: { titulo: string; onPress: () => void; icone?: IconeNome; tonal?: boolean; perigo?: boolean; disabled?: boolean }) {
  const { cores } = useMani(); const fundo = perigo ? cores.perigo : tonal ? cores.suave : cores.primario;
  const cor = tonal ? cores.texto : perigo ? cores.superficie : cores.branco;
  return <Pressable accessibilityRole="button" accessibilityLabel={titulo} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [s.botao, { backgroundColor: fundo, opacity: disabled ? .5 : pressed ? .75 : 1 }]}>
    {icone && <Icone nome={icone} cor={cor} tamanho={20} />}<Texto tipo="label" cor={cor}>{titulo}</Texto>
  </Pressable>;
}
export function Campo({ valor, mudar, placeholder, label }: { valor: string; mudar: (v: string) => void; placeholder: string; label: string }) {
  const { cores } = useMani(); return <View style={{ gap: 8 }}><Texto tipo="label">{label}</Texto><View style={[s.campo, { borderColor: cores.linha, backgroundColor: cores.superficie }]}><Icone nome="search-outline" tamanho={21} /><TextInput accessibilityLabel={label} placeholder={placeholder} placeholderTextColor={cores.secundario} value={valor} onChangeText={mudar} style={[s.input, { color: cores.texto,fontFamily:'ManiTexto' }]} autoCorrect={false} maxLength={100} /></View></View>;
}
export function AtalhoServico({titulo,detalhe,icone,onPress}:{titulo:string;detalhe:string;icone:IconeNome;onPress:()=>void}) {
  const {cores}=useMani(),escala=useRef(new Animated.Value(1)).current,reduzir=useRef(true);
  useEffect(()=>{void AccessibilityInfo.isReduceMotionEnabled().then(v=>{reduzir.current=v;});const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduzir.current=v;});return()=>sub.remove();},[]);
  const animar=(valor:number)=>{if(!reduzir.current)Animated.timing(escala,{toValue:valor,duration:valor===1?160:90,useNativeDriver:true}).start();};
  return <Animated.View style={{flexGrow:1,flexBasis:150,transform:[{scale:escala}]}}><Pressable accessibilityRole="button" accessibilityLabel={titulo} onPress={onPress} onPressIn={()=>animar(.97)} onPressOut={()=>animar(1)} style={({pressed})=>({minHeight:150,padding:18,borderRadius:16,backgroundColor:pressed?cores.suave:cores.superficie,gap:10})}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View style={{width:48,height:48,borderRadius:24,backgroundColor:cores.suave,justifyContent:'center',alignItems:'center'}}><Icone nome={icone} tamanho={26}/></View><Icone nome="arrow-forward-outline" tamanho={18} cor={cores.secundario}/></View><Texto tipo="label">{titulo}</Texto><Texto tipo="small" cor={cores.secundario}>{detalhe}</Texto></Pressable></Animated.View>;
}
export function Pagina({ children, atualizar = false }: React.PropsWithChildren<{ atualizar?: boolean }>) {
  const { width } = useWindowDimensions();
  const { cores, atualizar: reler } = useMani(); const [carregando, setCarregando] = useState(false);
  const refresh = async () => { setCarregando(true); await reler(); setCarregando(false); };
  return <ScrollView style={{ flex: 1, backgroundColor: cores.fundo }} keyboardShouldPersistTaps="handled" contentContainerStyle={s.conteudo} refreshControl={atualizar ? <RefreshControl refreshing={carregando} onRefresh={refresh} tintColor={cores.primario} /> : undefined}>
    <View style={[s.miolo,{maxWidth:width>=1000?1160:920}]}>{children}<View style={[s.aviso, { borderTopColor: cores.linha }]}><Texto tipo="small" cor={cores.secundario}>Não é orientação médica. Em uma emergência, ligue 192. Mani é um projeto independente.</Texto></View></View>
  </ScrollView>;
}
export function Linha({ titulo, detalhe, icone, onPress, selecionada }: { titulo: string; detalhe: string; icone: IconeNome; onPress: () => void; selecionada?:boolean }) {
  const { cores } = useMani(); return <Pressable accessibilityRole="button" accessibilityState={selecionada===undefined?undefined:{selected:selecionada}} onPress={onPress} style={({ pressed }) => [s.linha, { borderBottomColor: cores.linha, backgroundColor: pressed||selecionada ? cores.suave : 'transparent',paddingHorizontal:selecionada===undefined?0:12,borderRadius:selecionada===undefined?0:12 }]}><View style={[s.iconeLinha, { backgroundColor: cores.suave }]}><Icone nome={icone} /></View><View style={{ flex: 1, gap: 4 }}><Texto tipo="label">{titulo}</Texto><Texto tipo="small" cor={cores.secundario}>{detalhe}</Texto></View><Icone nome={selecionada?'checkmark-circle':'chevron-forward'} tamanho={20} /></Pressable>;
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
  botao: { minHeight: 50, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 14, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },
  campo: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, gap: 10 },
  input: { minHeight: 54, flex: 1, fontSize: 17, paddingVertical: 12 },
  aviso: { borderTopWidth: 1, paddingTop: 18, marginTop: 12 },
  linha: { minHeight: 86, flexDirection: 'row', gap: 14, alignItems: 'center', borderBottomWidth: 1, paddingVertical: 16 },
  iconeLinha: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  vazio: { padding: 24, borderRadius: 16, gap: 12 },
  grupo: { gap: 12 }, row: { flexDirection: 'row', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
});
