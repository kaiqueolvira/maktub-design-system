// Maktub 0.1.0 · Automático: gerado a partir de maktub.tokens.json. Não edite à mão.
package dev.maktub.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

data class MkPalette(
    val bg: Color,
    val surf: Color,
    val surf2: Color,
    val ink: Color,
    val mute: Color,
    val accent: Color,
    val on: Color,
    val acc2: Color,
    val acc3: Color,
    val base: Color,
    val line: Color,
    val ok: Color,
    val err: Color,
    val warn: Color,
)

object Mk {
    /** Catppuccin Mocha */
    val Mocha = MkPalette(
        bg = Color(0xFF11111B),
        surf = Color(0xFF181825),
        surf2 = Color(0xFF1E1E2E),
        ink = Color(0xFFCDD6F4),
        mute = Color(0xFFA6ADC8),
        accent = Color(0xFF89DCEB),
        on = Color(0xFF1A1625),
        acc2 = Color(0xFFF5C2E7),
        acc3 = Color(0xFF94E2D5),
        base = Color(0xFF11111B),
        line = Color(0x17CDD6F4),
        ok = Color(0xFFA6E3A1),
        err = Color(0xFFF38BA8),
        warn = Color(0xFFF9E2AF),
    )
    /** Catppuccin Latte */
    val Latte = MkPalette(
        bg = Color(0xFFEFF1F5),
        surf = Color(0xFFFFFFFF),
        surf2 = Color(0xFFE6E9EF),
        ink = Color(0xFF4C4F69),
        mute = Color(0xFF63667B),
        accent = Color(0xFF006EAB),
        on = Color(0xFFFFFFFF),
        acc2 = Color(0xFFD361B5),
        acc3 = Color(0xFF179299),
        base = Color(0xFFBCC0CC),
        line = Color(0x1F4C4F69),
        ok = Color(0xFF3B9726),
        err = Color(0xFFD20F39),
        warn = Color(0xFFBF7300),
    )
    /** automático: segue o tema do sistema */
    fun palette(dark: Boolean) = if (dark) Mocha else Latte

    val space0 = 0.dp
    val space2 = 2.dp
    val space4 = 4.dp
    val space8 = 8.dp
    val space12 = 12.dp
    val space16 = 16.dp
    val space20 = 20.dp
    val space24 = 24.dp
    val space32 = 32.dp
    val space40 = 40.dp
    val space48 = 48.dp
    val space64 = 64.dp
    val space80 = 80.dp
    val radiusS = 6.dp
    val radiusM = 8.dp
    val radiusL = 12.dp
    const val durationMs = 420
    val spring = CubicBezierEasing(0.34f, 1.2f, 0.64f, 1f)
}
