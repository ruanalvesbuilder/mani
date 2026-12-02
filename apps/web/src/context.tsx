import React, { createContext, useContext, useEffect, useRef,useState } from 'react';
import { AccessibilityInfo, Linking, useColorScheme } from 'react-native';
import { lerSalvos, gravarSalvos,lerLeitura,gravarLeitura } from './storage';
import { coresClaras,coresLeitura,PreferenciasLeitura } from './leitura-preferencias';
export { coresClaras } from './leitura-preferencias';
type Contexto = {
  cores: typeof coresClaras; escuro: boolean; salvos: string[]; pronto: boolean;
  mensagem: string; avisar: (texto: string) => void; alternarSalvo: (id: string) => Promise<void>;
  revisaoDados: number;
  abrir: (url: string) => Promise<void>; atualizar: () => Promise<void>;
  leitura:PreferenciasLeitura;leituraPronta:boolean;escalaTexto:number;
  alterarLeitura:(chave:keyof PreferenciasLeitura,valor:boolean)=>void;
};
const Context = createContext<Contexto | null>(null);
export function ManiProvider({ children }: React.PropsWithChildren) {
  const escuro = useColorScheme() === 'dark';
  const [salvos, setSalvos] = useState<string[]>([]), [pronto, setPronto] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [revisaoDados,setRevisaoDados]=useState(0);
  const [leitura,setLeitura]=useState<PreferenciasLeitura>({letraGrande:false,altoContraste:false});
  const [leituraPronta,setLeituraPronta]=useState(false);
  const leituraAtual=useRef(leitura),filaLeitura=useRef(Promise.resolve());
  const avisar = (texto: string) => { setMensagem(texto); AccessibilityInfo.announceForAccessibility(texto); };
  useEffect(() => { let ativo = true; lerSalvos().then(ids => { if (ativo) setSalvos(ids); }).catch(() => { if (ativo) avisar('Não foi possível ler os salvos. Você pode continuar consultando a base.'); }).finally(() => { if (ativo) setPronto(true); }); return () => { ativo = false; }; }, []);
  useEffect(()=>{let ativo=true;lerLeitura().then(p=>{if(ativo){leituraAtual.current=p;setLeitura(p);}}).catch(()=>{if(ativo)avisar('Não foi possível ler as preferências. Você pode ajustá-las no Perfil.');}).finally(()=>{if(ativo)setLeituraPronta(true);});return()=>{ativo=false;};},[]);
  const alterarLeitura=(chave:keyof PreferenciasLeitura,valor:boolean)=>{
    if(!leituraPronta)return;
    const proxima={...leituraAtual.current,[chave]:valor};
    leituraAtual.current=proxima;setLeitura(proxima);
    filaLeitura.current=filaLeitura.current.catch(()=>{}).then(()=>gravarLeitura(proxima)).catch(()=>avisar('O ajuste está ativo nesta sessão, mas não conseguimos guardá-lo neste dispositivo.'));
  };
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
  return <Context.Provider value={{ cores:coresLeitura(escuro,leitura.altoContraste),escalaTexto:leitura.letraGrande?1.25:1,leitura,leituraPronta,alterarLeitura, escuro, salvos, pronto, mensagem, avisar, alternarSalvo, abrir, atualizar, revisaoDados }}>{children}</Context.Provider>;
}
export function useMani() { const valor = useContext(Context); if (!valor) throw new Error('ManiProvider ausente'); return valor; }
