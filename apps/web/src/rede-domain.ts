import metadata from '../../../data/rede-metadata.json';
import { Coordenadas, distanciaKm, normalizar } from './domain';

export const redeMetadata = metadata;
export const estadosRede = Object.keys(metadata.estados).sort();
export type LocalRede = {
  id: string; nome: string; uf: string; municipio: string; endereco: string; bairro: string;
  tipo: string; latitude: number | null; longitude: number | null; telefone: string | null;
  cnpj?: string; cnes?: string;
};
export type PacoteRede = { farmacias: LocalRede[]; unidades: LocalRede[]; consultado_em?: string; farmacia_atualizado_em?: string };
export function validarPacoteRede(valor: unknown, uf: string): PacoteRede {
  const v = valor as PacoteRede;
  if (!v || !Array.isArray(v.farmacias) || !Array.isArray(v.unidades)) throw new Error('Pacote de dados inválido.');
  for (const r of [...v.farmacias, ...v.unidades]) {
    if (!r || r.uf !== uf || typeof r.id !== 'string' || typeof r.nome !== 'string' || typeof r.municipio !== 'string' || typeof r.endereco !== 'string') throw new Error('Registro inválido na base regional.');
  }
  return v;
}
export function cidadeSugerida(posicao?: Coordenadas) {
  if (!posicao) return undefined;
  const candidatos = metadata.cidades.filter(c => c.latitude !== null && c.longitude !== null)
    .map(c => ({ ...c, distancia: distanciaKm(posicao, { latitude: c.latitude!, longitude: c.longitude! }) }))
    .sort((a,b) => a.distancia - b.distancia);
  return candidatos[0]?.distancia <= 80 ? candidatos[0] : undefined;
}
export function filtrarRede(dados: LocalRede[], consulta = '', municipio = '', tipo = '', posicao?: Coordenadas) {
  const q = normalizar(consulta), cidade = normalizar(municipio);
  return dados.filter(l => (!tipo || l.tipo === tipo) && (!cidade || normalizar(l.municipio).includes(cidade)) && (!q || normalizar(`${l.nome} ${l.municipio} ${l.bairro} ${l.endereco}`).includes(q)))
    .map(l => ({ ...l, distancia: posicao && l.latitude !== null && l.longitude !== null ? distanciaKm(posicao, { latitude:l.latitude,longitude:l.longitude }) : null }))
    .sort((a,b) => (a.distancia ?? Infinity) - (b.distancia ?? Infinity) || a.nome.localeCompare(b.nome, 'pt-BR'));
}
const minusculas=new Set(['de','da','do','das','dos','e','em','na','no','a','o','com','para']);
const siglas=new Set(['ESF','USF','PSF','UBS','UPA','SUS','EAP','SAE','CEO','CAF','LTDA','ME','EPP','MT','CPA','SAMU','CNES','APAE','II','III','IV','VI','VII','VIII','IX','XI','XII','XIII','XIV','XV']);
// Só palavras frequentes e sem ambiguidade; nomes próprios incomuns ficam sem acento, como na fonte.
const acentos:Record<string,string>={farmacia:'farmácia',farmacias:'farmácias',saude:'saúde',familia:'família',basica:'básica',agencia:'agência',imunizacao:'imunização',vacinacao:'vacinação',assistencia:'assistência',clinica:'clínica',policlinica:'policlínica',medico:'médico',odontologico:'odontológico',sao:'são',joao:'joão',jose:'josé',regiao:'região',laboratorio:'laboratório',publica:'pública',publico:'público',reabilitacao:'reabilitação',atencao:'atenção'};
/** O CNES publica nomes em caixa alta. Aqui muda só a apresentação na tela; a base e os textos compartilhados preservam o registro. */
export function nomeLegivel(texto:string){
  if(!texto||texto!==texto.toLocaleUpperCase('pt-BR'))return texto;
  return texto.split(' ').map((p,i)=>{
    if(siglas.has(p)||/\d|\//.test(p))return p;
    const base=p.toLocaleLowerCase('pt-BR'),palavra=acentos[base]??base;
    return i>0&&minusculas.has(palavra)?palavra:palavra.replace(/^(\P{L}*)(\p{L})/u,(_,a,b)=>a+b.toLocaleUpperCase('pt-BR'));
  }).join(' ');
}
export const tipoLocal: Record<string,string> = { farmacia:'Farmácia Popular',ubs:'Unidade básica',hospital:'Hospital',urgencia:'Pronto atendimento',unidade_mista:'Unidade mista',hemoterapia:'Hemoterapia',imunizacao:'Centro de imunização' };
export function fonteLocal(l: LocalRede) {
  return l.tipo === 'farmacia' ? metadata.fontes.farmacias : `https://apidadosabertos.saude.gov.br/cnes/estabelecimentos/${l.cnes}`;
}
export function enderecoCompleto(l: LocalRede) { return [l.endereco,l.bairro,l.municipio,l.uf,'Brasil'].filter(Boolean).join(', '); }
export function mapaUrl(l: LocalRede) {
  if (l.latitude !== null && l.longitude !== null) {
    const d=.012,lat=l.latitude,lon=l.longitude;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lon-d},${lat-d},${lon+d},${lat+d}&layer=mapnik&marker=${lat},${lon}`;
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto(l))}&output=embed&hl=pt-BR`;
}
