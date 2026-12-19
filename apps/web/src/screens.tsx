import React, { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { medicamentos, unidades, FONTE_FARMACIA, FONTE_SORO, FONTE_SOCORROS, VERSAO_BASE, CONSULTADO_EM, expansao } from './catalog';
import { buscarMedicamentos, dataBrasileira, filtrarUnidades, formatarDistancia, rotaEndereco, telefoneUri } from './domain';
import { useMani } from './context';
import { AtalhoServico, Botao, Campo, Carregando, Icone, Linha, Pagina, Texto, Vazio, s } from './ui';
import { RootParams, TabParams } from './navigation-types';
import { FarmaciasDoMedicamento } from './RedeScreens';
import { AssinaturaMarca } from './Brand';
import { redeMetadata } from './rede-domain';
import calendarioVacinal from '../../../data/vacinacao.json';
import doseCerta from '../../../data/dose-certa.json';
import { FONTE_HISTORIA, HISTORIA_MANI } from './voz';
import { TransparenciaBase } from './TransparenciaBase';
import { ChecklistRetirada } from './ChecklistRetirada';
import { OuvirFicha } from './OuvirFicha';
import { CompartilharMedicamento,CompartilharSoro } from './CompartilharFicha';
import { leituraMedicamento,leituraSoro } from './leitura-domain';
import { AjustesLeitura } from './AjustesLeitura';
import { Mascote } from './Mascote';
import { ControleVersao } from './AtualizacaoApp';
import { DadosNoAparelho } from './DadosNoAparelho';
import { superficieVidro } from './efeitos';
import { useLocalizacaoAutomatica } from './LocalizacaoContext';

const useNav = () => useNavigation<NativeStackNavigationProp<RootParams>>();

function Fonte({ url, data, pagina }: { url: string; data: string; pagina?: number }) {
  const { cores, abrir } = useMani();
  return <View style={s.grupo}><Texto tipo="small" cor={cores.secundario}>Fonte oficial · referência de {dataBrasileira(data)}{pagina ? ` · página ${pagina}` : ''}</Texto><Botao titulo="Abrir fonte oficial" tonal icone="open-outline" onPress={() => abrir(url)} /></View>;
}

export function Inicio() {
  const nav = useNav(), { cores, escuro } = useMani();
  const {width,height}=useWindowDimensions();
  const compacta=width<700&&height<800;
  const geo = useLocalizacaoAutomatica();
  const proximas = geo.posicao ? filtrarUnidades(unidades, '', '', geo.posicao).filter(u => u.distancia !== null && u.distancia <= 50) : [];
  return <Pagina atualizar>
    {(Platform.OS!=='web'||width<1000)&&<AssinaturaMarca escuro={escuro}/>}
    <View style={{ gap: 8 }}><Texto tipo="title">O que você precisa?</Texto><Texto cor={cores.secundario}>Encontre o caminho até os serviços públicos de saúde.</Texto></View>
    <View style={[local.emergencia, { backgroundColor: cores.perigoFundo }]}><View style={{ flex: 1, minWidth: 160 }}><Texto tipo="label" cor={cores.perigo}>Acidente com animal peçonhento?</Texto><Pressable accessibilityRole="button" accessibilityLabel="Preciso de soro" onPress={() => nav.navigate('Soro')} style={{ minHeight: 48, justifyContent: 'center',alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:2 }}><Texto tipo="label" cor={cores.perigo}>Consultar unidades</Texto><Icone nome="arrow-forward" cor={cores.perigo} tamanho={18}/></Pressable></View><BotaoSAMU /></View>
    {!compacta&&<Botao titulo="Emergência e contatos públicos" tonal icone="call-outline" onPress={()=>nav.navigate('Contatos')}/>}<View style={{flexDirection:'row',flexWrap:'wrap',gap:12}}>{[
      {titulo:'Remédios',detalhe:'Elenco e documentos',icone:'medical-outline',acao:()=>nav.navigate('Principal',{screen:'Buscar'})},
      {titulo:'Farmácias',detalhe:'Na sua região',icone:'location-outline',acao:()=>nav.navigate('Farmacias',{})},
      {titulo:'Unidades do SUS',detalhe:'Brasil inteiro',icone:'business-outline',acao:()=>nav.navigate('Rede',{})},
      {titulo:'Vacinação',detalhe:'Atualizações oficiais',icone:'medkit-outline',acao:()=>nav.navigate('Vacinas')},
    ].map(a=><AtalhoServico key={a.titulo} titulo={a.titulo} detalhe={a.detalhe} icone={a.icone as 'medical-outline'} onPress={a.acao}/>)}</View>
    <Linha titulo="Campanhas do mês" detalhe="Janeiro Branco, Setembro Amarelo e outros cuidados ao longo do ano" icone="calendar-outline" onPress={()=>nav.navigate('Campanhas')}/>
    <View style={[local.regiao, { backgroundColor: cores.suave }]}><Icone nome="location-outline" tamanho={20} /><View style={{ flex: 1 }}><Texto tipo="label">{geo.status === 'localizando' ? 'Encontrando sua região…' : geo.posicao ? `${proximas.length} ${proximas.length === 1 ? 'referência de soro até 50 km' : 'referências de soro até 50 km'}` : 'Encontre atendimento na sua região'}</Texto><Texto tipo="small" cor={cores.secundario}>{geo.posicao ? 'Distância em linha reta · referências de soro em MT' : 'Permita a localização ou escolha uma cidade em Locais.'}</Texto></View></View>
    {geo.posicao && proximas.length > 0 && <View>{proximas.slice(0, 2).map(u => <Linha key={u.id} titulo={u.nome} detalhe={`${u.municipio} · ${formatarDistancia(u.distancia!)}`} icone="business-outline" onPress={() => nav.navigate('Unidade', { id: u.id })} />)}<Botao titulo="Ver locais próximos" tonal icone="location-outline" onPress={() => nav.navigate('Principal', { screen: 'Locais' })} /></View>}
    <Pressable {...superficieVidro} accessibilityRole="button" accessibilityLabel="Buscar medicamentos no Farmácia Popular" onPress={() => nav.navigate('Principal', { screen: 'Buscar' })} style={({ pressed }) => [local.destaque, { backgroundColor: cores.primario, opacity: pressed ? .85 : 1 }]}>
      <View style={s.row}><Icone nome="medical-outline" cor={cores.branco} tamanho={32} /><Texto tipo="label" cor={cores.branco}>Farmácia Popular</Texto></View>
      <Texto tipo="heading" cor={cores.branco}>Seu remédio pode{ '\n' }estar aqui.</Texto>
      <View style={[local.chamada, { backgroundColor: cores.destaque }]}><Texto tipo="label" cor="#34283F">Buscar medicamento</Texto><Icone nome="arrow-forward" cor="#34283F" tamanho={20} /></View>
    </Pressable>
    <View><Linha titulo="Preciso de soro" detalhe="Unidades de referência para acidentes com animais peçonhentos." icone="shield-checkmark-outline" onPress={() => nav.navigate('Soro')} /><Linha titulo="Encontrar uma unidade" detalhe="Endereço, telefone e como chegar às unidades cadastradas." icone="location-outline" onPress={() => nav.navigate('Principal', { screen: 'Locais' })} /></View>
    <View style={[s.row, { alignItems: 'center' }]}><Mascote /><View style={{ flex: 1, minWidth: 180, gap: 12 }}><Texto tipo="heading">Uma Mani com mais caminhos</Texto><Texto cor={cores.secundario}>Vacinação e serviços nacionais já estão aqui. Doações e direitos são os próximos caminhos.</Texto></View></View><Botao titulo="Conhecer os próximos módulos" tonal icone="arrow-forward-outline" onPress={() => nav.navigate('Expansao')} />
    <View style={local.base}><Icone nome="cloud-offline-outline" tamanho={22} /><View style={{ flex: 1 }}><Texto tipo="label">Informação para levar com você</Texto><Texto tipo="small" cor={cores.secundario}>Soro e medicamentos ficam disponíveis na web depois da instalação do cache. Os pacotes regionais ficam offline após consulta; mapas precisam de internet.</Texto></View></View>
  </Pagina>;
}

function BotaoSAMU() { const { abrir } = useMani(); return <Botao titulo="192" perigo icone="call" onPress={() => abrir('tel:192')} />; }

export function Buscar() {
  const rotaBusca=useRoute<RouteProp<TabParams,'Buscar'>>();
  const [consulta, setConsulta] = useState(rotaBusca.params?.consulta??'');
  useEffect(()=>{if(rotaBusca.params?.consulta)setConsulta(rotaBusca.params.consulta);},[rotaBusca.params?.consulta]);
  const { cores } = useMani(), nav = useNav();
  const resultados = useMemo(() => buscarMedicamentos(medicamentos, consulta), [consulta]);
  return <Pagina atualizar><View style={s.grupo}><Texto tipo="title">Encontre seu{ '\n' }medicamento.</Texto><Texto cor={cores.secundario}>Consulte o elenco do Farmácia Popular e veja o que levar para a retirada.</Texto></View>
    <Campo label="Nome ou princípio ativo" placeholder="Ex.: metformina, losartana…" valor={consulta} mudar={setConsulta} />
    <Texto tipo="small" cor={cores.secundario}>Busca por princípio ativo. Nomes comerciais ainda estão em conferência. Uma busca sem resultado não significa que o SUS não cobre o medicamento.</Texto>
    <View style={[local.regiao, { backgroundColor: cores.suave }]}><Icone nome="checkmark-circle-outline" /><View style={{ flex: 1 }}><Texto tipo="label">Elenco gratuito, conforme as regras</Texto><Texto tipo="small" cor={cores.secundario}>Lista oficial de 31/08/2026 · estoque não informado</Texto></View></View>
    <View style={s.grupo}><Texto tipo="heading">{resultados.length} {resultados.length === 1 ? 'item encontrado' : 'itens encontrados'}</Texto>
      {resultados.length ? resultados.map(m => <Linha key={m.id} titulo={m.apresentacao} detalhe={m.tipo === 'insumo' ? 'Insumo · confira as regras específicas' : 'Farmácia Popular · veja como retirar'} icone="medical-outline" onPress={() => nav.navigate('Medicamento', { id: m.id })} />) : <Vazio titulo="Não encontramos nesta base" detalhe="Tente o princípio ativo que aparece na receita. Você também pode consultar a UBS ou a farmácia municipal: outros programas não estão nesta busca." />}
    </View>
    <Botao titulo="Conhecer o Dose Certa · implantação anunciada" tonal icone="information-circle-outline" onPress={()=>nav.navigate('DoseCerta')}/>
  </Pagina>;
}

export function MedicamentoDetalhe() {
  const { params } = useRoute<RouteProp<RootParams, 'Medicamento'>>();
  const { cores, abrir } = useMani();
  const item = medicamentos.find(m => m.id === params.id);
  if (!item) return <Pagina><Vazio titulo="Item não encontrado" detalhe="Volte à busca para consultar o elenco instalado." /></Pagina>;
  return <Pagina><Texto tipo="title">{item.apresentacao}</Texto><Texto cor={cores.secundario}>Este item consta no elenco consultado do Farmácia Popular. A apresentação e as condições da receita precisam corresponder às regras do programa.</Texto>
    <View style={[local.regiao, { backgroundColor: cores.suave }]}><Icone nome="checkmark-circle-outline" /><Texto tipo="label">Gratuito conforme as regras do programa</Texto></View>
    <OuvirFicha texto={leituraMedicamento(item)}/>
    <ChecklistRetirada key={item.id} apresentacao={item.apresentacao}/>
    <CompartilharMedicamento item={item}/>
    <FarmaciasDoMedicamento medicamentoId={item.id}/>
    <Fonte url={item.fonte} data={item.atualizado_em} /><Fonte url={FONTE_FARMACIA} data={CONSULTADO_EM} />
  </Pagina>;
}

export function Locais() {
  const nav = useNav(), { cores, abrir } = useMani();
  const geo = useLocalizacaoAutomatica();
  const [municipio, setMunicipio] = useState(''), [todaBase, setTodaBase] = useState(false);
  const ordenadas = filtrarUnidades(unidades, '', municipio, geo.posicao);
  const filtrarRaio = !!geo.posicao && !municipio.trim() && !todaBase;
  const resultados = filtrarRaio ? ordenadas.filter(u => u.distancia !== null && u.distancia <= 50) : ordenadas;
  return <Pagina atualizar>
    <View style={s.grupo}><Texto tipo="title">Perto de você.</Texto><Texto cor={cores.secundario}>Referências de soro em Mato Grosso, do lugar mais próximo para o mais distante.</Texto></View>
    {geo.status === 'localizando' && <View style={[local.regiao, { backgroundColor: cores.suave }]}><Carregando /><View style={{ flex: 1 }}><Texto tipo="label">Encontrando sua localização…</Texto><Texto tipo="small" cor={cores.secundario}>Permita o acesso no aviso do navegador ou do aparelho. Você também pode buscar pela cidade.</Texto></View></View>}
    {geo.posicao && <View style={[local.regiao, { backgroundColor: cores.suave }]}><Icone nome="locate-outline" /><View style={{ flex: 1 }}><Texto tipo="label">Localização ativada</Texto><Texto tipo="small" cor={cores.secundario}>Usada somente nesta sessão · distâncias em linha reta{geo.posicao.precisao > 1000 ? ' · localização aproximada' : ''}</Texto></View></View>}
    {(geo.status === 'negada' || geo.status === 'indisponivel') && <Vazio titulo={geo.status === 'negada' ? 'Você pode continuar sem localização' : 'Não conseguimos localizar você'} detalhe={geo.mensagem ?? 'Digite o município para continuar.'} />}
    {!geo.posicao && <View style={s.grupo}><Campo label="Município" placeholder="Ou busque por uma cidade…" valor={municipio} mudar={setMunicipio} /><Botao titulo={geo.status === 'localizando' ? 'Localizando…' : 'Permitir localização'} icone="locate-outline" tonal disabled={geo.status === 'localizando'} onPress={() => geo.solicitar(true)} /></View>}
    <Texto tipo="heading">{geo.status === 'localizando' && !municipio ? 'Buscando sua região' : `${resultados.length} ${resultados.length === 1 ? 'unidade' : 'unidades'}${filtrarRaio ? ' até 50 km' : ' na base'}`}</Texto>
    {geo.status === 'localizando' && !municipio ? null : resultados.length ? resultados.map(u => <Linha key={u.id} titulo={u.nome} detalhe={`${u.municipio} · MT${u.distancia !== null ? ` · ${formatarDistancia(u.distancia)}` : ' · distância indisponível'}`} icone="business-outline" onPress={() => nav.navigate('Unidade', { id: u.id })} />) : <Vazio titulo={filtrarRaio ? 'Ainda não temos referências até 50 km' : 'Ainda não cobrimos este município'} detalhe={filtrarRaio ? 'Nossa base é parcial. Veja toda a base ou escolha uma cidade. Isso não significa que não exista atendimento perto de você.' : 'Nossa cobertura ainda é parcial. Em emergência, ligue 192; consulte também a lista oficial.'} />}
    {geo.posicao && <View style={s.grupo}><Campo label="Município" placeholder="Ou busque por uma cidade…" valor={municipio} mudar={setMunicipio} /><View style={s.row}><Botao titulo="Atualizar minha localização" icone="locate-outline" tonal onPress={() => geo.solicitar(true)} />{!municipio.trim() && <Botao titulo={todaBase ? 'Mostrar até 50 km' : 'Ver toda a base'} icone="list-outline" tonal onPress={() => setTodaBase(v => !v)} />}</View></View>}
    <Texto tipo="small" cor={cores.secundario}>Coordenadas cadastrais do CNES. A distância não é tempo de viagem nem rota. A base não confirma estoque ou atendimento atual.</Texto>
    <Botao titulo="Abrir lista oficial de Mato Grosso" tonal icone="open-outline" onPress={() => abrir(FONTE_SORO)} />
  </Pagina>;
}

export function Soro() {
  const nav = useNav(), { cores, abrir } = useMani();
  const [tipo, setTipo] = useState('cobra'), [municipio, setMunicipio] = useState('');
  const geo = useLocalizacaoAutomatica();
  const resultados = filtrarUnidades(unidades, tipo, municipio, geo.posicao);
  const tipos = [['cobra', 'Cobra'], ['escorpiao', 'Escorpião'], ['aranha', 'Aranha'], ['lagarta', 'Lagarta']];
  return <View style={{ flex: 1 }}><View style={[local.samuFixo, { backgroundColor: cores.perigoFundo }]}><View style={{ flex: 1 }}><Texto tipo="label" cor={cores.perigo}>Acidente com animal peçonhento?</Texto><Texto tipo="small" cor={cores.perigo}>Procure atendimento imediatamente.</Texto></View><BotaoSAMU /></View><Pagina atualizar>
    <Texto tipo="title">Encontre ajuda.</Texto><Texto cor={cores.secundario}>Selecione o tipo de acidente para consultar referências. Quem avalia a necessidade e o tipo de soro é a equipe de saúde.</Texto>
    {geo.posicao&&!resultados.some(u=>u.distancia!==null&&u.distancia<=50)&&<View style={s.grupo}><Vazio titulo="Ainda não temos referências até 50 km" detalhe="As referências verificadas de soro são um piloto de MT. Não viaje até uma unidade distante por esta lista: ligue 192 e procure atendimento local imediatamente."/><Botao titulo="Encontrar pronto atendimento na região" tonal onPress={()=>nav.navigate('Rede',{tipo:'urgencia'})}/></View>}
    <View accessibilityRole="radiogroup" style={s.row}>{tipos.map(([valor, rotulo]) => <Pressable key={valor} accessibilityRole="radio" accessibilityState={{ checked: tipo === valor }} aria-checked={tipo===valor} onPress={() => setTipo(valor)} style={[local.chip, { backgroundColor: tipo === valor ? cores.primario : cores.superficie, borderColor: cores.linha }]}><Texto tipo="label" cor={tipo === valor ? cores.branco : cores.texto}>{rotulo}</Texto></Pressable>)}</View>
    <Campo label="Filtrar por município" placeholder="Digite sua cidade" valor={municipio} mudar={setMunicipio} />
    <Texto tipo="small" cor={cores.secundario}>Cobertura parcial · fonte publicada em 03/07/2026 · estoque não confirmado · distâncias em linha reta quando a localização está ativa</Texto>
    {resultados.length ? resultados.map(u => <Linha key={u.id} titulo={u.nome} detalhe={`${u.municipio} · MT${u.distancia !== null ? ` · ${formatarDistancia(u.distancia)}` : ''}`} icone="business-outline" onPress={() => nav.navigate('Unidade', { id: u.id })} />) : <Vazio titulo={tipo === 'lagarta' ? 'Referências para lagarta ainda não verificadas' : 'Nenhuma referência nesta seleção'} detalhe="Não interprete essa ausência como falta de atendimento. Ligue 192 em emergência e consulte a lista oficial." />}
    <View style={s.grupo}><Texto tipo="heading">Enquanto busca atendimento</Texto><Texto>Procure atendimento médico imediatamente. Se não atrasar a ida ao serviço de saúde, lave o local com água e sabão e mantenha a pessoa em repouso.</Texto><Texto>Não faça torniquete, não corte ou sugue a lesão e não aplique substâncias caseiras no local.</Texto><Texto tipo="small" cor={cores.secundario}>Resumo das orientações do Ministério da Saúde para acidentes com animais peçonhentos. Siga as instruções do atendimento de emergência.</Texto><Fonte url={FONTE_SOCORROS} data={CONSULTADO_EM} /></View>
    <Botao titulo="Consultar lista oficial de unidades" tonal icone="open-outline" onPress={() => abrir(FONTE_SORO)} />
  </Pagina></View>;
}

export function UnidadeDetalhe() {
  const { params } = useRoute<RouteProp<RootParams, 'Unidade'>>();
  const { cores, salvos, pronto, alternarSalvo, abrir } = useMani();
  const item = unidades.find(u => u.id === params.id);
  if (!item) return <Pagina><Vazio titulo="Unidade não encontrada" detalhe="Volte à lista para consultar as unidades disponíveis." /></Pagina>;
  return <View style={{ flex: 1 }}><View style={[local.samuFixo, { backgroundColor: cores.perigoFundo }]}><Texto tipo="label" cor={cores.perigo}>Em emergência, ligue para o SAMU.</Texto><BotaoSAMU /></View><Pagina>
    <Texto tipo="title">{item.nome}</Texto><Texto tipo="heading">{item.municipio} · {item.uf}</Texto>
    <View style={s.grupo}><Texto>{item.endereco}</Texto><Texto>{item.telefone}</Texto><Botao titulo="Ligar para a unidade" icone="call-outline" onPress={() => abrir(telefoneUri(item.telefone))} /><Botao titulo="Buscar rota pelo endereço" tonal icone="navigate-outline" onPress={() => abrir(rotaEndereco(item))} /><Texto tipo="small" cor={cores.secundario}>Abre um mapa externo e exige internet. O endereço veio da lista oficial; coordenadas cadastrais consultadas no CNES. Confira o destino antes de seguir a rota.</Texto></View>
    <OuvirFicha texto={leituraSoro(item)}/>
    <CompartilharSoro item={item}/>
    <Botao titulo={salvos.includes(item.id) ? 'Remover dos salvos' : 'Salvar unidade neste dispositivo'} tonal disabled={!pronto} icone={salvos.includes(item.id) ? 'bookmark' : 'bookmark-outline'} onPress={() => alternarSalvo(item.id)} />
    <Vazio titulo="Referência não é confirmação de estoque" detalhe="Esta unidade aparece na lista oficial de atendimento. A Mani não confirma disponibilidade atual de soro, horários ou tempo de espera. Ligue antes de se deslocar, sem atrasar uma emergência." />
    <Fonte url={item.fonte} data={item.atualizado_em} pagina={item.fonte_pagina} />{item.coordenadas_fonte && <View style={s.grupo}><Texto tipo="small" cor={cores.secundario}>Coordenadas cadastrais CNES · consultadas em {dataBrasileira(item.coordenadas_consultado_em ?? CONSULTADO_EM)}{item.coordenadas_atualizado_em ? ` · cadastro atualizado em ${dataBrasileira(item.coordenadas_atualizado_em)}` : ''}</Texto><Botao titulo="Consultar cadastro CNES" tonal icone="open-outline" onPress={() => abrir(item.coordenadas_fonte!)} /></View>}<Texto tipo="small" cor={cores.secundario}>A data acima é da publicação da página que disponibiliza o arquivo, não de uma confirmação pela unidade. Consulta realizada em 01/12/2026.</Texto>
  </Pagina></View>;
}

export function Salvos() {
  const { salvos, pronto, cores } = useMani(), nav = useNav();
  const itens = unidades.filter(u => salvos.includes(u.id));
  return <Pagina atualizar><Texto tipo="title">Seus lugares{ '\n' }de referência.</Texto><Texto cor={cores.secundario}>Guarde endereços públicos para encontrar de novo. Salvos ficam apenas neste dispositivo.</Texto>
    {!pronto ? <Carregando /> : itens.length ? itens.map(u => <Linha key={u.id} titulo={u.nome} detalhe={`${u.municipio} · telefone e endereço`} icone="bookmark" onPress={() => nav.navigate('Unidade', { id: u.id })} />) : <Vazio titulo="Seus salvos começam aqui" detalhe="Abra uma unidade em Locais e toque em Salvar unidade. Ela aparecerá nesta lista." />}
  </Pagina>;
}

export function Perfil() {
  const nav = useNav(), { cores, escuro } = useMani();
  const geo = useLocalizacaoAutomatica();
  const proximas = geo.posicao ? filtrarUnidades(unidades, '', '', geo.posicao).filter(u => u.distancia !== null && u.distancia <= 50) : [];
  return <Pagina><View style={s.grupo}><Texto tipo="title">Seu espaço{ '\n' }na Mani.</Texto><Texto cor={cores.secundario}>Você não precisa de conta para buscar informação pública de saúde.</Texto></View>
    <AjustesLeitura/><Botao titulo="Comparar jeitos de conversar" tonal icone="chatbubble-ellipses-outline" onPress={()=>nav.navigate('CompararChat')}/>
    <View><Linha titulo="Emergência e contatos" detalhe="192 · SAMU, 190 · Polícia e outros números" icone="call-outline" onPress={()=>nav.navigate('Contatos')}/><Linha titulo="Salvos" detalhe="Suas referências neste dispositivo" icone="bookmark-outline" onPress={()=>nav.navigate('Principal',{screen:'Salvos'})}/><Linha titulo="Região e cobertura" detalhe="27 UFs · soro em piloto MT" icone="location-outline" onPress={() => nav.navigate('Principal', { screen: 'Locais' })} /><Linha titulo="Fontes e atualização" detalhe="Datas e cobertura de cada fonte" icone="document-text-outline" onPress={() => nav.navigate('Fontes')} /><Linha titulo="Privacidade" detalhe="O que fica no seu dispositivo" icone="lock-closed-outline" onPress={() => nav.navigate('Privacidade')} /><Linha titulo="Fale com a Mani" detalhe="Guia de acesso aos serviços" icone="chatbubble-ellipses-outline" onPress={()=>nav.navigate('Principal',{screen:'Mani'})}/><Linha titulo="Vacinação e campanhas" detalhe="Atualizações dentro da Mani" icone="medkit-outline" onPress={()=>nav.navigate('Vacinas')}/><Linha titulo="Sobre a Mani" detalhe="O que faço, fontes e uso sem internet" icone="information-circle-outline" onPress={() => nav.navigate('Expansao')} /></View>
    <Linha titulo="Campanhas do mês" detalhe="Calendário de conscientização ao longo do ano" icone="calendar-outline" onPress={()=>nav.navigate('Campanhas')}/><Texto tipo="small" cor={cores.secundario}>Aparência acompanha o dispositivo: {escuro ? 'escura' : 'clara'}. Identidade Mani Colheita.</Texto>
  </Pagina>;
}

export function Fontes() {
  const { cores } = useMani();
  return <Pagina atualizar><View style={{width:'100%',maxWidth:760,gap:24}}><Texto tipo="title">Informação com origem.</Texto><Texto cor={cores.secundario}>Cada resultado mostra sua origem e data. Na web, atualizar consulta novamente o pacote regional publicado. Sem conexão, permanece a versão já carregada. O pacote nativo acompanha a versão instalada.</Texto>
    <ControleVersao/><TransparenciaBase/><DadosNoAparelho/><Texto tipo="small" cor={cores.secundario}>O identificador do catálogo local, {VERSAO_BASE}, reúne o elenco de medicamentos e as referências de soro. A rede nacional e as publicações têm datas próprias; esse identificador não é uma data única de atualização de todas as fontes.</Texto>
    <Texto tipo="heading">Medicamentos e insumos</Texto><Texto>41 itens do elenco Farmácia Popular, atualizado em 31/08/2026. Farmácias participantes e unidades do SUS já podem ser consultadas por estado, cidade, nome ou bairro. Nomes comerciais e RENAME ainda não foram incorporados.</Texto><Fonte url={medicamentos[0].fonte} data={medicamentos[0].atualizado_em} />
    <Texto tipo="heading">Rede nacional</Texto><Texto>{`${redeMetadata.totais.farmacias.toLocaleString('pt-BR')} farmácias participantes e ${redeMetadata.totais.unidades.toLocaleString('pt-BR')} unidades com atendimento ao SUS no cadastro consultado, nas 27 UFs. ${redeMetadata.totais.farmacias_com_coordenadas.toLocaleString('pt-BR')} farmácias têm coordenadas cruzadas com o CNES; as demais usam busca pelo endereço no mapa. Não há informação de estoque em tempo real.`}</Texto><Fonte url={redeMetadata.fontes.farmacias} data={redeMetadata.farmacia_atualizado_em}/><Texto tipo="heading">Unidades de soro</Texto><Texto>8 unidades transcritas de uma lista oficial de Mato Grosso, em 7 municípios. Cobertura parcial. As oito unidades têm coordenadas cadastrais do CNES, com fonte na ficha. Nenhuma tem estoque confirmado.</Texto><Fonte url={FONTE_SORO} data="2026-07-03" />
    <Texto tipo="small" cor={cores.secundario}>Rede nacional consultada em {dataBrasileira(redeMetadata.consultado_em)}. Cada conjunto mantém sua própria referência. A validade do conteúdo depende das atualizações dos órgãos responsáveis.</Texto>
    <Texto tipo="heading">Calendário vacinal</Texto><Texto>Resumo por fase da vida, referência {calendarioVacinal.ano_referencia}, versão {calendarioVacinal.versao}. Revisão editorial manual; não é carteira pessoal nem lista completa de indicações. A atualização diária da rede não revisa este resumo.</Texto><Fonte url={calendarioVacinal.fonte} data={calendarioVacinal.revisado_em}/>
    <Texto tipo="heading">Aqui Tem Dose Certa</Texto><Texto>Orientação sobre o anúncio e sua fase de implantação. Participantes e início de atendimento não confirmados pela Mani; revisão editorial manual.</Texto><Fonte url={doseCerta.fonte} data={doseCerta.revisado_em}/>
  </View></Pagina>;
}

export function Privacidade() {
  return <Pagina><Texto tipo="title">Você consulta.{ '\n' }Seus dados ficam com você.</Texto><Texto>A Mani não pede CPF, receita, diagnóstico ou senha gov.br. Não há conta, publicidade, rastreamento ou envio do histórico de buscas pelo aplicativo.</Texto><Texto>Os salvos guardam IDs de unidades públicas neste dispositivo. As bases públicas também podem ficar no cache para uso offline. Não registramos a posição recebida nem o texto digitado na busca como um histórico da Mani.</Texto><Texto>A localização é opcional e solicitada ao entrar no Início, em Locais ou no módulo Soro. O pedido automático ocorre uma vez por sessão; novas tentativas dependem do botão. A posição recebida é comparada no próprio aparelho com as coordenadas públicas das unidades; não enviamos a localização do usuário ao backend da Mani.</Texto><Texto>Os mapas incorporados usam OpenStreetMap ou Google e carregam conteúdo externo, sujeito à política do provedor. O mapa recebe o endereço ou ponto público do local escolhido. Ao traçar rota ou abrir serviços oficiais, você também acessa um serviço externo. O provedor de hospedagem também pode registrar acessos técnicos à versão web.</Texto><Texto>O endereço da página pode incluir códigos do item e da unidade para reabrir o percurso; esses endereços podem ficar no histórico do navegador. Compartilhar ficha inclui o estabelecimento; Compartilhar preparo acrescenta o item e os documentos. A ficha do item inclui o medicamento consultado; a referência de soro inclui os dados públicos da unidade. Esses textos só são preparados para envio quando você escolhe compartilhar; não incluem a conversa, sua posição ou marcações do checklist.</Texto><Texto>A IA opcional funciona em servidor separado, quando configurada. Somente ao tocar em Explicar com IA a mensagem selecionada é enviada ao servidor; o histórico inteiro não é enviado. O modelo ajuda no acolhimento, enquanto os passos de acesso continuam no guia. Urgências não são encaminhadas à IA. O serviço da Mani não grava o conteúdo dessas mensagens; a infraestrutura pode manter registros técnicos de acesso.</Texto><Texto>A leitura opcional usa a voz do sistema, que pode precisar de internet. A Mani não grava áudio.</Texto><Texto>Para remover um salvo, abra sua ficha e toque em Remover dos salvos. Você também pode limpar os dados do aplicativo ou do navegador.</Texto></Pagina>;
}

export function Expansao() {
  const { cores, abrir } = useMani();
  const nav=useNav();
  return <Pagina><Mascote tamanho={180} /><Texto tipo="title">O que é a Mani?</Texto><Texto>Sou a Mani. Reuni caminhos da saúde pública para ajudar você a descobrir serviços, entender o que levar e encontrar onde buscar atendimento. Sou gratuita, independente e não preciso do seu cadastro para ajudar.</Texto><Texto cor={cores.secundario}>Você pode consultar medicamentos, farmácias participantes, unidades do SUS, referências de soro, vacinação, campanhas e contatos públicos. Cadastro não confirma estoque ou atendimento naquele momento.</Texto>
    <View style={s.grupo}><Texto tipo="heading">Como eu posso ajudar?</Texto><Texto>Conte o que precisa em Fale com a Mani, procure um medicamento ou escolha uma cidade em Locais. Eu mostro os caminhos disponíveis e a origem da informação. Não faço diagnóstico, não prescrevo e não substituo a equipe de saúde.</Texto><Botao titulo="Conversar com a Mani" icone="chatbubble-ellipses-outline" onPress={()=>nav.navigate('Principal',{screen:'Mani'})}/></View>
    <View style={s.grupo}><Texto tipo="heading">E quando não tem internet?</Texto><Texto>Depois da primeira abertura com internet, a interface pode ficar salva neste navegador. Consulte ou baixe o estado em Locais para preparar a base regional offline. Você pode ver tamanho, versão e data, atualizar ou remover o pacote. O navegador pode liberar espaço e apagar essa cópia.</Texto><Texto>O guia local e os dados já disponíveis continuam ajudando sem conexão. Mapas, rotas externas, novas notícias e o primeiro download precisam de internet. No aplicativo nativo, a base acompanha a versão instalada.</Texto><Botao titulo="Preparar meu estado offline" tonal icone="download-outline" onPress={()=>nav.navigate('Principal',{screen:'Locais'})}/></View>
    <View style={s.grupo}><Texto tipo="heading">Como chegam as atualizações?</Texto><Texto>Uma rotina diária verifica as fontes conectadas. Dados novos precisam ser publicados nesta versão e recebidos com internet; sem conexão, vale a cópia já salva e sua data. Não há atualização garantida em segundo plano com o aplicativo fechado, nem estoque em tempo real.</Texto><Botao titulo="Ver fontes, datas e cobertura" tonal icone="document-text-outline" onPress={()=>nav.navigate('Fontes')}/></View>
    <View style={s.grupo}><Texto tipo="heading">Quem está por trás das informações?</Texto><Texto>Ministério da Saúde, Farmácia Popular, CNES/DATASUS e referências estaduais sustentam as consultas atuais. Cada conjunto mostra sua fonte e sua data.</Texto><Texto>Queremos reunir também dados públicos da Anvisa, hemocentros, transplantes, Fiocruz e secretarias estaduais e municipais. Cada nova fonte passa por conferência de cobertura, atualização e condições de uso antes de entrar. Isso é planejamento, não uma parceria anunciada.</Texto></View>
    <View style={s.grupo}><Texto tipo="heading">Nossa missão</Texto><Texto>Queremos que todas as pessoas tenham acesso à informação de saúde de forma mais simples. Quem conseguir melhorar este projeto pode adaptar sua identidade e compartilhar os benefícios com outras comunidades, preservando os avisos de autoria e as condições da licença.</Texto><Texto>Código próprio sob AGPL 3.0: queremos que as melhorias continuem abertas, inclusive nas versões modificadas oferecidas pela internet. A licença também permite uso comercial; a implantação da Mani pelo mantenedor é gratuita.</Texto><Botao titulo="Código-fonte e contribuições" tonal icone="code-slash-outline" onPress={()=>abrir('https://github.com/ruanalvesbuilder/mani')}/><Botao titulo="Ler a licença do projeto" tonal icone="document-text-outline" onPress={()=>abrir('https://github.com/ruanalvesbuilder/mani/blob/main/LICENSE')}/><Texto tipo="small" cor={cores.secundario}>O repositório ainda está privado até a abertura pelo mantenedor. Dependências e dados públicos mantêm seus próprios avisos e condições.</Texto></View>
    <View style={s.grupo}><Texto tipo="heading">Cuidado que cria raízes.</Texto><Texto>{HISTORIA_MANI}</Texto><Botao titulo="Conhecer a história da mandioca — Fiocruz" tonal onPress={()=>abrir(FONTE_HISTORIA)}/></View>
    <View>{expansao.map(e => <Linha key={e.titulo} titulo={e.titulo} detalhe={`${e.descricao} Abre o portal oficial.`} icone={e.icone} onPress={() => abrir(e.fonte)} />)}</View>
    <Vazio titulo="Acompanhamento pessoal no canal oficial" detalhe="Carteira de vacinação, histórico e situação em transplantes exigem acesso autorizado no serviço responsável. A Mani não coleta sua senha nem simula essas informações." />
    <Texto tipo="heading">Feita para chegar mais perto</Texto><Texto>Próximas etapas: referências de soro em todo o Brasil, doação de sangue, órgãos e transplantes, direitos e documentos, dados conferidos com serviços de saúde.</Texto><Texto tipo="small" cor={cores.secundario}>Projeto independente de Ruan Alves · AGPL-3.0-only. Mani é inspirada na lenda da origem da mandioca: a raiz que alimenta e sustenta. Fontes dos serviços consultadas em 01/12/2026.</Texto>
  </Pagina>;
}

const local = StyleSheet.create({
  saudacao: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  marca: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  regiao: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 14, alignItems: 'center', flexWrap: 'wrap' },
  destaque: { padding: 26, borderRadius: 16, gap: 22 },
  chamada: { alignSelf: 'flex-start', minHeight: 48, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, flexDirection: 'row', gap: 16, alignItems: 'center' },
  emergencia: { flexDirection: 'row', flexWrap: 'wrap', padding: 18, borderRadius: 16, gap: 12, alignItems: 'center' },
  base: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  samuFixo: { flexDirection: 'row', gap: 14, justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, flexWrap: 'wrap' },
  chip: { minHeight: 48, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 24, borderWidth: 1 },
});
