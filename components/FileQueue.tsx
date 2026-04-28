import type { ProcessedFile } from '@/types'
import { FileItem } from './FileItem'

interface Props {
  files: ProcessedFile[]
}

export function FileQueue({ files }: Props) {
  if (files.length === 0) return null

  return (
    <div className="mt-8">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
        Files
      </p>
      <div className="bg-white border border-gray-200 rounded-2xl px-4">
        {files.map((file) => (
          <FileItem key={file.id} file={file} />
        ))}
      </div>
    </div>
  )
}
