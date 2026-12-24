import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { cidadeSugerida, filtrarRede, mapaUrl, validarPacoteRede, LocalRede,nomeLegivel} from './rede-domain';
import { detectarCidade, responderGuia } from './guia-domain';
import { resumoAlteracoes } from './transparencia-domain';
import { textoFichaPublica,textoPreparoRetirada,textoFichaMedicamento,textoFichaSoro } from './ficha-publica';
import { rotaEndereco } from './domain';

test('compartilhar item usa documentos específicos e somente campos públicos',()=>{
 const item=medicamentos.find(m=>m.id==='pfpb-absorvente-higienico')!;
 const texto=textoFichaMedicamento({...item,consulta:'receita particular',posicaoUsuario:'segredo',marcado:true} as typeof item);
 assert.match(texto,/Autorização do Programa Dignidade Menstrual/);
 assert.ok(!texto.includes('Receita médica dentro da validade'));
 assert.match(texto,/Elenco: https:/);assert.match(texto,/Regras: https:/);
 assert.match(texto,/estoque não informado/);assert.match(texto,/não é prescrição/);
 for(const privado of ['receita particular','segredo','marcado'])assert.ok(!texto.includes(privado));
});

test('compartilhar soro prioriza 192, fonte e limites sem dados da sessão',()=>{
 const item={...unidades[0],telefone:'',posicaoUsuario:'segredo',conversa:'relato pessoal'};
 const texto=textoFichaSoro(item);
 assert.ok(texto.startsWith('Em emergência, ligue 192.'));
 assert.ok(texto.includes(item.nome));assert.ok(texto.includes(rotaEndereco(item)));
 assert.match(texto,/Telefone não informado/);assert.match(texto,/Fonte: https:/);
 assert.match(texto,/não confirma disponibilidade atual de soro/);
 assert.match(texto,/não é pedido de socorro/);
 assert.ok(!texto.includes('segredo'));assert.ok(!texto.includes('relato pessoal'));
});
import { leituraLocal,leituraMedicamento,leituraSoro } from './leitura-domain';
import { medicamentos,unidades } from './catalog';
import { medicamentoDoPercurso } from './percurso-domain';

const base:LocalRede={id:'farmacia-1',nome:'Farmácia Central',uf:'MT',municipio:'Cuiabá',bairro:'Centro',endereco:'Rua Um, 10',tipo:'farmacia',latitude:null,longitude:null,telefone:null};

test('percurso aceita somente item conhecido e farmácia, sem inferir estoque',()=>{
 assert.equal(medicamentoDoPercurso('pfpb-losartana-potassica-50mg')?.apresentacao,'losartana potássica 50mg');
 for(const valor of [undefined,null,{},['pfpb-losartana-potassica-50mg'],'item-inventado'])assert.equal(medicamentoDoPercurso(valor),undefined);
 assert.equal(medicamentoDoPercurso('pfpb-losartana-potassica-50mg','ubs'),undefined);
});

test('preparo compartilhado reúne destino, documentos e fontes sem confirmar estoque',()=>{
 const item=medicamentoDoPercurso('pfpb-absorvente-higienico')!;
 const texto=textoPreparoRetirada(base,item,'2026-12-02');
 assert.match(texto,/Farmácia Central/);assert.match(texto,/Item em consulta: absorvente higiênico/);
 assert.match(texto,/Estoque NÃO confirmado/);assert.match(texto,/Autorização do Programa Dignidade Menstrual/);
 assert.ok(!texto.includes('Receita médica dentro da validade'));
 assert.match(texto,/Regras: https:/);assert.match(texto,/não é reserva/);
 assert.throws(()=>textoPreparoRetirada({...base,tipo:'ubs'},item,'2026-12-02'));
 assert.ok(!textoFichaPublica(base,'2026-12-02').includes(item.apresentacao));
});

test('leitura mantém documentos por item, datas e limites sem URLs ou estado pessoal',()=>{
 const texto=leituraLocal({...base,conversa:'informacao privada'} as LocalRede,'2026-12-02');
 assert.match(texto,/2 de dezembro de 2026/);assert.match(texto,/Confirme estoque/);
 assert.match(texto,/Telefone não informado/);assert.ok(!texto.includes('http'));
 assert.ok(!texto.includes('informacao privada'));
 const absorvente=leituraMedicamento(medicamentos.find(m=>m.id==='pfpb-absorvente-higienico')!);
 assert.match(absorvente,/Autorização do Programa Dignidade Menstrual/);
 assert.ok(!absorvente.includes('Receita médica dentro da validade'));
 assert.match(leituraSoro(unidades[0]),/^Em emergência, ligue cento e noventa e dois/);
 assert.match(leituraSoro(unidades[0]),/não confirma disponibilidade atual de soro/);
 assert.match(leituraLocal(base,'2026-02-31'),/data não informada/);
});

