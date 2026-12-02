import { ErroLocalizacao, Posicao } from './localizacao-types';

export function obterLocalizacao(): Promise<Posicao> {
  return new Promise((resolve, reject) => {
    if (!globalThis.navigator?.geolocation) {
      reject(new ErroLocalizacao('indisponivel', 'Seu navegador não disponibilizou a localização. Busque pelo município.')); return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude, precisao: coords.accuracy }),
      erro => reject(new ErroLocalizacao(erro.code === 1 ? 'negada' : erro.code === 3 ? 'timeout' : 'indisponivel',
        erro.code === 1 ? 'Localização não permitida. Você pode escolher uma cidade ou liberar o acesso nas configurações do navegador.' : 'Não conseguimos localizar você agora. Tente novamente ou escolha uma cidade.')),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 120000 },
    );
  });
}
