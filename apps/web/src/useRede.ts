import { useEffect, useState } from 'react';
import { pacotesRede } from './rede-assets';
import { lerArquivoRede } from './ler-rede';
import { PacoteRede, validarPacoteRede } from './rede-domain';
import { useMani } from './context';
const memoria = new Map<string, { pacote:PacoteRede; revisao:number }>();
export function useRede(uf: string) {
  const {revisaoDados}=useMani();
  const [dados,setDados]=useState<PacoteRede>(),[erro,setErro]=useState(''),[carregando,setCarregando]=useState(true),[tentativa,setTentativa]=useState(0);
  useEffect(()=>{
    let ativo=true;setErro('');setCarregando(true);setDados(undefined);
    const carregar=async()=>{
      try {
        if (!pacotesRede[uf]) throw new Error('Escolha um estado válido.');
        const anterior=memoria.get(uf);
        const pacote=anterior?.revisao===revisaoDados?anterior.pacote:validarPacoteRede(await lerArquivoRede(pacotesRede[uf],uf),uf);
        memoria.set(uf,{pacote,revisao:revisaoDados});if(ativo)setDados(pacote);
      } catch(e){if(ativo)setErro(e instanceof Error?e.message:'Não foi possível carregar a base.');}
      finally{if(ativo)setCarregando(false);}
    };
    void carregar();return()=>{ativo=false;};
  },[uf,tentativa,revisaoDados]);
  return {dados,erro,carregando,recarregar:()=>{memoria.delete(uf);setTentativa(v=>v+1);}};
}
