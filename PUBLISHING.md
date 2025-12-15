# Publishing to npm

This package is ready to be published to npm. Follow these steps:

## Prerequisites

1. Create an npm account at https://www.npmjs.com if you don't have one
2. Login to npm from your terminal:
   ```bash
   npm login
   ```

## Publishing Steps

### 1. Verify Everything is Working

```bash
# Make sure the build succeeds
pnpm build

# Check the package contents
npm pack --dry-run
```

### 2. Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: Zero Gravity Filedrop v1.0.0"
```

### 3. Create GitHub Repository

1. Go to https://github.com/strawberry-code
2. Create a new repository named `zero-gravity-filedrop`
3. Push your code:
   ```bash
   git remote add origin https://github.com/strawberry-code/zero-gravity-filedrop.git
   git branch -M main
   git push -u origin main
   ```

### 4. Publish to npm

For a scoped package (recommended):

```bash
npm publish --access public
```

For an unscoped package:

```bash
# First, change package name in package.json to "zero-gravity-filedrop" (remove @strawberry-code/)
npm publish
```

### 5. Verify Publication

After publishing, verify your package at:
- npm: https://www.npmjs.com/package/@strawberry-code/zero-gravity-filedrop
- unpkg: https://unpkg.com/@strawberry-code/zero-gravity-filedrop/

### 6. Test Installation

In a new project, test that your package can be installed:

```bash
npm install @strawberry-code/zero-gravity-filedrop
```

## Versioning

When making updates, follow semantic versioning:

```bash
# For bug fixes
npm version patch   # 1.0.0 -> 1.0.1

# For new features
npm version minor   # 1.0.0 -> 1.1.0

# For breaking changes
npm version major   # 1.0.0 -> 2.0.0

# Then publish
npm publish --access public
```

## Post-Publishing Checklist

- [ ] Package published successfully to npm
- [ ] GitHub repository created and pushed
- [ ] README.md is displaying correctly on npm
- [ ] Add npm badge to README
- [ ] Create a GitHub release for v1.0.0
- [ ] Test installation in a fresh project
- [ ] Share on Twitter/LinkedIn/Dev.to
- [ ] Add to your portfolio

## Current Status

✅ Package built successfully
✅ Demo app created and tested
✅ README.md written
✅ LICENSE file added
✅ TypeScript definitions generated

**Ready to publish!** Just run `npm publish --access public` when you're ready.
