// Builds the plugin's hooks/theme-colors.js, the theme's full set of
// colours, from the few in its hooks/palette.js (the plugin is
// plugins/ascii-aurora-theme). Run from the project folder after changing a
// colour:
//   node scripts/build-theme.mjs
// make-colors.js (Anthropic's, from Claude Code's plugin-authoring skill)
// does the work here, ahead of time, so the mod ships plain colour data and
// not the helper itself. scripts/check-design.mjs checks the built file is
// current.
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { THEME } from '../plugins/ascii-aurora-theme/hooks/palette.js'
import { makeColors } from './make-colors.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
export const THEME_FILE = join(root, 'plugins', 'ascii-aurora-theme', 'hooks', 'theme-colors.js')

// The file's text, so the check can compare it with what's committed.
export function themeModule() {
  const { theme, problems } = makeColors(THEME)
  return [
    '// theme-colors.js: the theme\'s full set of colours, built from',
    '// palette.js by scripts/build-theme.mjs, at the repository\'s root.',
    '// Don\'t edit it: change palette.js and run that script again.',
    '',
    `export const THEME_COLORS = ${JSON.stringify(theme, null, 2)}`,
    '',
    '// What makeColors found wrong with the colours, if anything.',
    `export const PROBLEMS = ${JSON.stringify(problems, null, 2)}`,
    '',
  ].join('\n')
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(THEME_FILE, themeModule())
  console.log('The plugin\'s hooks/theme-colors.js written')
}
