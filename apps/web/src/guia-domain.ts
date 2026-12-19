import { medicamentos } from './catalog';
import { normalizar } from './domain';
import { redeMetadata } from './rede-domain';
import { HISTORIA_MANI } from './voz';

export type AcaoGuia = { titulo: string; destino: 'soro'|'rede'|'farmacias'|'buscar'|'vacinas'|'campanhas'|'contatos'|'ligar'|'dose_certa'; valor?: string; uf?: string; municipio?: string };
export type RespostaGuia = { texto: string; urgente?: boolean; fonte?:string; acoes: AcaoGuia[] };
function cidadesMencionadas(texto:string){
  const t=normalizar(texto);
  return redeMetadata.cidades.filter(c=>{const nome=normalizar(c.municipio);return t===nome||t===`${nome} ${c.uf?.toLowerCase()}`||t.includes(`em ${nome}`)||t.includes(`cidade de ${nome}`);});
}
export function detectarCidade(texto: string) {
  const t=normalizar(texto),candidatas=cidadesMencionadas(texto);
  candidatas.sort((a,b)=>b.municipio.length-a.municipio.length);
  const primeira=candidatas[0];
  if(!primeira)return undefined;
  const mesma=candidatas.filter(c=>normalizar(c.municipio)===normalizar(primeira.municipio));
  const comUF=mesma.find(c=>new RegExp(`\\b${c.uf?.toLowerCase()}\\b`).test(t));
  return comUF??(mesma.length===1?primeira:undefined);
}
export function responderGuia(texto: string,anterior?:{uf:string;municipio:string}): RespostaGuia {
  const t=normalizar(texto),cidade=detectarCidade(texto);
  const valida=anterior&&redeMetadata.cidades.some(c=>c.uf===anterior.uf&&c.municipio===anterior.municipio);
  // Nome ambíguo novo nunca herda silenciosamente a cidade anterior.
  const regiao:{uf?:string;municipio?:string}=cidade?{uf:cidade.uf??undefined,municipio:cidade.municipio}:valida&&!cidadesMencionadas(texto).length?anterior:{};
  if(/\b(cobra|cobras|escorpiao|escorpioes|aranha|aranhas|lagarta|lagartas)\b|picad[oa]|mordid[oa]/.test(t))return {
    urgente:true,fonte:/escorpiao|escorpioes/.test(t)?'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-escorpioes':'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos',texto:`Procure atendimento médico imediatamente. Não espere piorar ou aguarde uma resposta aqui. Ligue 192 para orientação de urgência e encaminhamento ao serviço adequado. O Disque-Intoxicação também pode orientar: 0800 722 6001.\n\n${/escorpiao|escorpioes/.test(t)?'Na picada de escorpião, lavar o local com água e sabão pode ajudar, desde que não atrase a ida ao atendimento.\n\n':''}Nem todo hospital é referência para soroterapia. A equipe de saúde é quem avalia a necessidade e o tipo de soro; não é toda picada que exige soro. A Mani não confirma estoque. As referências cadastradas aqui cobrem apenas o piloto em MT.\n\n${regiao.municipio?`Posso mostrar os serviços cadastrados em ${regiao.municipio}, ${regiao.uf}.`:'Se puder, informe sua cidade e UF para localizar os serviços.'} Não espere esta busca para procurar ajuda.`,
    acoes:[{titulo:'Ligar SAMU 192',destino:'ligar',valor:'192'},{titulo:'Disque-Intoxicação',destino:'ligar',valor:'08007226001'},...(regiao.uf==='MT'?[{titulo:'Referências de soro (piloto MT)',destino:'soro' as const}]:[]),{titulo:'Ver pronto atendimento',destino:'rede',valor:'urgencia',...regiao}],
  };
  if(/emergencia|ambulancia|socorro|falta de ar|dor no peito|desmai|convuls/.test(t))return {urgente:true,texto:'Se há uma emergência ou risco imediato, ligue para o SAMU 192. A central orienta a situação e o atendimento. A Mani ajuda a localizar serviços, mas não faz avaliação clínica.',acoes:[{titulo:'Ligar SAMU 192',destino:'ligar',valor:'192'},{titulo:'Ver pronto atendimento',destino:'rede',valor:'urgencia',...regiao},{titulo:'Contatos rápidos',destino:'contatos'}]};
  if(/quem e (a |voce|mani)|sua historia|historia da mani|lenda|mandioca/.test(t))return {texto:HISTORIA_MANI,acoes:[{titulo:'Encontrar um serviço',destino:'rede'},{titulo:'Buscar um remédio',destino:'buscar'}]};
  if(/^(oi|ola|bom dia|boa tarde|boa noite|obrigad[oa])[!. ]*$/.test(t))return {texto:'Oi! Eu sou a Mani. Que bom ter você aqui. Me conte o que precisa encontrar: um remédio, uma farmácia, uma unidade de saúde ou informação sobre vacinação. Vamos por partes.',acoes:[{titulo:'Buscar remédio',destino:'buscar'},{titulo:'Encontrar atendimento',destino:'rede'},{titulo:'Vacinação',destino:'vacinas'}]};
  if(/\b(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|campanhas?)\b/.test(t)&&!/vacin|imuniza/.test(t))return {texto:'Cada mês traz temas que ajudam a conversar sobre cuidado. Reuni campanhas de conscientização com fonte e data; elas não confirmam ações ou atendimento na sua cidade. Você pode escolher o mês que quer conhecer.',acoes:[{titulo:'Conhecer campanhas do mês',destino:'campanhas'},{titulo:'Encontrar uma UBS',destino:'rede',valor:'ubs',...regiao}]};
  if(/vacin|imuniza|campanha/.test(t))return {texto:'Posso mostrar as atualizações oficiais de vacinação aqui na Mani e localizar unidades cadastradas. Campanhas, públicos e disponibilidade podem variar por município; confirme a orientação com a sala de vacinação.',acoes:[{titulo:'Vacinação e campanhas',destino:'vacinas'},{titulo:'Localizar unidades',destino:'rede',valor:'imunizacao',...regiao}]};
  if(/\bdose certa\b/.test(t))return {texto:'O Aqui Tem Dose Certa foi anunciado para formulações manipuladas pediátricas pelo Farmácia Popular. O atendimento depende de edital e credenciamento; não confirmei lista de farmácias ou início do atendimento. Posso explicar a ação e mostrar a fonte e a data da revisão. Não calculo doses nem oriento manipulação.',acoes:[{titulo:'Entender o Dose Certa',destino:'dose_certa'}]};
  const palavras=t.split(' ').filter(p=>p.length>=5);
  const ignorar=new Set(['cloridrato','maleato','brometo','besilato','dipropionato','acetato','sulfato','humana','regular','potassica','sodio']);
  const encontrado=palavras.find(p=>!ignorar.has(p)&&medicamentos.some(m=>normalizar(m.principio_ativo).split(' ').includes(p)));
  if(encontrado||/remedio|medicamento|farmacia|drogaria|gratuit/.test(t))return {texto:encontrado?`Encontrei ${encontrado} no elenco consultado do Farmácia Popular. Abra a busca para conferir a concentração e apresentação da receita. Também posso mostrar farmácias participantes na região; a lista não confirma estoque.`:'Posso consultar o elenco Farmácia Popular e encontrar farmácias participantes. Diga o princípio ativo que aparece na receita. Não encontrar um item nessa lista não significa que ele não seja coberto por outro programa do SUS.',acoes:[{titulo:encontrado?`Buscar ${encontrado}`:'Buscar medicamento',destino:'buscar',valor:encontrado},{titulo:'Encontrar farmácias',destino:'farmacias',...regiao}]};
  if(/contato|telefone|numero/.test(t))return {texto:'Aqui estão os contatos rápidos. Em urgência médica, priorize o SAMU 192. Informações administrativas e ouvidoria usam canais diferentes.',acoes:[{titulo:'Abrir contatos',destino:'contatos'},{titulo:'Ligar SAMU 192',destino:'ligar',valor:'192'}]};
  if(cidade)return {texto:`Encontrei ${cidade.municipio}, ${cidade.uf}. O que você precisa encontrar nessa região?`,acoes:[{titulo:'Farmácias participantes',destino:'farmacias',...regiao},{titulo:'Unidades do SUS',destino:'rede',...regiao},{titulo:'Pronto atendimento',destino:'rede',valor:'urgencia',...regiao}]};
  return {texto:'Eu ajudo a encontrar serviços públicos de saúde. Você pode escrever “farmácias em Cuiabá MT”, “preciso de vacina” ou dizer que houve um acidente com escorpião. Sou um guia automático de acesso a serviços; não faço diagnóstico nem indico tratamento.',acoes:[{titulo:'Buscar remédio',destino:'buscar'},{titulo:'Encontrar atendimento',destino:'rede'},{titulo:'Vacinação',destino:'vacinas'},{titulo:'Contatos rápidos',destino:'contatos'}]};
}
