import assert from 'node:assert/strict';
import test from 'node:test';
import { consultarCatalogo } from '../../api/catalogo';

test('contrato público devolve somente base oficial com ressalvas de cobertura', async () => {
  const resposta = consultarCatalogo(new Request('https://mani.test/remedio?q=metiformina'));
  const corpo = await resposta.json();
  assert.equal(resposta.status, 200);
  assert.equal(corpo.total, 3);
  assert.equal(corpo.estoque, 'nao_confirmado');
  assert.equal(corpo.cobertura, 'elenco_Farmacia_Popular');
});
test('não escreve dados, não aceita filtro inválido e não inventa resultados', async () => {
  assert.equal(consultarCatalogo(new Request('https://mani.test/soro', { method: 'POST' })).status, 405);
  assert.equal(consultarCatalogo(new Request('https://mani.test/soro?limite=-1')).status, 400);
  assert.equal(consultarCatalogo(new Request('https://mani.test/soro?tipo=desconhecido')).status, 400);
  assert.equal(consultarCatalogo(new Request('https://mani.test/segredo')).status, 404);
  const corpo = await consultarCatalogo(new Request('https://mani.test/soro?tipo=lagarta')).json();
  assert.equal(corpo.total, 0);
});
