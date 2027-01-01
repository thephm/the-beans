import { Fraunces, Inter } from 'next/font/google'
import localFont from 'next/font/local'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
})

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-fraunces',
})

// Headings are Fraunces with a plainer "f". This file holds only the "f" from
// Literata (variable, SIL Open Font License), and is listed before Fraunces in
// tailwind.config.js, so the browser uses it for that letter alone.
const headingF = localFont({
  src: './literata-f.woff2',
  weight: '400 900',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0066' }],
  variable: '--font-heading-f',
})

export const fontVariables = `${inter.variable} ${fraunces.variable} ${headingF.variable}`
