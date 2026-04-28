import { SupportedFormat } from '@/types'

const EXT_MAP: Record<string, SupportedFormat> = {
  txt: 'txt',
  md: 'md',
  markdown: 'md',
  pptx: 'pptx',
  pdf: 'pdf',
}

export function detectFormat(fileName: string): SupportedFormat | null {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? ''
  return EXT_MAP[ext] ?? null
}

export function bionicFileName(originalName: string, ext: string): string {
  const base = originalName.replace(/\.[^/.]+$/, '')
  return `${base}_bionic.${ext}`
}
