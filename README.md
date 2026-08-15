# OrderFlow

Auto-logs incoming WhatsApp/Gmail orders into a Google Sheet and sends a reply.

## What's in here
- `api/whatsapp.js` — receives WhatsApp messages, logs + replies
- `api/gmail.js` — receives Gmail messages, logs + replies
- `lib/orderLogic.js` — the shared logic (Sheet writes, replies, basic parsing)
- `lib/composio.js` — connects to your Composio account

## Setup steps

### 1. Upload this to GitHub
Create a new repository, upload every file keeping the same folder structure
(`api/` and `lib/` folders must stay intact).

### 2. Deploy to Vercel
- New Project → import the GitHub repo → Deploy
- After deploy, note your URL, e.g. `https://orderflow-yourname.vercel.app`

### 3. Add environment variables (Vercel → Settings → Environment Variables)
- `COMPOSIO_API_KEY` — from your Composio dashboard
- `GOOGLE_SHEET_ID` — the long ID in your Google Sheet's URL
  (the part between `/d/` and `/edit`)
- `COMPOSIO_USER_ID` — leave as `owner` for now

Redeploy after adding these (Vercel does this automatically on save, or
trigger manually from the Deployments tab).

### 4. Confirm the exact Google Sheets tool name
I used a best guess (`GOOGLESHEETS_BATCH_UPDATE`) for appending a row, since
Composio's exact tool names shift. Before going live:
- In Composio, search "google sheets" in the tool/action explorer
- Find the tool that **writes/appends values to a range**
- Screenshot me its name and required fields — I'll update `orderLogic.js`
  to match exactly

### 5. Set up triggers in Composio
- In your Composio workspace, find WhatsApp Business → Triggers
- Create a trigger for "new message" and point its webhook URL to:
  `https://your-project.vercel.app/api/whatsapp`
- Do the same for Gmail → "new email" trigger →
  `https://your-project.vercel.app/api/gmail`

### 6. Test it
Send yourself a WhatsApp message like "1 black shoe size 42" to your
connected WhatsApp Business number, then check:
- Did a row appear in your Google Sheet?
- Did you get an auto-reply?

Check Vercel → your project → Logs if something doesn't work — the error
will tell us exactly what to fix.

## What's NOT built yet (next steps)
- Whop paywall check (gating access by subscription) — add once beta
  testing works
- Per-user connections (right now everything is tied to your own
  WhatsApp/Gmail/Sheet as "owner") — needed before other people can use this
- Smarter order parsing (currently just logs the raw message text)
