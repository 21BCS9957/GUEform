# Easiest Google Sheets Solution - Use Zapier or Make.com

Since Google Apps Script is giving authorization issues, here's the EASIEST way:

## Option 1: Use Make.com (Free, Recommended)

1. Go to https://www.make.com/en/register
2. Create a free account
3. Click "Create a new scenario"
4. Add "Webhooks" → "Custom webhook"
5. Click "Add" to create a webhook
6. **Copy the webhook URL** (looks like: `https://hook.us1.make.com/...`)
7. Add "Google Sheets" → "Add a row"
8. Connect your Google account
9. Select your spreadsheet
10. Map the fields from the webhook to your sheet columns
11. Click "OK" and turn on the scenario

Then update `.env.local`:
```
GOOGLE_SCRIPT_URL=https://hook.us1.make.com/YOUR_WEBHOOK_URL
```

## Option 2: Use Zapier (Free tier available)

1. Go to https://zapier.com/sign-up
2. Create a free account
3. Click "Create Zap"
4. Trigger: "Webhooks by Zapier" → "Catch Hook"
5. Copy the webhook URL
6. Action: "Google Sheets" → "Create Spreadsheet Row"
7. Connect your Google account
8. Select your spreadsheet
9. Map the fields
10. Turn on the Zap

Then update `.env.local`:
```
GOOGLE_SCRIPT_URL=https://hooks.zapier.com/hooks/catch/YOUR_WEBHOOK_URL
```

## Option 3: Fix Apps Script (One More Try)

If you really want to use Apps Script, try this:

1. **Create a BRAND NEW Apps Script project**:
   - Go to https://script.google.com
   - Click "New project"
   - Paste the code from GOOGLE_SCRIPT.txt
   - Click Save

2. **Link it to your spreadsheet**:
   - In your Google Sheet, go to Extensions → Apps Script
   - This creates a script BOUND to your sheet
   - Delete all code and paste from GOOGLE_SCRIPT.txt
   - Save

3. **Deploy**:
   - Click Deploy → New deployment
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
   - Deploy
   - Authorize
   - Copy the URL

The key is using a BOUND script (created from within the spreadsheet) rather than a standalone script.

Which option do you want to try?
