// Executar no ambiente Windows x64 de referência, após npm ci.
// A CI usa checkout isolado. Não rodar junto do gerador ou de builds que leiam avisos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile,writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz=dirname(dirname(fileURLToPath(import.meta.url)));
const conferir=()=>spawnSync(process.execPath,['scripts/gerar_avisos.mjs','--check'],{cwd:raiz,encoding:'utf8'});

test('aviso próprio acompanha a AGPL do projeto sem reatribuir dependências',async()=>{
  const projeto=JSON.parse(await readFile(join(raiz,'package.json'),'utf8'));
  const aviso=await readFile(join(raiz,'THIRD_PARTY_NOTICES.txt'),'utf8');
  const licenca=await readFile(join(raiz,'LICENSE'),'utf8');
  assert.equal(projeto.license,'AGPL-3.0-only');
  assert.match(licenca,/GNU AFFERO GENERAL PUBLIC LICENSE/);
  assert.ok(aviso.includes(`Código próprio: ${projeto.license} © 2026 Ruan Alves. Cada dependência mantém sua licença.`));
  assert.match(aviso,/react@[^\r\n]+ — MIT/);
});

test('checagem recusa aviso alterado sem substituí-lo',async()=>{
  const caminho=join(raiz,'THIRD_PARTY_NOTICES.txt');
  const original=await readFile(caminho);
  const alterado=Buffer.concat([original,Buffer.from('\nAviso sintético de teste.\n')]);
  try {
    await writeFile(caminho,alterado);
    const resultado=conferir();
    assert.notEqual(resultado.status,0);
    assert.match(resultado.stderr,/Avisos desatualizados: THIRD_PARTY_NOTICES.txt/);
    assert.deepEqual(await readFile(caminho),alterado);
  } finally { await writeFile(caminho,original); }
  assert.equal(conferir().status,0,'Restaurar os bytes deve recuperar a checagem.');
});

test('manifesto inválido interrompe a geração sem alterar os relatórios',async()=>{
  const caminho=join(raiz,'licenses/origens.json');
  const original=await readFile(caminho);
  const aviso=await readFile(join(raiz,'THIRD_PARTY_NOTICES.txt'));
  const inventario=await readFile(join(raiz,'docs/DEPENDENCIAS.json'));
  try {
    await writeFile(caminho,'{invalido');
    const resultado=spawnSync(process.execPath,['scripts/gerar_avisos.mjs'],{cwd:raiz,encoding:'utf8'});
    assert.notEqual(resultado.status,0);
    assert.match(resultado.stderr,/SyntaxError/);
    assert.deepEqual(await readFile(join(raiz,'THIRD_PARTY_NOTICES.txt')),aviso);
    assert.deepEqual(await readFile(join(raiz,'docs/DEPENDENCIAS.json')),inventario);
  } finally { await writeFile(caminho,original); }
});
