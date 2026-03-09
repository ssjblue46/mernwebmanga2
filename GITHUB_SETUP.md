# GitHub Upload Instructions

Follow these steps to upload your MERN project to GitHub:

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or install via winget: `winget install Git.Git`

2. **Create a GitHub Account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

## Step-by-Step Instructions

### Step 1: Install Git (if needed)

After installing Git, restart your terminal/PowerShell and verify installation:
```powershell
git --version
```

### Step 2: Initialize Git Repository

Open PowerShell in your project directory and run:
```powershell
cd D:\MERN_Project
git init
```

### Step 3: Add Files to Git

```powershell
git add .
```

### Step 4: Create Initial Commit

```powershell
git commit -m "Initial commit: MERN PDF Collection Project"
```

### Step 5: Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., "mern-pdf-collection")
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 6: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```powershell
# Add the remote repository (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename the default branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

### Alternative: Using GitHub Desktop

If you prefer a GUI:

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select `D:\MERN_Project`
5. Click "Publish repository" button
6. Choose repository name and visibility
7. Click "Publish Repository"

## Important Notes

### Before Pushing to GitHub:

1. **Check for sensitive information**:
   - Make sure `.env` files are in `.gitignore` (already added)
   - Verify no API keys, passwords, or secrets are hardcoded in your files
   - Review `Backend/server.js` for any hardcoded credentials

2. **Review the `.gitignore` file**:
   - The root `.gitignore` file has been created
   - It excludes `node_modules`, `.env` files, and uploads directory

3. **Upload directory**:
   - The `Backend/uploads/` directory is excluded from git
   - Only the directory structure will be tracked, not the files

## Troubleshooting

### If Git is not recognized:
- Restart your terminal after installing Git
- Verify Git installation: `git --version`
- Add Git to your system PATH if needed

### If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Generate token: GitHub Settings → Developer settings → Personal access tokens
- Use the token as password when prompted

### If you need to update the repository later:
```powershell
git add .
git commit -m "Your commit message"
git push
```

## Quick Command Reference

```powershell
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Your message"

# Add remote (first time only)
git remote add origin https://github.com/USERNAME/REPO.git

# Push to GitHub
git push -u origin main

# Check status
git status

# View commit history
git log
```

