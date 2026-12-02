import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { cidadeSugerida, filtrarRede, mapaUrl, validarPacoteRede, LocalRede } from './rede-domain';
import { detectarCidade, responderGuia } from './guia-domain';
import { resumoAlteracoes } from './transparencia-domain';

const base:LocalRede={id:'farmacia-1',nome:'Farmácia Central',uf:'MT',municipio:'Cuiabá',bairro:'Centro',endereco:'Rua Um, 10',tipo:'farmacia',latitude:null,longitude:null,telefone:null};
test('transparência distingue comparação ausente de cadastros inalterados',()=>{
 assert.match(resumoAlteracoes()[0],/não disponível/);
 const zero={incluidos:0,removidos:0,alterados:0};
 assert.match(resumoAlteracoes({farmacias:zero,unidades:zero})[0],/Nenhuma alteração/);
 const alterados=resumoAlteracoes({farmacias:{incluidos:2,removidos:1,alterados:3},unidades:zero});
 assert.match(alterados[0],/2 incluídos, 1 removido e 3 alterados/);
});
test('busca nacional não inventa coordenadas e distingue endereço de ponto cadastral',()=>{
 const semPonto=filtrarRede([base],'farmacia','cuiaba','',{latitude:-15.5,longitude:-56.1});
 assert.equal(semPonto.length,1);assert.equal(semPonto[0].distancia,null);
 assert.ok(mapaUrl(base).startsWith('https://www.google.com/maps?q='));
 const comPonto={...base,latitude:-15.5,longitude:-56.1};
 assert.equal(filtrarRede([comPonto],'','','',{latitude:-15.5,longitude:-56.1})[0].distancia,0);
 assert.ok(mapaUrl(comPonto).includes('marker=-15.5,-56.1'));
 assert.throws(()=>validarPacoteRede({farmacias:[base],unidades:[]},'SP'));
 assert.equal(cidadeSugerida({latitude:40,longitude:0}),undefined);
});
test('guia prioriza emergência e encaminha serviço sem diagnóstico ou estoque',()=>{
 const r=responderGuia('Fui picado por escorpião em Cuiabá MT');
 assert.equal(r.urgente,true);assert.equal(r.acoes[0].valor,'192');
 assert.equal(r.acoes.find(a=>a.destino==='rede')?.municipio,'Cuiabá');
 assert.equal(r.acoes.find(a=>a.destino==='rede')?.uf,'MT');
 assert.match(r.texto,/equipe de saúde/);
 const med=responderGuia('Quero losartana em São Paulo SP');
 assert.equal(med.acoes.find(a=>a.destino==='buscar')?.valor,'losartana');assert.match(med.texto,/não confirma estoque/);
 assert.equal(detectarCidade('farmácia em Bom Jesus PI')?.uf,'PI');
 assert.equal(detectarCidade('farmácia em Bom Jesus'),undefined);
 assert.ok(responderGuia('quero vacina').acoes.some(a=>a.destino==='vacinas'));
 assert.ok(responderGuia('setembro amarelo').acoes.some(a=>a.destino==='campanhas'));
 assert.equal(responderGuia('Fui picado por cobra, quero a história da Mani').urgente,true);
 assert.match(responderGuia('quem é a Mani').texto,/lenda indígena/);
});
