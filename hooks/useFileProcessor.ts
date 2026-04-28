'use client'

import { useState, useCallback } from 'react'
import type { ProcessedFile, BionicOptions } from '@/types'
import { detectFormat } from '@/lib/utils'
import { dispatch } from '@/lib/processors'

export function useFileProcessor(options: BionicOptions = {}) {
  const [files, setFiles] = useState<ProcessedFile[]>([])

  const updateFile = useCallback((id: string, updates: Partial<ProcessedFile>) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)))
  }, [])

  const processFile = useCallback(
    async (entry: ProcessedFile) => {
      updateFile(entry.id, { status: 'processing' })
      try {
        const buffer = await entry.originalFile.arrayBuffer()
        const results = await dispatch(buffer, entry.format, entry.originalName, options)
        updateFile(entry.id, { status: 'done', results })
      } catch (err) {
        updateFile(entry.id, {
          status: 'error',
          error: err instanceof Error ? err.message : 'Processing failed',
        })
      }
    },
    [updateFile, options]
  )

  const addFiles = useCallback(
    (incoming: File[]) => {
      const entries: ProcessedFile[] = incoming
        .map((file) => {
          const format = detectFormat(file.name)
          if (!format) return null
          return {
            id: crypto.randomUUID(),
            originalName: file.name,
            originalFile: file,
            status: 'queued' as const,
            format,
            results: [],
          }
        })
        .filter(Boolean) as ProcessedFile[]

      setFiles((prev) => [...prev, ...entries])
      entries.forEach(processFile)
    },
    [processFile]
  )

  return { files, addFiles }
}
