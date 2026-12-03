import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { Seletor } from './Seletor';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootParams } from './navigation-types';
import { useMani } from './context';
import { useLocalizacaoAutomatica } from './LocalizacaoContext';
import { useRede } from './useRede';
import { cidadeSugerida, enderecoCompleto, estadosRede, filtrarRede, fonteLocal, LocalRede, redeMetadata, tipoLocal } from './rede-domain';
import { dataBrasileira, formatarDistancia, telefoneUri } from './domain';
import { Botao, Campo, Carregando, Icone, Linha, Pagina, Texto, Vazio, s } from './ui';
import { MapaLocal } from './MapaLocal';
import { CompartilharFicha } from './CompartilharFicha';
import { OuvirFicha } from './OuvirFicha';
import { leituraLocal,leituraMedicamento } from './leitura-domain';
import { medicamentoDoPercurso } from './percurso-domain';
import { ChecklistRetirada } from './ChecklistRetirada';

export function SeletorUF({uf,mudar}:{uf:string;mudar:(v:string)=>void}) {
  const {width}=useWindowDimensions();
  const nomes:Record<string,string>={AC:'Acre',AL:'Alagoas',AM:'Amazonas',AP:'Amapá',BA:'Bahia',CE:'Ceará',DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MG:'Minas Gerais',MS:'Mato Grosso do Sul',MT:'Mato Grosso',PA:'Pará',PB:'Paraíba',PE:'Pernambuco',PI:'Piauí',PR:'Paraná',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RO:'Rondônia',RR:'Roraima',RS:'Rio Grande do Sul',SC:'Santa Catarina',SE:'Sergipe',SP:'São Paulo',TO:'Tocantins'};
  return <View style={{width:width>=700?260:'100%'}}><Seletor label="Estado" valor={uf} mudar={mudar} opcoes={estadosRede.map(e=>({valor:e,nome:`${e} · ${nomes[e]}`}))}/></View>;
}

export function EscolherTipo({valor,mudar,farmacias=false}:{valor:string;mudar:(v:string)=>void;farmacias?:boolean}) {
  const {cores}=useMani();
  const opcoes=farmacias?[['','Todas as farmácias']]:[['','Todos'],['ubs','UBS'],['urgencia','Pronto atendimento'],['hospital','Hospitais'],['hemoterapia','Hemoterapia'],['imunizacao','Imunização']];
  return <View style={s.row}>{opcoes.map(([v,t])=><Pressable key={v} accessibilityRole="button" accessibilityLabel={`Filtrar ${t}`} accessibilityState={{selected:valor===v}} aria-pressed={valor===v} onPress={()=>mudar(v)} style={{paddingHorizontal:16,paddingVertical:12,minHeight:48,borderRadius:24,backgroundColor:valor===v?cores.primario:cores.suave}}><Texto tipo="label" cor={valor===v?cores.branco:cores.texto}>{t}</Texto></Pressable>)}</View>;
}

