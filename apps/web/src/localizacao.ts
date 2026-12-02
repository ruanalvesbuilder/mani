import * as Location from 'expo-location';
import { ErroLocalizacao, Posicao } from './localizacao-types';

export async function obterLocalizacao(): Promise<Posicao> {
  const permissao = await Location.requestForegroundPermissionsAsync();
  if (permissao.status !== 'granted') throw new ErroLocalizacao('negada', 'Localização não permitida. Escolha sua cidade ou libere o acesso nas configurações do aparelho.');
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const posicao = await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new ErroLocalizacao('timeout', 'Não conseguimos localizar você agora. Tente novamente ou escolha uma cidade.')), 12000); }),
    ]);
    return { latitude: posicao.coords.latitude, longitude: posicao.coords.longitude, precisao: posicao.coords.accuracy ?? 0 };
  } finally { clearTimeout(timer); }
}
