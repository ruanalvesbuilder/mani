import http from 'node:http';
import {fileURLToPath} from 'node:url';

const normalizar=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function exigeGuia(texto){return /picad|mordid|escorp|cobra|aranha|lagarta|soro|socorro|emergencia|falta de ar|dor|desmai|convuls|vomit|sangr|sintoma|dose|tomar|tome|tratamento|diagnost|gravida|crianca/.test(normalizar(texto));}
export function aceitarResposta(texto){return typeof texto==='string'&&texto.length>=15&&texto.length<=180&&!/https?:|\d|\b(ubs|cnes|soro|agencia|centro|secretaria|hospital|medico|tome|tomar|prescrev|diagnostic|dosagem|estoque|vaga)/i.test(normalizar(texto));}
export function roteiro(texto){
 const t=normalizar(texto);
 if(/regulacao|central de vagas|fila/.test(t))return 'A regulação organiza o acesso ao SUS em estados e municípios. A Mani não consulta sua fila pessoal nem informa vagas em tempo real. Procure a UBS ou o canal de regulação responsável no seu município para orientação sobre a solicitação.';
 if(/farmacia|remedio|medicamento/.test(t))return 'Na aba Buscar, consulte o princípio ativo. A ficha mostra apresentação, documentos e farmácias participantes. Confirme as regras e o estoque com a farmácia; estar na lista não confirma disponibilidade.';
 if(/ubs|unidade|posto|atendimento/.test(t))return 'No Início, escolha Unidades do SUS. Selecione estado e município e use o filtro UBS, se for o serviço procurado. Abra a ficha para conferir endereço, contato e fonte. Cadastro não confirma funcionamento, vaga ou atendimento no momento.';
 if(/vacin/.test(t))return 'Abra Vacinação para ler as atualizações oficiais e encontrar unidades cadastradas. A notícia não confirma doses disponíveis na sua cidade; consulte a unidade sobre o atendimento.';
 return 'Você pode escolher uma necessidade no Início, procurar um item em Buscar ou conversar com o guia da Mani. Confira a fonte e a data na ficha antes de usar a informação.';
}

export function criarServidor({ollama=process.env.OLLAMA_URL??'http://ollama:11434',modelo=process.env.OLLAMA_MODEL??'qwen2.5:0.5b',consultar=fetch}={}){
 const limites=new Map();let ativo=false;
 const servidor=http.createServer(async(req,res)=>{
  const enviar=(status,dados)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(dados));};
  if(req.url==='/healthz')return enviar(200,{ok:true});
  if(req.url==='/api/mani/status'&&req.method==='GET'){
   try{const r=await consultar(ollama+'/api/tags',{signal:AbortSignal.timeout(3000)});const d=await r.json();return enviar(200,{disponivel:r.ok&&d.models?.some(m=>m.name===modelo)===true,modelo});}catch{return enviar(503,{disponivel:false});}
  }
  if(req.url!=='/api/mani/conversar')return enviar(404,{erro:'Não encontrado'});
  if(req.method!=='POST')return enviar(405,{erro:'Método não permitido'});
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']??''))return enviar(415,{erro:'Use JSON'});
  // Só o gateway expõe este serviço; ele substitui o cabeçalho pelo IP remoto real.
  const ip=String(req.headers['x-mani-ip']??req.socket.remoteAddress),agora=Date.now();
  for(const [k,v] of limites)if(v.fim<agora)limites.delete(k);
  if(limites.size>=5000&&!limites.has(ip))return enviar(429,{erro:'Aguarde um minuto e tente novamente.'});
  const limite=limites.get(ip)??{fim:agora+60000,total:0};limite.total++;limites.set(ip,limite);
  if(limite.total>6||limites.size>5000)return enviar(429,{erro:'Aguarde um minuto e tente novamente.'});
  let corpo='';
  req.setEncoding('utf8');
  try{for await(const chunk of req){corpo+=chunk;if(Buffer.byteLength(corpo)>8192)return enviar(413,{erro:'Mensagem muito longa'});}}catch{return;}
  let dados;try{dados=JSON.parse(corpo);}catch{return enviar(400,{erro:'JSON inválido'});}
  if(!dados||typeof dados.mensagem!=='string'||!dados.mensagem.trim()||dados.mensagem.length>600)return enviar(400,{erro:'Use uma mensagem com até 600 caracteres.'});
  if(exigeGuia(dados.mensagem))return enviar(422,{usarGuia:true});
  if(ativo)return enviar(503,{erro:'A IA está ocupada. O guia continua disponível.'});
  ativo=true;
  try{
   const r=await consultar(ollama+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(45000),body:JSON.stringify({model:modelo,stream:false,keep_alive:'5m',format:{type:'object',properties:{acolhimento:{type:'string',maxLength:140}},required:['acolhimento'],additionalProperties:false},options:{temperature:0,num_predict:90,num_ctx:512},messages:[{role:'system',content:'Crie uma frase curta e acolhedora em português. Não cite serviços, instituições ou fatos de saúde. Responda JSON com a chave acolhimento. Exemplo: {"acolhimento":"Vamos encontrar esse caminho juntos."}'},{role:'user',content:'Acolha quem precisa de ajuda para encontrar informações em um aplicativo.'}]})});
   if(!r.ok)throw new Error('Modelo indisponível');const d=await r.json(),texto=JSON.parse(d.message?.content??'{}').acolhimento?.trim();
   if(!aceitarResposta(texto))return enviar(422,{usarGuia:true});
   return enviar(200,{texto:texto+'\n\n'+roteiro(dados.mensagem),modelo,limite:'Acolhimento com IA; passos de acesso mantidos pelo guia validado. Confira as fichas e fontes.'});
  }catch{return enviar(503,{erro:'Não foi possível usar a IA. O guia continua disponível.'});}
  finally{ativo=false;}
 });
 servidor.requestTimeout=10000;servidor.headersTimeout=10000;servidor.maxConnections=32;
 return servidor;
}
if(process.argv[1]===fileURLToPath(import.meta.url))criarServidor().listen(Number(process.env.PORT??8090),'0.0.0.0');
