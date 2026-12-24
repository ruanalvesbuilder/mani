#!/usr/bin/env bash
# Gera um APK de TESTE da Mani no Docker local, a partir do último commit.
# Assinado com a chave de depuração pública do modelo Expo: não serve para loja
# nem para distribuição. Ver docs/APK-TESTE.md.
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGEM="${MANI_APK_IMAGEM:-reactnativecommunity/react-native-android:v22.0@sha256:e817ea1959719c97c05adbc55348ebe21d286cec2caed1f18ad3c4b88c08cbf7}"
CPUS="${MANI_APK_CPUS:-8}"
MEMORIA="${MANI_APK_MEMORIA:-10g}"
ARQUITETURAS="${MANI_APK_ARQUITETURAS:-armeabi-v7a,arm64-v8a}"
REVISAO="$(git rev-parse --short HEAD)"
SAIDA="artifacts/apk"
ARQUIVO="mani-teste-$REVISAO.apk"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Aviso: há mudanças sem commit; o APK usa apenas o commit $REVISAO." >&2
fi
mkdir -p "$SAIDA"

# Etapas executadas dentro do contêiner. O log vai para stderr; stdout leva só o APK.
ETAPAS='
set -euo pipefail
exec 3>&1 1>&2
mkdir -p /mani && cd /mani && tar x
npm ci --no-audit --no-fund </dev/null
export NODE_ENV=production
cd apps/web
CI=1 npx --no-install expo prebuild --platform android --no-install
cd android
./gradlew --no-daemon --console=plain --max-workers=4 \
  -Dorg.gradle.jvmargs="-Xmx4g -XX:MaxMetaspaceSize=1g" \
  -PreactNativeArchitectures="$ARQUITETURAS" :app:assembleRelease </dev/null
cat app/build/outputs/apk/release/app-release.apk >&3
'

# core.autocrlf=false mantém no pacote os bytes registrados no Git.
export MSYS_NO_PATHCONV=1
git -c core.autocrlf=false archive --format=tar HEAD \
  | docker run --rm -i --name "mani-apk-$REVISAO" \
      --cpus "$CPUS" --memory "$MEMORIA" \
      -e ARQUITETURAS="$ARQUITETURAS" \
      -e EXPO_NO_TELEMETRY=1 \
      -v mani-apk-gradle:/root/.gradle -v mani-apk-npm:/root/.npm \
      "$IMAGEM" bash -c "$ETAPAS" > "$SAIDA/$ARQUIVO.parcial"

mv "$SAIDA/$ARQUIVO.parcial" "$SAIDA/$ARQUIVO"
(cd "$SAIDA" && sha256sum "$ARQUIVO" | tee "$ARQUIVO.sha256")
