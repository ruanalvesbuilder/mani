export type PreferenciasLeitura={letraGrande:boolean;altoContraste:boolean};
export function preferenciasLeitura(valor:unknown):PreferenciasLeitura {
  const v=valor&&typeof valor==='object'&&!Array.isArray(valor)?valor as Record<string,unknown>:{};
  return {letraGrande:v.letraGrande===true,altoContraste:v.altoContraste===true};
}

export const coresClaras={
  fundo:'#FAF5EA',superficie:'#FFFCF6',texto:'#34283F',secundario:'#665970',
  primario:'#34283F',suave:'#E6EBDD',linha:'#DBD1C6',destaque:'#F2C5AA',
  perigo:'#A52727',perigoFundo:'#FBE9E7',branco:'#FAF5EA',raiz:'#B95335',
};
const coresEscuras:typeof coresClaras={
  fundo:'#241B2D',superficie:'#34283F',texto:'#FAF5EA',secundario:'#D1C5D5',
  primario:'#FF9A77',suave:'#46394E',linha:'#6F5C77',destaque:'#F2C5AA',
  perigo:'#FFB4AB',perigoFundo:'#4C2424',branco:'#34283F',raiz:'#FF9A77',
};
export function coresLeitura(escuro:boolean,contraste:boolean):typeof coresClaras {
  const base=escuro?coresEscuras:coresClaras;
  if(!contraste)return base;
  return escuro?{...base,fundo:'#100C14',superficie:'#241B2D',texto:'#FFFFFF',secundario:'#FFFFFF',primario:'#FFB89D',linha:'#C6B6CC',branco:'#100C14',perigo:'#FFD3CD',raiz:'#FFB89D'}
    :{...base,texto:'#241B2D',secundario:'#34283F',linha:'#665970',perigo:'#8F1515',raiz:'#8A3518'};
}
