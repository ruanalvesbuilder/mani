import React from 'react';
import { Texto } from './ui';
import { useMani } from './context';

export function ItemChecklist({texto,marcado,alternar}:{texto:string;marcado:boolean;alternar:()=>void}){
  const {cores}=useMani();
  return <label style={{display:'flex',gap:12,alignItems:'flex-start',minHeight:48,boxSizing:'border-box',padding:12,borderRadius:12,cursor:'pointer',color:cores.texto}}>
    <input className="mani-checklist" type="checkbox" aria-label={texto} checked={marcado} onChange={alternar} style={{width:24,height:24,margin:0,flexShrink:0,color:cores.secundario,accentColor:cores.primario,cursor:'pointer'}}/>
    <span style={{flex:1,minWidth:0}}><Texto>{texto}</Texto></span>
  </label>;
}
