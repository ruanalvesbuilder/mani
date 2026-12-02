import assert from 'node:assert/strict';
import test from 'node:test';
import { medicamentos, unidades } from './catalog';
import { buscarMedicamentos, distanciaKm, filtrarUnidades, normalizar, rotaEndereco, telefoneUri } from './domain';
import { coresLeitura,preferenciasLeitura } from './leitura-preferencias';

test('preferências de leitura aceitam somente booleanos e descartam campos extras',()=>{
 assert.deepEqual(preferenciasLeitura({letraGrande:true,altoContraste:true,consulta:'privada'}),{letraGrande:true,altoContraste:true});
 for(const valor of [null,undefined,[],true,'true',{letraGrande:'true',altoContraste:1}])assert.deepEqual(preferenciasLeitura(valor),{letraGrande:false,altoContraste:false});
});

test('paletas de leitura preservam contraste dos pares textuais essenciais',()=>{
 const luminancia=(hex:string)=>{
   const rgb=hex.slice(1).match(/../g)!.map(c=>parseInt(c,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
   return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
 };
 const contraste=(a:string,b:string)=>{const x=luminancia(a),y=luminancia(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
 for(const escuro of [false,true])for(const alto of [false,true]){
   const c=coresLeitura(escuro,alto);
   for(const [frente,fundo] of [[c.texto,c.fundo],[c.texto,c.superficie],[c.secundario,c.fundo],[c.secundario,c.superficie],[c.secundario,c.suave],[c.branco,c.primario],[c.superficie,c.perigo],[c.perigo,c.perigoFundo]])assert.ok(contraste(frente,fundo)>=4.5,`${escuro}/${alto}: ${frente} em ${fundo}`);
   if(alto)assert.ok(contraste(c.linha,c.fundo)>=3);
 }
});

test('busca tolera acentos, caixa e erro de digitação sem inventar cobertura', () => {
  const resultados = buscarMedicamentos(medicamentos, 'metiformina');
  assert.equal(resultados.length, 3);
  assert.ok(resultados.every(r => r.apresentacao.includes('metformina')));
  assert.equal(buscarMedicamentos(medicamentos, 'medicamento inexistente').length, 0);
  assert.equal(buscarMedicamentos(medicamentos, 'sinvastatina 40').length, 1);
  assert.equal(buscarMedicamentos(medicamentos, 'Glifage').length, 0); // Marca ainda não verificada na Anvisa.
});

test('30 consultas sintéticas ao elenco oficial; não são receitas clínicas reais', () => {
  const consultas = ['metformina', 'metiformina', 'metformina 500', 'metformina 850', 'metformina prolongada', 'losartana', 'losartana 50', 'atenolol', 'atenolol 25', 'captopril', 'propranolol', 'hidroclorotiazida', 'enalapril', 'espironolactona', 'furosemida', 'metoprolol', 'sinvastatina 10', 'sinvastatina 20', 'sinvastatina 40', 'budesonida', 'salbutamol', 'ipratrópio', 'beclometasona', 'glibenclamida', 'insulina', 'alendronato', 'carbidopa', 'timolol', 'absorvente', 'fralda'];
  for (const consulta of consultas) assert.ok(buscarMedicamentos(medicamentos, consulta).length, consulta);
});

test('filtro por acidente respeita a fonte e não sugere lagarta sem verificação', () => {
  assert.equal(filtrarUnidades(unidades, 'lagarta').length, 0);
  assert.equal(filtrarUnidades(unidades, 'cobra', 'rondonopolis').length, 2);
  assert.equal(filtrarUnidades(unidades, '', 'município não coberto').length, 0);
  const ordenadas = filtrarUnidades(unidades, 'cobra', '', { latitude: -15.5618, longitude: -56.1067 });
  assert.equal(ordenadas[0].id, 'mt-9209352');
  assert.ok(ordenadas[0].distancia! < .1);
  assert.ok(ordenadas.every((u, i) => i === 0 || u.distancia! >= ordenadas[i - 1].distancia!));
  assert.equal(filtrarUnidades([{ ...unidades[0], latitude: null, longitude: null }], '', '', { latitude: -15.6, longitude: -56.1 })[0].distancia, null);
});

test('distância e links não inventam coordenadas e codificam endereços', () => {
  assert.equal(distanciaKm({ latitude: 0, longitude: 0 }, { latitude: 0, longitude: 0 }), 0);
  assert.ok(Math.abs(distanciaKm({ latitude: 0, longitude: 0 }, { latitude: 0, longitude: 1 }) - 111.19) < .1);
  assert.equal(telefoneUri('(66) 3411-4343'), 'tel:6634114343');
  const url = new URL(rotaEndereco(unidades[0]));
  assert.ok(url.searchParams.get('destination')?.includes('Água Boa'));
  assert.equal(normalizar('VÁRZEA  Grande'), 'varzea grande');
});
