import { dataBrasileira } from './domain';
import { enderecoCompleto, fonteLocal, LocalRede } from './rede-domain';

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
