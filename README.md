# Video Vault — Shared Video Gallery

Anyone with the link can upload videos into categories, watch them, and download them. Backend saves files to disk and tracks metadata in `data.json`.

## Run locally (to test)

```
npm install
npm start
```

Then open http://localhost:3000

## Deploy for free (Render.com) — link ekak share karanna puluwan vidiyata

1. Github ekaka account ekak hadaganna (nathnam thiyenawa nam use karanna): https://github.com
2. Me folder eka GitHub repo ekak lesa upload karanna:
   - github.com -> New repository -> name ekak denna (e.g. `video-vault`)
   - "uploading an existing file" kiyana link eken me folder eke okkoma files (server.js, package.json, public/, README.md) drag & drop karanna, then Commit.
3. Render.com ekata yanna: https://render.com -> Sign up (GitHub account eken sign up karanna ona wenne)
4. Dashboard eke "New +" -> "Web Service" click karanna
5. Ehema github repo eka connect karanna (video-vault kiyana eka select karanna)
6. Settings:
   - Name: monawahari (e.g. my-video-vault)
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free
7. "Create Web Service" click karanna. 2-3 minutes withara ganne.
8. Deploy wechcha passe, Render eken oyata link ekak denawa (e.g. `https://my-video-vault.onrender.com`) — me link eka kawda hari denna, egollanta site eka open karanna, videos add karanna, download karanna puluwan.

### Important limitation — free tier eke

Render (ho Railway wage) free tier walata **persistent disk** thibenne na — server eka restart una (redeploy kalahama, or inactive wela 15 minutes withara giyahama auto-sleep wela ape wenakota) uploaded videos okkoma delete wenna puluwan. Real, permanent file storage ekakata:

- Render eke "Persistent Disk" add karanna puluwan (paid plan ekak, monthly cost ekak thiyenawa), or
- Video files walata Cloudflare R2 / AWS S3 wage object storage ekak use karanna (code eka modify karanna ona)

Sasare (demo/friends & family) mata nam free tier eka hodhai — ehet business/permanent use ekakata storage upgrade ekak hoyaganna hodai.

## Files

- `server.js` — Express backend (categories, upload, download, delete APIs)
- `public/index.html` — Frontend (Netflix-style category rows)
- `uploads/` — Uploaded video files save wena folder eka
- `data.json` — Categories saha videos metadata (auto-created)
