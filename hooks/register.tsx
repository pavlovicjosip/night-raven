import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.ts'

const NR = {
  bg: '#000203',
  surface: '#061014',
  raised: '#0c1a20',
  border: '#12262d',
  accent: '#31c8e0',
  text: '#d8eef2',
  textMuted: '#7598a0',
} as const

const { theme, problems } = makeColors({
  label: 'Night Raven',
  only: 'dark',
  roles: { accent: NR.accent, danger: '#e5576b', success: '#4fd1a0', warning: '#e8b04a', pro: '#9b8cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': NR.bg,
        'surface-1': NR.surface,
        'surface-2': NR.raised,
        'surface-3': NR.raised,
        'text-primary': NR.text,
        'text-secondary': '#a6c6cc',
        'text-muted': NR.textMuted,
      },
    },
  },
})

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'] },
  Heading: { fontFamily: ['sans'], fontWeight: 'semibold', letterSpacing: 0.2, color: NR.text },
  UserMessage: { backgroundColor: NR.raised, borderColor: NR.border, borderWidth: 1, radius: 10 },
  ToolUse: { fontFamily: ['code'] },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'night-raven', glass: { blur: 10, tint: NR.surface, opacity: 0.8 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set({ ...BASE, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A raven in flight, rim-lit in cyan, in a dark room" />
  })
}
