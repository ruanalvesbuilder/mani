import regras from '../../../data/regras-retirada.json';
import { normalizar } from './domain';

export function documentosRetirada(apresentacao:string) {
  const nome=normalizar(apresentacao);
  return [regras.documento,...(nome.includes('absorvente')?regras.absorvente:nome.includes('fralda')?regras.fralda:regras.medicamento)];
}
