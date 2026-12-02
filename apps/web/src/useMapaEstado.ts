import { useEffect,useRef,useState } from 'react';
export type EstadoMapa='carregando'|'solicitado'|'demorado'|'erro'|'offline';

export function useMapaEstado(online=true){
  const [estado,setEstado]=useState<EstadoMapa>(online?'carregando':'offline');
  const [tentativa,setTentativa]=useState(0);
  const versao=useRef(0),ativo=useRef(true);
  useEffect(()=>{ativo.current=true;return()=>{ativo.current=false;};},[]);
  useEffect(()=>{
    if(!online)return;
    const numero=tentativa;
    const timer=setTimeout(()=>{if(ativo.current&&versao.current===numero)setEstado(atual=>atual==='carregando'?'demorado':atual);},12000);
    return()=>clearTimeout(timer);
  },[tentativa,online]);
  const carregou=()=>{if(ativo.current&&versao.current===tentativa)setEstado(atual=>atual==='erro'?'erro':'solicitado');};
  const falhou=()=>{if(ativo.current&&versao.current===tentativa)setEstado('erro');};
  const repetir=()=>{if(!online){setEstado('offline');return;}versao.current++;setTentativa(versao.current);setEstado('carregando');};
  return {estado,tentativa,carregou,falhou,repetir};
}
