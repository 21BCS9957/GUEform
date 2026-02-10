# Use Webhook.site to Connect to Google Sheets (Easiest!)

Google Apps Script is having authorization issues. Here's the EASIEST working solution:

## Step 1: Set up Webhook.site (Free, No Account Needed)

1. Go to https://webhook.site
2. You'll see a unique URL like: `https://webhook.site/YOUR-UNIQUE-ID`
3. Copy this URL
4. Update `.env.local`:
   ```
   GOOGLE_SCRIPT_URL=https://webhook.site/YOUR-UNIQUE-ID
   ```
5. Submit a test form
6. Go back to webhook.site - you'll see the data appear!

## Step 2: Connect Webhook.site to Google Sheets (Using Zapier/Make)

### Option A: Use Make.com (Recommended - Free)

1. Go to https://www.make.com/en/register
2. Create free account
3. Create new scenario
4. Add "Webhooks" → "Custom webhook"
5. Copy the Make webhook URL
6. Update `.env.local` with Make URL instead
7. Add "Google Sheets" → "Add a row"
8. Connect Google account
9. Select your spreadsheet
10. Map fields:
    - Timestamp → Column A
    - Name → Column B
    - Email → Column C
    - etc.
11. Save and activate

### Option B: Use Zapier (Also works)

1. Go to https://zapier.com
2. Create "Zap"
3. Trigger: "Webhooks by Zapier" → "Catch Hook"
4. Copy webhook URL
5. Update `.env.local`
6. Action: "Google Sheets" → "Create Spreadsheet Row"
7. Map fields
8. Turn on Zap

## Why This Works Better

- ✅ No Google authorization issues
- ✅ Works immediately
- ✅ Free tier available
- ✅ More reliable
- ✅ Can add email notifications, Slack alerts, etc.

## Current Status

Your form IS working and saving to `data/submissions.json`. You can:
- View submissions at http://localhost:3000/admin
- Export the JSON file to Google Sheets manually
- Or use the webhook solution above for automatic sync

Which option do you want to try?
