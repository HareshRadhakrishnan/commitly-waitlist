# Commitly — Pre-launch Waitlist

A minimal Next.js 15 landing page that captures waitlist emails and writes them to a Google Sheet via Google Apps Script.

## Stack

- Next.js 15 (App Router)
- Tailwind CSS v4
- Geist font
- Google Apps Script (no Google Cloud project required)

---

## Google Sheets Setup

### 1. Create a Google Sheet

Open a new Google Sheet at [sheets.google.com](https://sheets.google.com). Add headers in row 1 if you like: `Timestamp` | `Email`.

### 2. Open the Apps Script editor

**Extensions → Apps Script**

### 3. Paste this script

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    var data = JSON.parse(e.postData.contents)

    // Basic server-side validation
    if (!data.email || !data.email.includes('@')) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, error: 'Invalid email' }))
        .setMimeType(ContentService.MimeType.JSON)
    }

    sheet.appendRow([new Date().toISOString(), data.email])

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}
```

### 4. Deploy as a web app

1. Click **Deploy → New deployment**
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Click **Deploy** and authorize

### 5. Copy the URL

Copy the `/exec` URL (looks like `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and paste your GAS URL:

```
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

---

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

Deploy to Vercel (or any Node host). Add `GOOGLE_APPS_SCRIPT_URL` as an environment variable in your deployment settings.

```bash
npm run build
npm start
```

---

## Important: Re-deploy GAS after script changes

If you edit the Apps Script code, you must create a **new deployment** (not update an existing one) for changes to take effect on the live `/exec` URL.
# commitly-waitlist
