'use client'

import type { ProcessedFile } from '@/types'

interface Props {
  file: ProcessedFile
}

const STATUS: Record<ProcessedFile['status'], { label: string; color: string }> = {
  queued:     { label: 'Queued',        color: 'text-gray-400' },
  processing: { label: 'Processing…',  color: 'text-blue-500' },
  done:       { label: 'Done',          color: 'text-green-600' },
  error:      { label: 'Error',         color: 'text-red-500' },
}

function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}

export function FileItem({ file }: Props) {
  const { label, color } = STATUS[file.status]

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="shrink-0 text-[10px] font-mono font-semibold uppercase tracking-wider bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
          {file.format}
        </span>
        <span className="text-sm text-gray-800 truncate">{file.originalName}</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {file.status !== 'done' && (
          <span className={`text-xs ${color}`}>{label}</span>
        )}
        {file.status === 'error' && file.error && (
          <span className="text-xs text-red-400 max-w-[200px] truncate" title={file.error}>
            {file.error}
          </span>
        )}
        {file.status === 'done' &&
          file.results.map((result) => (
            <button
              key={result.label}
              onClick={() => download(result.blob, result.fileName)}
              className="text-xs bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700 transition-colors"
            >
              ↓ {result.label}
            </button>
          ))}
      </div>
    </div>
  )
}
