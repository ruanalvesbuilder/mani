import test from 'node:test';
import assert from 'node:assert/strict';
import {criarServidor,exigeGuia,aceitarResposta} from './servidor.mjs';
async function executar(fn,consultar){const servidor=criarServidor({consultar});await new Promise(r=>servidor.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+servidor.address().port;try{await fn(url);}finally{servidor.closeAllConnections();await new Promise(r=>servidor.close(r));}}
const chamada=(url,body,headers={})=>fetch(url+'/api/mani/conversar',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
test('urgência e perguntas clínicas não são enviadas ao modelo',async()=>{
 for(const msg of ['Fui picado por escorpião','Falta de ar','qual dose tomar','criança com dor'])assert.ok(exigeGuia(msg));
 await executar(async url=>{assert.equal((await chamada(url,{mensagem:'Fui picado por cobra'})).status,422);},()=>{throw new Error('O modelo não deveria ser chamado');});
});
test('explicação consulta modelo com contexto público e sem histórico',async()=>{
 let pedido;await executar(async url=>{const r=await chamada(url,{mensagem:'como encontro uma UBS?',historico:'privado'});assert.equal(r.status,200);assert.match((await r.json()).texto,/Unidades do SUS/);},async(_url,op)=>{pedido=JSON.parse(op.body);return Response.json({message:{content:JSON.stringify({acolhimento:'Vamos encontrar esse caminho juntos.'})}});});
 assert.equal(pedido.stream,false);assert.equal(pedido.messages.length,2);assert.ok(!JSON.stringify(pedido).includes('privado'));
});
test('falha ou resposta imprópria conserva o guia',async()=>{
 assert.ok(!aceitarResposta('Tome 50 mg e encontre soro disponivel.'));
 await executar(async url=>assert.equal((await chamada(url,{mensagem:'como encontro uma UBS?'})).status,422),async()=>Response.json({message:{content:JSON.stringify({acolhimento:'Tome 50 mg.'})}}));
 await executar(async url=>assert.equal((await chamada(url,{mensagem:'como encontro uma UBS?'})).status,503),async()=>{throw new Error('offline');});
});
test('entrada, métodos e limite de requisições são conferidos',async()=>{
 await executar(async url=>{
  assert.equal((await fetch(url+'/api/mani/conversar')).status,405);
  assert.equal((await chamada(url,{mensagem:'x'.repeat(601)})).status,400);
  for(let i=0;i<5;i++)await chamada(url,{mensagem:'Como usar a Mani?'});
  assert.equal((await chamada(url,{mensagem:'Como usar a Mani?'})).status,429);
 },async()=>Response.json({message:{content:JSON.stringify({acolhimento:'Vamos encontrar esse caminho juntos.'})}}));
});
test('disponibilidade só é confirmada para modelo instalado',async()=>{
 await executar(async url=>assert.equal((await(await fetch(url+'/api/mani/status')).json()).disponivel,true),async()=>Response.json({models:[{name:'qwen2.5:0.5b'}]}));
});
