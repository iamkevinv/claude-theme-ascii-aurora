import type { ThemeColorInputs } from 'claude-code'

/** A colour as the app takes it: six hex digits after a #. */
type Hex = ThemeColorInputs[string]

type MessageColours = Record<'bg-user-message' | 'text-user-message' | 'bg-assistant-message' | 'text-assistant-message', Hex>

type Mode = {
  gray: { anchors: Record<string, string> }
  git: Record<'added' | 'removed' | 'modified' | 'merged', string>
}

/** What scripts/build-theme.mjs gives makeColors to build the theme from. */
export const THEME: {
  label: string
  roles: Record<'accent' | 'danger' | 'success' | 'warning' | 'pro', string>
  light: Mode
  dark: Mode
}

/** The four message colours, by mode. */
export const MESSAGES: { light: MessageColours; dark: MessageColours }

/** The glow around your messages, with its alpha. */
export const USER_MESSAGE_GLOW: Hex
