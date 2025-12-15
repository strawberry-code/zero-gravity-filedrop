import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

export default function SimpleTest() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">AnimatedDropzone Test</h1>
        
        <div className="border border-red-500 p-4">
          <p className="text-sm mb-4">Exact copy from MegaUtils (no custom classes)</p>
          <AnimatedDropzone
            onFilesAdded={(files) => console.log('Files:', files)}
            accept="image/jpeg,image/png,image/jpg"
            multiple
            idleText="Drop images here or click to upload"
            activeText="Drop to upload!"
            subtitle="Supports JPG, PNG, GIF"
          />
        </div>

        <div className="text-sm space-y-2">
          <p><strong>Expected behavior:</strong></p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Default: Dashed border visible, hover changes border color</li>
            <li>On drag over: Stars & glow points appear, shine border animates, Download icon shows</li>
            <li>On drop: Confetti fires</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
