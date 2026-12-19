import { NavigatorScreenParams } from '@react-navigation/native';
export type TabParams = { Inicio: undefined; Locais: undefined; Mani: undefined; Buscar: { consulta?: string } | undefined; Salvos: undefined; Perfil: undefined };
export type RootParams = {
  Principal: NavigatorScreenParams<TabParams> | undefined;
  Soro: undefined;
  Medicamento: { id: string };
  Unidade: { id: string };
  Fontes: undefined;
  Privacidade: undefined;
  Expansao: undefined;
  Farmacias: { medicamentoId?: string; uf?: string; municipio?: string } | undefined;
  Rede: { tipo?: string; uf?: string; municipio?: string } | undefined;
  LocalRede: { uf: string; id: string; medicamentoId?: string };
  Contatos: undefined;
  Vacinas: undefined;
  DoseCerta: undefined;
  Campanhas: undefined;
  CompararChat: undefined;
};