test('ficha compartilhada preserva procedência e não inclui dados extras da sessão',()=>{
 const texto=textoFichaPublica({...base,consulta:'receita particular',posicaoUsuario:'segredo'} as LocalRede,'2026-12-02');
 assert.match(texto,/Farmácia Central/);assert.match(texto,/02\/12\/2026/);
 assert.match(texto,/Fonte: https:/);assert.match(texto,/Confirme estoque/);
 assert.match(texto,/sem coordenadas verificadas/);assert.match(texto,/Telefone não informado/);
 assert.ok(!texto.includes('segredo'));assert.ok(!texto.includes('receita particular'));
 const ponto=textoFichaPublica({...base,latitude:-15.6,longitude:-56.1,telefone:'1234'},'2026-12-02');
 assert.match(ponto,/destination=-15.6%2C-56.1/);assert.match(ponto,/Ponto cadastral/);
 assert.match(ponto,/Telefone: 1234/);
});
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
 assert.match(r.texto,/Não espere piorar/);assert.match(r.texto,/água e sabão/);
 assert.match(r.texto,/não é toda picada que exige soro/);
 assert.equal(r.acoes[2].destino,'soro');
 assert.ok(!responderGuia('Fui picado por escorpião em São Paulo SP').acoes.some(a=>a.destino==='soro'));
 assert.ok(!responderGuia('Fui picado por cobra em Cuiabá MT').texto.includes('água e sabão'));
 const med=responderGuia('Quero losartana em São Paulo SP');
 assert.equal(med.acoes.find(a=>a.destino==='buscar')?.valor,'losartana');assert.match(med.texto,/não confirma estoque/);
 assert.equal(detectarCidade('farmácia em Bom Jesus PI')?.uf,'PI');
 assert.equal(detectarCidade('farmácia em Bom Jesus'),undefined);
 assert.ok(responderGuia('quero vacina').acoes.some(a=>a.destino==='vacinas'));
 assert.ok(responderGuia('setembro amarelo').acoes.some(a=>a.destino==='campanhas'));
 assert.equal(responderGuia('Fui picado por cobra, quero a história da Mani').urgente,true);
 assert.match(responderGuia('quem é a Mani').texto,/lenda indígena/);
});

test('guia mantém região válida na continuação sem herdar cidade ambígua',()=>{
 const anterior={uf:'MT',municipio:'Cuiabá'};
 assert.equal(responderGuia('e vacina?',anterior).acoes.find(a=>a.destino==='rede')?.municipio,'Cuiabá');
 assert.equal(responderGuia('e farmácias em São Paulo SP?',anterior).acoes.find(a=>a.destino==='farmacias')?.uf,'SP');
 assert.equal(responderGuia('e farmácia em Bom Jesus?',anterior).acoes.find(a=>a.destino==='farmacias')?.uf,undefined);
 assert.equal(responderGuia('e vacina?',{uf:'XX',municipio:'Inventada'}).acoes.find(a=>a.destino==='rede')?.uf,undefined);
 assert.equal(responderGuia('socorro, falta de ar',anterior).acoes[0].valor,'192');
});

test('Dose Certa encaminha informação sem inventar participantes e urgência prevalece',()=>{
 const r=responderGuia('quero o medicamento do Dose Certa');
 assert.deepEqual(r.acoes,[{titulo:'Entender o Dose Certa',destino:'dose_certa'}]);
 assert.match(r.texto,/depende de edital e credenciamento/);
 assert.equal(responderGuia('Dose Certa, fui picado por escorpião').urgente,true);
});

test('nome em caixa alta fica legível só na apresentação',()=>{
  assert.equal(nomeLegivel('FARMACIA BASICA MUNICIPAL DE QUERENCIA MT'),'Farmácia Básica Municipal de Querencia MT');
  assert.equal(nomeLegivel('USF JOSE DA SILVA II'),'USF José da Silva II');
  assert.equal(nomeLegivel('RUA TREZE, S/N'),'Rua Treze, S/N');
  assert.equal(nomeLegivel('Rondonópolis'),'Rondonópolis');
  assert.equal(nomeLegivel(''),'');
});
