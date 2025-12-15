# AnimatedDropzone NPM Package Plan

## Overview
Extract the beautiful AnimatedDropzone component from MegaUtils and publish it as a standalone npm package.

## Package Details

### Package Name
**`@strawberry-code/zero-gravity-filedrop`** 🚀

Perfect blend of:
- **@strawberry-code** - Your brand/organization
- **zero-gravity** - Floating, weightless file drops
- **filedrop** - Clear purpose

### Features to Export
- 🌟 Animated stars and glow points
- 🎨 Gradient shine border on drag
- 🎉 Confetti on file drop
- 🔄 Smooth Upload/Download icon transition
- ✨ Fully customizable (colors, animations, text)
- 📱 Responsive and accessible

## Project Structure

```
animated-dropzone/
├── src/
│   ├── index.ts                    # Main export
│   ├── AnimatedDropzone.tsx        # Main component
│   ├── ShineBorder.tsx             # Dependency component
│   └── utils.ts                    # cn() utility
├── package.json
├── tsconfig.json
├── tsup.config.ts                  # Build configuration
├── README.md
├── LICENSE
├── .gitignore
├── .npmignore
└── examples/                       # Usage examples (optional)
    └── basic.tsx
```

## Dependencies

### Peer Dependencies (user must install)
```json
{
  "react": "^18.0.0 || ^19.0.0",
  "react-dom": "^18.0.0 || ^19.0.0",
  "framer-motion": "^11.0.0",
  "lucide-react": "^0.400.0",
  "canvas-confetti": "^1.9.0"
}
```

### Dev Dependencies
```json
{
  "@types/react": "^18.0.0",
  "@types/react-dom": "^18.0.0",
  "@types/canvas-confetti": "^1.6.0",
  "typescript": "^5.0.0",
  "tsup": "^8.0.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

## Build Configuration

### tsup.config.ts
```typescript
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'framer-motion', 'lucide-react', 'canvas-confetti'],
  esbuildOptions(options) {
    options.jsx = 'automatic'
  },
})
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowImportingTsExtensions": false,
    "isolatedModules": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### package.json (key fields)
```json
{
  "name": "@strawberry-code/zero-gravity-filedrop",
  "version": "1.0.0",
  "description": "Beautiful animated dropzone component with stars, gradients, and confetti",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  },
  "files": [
    "dist",
    "README.md",
    "LICENSE"
  ],
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "prepublishOnly": "pnpm build"
  },
  "keywords": [
    "react",
    "dropzone",
    "upload",
    "drag-drop",
    "animated",
    "confetti",
    "file-upload",
    "framer-motion"
  ],
  "author": "Your Name",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/strawberry-code/animated-dropzone"
  }
}
```

## Files to Extract from MegaUtils

### 1. AnimatedDropzone.tsx
**Absolute Path:** `/Users/ccavo001/my-projects/megautils/src/components/tools/AnimatedDropzone.tsx`
- Remove `'use client'` directive (library should be framework-agnostic)
- Keep all functionality intact
- Update import paths

### 2. ShineBorder.tsx
**Absolute Path:** `/Users/ccavo001/my-projects/megautils/src/components/ui/shine-border.tsx`
- Include as dependency component
- Update import paths

### 3. Utils (cn function)
**Absolute Path:** `/Users/ccavo001/my-projects/megautils/src/lib/utils.ts`
- Extract only `cn()` function
- Include clsx and tailwind-merge

## Implementation Steps

### Step 1: Create Package Structure
```bash
cd /Users/ccavo001/github/strawberry-code
mkdir animated-dropzone
cd animated-dropzone
pnpm init
```

### Step 2: Copy Source Files
- Copy AnimatedDropzone.tsx → src/AnimatedDropzone.tsx
- Copy ShineBorder.tsx → src/ShineBorder.tsx
- Create src/utils.ts with cn() function
- Create src/index.ts to export components

### Step 3: Configure Build
- Create tsconfig.json
- Create tsup.config.ts
- Install dependencies

