export type MudancasCadastro = { incluidos:number; removidos:number; alterados:number };
export type DiferencasCadastro = { farmacias:MudancasCadastro; unidades:MudancasCadastro };
export type VerificacaoBase = {
  verificado_em:string;
  resultado:'validado';
  totais:{farmacias:number;unidades:number;farmacias_com_coordenadas:number};
  diferencas?:{totais:DiferencasCadastro;estados:Record<string,DiferencasCadastro>};
};

export function resumoAlteracoes(diferencas?:DiferencasCadastro):string[] {
  if(!diferencas)return ['Comparação entre registros ainda não disponível nesta versão.'];
  if(Object.values(diferencas).every(v=>v.incluidos+v.removidos+v.alterados===0))return ['Nenhuma alteração nos registros em relação à base anterior. As fontes foram consultadas novamente.'];
  return (['farmacias','unidades'] as const).map(tipo=>{
    const v=diferencas[tipo];
    return `Cadastros de ${tipo==='farmacias'?'farmácias':'unidades'}: ${v.incluidos.toLocaleString('pt-BR')} ${v.incluidos===1?'incluído':'incluídos'}, ${v.removidos.toLocaleString('pt-BR')} ${v.removidos===1?'removido':'removidos'} e ${v.alterados.toLocaleString('pt-BR')} ${v.alterados===1?'alterado':'alterados'}.`;
  });
}

export function momentoVerificacao(iso:string):string {
  const data=new Date(iso);
  if(!Number.isFinite(data.getTime()))return 'Data de verificação indisponível';
  return `${data.toLocaleString('pt-BR',{timeZone:'UTC',dateStyle:'short',timeStyle:'short'})} UTC`;
}
