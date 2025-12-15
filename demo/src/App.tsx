import { useState } from 'react'
import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

function App() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const handleFilesAdded = (files: File[]) => {
    console.log('Files added:', files)
    setUploadedFiles(prev => [...prev, ...files])
  }

  const clearFiles = () => {
    setUploadedFiles([])
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            🚀 Zero Gravity Filedrop
          </h1>
          <p className="text-lg text-muted-foreground">
            Beautiful animated dropzone component with stars, gradients, and confetti
          </p>
          <div className="mt-4 flex gap-4 justify-center">
            <a
              href="https://github.com/strawberry-code/zero-gravity-filedrop"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/@strawberry-code/zero-gravity-filedrop"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              npm
            </a>
          </div>
        </div>

        {/* Main Demo */}
        <div className="space-y-8">
          {/* Basic Example */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Basic Example</h2>
            <AnimatedDropzone
              onFilesAdded={handleFilesAdded}
              accept="image/*"
              multiple={true}
              idleText="Drop images here or click to upload"
              activeText="Drop to upload! 🎉"
              subtitle="Supports JPG, PNG, GIF, WebP"
            />
          </section>

          {/* Advanced Example */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Advanced Example (More Stars & Glow)</h2>
            <AnimatedDropzone
              onFilesAdded={handleFilesAdded}
              accept="*/*"
              multiple={true}
              confettiEnabled={true}
              glowPointsCount={8}
              starsCount={100}
              idleText="Drop any files here"
              activeText="Release to upload! ✨"
              subtitle="Any file type, up to any size"
            />
          </section>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">
                  Uploaded Files ({uploadedFiles.length})
                </h2>
                <button
                  onClick={clearFiles}
                  className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  Clear All
                </button>
              </div>
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-lg"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(file.size)} • {file.type || 'unknown type'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setUploadedFiles(prev => prev.filter((_, i) => i !== index))
                      }}
                      className="ml-4 px-3 py-1 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Installation & Usage */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Installation</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Install the package:</p>
                <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto">
                  <code>npm install @strawberry-code/zero-gravity-filedrop</code>
                </pre>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Install peer dependencies:</p>
                <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto">
                  <code>npm install react react-dom framer-motion lucide-react canvas-confetti</code>
                </pre>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Basic usage:</p>
                <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{`import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

function App() {
  const handleFilesAdded = (files: File[]) => {
    console.log('Files added:', files)
  }

  return (
    <AnimatedDropzone
      onFilesAdded={handleFilesAdded}
      accept="image/*"
      multiple={true}
    />
  )
}`}</code>
                </pre>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Made with 💜 by{' '}
            <a
              href="https://github.com/strawberry-code"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Strawberry Code
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