### Step 4: Build & Test
```bash
pnpm install
pnpm build
npm link  # Test locally
```

### Step 5: Documentation
- Create comprehensive README.md with:
  - Installation instructions
  - Basic usage example
  - Props documentation
  - Customization guide
  - Live demo link (optional)

### Step 6: Publish
```bash
npm login
npm publish --access public  # For scoped packages
```

## README.md Structure

```markdown
# Animated Dropzone

Beautiful, animated file dropzone component for React with stars, gradients, and confetti effects.

## Features
- ✨ Animated stars and glow effects
- 🎨 Gradient shine border on drag
- 🎉 Confetti celebration on drop
- 🔄 Smooth icon transitions
- 📱 Fully responsive
- ♿ Accessible
- 🎨 Customizable colors, text, and behavior

## Installation

\`\`\`bash
npm install @strawberry-code/zero-gravity-filedrop
# or
pnpm add @strawberry-code/zero-gravity-filedrop
\`\`\`

### Peer Dependencies
\`\`\`bash
npm install react react-dom framer-motion lucide-react canvas-confetti
\`\`\`

## Usage

\`\`\`tsx
import { AnimatedDropzone } from '@megautils/animated-dropzone'

function App() {
  const handleFilesAdded = (files: File[]) => {
    console.log('Files added:', files)
  }

  return (
    <AnimatedDropzone
      onFilesAdded={handleFilesAdded}
      accept="image/*"
      multiple={true}
      idleText="Drop images here"
      activeText="Drop to upload!"
      subtitle="Supports JPG, PNG, GIF"
    />
  )
}
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| onFilesAdded | (files: File[]) => void | required | Callback when files are added |
| accept | string | 'image/*' | File types to accept |
| multiple | boolean | true | Allow multiple files |
| disabled | boolean | false | Disable the dropzone |
| className | string | - | Additional CSS classes |
| children | ReactNode | - | Custom content |
| idleText | string | 'Drop files here...' | Text when idle |
| activeText | string | 'Drop to upload!' | Text when dragging |
| subtitle | string | - | Subtitle text |
| confettiEnabled | boolean | true | Enable confetti effect |
| glowPointsCount | number | 5 | Number of glow points |
| starsCount | number | 60 | Number of stars |

## Customization

\`\`\`tsx
<AnimatedDropzone
  onFilesAdded={handleFiles}
  confettiEnabled={true}
  glowPointsCount={8}
  starsCount={100}
  className="min-h-[300px]"
/>
\`\`\`

## License
MIT
```

## Post-Publishing Checklist

- [ ] Package published to npm
- [ ] README.md complete with examples
- [ ] GitHub repository created
- [ ] Add LICENSE file (MIT recommended)
- [ ] Add .gitignore and .npmignore
- [ ] Create GitHub releases for versions
- [ ] Add npm badge to README
- [ ] Consider adding demo site (CodeSandbox, StackBlitz)
- [ ] Add to personal portfolio/showcase
- [ ] Share on social media/dev.to

## Future Enhancements

### v1.1.0
- [ ] Add custom animation presets
- [ ] Add dark/light mode detection
- [ ] Add progress indicator for large files
- [ ] Add file validation callbacks

### v1.2.0
- [ ] Add theming support
- [ ] Add custom icon support
- [ ] Add sound effects option
- [ ] Add preview thumbnails

## Notes

- **Tailwind CSS**: Component uses Tailwind classes. Users must have Tailwind configured
- **Bundle Size**: ~15KB minified (excluding peer deps)
- **Browser Support**: Modern browsers (ES2020+)
- **React Version**: Compatible with React 18 and 19

## Source

Original component from [MegaUtils](https://github.com/yourusername/megautils)

**Source Files (Absolute Paths):**
- AnimatedDropzone: `/Users/ccavo001/my-projects/megautils/src/components/tools/AnimatedDropzone.tsx`
- ShineBorder: `/Users/ccavo001/my-projects/megautils/src/components/ui/shine-border.tsx`
- Utils: `/Users/ccavo001/my-projects/megautils/src/lib/utils.ts`
