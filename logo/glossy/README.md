# Logo do Maktub: versão glossy (gota de gel)

É a gota de lava aprovada, agora em gel translúcido no estilo Aqua, feita com o motor `maktub-app-icon` (branch `claude/motor-icones-31c45c`). Os 5 conceitos que foram comparados estão em `receitas.png` (o escolhido foi o 1).

| Arquivo | O que é |
|---|---|
| `g1-gota.svg` | Glifo plano (a mesma gota do kit em `logo/`) |
| `gota-gel.svg` | A logo glossy sozinha, sem placa, 1024 |
| `maktub-gel-horizontal-escuro.svg` / `-claro.svg` | Gota de gel + "maktub" em Ubuntu Sans |
| `kit/` | Ícone de app: a gota de gel numa placa Mocha. Tem `ios/`, `macos/`, `android/`, `windows/` e `web/`; veja `kit/preview.png` |

**Por que o ícone de app tem placa:** sem placa, o iOS cortaria a gota pela máscara e recusaria o fundo transparente. Por isso a logo é a gota solta e o ícone é a gota sobre a placa Mocha.

Pra usar o kit:
- **iOS:** `kit/ios/AppIcon.appiconset` no `Assets.xcassets`.
- **macOS:** `iconutil -c icns kit/macos/AppIcon.iconset`, num Mac.
- **Android:** `kit/android/mipmap-*` em `res/`.
- **Windows:** `kit/windows/app.ico` no executável.
- **Web:** os arquivos de `kit/web/` mais o `head.html`.

Pra gerar de novo:
```
python logo/glossy/glifos.py
python <motor>/scripts/glossy.py logo/glossy/g1-gota.svg -o logo/glossy/gota-gel.svg --style object --glyph jelly --accent sky
python logo/glossy/lockup.py
python <motor>/scripts/app_icon_kit.py logo/glossy/g1-gota.svg --name Maktub --style tile --glyph jelly --accent sky --glyph-color sky --top "#1E1E2E" --bottom "#11111B" -o logo/glossy/kit
```
