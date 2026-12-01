import React, { useMemo, useState } from 'react';
import { PanResponder, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { createNavigationContainerRef, DarkTheme, DefaultTheme, NavigationContainer, StackActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootParams, TabParams } from './navigation-types';
import { Buscar, Expansao, Fontes, Inicio, Locais, MedicamentoDetalhe, Perfil, Privacidade, Salvos, Soro, UnidadeDetalhe } from './screens';
import { useMani } from './context';
import { Icone, IconeNome } from './ui';

const Tabs = createBottomTabNavigator<TabParams>();
const Stack = createNativeStackNavigator<RootParams>();
const ref = createNavigationContainerRef<RootParams>();
const icones: Record<keyof TabParams, [IconeNome, IconeNome]> = {
  Inicio: ['home-outline', 'home'], Locais: ['location-outline', 'location'],
  Buscar: ['search-outline', 'search'], Salvos: ['bookmark-outline', 'bookmark'],
  Perfil: ['person-outline', 'person'],
};
const abaDaFicha: Record<string, keyof TabParams> = { Medicamento: 'Buscar', Unidade: 'Locais', Soro: 'Inicio', Fontes: 'Perfil', Privacidade: 'Perfil', Expansao: 'Perfil' };

function Abas() {
  return <Tabs.Navigator tabBar={() => null} screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="Inicio" component={Inicio} options={{ title: 'Início' }} />
    <Tabs.Screen name="Locais" component={Locais} options={{ title: 'Locais' }} />
    <Tabs.Screen name="Buscar" component={Buscar} options={{ title: 'Buscar' }} />
    <Tabs.Screen name="Salvos" component={Salvos} options={{ title: 'Salvos' }} />
    <Tabs.Screen name="Perfil" component={Perfil} options={{ title: 'Perfil' }} />
  </Tabs.Navigator>;
}

function BarraInferior({ ativa }: { ativa: keyof TabParams }) {
  const { cores } = useMani(), insets = useSafeAreaInsets();
  return <View style={{ backgroundColor: cores.superficie, borderTopWidth: 1, borderTopColor: cores.linha, paddingBottom: Math.max(insets.bottom, 8), paddingTop: 8 }}>
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', width: '100%', maxWidth: 920, alignSelf: 'center' }}>
      {(Object.keys(icones) as (keyof TabParams)[]).map(nome => {
        const selecionada = ativa === nome, titulo = nome === 'Inicio' ? 'Início' : nome;
        return <Pressable key={nome} accessibilityRole="tab" accessibilityLabel={titulo} accessibilityState={{ selected: selecionada }} aria-selected={selecionada} onPress={() => {
          if (ref.isReady()) ref.dispatch(StackActions.popTo('Principal', { screen: nome }));
        }} style={({ pressed }) => [{ flex: 1, minHeight: 58, gap: 4, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: selecionada ? cores.suave : 'transparent', opacity: pressed ? .7 : 1 }]}>
          {nome === 'Buscar' ? <View style={[estilos.central, { backgroundColor: cores.primario }]}><Icone nome="search" cor={cores.branco} tamanho={25} /></View> : <Icone nome={icones[nome][selecionada ? 1 : 0]} cor={selecionada ? cores.primario : cores.secundario} />}
          <Text style={{ color: selecionada ? cores.primario : cores.secundario, fontSize: 12, fontFamily: selecionada ? 'ManiTitulo' : 'ManiTexto' }}>{titulo}</Text>
        </Pressable>;
      })}
    </View>
  </View>;
}

export function Navigation() {
  const { cores, escuro, mensagem, avisar } = useMani();
  const [ativa, setAtiva] = useState<keyof TabParams>('Inicio');
  const gesto = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_e, g) => Platform.OS === 'web' && g.x0 < 24 && g.dx > 24 && Math.abs(g.dy) < 16 && ref.canGoBack(),
    onPanResponderRelease: (_e, g) => { if (g.dx > 64 && Math.abs(g.dy) < 40 && ref.canGoBack()) ref.goBack(); },
  }), []);
  const base = escuro ? DarkTheme : DefaultTheme;
  return <View style={{ flex: 1, backgroundColor: cores.fundo }} {...gesto.panHandlers}>
    <NavigationContainer ref={ref} onReady={() => {
      const estado = ref.getRootState();
      const principal = estado?.routes.find(r => r.name === 'Principal');
      const aba = principal?.state?.routes[principal.state.index ?? 0]?.name;
      if (aba && aba in icones) setAtiva(aba as keyof TabParams);
      else if (estado) setAtiva(abaDaFicha[estado.routes[estado.index]?.name] ?? 'Inicio');
    }} onStateChange={estado => {
      const principal = estado?.routes.find(r => r.name === 'Principal');
      const aba = principal?.state?.routes[principal.state.index ?? 0]?.name;
      if (aba && aba in icones) setAtiva(aba as keyof TabParams);
      else if (estado) setAtiva(abaDaFicha[estado.routes[estado.index]?.name] ?? 'Inicio');
    }} theme={{ ...base, colors: { ...base.colors, primary: cores.primario, background: cores.fundo, card: cores.superficie, text: cores.texto, border: cores.linha } }} linking={{
      prefixes: ['mani://'], config: { screens: { Principal: { screens: { Inicio: '', Locais: 'locais', Buscar: 'buscar', Salvos: 'salvos', Perfil: 'perfil' } }, Soro: 'soro', Medicamento: 'medicamento/:id', Unidade: 'unidade/:id', Fontes: 'fontes', Privacidade: 'privacidade', Expansao: 'sobre' } },
    }}>
      <Stack.Navigator screenOptions={{ headerShadowVisible: false, headerTintColor: cores.primario, headerStyle: { backgroundColor: cores.fundo }, headerTitleStyle: { fontFamily: 'ManiTitulo' }, headerBackButtonDisplayMode: 'minimal', gestureEnabled: true, contentStyle: { backgroundColor: cores.fundo } }}>
        <Stack.Screen name="Principal" component={Abas} options={{ headerShown: false }} />
        <Stack.Screen name="Soro" component={Soro} options={{ title: 'Soro e atendimento' }} />
        <Stack.Screen name="Medicamento" component={MedicamentoDetalhe} options={{ title: 'Farmácia Popular' }} />
        <Stack.Screen name="Unidade" component={UnidadeDetalhe} options={{ title: 'Unidade de referência' }} />
        <Stack.Screen name="Fontes" component={Fontes} options={{ title: 'Fontes e atualização' }} />
        <Stack.Screen name="Privacidade" component={Privacidade} options={{ title: 'Privacidade' }} />
        <Stack.Screen name="Expansao" component={Expansao} options={{ title: 'Sobre a Mani' }} />
      </Stack.Navigator>
    </NavigationContainer>
    <BarraInferior ativa={ativa} />
    {!!mensagem && <View accessibilityLiveRegion="polite" style={[estilos.mensagem, { backgroundColor: cores.suave, borderColor: cores.linha }]}><Text style={{ color: cores.texto, fontSize: 15, lineHeight: 22, flex: 1 }}>{mensagem}</Text><Pressable onPress={() => avisar('')} accessibilityRole="button" accessibilityLabel="Fechar mensagem" style={estilos.fechar}><Icone nome="close-outline" tamanho={24} /></Pressable></View>}
  </View>;
}
const estilos = StyleSheet.create({
  central: { minWidth: 52, minHeight: 36, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  mensagem: { position: 'absolute', bottom: 92, left: 16, right: 16, maxWidth: 640, alignSelf: 'center', padding: 16, borderRadius: 14, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  fechar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
