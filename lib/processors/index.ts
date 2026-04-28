import type { SupportedFormat, ProcessedResult, BionicOptions } from '@/types'
import { bionicFileName } from '@/lib/utils'

export async function dispatch(
  buffer: ArrayBuffer,
  format: SupportedFormat,
  fileName: string,
  options: BionicOptions = {}
): Promise<ProcessedResult[]> {
  switch (format) {
    case 'md': {
      const { processMarkdown } = await import('./markdown')
      const result = await processMarkdown(buffer, options)
      return [
        {
          fileName: bionicFileName(fileName, 'md'),
          blob: new Blob([result], { type: 'text/markdown' }),
          label: 'Bionic Markdown',
        },
      ]
    }

    case 'txt': {
      const { processTxt } = await import('./txt')
      const result = await processTxt(buffer, options)
      return [
        {
          fileName: bionicFileName(fileName, 'html'),
          blob: new Blob([result], { type: 'text/html' }),
          label: 'Bionic HTML',
        },
      ]
    }

    case 'pptx': {
      const { processPptx } = await import('./pptx')
      const result = await processPptx(buffer, options)
      return [
        {
          fileName: bionicFileName(fileName, 'pptx'),
          blob: new Blob([result], {
            type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          }),
          label: 'Bionic PPTX',
        },
      ]
    }

    case 'pdf': {
      const { processPdf } = await import('./pdf')
      return await processPdf(buffer, fileName, options)
    }

    default:
      throw new Error(`Unsupported format: ${format}`)
  }
}
