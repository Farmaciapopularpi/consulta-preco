# App Android (.apk) da Consulta de Preço

O app é uma "casca" Android (Capacitor) que abre o site oficial:
https://farmaciapopularpi.github.io/consulta-preco/

Por isso, **toda melhoria publicada no site já aparece no app**, sem reinstalar.

## Como gerar o .apk
Automático: a cada alteração nesta pasta (`android-app/`) ou no arquivo do workflow, o GitHub
gera um novo .apk (aba **Actions** → "App Android (APK)"). Também dá para rodar manualmente em
Actions → App Android (APK) → **Run workflow**.

O arquivo fica disponível em **Releases → "App Android"** (link fixo):
https://github.com/Farmaciapopularpi/consulta-preco/releases/tag/app-android

## Observações
- `debug.keystore.b64` é a chave de assinatura de teste (pública por natureza). Ela é fixa para que
  as atualizações instalem por cima da versão anterior. Para publicar na Google Play, criar uma
  chave de produção e guardá-la nos *Secrets* do GitHub (nunca no repositório).
- Permissões: Internet e Câmera (leitura de código de barras).
