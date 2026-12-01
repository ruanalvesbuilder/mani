import { NavigatorScreenParams } from '@react-navigation/native';
export type TabParams = { Inicio: undefined; Locais: undefined; Buscar: undefined; Salvos: undefined; Perfil: undefined };
export type RootParams = {
  Principal: NavigatorScreenParams<TabParams> | undefined;
  Soro: undefined;
  Medicamento: { id: string };
  Unidade: { id: string };
  Fontes: undefined;
  Privacidade: undefined;
  Expansao: undefined;
};
