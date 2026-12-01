/** Adaptador somente leitura para futura montagem na Mula; não abre servidor. */
import { medicamentos, unidades, VERSAO_BASE } from '../web/src/catalog';
import { buscarMedicamentos, filtrarUnidades } from '../web/src/domain';

export function consultarCatalogo(request: Request): Response {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  const responder = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
  if (request.method !== 'GET') return new Response(JSON.stringify({ erro: 'Método não permitido.' }), { status: 405, headers: { ...headers, Allow: 'GET' } });
  const url = new URL(request.url);
  if (!['/soro', '/remedio'].includes(url.pathname)) return responder({ erro: 'Rota não encontrada.' }, 404);
  const limite = Number(url.searchParams.get('limite') ?? 50);
  if (!Number.isInteger(limite) || limite < 1 || limite > 100) return responder({ erro: 'limite deve estar entre 1 e 100.' }, 400);
  const consulta = url.searchParams.get('q') ?? '';
  const municipio = url.searchParams.get('municipio') ?? '';
  const tipo = url.searchParams.get('tipo') ?? '';
  if (consulta.length > 100 || municipio.length > 100 || (tipo && !['cobra', 'escorpiao', 'aranha', 'lagarta'].includes(tipo))) return responder({ erro: 'Filtro inválido.' }, 400);
  const dados = url.pathname === '/remedio' ? buscarMedicamentos(medicamentos, consulta) : filtrarUnidades(unidades, tipo, municipio);
  return responder({ versao: VERSAO_BASE, cobertura: url.pathname === '/soro' ? 'parcial_MT' : 'elenco_Farmacia_Popular', estoque: 'nao_confirmado', total: dados.length, dados: dados.slice(0, limite), aviso: 'Não é orientação médica. Ausência na base não significa ausência de cobertura pelo SUS.' });
}
