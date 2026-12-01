import React, { useEffect, useRef, useState } from 'react';
import { Asset } from 'expo-asset';
import { Image } from 'react-native';

const video = Asset.fromModule(require('../assets/brand/mascote/mani-colheita.webm')).uri;
const poster = Asset.fromModule(require('../assets/brand/mascote/mani-colheita.png')).uri;
export function Mascote({ tamanho = 140 }: { tamanho?: number }) {
  const [reduzir, setReduzir] = useState(true), [falhou, setFalhou] = useState(false);
  const elemento = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mudar = () => setReduzir(media.matches);
    mudar(); media.addEventListener('change', mudar);
    return () => media.removeEventListener('change', mudar);
  }, []);
  useEffect(() => {
    const el = elemento.current;
    if (!el) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) el.play().catch(() => setFalhou(true));
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduzir, falhou]);
  if (reduzir || falhou) return <Image source={{ uri: poster }} accessibilityLabel="Mani segurando uma folha de mandioca, com um cesto de raízes" style={{ width: tamanho, height: tamanho }} resizeMode="contain" />;
  return <video ref={elemento} src={video} poster={poster} muted loop playsInline autoPlay preload="metadata" onError={() => setFalhou(true)} aria-label="Mani segurando uma folha de mandioca, com um cesto de raízes" role="img" style={{ width: tamanho, height: tamanho, objectFit: 'contain', flexShrink: 0 }} />;
}
