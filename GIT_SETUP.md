# Git Setup Guide

Da Git nicht installiert ist, hier die Schritte für GitHub:

## Option 1: Git installieren und via CLI hochladen

### 1. Git installieren
Download: https://git-scm.com/download/win

### 2. Repository erstellen
```bash
cd c:\Users\admin\Desktop\discordbot
git init
git add .
git commit -m "Initial commit: Discord Bot with HTTP API"
git branch -M main
git remote add origin https://github.com/elbaronn/discord-bot-api.git
git push -u origin main
```

## Option 2: GitHub Desktop (Einfacher)

### 1. GitHub Desktop installieren
Download: https://desktop.github.com/

### 2. Repository erstellen
1. GitHub Desktop öffnen
2. "Create a New Repository on your hard drive"
3. "Add Existing Repository" → `c:\Users\admin\Desktop\discordbot` auswählen
4. "Publish repository" → Name eingeben → "Publish"

## Option 3: Direkt via GitHub Web UI

### 1. Neues Repository erstellen
1. Gehe zu https://github.com/new
2. Repository Name: `discord-bot-api`
3. Description: "Discord Bot with HTTP REST API for role management"
4. ✅ Public (oder Private)
5. ❌ NICHT "Initialize with README" (wir haben bereits Dateien)
6. "Create repository"

### 2. Dateien hochladen
1. Im neuen Repository: "uploading an existing file"
2. Ziehe alle Dateien aus `c:\Users\admin\Desktop\discordbot` rein
3. Commit message: "Initial commit: Discord Bot with HTTP API"
4. "Commit changes"

## Option 4: Via ZIP hochladen

### 1. ZIP erstellen (bereits vorhanden)
`c:\Users\admin\Desktop\discord-bot-api.zip`

### 2. Auf GitHub
1. Neues Repository erstellen (wie oben)
2. ZIP entpacken
3. Dateien per Drag & Drop hochladen

## Nach dem Upload

Vergiss nicht, in den Repository-Settings die URLs zu aktualisieren:
- `package.json` → repository URL
- `README.md` → Badge URLs
- `CONTRIBUTING.md` → Issue URLs

✅ Alle URLs bereits auf `elbaronn` aktualisiert!
