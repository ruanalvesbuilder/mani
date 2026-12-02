import { dataBrasileira,Medicamento } from './domain';
import { enderecoCompleto, fonteLocal, LocalRede } from './rede-domain';
import { documentosRetirada } from './retirada-domain';
import regras from '../../../data/regras-retirada.json';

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
