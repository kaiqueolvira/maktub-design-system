// Maktub 0.1.0 · Automático: gerado a partir de maktub.tokens.json. Não edite à mão.

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Rgba(pub u8, pub u8, pub u8, pub u8);

#[derive(Clone, Copy, Debug)]
pub struct Palette {
    pub bg: Rgba,
    pub surf: Rgba,
    pub surf2: Rgba,
    pub ink: Rgba,
    pub mute: Rgba,
    pub accent: Rgba,
    pub on: Rgba,
    pub acc2: Rgba,
    pub acc3: Rgba,
    pub base: Rgba,
    pub line: Rgba,
    pub ok: Rgba,
    pub err: Rgba,
    pub warn: Rgba,
}

/// Catppuccin Mocha
pub const MOCHA: Palette = Palette {
    bg: Rgba(0x11, 0x11, 0x1B, 255),
    surf: Rgba(0x18, 0x18, 0x25, 255),
    surf2: Rgba(0x1E, 0x1E, 0x2E, 255),
    ink: Rgba(0xCD, 0xD6, 0xF4, 255),
    mute: Rgba(0xA6, 0xAD, 0xC8, 255),
    accent: Rgba(0x89, 0xDC, 0xEB, 255),
    on: Rgba(0x1A, 0x16, 0x25, 255),
    acc2: Rgba(0xF5, 0xC2, 0xE7, 255),
    acc3: Rgba(0x94, 0xE2, 0xD5, 255),
    base: Rgba(0x11, 0x11, 0x1B, 255),
    line: Rgba(0xCD, 0xD6, 0xF4, 23),
    ok: Rgba(0xA6, 0xE3, 0xA1, 255),
    err: Rgba(0xF3, 0x8B, 0xA8, 255),
    warn: Rgba(0xF9, 0xE2, 0xAF, 255),
};

/// Catppuccin Latte
pub const LATTE: Palette = Palette {
    bg: Rgba(0xEF, 0xF1, 0xF5, 255),
    surf: Rgba(0xFF, 0xFF, 0xFF, 255),
    surf2: Rgba(0xE6, 0xE9, 0xEF, 255),
    ink: Rgba(0x4C, 0x4F, 0x69, 255),
    mute: Rgba(0x63, 0x66, 0x7B, 255),
    accent: Rgba(0x00, 0x6E, 0xAB, 255),
    on: Rgba(0xFF, 0xFF, 0xFF, 255),
    acc2: Rgba(0xD3, 0x61, 0xB5, 255),
    acc3: Rgba(0x17, 0x92, 0x99, 255),
    base: Rgba(0xBC, 0xC0, 0xCC, 255),
    line: Rgba(0x4C, 0x4F, 0x69, 31),
    ok: Rgba(0x3B, 0x97, 0x26, 255),
    err: Rgba(0xD2, 0x0F, 0x39, 255),
    warn: Rgba(0xBF, 0x73, 0x00, 255),
};

/// automático: segue o tema do sistema
pub fn palette(dark: bool) -> Palette { if dark { MOCHA } else { LATTE } }

pub mod space {
    pub const S0: f32 = 0.0;
    pub const S2: f32 = 2.0;
    pub const S4: f32 = 4.0;
    pub const S8: f32 = 8.0;
    pub const S12: f32 = 12.0;
    pub const S16: f32 = 16.0;
    pub const S20: f32 = 20.0;
    pub const S24: f32 = 24.0;
    pub const S32: f32 = 32.0;
    pub const S40: f32 = 40.0;
    pub const S48: f32 = 48.0;
    pub const S64: f32 = 64.0;
    pub const S80: f32 = 80.0;
}
pub mod radius {
    pub const S: f32 = 6.0;
    pub const M: f32 = 8.0;
    pub const L: f32 = 12.0;
}
pub const DURATION_MS: u32 = 420;
pub const SPRING: [f32; 4] = [0.34, 1.2, 0.64, 1.0];