export function RedeNacional({ farmacias=false }: {farmacias?:boolean}) {
  const nav=useNavigation<NativeStackNavigationProp<RootParams>>(),route=useRoute();
  const params=route.params as {uf?:string;municipio?:string;tipo?:string;medicamentoId?:string}|undefined;
  const medicamento=farmacias?medicamentoDoPercurso(params?.medicamentoId):undefined;
  const {cores}=useMani(),geo=useLocalizacaoAutomatica(),{width}=useWindowDimensions();
  const sugestao=useMemo(()=>cidadeSugerida(geo.posicao),[geo.posicao]);
  const [uf,setUF]=useState(params?.uf??'MT'),[municipio,setMunicipio]=useState(params?.municipio??''),[consulta,setConsulta]=useState(''),[tipo,setTipo]=useState(params?.tipo??''),[manual,setManual]=useState(!!params?.uf),[selecionado,setSelecionado]=useState<LocalRede>();
  const {dados,erro,carregando,recarregar}=useRede(uf);
  useEffect(()=>{if(sugestao&&!manual){setUF(sugestao.uf??'MT');setMunicipio(sugestao.municipio);}},[sugestao,manual]);
  const resultados=useMemo(()=>filtrarRede(dados?(farmacias?dados.farmacias:dados.unidades):[],consulta,municipio,tipo,geo.posicao),[dados,farmacias,consulta,municipio,tipo,geo.posicao]);
  useEffect(()=>{setSelecionado(anterior=>resultados.find(l=>l.id===anterior?.id)??resultados[0]);},[resultados]);
  const visiveis=resultados.slice(0,30);
  const abrirFicha=(l:LocalRede)=>nav.navigate('LocalRede',{uf:l.uf,id:l.id,medicamentoId:medicamento?.id});
  return <Pagina atualizar>
    <View style={s.grupo}><Texto tipo="title">{farmacias?'Seu remédio,\nmais perto.':'Saúde pública,\nperto de você.'}</Texto><Texto cor={cores.secundario}>{farmacias?'Encontre farmácias participantes do Farmácia Popular sem sair da Mani.':'Unidades cadastradas no CNES com atendimento ao SUS nas 27 UFs.'}</Texto></View>
    {medicamento&&<View style={s.grupo}><Texto tipo="heading">Você procura</Texto><Texto>{medicamento.apresentacao}</Texto><Texto tipo="small" cor={cores.secundario}>A lista mostra farmácias participantes, sem confirmação de estoque deste item.</Texto></View>}
    {farmacias&&!!params?.medicamentoId&&!medicamento&&<Texto tipo="small" cor={cores.secundario}>Item não encontrado no catálogo instalado. Você pode consultar as farmácias sem esse vínculo.</Texto>}
    <View style={s.row}><Botao titulo={farmacias?'Ver unidades de saúde':'Encontrar farmácias'} tonal icone={farmacias?'business-outline':'medical-outline'} onPress={()=>farmacias?nav.navigate('Rede',{}):nav.navigate('Farmacias',{})}/><Botao titulo="Soro antiveneno" tonal icone="shield-checkmark-outline" onPress={()=>nav.navigate('Soro')}/></View>
    <View style={[s.row,{alignItems:'flex-start'}]}><SeletorUF uf={uf} mudar={v=>{setManual(true);setUF(v);setMunicipio('');}}/><View style={{flex:1,minWidth:180}}><Campo label="Município" placeholder="Cidade ou deixe vazio para todo o estado" valor={municipio} mudar={v=>{setManual(true);setMunicipio(v);}}/></View></View>
    {sugestao&&!manual&&<Texto tipo="small" cor={cores.secundario}>Cidade sugerida pela proximidade: {sugestao.municipio}, {sugestao.uf}. Você pode alterar. A referência municipal não é um ponto da farmácia.</Texto>}
    <Campo label={farmacias?'Nome da farmácia ou bairro':'Nome da unidade ou bairro'} placeholder={farmacias?'Ex.: farmácia, drogaria, centro…':'Busque pelo nome, bairro ou endereço…'} valor={consulta} mudar={setConsulta}/>
    {!farmacias&&<EscolherTipo valor={tipo} mudar={setTipo}/>}
    {geo.status==='localizando'&&<Texto tipo="small">Encontrando sua localização. A busca por cidade continua disponível.</Texto>}
    {(geo.status==='negada'||geo.status==='indisponivel')&&<Botao titulo="Usar minha localização" tonal icone="locate-outline" onPress={()=>geo.solicitar(true)}/>}
    {carregando?<Carregando/>:erro?<Vazio titulo="Não conseguimos carregar este estado" detalhe={erro}/>:<>
      <View style={s.grupo}><Texto tipo="heading">{resultados.length.toLocaleString('pt-BR')} {farmacias?'farmácias participantes':'unidades cadastradas'}</Texto><Texto tipo="small" cor={cores.secundario}>{farmacias?`Lista PFPB de ${dataBrasileira(dados?.farmacia_atualizado_em??redeMetadata.farmacia_atualizado_em)}. Participação não confirma estoque ou autorização de retirada neste momento.`:'Cadastro não confirma vaga, funcionamento atual, atendimento especializado ou disponibilidade de vacina.'}</Texto></View>
      {visiveis.length?<View style={{flexDirection:width>=1100?'row':'column',gap:28,alignItems:'flex-start'}}>
        <View style={{flex:1,width:'100%'}}>{visiveis.map(l=><Linha key={l.id} titulo={l.nome} selecionada={width>=1100?selecionado?.id===l.id:undefined} detalhe={`${l.municipio} · ${l.bairro}${l.distancia!==null?` · ${formatarDistancia(l.distancia)}`:''}`} icone={farmacias?'medical-outline':'business-outline'} onPress={()=>width>=1100?setSelecionado(l):abrirFicha(l)}/>)}{resultados.length>30&&<Texto tipo="small" cor={cores.secundario}>Mostrando 30 resultados. Refine por município, nome ou bairro.</Texto>}</View>
        {width>=1100&&selecionado&&<View style={{width:420,gap:16}}><Texto tipo="heading">{selecionado.nome}</Texto><Texto>{enderecoCompleto(selecionado)}</Texto><MapaLocal local={selecionado}/><Botao titulo="Ver ficha completa" icone="arrow-forward-outline" onPress={()=>abrirFicha(selecionado)}/></View>}
      </View>:<Vazio titulo="Nenhum resultado nesta seleção" detalhe="Tente outro município ou remova o filtro. Ausência na base não significa ausência de atendimento."/>}
    </>}
    {!!erro&&<Botao titulo="Tentar carregar novamente" tonal onPress={recarregar}/>}
    <Texto tipo="small" cor={cores.secundario}>Distâncias em linha reta aparecem somente quando há coordenadas cadastrais. Consulta da base em {dataBrasileira(dados?.consultado_em??redeMetadata.consultado_em)}.</Texto>
  </Pagina>;
}

