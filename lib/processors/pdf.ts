import type { BionicOptions, ProcessedResult } from '@/types'

export async function processPdf(
  _buffer: ArrayBuffer,
  _fileName: string,
  _options: BionicOptions = {}
): Promise<ProcessedResult[]> {
  throw new Error('PDF processor not yet implemented')
}
