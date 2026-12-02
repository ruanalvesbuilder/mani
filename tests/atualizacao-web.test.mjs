import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const codigo=await readFile(new URL('../apps/web/atualizacao/registrar-sw.js',import.meta.url),'utf8');
async function ambiente({falhaStorage=false,futuro=false,falhaRegistro=false}={}){
 const window=new EventTarget(),document=new EventTarget(),sw=new EventTarget();
 document.visibilityState='visible';sw.controller={};
 let agora=Date.UTC(2026,11,2),chamadas=0,falhar=false,gravado=futuro?String(agora+86400000):null;
 const registro={update:async()=>{chamadas++;if(falhar)throw new Error('Rede indisponível');}};
 sw.register=async()=>{if(falhaRegistro)throw new Error('Falha ao renovar');return registro;};
 sw.getRegistration=async()=>registro;
 const navegador={serviceWorker:sw,onLine:true},intervalos=[];
 vm.runInNewContext(codigo,{window,document,navigator:navegador,CustomEvent,Event,Date:{now:()=>agora},location:{reload:()=>{}},localStorage:{getItem:()=>{if(falhaStorage)throw new Error('Bloqueado');return gravado;},setItem:(_k,v)=>{if(falhaStorage)throw new Error('Bloqueado');gravado=v;}},setInterval:fn=>intervalos.push(fn),setTimeout,clearTimeout});
 const esperar=()=>new Promise(resolve=>setImmediate(resolve));await esperar();
 return {window,document,navegador,esperar,intervalos,chamadas:()=>chamadas,gravado:()=>gravado,avançar:ms=>{agora+=ms;},falhar:()=>{falhar=true;}};
}
test('rotina limita checagens explícitas a 24h e retoma ao voltar à página',async()=>{
 const a=await ambiente();assert.equal(a.chamadas(),1);
 a.avançar(23*3600000);a.window.dispatchEvent(new Event('online'));await a.esperar();assert.equal(a.chamadas(),1);
 a.avançar(3600000);a.document.dispatchEvent(new Event('visibilitychange'));await a.esperar();assert.equal(a.chamadas(),2);
 a.window.dispatchEvent(new Event('online'));await a.esperar();assert.equal(a.chamadas(),2);
});
test('falha não registra sucesso e checagem manual offline não faz requisição',async()=>{
 const a=await ambiente(),anterior=a.gravado();a.falhar();
 a.window.dispatchEvent(new Event('mani:verificar-versao'));await a.esperar();
 assert.equal(a.window.maniVersao.estado,'falha');assert.equal(a.gravado(),anterior);
 const n=a.chamadas();a.navegador.onLine=false;a.window.dispatchEvent(new Event('mani:verificar-versao'));await a.esperar();
 assert.equal(a.window.maniVersao.estado,'sem-rede');assert.equal(a.chamadas(),n);
});
test('armazenamento bloqueado preserva limite da checagem na sessão',async()=>{
 const a=await ambiente({falhaStorage:true});a.intervalos[0]();await a.esperar();assert.equal(a.chamadas(),1);
 a.avançar(86400000);a.intervalos[0]();await a.esperar();assert.equal(a.chamadas(),2);
});
test('data futura guardada não impede verificar versão',async()=>{
 const a=await ambiente({futuro:true});assert.equal(a.chamadas(),1);assert.equal(a.window.maniVersao.estado,'atual');
});
test('registro existente continua verificável quando renovar o registro falha',async()=>{
 const a=await ambiente({falhaRegistro:true});assert.equal(a.chamadas(),1);assert.equal(a.window.maniVersao.estado,'atual');
});
