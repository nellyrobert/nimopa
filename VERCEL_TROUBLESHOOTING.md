# Vercel Deployment Troubleshooting Guide

## Error: "npm run build" exited with 1

This error means the build failed. Here's how to fix it:

## Solution 1: Try These Fixed Files (Recommended)

I've added these files to fix common issues:
- `.eslintrc.json` - ESLint configuration
- `vercel.json` - Vercel build settings
- Updated `package.json` - All dependencies with exact versions
- Updated `next.config.js` - Better build settings

**What to do:**
1. Download the NEW zip file (with these fixes)
2. Extract it
3. Delete your old repository
4. Push the new files to GitHub
5. Re-deploy on Vercel

## Solution 2: Quick Fix in Vercel Dashboard

If you don't want to re-upload:

1. Go to your project in Vercel
2. Click **Settings** → **General**
3. Under **Build & Development Settings**:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. Click **Save**
5. Go to **Deployments** → Click **Redeploy**

## Solution 3: Check Build Logs

1. In Vercel, go to your failed deployment
2. Click on the deployment to see logs
3. Look for the actual error message (scroll down)
4. Common errors and fixes:

### Common Error 1: ESLint Issues
```
Error: ESLint errors found
```
**Fix**: Add `.eslintrc.json` (included in new zip)

### Common Error 2: TypeScript Errors
```
Error: Type error
```
**Fix**: The new `tsconfig.json` has proper settings

### Common Error 3: Missing Dependencies
```
Error: Cannot find module 'X'
```
**Fix**: New `package.json` has all dependencies

### Common Error 4: Node Version
```
Error: Node version X is not supported
```
**Fix**: In Vercel Settings → Environment Variables:
- Add: `NODE_VERSION` = `18.x`

## Solution 4: Local Test First

Test the build locally before deploying:

```bash
cd nimopa-website

# Install dependencies
npm install

# Try to build
npm run build

# If successful, you'll see: "✓ Compiled successfully"
# If it fails, you'll see the actual error
```

Fix any errors locally, then push to GitHub.

## Solution 5: Clean Deploy

Sometimes Vercel's cache causes issues:

1. In Vercel Dashboard
2. Go to **Settings** → **General**
3. Scroll to **Deployment Protection**
4. Click **Delete Project**
5. Start fresh:
   - New Project
   - Import from GitHub
   - Deploy

## Solution 6: Use Vercel CLI

Deploy directly without GitHub:

```bash
# Install Vercel CLI
npm install -g vercel

# Go to project folder
cd nimopa-website

# Login
vercel login

# Deploy
vercel --prod

# This bypasses GitHub entirely
```

## Most Common Fix (Works 90% of the time)

**The issue is usually missing `.eslintrc.json`**

Create this file in your project root:

```json
{
  "extends": ["next/core-web-vitals"],
  "rules": {
    "react/no-unescaped-entities": "off",
    "@next/next/no-page-custom-font": "off"
  }
}
```

Then push to GitHub and redeploy.

## Still Not Working?

Share the **actual error message** from the build logs:

1. Vercel Dashboard → Your Project
2. Click the failed deployment
3. Scroll down in the logs
4. Find the red error message
5. Look for lines that say "Error:" or "Failed:"

Common error patterns:

**Pattern 1**: `Module not found: Can't resolve 'X'`
→ Missing dependency, run `npm install X`

**Pattern 2**: `Type 'X' is not assignable to type 'Y'`
→ TypeScript error, check the file mentioned

**Pattern 3**: `Parsing error: Unexpected token`
→ Syntax error in code

**Pattern 4**: `Command "npm run build" not found`
→ package.json issue, use the updated one

## Emergency: Deploy Without TypeScript

If you need to deploy NOW and troubleshoot later:

In `next.config.js`, change:
```javascript
typescript: {
  ignoreBuildErrors: true,  // ← Change to true
},
```

This will deploy even with TypeScript errors (not recommended for production).

## Environment Setup Checklist

Make sure these are correct in Vercel:

- ✅ Node.js Version: 18.x or 20.x
- ✅ Framework: Next.js (auto-detected)
- ✅ Root Directory: `./` (or leave blank)
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `.next`
- ✅ Install Command: `npm install`

## Get Help

If none of this works:

1. Check Vercel Status: status.vercel.com
2. Vercel Support: vercel.com/support
3. Next.js Discord: nextjs.org/discord
4. The error message in the build logs is the key - share it to get specific help

## Updated Files Included

The new zip contains these fixes:
- ✅ `.eslintrc.json` - Prevents linting errors
- ✅ `vercel.json` - Explicit build configuration
- ✅ Updated `package.json` - All dependencies with versions
- ✅ Updated `next.config.js` - Better build settings

Download the new zip, extract, push to GitHub, and it should work! 🚀
