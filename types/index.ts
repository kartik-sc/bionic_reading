export type SupportedFormat = 'txt' | 'md' | 'pptx' | 'pdf'

export type ProcessingStatus = 'queued' | 'processing' | 'done' | 'error'

export interface ProcessedResult {
  fileName: string
  blob: Blob
  label: string
}

export interface ProcessedFile {
  id: string
  originalName: string
  originalFile: File
  status: ProcessingStatus
  format: SupportedFormat
  results: ProcessedResult[]
  error?: string
}

export interface BionicOptions {
  fixationPoint?: 1 | 2 | 3 | 4 | 5
}
