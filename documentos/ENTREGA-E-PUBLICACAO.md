# Entrega 3.1 beta — 11/12/2026

Repositório: https://github.com/douglascorreacavasso/Clique-Divertido

Código base: master, commit `39797c430c3864b733eee2e6c7ce908ac781557b`. O HTML incluído corresponde ao blob publicado `5d56105d82d5c85fa8697a4a31fc311cab948c37` e é idêntico ao HTML dentro do APK. O pacote acrescenta ao código os downloads, este guia e a bateria suplementar local. Não contém a pasta .git, credenciais ou chave privada de assinatura.

## Uso local
- PC: descompacte e abra `index.html` no navegador. A instalação PWA e o cache dependem de contexto seguro (HTTPS ou localhost).
- Android 8.0+: instale `downloads/Clique-Divertido-3.1-beta.apk`. Trata-se de APK de desenvolvimento, não de publicação na Play Store. O dispositivo pode exigir autorização para instalar daquela fonte. Uma versão anterior com outra assinatura pode impedir atualização; desinstalar apaga as preferências locais.
- PIN: use o botão de tela cheia, cadastre PIN e arraste da parte inferior esquerda para a superior direita para sair. Ctrl+Shift+L no PC. Não é bloqueio do sistema operacional.

## Publicação manual — somente o APK
1. Acesse https://github.com/douglascorreacavasso/Clique-Divertido/releases/new com a sua conta.
2. Crie a tag `v3.1.0-beta` com alvo master (commit 39797c430c3864b733eee2e6c7ce908ac781557b).
3. Título: Clique Divertido 3.1 beta. Marque como pré-release.
4. Arraste os dois arquivos de `downloads/` (APK e SHA256SUMS.txt) para os anexos e publique.
5. Confira o download na página https://github.com/douglascorreacavasso/Clique-Divertido/releases/tag/v3.1.0-beta . O botão de APK do site já aponta para essa tag.

O código já está publicado; não é necessário reenviar o ZIP completo. Se desejar subir os materiais suplementares ao GitHub, preserve o histórico Git e copie os arquivos para o clone existente. Não substitua a pasta .git.

## Evidência de homologação
- GitHub Pages: sucesso, run 48829385490.
- Browser regression: 2 testes Playwright aprovados, run 48829385608, Chromium real sobre HTTP local no CI, inclui WebCrypto/PIN, toque, movimento reduzido, viewport móvel e recarga offline.
- Android: build e apksigner aprovados, run 48829242344; artifact 16547106847. Publicação automática em Releases retornou HTTP 403; APK recuperado do artifact e incluído neste pacote.
- Bateria suplementar: 145 figuras distintas renderizadas, 12 grupos, 10.000 eventos de clique em rajada (1 troca), 24 verificações de borda em 6 dimensões, zero exceções JS. Veja `testes-bateria-local.json` e `tests/test_bateria_local.py`. Este ensaio usa DOM Chromium com armazenamento e relógio simulados, porque HTTP local está bloqueado no ambiente de preparação do ZIP.
- Integridade APK: ZIP interno íntegro, HTML e manifesto idênticos ao código-fonte. SHA-256 disponível em downloads.

Não homologado em Android físico, iOS físico, instalação PWA em aparelho físico ou experiência sensorial com público-alvo. Não é ferramenta clínica. O APK é assinado com chave de debug; para distribuição de produção, utilizar chave de assinatura persistente.
