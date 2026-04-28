import type { BionicOptions } from '@/types'

export async function processTxt(
  _buffer: ArrayBuffer,
  _options: BionicOptions = {}
): Promise<ArrayBuffer> {
  throw new Error('TXT processor not yet implemented')
}
