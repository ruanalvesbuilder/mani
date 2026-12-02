import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

// Usar a resolução do consumidor real, incluindo possíveis dependências aninhadas.
const exigir=createRequire(resolve('node_modules/@expo/cli/package.json'));
const {getCodeSigningInfoAsync}=exigir('./build/src/utils/codesigning.js');
const {parseDictionary,serializeDictionary}=exigir('structured-headers');

test('Expo aceita expectativa de assinatura sem projeto EAS e sem buscar credenciais',async()=>{
  assert.equal(await getCodeSigningInfoAsync({},null),null);
  // Sem extra.eas.projectId, o próprio Expo retorna antes de autenticar/buscar chaves.
  assert.equal(await getCodeSigningInfoAsync({},'keyid="expo-root", alg="rsa-v1_5-sha256"'),null);
});

test('Expo continua rejeitando cabeçalhos inválidos e chave interna Expo Go',async()=>{
  for(const [cabecalho,erro] of [
    ['keyid="sem fim',/Invalid value for expo-expect-signature/],
    ['alg="rsa-v1_5-sha256"',/keyid not present/],
    ['keyid=123',/Invalid value for keyid/],
    ['keyid="expo-root", alg=123',/Invalid value for alg/],
    ['keyid="expo-go"',/cannot sign with embedded keyid=expo-go/],
  ])await assert.rejects(getCodeSigningInfoAsync({},cabecalho),erro);
});

test('dicionário de assinatura mantém formato consumido pelo manifesto do Expo',()=>{
  // Mesmo formato [valor, Map de parâmetros] usado pelo middleware do Expo.
  const valores={sig:'assinatura-sintetica',keyid:'chave-teste',alg:'rsa-v1_5-sha256'};
  const dicionario=new Map(Object.entries(valores).map(([k,v])=>[k,[v,new Map()]]));
  const cabecalho=serializeDictionary(dicionario);
  assert.equal(cabecalho,'sig="assinatura-sintetica", keyid="chave-teste", alg="rsa-v1_5-sha256"');
  assert.deepEqual(parseDictionary(cabecalho),dicionario);
});
