import medicamentosJson from '../../../data/medicamentos.json';
import unidadesJson from '../../../data/unidades.json';
import { Medicamento, Unidade } from './domain';

export const medicamentos: Medicamento[] = medicamentosJson;
export const unidades: Unidade[] = unidadesJson;
export const VERSAO_BASE = '2026-12-01.1';
export const FONTE_FARMACIA = 'https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular';
export const FONTE_SORO = 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia/mato-grosso/view';
export const FONTE_SOCORROS = 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-abelhas/arquivos/bletim-epidemiologico-39-verao-seguro-prevencao-de-impactos_acidentes-por-animais-peconhentos.pdf';
export const CONSULTADO_EM = '2026-12-01';

export const expansao = [
  { titulo: 'Vacinação', descricao: 'Calendários, campanhas e acesso à carteira oficial.', icone: 'medkit-outline', fonte: 'https://www.gov.br/saude/pt-br/vacinacao/' },
  { titulo: 'Doação de sangue', descricao: 'Hemocentros, orientação e acesso ao Hemovida.', icone: 'water-outline', fonte: 'https://www.gov.br/pt-br/servicos/consultar-o-guia-hemovida-para-obter-as-regras-para-doacao-de-sangue' },
  { titulo: 'Órgãos e transplantes', descricao: 'Entenda a doação e acesse a consulta oficial da lista.', icone: 'heart-outline', fonte: 'https://www.gov.br/pt-br/servicos/consultar-no-guia-transplantes-as-informacoes-sobre-a-sua-posicao-na-fila-de-espera' },
] as const;
