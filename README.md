# Limitless Insurance — AI & Technology Report
Interactive executive report website built with Next.js. Deploys to Vercel in minutes.

---

## Step 1 — Add Your Google Drive Links

Open `fileLinks.js` (it's in this folder). You'll see placeholders like `YOUR_FOLDER_ID_HERE`.

**Minimum required:** Set `ALL_FILES_FOLDER` to a shared Google Drive folder link.

How to get the link:
1. Go to [drive.google.com](https://drive.google.com)
2. Create a folder and upload all your report files into it
3. Right-click the folder → **Share** → change to "**Anyone with the link**" → Copy link
4. Paste that link into `fileLinks.js` where it says `ALL_FILES_FOLDER`

**Optional:** For the main PDF download button, also set `REPORT_PDF`:
1. Find your report PDF in Google Drive → right-click → Share → Anyone with the link → Copy
2. Take the link (it ends in `/view?usp=sharing`) and change `/view` to `/uc?export=download`
3. Paste it into `fileLinks.js` where it says `REPORT_PDF`

---

## Step 2 — Push to GitHub

1. Go to [github.com](https://github.com) and create a **new repository** (name it anything, e.g. `limitless-report`)
2. Upload the contents of this folder to the repository
   *(Drag & drop the files in the GitHub web UI — the `node_modules` folder is excluded by `.gitignore`)*

**What to upload:** everything in this folder **except** `node_modules` and `.next`

---

## Step 3 — Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up / log in (free)
2. Click **"Add New Project"**
3. Click **"Import"** next to your GitHub repository
4. Leave all settings as-is — Vercel auto-detects Next.js
5. Click **Deploy**

Your live site will be ready in about 60 seconds at a `*.vercel.app` URL.

---

## Local Preview (optional)

If you want to preview the site on your computer before deploying:

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.
