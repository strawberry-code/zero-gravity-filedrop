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
npm install @strawberry-code/zero-gravity-filedrop
# or
pnpm add @strawberry-code/zero-gravity-filedrop
# or
yarn add @strawberry-code/zero-gravity-filedrop
```

### Peer Dependencies

This package requires the following peer dependencies:

```bash
npm install react react-dom framer-motion lucide-react canvas-confetti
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

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onFilesAdded` | `(files: File[]) => void` | **required** | Callback function called when files are added |
| `accept` | `string` | `'image/*'` | File types to accept (HTML input accept attribute) |
| `multiple` | `boolean` | `true` | Allow multiple file selection |
| `disabled` | `boolean` | `false` | Disable the dropzone |
| `className` | `string` | `undefined` | Additional CSS classes for the dropzone container |
| `children` | `ReactNode` | `undefined` | Custom content to display inside the dropzone |
| `idleText` | `string` | `'Drop files here or click to upload'` | Text displayed when idle |
| `activeText` | `string` | `'Drop to upload!'` | Text displayed when dragging files over |
| `subtitle` | `string` | `undefined` | Subtitle text displayed below main text |
| `zeroGravityEffect` | `boolean` | `true` | Enable zero gravity floating particles effect |
| `confettiEnabled` | `boolean` | `false` | ⚠️ Deprecated: use `zeroGravityEffect` instead |
| `glowPointsCount` | `number` | `5` | Number of animated glow points |
| `starsCount` | `number` | `60` | Number of animated stars |

## Styling

The component uses Tailwind CSS utility classes with sensible defaults that work without Tailwind. The default colors are:

- **Border**: Gray (`border-gray-300` / `border-gray-600` in dark mode)
- **Border on hover**: Violet (`border-violet-500`)
- **Active text/icons**: Violet (`text-violet-500`)
- **Inactive text**: Gray (`text-gray-400`)

### Customization Options

1. **Using the className prop** - Add your own CSS/Tailwind classes to the container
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
