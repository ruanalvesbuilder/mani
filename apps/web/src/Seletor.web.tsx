import React,{useId,useRef,useState} from 'react';
import {useMani} from './context';
import {normalizar} from './domain';
type OpcaoSeletor={valor:string;nome:string};
export function Seletor({label,valor,opcoes,mudar,curto=false}:{label:string;valor:string;opcoes:OpcaoSeletor[];mudar:(v:string)=>void;curto?:boolean}){
 const {cores,escalaTexto}=useMani(),id=useId();
 const modal=useRef<HTMLDialogElement>(null),botao=useRef<HTMLButtonElement>(null),filtro=useRef<HTMLInputElement>(null);
 const [aberto,setAberto]=useState(false),[busca,setBusca]=useState('');
 const selecionado=opcoes.find(o=>o.valor===valor),filtradas=opcoes.filter(o=>normalizar(o.nome).includes(normalizar(busca)));
 const estilo:React.CSSProperties={fontFamily:'ManiTexto',fontSize:17*escalaTexto,color:cores.texto};
 const abrir=()=>{setBusca('');modal.current?.showModal();setAberto(true);requestAnimationFrame(()=>filtro.current?.focus());};
 return <div style={{display:'flex',flexDirection:'column',gap:8,minWidth:0}}>
   <label id={id+'-label'} style={{...estilo,fontFamily:'ManiTitulo',fontSize:16*escalaTexto,lineHeight:`${23*escalaTexto}px`}}>{label}</label>
   <button ref={botao} type="button" role="combobox" aria-label={label} aria-describedby={id+'-valor'} aria-haspopup="dialog" aria-expanded={aberto} aria-controls={id} value={valor} onClick={abrir} style={{...estilo,minHeight:57,padding:'12px 16px',border:`1.5px solid ${cores.linha}`,borderRadius:12,background:cores.superficie,display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,textAlign:'left',cursor:'pointer'}}><span id={id+'-valor'}>{curto?valor:selecionado?.nome??valor}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg></button>
   <dialog className="mani-seletor-dialog" ref={modal} id={id} aria-labelledby={id+'-titulo'} onClose={()=>{setAberto(false);botao.current?.focus();}} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();if(e.target===e.currentTarget&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.current?.close();}} style={{...estilo,width:'min(520px, calc(100vw - 32px))',maxHeight:'min(680px, calc(100dvh - 32px))',overflowY:'auto',boxSizing:'border-box',padding:24,border:`1px solid ${cores.linha}`,borderRadius:16,background:cores.superficie}}>
     <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,marginBottom:16}}><h2 id={id+'-titulo'} style={{fontFamily:'ManiTitulo',fontSize:23*escalaTexto,margin:0}}>Escolher {label.toLocaleLowerCase('pt-BR')}</h2><button type="button" aria-label="Fechar seleção" onClick={()=>modal.current?.close()} style={{...estilo,minWidth:44,minHeight:44,border:0,borderRadius:12,background:cores.suave,cursor:'pointer'}}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
     <input ref={filtro} aria-label={`Filtrar ${label.toLocaleLowerCase('pt-BR')}`} placeholder="Digite para encontrar…" value={busca} onChange={e=>setBusca(e.target.value)} style={{...estilo,width:'100%',boxSizing:'border-box',minHeight:52,padding:12,border:`1px solid ${cores.linha}`,borderRadius:12,background:cores.fundo,marginBottom:12}}/>
     <div style={{display:'grid',gap:8}} onKeyDown={e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();const itens=Array.from(e.currentTarget.querySelectorAll('button'));const atual=itens.indexOf(document.activeElement as HTMLButtonElement);const proximo=e.key==='Home'?0:e.key==='End'?itens.length-1:(atual+(e.key==='ArrowDown'?1:-1)+itens.length)%itens.length;itens[proximo]?.focus();}}>
       {filtradas.map(o=><button key={o.valor} type="button" aria-pressed={valor===o.valor} onClick={()=>{mudar(o.valor);modal.current?.close();}} style={{...estilo,minHeight:48,padding:12,border:0,borderRadius:12,background:valor===o.valor?cores.primario:cores.fundo,color:valor===o.valor?cores.branco:cores.texto,textAlign:'left',cursor:'pointer'}}>{o.nome}</button>)}
       {!filtradas.length&&<p role="status">Nenhuma opção encontrada. Tente outro nome.</p>}
     </div>
   </dialog>
 </div>;
}
