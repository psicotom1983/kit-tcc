# Alarme nativo (versão APK) — o que dá e o que não dá pra fazer por aqui

## Por que isso não sai pronto do chat
Um alarme que toca **mesmo com o app totalmente fechado** (tela preta, app morto) só existe em app nativo Android — depende do Android SDK, do Gradle e de um emulador/celular para testar, nada disso existe no ambiente de nuvem onde o Claude roda aqui. Por isso este arquivo é um **guia passo a passo**, pra você (ou o Claude Code no seu computador, que já constrói o kit) seguir no seu PC.

## Caminho recomendado: Capacitor (reaproveita 100% do kit atual)
O [Capacitor](https://capacitorjs.com) empacota o PWA que já existe (`index.html` + os `.js`) dentro de um app Android de verdade, sem reescrever nada do kit.

1. No seu PC, dentro da pasta do projeto (`E:\ARQUIVOS\CLAUDE\kit-tcc`), com Node.js instalado:
   ```
   npm init -y
   npm install @capacitor/core @capacitor/android
   npm install -D @capacitor/cli
   npx cap init "Kit Clínico TCC" "br.com.kittcc.app" --web-dir=.
   npx cap add android
   ```
2. Instale o **Android Studio** (gratuito) — é ele quem traz o Android SDK e o emulador.
3. Instale o plugin de notificações locais, que permite agendar alarmes que tocam com o app fechado:
   ```
   npm install @capacitor/local-notifications
   npx cap sync
   ```
4. No código do kit (`agenda.js`), ao salvar um evento com lembretes, além do que já existe hoje, chamar `LocalNotifications.schedule(...)` (API do plugin) para cada horário de lembrete — isso faz o Android tocar o alarme sozinho, sem o app aberto.
5. Abra a pasta `android` no Android Studio → Build → Generate Signed Bundle/APK → siga o assistente (cria uma chave de assinatura na primeira vez, guarde-a).
6. O APK gerado já pode ser instalado direto no celular (ou publicado na Play Store, se quiser).

## Alternativa mais simples (menos robusta)
Enquanto o app não vira APK, o kit já usa o melhor que um PWA consegue sozinho:
- Avisos escalonados com o kit aberto (já funciona).
- Exportar para a agenda do celular/Google (.ics), cujos alarmes tocam com o kit fechado — já funciona.
- Os avisos por e-mail/WhatsApp (ver Configurações → 🔔 Avisos) também chegam com o kit fechado, via Google Apps Script.

## Resumindo
- **Hoje, sem instalar nada**: alarme pela agenda do celular + avisos por e-mail/WhatsApp já cobrem "kit fechado".
- **Alarme nativo de verdade** (vibração/som tocando pelo próprio Kit, estilo despertador): precisa virar APK com Capacitor, no seu computador — não dá pra gerar esse arquivo aqui no chat.
