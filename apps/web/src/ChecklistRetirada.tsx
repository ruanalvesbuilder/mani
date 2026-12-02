import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import regras from '../../../data/regras-retirada.json';
import { dataBrasileira, normalizar } from './domain';
import { useMani } from './context';
import { Botao, Icone, Texto, s } from './ui';

export function documentosRetirada(apresentacao:string) {
  const nome=normalizar(apresentacao);
  return [regras.documento,...(nome.includes('absorvente')?regras.absorvente:nome.includes('fralda')?regras.fralda:regras.medicamento)];
}

export function ChecklistRetirada({apresentacao}:{apresentacao:string}) {
  const {cores,abrir}=useMani();
  const [marcados,setMarcados]=useState<number[]>([]);
  const [representante,setRepresentante]=useState(false);
  const absorvente=normalizar(apresentacao).includes('absorvente');
  const documentos=documentosRetirada(apresentacao);
  return <View style={s.grupo}>
    <Texto tipo="heading">Antes de sair</Texto>
    <Texto>Vamos separar o que levar? Marque para se organizar. Nada é enviado ou guardado depois que você fecha esta ficha.</Texto>
    <Texto tipo="heading">O que levar</Texto>
    {documentos.map((texto,i)=><Pressable key={texto} accessibilityRole="checkbox" accessibilityLabel={texto} accessibilityState={{checked:marcados.includes(i)}} aria-checked={marcados.includes(i)} onPress={()=>setMarcados(atual=>atual.includes(i)?atual.filter(n=>n!==i):[...atual,i])} style={({pressed})=>({flexDirection:'row',gap:12,alignItems:'flex-start',minHeight:48,paddingVertical:12,paddingHorizontal:12,borderRadius:12,backgroundColor:pressed?cores.suave:'transparent'})}>
      <Icone nome={marcados.includes(i)?'checkbox':'square-outline'} tamanho={24}/><View style={{flex:1}}><Texto>{texto}</Texto></View>
    </Pressable>)}
    {!absorvente&&<Botao titulo={representante?'Ocultar regras para representantes':'Vou retirar para outra pessoa'} tonal icone="people-outline" expandido={representante} onPress={()=>setRepresentante(v=>!v)}/>}
    {representante&&<View style={s.grupo}><Texto tipo="heading">Representação no Farmácia Popular</Texto>{regras.representante.map(texto=><Texto key={texto}>{texto}</Texto>)}</View>}
    <View style={{gap:8,padding:16,borderRadius:12,backgroundColor:cores.suave}}><Texto tipo="label">Confirme antes de se deslocar</Texto><Texto>Escolha uma farmácia participante e confira endereço, horário, estoque e regras de retirada. A Mani não reserva medicamentos nem confirma atendimento.</Texto></View>
    <Texto tipo="small" cor={cores.secundario}>Regras de retirada · Ministério da Saúde · consultadas em {dataBrasileira(regras.consultado_em)}. A marcação é só uma ajuda de organização e não comprova elegibilidade.</Texto>
    <Botao titulo="Conferir regras de retirada na fonte" tonal icone="document-text-outline" onPress={()=>abrir(regras.fonte)}/>
  </View>;
}
