import React, { useMemo, useState } from 'react';
import { Animated, Image, PanResponder, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { createNavigationContainerRef, DarkTheme, DefaultTheme, NavigationContainer, StackActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootParams, TabParams } from './navigation-types';
import { Buscar, Expansao, Fontes, Inicio, Locais, MedicamentoDetalhe, Perfil, Privacidade, Salvos, Soro, UnidadeDetalhe } from './screens';
import {DoseCerta} from './ProgramasSaude';
import { useMani } from './context';
import { Icone, IconeNome } from './ui';
import { Farmacias, LocaisBrasil, FichaRede } from './RedeScreens';
import { GuiaMani, ContatosRapidos, Vacinacao } from './GuiaScreens';
import { AssinaturaMarca } from './Brand';
import { CalendarioSaude } from './CalendarioScreen';
import { CompararConversa } from './CompararConversa';
import { AvisoNovaVersao } from './AtualizacaoApp';
import { relevo, usePressao, superficieVidro } from './efeitos';

const Tabs = createBottomTabNavigator<TabParams>();
const Stack = createNativeStackNavigator<RootParams>();
const ref = createNavigationContainerRef<RootParams>();
const icones: Record<keyof TabParams, [IconeNome, IconeNome]> = {
  Inicio: ['home-outline', 'home'], Locais: ['location-outline', 'location'],
  Buscar: ['search-outline', 'search'], Salvos: ['bookmark-outline', 'bookmark'],
  Mani: ['chatbubble-ellipses-outline','chatbubble-ellipses'],
  Perfil: ['person-outline', 'person'],
};
const abasVisiveis: (keyof TabParams)[] = ['Inicio','Locais','Mani','Buscar','Perfil'];
const abaDaFicha: Record<string, keyof TabParams> = { Medicamento: 'Buscar', Unidade: 'Locais', Soro: 'Inicio', Fontes: 'Perfil', Privacidade: 'Perfil', Expansao: 'Perfil', Rede:'Locais', Farmacias:'Locais', LocalRede:'Locais', Mani:'Inicio', Contatos:'Inicio', Vacinas:'Inicio',DoseCerta:'Buscar' };

function Abas() {
  return <Tabs.Navigator tabBar={() => null} screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="Inicio" component={Inicio} options={{ title: 'Início' }} />
    <Tabs.Screen name="Locais" component={LocaisBrasil} options={{ title: 'Locais' }} />
    <Tabs.Screen name="Mani" component={GuiaMani} options={{ title: 'Fale com a Mani' }} />
    <Tabs.Screen name="Buscar" component={Buscar} options={{ title: 'Buscar' }} />
    <Tabs.Screen name="Salvos" component={Salvos} options={{ title: 'Salvos' }} />
    <Tabs.Screen name="Perfil" component={Perfil} options={{ title: 'Perfil' }} />
  </Tabs.Navigator>;
}

const dicaWeb=(texto:string)=>Platform.OS==='web'?{title:texto}:{};
function MenuLateral({ativa,recolhido}:{ativa:keyof TabParams;recolhido:boolean}) {
  const {cores,escuro,abrir,escalaTexto}=useMani();
  const {height}=useWindowDimensions();
  const ir=(nome:keyof TabParams)=>{if(ref.isReady())ref.dispatch(StackActions.popTo('Principal',{screen:nome}));};
  return <View nativeID="mani-menu" accessibilityLabel="Menu lateral" style={{width:(recolhido?88:280)*escalaTexto,height:Math.max(0,height-24),minHeight:0,marginVertical:12,marginLeft:12,flexShrink:0,backgroundColor:cores.superficie,borderRightWidth:1,borderColor:cores.linha}}><ScrollView style={{flex:1,minHeight:0}} contentContainerStyle={{padding:recolhido?12:20,gap:16,flexGrow:1}}>
    <View style={{paddingVertical:12,alignItems:recolhido?'center':'flex-start'}}>{recolhido?<SimboloMani escuro={escuro} tamanho={40}/>:<AssinaturaMarca escuro={escuro}/>}</View>
    <View accessibilityRole="tablist" style={{gap:4}}>{abasVisiveis.filter(n=>n!=='Perfil').map(nome=><Pressable {...dicaWeb(nome==='Mani'?'Fale com a Mani':nome==='Inicio'?'Início':nome)} key={nome} accessibilityRole="tab" accessibilityLabel={nome==='Inicio'?'Início':nome} aria-selected={ativa===nome} onPress={()=>ir(nome)} style={({pressed})=>({minHeight:48,padding:12,borderRadius:14,gap:recolhido?0:12,flexDirection:'row',alignItems:'center',justifyContent:recolhido?'center':'flex-start',backgroundColor:ativa===nome||pressed?cores.suave:'transparent'})}>{nome==='Mani'?<SimboloMani escuro={escuro}/>:<Icone nome={icones[nome][ativa===nome?1:0]}/>}{!recolhido&&<Text style={{fontFamily:ativa===nome?'ManiTitulo':'ManiTexto',fontSize:16*escalaTexto,lineHeight:22*escalaTexto,flexShrink:1,color:cores.texto}}>{nome==='Inicio'?'Início':nome==='Mani'?'Fale com a Mani':nome}</Text>}</Pressable>)}</View>
    <View style={{borderTopWidth:1,borderColor:cores.linha,paddingTop:16,gap:8}}>{[
      {nome:'Vacinação',icone:'medkit-outline',tela:'Vacinas'},
      {nome:'Campanhas',icone:'calendar-outline',tela:'Campanhas'},
      {nome:'Contatos',icone:'call-outline',tela:'Contatos'},
    ].map(a=><Pressable {...superficieVidro} {...dicaWeb(a.nome)} key={a.tela} accessibilityRole="button" accessibilityLabel={a.nome} onPress={()=>ref.navigate(a.tela as 'Vacinas'|'Contatos'|'Campanhas')} style={{minHeight:50,padding:12,flexDirection:'row',alignItems:'center',justifyContent:recolhido?'center':'flex-start',gap:recolhido?0:12}}><Icone nome={a.icone as IconeNome}/>{!recolhido&&<Text style={{fontFamily:'ManiTexto',fontSize:15*escalaTexto,lineHeight:21*escalaTexto,flexShrink:1,color:cores.texto}}>{a.nome}</Text>}</Pressable>)}</View>
    <View style={{flex:1}}/>
    <Pressable {...superficieVidro} {...dicaWeb('Ligar SAMU 192')} accessibilityRole="button" accessibilityLabel="Ligar SAMU 192" onPress={()=>abrir('tel:192')} style={{padding:recolhido?8:14,minHeight:50,borderRadius:14,backgroundColor:cores.perigoFundo,flexDirection:recolhido?'column':'row',alignItems:'center',gap:recolhido?4:10}}><Icone nome="call" cor={cores.perigo}/><Text style={{fontFamily:'ManiTitulo',fontSize:14*escalaTexto,lineHeight:20*escalaTexto,flexShrink:1,color:cores.perigo}}>{recolhido?'192':'SAMU 192'}</Text></Pressable>
    <Pressable {...dicaWeb('Perfil')} accessibilityRole="tab" accessibilityLabel="Perfil" aria-selected={ativa==='Perfil'} onPress={()=>ir('Perfil')} style={{padding:14,minHeight:50,borderRadius:14,backgroundColor:ativa==='Perfil'?cores.suave:'transparent',flexDirection:'row',justifyContent:recolhido?'center':'flex-start',gap:recolhido?0:12}}><Icone nome="person-outline"/>{!recolhido&&<Text style={{fontFamily:'ManiTexto',fontSize:14*escalaTexto,lineHeight:20*escalaTexto,flexShrink:1,color:cores.texto}}>Perfil</Text>}</Pressable>
  </ScrollView></View>;
}

function SimboloMani({escuro,tamanho=32,selecionado=false}:{escuro:boolean;tamanho?:number;selecionado?:boolean}) {
  return <Image accessible={false} source={selecionado?require('../assets/brand/marca/mono-branca/simbolo.png'):escuro?require('../assets/brand/marca/fundo-escuro/simbolo.png'):require('../assets/brand/marca/fundo-claro/simbolo.png')} style={{width:tamanho,height:tamanho}} resizeMode="contain"/>;
}
function AbaDoDock({nome,ativa}:{nome:keyof TabParams;ativa:keyof TabParams}){
  const {cores,escuro,escalaTexto}=useMani(),toque=usePressao();
  const selecionada=ativa===nome,central=nome==='Mani',titulo=nome==='Inicio'?'Início':nome;
  return <Animated.View style={[{flex:1},toque.estilo]}><Pressable accessibilityRole="tab" accessibilityLabel={titulo} accessibilityState={{selected:selecionada}} aria-selected={selecionada} onPressIn={toque.pressionar} onPressOut={toque.soltar} onPress={()=>{if(ref.isReady())ref.dispatch(StackActions.popTo('Principal',{screen:nome}));}} style={{minHeight:82,alignItems:'center',justifyContent:'center',gap:7}}>
    <View style={{height:60,justifyContent:'center',alignItems:'center'}}>{central?<View style={[{width:60,height:60,borderRadius:30,backgroundColor:selecionada?'#B95335':'#34283F',alignItems:'center',justifyContent:'center'},relevo(escuro,true)]}><SimboloMani escuro tamanho={40} selecionado={selecionada}/></View>:<View style={{width:48,height:40,borderRadius:14,alignItems:'center',justifyContent:'center',backgroundColor:selecionada?cores.suave:'transparent'}}><Icone nome={icones[nome][selecionada?1:0]} tamanho={24} cor={selecionada?cores.primario:cores.secundario}/></View>}</View>
    <Text style={{fontFamily:selecionada||central?'ManiTitulo':'ManiTexto',fontSize:13*escalaTexto,lineHeight:17*escalaTexto,maxWidth:'100%',textAlign:'center',color:selecionada||central?cores.primario:cores.secundario}}>{titulo}</Text>
  </Pressable></Animated.View>;
}
function BarraInferior({ ativa }: { ativa: keyof TabParams }) {
  const {cores,escuro,escalaTexto}=useMani(),insets=useSafeAreaInsets();
  return <View style={{backgroundColor:cores.fundo,paddingHorizontal:escalaTexto>1?4:12,paddingTop:12,paddingBottom:Math.max(insets.bottom,12)}}><View nativeID="mani-dock" accessibilityRole="tablist" style={[{width:'100%',maxWidth:680,alignSelf:'center',flexDirection:'row',alignItems:'center',paddingHorizontal:escalaTexto>1?0:6,paddingVertical:8,borderRadius:28,backgroundColor:cores.superficie},relevo(escuro,true)]}>{abasVisiveis.map(nome=><AbaDoDock key={nome} nome={nome} ativa={ativa}/>)}</View></View>;
}

export function Navigation() {
  const { cores, escuro, mensagem, avisar,escalaTexto,leitura } = useMani();
  const [ativa, setAtiva] = useState<keyof TabParams>('Inicio');
  const [menuRecolhido,setMenuRecolhido]=useState(false);
  const {width}=useWindowDimensions();
  const desktop=Platform.OS==='web'&&width>=1000;
  const [telaAtual,setTelaAtual]=useState('Principal');
  const gesto = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_e, g) => Platform.OS === 'web' && g.x0 < 24 && g.dx > 24 && Math.abs(g.dy) < 16 && ref.canGoBack(),
    onPanResponderRelease: (_e, g) => { if (g.dx > 64 && Math.abs(g.dy) < 40 && ref.canGoBack()) ref.goBack(); },
  }), []);
  const base = escuro ? DarkTheme : DefaultTheme;
  return <View nativeID={leitura.altoContraste?'mani-leitura-reforcada':'mani-interface'} style={{ flex: 1, backgroundColor: cores.fundo,flexDirection:desktop?'row':'column' }} {...gesto.panHandlers}>
    {desktop&&<MenuLateral ativa={ativa} recolhido={menuRecolhido}/>}
    <View style={{flex:1,minWidth:0}}>
    {desktop&&<View nativeID="mani-cabecalho" style={{marginHorizontal:20,marginTop:12,marginBottom:4,paddingHorizontal:18,paddingVertical:12,borderRadius:20,backgroundColor:cores.superficie,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:16}}><Pressable {...superficieVidro} {...dicaWeb(menuRecolhido?'Expandir menu lateral':'Recolher menu lateral')} accessibilityRole="button" accessibilityLabel={menuRecolhido?'Expandir menu lateral':'Recolher menu lateral'} accessibilityState={{expanded:!menuRecolhido}} aria-expanded={!menuRecolhido} onPress={()=>setMenuRecolhido(v=>!v)} style={{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:14}}><Icone nome={menuRecolhido?'menu-outline':'chevron-back-outline'}/></Pressable><View style={{flex:1,minWidth:0}}><Text style={{fontFamily:'ManiTitulo',fontSize:15*escalaTexto,color:cores.texto}}>Cuidado que cria raízes.</Text><Text style={{fontFamily:'ManiTexto',fontSize:13*escalaTexto,color:cores.secundario}}>Informação pública, perto de você.</Text></View><Pressable {...superficieVidro} accessibilityRole="button" accessibilityLabel="Sobre o projeto" onPress={()=>ref.isReady()&&ref.navigate('Expansao')} style={{padding:12,borderRadius:16,flexDirection:'row',gap:8,alignItems:'center'}}><Icone nome="information-circle-outline"/><Text style={{fontFamily:'ManiTexto',fontSize:14*escalaTexto,color:cores.texto}}>Sobre</Text></Pressable></View>}
    <NavigationContainer ref={ref} onReady={() => {
      const estado = ref.getRootState();
      setTelaAtual(estado?.routes[estado.index]?.name??'Principal');
      const principal = estado?.routes.find(r => r.name === 'Principal');
      const aba = principal?.state?.routes[principal.state.index ?? 0]?.name;
      if (estado?.routes[estado.index]?.name === 'Principal' && aba && aba in icones) setAtiva(aba==='Salvos'?'Perfil':aba as keyof TabParams);
      else if (estado) setAtiva(abaDaFicha[estado.routes[estado.index]?.name] ?? 'Inicio');
    }} onStateChange={estado => {
      setTelaAtual(estado?.routes[estado.index]?.name??'Principal');
      const principal = estado?.routes.find(r => r.name === 'Principal');
      const aba = principal?.state?.routes[principal.state.index ?? 0]?.name;
      if (estado?.routes[estado.index]?.name === 'Principal' && aba && aba in icones) setAtiva(aba==='Salvos'?'Perfil':aba as keyof TabParams);
      else if (estado) setAtiva(abaDaFicha[estado.routes[estado.index]?.name] ?? 'Inicio');
    }} theme={{ ...base, colors: { ...base.colors, primary: cores.primario, background: cores.fundo, card: cores.superficie, text: cores.texto, border: cores.linha } }} linking={{
      prefixes: ['mani://'], config: { screens: { Principal: { screens: { Inicio: '', Locais: 'locais', Mani:'mani', Buscar: 'buscar', Salvos: 'salvos', Perfil: 'perfil' } }, Soro: 'soro', Medicamento: 'medicamento/:id', Unidade: 'unidade/:id', Fontes: 'fontes', Privacidade: 'privacidade', Expansao: 'sobre',Farmacias:'farmacias',Rede:'rede',LocalRede:'local/:uf/:id',Contatos:'contatos',Vacinas:'vacinas',DoseCerta:'dose-certa',Campanhas:'campanhas',CompararChat:'comparar-chat' } },
    }}>
      <Stack.Navigator screenOptions={{ headerShadowVisible: false, headerTintColor: cores.primario, headerStyle: { backgroundColor: cores.fundo }, headerTitleStyle: { fontFamily: 'ManiTitulo',fontSize:18*escalaTexto }, headerBackButtonDisplayMode: 'minimal', gestureEnabled: true, contentStyle: { backgroundColor: cores.fundo } }}>
        <Stack.Screen name="Principal" component={Abas} options={{ headerShown: false }} />
        <Stack.Screen name="Soro" component={Soro} options={{ title: 'Soro e atendimento' }} />
        <Stack.Screen name="Medicamento" component={MedicamentoDetalhe} options={{ title: 'Farmácia Popular' }} />
        <Stack.Screen name="Unidade" component={UnidadeDetalhe} options={{ title: 'Unidade de referência' }} />
        <Stack.Screen name="Fontes" component={Fontes} options={{ title: 'Fontes e atualização' }} />
        <Stack.Screen name="Privacidade" component={Privacidade} options={{ title: 'Privacidade' }} />
        <Stack.Screen name="Expansao" component={Expansao} options={{ title: 'Sobre a Mani' }} />
        <Stack.Screen name="Farmacias" component={Farmacias} options={{title:'Farmácias participantes'}}/>
        <Stack.Screen name="Rede" component={LocaisBrasil} options={{title:'Rede de saúde'}}/>
        <Stack.Screen name="LocalRede" component={FichaRede} options={{title:'Ficha do local'}}/>
        <Stack.Screen name="Contatos" component={ContatosRapidos} options={{title:'Contatos rápidos'}}/>
        <Stack.Screen name="Vacinas" component={Vacinacao} options={{title:'Vacinação e campanhas'}}/>
        <Stack.Screen name="DoseCerta" component={DoseCerta} options={{title:'Aqui Tem Dose Certa'}}/>
        <Stack.Screen name="Campanhas" component={CalendarioSaude} options={{title:'Campanhas do mês'}}/>
        <Stack.Screen name="CompararChat" component={CompararConversa} options={{title:'Jeitos de conversar'}}/>
      </Stack.Navigator>
    </NavigationContainer>
    {!!mensagem && <View accessibilityLiveRegion="polite" style={[estilos.mensagem, { backgroundColor: cores.suave, borderColor: cores.linha }]}><Text style={{ color: cores.texto, fontSize: 15*escalaTexto, lineHeight: 22*escalaTexto, flex: 1 }}>{mensagem}</Text><Pressable onPress={() => avisar('')} accessibilityRole="button" accessibilityLabel="Fechar mensagem" style={estilos.fechar}><Icone nome="close-outline" tamanho={24} /></Pressable></View>}
    <AvisoNovaVersao/>
    {!desktop&&<BarraInferior ativa={ativa} />}
    </View>
  </View>;
}
const estilos = StyleSheet.create({
  central: { width: 54, height: 54, borderRadius: 27, justifyContent: 'center', alignItems: 'center' },
  mensagem: { width:'95%', maxWidth: 640, alignSelf: 'center', marginVertical:8, padding: 16, borderRadius: 14, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  fechar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
