# Zero Gravity Filedrop 🚀

Beautiful, animated file dropzone component for React with stars, gradients, and confetti effects.

[![npm version](https://badge.fury.io/js/@strawberry-code%2Fzero-gravity-filedrop.svg)](https://www.npmjs.com/package/@strawberry-code/zero-gravity-filedrop)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- 🌌 **Zero gravity particles** - Colored particles float around cursor during drag
- ✨ **Implosion effect on drop** - Particles converge with glowing trails when files are released
- 🎨 **Gradient shine border** - Dynamic border effect with customizable colors
- ⭐ **Animated stars and glow** - Beautiful ambient effects during drag
- 🔄 **Smooth icon transitions** - Animated Upload/Download icon swap with rotation
- 📱 **Fully responsive** - Works seamlessly on all screen sizes
- ♿ **Accessible** - Supports keyboard interaction and screen readers
- 🎨 **Fully customizable** - Configure colors, text, animations, and behavior
- 🪶 **Lightweight** - Small bundle size with tree-shaking support
- 🎯 **TypeScript support** - Full type definitions included
- 🔧 **SSR-safe** - No hydration mismatches, works with Next.js and other SSR frameworks

## Installation

```bash
bun add @strawberry-code/zero-gravity-filedrop
```

### Peer Dependencies

This package requires the following peer dependencies:

```bash
bun add react react-dom framer-motion lucide-react
```

### Import Styles

**Important:** You must import the CSS file in your app for animations to work:

```tsx
// In your main app file (App.tsx, main.tsx, or _app.tsx)
import '@strawberry-code/zero-gravity-filedrop/dist/index.css'
```

## Usage

### Basic Example

```tsx
import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'
import '@strawberry-code/zero-gravity-filedrop/dist/index.css'

function App() {
  const handleFilesAdded = (files: File[]) => {
    console.log('Files added:', files)
    // Handle your file upload logic here
  }

  return (
    <AnimatedDropzone
      onFilesAdded={handleFilesAdded}
      accept="image/*"
      multiple={true}
      idleText="Drop images here or click to upload"
      activeText="Drop to upload!"
      subtitle="Supports JPG, PNG, GIF"
    />
  )
}
```

### Advanced Usage

```tsx
import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

function AdvancedExample() {
  const handleFilesAdded = (files: File[]) => {
    files.forEach(file => {
      console.log(`File: ${file.name} (${file.size} bytes)`)
    })
  }

  return (
    <AnimatedDropzone
      onFilesAdded={handleFilesAdded}
      accept=".pdf,.doc,.docx"
      multiple={true}
      zeroGravityEffect={true}
      glowPointsCount={8}
      starsCount={100}
      className="min-h-[200px]"
      idleText="Drop documents here"
      activeText="Drop your files!"
      subtitle="PDF, DOC, DOCX up to 10MB"
    />
  )
}
```

### Custom Content

```tsx
import { AnimatedDropzone } from '@strawberry-code/zero-gravity-filedrop'

function CustomContentExample() {
  return (
    <AnimatedDropzone onFilesAdded={handleFiles}>
      <div className="flex flex-col items-center gap-4">
        <YourCustomIcon className="w-16 h-16" />
        <h3 className="text-xl font-bold">Custom Upload Area</h3>
        <p className="text-sm text-gray-500">
          Drag and drop or click to select
        </p>
      </div>
    </AnimatedDropzone>
  )
}
```

## Props

### Basic Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onFilesAdded` | `(files: File[]) => void` | **required** | Callback when valid files are added |
| `accept` | `string` | `'image/*'` | File types to accept |
| `multiple` | `boolean` | `true` | Allow multiple file selection |
| `disabled` | `boolean` | `false` | Disable the dropzone |
| `className` | `string` | - | Additional CSS classes |
| `style` | `CSSProperties` | - | Inline styles |
| `children` | `ReactNode` | - | Custom content |
| `ref` | `Ref<HTMLDivElement>` | - | Forwarded ref |

### Text Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `idleText` | `string` | `'Drop files here...'` | Text when idle |
| `activeText` | `string` | `'Drop to upload!'` | Text when dragging |
| `subtitle` | `string` | - | Subtitle text |

### Effect Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `zeroGravityEffect` | `boolean` | `true` | Enable floating particles |
| `glowPointsCount` | `number` | `5` | Number of glow points |
| `starsCount` | `number` | `60` | Number of stars |

### Color Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `accentColor` | `string` | `'#8B5CF6'` | Active state color |
| `borderColor` | `string` | `'#9ca3af'` | Idle border color |
| `textColor` | `string` | `'#6b7280'` | Idle text color |
| `particleColors` | `string[]` | `['#8B5CF6', '#FFFFFF', ...]` | Particle colors |

### Validation Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `maxFiles` | `number` | - | Maximum files allowed |
| `maxSize` | `number` | - | Maximum file size (bytes) |
| `onError` | `(error: DropzoneError) => void` | - | Validation error callback |

### Callback Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onDragStart` | `() => void` | - | Called when drag enters |
| `onDragEnd` | `() => void` | - | Called when drag leaves/drops |

### Accessibility Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `aria-label` | `string` | `'File dropzone'` | Aria label |
| `aria-describedby` | `string` | - | Aria describedby |

## Error Handling

```tsx
import { AnimatedDropzone, DropzoneError } from '@strawberry-code/zero-gravity-filedrop'

function MyDropzone() {
  const handleError = (error: DropzoneError) => {
    // error.code: 'TOO_MANY_FILES' | 'FILE_TOO_LARGE' | 'INVALID_TYPE'
    // error.message: Human-readable message
    // error.file?: The file that caused the error
    console.error(error.message)
  }

  return (
    <AnimatedDropzone
      onFilesAdded={handleFiles}
      onError={handleError}
      maxFiles={5}
      maxSize={10 * 1024 * 1024} // 10MB
    />
  )
}
```

## Styling

Colors are fully customizable via props:

```tsx
<AnimatedDropzone
  accentColor="#10B981"    // Emerald for active state
  borderColor="#D1D5DB"    // Light gray border
  textColor="#374151"      // Dark gray text
  particleColors={['#10B981', '#3B82F6', '#FFFFFF']}
/>
```

### Customization Options

1. **Using color props** - Set `accentColor`, `borderColor`, `textColor`
2. **Using the className prop** - Add your own CSS/Tailwind classes
3. **Using the style prop** - Override inline styles
2. **Using children** - Completely replace the default content with your own
3. **Props** - Customize text, number of particles, and behavior

### Dark Mode

The component automatically supports dark mode via the `dark:` Tailwind prefix. If you're using Tailwind, ensure dark mode is properly configured.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires ES2020 support
- React 18+ or React 19+

## Technical Notes

- **No hydration issues**: Uses deterministic pseudo-random number generation for SSR compatibility
- **Smooth transitions**: All elements fade in/out with synchronized 500ms ease-out transitions
- **Performance**: Animations only run when dragging, stars/glow points are pre-generated

## License

MIT © [Strawberry Code](https://github.com/strawberry-code)

## Credits

Original component from [MegaUtils](https://github.com/strawberry-code/megautils)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/strawberry-code/zero-gravity-filedrop/issues) on GitHub.
