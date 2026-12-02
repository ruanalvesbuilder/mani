import React,{createContext,useContext,useState} from 'react';
import {responderGuia,RespostaGuia} from './guia-domain';
type Mensagem={usuario:string;resposta:RespostaGuia};
type Conversa={texto:string;setTexto:(valor:string)=>void;mensagens:Mensagem[];enviar:(valor?:string)=>void;limpar:()=>void};
const Contexto=createContext<Conversa|null>(null);
export function ConversaProvider({children}:React.PropsWithChildren){
 const [texto,setTexto]=useState(''),[mensagens,setMensagens]=useState<Mensagem[]>([]);
 const enviar=(valor=texto)=>{if(!valor.trim())return;setMensagens(m=>{
   const previa=m.at(-1)?.resposta.acoes.find(a=>a.uf&&a.municipio);
   const contexto=previa?.uf&&previa.municipio?{uf:previa.uf,municipio:previa.municipio}:undefined;
   return [...m,{usuario:valor.trim(),resposta:responderGuia(valor,contexto)}].slice(-20);
 });setTexto('');};
 return <Contexto.Provider value={{texto,setTexto,mensagens,enviar,limpar:()=>{setMensagens([]);setTexto('');}}}>{children}</Contexto.Provider>;
}
export function useConversa(){const c=useContext(Contexto);if(!c)throw new Error('ConversaProvider ausente');return c;}
