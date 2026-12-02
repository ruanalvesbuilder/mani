import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { obterLocalizacao } from './localizacao';
import { ErroLocalizacao, Posicao } from './localizacao-types';

type Estado = { status: 'inicial' | 'localizando' | 'permitida' | 'negada' | 'indisponivel'; posicao?: Posicao; mensagem?: string };
type Valor = Estado & { solicitar: (repetir?: boolean) => Promise<void> };
const Contexto = createContext<Valor | null>(null);
export function LocalizacaoProvider({ children }: React.PropsWithChildren) {
  const [estado, setEstado] = useState<Estado>({ status: 'inicial' });
  const tentou = useRef(false), emAndamento = useRef(false), ativo = useRef(true);
  useEffect(() => { ativo.current = true; return () => { ativo.current = false; }; }, []);
  const solicitar = useCallback(async (repetir = false) => {
    if (emAndamento.current || (tentou.current && !repetir)) return;
    tentou.current = true; emAndamento.current = true;
    setEstado({ status: 'localizando' });
    try {
      const posicao = await obterLocalizacao();
      if (!Number.isFinite(posicao.latitude) || !Number.isFinite(posicao.longitude) || Math.abs(posicao.latitude) > 90 || Math.abs(posicao.longitude) > 180) throw new Error('Posição inválida');
      if (ativo.current) setEstado({ status: 'permitida', posicao });
    } catch (erro) {
      if (ativo.current) setEstado({ status: erro instanceof ErroLocalizacao && erro.motivo === 'negada' ? 'negada' : 'indisponivel', mensagem: erro instanceof ErroLocalizacao ? erro.message : 'Não conseguimos localizar você agora. Busque pelo município ou tente novamente.' });
    } finally { emAndamento.current = false; }
  }, []);
  return <Contexto.Provider value={{ ...estado, solicitar }}>{children}</Contexto.Provider>;
}
export function useLocalizacao() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error('LocalizacaoProvider ausente');
  return valor;
}
export function useLocalizacaoAutomatica() {
  const valor = useLocalizacao();
  useEffect(() => { void valor.solicitar(); }, [valor.solicitar]);
  return valor;
}
