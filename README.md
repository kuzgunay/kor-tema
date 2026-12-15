# Kor

Claude masaüstü uygulaması için gözü yormayan, kırmızı ve siyah ağırlıklı koyu tema. Adı sönmekte olan közden geliyor.

- Zemin saf siyah değil, kırmızıya çalan çok koyu bir ton. Yazı saf beyaz değil, sıcak krem.
- Düğmeler koyu bordo. Senin mesajların şarap rengi bir kutuda, başlıklar soluk kırmızı.
- Silme ve hata rengi turuncuya kayar; sıradan kırmızı düğmelerle karışmaz.
- Ana yazının zeminle kontrastı 12:1 ve üstü.

## Kurulum

Terminalde:

```
claude plugin install kor-tema --marketplace kuzgunay/kor-tema
```

Sonra uygulamada yeni bir Code oturumu aç. Claude Code 2.1.345 ile denendi.

Kaldırmak için: `claude plugin uninstall kor-tema`

## Bilinmesi gerekenler

- Tema yalnız koyu görünüm içindir; uygulama açık modda olsa da oturum koyu görünür.
- Terminalde tema çizilmez. İzin pencereleri uygulamanın kendi renklerinde kalır.
- Renkleri değiştirmek için `hooks/register.ts` dosyasına bak.

## English

Kor ("ember") is a calm, dark red-and-black theme for Code sessions in the Claude desktop app: warm near-black surfaces, cream text instead of pure white, deep burgundy buttons and wine-colored message bubbles. Install it from a terminal with the command above, then open a new Code session. It is dark only, and it draws nothing in the terminal.
