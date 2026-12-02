import { medicamentos } from './catalog';

// Aceitar somente item conhecido do catálogo e contexto de farmácia PFPB.
// Um parâmetro de rota não comprova estoque nem elegibilidade.
export function medicamentoDoPercurso(id:unknown,tipo='farmacia') {
  return tipo==='farmacia'&&typeof id==='string'?medicamentos.find(m=>m.id===id):undefined;
}
