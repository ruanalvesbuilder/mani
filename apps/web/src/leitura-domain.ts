import regras from '../../../data/regras-retirada.json';
import { Medicamento, Unidade } from './domain';
import { enderecoCompleto, LocalRede } from './rede-domain';
import { documentosRetirada } from './retirada-domain';

function dataFalada(iso:string){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return 'data não informada';
  const d=new Date(iso+'T12:00:00Z');
  if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==iso)return 'data não informada';
  return new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(d);
}

export function leituraMedicamento(item:Medicamento){
  return [`Mani. Farmácia Popular. ${item.apresentacao}.`,
    'Este item consta no elenco consultado. Gratuito conforme as regras do programa.',
    'Antes de sair. O que levar.',...documentosRetirada(item.apresentacao),
    'Confirme endereço, horário, estoque e regras com a farmácia. A Mani não reserva medicamentos.',
    `Fonte: Ministério da Saúde. Elenco de ${dataFalada(item.atualizado_em)}. Regras de retirada consultadas em ${dataFalada(regras.consultado_em)}.`,
    'O texto e a fonte continuam disponíveis na tela. Em emergência, ligue cento e noventa e dois.'
  ].join('\n');
}

export function leituraLocal(item:LocalRede,consultadoEm:string){
  return [`Mani. ${item.nome}.`,enderecoCompleto(item),
    item.telefone?`Telefone: ${item.telefone}.`:'Telefone não informado nesta base.',
    item.tipo==='farmacia'?'Participante na lista consultada do Farmácia Popular. Confirme estoque e regras de retirada.':'Cadastro de unidade que informa atendimento ao SUS. Confirme serviços, horários e condições de acesso.',
    'Cadastro não confirma atendimento ou disponibilidade atual. Confira o endereço de destino antes de seguir a rota.',
    `Fonte: ${item.tipo==='farmacia'?'Ministério da Saúde, Farmácia Popular':'Cadastro Nacional de Estabelecimentos de Saúde'}. Base consultada em ${dataFalada(consultadoEm)}.`,
    'Mani é independente. Em emergência, ligue cento e noventa e dois.'
  ].join('\n');
}

export function leituraSoro(item:Unidade){
  return ['Em emergência, ligue cento e noventa e dois.',`Mani. ${item.nome}.`,`${item.municipio}, ${item.uf}. ${item.endereco}.`,
    `Telefone da unidade: ${item.telefone}.`,
    'Esta unidade aparece na lista oficial de referência. A Mani não confirma disponibilidade atual de soro, horários ou tempo de espera. Não atrase uma emergência para conferir esta ficha.',
    `Fonte: lista oficial de referência do Ministério da Saúde. Publicação de ${dataFalada(item.atualizado_em)}. Essa data não é uma confirmação de atendimento pela unidade.`
  ].join('\n');
}
