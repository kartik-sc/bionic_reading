import { textVide } from 'text-vide'
import type { BionicOptions } from '@/types'

// Control chars as sentinels — never appear in normal text
const SEP_OPEN = '\x02'
const SEP_CLOSE = '\x03'

/**
 * Split a single word into its bold fixation prefix and normal suffix.
 * Delegates fixation-length math to text-vide exactly.
 */
export function splitWord(
  word: string,
  fixationPoint: NonNullable<BionicOptions['fixationPoint']> = 4
): { bold: string; rest: string } {
  if (!word) return { bold: '', rest: '' }

  const out = textVide(word, { sep: [SEP_OPEN, SEP_CLOSE], fixationPoint })
  const open = out.indexOf(SEP_OPEN)
  const close = out.indexOf(SEP_CLOSE)

  if (open === -1 || close === -1) return { bold: '', rest: word }

  const prefix = out.slice(0, open)
  const bold = out.slice(open + 1, close)
  const rest = out.slice(close + 1)

  return { bold: prefix + bold, rest }
}

/**
 * Transform plain text to bionic HTML using <b> tags.
 * Used for TXT → HTML output.
 */
export function toBionicHtml(text: string, options: BionicOptions = {}): string {
  return textVide(text, {
    sep: ['<b>', '</b>'],
    fixationPoint: options.fixationPoint ?? 4,
  })
}
