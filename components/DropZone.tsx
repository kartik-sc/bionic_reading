'use client'

import { useDropzone } from 'react-dropzone'

interface Props {
  onFiles: (files: File[]) => void
}

const ACCEPTED_TYPES = {
  'text/plain': ['.txt'],
  'text/markdown': ['.md', '.markdown'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'application/pdf': ['.pdf'],
}

export function DropZone({ onFiles }: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED_TYPES,
    onDrop: onFiles,
    multiple: true,
  })

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-2xl p-14 text-center cursor-pointer select-none
        transition-colors duration-150
        ${isDragActive
          ? 'border-blue-400 bg-blue-50 text-blue-600'
          : 'border-gray-200 hover:border-gray-300 text-gray-500'
        }
      `}
    >
      <input {...getInputProps()} />
      <p className="text-lg font-medium mb-1">
        {isDragActive ? 'Drop it' : 'Drop files here'}
      </p>
      <p className="text-sm text-gray-400">or click to browse</p>
      <p className="text-xs text-gray-300 mt-4 font-mono tracking-widest">
        .md · .txt · .pptx · .pdf
      </p>
    </div>
  )
}
