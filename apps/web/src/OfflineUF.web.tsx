import React, { useEffect,useState } from 'react';
import { View } from 'react-native';
import { Asset } from 'expo-asset';
import { PacoteRede,redeMetadata } from './rede-domain';
import { pacotesRede } from './rede-assets';
import { baixarPacote,pacoteSalvo,removerPacote } from './pacote-offline-web';
import { useMani } from './context';
import { dataBrasileira } from './domain';
import { Botao,Texto,s } from './ui';

export function OfflineUF({uf,dados,recarregar}:{uf:string;dados?:PacoteRede;recarregar:()=>void}){
  const {cores}=useMani();
  const [salvo,setSalvo]=useState<Awaited<ReturnType<typeof pacoteSalvo>>>();
  const [ocupado,setOcupado]=useState(false),[mensagem,setMensagem]=useState('Conferindo armazenamento…');
  const controle=redeMetadata.estados[uf as keyof typeof redeMetadata.estados];
  const suporta=globalThis.isSecureContext&&!!globalThis.crypto?.subtle&&'caches' in globalThis;
  useEffect(()=>{
    if(!suporta)return;
    let ativo=true;
    pacoteSalvo(uf).then(p=>{if(ativo){setSalvo(p);setMensagem('');}}).catch(()=>{if(ativo)setMensagem('Não foi possível conferir o armazenamento offline neste navegador.');});
    return()=>{ativo=false;};
  },[uf,dados,suporta]);
  const executar=async(remover=false)=>{
    setOcupado(true);setMensagem('');
    try{
      if(remover){await removerPacote(uf);setSalvo(undefined);setMensagem('Pacote removido deste navegador. Os salvos foram mantidos. Consultar este estado online pode baixá-lo novamente.');}
      else{await baixarPacote(uf,Asset.fromModule(pacotesRede[uf]).uri);setSalvo(await pacoteSalvo(uf));setMensagem('Pacote conferido e salvo neste navegador.');recarregar();}
    }catch{setMensagem('Não foi possível concluir. Verifique conexão e espaço disponível. Um pacote salvo anteriormente não é substituído por um download incompleto.');}
    finally{setOcupado(false);}
  };
  if(!controle)return null;
  if(!suporta)return <View style={s.grupo}><Texto tipo="heading">Consulta online</Texto><Texto>O armazenamento offline precisa de HTTPS ou localhost e de um navegador compatível. Você pode continuar consultando este estado com internet.</Texto></View>;
  return <View style={[s.grupo,{padding:16,borderRadius:12,backgroundColor:cores.suave}]}>
    <Texto tipo="heading">Este estado sem internet</Texto>
    <Texto>{salvo?'Pacote salvo neste navegador.':'Pacote ainda não confirmado no armazenamento offline.'} {salvo&&!salvo.atual?'A versão salva é diferente da publicada; atualize quando tiver conexão.':''}</Texto>
    <Texto tipo="small" cor={cores.secundario}>Publicado: {uf} · {(controle.bytes/1024/1024).toLocaleString('pt-BR',{maximumFractionDigits:2})} MB · versão {controle.sha256.slice(0,12)}</Texto>
    {salvo&&<Texto tipo="small" cor={cores.secundario}>Salvo: {(salvo.bytes/1024/1024).toLocaleString('pt-BR',{maximumFractionDigits:2})} MB · versão {salvo.sha256.slice(0,12)} · consulta de {dataBrasileira(salvo.pacote.consultado_em??'')}</Texto>}
    <Botao titulo={ocupado?'Aguarde…':salvo?'Atualizar pacote offline':'Baixar estado para usar offline'} icone="download-outline" disabled={ocupado} onPress={()=>executar()}/>
    {salvo&&<Botao titulo="Remover pacote offline deste estado" tonal icone="trash-outline" disabled={ocupado} onPress={()=>executar(true)}/>}
    {!!mensagem&&<Texto tipo="small" cor={cores.secundario}>{mensagem}</Texto>}
    <Texto tipo="small" cor={cores.secundario}>Consultar um estado também tenta salvá-lo. A primeira abertura da Mani e o cache da interface precisam de internet. Mapas e rotas precisam de conexão. O navegador pode liberar espaço e remover dados.</Texto>
  </View>;
}
