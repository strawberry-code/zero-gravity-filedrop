// Direct import from source - hot reload works!
import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

export default function App() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center">Zero Gravity Dev</h1>
        <p className="text-center text-gray-400">Hot reload enabled - edit ../src files directly</p>

        <div className="border border-gray-700 rounded-lg p-4">
          <AnimatedDropzone
            onFilesAdded={(files) => console.log('Files:', files)}
            accept="image/*"
            multiple
            idleText="Drop images here or click to upload"
            activeText="Drop to upload!"
            subtitle="Supports JPG, PNG, GIF"
            zeroGravityEffect={true}
          />
        </div>

        <div className="text-sm text-gray-500 space-y-2">
          <p><strong>Expected behavior:</strong></p>
          <ul className="list-disc pl-5 space-y-1">
            <li>On drag: Particles float around cursor</li>
            <li>On drop: Particles implode to release point</li>
            <li>Stars & glow effects during drag</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
