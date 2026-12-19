// Exemplos de código usados em mais de uma página. A API é a planejada pros pacotes do Maktub.
export const BUTTON = [
  { label: "SwiftUI", lang: "swift", code: `
import MaktubUI

Button("Publicar", systemImage: "paperplane") { publicar() }
  .buttonStyle(.maktub(.primary))      // gel leve na cor principal

Button("Cancelar") { fechar() }
  .buttonStyle(.maktub(.secondary))` },
  { label: "Compose", lang: "kotlin", code: `
import dev.maktub.ui.*

MkButton(onClick = { publicar() }, variant = MkVariant.Primary) {
    MkIcon(Ph.PaperPlane)
    Text("Publicar")
}
MkButton(onClick = { fechar() }, variant = MkVariant.Secondary) { Text("Cancelar") }` },
  { label: "Rust", lang: "rust", code: `
// Windows nativo com Slint + maktub
import { MkButton } from "@maktub-ds/slint";

MkButton {
    text: "Publicar";
    icon: @image-url("ph/paper-plane.svg");
    variant: primary;
    clicked => { root.publicar(); }
}` },
  { label: "Web Components", lang: "html", code: `
<script type="module" src="https://cdn.maktub.dev/web/maktub.js"></script>

<mk-button variant="primary" icon="paper-plane">Publicar</mk-button>
<mk-button variant="secondary">Cancelar</mk-button>` },
  { label: "React", lang: "tsx", code: `
import { Button } from "@maktub-ds/react";

<Button variant="primary" icon="paper-plane" onClick={publicar}>Publicar</Button>
<Button variant="secondary" onClick={fechar}>Cancelar</Button>` },
  { label: "CSS", lang: "html", code: `
<link rel="stylesheet" href="@maktub-ds/web/maktub.css">

<button class="btn pri"><i class="ph ph-paper-plane"></i>Publicar</button>
<button class="btn sec">Cancelar</button>` },
];

export const INSTALL = [
  { label: "Web", lang: "bash", code: `npm install @maktub-ds/tokens @maktub-ds/web` },
  { label: "iOS e Mac", lang: "swift", code: `// Package.swift
.package(url: "https://github.com/maktub/maktub-swift", from: "0.1.0")` },
  { label: "Android", lang: "kotlin", code: `// build.gradle.kts
dependencies {
    implementation("dev.maktub:ui-compose:0.1.0")
}` },
  { label: "Windows (Rust)", lang: "bash", code: `cargo add maktub maktub-slint` },
];

export const SYSTEM_COLOR = [
  { label: "Compose", lang: "kotlin", code: `
// Android 12+: Material You. Antes disso, Sky.
val dark = isSystemInDarkTheme()
val sistema = if (Build.VERSION.SDK_INT >= 31)
    (if (dark) dynamicDarkColorScheme(ctx) else dynamicLightColorScheme(ctx)).primary
else null
MaktubTheme(accent = sistema?.let { Mk.fit(it, dark) } ?: Mk.sky(dark)) { App() }` },
  { label: "Rust", lang: "rust", code: `
// Windows 10 e 11: cor de destaque do sistema, ouvindo a troca.
use windows::UI::ViewManagement::{UISettings, UIColorType};

let ui = UISettings::new()?;
let c = ui.GetColorValue(UIColorType::Accent)?;
let accent = maktub::fit(maktub::Rgb(c.R, c.G, c.B), tema.escuro);
ui.ColorValuesChanged(&TypedEventHandler::new(|_, _| { recarregar_tema(); Ok(()) }))?;` },
  { label: "SwiftUI", lang: "swift", code: `
// Mac: cor de destaque do sistema. No iPhone e iPad não existe: fica o Sky.
#if os(macOS)
let sistema = Color(nsColor: .controlAccentColor)
#else
let sistema: Color? = nil
#endif
.maktubTheme(accent: sistema.map { Mk.fit($0, escuro) } ?? Mk.sky(escuro))` },
  { label: "CSS", lang: "css", code: `
/* Web: AccentColor, quando o navegador mostra. Sem ela, Sky. */
:root { --accent: #89DCEB; }
@supports (color: AccentColor) {
  :root { --mk-system: AccentColor; } /* o JS do Maktub ajusta o contraste */
}` },
];

// o mesmo botão pra página inicial em inglês
const EN_WORDS = [["Publicar", "Publish"], ["publicar", "publish"], ["Cancelar", "Cancel"], ["fechar", "close"], ["gel leve na cor principal", "light gel in the accent color"], ["Windows nativo com Slint + maktub", "Native Windows with Slint + maktub"]];
export const BUTTON_EN = BUTTON.map((s) => ({ ...s, code: EN_WORDS.reduce((c, [a, b]) => c.replaceAll(a, b), s.code) }));
