'use client'

import { DropZone } from '@/components/DropZone'
import { FileQueue } from '@/components/FileQueue'
import { useFileProcessor } from '@/hooks/useFileProcessor'

export default function Home() {
  const { files, addFiles } = useFileProcessor({ fixationPoint: 4 })

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">BionicReader</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Upload documents to convert their text to bionic reading format.
            <br />
            <span className="text-gray-400">
              Markdown fully supported · TXT, PPTX, PDF coming soon
            </span>
          </p>
        </div>

        <DropZone onFiles={addFiles} />
        <FileQueue files={files} />
      </div>
    </main>
  )
}
