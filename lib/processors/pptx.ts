import type { BionicOptions } from '@/types'

export async function processPptx(
  _buffer: ArrayBuffer,
  _options: BionicOptions = {}
): Promise<ArrayBuffer> {
  throw new Error('PPTX processor not yet implemented')
}
