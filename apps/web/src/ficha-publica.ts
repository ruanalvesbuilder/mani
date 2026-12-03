import { dataBrasileira,Medicamento,Unidade,rotaEndereco } from './domain';
import { enderecoCompleto, fonteLocal, LocalRede } from './rede-domain';
import { documentosRetirada } from './retirada-domain';
import regras from '../../../data/regras-retirada.json';

export function textoFichaMedicamento(item:Medicamento){
  return [
    `Mani · ${item.apresentacao}`,
    'Item do elenco consultado do Farmácia Popular. Gratuito conforme as regras do programa; estoque não informado.',
    'Antes de sair — documentos:',...documentosRetirada(item.apresentacao).map(d=>'- '+d),
    'A apresentação e a receita precisam corresponder às regras do programa. Representação e exceções têm regras próprias.',
    `Elenco: ${item.fonte} · referência de ${dataBrasileira(item.atualizado_em)}.`,
    `Regras: ${regras.fonte} · consultadas em ${dataBrasileira(regras.consultado_em)}.`,
    'Confirme estoque e regras com a farmácia. Esta ficha não é prescrição, reserva ou autorização de retirada.',
    'Mani é independente. Em emergência, ligue 192.',
  ].join('\n');
}

export function textoFichaSoro(item:Unidade){
  return [
    'Em emergência, ligue 192.',
    `Mani · referência de soro: ${item.nome}`,
    `${item.endereco}, ${item.municipio}, ${item.uf}`,
    item.telefone?`Telefone cadastrado: ${item.telefone}`:'Telefone não informado nesta base.',
    `Rota pelo endereço: ${rotaEndereco(item)}`,
    `Fonte: ${item.fonte}${item.fonte_pagina?` · página ${item.fonte_pagina}`:''}`,
    `Referência de ${dataBrasileira(item.atualizado_em)}.`,
    'Cadastro de referência não confirma disponibilidade atual de soro, horário ou atendimento. A equipe de saúde define o atendimento necessário.',
    'Mani é independente. Esta ficha não é pedido de socorro nem indicação de soro.',
  ].join('\n');
}

export function textoPreparoRetirada(local:LocalRede,item:Medicamento,consultadoEm:string){
  if(local.tipo!=='farmacia')throw new Error('O preparo PFPB precisa de uma farmácia participante.');
  return [textoFichaPublica(local,consultadoEm),
    '',`Item em consulta: ${item.apresentacao}. Estoque NÃO confirmado nesta farmácia.`,
    'Antes de sair — documentos:',...documentosRetirada(item.apresentacao).map(d=>'- '+d),
    'Representação e exceções têm regras próprias; confira a orientação oficial para seu caso.',
    `Elenco: ${item.fonte} · referência de ${dataBrasileira(item.atualizado_em)}.`,
    `Regras: ${regras.fonte} · consultadas em ${dataBrasileira(regras.consultado_em)}.`,
    'Este preparo não é reserva, autorização de retirada ou confirmação de elegibilidade.'
  ].join('\n');
}

export function textoFichaPublica(local: LocalRede, consultadoEm: string) {
  // Lista explícita de campos públicos: não serializar estado de sessão/localização.
  const destino=local.latitude!==null&&local.longitude!==null
    ? `${local.latitude},${local.longitude}` : enderecoCompleto(local);
  return [
    `Mani · ${local.nome}`,
    enderecoCompleto(local),
    local.telefone ? `Telefone: ${local.telefone}` : 'Telefone não informado nesta base.',
    `Rota: https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`,
    local.latitude!==null ? 'Ponto cadastral: confirme o endereço de destino.' : 'Rota pelo endereço cadastrado; sem coordenadas verificadas.',
    local.tipo==='farmacia'
      ? 'Farmácia participante na lista consultada. Confirme estoque e regras de retirada com a farmácia.'
      : 'Cadastro de unidade que informa atendimento ao SUS. Confirme serviços, horários e condições de acesso.',
    `Fonte: ${fonteLocal(local)}`,
    `Base consultada em ${dataBrasileira(consultadoEm)}. Cadastro não confirma atendimento ou disponibilidade atual.`,
    'Mani é independente. Em emergência, ligue 192.',
  ].join('\n');
}
