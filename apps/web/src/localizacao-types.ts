export type Posicao = { latitude: number; longitude: number; precisao: number };
export class ErroLocalizacao extends Error {
  constructor(public motivo: 'negada' | 'timeout' | 'indisponivel', mensagem: string) { super(mensagem); }
}
