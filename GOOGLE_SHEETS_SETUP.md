# Google Sheets Integration (Optional)

Your form submissions are automatically saved to `data/submissions.json` file.

If you want to also send them to Google Sheets, follow these steps:

## Step 1: Create a Google Sheet

1. Go to https://sheets.google.com
2. Create a new spreadsheet
3. Name it "Editor Hiring Form Submissions"
4. Add these column headers in the first row:
   - Timestamp
   - Name
   - Email
   - Employment Type
   - Reference Video
   - Budget
   - Company Website
   - Hiring Timeline
   - Commitment Fee
   - Status

## Step 2: Create a Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Paste this code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add row with data
    sheet.appendRow([
      data.Timestamp,
      data.Name,
      data.Email,
      data["Employment Type"],
      data["Reference Video"],
      data.Budget,
      data["Company Website"],
      data["Hiring Timeline"],
      data["Commitment Fee"],
      data.Status
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (disk icon)
5. Click **Deploy** → **New deployment**
6. Click the gear icon ⚙️ next to "Select type"
7. Choose **Web app**
8. Set:
   - Description: "Form submission handler"
   - Execute as: **Me**
   - Who has access: **Anyone**
9. Click **Deploy**
10. Click **Authorize access**
11. Choose your Google account
12. Click **Advanced** → **Go to [project name] (unsafe)**
13. Click **Allow**
14. Copy the **Web app URL** (it looks like: `https://script.google.com/macros/s/...`)

## Step 3: Update Environment Variable

1. Open `.env.local` in your project
2. Paste the Web app URL:
   ```
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
3. Save the file
4. Restart your dev server: `npm run dev`

## Done!

Now form submissions will be saved to both:
- Local file: `data/submissions.json`
- Google Sheets (if configured)

You can view submissions anytime in your Google Sheet!
