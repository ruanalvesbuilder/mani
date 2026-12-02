import React, { createContext, useContext, useEffect, useState } from 'react';
import { AccessibilityInfo, Linking, useColorScheme } from 'react-native';
import { lerSalvos, gravarSalvos } from './storage';

export const coresClaras = {
  fundo: '#FAF5EA', superficie: '#FFFCF6', texto: '#34283F', secundario: '#665970',
  primario: '#34283F', suave: '#E6EBDD', linha: '#DBD1C6', destaque: '#F2C5AA',
  perigo: '#A52727', perigoFundo: '#FBE9E7', branco: '#FAF5EA',
};
const coresEscuras: typeof coresClaras = {
  fundo: '#241B2D', superficie: '#34283F', texto: '#FAF5EA', secundario: '#D1C5D5',
  primario: '#FF9A77', suave: '#46394E', linha: '#6F5C77', destaque: '#F2C5AA',
  perigo: '#FFB4AB', perigoFundo: '#4C2424', branco: '#34283F',
};
type Contexto = {
  cores: typeof coresClaras; escuro: boolean; salvos: string[]; pronto: boolean;
  mensagem: string; avisar: (texto: string) => void; alternarSalvo: (id: string) => Promise<void>;
  revisaoDados: number;
  abrir: (url: string) => Promise<void>; atualizar: () => Promise<void>;
};
const Context = createContext<Contexto | null>(null);
export function ManiProvider({ children }: React.PropsWithChildren) {
  const escuro = useColorScheme() === 'dark';
  const [salvos, setSalvos] = useState<string[]>([]), [pronto, setPronto] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [revisaoDados,setRevisaoDados]=useState(0);
  const avisar = (texto: string) => { setMensagem(texto); AccessibilityInfo.announceForAccessibility(texto); };
  useEffect(() => { let ativo = true; lerSalvos().then(ids => { if (ativo) setSalvos(ids); }).catch(() => { if (ativo) avisar('Não foi possível ler os salvos. Você pode continuar consultando a base.'); }).finally(() => { if (ativo) setPronto(true); }); return () => { ativo = false; }; }, []);
  const alternarSalvo = async (id: string) => {
    if (!pronto) return;
    const proximo = salvos.includes(id) ? salvos.filter(s => s !== id) : [...salvos, id];
    try { await gravarSalvos(proximo); setSalvos(proximo); avisar(proximo.includes(id) ? 'Unidade salva neste dispositivo.' : 'Unidade removida dos salvos.'); }
    catch { avisar('Não foi possível salvar. Verifique o armazenamento do dispositivo e tente novamente.'); }
  };
  const abrir = async (url: string) => {
    try { await Linking.openURL(url); }
    catch { avisar(url.startsWith('tel:') ? 'Não foi possível abrir a ligação. Use o telefone do seu dispositivo.' : 'Não foi possível abrir o link. Verifique sua conexão e tente novamente.'); }
  };
  const atualizar = async () => {
    try { setSalvos(await lerSalvos()); setRevisaoDados(v=>v+1); avisar('Consultando a versão disponível das bases regionais. A data de consulta aparece na ficha.'); }
    catch { avisar('Não foi possível reler os salvos. A base pública continua disponível.'); }
  };
  return <Context.Provider value={{ cores: escuro ? coresEscuras : coresClaras, escuro, salvos, pronto, mensagem, avisar, alternarSalvo, abrir, atualizar, revisaoDados }}>{children}</Context.Provider>;
}
export function useMani() { const valor = useContext(Context); if (!valor) throw new Error('ManiProvider ausente'); return valor; }