export function Farmacias() { return <RedeNacional farmacias/>; }
export function LocaisBrasil() { return <RedeNacional/>; }

export function FichaRede() {
  const route=useRoute(),{cores,abrir}=useMani();
  const {uf,id,medicamentoId}=route.params as {uf:string;id:string;medicamentoId?:string};
  const {dados,carregando,erro}=useRede(uf);
  const item=dados?[...dados.farmacias,...dados.unidades].find(l=>l.id===id):undefined;
  if(carregando)return <Pagina><Carregando/></Pagina>;
  if(!item)return <Pagina><Vazio titulo="Local não encontrado" detalhe={erro||'Volte à busca e escolha uma unidade da base atual.'}/></Pagina>;
  const medicamento=medicamentoDoPercurso(medicamentoId,item.tipo);
  const destino=item.latitude!==null&&item.longitude!==null?`${item.latitude},${item.longitude}`:enderecoCompleto(item);
  return <Pagina><Texto tipo="small" cor={cores.secundario}>{tipoLocal[item.tipo]??'Unidade de saúde'} · {item.uf}</Texto><Texto tipo="title">{item.nome}</Texto><Texto>{enderecoCompleto(item)}</Texto>
    {medicamento&&<View style={s.grupo}><Texto tipo="heading">Você procura</Texto><Texto>{medicamento.apresentacao}</Texto><Texto tipo="small" cor={cores.secundario}>Você escolheu esta farmácia para consultar. O estoque deste item não foi confirmado.</Texto></View>}
    {item.tipo==='farmacia'&&!!medicamentoId&&!medicamento&&<Texto tipo="small" cor={cores.secundario}>Item não encontrado no catálogo instalado. Esta ficha continua mostrando os dados públicos da farmácia.</Texto>}
    <OuvirFicha texto={leituraLocal(item,dados?.consultado_em??redeMetadata.consultado_em)+(medicamento?'\nItem em consulta, sem confirmação de estoque nesta farmácia.\n'+leituraMedicamento(medicamento):'')}/>
    {item.telefone?<Botao titulo={`Ligar: ${item.telefone}`} icone="call-outline" onPress={()=>abrir(telefoneUri(item.telefone!))}/>:<Texto tipo="small" cor={cores.secundario}>Telefone não informado nesta base.</Texto>}
    <MapaLocal local={item}/><Botao titulo="Traçar rota" icone="navigate-outline" onPress={()=>abrir(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`)}/>
    <Texto>{item.tipo==='farmacia'?'Participante na lista consultada do Farmácia Popular. Confirme o estoque e as regras de retirada antes de sair.':'Unidade cadastrada no CNES que informa atendimento ao SUS. Confirme serviços, horários e condições de acesso com a unidade.'}</Texto>
    {medicamento&&<ChecklistRetirada key={medicamento.id} apresentacao={medicamento.apresentacao}/>}
    {item.cnpj&&<Texto tipo="small" cor={cores.secundario}>CNPJ: {item.cnpj}</Texto>}
    <Texto tipo="small" cor={cores.secundario}>Fonte: {item.tipo==='farmacia'?'Ministério da Saúde — PFPB':'Cadastro Nacional de Estabelecimentos de Saúde'} · consultada em {dataBrasileira(dados?.consultado_em??redeMetadata.consultado_em)}</Texto>
    <Botao titulo="Ver documento de origem" tonal icone="document-text-outline" onPress={()=>abrir(fonteLocal(item))}/>
    <CompartilharFicha key={`${item.id}:${medicamento?.id??''}`} local={item} consultadoEm={dados?.consultado_em??redeMetadata.consultado_em} medicamento={medicamento}/>
  </Pagina>;
}

export function FarmaciasDoMedicamento({medicamentoId}:{medicamentoId:string}) {
  const nav=useNavigation<NativeStackNavigationProp<RootParams>>(),{cores}=useMani();
  return <View style={s.grupo}><Texto tipo="heading">Onde retirar</Texto><Texto>Veja as farmácias participantes por estado, município, nome ou bairro. A consulta acontece aqui na Mani.</Texto><Botao titulo="Encontrar farmácias na minha região" icone="location-outline" onPress={()=>nav.navigate('Farmacias',{medicamentoId})}/><Texto tipo="small" cor={cores.secundario}>Participação no programa não confirma estoque deste medicamento. A ficha da farmácia traz endereço e mapa.</Texto></View>;
}
