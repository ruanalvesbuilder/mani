import React, {useState} from 'react';
import { View } from 'react-native';
import atualizacao from '../../../data/atualizacao.json';
import historico from '../../../data/historico-atualizacoes.json';
import { useMani } from './context';
import { Botao,Texto,s } from './ui';
import { momentoVerificacao,resumoAlteracoes,VerificacaoBase } from './transparencia-domain';

export function TransparenciaBase(){
  const {cores}=useMani();
  const [aberto,setAberto]=useState(false);
  const atual=atualizacao as VerificacaoBase;
  const eventos=(historico.verificacoes as VerificacaoBase[]).slice(-5).reverse();
  const estados=Object.keys(atual.diferencas?.estados??{});
  return <View style={s.grupo}>
    <Texto tipo="heading">Como esta base foi atualizada</Texto>
    <Texto>Última verificação automatizada: {momentoVerificacao(atual.verificado_em)}.</Texto>
    <Texto tipo="small" cor={cores.secundario}>Esta verificação abrange a rede de farmácias e unidades, notícias de vacinação e campanhas. O elenco de medicamentos e o piloto de soro mantêm suas datas próprias. Verificação automática não substitui conferência do serviço nem revisão profissional.</Texto>
    <Texto tipo="small" cor={cores.secundario}>A data é da versão que você está usando. Confira também a referência de cada fonte.</Texto>
    <Texto tipo="label">O que mudou no cadastro</Texto>
    {resumoAlteracoes(atual.diferencas?.totais).map(t=><Texto key={t}>{t}</Texto>)}
    {!!estados.length&&<Texto tipo="small" cor={cores.secundario}>UFs com alterações: {estados.join(', ')}.</Texto>}
    <Texto tipo="small" cor={cores.secundario}>Alterações podem refletir correções cadastrais. Não comprovam abertura, fechamento, estoque ou atendimento atual.</Texto>
    <Botao titulo={aberto?'Ocultar verificações':'Ver histórico de verificações'} tonal expandido={aberto} icone="time-outline" onPress={()=>setAberto(v=>!v)}/>
    {aberto&&<View style={s.grupo}><Texto tipo="label">Histórico de verificações aprovadas</Texto>{eventos.length?eventos.map((v,i)=><View key={`${v.verificado_em}-${i}`} style={{paddingVertical:12,borderBottomWidth:1,borderColor:cores.linha,gap:6}}><Texto tipo="label">{momentoVerificacao(v.verificado_em)}</Texto>{resumoAlteracoes(v.diferencas?.totais).map(t=><Texto key={t} tipo="small" cor={cores.secundario}>{t}</Texto>)}</View>):<Texto tipo="small">Ainda não há verificações registradas nesta versão.</Texto>}<Texto tipo="small" cor={cores.secundario}>Até cinco verificações aprovadas recentes desta versão; o registro técnico conserva 30. Uma tentativa que falha mantém a versão anterior. Conteúdo offline conserva a data disponível no aparelho.</Texto></View>}
  </View>;
}
