import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// Kor: sönmekte olan köz. Saf siyah ve parlak kırmızı yok; ikisi de uzun okumada gözü yorar.
const { theme, problems } = makeColors({
  label: 'Kor',
  only: 'dark',
  roles: {
    accent: { seed: '#b93a43', fillShade: 550 },
    // Turuncuya çalan kırmızı: silme ve hata, sıradan bordo düğmeden ayırt edilsin.
    danger: { seed: '#e0643f', fillShade: 500 },
    success: '#7fa36f',
    warning: '#cf9a4a',
    pro: { seed: '#b07a94', fillShade: 500 },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#130c0d',
        'surface-1': '#1c1112',
        'surface-2': '#231516',
        'surface-3': '#2b191b',
        'text-primary': '#e9dcd8',
        'text-secondary': '#c9b5b0',
        'text-muted': '#a68f8a',
      },
    },
  },
})

const STYLE: ThemeStyle = {
  Heading: { color: '#dd8f8a' },
  UserMessage: {
    backgroundColor: '#34161a',
    color: '#f0e2de',
    borderColor: '#5a252b',
    borderWidth: 1,
  },
}

const COLORS: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set({ ...COLORS, style: STYLE })
    } catch (error) {
      // `style` tanımayan eski bir sürümde yalnız renkler; temayı hiç tanımayanda sessizce geç.
      $.ui.log(String(error))
      try {
        await $.theme.set(COLORS)
      } catch (again) {
        $.ui.log(String(again))
      }
    }

    return next(e)
  })
}
