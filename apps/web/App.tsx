/*
THESIS: A Mani encurta o caminho entre uma necessidade e o serviço público.
OWN-WORLD: kit Colheita aprovado; ameixa, terracota, folha, papel, Rubik e mascote original.
STORY: escolher uma necessidade, conferir a fonte, encontrar o caminho.
FIRST VIEWPORT: marca Colheita, pergunta clara, acesso urgente a Soro e Farmácia Popular.
FORM: sinalização pública, direção 5, seed bba2d1d2; padrão de cinco abas solicitado pelo usuário prevalece.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
*/
import 'react-native-gesture-handler';
import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { View, useColorScheme } from 'react-native';
import { CarregandoMarca } from './src/Brand';
import { ManiProvider, useMani } from './src/context';
import { Navigation } from './src/Navigation';
import { LocalizacaoProvider } from './src/LocalizacaoContext';
import { ConversaProvider } from './src/ConversaContext';

function Conteudo() {
  const { cores, escuro } = useMani();
  return <SafeAreaView style={{ flex: 1, backgroundColor: cores.fundo }} edges={['top', 'left', 'right']}><StatusBar style={escuro ? 'light' : 'dark'} /><Navigation /></SafeAreaView>;
}
export default function App() {
  const [fontesCarregadas, erroFonte] = useFonts({ ManiTitulo: require('./assets/brand/tipografia/Rubik-Bold.ttf'), ManiTexto: require('./assets/brand/tipografia/Rubik-Regular.ttf') });
  const escuro = useColorScheme() === 'dark';
  if (!fontesCarregadas && !erroFonte) return <View style={{ flex: 1, backgroundColor: escuro ? '#241B2D' : '#FAF5EA', alignItems: 'center', justifyContent: 'center' }}><CarregandoMarca escuro={escuro} /></View>;
  return <GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><ManiProvider><ConversaProvider><LocalizacaoProvider><Conteudo /></LocalizacaoProvider></ConversaProvider></ManiProvider></SafeAreaProvider></GestureHandlerRootView>;
}
